/* Kho lưu trên chính thiết bị (IndexedDB). Không có đường ra mạng.
   Mọi thao tác xếp thành một hàng, không chen ngang nhau. Mở hai cửa sổ cùng lúc: mỗi lần lưu
   kiểm số hiệu ngay trong giao dịch; lệch thì đọc bản kia, gộp, rồi lưu lại. */
const Store = (() => {
let db, rev = 0, epoch = '', key = null, meta = {}, chain = Promise.resolve(), waiting = null, bc = null, onother = () => {};
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
/* Khóa chung giữa các cửa sổ nếu trình duyệt có; không có thì vẫn an toàn nhờ kiểm số hiệu trong put */
const shared = f => navigator.locks?.request ? navigator.locks.request('kien-tao-2', f) : f();
const serial = f => { const j = chain.then(() => shared(f)); chain = j.catch(() => {}); return j; };
const open = async () => { if (db) return; const r = indexedDB.open('kien-tao-2', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); db = await req(r); db.onversionchange = () => { db.close(); db = null; }; try { bc ||= new BroadcastChannel('kien-tao-2'); bc.onmessage = () => onother(); } catch {} };
const get = () => req(db.transaction('kv').objectStore('kv').get('main'));
const adopt = c => { rev = c?.rev || 0; epoch = c?.epoch || ''; meta = c?.meta || {}; };
/* Chỉ ghi khi kho vẫn đúng như lúc mình đọc lần cuối. Trả về có ghi được không */
const put = (body, ep, m) => new Promise((ok, no) => {
  const tx = db.transaction('kv', 'readwrite', { durability: 'strict' }), s = tx.objectStore('kv'), g = s.get('main'); let good = false;
  g.onsuccess = () => { if ((g.result?.rev || 0) === rev && (g.result?.epoch || '') === epoch) { good = true; s.put({ ...body, rev: rev + 1, epoch: ep, meta: m }, 'main'); } };
  tx.oncomplete = () => { if (good) { rev++; epoch = ep; meta = m; bc?.postMessage(1); } ok(good); }; tx.onerror = tx.onabort = () => no(tx.error || Error('Không lưu được.'));
});
const pack = async (data, k) => k ? { box: await K.lock(data, k) } : { data };
const relock = () => Object.assign(Error('Mật khẩu đã đổi ở cửa sổ khác.'), { relock: 1 });
const decode = async c => { if (!c) return K.blank(); if (!c.box) { key = null; return c.data; } if (!key || key.salt !== c.box.salt) { key = null; throw relock(); } return K.unlock(c.box, key); };
/* Sau khi cửa sổ khác "Xóa tất cả", chỉ giữ những gì mình sửa sau lúc xóa */
const newer = (d, t) => { const o = K.blank(); K.SETS.forEach(k => o[k] = d[k].filter(x => x.u > t)); return o; };
const take = async mine => { const c = await get(), theirs = await decode(c), reset = !!epoch && (c?.epoch || '') !== epoch; adopt(c); return { d: K.merge(theirs, reset ? newer(mine, meta.wiped || 0) : mine), reset }; };
const write = async (data, k, patch) => { let reset = false; for (let i = 0; i < 60; i++) { const kk = k === undefined ? key : k; if (await put(await pack(data, kk), epoch || K.uid(), { ...meta, ...patch })) { key = kk; return { d: data, reset }; } const r = await take(data); data = r.d; reset ||= r.reset; } throw Error('Không lưu được, xin thử lại.'); };
/* Bản đầu tiên (tháng 12/2026) lưu ở kho 'kien-tao'. Chỉ đọc để đưa sang, không sửa kho cũ */
const legacy = async () => { try { if (indexedDB.databases && !(await indexedDB.databases()).some(d => d.name === 'kien-tao')) return null; const r = indexedDB.open('kien-tao', 1); let fresh = 0; r.onupgradeneeded = () => { fresh = 1; r.transaction.abort(); }; const o = await req(r).catch(() => null); if (!o || fresh) return null; const c = await req(o.transaction('kv').objectStore('kv').get('main')); o.close(); return c && (c.box || c.data) ? c : null; } catch { return null; } };
return {
  legacy, openLegacy: async (c, pw) => { let d = c.data; if (c.box) d = await K.unlock(c.box, await K.openKey(c.box, pw)); return K.check(d); },
  set other(f) { onother = f; }, get meta() { return meta; }, get locked() { return !!key; },
  newer: d => newer(d, meta.wiped || 0),
  /* trả về dữ liệu, hoặc { need: 1 } khi cần mật khẩu */
  load: pw => serial(async () => {
    await open(); const c = await get();
    if (c?.box && pw != null) { const k = await K.openKey(c.box, pw), d = await K.unlock(c.box, k); key = k; adopt(c); return d; }
    try { const d = await decode(c); adopt(c); return d; } catch (e) { if (e.relock) return { need: 1 }; throw e; }
  }),
  /* now(): lấy dữ liệu mới nhất lúc tới lượt. Các lần gọi dồn dập được gom vào một lần lưu */
  save: now => waiting ||= serial(() => { waiting = null; return write(now()); }),
  refresh: now => serial(async () => { const c = await get(); return (c?.rev || 0) === rev && (c?.epoch || '') === epoch ? { d: now(), reset: false } : take(now()); }),
  password: (data, pw) => serial(async () => write(data, pw ? await K.newKey(pw) : null)),
  box: data => K.lock(data, key),
  backedUp: data => serial(() => write(data, undefined, { backup: Date.now() })),
  wipe: () => serial(async () => { for (let i = 0; i < 12; i++) { adopt(await get()); if (await put({ data: K.blank() }, K.uid(), { wiped: Date.now() })) { key = null; return K.blank(); } } throw Error('Chưa xóa được, xin thử lại.'); }),
  persist: async () => { try { return await navigator.storage?.persist?.(); } catch { return false; } }
};
})();

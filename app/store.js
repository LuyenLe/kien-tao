/* Kho lưu trên chính thiết bị (IndexedDB). Không có đường ra mạng.
   Mở hai cửa sổ cùng lúc: mỗi lần lưu kiểm số hiệu, lệch thì gộp rồi lưu lại. */
const Store = (() => {
let db, rev = 0, epoch = '', key = null, meta = {}, chain = Promise.resolve(), bc = null, onother = () => {};
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const open = async () => { if (db) return; const r = indexedDB.open('kien-tao', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); db = await req(r); db.onversionchange = () => db.close(); try { bc = new BroadcastChannel('kien-tao'); bc.onmessage = () => onother(); } catch {} };
const get = () => req(db.transaction('kv').objectStore('kv').get('main'));
/* Ghi chỉ khi số hiệu trong kho còn đúng như lúc mình đọc */
const put = (body, r, e) => new Promise((ok, no) => { const tx = db.transaction('kv', 'readwrite', { durability: 'strict' }), s = tx.objectStore('kv'); let good = false; const g = s.get('main'); g.onsuccess = () => { const c = g.result; if ((c?.rev || 0) === rev && (c?.epoch || '') === epoch) { good = true; s.put({ ...body, rev: r, epoch: e, meta }, 'main'); } }; tx.oncomplete = () => ok(good); tx.onerror = tx.onabort = () => no(tx.error || Error('Không lưu được.')); });
const body = async data => key ? { box: await K.lock(data, key) } : { data };
const adopt = c => { rev = c?.rev || 0; epoch = c?.epoch || ''; meta = c?.meta || {}; };
return {
  set other(f) { onother = f; }, get meta() { return meta; }, get locked() { return !!key; },
  /* trả về dữ liệu, hoặc { need: 1 } khi cần mật khẩu */
  async load(pw) {
    await open(); const c = await get();
    if (!c) { adopt(null); return K.blank(); }
    if (c.box) { if (pw != null) { const k = await K.openKey(c.box, pw), d = await K.unlock(c.box, k); key = k; adopt(c); return d; } if (key && key.salt === c.box.salt) { const d = await K.unlock(c.box, key); adopt(c); return d; } key = null; return { need: 1 }; }
    key = null; adopt(c); return c.data;
  },
  /* lưu lần lượt; trả về dữ liệu sau khi gộp */
  save(data) {
    const job = chain.then(async () => {
      for (let i = 0; i < 6; i++) {
        const ep = epoch || K.uid(); if (await put(await body(data), rev + 1, ep)) { rev++; epoch = ep; bc?.postMessage(1); return data; }
        const c = await get(); if (c.box && (!key || key.salt !== c.box.salt)) throw Object.assign(Error('Mật khẩu đã đổi ở cửa sổ khác.'), { relock: 1 });
        const theirs = c.box ? await K.unlock(c.box, key) : c.data, wiped = c.epoch !== epoch && epoch; if (!c.box) key = null; adopt(c); if (wiped) return theirs; data = K.merge(theirs, data);
      }
      throw Error('Không lưu được, xin thử lại.');
    }); chain = job.catch(() => {}); return job;
  },
  async password(data, pw) { await chain; const old = key; key = pw ? await K.newKey(pw) : null; try { return await this.save(data); } catch (e) { key = old; throw e; } },
  async backedUp(data) { meta = { ...meta, backup: Date.now() }; return this.save(data); },
  async wipe() { await chain; key = null; meta = {}; const c = await get(); adopt(c); meta = {}; const e = K.uid(); await put({ data: K.blank() }, rev + 1, e); rev++; epoch = e; bc?.postMessage(1); return K.blank(); },
  async persist() { try { return await navigator.storage?.persist?.(); } catch { return false; } }
};
})();

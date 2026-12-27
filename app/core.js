/* Kiến Tạo, phần lõi: ngày tháng, đọc câu, tìm khuôn mẫu, gộp dữ liệu, mã hóa.
   Không đụng giao diện, không gọi mạng, không có AI. Phần tìm mẫu theo từ khóa nằm ở đây; phần nối các lĩnh vực ở insight.js. */
const K = (() => {
/* Thứ tự 0–4 giữ nguyên từ bản đầu để dữ liệu cũ đọc được; 5 là mới */
const DOM = ['Tài chính', 'Công việc', 'Quan hệ', 'Thể chất', 'Thói quen, phát triển', 'Tinh thần'];
const CATS = ['Ăn uống', 'Nhà ở', 'Hóa đơn', 'Đi lại', 'Con cái', 'Sức khỏe', 'Mua sắm', 'Giải trí', 'Hiếu hỉ, biếu', 'Học tập', 'Trả nợ', 'Khác'];
/* Nhóm chi thiết yếu: cần có để sống bình thường. Phần còn lại là chi tùy chọn */
const NEED = new Set(['Ăn uống', 'Nhà ở', 'Hóa đơn', 'Đi lại', 'Con cái', 'Sức khỏe', 'Trả nợ']);
const CATRX = [['Trả nợ', 'trả nợ|trả góp|thẻ tín dụng|tiền lãi|trả khoản vay'], ['Nhà ở', 'tiền nhà|thuê nhà|tiền trọ|phí chung cư|sửa nhà'], ['Hóa đơn', 'tiền điện|tiền nước|internet|wifi|tiền mạng|điện thoại tháng|cước|hóa đơn|bảo hiểm'], ['Con cái', 'học phí|tiền học|bỉm|sữa cho|cho con|đồ chơi|nhà trẻ|mẫu giáo'], ['Sức khỏe', 'thuốc|khám|bệnh viện|nha khoa|phòng tập|gym'], ['Hiếu hỉ, biếu', 'mừng cưới|đám cưới|phong bì|viếng|biếu|quà|lì xì'], ['Học tập', 'khóa học|mua sách|sách|lớp học'], ['Đi lại', 'xăng|grab|taxi|gửi xe|vé xe|vé tàu|vé máy bay|xe ôm|sửa xe|rửa xe'], ['Giải trí', 'xem phim|cà phê với|karaoke|nhậu|bia|du lịch|netflix|game'], ['Mua sắm', 'shopee|lazada|tiktok|quần áo|váy|giày|túi|mỹ phẩm|son|tai nghe|đặt hàng|mua sắm|mua online|đồ trên mạng'], ['Ăn uống', 'ăn|cơm|phở|bún|bánh|cà phê|cafe|trà sữa|gà rán|đi chợ|siêu thị|lẩu|đồ ăn|nhà hàng|quán|gạo|thịt|rau|trái cây']];
const SYM = ['đau nửa đầu', 'đau đầu', 'nhức đầu', 'đau ngực', 'tức ngực', 'khó thở', 'đau dạ dày', 'đau bụng', 'ợ nóng', 'buồn nôn', 'tiêu chảy', 'táo bón', 'đau cổ vai gáy', 'đau vai gáy', 'mỏi vai gáy', 'đau lưng', 'đau khớp', 'đau gối', 'chóng mặt', 'hoa mắt', 'mỏi mắt', 'hồi hộp', 'tim đập nhanh', 'tê tay', 'tê chân', 'đau họng', 'sổ mũi', 'nghẹt mũi', 'ho', 'sốt', 'mẩn ngứa', 'nổi mẩn', 'dị ứng', 'mất ngủ', 'khó ngủ', 'đau răng', 'chuột rút', 'đau bụng kinh'];
const SYM1 = { 'nhức đầu': 'đau đầu', 'đau vai gáy': 'đau cổ vai gáy', 'mỏi vai gáy': 'đau cổ vai gáy', 'khó ngủ': 'mất ngủ', 'tức ngực': 'đau ngực', 'nổi mẩn': 'mẩn ngứa' };
const ACT = 'chạy bộ|đi bộ|tập gym|tập thể dục|tập yoga|yoga|bơi|đạp xe|đá bóng|cầu lông|tập tạ|tập ở nhà|đi tập';
const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const add = (s, n) => { const d = D(s); d.setDate(d.getDate() + n); return iso(d); };
const diff = (a, b) => Math.round((D(b) - D(a)) / 864e5);
const long = s => { const d = D(s); return `${WD[d.getDay()]}, ${d.getDate()} tháng ${d.getMonth() + 1}`; };
const short = s => { const d = D(s); return `${d.getDate()}/${d.getMonth() + 1}`; };
const monday = s => add(s, -((D(s).getDay() + 6) % 7));
const hm = h => { const t = Math.round(h * 60), a = Math.floor(t / 60), b = t % 60; return [a && a + ' tiếng', b && b + ' phút'].filter(Boolean).join(' ') || '0 phút'; };
const vnd = v => Math.abs(Math.round(v)).toLocaleString('vi-VN') + ' đ';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const N = s => String(s ?? '').normalize('NFC');

/* ---------- Đọc một câu. Quy tắc đơn giản, có thể đọc sai, người dùng sửa được ---------- */
const MOODS = ['thấp thỏm', 'nhẹ nhõm', 'hào hứng', 'biết ơn', 'bình yên', 'cô đơn', 'bực mình', 'lo lắng', 'mệt', 'vui', 'bực', 'cáu', 'buồn', 'lo', 'ngại', 'căng', 'chán', 'giận', 'tiếc', 'sợ', 'bình thường'];
const SAME = { 'bực mình': 'bực', 'lo lắng': 'lo' };
const L = '(?<!\\p{L})', R = '(?!\\p{L})';
const RXC = new Map(), has = (s, w) => { let x = RXC.get(w); if (!x) RXC.set(w, x = new RegExp(`${L}(?:${w})${R}`, 'iu')); return x.test(s); };
const NEG = '(?:không|chẳng|chả|chưa|hết|đỡ|bớt|không còn|không bị|không thấy|không hề)';
/* Có nhắc tới w và không bị phủ định ngay trước đó */
const said = (s, w) => has(N(s).replace(new RegExp(`${L}${NEG}(?:\\s+(?:còn|bị|thấy|hề|có|quá))*\\s+(?:${w})${R}`, 'giu'), ' '), w);
const catOf = s => { for (const [c, w] of CATRX) if (has(s, w)) return c; return 'Khác'; };
const KIN = ['mẹ', 'bố', 'vợ', 'chồng', 'em trai', 'em gái', 'anh trai', 'chị gái', 'con trai', 'con gái', 'ông nội', 'bà nội', 'ông ngoại', 'bà ngoại', 'sếp'];
function read(text, known = []) {
  const s = N(text), o = { chips: [] }; let rest = s, m;
  const num = v => parseFloat(v.replace(',', '.')), put = (k, v, l, t) => o.chips.push({ k, v, l, t });
  if (m = s.match(/ngủ(?!\s*(?:gật|quên|trưa|nướng))[^\d.!?]{0,16}(\d+(?:[.,]\d+)?)\s*(?:tiếng|giờ|h)(?!\p{L})(\s*rưỡi|\s*(\d{1,2})(?!\d))?/iu)) {
    const at = /lúc|hồi/iu.test(m[0]); const h = num(m[1]) + (/rưỡi/i.test(m[2] || '') ? .5 : m[3] ? +m[3] / 60 : 0);
    if (!at && h > 0 && h <= 16) { put('sleep', h, 'Giấc ngủ', hm(h)); rest = rest.replace(m[0], ' '); }
  }
  let sum = 0, inc = 0;
  const RX = /(?<![\d.,])(?:(\d+)\s*(?:tr|triệu)\s*(\d)(?!\d)|(\d+(?:[.,]\d+)?)\s*(k|nghìn|ngàn|tr|triệu|tỷ|tỉ)(\s*rưỡi)?(?!\p{L})|(\d{1,3}(?:[.,]\d{3})+|\d{4,})\s*(?:đ|đồng|vnd)(?!\p{L}))/giu;
  rest = rest.replace(/chạy(?: bộ)?(?: được)?\s+\d+(?:[.,]\d+)?\s*k(?!\p{L})|\d+(?:[.,]\d+)?\s*k\s+bước/giu, ' ');
  rest = rest.replace(RX, (all, a, b, c, u, half, d) => { const unit = u && /^t[ỷỉ]/i.test(u) ? 1e9 : u && /^t/i.test(u) ? 1e6 : 1e3; sum += a ? +a * 1e6 + +b * 1e5 : c ? num(c) * unit + (half ? unit / 2 : 0) : +d.replace(/[.,]/g, ''); return ' '; });
  if (sum) { inc = has(s, 'nhận lương|lương về|được thưởng|tiền thưởng|nhận được|được trả|bán được|thu về'); put('money', inc ? sum : -sum, inc ? 'Thu' : 'Chi', vnd(sum)); if (!inc) { const g = catOf(s); put('cat', g, 'Nhóm chi', g); if (has(s, 'cho đỡ (?:stress|buồn|mệt|căng|bực)|tự thưởng|bốc đồng|tiện tay mua|mua cho vui|chốt đơn|không định mua|giải sầu|xả stress')) put('why', 'feel', 'Lý do chi', 'theo cảm xúc'); } }
  const sy = SYM.filter(w => said(s, w)).map(w => SYM1[w] || w)[0];
  if (sy) { put('sym', sy, 'Triệu chứng', sy); const v = s.match(/(\d{1,2})\s*\/\s*10(?!\d)/), sev = v && +v[1] <= 10 ? +v[1] : has(s, 'dữ dội|rất nặng|kinh khủng|không chịu nổi') ? 8 : has(s, 'nặng|đau lắm|nhiều') ? 6 : has(s, 'nhẹ|âm ỉ|hơi') ? 3 : null; if (sev != null) put('sev', sev, 'Mức độ', sev + '/10'); if (v) rest = rest.replace(v[0], ' '); }
  if (said(s, ACT)) { const v = s.match(/(\d+)\s*phút/i) , g = s.match(/(\d+(?:[.,]\d+)?)\s*tiếng/i), mn = v ? +v[1] : g && !/ngủ/i.test(s) ? num(g[1]) * 60 : 0; put('act', mn && mn <= 600 ? mn : 1, 'Vận động', mn && mn <= 600 ? mn + ' phút' : 'có'); }
  if (m = rest.match(/(\d+(?:[.,]\d+)?)\s*(tiếng|phút)(\s*rưỡi)?(?!\s*(?:nữa|trước))(?!\p{L})/iu)) { const v = num(m[1]) * (/^t/i.test(m[2]) ? 60 : 1) + (m[3] ? 30 : 0); if (v > 0 && v <= 1440) { put('dur', v, 'Thời gian', hm(v / 60)); rest = rest.replace(m[0], ' '); } }
  if (m = rest.match(/(?<![\d/])(\d{1,2})\s*(?:(?:h|:|giờ)\s*(\d{2})?|(?=\s*rưỡi))(?!\p{L})(\s*rưỡi)?/iu)) { let h = +m[1]; const mi = m[3] ? 30 : +(m[2] || 0); if (h < 12 && h > 0 && has(rest, 'tối|chiều|đêm') && !(h < 5 && has(rest, 'đêm'))) h += 12; if (h < 24 && mi < 60) put('at', pad(h) + ':' + pad(mi), 'Lúc', pad(h) + ':' + pad(mi)); }
  let ms = s;
  MOODS.forEach(w => { const x = new RegExp(`${L}(?:(không|chẳng|chả|chưa|hết|đỡ|bớt)(?:\\s+(?:còn|thấy|hề|quá|bị|phải))*\\s+)?${w}${R}(?!\\s*${w === 'lo' ? '(?:việc|cho|liệu|xong|toan)' : w === 'vui' ? 'lòng' : w === 'căng' ? '(?:tin|thẳng da)' : w === 'sợ' ? 'rằng' : '\\u0000'})`, 'giu'); let hit = 0; ms = ms.replace(x, (a, neg) => { if (!neg) hit = 1; return ' '; }); if (hit && !o.chips.some(c => c.k === 'mood' && c.v === (SAME[w] || w))) put('mood', SAME[w] || w, 'Cảm thấy', SAME[w] || w); });
  const who = new Map();
  KIN.forEach(k => { if (has(s, k)) who.set(k, k); });
  if (has(s, '(?:với|gọi|cho|gặp|thăm|cùng) ba') || has(s, 'ba mẹ')) who.set('ba', 'ba');
  for (const x of s.matchAll(/(?<!\p{L})(anh|chị|em|cô|chú|bác|bạn|thầy|dì|cậu)\s+(\p{Lu}\p{Ll}+)/gu)) who.set((x[1] + ' ' + x[2]), x[1] + ' ' + x[2]);
  for (const x of s.matchAll(/(?<!\p{L})(?:với|gặp|gọi|cho|nhắn|cùng|gửi)\s+(\p{Lu}\p{Ll}+)/gu)) who.set(x[1], x[1]);
  known.forEach(k => { const last = k.split(' ').pop(); if (last[0] !== last[0].toLowerCase() && new RegExp(`${L}${last}${R}`, 'u').test(s) && ![...who.keys()].some(w => w.split(' ').pop() === last)) who.set(k, k); });
  who.forEach(v => put('who', v, 'Có mặt', v));
  const pl = s.replace(/(?:quyết|ổn|nhất|xác|khẳng|quy|kiên|giả|chỉ|phủ|cố|nhận) định/giu, ' ').replace(/(?<=\p{Ll} )Mai(?!\p{L})/gu, ' '), VERB = '(?:gửi|nộp|làm|gọi|mua|trả|đi|viết|đặt|sửa|xong|hỏi|nói|học|đọc|dọn|đóng|chuẩn bị|hoàn thành|trình|chốt|hẹn)';
  if (!has(pl, 'đã|rồi|không cần|chưa cần|không định|chẳng cần|hôm qua') && has(pl, `ngày mai|sáng mai|chiều mai|tối mai|mai|ngày kia|tuần sau|tháng sau|sẽ|định|hứa|(?:phải|cần|nhớ)\\s+${VERB}`)) put('plan', 1, 'Dự định', 'việc sẽ làm');
  if (has(s, '(?:mình|tôi|em|con)?\\s*(?:muốn|mong|ước gì|ước mình)') && !has(s, 'không muốn|chẳng muốn|(?:nó|họ|khách|mẹ|sếp|bố|chồng|vợ) muốn')) put('want', 1, 'Điều muốn', 'giữ trong Của mình');
  o.day = has(s, 'hôm kia') ? -2 : has(s, 'hôm qua|tối qua|chiều qua|sáng qua|đêm qua') ? (o.chips.some(c => c.k === 'sleep') && !has(s, 'hôm qua') ? 0 : -1) : 0; /* "tối qua ngủ 5 tiếng" là giấc ngủ ghi cho sáng nay */
  const ks = o.chips.map(c => c.k), fam = o.chips.some(c => c.k === 'who' && (KIN.includes(c.v) || c.v === 'ba') && c.v !== 'sếp');
  o.dom = ks.includes('sym') ? 3 : has(s, 'họp|dự án|khách|sếp|công ty|báo giá|bản vẽ|deadline|đồng nghiệp|công việc|nộp|hồ sơ') ? 1 : ks.includes('sleep') || has(s, 'chạy bộ|tập|đau|ốm|khám|thuốc|đi bộ|ngủ') ? 3 : fam ? 2 : has(s, 'đọc sách|học|khóa học|nhận ra|bài học') || ks.includes('want') ? 4 : ks.includes('money') ? 0 : ks.includes('who') ? 2 : null;
  return o;
}
const entry = (text, chips, date, extra = {}) => {
  const e = { id: uid(), u: Date.now(), date, t: '', x: N(text).trim(), dom: null, mood: [], who: [], ...extra };
  chips.forEach(c => { if (c.k === 'mood' || c.k === 'who') e[c.k].push(c.v); else if (c.k === 'plan') e.plan = 'open'; else if (c.k === 'want') e.want = 1; else if (c.k === 'at') e.t = c.v; else e[c.k] = c.v; });
  if (e.dom == null && e.mood.length) e.dom = 5;
  return e;
};

/* Xác suất gặp chênh lệch lớn chừng này nếu hai điều không liên quan (Fisher, hai phía) */
const LF = [0]; const lf = n => { while (LF.length <= n) LF.push(LF[LF.length - 1] + Math.log(LF.length)); return LF[n]; };
function fisher(a, n1, b, n2) {
  const k = a + b, n = n1 + n2, base = lf(n1) + lf(n2) + lf(k) + lf(n - k) - lf(n), P = x => Math.exp(base - lf(x) - lf(n1 - x) - lf(k - x) - lf(n2 - k + x)), p0 = P(a) * (1 + 1e-9); let p = 0;
  for (let x = Math.max(0, k - n2); x <= Math.min(k, n1); x++) { const q = P(x); if (q <= p0) p += q; } return Math.min(1, p);
}
/* ---------- Dữ liệu: mỗi món có id và mốc sửa u; xóa để lại dấu, để gộp hai máy không làm sống lại ----------
   Lược đồ: tên trường -> hàm nhận giá trị, trả undefined nếu không hợp lệ. Dấu ! ở cuối tên là bắt buộc. */
const isD = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && iso(D(v)) === v;
const T = {
  s: n => v => typeof v === 'string' && v.trim() ? N(v).slice(0, n) : undefined,
  n: (a, b) => v => typeof v === 'number' && isFinite(v) && v >= a && v <= b ? v : undefined,
  cat: v => CATS.includes(v) ? v : typeof v === 'string' && v ? 'Khác' : undefined, /* tệp từ ngoài chỉ được dùng các nhóm chi có sẵn */
  e: (...l) => v => l.includes(v) ? v : undefined, d: v => isD(v) ? v : undefined, b: v => v ? 1 : undefined,
  t: v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : undefined, id: v => typeof v === 'string' && /^[\w@.-]{1,80}$/.test(v) ? v : undefined,
  a: (n = 60, m = 20) => v => Array.isArray(v) ? v.filter(x => typeof x === 'string').map(x => N(x).slice(0, n)).slice(0, m) : undefined,
  bag: v => { if (!v || typeof v !== 'object' || Array.isArray(v)) return; const o = {}; Object.entries(v).slice(0, 60).forEach(([k, x]) => { if (!/^[\w.:-]{1,40}$/.test(k)) return; const y = typeof x === 'number' && isFinite(x) ? x : typeof x === 'string' ? N(x).slice(0, 400) : T.a(200, 20)(x); if (y !== undefined) o[k] = y; }); return o; },
  l: (f, m = 400) => v => Array.isArray(v) ? v.slice(0, m).map(x => fit(x, f)).filter(Boolean) : undefined,
  na: (m, a, b) => v => Array.isArray(v) && v.length <= m && v.every(x => x === null || typeof x === 'number' && x >= a && x <= b) ? v : undefined
};
const MON = T.n(-1e13, 1e13), POS = T.n(0, 1e13), DOMI = T.n(0, 5), FIVE = T.n(1, 5);
const SCHEMA = {
  entries: { 'date!': T.d, t: T.t, 'x!': T.s(4000), dom: DOMI, mood: T.a(), who: T.a(), sleep: T.n(0, 24), money: MON, dur: T.n(0, 1440), plan: T.e('open', 'done', 'moved', 'drop'), want: T.b, cat: T.cat, why: T.e('need', 'plan', 'feel', 'social'), sym: T.s(60), sev: T.n(0, 10), act: T.n(0, 1440), src: T.s(12), rid: T.id, cut: v => { if (!v || typeof v !== 'object') return; const o = {}; Object.entries(v).slice(0, 60).forEach(([i, k]) => { if (/^\d+$/.test(i) && ['fact', 'read', 'ass'].includes(k)) o[i] = k; }); return o; }, links: v => Array.isArray(v) ? v.filter(l => l && T.id(l.id)).slice(0, 20).map(l => ({ id: l.id, why: T.s(400)(l.why) || '' })) : undefined },
  pulses: { 'date!': T.d, mood: FIVE, stress: FIVE, energy: FIVE, conn: FIVE, sleep: T.n(0, 24) },
  facts: { 'key!': T.s(40), 'date!': T.d, v: v => typeof v === 'number' && isFinite(v) || typeof v === 'string' ? (typeof v === 'string' ? N(v).slice(0, 2000) : v) : T.a(200, 30)(v), src: T.s(20) },
  tests: { 'scale!': T.s(20), 'date!': T.d, 'ans!': T.na(40, 0, 10), score: T.n(0, 1000), hard: T.n(0, 3) },
  money: { 'kind!': T.e('asset', 'debt', 'in', 'out'), 'name!': T.s(80), 'amt!': POS, liquid: T.b, rate: T.n(0, 1000), pay: POS, day: T.n(1, 31), cat: T.cat, date: T.d, end: T.d },
  budgets: { 'cat!': T.cat, 'amt!': POS },
  goals: { 'title!': T.s(200), dom: DOMI, why: T.s(600), target: POS, saved: POS, by: T.d, date: T.d, end: T.d, st: T.e('on', 'done', 'drop') },
  exps: { 'title!': T.s(300), k: T.e('try', 'keep', 'need', 'shy'), dom: DOMI, about: T.s(600), want: T.s(400), when: T.s(300), small: T.s(300), risk: T.s(300), mine: T.s(400), metric: T.s(60), key: T.s(200), guess: T.s(200), 'from!': T.d, days: T.n(1, 366), end: T.d, st: T.e('on', 'done'), learn: T.e('keep', 'fix', 'drop', 'nil'), note: T.s(2000), goal: T.id, logs: T.l({ 'date!': T.d, ok: T.n(0, 1), why: T.s(40), note: T.s(300) }) },
  people: { 'name!': T.s(60), rel: T.s(60), close: FIVE, want: FIVE, help: T.a(40, 8), note: T.s(1000), bound: T.s(600), last: T.d },
  skills: { 'name!': T.s(100), now: FIVE, need: FIVE, next: T.s(300), proof: T.s(600), date: T.d },
  options: { 'title!': T.s(200), about: T.s(200), gain: T.s(600), cost: T.s(600), know: T.s(600), pick: T.b },
  health: { 'kind!': T.e('cond', 'med', 'allergy', 'past', 'family'), 'x!': T.s(300), date: T.s(40) },
  talks: { 'topic!': T.s(20), 'date!': T.d, title: T.s(200), told: T.a(1200, 30), read: T.l({ 'x!': T.s(600), sure: T.s(30), ok: T.e('yes', 'no', '') }, 20), miss: T.a(300, 20), next: T.s(300), risk: T.b },
  lines: { 'x!': T.s(400), date: T.d },
  marks: { 'key!': T.s(200), v: T.e('yes', 'no', 'hide', 'seen'), note: T.s(400), date: T.d },
  /* Chương trình của chuyên gia. base: số đã chốt lúc bắt đầu; logs: mỗi ngày một dòng, v là việc đã làm và số đã đo */
  plans: { 'prog!': T.id, 'from!': T.d, st: T.e('on', 'done', 'stop'), wk: T.n(1, 60), end: T.d, seen: T.d, base: v => T.bag(v), logs: T.l({ 'date!': T.d, v: v => T.bag(v) }), chk: T.l({ 'date!': T.d, wk: T.n(1, 60), did: T.n(0, 100), of: T.n(0, 100), m: T.n(-1e13, 1e13), x: T.s(600) }, 60) },
  /* Nhịp mỗi ngày. habits: việc tốt đang giữ; ticks: ngày nào làm (1 đủ, 0.5 bản nhỏ, 0 không làm); watch: thói quen xấu đang canh; slips: số lần trong ngày (0 là biết chắc không có); pulls: mỗi lần được nhắc ở mốc ba lần và cách đã chọn */
  habits: { 'key!': T.id, x: T.s(80), f: T.e('suc', 'tien', 'tam', 'phat'), lv: T.n(0, 9), at: T.t, cue: T.s(200), 'from!': T.d, end: T.d, seen: T.d, st: T.e('on', 'nep', 'stop') },
  ticks: { 'h!': T.id, 'date!': T.d, 'v!': T.n(0, 1) },
  watch: { 'k!': T.id, 'from!': T.d, st: T.e('on', 'mute', 'stop') },
  slips: { 'k!': T.id, 'date!': T.d, 'n!': T.n(0, 50) },
  pulls: { 'k!': T.id, 'date!': T.d, n: T.n(0, 99), at0: T.n(0, 50), why: T.id, plan: T.s(400), 'st!': T.e('do', 'skip') },
  vitals: { 'kind!': T.e('bp', 'kg'), 'date!': T.d, 'a!': T.n(1, 400), b: T.n(1, 300), t: T.t },
  works: { 'kind!': T.e('nghi', 'lo', 'mem', 'quyet'), 'date!': T.d, 'a!': T.a(800, 12) },
  reviews: { 'span!': T.e('week', 'month'), 'date!': T.d, guess: T.s(200), learn: T.s(1000), next: T.s(400) }
};
const fit = (x, f) => { if (!x || typeof x !== 'object') return null; const o = {}; for (const [k0, g] of Object.entries(f)) { const need = k0.endsWith('!'), k = need ? k0.slice(0, -1) : k0, v = x[k] == null ? undefined : g(x[k]); if (v === undefined) { if (need) return null; } else o[k] = v; } return o; };
const SETS = Object.keys(SCHEMA);
const blank = () => { const o = { app: 'kien-tao', v: 2 }; SETS.forEach(k => o[k] = []); return o; };
function merge(a, b) { const o = blank(); SETS.forEach(k => { const m = new Map(); [...(a[k] || []), ...(b[k] || [])].forEach(x => { const y = m.get(x.id); if (!y || x.u > y.u || x.u === y.u && (x.del && !y.del || !x.del === !y.del && JSON.stringify(x) > JSON.stringify(y))) m.set(x.id, x); }); o[k] = [...m.values()]; }); return o; }
/* Lựa chọn ở bản đầu chuyển thành thay đổi ở bản này, giữ nguyên lời người dùng */
const fromV1 = c => c.del ? c : ({ id: c.id, u: c.u, k: c.k, title: c.how || c.want || c.about || 'Lựa chọn từ bản trước', about: c.about, want: c.want, mine: c.mine, key: c.key, guess: c.guess, from: c.from, end: c.end, days: 28, st: c.end || c.k !== 'try' ? 'done' : 'on', learn: { fit: 'keep', off: 'drop', nil: 'nil' }[c.learn], note: c.note, logs: [...new Set(Array.isArray(c.did) ? c.did : [])].map(date => ({ date, ok: 1 })) });
/* Tệp nhập có thể hỏng hoặc bị sửa: chỉ nhận đúng kiểu, bỏ phần lạ */
function check(d) {
  if (!d || typeof d !== 'object' || d.app !== 'kien-tao') throw Error('Đây không phải tệp của Kiến Tạo.'); if (d.v !== 1 && d.v !== 2) throw Error('Tệp này thuộc phiên bản mới hơn, bản này chưa đọc được.');
  const src = d.v === 1 ? { ...d, exps: (Array.isArray(d.choices) ? d.choices : []).filter(c => c && typeof c === 'object').map(fromV1) } : d, o = blank(); let bad = 0;
  SETS.forEach(k => (Array.isArray(src[k]) ? src[k] : []).forEach(x => {
    if (!x || !T.id(x.id) || typeof x.u !== 'number' || !isFinite(x.u)) { bad++; return; }
    const r = { id: x.id, u: x.u }; if (x.del) { o[k].push({ ...r, del: 1 }); return; }
    const f = fit(x, SCHEMA[k]); if (!f) { bad++; return; }
    if (k === 'entries') { f.mood ||= []; f.who ||= []; f.t ||= ''; f.dom ??= null; } if (k === 'exps') f.logs ||= [];
    o[k].push({ ...r, ...f });
  })); return { data: o, bad };
}
/* ---------- Nhập nhiều dòng: tin nhắn ngân hàng, tệp CSV sao kê, hoặc danh sách tự gõ ---------- */
const amount = s => { const m = String(s ?? '').replace(/\s|VND|đ(?!\p{L})|₫/giu, ''); if (!m || !/^[+-]?\(?[\d.,]+\)?$/.test(m)) return NaN; const neg = /^-|\(/.test(m); let v = m.replace(/[+()-]/g, ''); v = /^\d{1,3}([.,]\d{3})+([.,]\d{1,2})?$/.test(v) ? v.replace(/[.,]\d{1,2}$/, x => /^[.,]\d{3}$/.test(x) ? x : '').replace(/[.,]/g, '') : v.replace(',', '.'); return (neg ? -1 : 1) * parseFloat(v); };
const dateIn = (s, today) => { let m = String(s).match(/(\d{4})-(\d\d)-(\d\d)/); if (m) return isD(m[0]) ? m[0] : null; m = String(s).match(/(?<!\d)(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{4}|\d{2}))?(?!\d)/); if (!m) return null; let y = m[3] ? +m[3] : +today.slice(0, 4); if (y < 100) y += 2000; let d = `${y}-${pad(m[2])}-${pad(m[1])}`; if (!isD(d)) return null; if (!m[3] && d > today) d = `${y - 1}-${pad(m[2])}-${pad(m[1])}`; return isD(d) ? d : null; };
const cells = (l, sep) => { const o = []; let c = '', q = 0; for (let i = 0; i < l.length; i++) { const h = l[i]; if (h === '"') { if (q && l[i + 1] === '"') { c += '"'; i++; } else q = !q; } else if (h === sep && !q) { o.push(c.trim()); c = ''; } else c += h; } o.push(c.trim()); return o; };
function bulk(text, today) {
  const L0 = N(text).replace(/\r/g, '').split('\n').filter(l => l.trim()).slice(0, 5000), out = [], bad = [];
  const plain = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  let hi = -1, sep = ',', col = null;
  for (let i = 0; i < Math.min(L0.length, 30) && !col; i++) for (const sp of [',', ';', '\t']) { const h = cells(L0[i], sp).map(plain); if (h.length < 3) continue; const f = rx => h.findIndex(x => rx.test(x)); const c = { d: f(/ngay|date/), out: f(/ghi no|debit|tien ra|chi ra|rut/), inn: f(/ghi co|credit|tien vao|thu vao|nop/), a: f(/so tien|amount|gia tri|phat sinh/), x: f(/noi dung|dien giai|mo ta|description|detail|ghi chu/) }; if (c.d >= 0 && (c.a >= 0 || c.out >= 0 || c.inn >= 0)) { hi = i; sep = sp; col = c; break; } }
  const add1 = (date, money, x) => { if (!date || date > today || !isFinite(money) || !money || Math.abs(money) > 1e12) return false; x = (x || '').replace(/\s+/g, ' ').trim().slice(0, 300) || (money > 0 ? 'Tiền vào' : 'Tiền ra'); const low = x.toLowerCase(), g = catOf(low) !== 'Khác' ? catOf(low) : catPlain(plain(x)); out.push({ date, money: Math.round(money), x, cat: money < 0 ? g : undefined }); return true; };
  L0.forEach((l, i) => {
    if (i === hi || col && i < hi) return; let ok = false;
    if (col) { const c = cells(l, sep), o = col.out >= 0 ? Math.abs(amount(c[col.out])) || 0 : 0, n = col.inn >= 0 ? Math.abs(amount(c[col.inn])) || 0 : 0, v = o || n ? n - o : amount(c[col.a]); ok = add1(dateIn(c[col.d] || '', today), v, c[col.x]); }
    else {
      const m = l.match(/([+-])\s?(\d{1,3}(?:[.,]\d{3})+|\d{4,})\s*(?:VND|đ|d(?!\p{L}))?/iu);
      if (m) { const nd = l.match(/(?:ND|nội dung|noi dung|ref)\s*[:.]\s*(.+)$/i); ok = add1(dateIn(l.replace(m[0], ' '), today) || today, (m[1] === '-' ? -1 : 1) * amount(m[2]), nd ? nd[1] : l.replace(m[0], ' ').replace(/\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?/, '')); }
      else { const dl = dateIn(l, today), t = l.replace(/^\s*\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?\s*[:,-]?\s*/, ''), rd = read(t), mo = rd.chips.find(c => c.k === 'money'); ok = !!mo && add1(dl || add(today, rd.day), mo.v, t); if (ok && rd.chips.some(c => c.k === 'why')) out[out.length - 1].why = 'feel'; }
    }
    if (!ok) bad.push(l.slice(0, 120));
  });
  return { rows: out, bad };
}
/* Sao kê thường không dấu */
const catPlain = p => { const M = [['Trả nợ', 'tra no|tra gop|the tin dung'], ['Nhà ở', 'tien nha|thue nha|chung cu'], ['Hóa đơn', 'tien dien|tien nuoc|evn|internet|viettel|vnpt|mobifone|bao hiem'], ['Con cái', 'hoc phi|tien hoc|mau giao'], ['Sức khỏe', 'thuoc|benh vien|phong kham|nha thuoc|pharmacity|long chau'], ['Đi lại', 'xang|petrolimex|grab(?!food)|taxi|be group|gui xe'], ['Mua sắm', 'shopee(?!food)|lazada|tiktok|tiki'], ['Giải trí', 'cgv|netflix|spotify|du lich'], ['Ăn uống', 'grabfood|shopeefood|cafe|coffee|highlands|nha hang|winmart|sieu thi|bach hoa|com |pho |bun ']]; for (const [c, w] of M) if (new RegExp('(?<![a-z])(?:' + w + ')').test(p)) return c; return 'Khác'; };
/* ---------- Mã hóa bằng mật khẩu: PBKDF2-SHA256 600.000 vòng, AES-GCM 256. Quên mật khẩu là mất dữ liệu ---------- */
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }, ub = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const derive = async (pw, salt) => crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(N(pw)), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const newKey = async pw => { const salt = crypto.getRandomValues(new Uint8Array(16)); return { salt: b64(salt), key: await derive(pw, salt) }; };
const lock = async (data, k) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { app: 'kien-tao', enc: 1, salt: k.salt, iv: b64(iv), d: b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k.key, new TextEncoder().encode(JSON.stringify(data))))) }; };
const openKey = async (box, pw) => ({ salt: box.salt, key: await derive(pw, ub(box.salt)) });
const unlock = async (box, k) => { try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub(box.iv) }, k.key, ub(box.d)))); } catch { throw Error('Mật khẩu chưa đúng, hoặc tệp đã hỏng.'); } };
return { DOM, CATS, NEED, SYM, ACT, N, L, R, has, said, catOf, bulk, amount, isD, SCHEMA, WD, MOODS, iso, D, add, diff, long, short, monday, hm, vnd, uid, read, entry, fisher, SETS, blank, merge, check, newKey, lock, openKey, unlock };
})();
if (typeof module !== 'undefined') module.exports = K;

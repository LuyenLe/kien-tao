/* Kiến Tạo, bộ tính tài chính. Mỗi con số đi kèm công thức, nguồn số liệu và giới hạn.
   Không có lời khuyên đầu tư. Các mốc là mốc tham khảo phổ biến, không phải chuẩn bắt buộc. */
if (typeof require !== 'undefined' && typeof K === 'undefined') globalThis.K = require('./core.js');
const FIN = (() => {
const live = l => (l || []).filter(x => !x.del), sum = (l, f) => l.reduce((s, x) => s + (f ? f(x) : x), 0);
const ym = d => d.slice(0, 7), shift = (m, n) => { const [y, k] = m.split('-').map(Number), d = new Date(y, k - 1 + n, 1, 12); return K.iso(d).slice(0, 7); };
const dim = m => { const [y, k] = m.split('-').map(Number); return new Date(y, k, 0).getDate(); }, mName = m => `tháng ${+m.slice(5)}`;
const median = l => { const s = [...l].sort((a, b) => a - b), n = s.length; return n ? n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2 : 0; };
const M = v => (v < 0 ? '−' : '') + short(Math.abs(v));
/* 1.250.000 -> 1,25 triệu */
const short = v => v >= 1e9 ? tr(v / 1e9) + ' tỷ' : v >= 1e6 ? tr(v / 1e6) + ' triệu' : v >= 1e3 ? Math.round(v / 1e3) + ' nghìn' : Math.round(v) + ' đ';
const tr = v => (v >= 100 ? Math.round(v) : v >= 10 ? Math.round(v * 10) / 10 : Math.round(v * 100) / 100).toLocaleString('vi-VN'), pct = v => Math.round(v * 100) + '%';

const book = data => { const m = live(data.money); return { asset: m.filter(x => x.kind === 'asset'), debt: m.filter(x => x.kind === 'debt'), inn: m.filter(x => x.kind === 'in'), out: m.filter(x => x.kind === 'out') }; };
const activeIn = (x, m) => !x.end || ym(x.end) >= m;
/* Một tháng thật: khoản cố định chưa thấy ghi thì tính theo số đã khai, để tháng không bị hụt giả */
function month(data, m, today) {
  const b = book(data), tx = live(data.entries).filter(e => e.money && ym(e.date) === m && e.date <= today), paid = new Set(tx.map(e => e.rid).filter(Boolean)), now = m === ym(today), day = +today.slice(8);
  const cats = {}; let spent = 0, inc = 0; tx.forEach(e => { if (e.money < 0) { const c = e.cat || 'Khác'; cats[c] = (cats[c] || 0) - e.money; spent -= e.money; } else inc += e.money; });
  const due = [...b.out.filter(x => activeIn(x, m)), ...b.debt.filter(x => x.pay && x.amt > 0).map(x => ({ ...x, amt: Math.min(x.pay, x.amt * (1 + (x.rate || 0) / 1200)), cat: 'Trả nợ' }))].filter(x => !paid.has(x.id)).map(x => ({ id: x.id, name: x.name, amt: x.amt, cat: x.cat || 'Khác', day: x.day || null, late: now && !!x.day && x.day < day }));
  const come = b.inn.filter(x => activeIn(x, m) && !paid.has(x.id)).map(x => ({ id: x.id, name: x.name, amt: x.amt, day: x.day || null }));
  return { m, tx, inc, spent, cats, due, come, dueSum: sum(due, x => x.amt), comeSum: sum(come, x => x.amt), n: tx.length };
}
const fullMonths = (data, today, k = 6) => { const cur = ym(today), o = []; for (let i = k; i >= 1; i--) { const m = month(data, shift(cur, -i), today); if (m.tx.filter(e => e.money < 0 && !e.rid).length >= 8) o.push(m); } return o; };

function snapshot(data, today) {
  const b = book(data), fact = k => { const l = live(data.facts).filter(f => f.key === k && f.date <= today).sort((x, y) => x.date.localeCompare(y.date) || x.u - y.u); return l.length ? l[l.length - 1].v : undefined; };
  const full = fullMonths(data, today), last3 = full.slice(-3), S = { full, src: {}, m: {} };
  const decInc = sum(b.inn, x => x.amt), fixedOut = sum(b.out, x => x.amt), debtPay = sum(b.debt.filter(x => x.amt > 0), x => Math.min(x.pay || 0, x.amt * (1 + (x.rate || 0) / 1200)));
  const real = last3.length >= 2, avg = f => sum(last3, f) / last3.length;
  let income, inSrc; if (real && avg(m => m.inc) > 0) { income = avg(m => m.inc + m.comeSum); inSrc = `trung bình ${last3.length} tháng đã ghi`; } else if (decInc) { income = decInc; inSrc = 'bạn khai'; }
  const living = real ? avg(m => sum(m.tx.filter(e => e.money < 0 && !e.rid), e => -e.money)) : fact('living'), livSrc = real ? `trung bình ${last3.length} tháng đã ghi` : 'bạn ước chừng';
  const livNeed = real ? avg(m => sum(m.tx.filter(e => e.money < 0 && !e.rid && K.NEED.has(e.cat)), e => -e.money)) : living;
  const hasOut = living != null || fixedOut > 0, expense = hasOut ? fixedOut + debtPay + (living || 0) : undefined;
  const liquid = sum(b.asset.filter(x => x.liquid), x => x.amt), assets = sum(b.asset, x => x.amt), debts = sum(b.debt, x => x.amt), interest = sum(b.debt, x => x.amt * (x.rate || 0) / 1200), hasAsset = b.asset.length > 0;
  const need = hasOut && living != null ? fixedOut + debtPay + (livNeed || 0) : undefined, net = income != null && expense != null && living != null ? income - expense : undefined;
  Object.assign(S, { income, inSrc, living, livSrc, livNeed, fixedOut, debtPay, expense, need, net, liquid, assets, debts, interest, hasAsset, worth: hasAsset || b.debt.length ? assets - debts : undefined, b, real });
  S.fixedR = income ? (fixedOut + debtPay) / income : undefined; S.debtR = income && b.debt.length ? debtPay / income : income ? 0 : undefined; S.saveR = income && net !== undefined ? net / income : undefined; S.months = need && hasAsset ? liquid / need : undefined;
  /* Mức an toàn: xét lần lượt, nêu lý do quyết định. Không cộng điểm */
  const why = []; let lv; 
  if (net !== undefined && net < 0) { lv = 0; why.push(`Mỗi tháng chi nhiều hơn thu khoảng ${short(-net)}.`); }
  if (S.months !== undefined && S.months < 1) { lv = 0; why.push(`Tiền dùng được ngay chỉ đủ khoảng ${days(S.months)} nếu mất thu nhập.`); }
  if (S.debtR > .4) { lv = 0; why.push(`Trả nợ chiếm ${pct(S.debtR)} thu nhập.`); }
  if (lv === undefined && S.months !== undefined) { if (S.months < 3) { lv = 1; why.push(`Dự phòng đủ khoảng ${days(S.months)}, chưa tới 3 tháng.`); } else if (S.months < 6 || S.debtR > .2) { lv = 2; why.push(`Dự phòng đủ khoảng ${days(S.months)}.`); } else { lv = 3; why.push(`Dự phòng đủ khoảng ${days(S.months)}, trả nợ ${pct(S.debtR || 0)} thu nhập.`); } }
  if (lv > 1 && net !== undefined && S.saveR < .05) { lv = 1; why.push('Gần như không để dành thêm được.'); }
  S.level = lv; S.levelName = lv === undefined ? 'Chưa đủ số liệu' : ['Mong manh', 'Đang gây dựng', 'Khá vững', 'Vững'][lv]; S.why = why;
  S.miss = [income == null && 'thu nhập mỗi tháng', living == null && 'tiền ăn ở, đi lại, tiêu vặt mỗi tháng', !hasAsset && 'số tiền dùng được ngay'].filter(Boolean);
  return S;
}
const days = mo => mo >= 1 ? `${tr(Math.round(mo * 10) / 10)} tháng` : `${Math.max(0, Math.round(mo * 30))} ngày`;

/* Từ hôm nay tới cuối tháng còn tiêu được bao nhiêu mỗi ngày mà không âm */
function ahead(data, today) {
  const S = snapshot(data, today), m = month(data, ym(today), today), left = dim(m.m) - +today.slice(8) + 1, goal = sum(live(data.goals).filter(g => g.target && g.st !== 'done' && g.st !== 'drop' && g.by && g.by > today), g => Math.max(0, g.target - (g.saved || 0)) / Math.max(1, monthsTo(today, g.by))), inTotal = m.inc + m.comeSum;
  /* Ghi thiếu khoản chi thì con số sẽ đẹp giả: khi ghi được dưới nửa mức thường, tính theo mức thường và nói rõ */
  const seen = sum(m.tx.filter(e => e.money < 0 && !e.rid), e => -e.money), past = +today.slice(8) - 1, norm = S.living ? S.living / 30.4 * past : undefined, few = past >= 3 && (norm === undefined ? seen === 0 : seen < norm / 2), est = few && norm !== undefined;
  const free = inTotal - m.spent - m.dueSum - (est ? norm - seen : 0);
  return { ...m, few, est, guess: est ? norm - seen : 0, left, inTotal, goal, free, perDay: inTotal ? free / left : undefined, usual: S.living ? S.living / 30.4 : undefined };
}
/* Còn bao lâu mới đủ ba tháng dự phòng nếu để dành hết phần dư; quá lâu thì nói thẳng là cách này chưa đủ */
const toThree = S => { if (!(S.net > 0) || S.liquid === undefined || !S.need) return ''; const gap = Math.max(0, 3 * S.need - S.liquid); if (!gap) return ''; const n = Math.ceil(gap / S.net); return n <= 36 ? `Để dành hết phần dư thì khoảng ${n} tháng nữa đủ ba tháng dự phòng.` : `Phần dư ${short(S.net)} mỗi tháng còn quá ít để tới được ba tháng dự phòng. Cần giảm một khoản lớn, hoặc thêm thu nhập.`; };
const monthsTo = (a, b) => Math.max(.5, K.diff(a, b) / 30.4);
const goalPlan = (g, net, today) => { const left = Math.max(0, (g.target || 0) - (g.saved || 0)), o = { left }; if (g.by && g.by > today) { o.mo = monthsTo(today, g.by); o.need = left / o.mo; if (net !== undefined) o.fit = o.need <= net; } if (net > 0 && left) { o.at = left / net; const d = K.D(today); d.setMonth(d.getMonth() + Math.ceil(o.at)); o.when = K.iso(d); } return o; };

/* Trả nợ: lãi tính theo tháng trên dư nợ, trả tối thiểu mọi khoản, phần thêm dồn vào một khoản, trả xong thì dồn tiếp */
function payoff(debts, extra = 0, how = 'rate') {
  const D = debts.filter(d => d.amt > 0).map(d => ({ id: d.id, name: d.name, b: d.amt, r: (d.rate || 0) / 1200, p: d.pay || 0, i: 0, end: 0 })); if (!D.length) return { months: 0, interest: 0, line: [0], done: [] };
  const pool = sum(D, d => d.p) + extra, line = [sum(D, d => d.b)]; let interest = 0, t = 0;
  if (pool <= 0) return { stuck: true, line };
  while (D.some(d => d.b > .5) && t < 600) {
    t++; let cash = pool; D.forEach(d => { if (d.b > .5) { const i = d.b * d.r; d.b += i; d.i += i; interest += i; } });
    const pay = (d, v) => { const x = Math.min(d.b, v, cash); d.b -= x; cash -= x; if (d.b <= .5 && !d.end) { d.b = 0; d.end = t; } };
    D.forEach(d => pay(d, d.p)); D.filter(d => d.b > .5).sort((x, y) => how === 'rate' ? y.r - x.r || x.b - y.b : x.b - y.b).forEach(d => pay(d, cash));
    line.push(sum(D, d => d.b)); if (t > 12 && line[t] >= line[t - 12]) return { stuck: true, line, interest };
  }
  if (t >= 600) return { stuck: true, line, interest };
  return { months: t, interest, line, done: D.map(d => ({ id: d.id, name: d.name, end: d.end, i: d.i })).sort((a, b) => a.end - b.end) };
}
/* Khoản bất thường: so với chính nhóm đó của bạn, lớn hơn 1,8 lần mức mà 90% khoản khác trong nhóm không vượt qua */
function odd(data, from, today) {
  const g = {}; live(data.entries).forEach(e => { if (e.money < 0 && !e.rid && e.date <= today) (g[e.cat || 'Khác'] ||= []).push(e); }); const o = [];
  Object.entries(g).forEach(([c, l]) => { if (l.length < 8) return; const v = l.map(e => -e.money).sort((a, b) => a - b), md = median(v); l.forEach(e => { const x = -e.money; if (e.date < from || x < 3e5) return; const w = [...v]; w.splice(w.indexOf(x), 1); const top = w[Math.floor((w.length - 1) * .9)]; if (x > top * 1.8 && x > md * 2.5) o.push({ e, md, top, c, x: x / md }); }); });
  return o.sort((a, b) => a.e.money - b.e.money);
}
/* Nhóm chi tháng gần nhất đã trọn so với trung bình các tháng trước đó */
function drift(data, today) {
  const f = fullMonths(data, today); if (f.length < 3) return null; const last = f[f.length - 1], prev = f.slice(0, -1).slice(-3);
  const l = K.CATS.map(c => ({ c, now: last.cats[c] || 0, was: sum(prev, m => m.cats[c] || 0) / prev.length })).map(x => ({ ...x, d: x.now - x.was })).filter(x => Math.abs(x.d) >= 2e5 && Math.abs(x.d) >= x.was * .25).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  return { m: last.m, prev: prev.map(m => m.m), l };
}
/* Vì sao chi: phần chi tùy chọn chia theo lý do người dùng tự ghi, và theo ngày căng hay không căng */
function reasons(data, today, n = 90) {
  const from = K.add(today, -n + 1), L = live(data.entries).filter(e => e.money < 0 && !e.rid && e.date >= from && e.date <= today), opt = L.filter(e => !K.NEED.has(e.cat || 'Khác')), feel = L.filter(e => e.why === 'feel');
  const P = new Map(live(data.pulses).filter(p => p.date >= from && p.stress).map(p => [p.date, p.stress])), hi = [], lo = [], fd = new Set(feel.map(e => e.date)); const day = {}; opt.forEach(e => day[e.date] = (day[e.date] || 0) - e.money); P.forEach((s, d) => (s >= 4 ? hi : lo).push(day[d] || 0));
  const mean = l => l.length ? sum(l) / l.length : 0;
  return { all: sum(L, e => -e.money), opt: sum(opt, e => -e.money), feel: sum(feel, e => -e.money), feelN: feel.length, feelL: feel, hiN: hi.length, loN: lo.length, hiAvg: mean(hi), loAvg: mean(lo), hiFeel: [...P].filter(([d, s]) => s >= 4 && fd.has(d)).length, loFeel: [...P].filter(([d, s]) => s < 4 && fd.has(d)).length, days: n, span: L.length ? K.diff(L.reduce((m, e) => e.date < m ? e.date : m, today), today) + 1 : 0 };
}
const FORMULA = {
  net: ['Dòng tiền ròng', 'Thu nhập − (khoản cố định + trả nợ + chi sinh hoạt)', 'Dương là còn dư, âm là đang ăn vào tiền để dành hoặc phải vay thêm.'],
  fixedR: ['Tỷ lệ chi cố định', '(Khoản cố định + trả nợ) ÷ thu nhập', 'Càng cao thì càng ít chỗ xoay khi có chuyện. Mốc tham khảo hay dùng là khoảng 50%.'],
  debtR: ['Tỷ lệ trả nợ', 'Tiền trả nợ mỗi tháng ÷ thu nhập', 'Cục Bảo vệ Tài chính Người tiêu dùng Mỹ gợi ý giữ dưới 36%, tính trên thu nhập trước thuế. Ở đây tính trên số tiền bạn khai nhận, nên chặt hơn một chút.'],
  saveR: ['Khả năng tích lũy', 'Dòng tiền ròng ÷ thu nhập', 'Phần thu nhập còn lại để dành hoặc trả nợ nhanh hơn.'],
  months: ['Quỹ dự phòng', 'Tiền dùng được ngay ÷ chi thiết yếu một tháng (cố định + trả nợ + sinh hoạt thiết yếu)', 'Nếu mất thu nhập hôm nay thì sống được bao lâu. Mốc hay được nhắc là 3 đến 6 tháng, tùy hoàn cảnh.'],
  worth: ['Tài sản ròng', 'Tổng tài sản − tổng nợ', 'Một ảnh chụp, không nói lên khả năng chi trả hằng tháng.'],
  interest: ['Tiền lãi mỗi tháng', 'Cộng (dư nợ × lãi suất năm ÷ 12)', 'Phần tiền trả mà không làm nợ nhỏ đi. Lãi thật của từng nơi có thể tính theo ngày nên lệch chút ít.'],
  level: ['Mức an toàn', 'Mong manh: chi vượt thu, hoặc dự phòng dưới 1 tháng, hoặc trả nợ trên 40%. Đang gây dựng: dự phòng 1 đến 3 tháng. Khá vững: 3 đến 6 tháng. Vững: từ 6 tháng, trả nợ dưới 20%.', 'Cách xếp này do Kiến Tạo đặt ra để dễ nhìn, không phải xếp hạng tín dụng.']
};
return { month, snapshot, ahead, payoff, odd, drift, reasons, goalPlan, toThree, monthsTo, book, fullMonths, shift, ym, dim, mName, short, M, pct, tr, days, median, sum, FORMULA };
})();
if (typeof module !== 'undefined') module.exports = FIN;

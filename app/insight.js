/* Kiến Tạo, trí tuệ kết nối: ghép mọi lĩnh vực vào cùng một bảng theo ngày rồi tìm điều hay đi cùng nhau.
   Luật chung: chỉ nói "đi cùng" hoặc "xảy ra trước", không nói "vì". Luôn kèm số lần, ngoại lệ, mức chắc và một cách giải thích khác. */
if (typeof require !== 'undefined' && typeof K === 'undefined') { globalThis.K = require('./core.js'); globalThis.FIN = require('./finance.js'); globalThis.H = require('./health.js'); }
const INS = (() => {
const live = l => (l || []).filter(x => !x.del), S = FIN.short, mean = l => l.reduce((a, b) => a + b, 0) / l.length, tr1 = v => (Math.round(v * 10) / 10).toLocaleString('vi-VN');
const NEGM = ['thấp thỏm', 'cô đơn', 'bực', 'cáu', 'buồn', 'lo', 'căng', 'chán', 'giận', 'sợ', 'mệt', 'tiếc'], POSM = ['vui', 'nhẹ nhõm', 'hào hứng', 'biết ơn', 'bình yên'];

/* Mỗi dấu hiệu: lĩnh vực, cách gọi khi đứng đầu câu, cách gọi khi là kết quả, có tự điều chỉnh được không */
const F = {
  sleep_short: { d: 3, when: 'ngủ dưới 6 tiếng', then: 'bạn ngủ dưới 6 tiếng', own: 1, name: 'Ngủ ngắn' },
  stress_hi: { d: 5, when: 'căng thẳng cao', then: 'bạn thấy căng thẳng', name: 'Căng thẳng' },
  mood_low: { d: 5, when: 'tâm trạng xuống', then: 'tâm trạng bạn xuống', name: 'Tâm trạng xuống' },
  mood_good: { d: 5, when: 'tâm trạng tốt', then: 'tâm trạng bạn tốt', name: 'Ngày vui', good: 1 },
  energy_low: { d: 3, when: 'thiếu sức', then: 'bạn thấy thiếu sức', name: 'Thiếu sức' },
  irrit: { d: 5, when: 'dễ cáu, dễ bực', then: 'bạn dễ cáu, dễ bực', name: 'Dễ cáu' },
  worry: { d: 5, when: 'lo lắng', then: 'bạn lo lắng', name: 'Lo lắng' },
  spend_hi: { d: 0, when: 'chi tùy hứng nhiều', then: 'bạn chi nhiều cho những thứ không thiết yếu', name: 'Chi nhiều', own: 1 },
  feel_buy: { d: 0, when: 'có mua theo cảm xúc', then: 'bạn mua theo cảm xúc', name: 'Mua theo cảm xúc', own: 1 },
  conflict: { d: 2, when: 'có cãi vã', then: 'có cãi vã với người thân', name: 'Cãi vã' },
  late_work: { d: 1, when: 'làm việc muộn', then: 'bạn làm việc muộn', name: 'Làm việc muộn', own: 1 },
  exercise: { d: 3, when: 'có vận động', then: 'bạn có vận động', name: 'Vận động', own: 1, good: 1 },
  alcohol: { d: 3, when: 'có uống rượu bia', then: 'bạn uống rượu bia', name: 'Rượu bia', own: 1 },
  family: { d: 2, when: 'có thời gian với người thân', then: 'bạn có thời gian với người thân', name: 'Ở bên người thân', own: 1, good: 1 },
  friend: { d: 2, when: 'có gặp hoặc gọi bạn bè', then: 'bạn gặp hoặc gọi bạn bè', name: 'Gặp bạn bè', own: 1, good: 1 },
  screen: { d: 4, when: 'dùng điện thoại tới khuya', then: 'bạn dùng điện thoại tới khuya', name: 'Điện thoại khuya', own: 1 },
  bills: { d: 0, when: 'có nhắc tới áp lực tiền', then: 'bạn nhắc tới áp lực tiền', name: 'Áp lực tiền' },
  moved: { d: 4, when: 'có việc bị dời', then: 'có việc bạn định làm bị dời', name: 'Dời việc' }
};
const TXT = {
  conflict: 'cãi nhau|to tiếng|cãi vã|gắt với|quát|giận nhau|lạnh nhạt|chiến tranh lạnh|cãi', alcohol: 'bia|rượu|nhậu', screen: '(?:lướt|xem|nghịch|cày) (?:điện thoại|tiktok|facebook|phim|youtube)[^.]{0,20}(?:khuya|muộn|1 giờ|2 giờ|12 giờ|nửa đêm)|điện thoại tới khuya|điện thoại khuya',
  late: 'họp tối|họp tới (?:7|8|9|10|19|20|21|22)|làm tới khuya|làm khuya|làm việc tới (?:9|10|11|12|21|22|23)|tăng ca|ở lại công ty|mở laptop|làm nốt|trả lời việc', bills: 'hết tiền|thiếu tiền|trả nợ|lo tiền|chưa có tiền|tiền nhà|kẹt tiền|chuyện tiền|vì tiền'
};
const feat = k => { if (F[k]) return F[k]; const s = k.slice(4); return { d: 3, when: 'bị ' + s, then: 'bạn bị ' + s, name: s[0].toUpperCase() + s.slice(1) }; };

/* Bảng theo ngày. Giá trị undefined nghĩa là "không biết", khác với false là "không có" */
function table(data, today) {
  const T = new Map(), day = d => { if (!T.has(d)) T.set(d, { e: [], p: null }); return T.get(d); };
  live(data.entries).forEach(e => { if (e.date <= today) day(e.date).e.push(e); }); live(data.pulses).forEach(p => { if (p.date <= today) day(p.date).p = p; });
  /* Việc đã chạm và lần trượt đã chạm cũng là ghi chép: đi bộ là có vận động, "mua bốc đồng" là mua theo cảm xúc. Nói rõ "không có" thì tin lời đó */
  const mv = new Set(live(data.habits).filter(h => h.key === 'di' || h.key === 'co').map(h => h.id)), SL = { mua: 'feel_buy', cau: 'conflict', ruou: 'alcohol', luot: 'screen', toi: 'late_work' }, tap = [];
  live(data.ticks).forEach(x => { if (x.v > 0 && x.date <= today && mv.has(x.h)) tap.push([x.date, 'exercise', true]); }); live(data.slips).forEach(x => { if (x.date <= today && SL[x.k]) tap.push([x.date, SL[x.k], x.n > 0]); }); tap.forEach(x => day(x[0]));
  const opt = [], prs = new Map(live(data.people).map(p => [p.name, p])); T.forEach(r => { r.opt = r.e.reduce((s, e) => s + (e.money < 0 && !e.rid && !K.NEED.has(e.cat || 'Khác') ? -e.money : 0), 0); if (r.opt) opt.push(r.opt); }); opt.sort((a, b) => a - b); const hi = opt.length >= 10 ? opt[Math.floor(opt.length * .6)] : Infinity;
  const syms = {}; T.forEach(r => new Set(r.e.map(e => e.sym).filter(Boolean)).forEach(s => syms[s] = (syms[s] || 0) + 1)); const SY = Object.keys(syms).filter(s => syms[s] >= 5 && s !== 'mất ngủ');
  T.forEach((r, d) => {
    const p = r.p || {}, m = r.e.flatMap(e => e.mood || []), sl = p.sleep ?? r.e.find(e => e.sleep != null)?.sleep, seen = r.e.some(e => e.src !== 'import'), any = f => seen || r.p ? r.e.some(f) : undefined, tx = rx => any(e => K.said(e.x, rx)), f = {};
    r.sleep = sl; r.stress = p.stress; r.mood = p.mood; r.energy = p.energy;
    f.sleep_short = sl == null ? undefined : sl < 6; f.stress_hi = p.stress ? p.stress >= 4 : m.length ? (m.includes('căng') ? true : undefined) : undefined;
    f.mood_low = p.mood ? p.mood <= 2 : m.length ? m.some(x => NEGM.includes(x)) && !m.some(x => POSM.includes(x)) : undefined; f.mood_good = p.mood ? p.mood >= 4 : m.length ? m.some(x => POSM.includes(x)) && !m.some(x => NEGM.includes(x)) : undefined;
    f.energy_low = p.energy ? p.energy <= 2 : undefined; f.irrit = any(e => (e.mood || []).some(x => ['bực', 'cáu', 'giận'].includes(x))); f.worry = any(e => (e.mood || []).some(x => ['lo', 'thấp thỏm', 'sợ'].includes(x)));
    f.spend_hi = r.e.some(e => e.money < 0) || seen ? r.opt >= hi : undefined; f.feel_buy = any(e => e.why === 'feel'); f.conflict = tx(TXT.conflict); f.alcohol = tx(TXT.alcohol); f.screen = tx(TXT.screen); f.bills = any(e => K.said(e.x, TXT.bills) || e.dom === 0 && (e.mood || []).some(x => NEGM.includes(x)));
    f.late_work = any(e => K.said(e.x, TXT.late) || e.dom === 1 && e.t >= '19:30' || e.dom === 1 && e.dur >= 600);
    f.exercise = any(e => e.act > 0 || K.said(e.x, K.ACT)); f.family = any(e => (e.dom === 2 || (e.who || []).some(w => /^(mẹ|bố|ba|vợ|chồng|con|em|anh|chị|ông|bà)/.test(w) && w !== 'sếp')) && !K.said(e.x, TXT.conflict) && !(e.money < 0) && !(e.mood || []).some(x => NEGM.includes(x)) && (e.dom === 2)); f.friend = any(e => K.said(e.x, '(?:gặp|gọi|cà phê với|ăn với|đi với|nói chuyện với) (?:bạn|hội)') || (e.who || []).some(w => { const P = prs.get(w); return P && /bạn/i.test(P.rel || ''); }) && !(e.dom === 1));
    f.moved = any(e => e.plan === 'moved'); SY.forEach(s => f['sym:' + s] = any(e => e.sym === s)); r.f = f; r.we = [0, 6].includes(K.D(d).getDay());
  });
  tap.forEach(([d, k, v]) => { T.get(d).f[k] = v; });
  T.syms = SY; return T;
}
/* Các cặp trùng nghĩa hoặc quá hiển nhiên thì không so */
const SAMEISH = [['stress_hi', 'mood_low', 'worry', 'irrit', 'mood_good'], ['spend_hi', 'feel_buy'], ['energy_low', 'mood_low', 'mood_good'], ['family', 'friend'], ['conflict', 'irrit', 'family'], ['bills', 'worry', 'stress_hi']];
const dull = (a, b) => a === b || SAMEISH.some(g => g.includes(a) && g.includes(b)) || a.startsWith('sym:') && b.startsWith('sym:');
const CAUSES = ['sleep_short', 'late_work', 'stress_hi', 'conflict', 'alcohol', 'screen', 'exercise', 'family', 'friend', 'bills', 'feel_buy'], OUTS = ['sleep_short', 'stress_hi', 'mood_low', 'mood_good', 'energy_low', 'irrit', 'spend_hi', 'feel_buy', 'conflict', 'moved', 'exercise'];

function links(data, today) {
  const T = table(data, today), D = [...T.keys()].sort(), out = [], first = D[0], n = D.length; const R = { list: [], days: n, span: n ? K.diff(first, today) + 1 : 0, tested: 0, T, nPulse: D.filter(d => T.get(d).p).length };
  if (n < 14) return R;
  const mid = D[Math.floor(n / 2)], cand = [], outs = [...OUTS, ...T.syms.map(s => 'sym:' + s)];
  const rows = (a, b, lag) => { const o = []; D.forEach(d => { const x = T.get(d), y = lag ? T.get(K.add(d, 1)) : x; if (!y) return; const i = x.f[a], j = y.f[b]; if (i === undefined || j === undefined) return; if (lag && y.f[a] === undefined) return; o.push({ d, d2: lag ? K.add(d, 1) : d, i, j, we: lag ? T.get(K.add(d, 1)).we : x.we, x, y }); }); return o; };
  const count = o => { let ha = 0, n1 = 0, hb = 0, n2 = 0; o.forEach(r => { if (r.i) { n1++; if (r.j) ha++; } else { n2++; if (r.j) hb++; } }); return { ha, n1, hb, n2, gap: n1 && n2 ? ha / n1 - hb / n2 : 0 }; };
  CAUSES.forEach(a => outs.forEach(b => { if (dull(a, b)) return; [0, 1].forEach(lag => {
    if (a === 'conflict' && b === 'sleep_short' && !lag || a === 'late_work' && b === 'sleep_short' && !lag || a === 'screen' && b === 'sleep_short' && !lag || a === 'alcohol' && b === 'sleep_short' && !lag || a === 'stress_hi' && b === 'sleep_short' && !lag) return; /* giấc ngủ ghi ở sáng hôm sau */
    if (a === 'sleep_short' && lag) return;
    const o = rows(a, b, lag), c = count(o); if (c.n1 < 5 || c.n2 < 8 || c.ha + c.hb < 4) return;
    const h1 = count(o.filter(r => r.d < mid)), h2 = count(o.filter(r => r.d >= mid)), same = h1.n1 > 1 && h2.n1 > 1 && h1.n2 > 1 && h2.n2 > 1 && Math.sign(h1.gap) === Math.sign(c.gap) && Math.sign(h2.gap) === Math.sign(c.gap);
    cand.push({ key: `L|${a}|${b}|${lag}`, a, b, lag, ...c, p: K.fisher(c.ha, c.n1, c.hb, c.n2), same, o });
  }); }));
  cand.sort((x, y) => x.p - y.p); let cut = -1; cand.forEach((c, i) => { if (c.p <= .05 * (i + 1) / cand.length) cut = i; }); R.tested = cand.length;
  cand.forEach((c, i) => { const g = Math.abs(c.gap); c.lv = i <= cut && c.p < .005 && c.n1 >= 8 && g >= .2 && c.same ? 2 : c.p < .005 && g >= .2 ? 1 : 0; });
  cand.filter(c => c.lv).forEach(c => {
    /* Thử giải thích khác: chia theo từng dấu hiệu thứ ba, xem khoảng cách còn lại bao nhiêu */
    let worst = null; [['we', r => r.we], ...['late_work', 'stress_hi', 'sleep_short', 'conflict', 'bills'].filter(k => k !== c.a && k !== c.b && !dull(k, c.b)).map(k => [k, r => r.x.f[k]])].forEach(([k, f]) => {
      const u = c.o.filter(r => f(r) !== undefined); if (u.length < c.o.length * .7) return; const A = count(u.filter(f)), B = count(u.filter(r => !f(r))), w = [A, B].filter(z => z.n1 >= 2 && z.n2 >= 2); if (!w.length) return; const wt = z => z.n1 * z.n2 / (z.n1 + z.n2), adj = w.reduce((s, z) => s + z.gap * wt(z), 0) / w.reduce((s, z) => s + wt(z), 0), keep = adj / c.gap; if (!worst || keep < worst.keep) worst = { k, keep, adj };
    });
    c.alt = worst && worst.keep < .6 ? worst : null; c.altOk = worst; if (c.alt && c.alt.keep < .4) c.lv = 1;
    c.hits = c.o.filter(r => r.i && r.j); c.miss = c.o.filter(r => r.i && !r.j); c.back = c.o.filter(r => !r.i && r.j); c.dir = Math.sign(c.gap);
  });
  const jac = (x, y) => { const s = new Set(x.o.filter(r => r.i).map(r => r.d)), t = y.o.filter(r => r.i).map(r => r.d), i = t.filter(d => s.has(d)).length; return i / (s.size + t.length - i); };
  /* Ưu tiên điều cụ thể và nối hai lĩnh vực khác nhau; "ngủ ít thì mệt" ai cũng biết nên xếp sau */
  const news = c => (['feel_buy', 'spend_hi', 'conflict', 'sleep_short', 'moved', 'exercise'].includes(c.b) || c.b.startsWith('sym:') ? 3 : c.b === 'irrit' ? 2 : c.b === 'energy_low' ? 0 : 1) + (feat(c.a).d !== feat(c.b).d ? 1 : 0);
  cand.filter(c => c.lv).sort((x, y) => y.lv - x.lv || news(y) - news(x) || x.p - y.p).forEach(c => { if (!out.some(o => o.b === c.b && jac(o, c) > .5 || o.a === c.a && o.b === c.b || o.a === c.b && o.b === c.a)) out.push(c); });
  /* Mỗi nhóm chuyện chỉ giữ vài điều đáng xem nhất để không ngợp */
  const cnt = {}; R.list = out.filter(c => { cnt[c.a] = (cnt[c.a] || 0) + 1; return cnt[c.a] <= 3; }).slice(0, 10); R.list.forEach(c => { c.dA = feat(c.a).d; c.dB = feat(c.b).d; });
  return R;
}
const say = c => { const A = feat(c.a), B = feat(c.b), less = c.dir < 0; return `Những ngày ${A.when}, ${c.lag ? c.b === 'sleep_short' ? 'đêm đó ' : 'hôm sau ' : ''}${B.then}${less ? ' ít hơn' : c.a === c.b ? '' : ' nhiều hơn'}`; };
const LV = { 2: 'Có lặp lại', 1: 'Mới thoáng thấy' };
const altName = { we: 'cuối tuần hay ngày thường', late_work: 'hôm đó có làm muộn không', stress_hi: 'hôm đó có căng thẳng không', sleep_short: 'đêm trước có ngủ ít không', conflict: 'hôm đó có cãi vã không', bills: 'hôm đó có áp lực tiền không' };
/* Câu hỏi để tự kiểm chứng, theo kết quả */
const ask = c => { const A = feat(c.a), B = feat(c.b); if (c.dir < 0 && !B.good) return `Theo bạn, điều gì trong những ngày ${A.when} giúp bạn đỡ hơn?`; return ({ irrit: `Lần gần nhất bạn cáu, nếu hôm đó không ${A.when.replace(/^có /, '')}, chuyện có khác đi không?`, feel_buy: 'Lúc bấm mua, bạn đang cần món đó, hay cần một thứ khác?', spend_hi: 'Những món ấy, một tuần sau bạn còn thấy đáng không?', conflict: 'Chuyện gây cãi vã có tự hết khi bạn khỏe lại không, hay nó vẫn còn đó?', sleep_short: 'Có hôm nào như vậy mà bạn vẫn ngủ đủ không? Hôm đó khác ở chỗ nào?' })[c.b] || `Có ngày nào ${A.when} mà ngược lại không? Hôm đó khác ở chỗ nào?`; };

/* ---------- Đo một dấu hiệu trong một khoảng ---------- */
const METRIC = { sleep: ['Giờ ngủ', 'tiếng', 1, 3], stress: ['Căng thẳng', '/5', 0, 5], mood: ['Tâm trạng', '/5', 1, 5], energy: ['Năng lượng', '/5', 1, 3], opt: ['Chi không thiết yếu mỗi ngày', 'đ', 0, 0] };
const metricName = k => METRIC[k] ? METRIC[k][0] : 'Số ngày ' + feat(k).when;
function measure(T, k, from, to) { const l = []; for (const [d, r] of T) if (d >= from && d <= to) { const v = k === 'opt' ? (r.f.spend_hi === undefined ? undefined : r.opt) : METRIC[k] ? r[k] : r.f[k]; if (v !== undefined && v !== null) l.push({ d, v: METRIC[k] ? v : v ? 1 : 0 }); } l.sort((a, b) => a.d.localeCompare(b.d)); return { l, n: l.length, v: l.length ? mean(l.map(x => x.v)) : null }; }
/* Hoán vị nhãn trước/sau để xem chênh lệch có dễ xảy ra do ngẫu nhiên không. Cố định hạt giống để kết quả không nhảy mỗi lần mở */
function differ(a, b) {
  if (a.length < 7 || b.length < 7) return null; const all = [...a, ...b], n = a.length, d0 = Math.abs(mean(b) - mean(a)); let s = 12345, hit = 0; const N = 800, rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let t = 0; t < N; t++) { for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } if (Math.abs(mean(all.slice(n)) - mean(all.slice(0, n))) >= d0 - 1e-9) hit++; } return (hit + 1) / (N + 1);
}
const goodUp = k => METRIC[k] ? !!METRIC[k][2] : !!feat(k).good;
function compare(T, k, a, b) { const x = measure(T, k, ...a), y = measure(T, k, ...b), p = differ(x.l.map(r => r.v), y.l.map(r => r.v)), d = x.v != null && y.v != null ? y.v - x.v : null, min = k === 'opt' ? 2e4 : METRIC[k] ? .3 : .1; return { k, x, y, d, p, st: p === null ? 'few' : p < .05 && Math.abs(d) >= min ? (d > 0) === goodUp(k) ? 'better' : 'worse' : 'same', lean: p !== null && p >= .05 && p < .2 && Math.abs(d) >= min ? (d > 0) === goodUp(k) ? 1 : -1 : 0 }; }
const show = (k, v) => v == null ? 'chưa có' : METRIC[k] ? k === 'opt' ? S(v) : k === 'sleep' ? K.hm(v) : tr1(v) + '/5' : tr1(v * 7) + ' ngày mỗi tuần';
function periods(data, today, n = 30) { const T = table(data, today), a = [K.add(today, -2 * n + 1), K.add(today, -n)], b = [K.add(today, -n + 1), today]; return ['sleep', 'mood', 'stress', 'energy', 'opt', 'conflict', 'late_work', 'exercise', 'family', 'feel_buy', ...T.syms.map(s => 'sym:' + s)].map(k => compare(T, k, a, b)).filter(c => c.x.n >= 7 && c.y.n >= 7 && (METRIC[c.k] || c.x.v || c.y.v)); }

/* ---------- Đánh giá một thay đổi đang thử ---------- */
function evaluate(data, x, today) {
  const T = table(data, today), end = x.end && x.end < today ? x.end : today, n = K.diff(x.from, end) + 1, logs = x.logs || [], did = logs.filter(l => l.ok === 1), not = logs.filter(l => l.ok === 0), why = {}; not.forEach(l => { if (l.why) why[l.why] = (why[l.why] || 0) + 1; });
  const o = { n, left: Math.max(0, (x.days || 28) - n), did: did.length, not: not.length, why: Object.entries(why).sort((a, b) => b[1] - a[1]), due: n > (x.days || 28) }; if (!x.metric) return o;
  const span = Math.max(14, Math.min(60, x.days || 28)); o.c = compare(T, x.metric, [K.add(x.from, -span), K.add(x.from, -1)], [x.from, end]);
  const on = [], off = [], lag = x.metric === 'sleep' || x.metric === 'sleep_short' ? 1 : 0; logs.forEach(l => { const r = T.get(K.add(l.date, lag)); if (!r) return; const v = METRIC[x.metric] ? r[x.metric] : r.f[x.metric]; if (v !== undefined && v !== null) (l.ok ? on : off).push(+v); }); if (on.length >= 3 && off.length >= 3) o.split = { on: mean(on), off: mean(off), nOn: on.length, nOff: off.length };
  return o;
}

/* ---------- Tình trạng từng lĩnh vực: có lý do đi kèm, không chấm điểm ---------- */
const factL = (data, k) => { const l = live(data.facts).filter(f => f.key === k).sort((a, b) => a.date.localeCompare(b.date) || a.u - b.u); return l[l.length - 1]; }, fact = (data, k) => factL(data, k)?.v;
const ST = ['Chưa rõ', 'Đang vững', 'Cần để ý', 'Đang khó'];
function areas(data, today, L) {
  L ||= links(data, today); const T = L.T, m28 = [K.add(today, -27), today], M = k => measure(T, k, ...m28), o = [], fin = FIN.snapshot(data, today), age = t => t ? K.diff(t.date, today) : 999;
  const add = (d, bad, ok, unk) => { const self = fact(data, 'area' + d), st = bad.some(x => x[1] === 3) || bad.filter(x => x[1] === 2).length >= 3 ? 3 : bad.length ? 2 : ok.length ? 1 : 0; o[d] = { d, st: st || (self ? [0, 1, 2, 3][self] : 0), self, bad: bad.map(x => x[0]), ok, only: !st && !!self, miss: unk.filter(Boolean) }; };
  { const bad = [], ok = []; if (fin.level === 0) fin.why.forEach(w => bad.push([w, 3])); else if (fin.level === 1) fin.why.forEach(w => bad.push([w, 2])); else if (fin.level >= 2) ok.push(...fin.why); if (fin.interest > 2e5) bad.push([`Mỗi tháng mất khoảng ${S(fin.interest)} tiền lãi.`, 2]); if (fin.net > 0) ok.push(`Mỗi tháng còn dư khoảng ${S(fin.net)}.`); add(0, bad, ok, fin.miss.map(x => 'Chưa biết ' + x + '.')); }
  { const t = H.last(data, 'viec'), bad = [], ok = [], w = M('late_work'); if (t && age(t) < 90) { const b = H.band('viec', t.score); (b.lv === 2 ? bad.push([`Tự đánh giá công việc: ${b.name.toLowerCase()} (${K.short(t.date)}).`, 3]) : b.lv === 1 ? bad.push([`Tự đánh giá công việc: ${b.name.toLowerCase()} (${K.short(t.date)}).`, 2]) : ok.push(`Tự đánh giá công việc: ${b.name.toLowerCase()}.`)); H.dims('viec', t.ans).filter(x => x.hot && !x.bad).slice(0, 2).forEach(x => bad.push([`Thiếu: ${x.n.toLowerCase()}.`, 1])); } if (w.n >= 14 && w.v * 7 >= 2) bad.push([`Làm muộn khoảng ${tr1(w.v * 7)} ngày mỗi tuần trong 4 tuần qua.`, 2]); const h = fact(data, 'workh'); if (h >= 10) bad.push([`Bạn kể mỗi ngày làm khoảng ${h} tiếng.`, 2]); add(1, bad, ok, [!t && 'Chưa làm bộ câu hỏi công việc.']); }
  { const t = H.last(data, 'noi'), bad = [], ok = [], c = M('conflict'), f = M('family'), ppl = live(data.people), far = ppl.filter(p => p.want && p.close && p.want - p.close >= 2); if (t && age(t) < 90) { const b = H.band('noi', t.score); b.lv ? bad.push([`Tự đánh giá kết nối: ${b.name.toLowerCase()}.`, b.lv + 1]) : ok.push('Tự đánh giá kết nối: tốt.'); } if (c.n >= 14 && c.v * 28 >= 3) bad.push([`Có cãi vã ${Math.round(c.v * c.n)} ngày trong 4 tuần qua.`, 2]); if (far.length) bad.push([`Muốn gần hơn với ${far.slice(0, 2).map(p => p.name).join(', ')}.`, 2]); if (f.n >= 14 && f.v * 7 >= 2.5) ok.push(`Có thời gian với người thân khoảng ${tr1(f.v * 7)} ngày mỗi tuần.`); const s = fact(data, 'support'); if (s === 'none') bad.push(['Bạn kể là lúc khó chưa có ai để gọi.', 3]); if (s === 'yes') ok.push('Có người để gọi khi khó.'); add(2, bad, ok, [!t && 'Chưa làm bộ câu hỏi kết nối.', !ppl.length && 'Chưa ghi ai quan trọng với bạn.']); }
  { const bad = [], ok = [], s = M('sleep'), sf = fact(data, 'sleep'), v = s.n >= 5 ? s.v : sf, sy = H.symptoms(data, today), ex = M('exercise'); if (v != null) (v < 6 ? bad.push([`Ngủ trung bình ${K.hm(v)}${s.n >= 5 ? ` (${s.n} đêm gần đây)` : ' theo lời bạn kể'}.`, v < 5.5 ? 3 : 2]) : v < 7 ? bad.push([`Ngủ trung bình ${K.hm(v)}, dưới mức 7 tiếng thường được khuyên cho người lớn.`, 1]) : ok.push(`Ngủ trung bình ${K.hm(v)}.`)); sy.filter(x => x.last30 >= 3).slice(0, 2).forEach(x => bad.push([`${x.name[0].toUpperCase() + x.name.slice(1)} ${x.last30} ngày trong 30 ngày qua.`, H.seeDoc(x) ? 3 : 2])); if (ex.n >= 14 && ex.v * 7 >= 2) ok.push(`Vận động khoảng ${tr1(ex.v * 7)} ngày mỗi tuần.`); else if (ex.n >= 14 && ex.v * 7 < 1) bad.push(['Hầu như không thấy ghi vận động trong 4 tuần qua.', 1]); add(3, bad, ok, [v == null && 'Chưa biết bạn ngủ mấy tiếng.']); }
  { const bad = [], ok = [], ex = live(data.exps).filter(x => x.k === 'try' || !x.k), on = ex.filter(x => x.st !== 'done'); on.forEach(x => { const l = x.logs || []; if (l.length >= 5) { const r = l.filter(y => y.ok).length / l.length; r < .4 ? bad.push([`“${x.title}”: làm được ${l.filter(y => y.ok).length} trên ${l.length} lần.`, 2]) : ok.push(`“${x.title}”: làm được ${l.filter(y => y.ok).length} trên ${l.length} lần.`); } }); const kept = ex.filter(x => x.learn === 'keep').length; if (kept) ok.push(`${kept} thay đổi đã thử và giữ lại.`); const pl = live(data.entries).filter(e => e.date >= m28[0] && (e.plan === 'done' || e.plan === 'moved')), mv = pl.filter(e => e.plan === 'moved').length; if (pl.length >= 6 && mv / pl.length > .5) bad.push([`${mv} trên ${pl.length} việc định làm bị dời trong 4 tuần qua.`, 2]); add(4, bad, ok, [!ex.length && 'Chưa thử thay đổi nào.']); }
  { const bad = [], ok = []; ['phq9', 'gad7'].forEach(k => { const t = H.last(data, k); if (t && age(t) < 60) { const b = H.band(k, t.score), n = k === 'phq9' ? 'Tâm trạng xuống thấp' : 'Lo âu'; b.lv >= 2 ? bad.push([`${n}: mức ${b.name.toLowerCase()} (${t.score}/${H.SCALES[k].max}, ${K.short(t.date)}).`, 3]) : b.lv === 1 ? bad.push([`${n}: mức nhẹ (${t.score}/${H.SCALES[k].max}, ${K.short(t.date)}).`, 1]) : ok.push(`${n}: rất ít dấu hiệu.`); } }); const s = M('stress'), lo = M('mood_low'); if (s.n >= 7) s.v >= 3.5 ? bad.push([`Căng thẳng trung bình ${tr1(s.v)}/5 trong 4 tuần qua.`, 3]) : s.v >= 2.8 ? bad.push([`Căng thẳng trung bình ${tr1(s.v)}/5.`, 1]) : ok.push(`Căng thẳng trung bình ${tr1(s.v)}/5.`); else { const f = fact(data, 'stress'); if (f >= 4) bad.push([`Bạn kể mức căng thẳng ${f}/5.`, f >= 5 ? 3 : 2]); else if (f) ok.push(`Bạn kể mức căng thẳng ${f}/5.`); } if (lo.n >= 14 && lo.v > .4) bad.push([`${Math.round(lo.v * lo.n)} trên ${lo.n} ngày tâm trạng xuống.`, 2]); add(5, bad, ok, [!H.last(data, 'phq9') && 'Chưa làm bộ câu hỏi tâm trạng.']); }
  return o;
}

/* ---------- Chỗ lời nói và dữ liệu chưa khớp ---------- */
function tensions(data, today, L) {
  L ||= links(data, today); const T = L.T, o = [], fin = FIN.snapshot(data, today), pr = fact(data, 'prio') || [], m = [K.add(today, -27), today], add = (key, said, shown, q, d) => o.push({ key, said, shown, q, d });
  const E = live(data.entries).filter(e => e.date >= m[0] && e.date <= today), days = measure(T, 'irrit', ...m).n;
  if (days >= 14) { const f = measure(T, 'family', ...m), w = measure(T, 'late_work', ...m), ex = measure(T, 'exercise', ...m), s = measure(T, 'sleep', ...m);
    if (pr.includes('2') && w.v > f.v) add('T|2', 'Bạn chọn các mối quan hệ là điều quan trọng nhất lúc này.', `4 tuần qua: ${Math.round(f.v * f.n)} ngày có thời gian với người thân, ${Math.round(w.v * w.n)} ngày làm việc muộn.`, 'Nếu lịch tuần sau phải nói đúng điều bạn coi trọng, thứ gì đổi trước?', 2);
    if (pr.includes('3') && (s.n >= 7 && s.v < 6.5 || ex.v * 7 < 1)) add('T|3', 'Bạn chọn sức khỏe là điều quan trọng nhất lúc này.', `4 tuần qua: ${s.n >= 7 ? `ngủ trung bình ${K.hm(s.v)}, ` : ''}${Math.round(ex.v * ex.n)} ngày có vận động.`, 'Sức khỏe đang nhường chỗ cho điều gì?', 3); }
  live(data.goals).filter(g => g.target && g.by && (g.st || 'on') === 'on').forEach(g => { const p = FIN.goalPlan(g, fin.net, today); if (p.fit === false) add('T|g' + g.id, `Bạn muốn “${g.title}” trước ${K.short(g.by)}/${g.by.slice(0, 4)}.`, `Cần để dành ${S(p.need)} mỗi tháng, trong khi hiện ${fin.net > 0 ? 'dư khoảng ' + S(fin.net) : 'chưa dư ra được'}.`, 'Bạn muốn lùi ngày, giảm mức, hay tìm thêm chỗ để dư ra?', 0); });
  const hot = fin.b.debt.filter(d => d.rate >= 15 && d.amt > 0), low = fin.b.asset.filter(a => a.liquid && a.amt > 0); if (hot.length && fin.months > 1.5) add('T|rate', `Bạn đang giữ ${S(fin.liquid)} dùng được ngay.`, `Cùng lúc, ${hot.map(d => `${d.name} ${S(d.amt)} lãi ${d.rate}%/năm`).join(', ')} mất khoảng ${S(hot.reduce((s, d) => s + d.amt * d.rate / 1200, 0))} tiền lãi mỗi tháng.`, 'Giữ tiền mặt cho yên tâm cũng là một lý do. Phần nào vừa đủ yên tâm, phần nào có thể trả bớt?', 0);
  const wants = {}; live(data.entries).filter(e => e.want && e.date >= K.add(today, -120)).forEach(e => { [['ngủ', 'ngủ', 3], ['mẹ|bố|con|chồng|vợ|gia đình|nhà', 'người thân', 2], ['chạy|tập|khỏe', 'sức khỏe', 3], ['học|đọc', 'học', 4], ['tiết kiệm|để dành|hết nợ', 'tiền', 0]].forEach(([rx, n, d]) => { if (K.has(e.x, rx)) (wants[n] ||= { l: [], rx, d }).l.push(e); }); });
  Object.entries(wants).forEach(([n, w]) => { if (w.l.length >= 2 && !live(data.exps).some(x => x.k !== 'keep' && (x.dom === w.d || K.has(x.title, w.rx))) && !live(data.goals).some(g => g.dom === w.d)) add('T|w' + n, `Bạn đã ${w.l.length} lần viết điều mình muốn về chuyện ${n}. Gần nhất: “${w.l[w.l.length - 1].x}”`, 'Chưa có bước nào được thử cho điều này.', 'Đây còn là điều bạn thật sự muốn, hay là điều bạn nghĩ mình nên muốn?', w.d); });
  const ar = areas(data, today, L); ar.forEach(a => { if (!a.only && a.self === 1 && a.st === 3) add('T|a' + a.d, `Bạn từng nói phần ${K.DOM[a.d].toLowerCase()} đang ổn.`, a.bad.slice(0, 2).join(' '), 'Điều gì khiến bạn thấy ổn mà số liệu chưa thấy? Hoặc ngược lại?', a.d); if (!a.only && a.self === 3 && a.st === 1) add('T|b' + a.d, `Bạn từng nói phần ${K.DOM[a.d].toLowerCase()} đang khó.`, a.ok.slice(0, 2).join(' '), 'Có điều gì khó mà chưa được ghi lại không?', a.d); });
  const mk = new Map(live(data.marks).map(x => [x.key, x])); return o.filter(t => mk.get(t.key)?.v !== 'hide');
}

/* ---------- Thay đổi nhỏ gợi ý. Kèm cách đo để biết có tác dụng không ---------- */
const TRY = {
  sleep_short: [{ t: 'Cất laptop và điện thoại lúc 22:30, ba tối mỗi tuần', w: 'Khi đồng hồ báo 22:30 vào tối Hai, Tư, Năm, tôi cắm sạc điện thoại ngoài phòng ngủ', s: 'Chỉ một tối trong tuần', m: 'sleep', d: 3 }],
  irrit: [{ t: 'Hẹn chuyện khó sang hôm sau khi đêm trước ngủ dưới 6 tiếng', w: 'Khi sắp nói chuyện căng mà đêm qua ngủ ít, tôi nói “mai mình nói tiếp nhé”', s: 'Đi uống một cốc nước rồi mới trả lời', m: 'conflict', d: 2 }],
  conflict: [{ t: 'Hẹn chuyện khó sang hôm sau khi đang mệt', w: 'Khi thấy giọng mình lớn lên, tôi nói “cho tôi 20 phút” rồi quay lại', s: 'Chỉ cần nhận ra và nói một câu “tôi đang mệt”', m: 'conflict', d: 2 }],
  feel_buy: [{ t: 'Để qua đêm mọi món trên 200 nghìn', w: 'Khi muốn chốt đơn vào buổi tối, tôi để vào giỏ và xem lại lúc ăn trưa hôm sau', s: 'Chỉ áp dụng vào ngày thấy căng', m: 'feel_buy', d: 0 }],
  spend_hi: [{ t: 'Đặt sẵn một khoản tiêu tự do cho mỗi tuần', w: 'Khi sang thứ Hai, tôi chuyển đúng khoản đó sang ví riêng và chỉ tiêu từ đó', s: 'Chỉ ghi lại các món không thiết yếu trong 2 tuần', m: 'spend_hi', d: 0 }],
  late_work: [{ t: 'Giữ hai tối mỗi tuần không việc', w: 'Khi tới 18:30 ngày Ba và Năm, tôi đóng laptop và báo “sáng mai em trả lời”', s: 'Chỉ một tối, chọn tối ít việc nhất', m: 'late_work', d: 1 }],
  energy_low: [{ t: 'Đi bộ 15 phút sau bữa trưa', w: 'Khi ăn trưa xong, tôi đi một vòng rồi mới về bàn', s: 'Đi 5 phút', m: 'energy', d: 3 }],
  stress_hi: [{ t: '10 phút viết ra hết việc trong đầu trước khi rời chỗ làm', w: 'Khi chuẩn bị về, tôi viết việc còn dở và việc đầu tiên của ngày mai', s: 'Viết đúng một dòng', m: 'stress', d: 5 }],
  mood_low: [{ t: 'Hẹn một người mình thấy dễ chịu, mỗi tuần một lần', w: 'Khi tới sáng thứ Bảy, tôi nhắn hoặc gọi cho một người', s: 'Gửi một tin nhắn', m: 'mood', d: 5 }],
  exercise: [{ t: 'Vận động 20 phút, hai lần mỗi tuần', w: 'Khi về tới nhà ngày Ba và Bảy, tôi thay đồ tập trước khi ngồi xuống', s: 'Thay đồ và đi quanh nhà 5 phút', m: 'mood', d: 3 }],
  family: [{ t: 'Một bữa tối không điện thoại với người nhà, hai lần mỗi tuần', w: 'Khi ngồi vào bàn ăn tối Tư và Chủ nhật, điện thoại để ở phòng khác', s: 'Một bữa', m: 'mood', d: 2 }],
  friend: [{ t: 'Gọi một người bạn mỗi tuần', w: 'Khi đi làm về chiều thứ Sáu, tôi gọi cho một người', s: 'Nhắn một tin', m: 'mood', d: 2 }],
  screen: [{ t: 'Sạc điện thoại ngoài phòng ngủ', w: 'Khi đánh răng buổi tối, tôi cắm sạc điện thoại ở phòng khách', s: 'Hai tối mỗi tuần', m: 'sleep', d: 4 }],
  bills: [{ t: 'Ngồi với sổ tiền 15 phút mỗi sáng Chủ nhật', w: 'Khi pha xong cà phê sáng Chủ nhật, tôi mở phần Tài chính xem các khoản sắp tới', s: 'Chỉ xem một con số: còn tiêu được bao nhiêu mỗi ngày', m: 'stress', d: 0 }],
  moved: [{ t: 'Làm bản nháp dở của việc hay dời ngay đầu buổi sáng', w: 'Khi vừa ngồi vào bàn, tôi làm 10 phút việc mình ngại nhất rồi mới mở tin nhắn', s: '3 phút', m: 'moved', d: 4 }],
  alcohol: [{ t: 'Chọn trước mấy tối không uống trong tuần', w: 'Khi được rủ vào những tối đó, tôi gọi đồ uống khác', s: 'Một tối', m: 'sleep', d: 3 }],
  sym: [{ t: 'Ghi lại mỗi lần bị, kèm chuyện ngay trước đó, trong 4 tuần', w: 'Khi thấy triệu chứng, tôi ghi một câu: lúc nào, nặng mấy phần, vừa làm gì', s: 'Chỉ ghi mức độ', m: '', d: 3 }],
  cut: [{ t: 'Gọi hỏi lại một khoản cố định lớn nhất', w: 'Khi có 15 phút trong tuần này, tôi gọi hỏi về giá thuê, gói cước, học phí hoặc kỳ trả nợ của khoản lớn nhất', s: 'Chỉ liệt kê ba khoản lớn nhất và khoản nào có thể đổi', m: '', d: 0 }],
  cash: [{ t: 'Chia tiền tiêu theo tuần, không theo tháng', w: 'Khi lương về, tôi tách tiền nhà và tiền trả nợ trước, phần còn lại chia cho từng tuần', s: 'Chỉ chia cho hai tuần đầu', m: '', d: 0 }],
  save: [{ t: 'Chuyển tiền để dành ngay ngày nhận lương', w: 'Khi lương về, tôi chuyển khoản đã định sang tài khoản riêng trước khi chi gì khác', s: 'Một khoản rất nhỏ, miễn là đều', m: '', d: 0 }],
  debt: [{ t: 'Trả thêm một khoản cố định vào món nợ lãi cao nhất', w: 'Khi lương về, tôi trả thêm khoản đã định trước khi chi gì khác', s: 'Ngừng dùng thẻ thêm trong một tháng', m: '', d: 0 }]
};
const tryFor = k => TRY[k] || TRY[k?.startsWith?.('sym:') ? 'sym' : k] || [];
/* Chọn việc cho một cặp: ưu tiên phần bạn tự điều chỉnh được */
const triesOf = c => { const l = []; if (c.dir > 0) { if (feat(c.a).own && !feat(c.a).good) l.push(...tryFor(c.a)); l.push(...tryFor(c.b)); if (feat(c.a).good) l.unshift(...tryFor(c.a)); } else l.push(...tryFor(c.a)); return l.filter((x, i) => l.findIndex(y => y.t === x.t) === i).slice(0, 3).map(x => ({ ...x, m: c.dir > 0 && !feat(c.b).good && (F[c.b] || c.b.startsWith('sym:')) && x.d !== 0 && x.m !== 'sleep' ? c.b : x.m })); };

/* ---------- Điểm nên nhìn trước: chạm nhiều lĩnh vực, bạn tác động được, và đang thật sự gây khó ---------- */
/* Thứ tự gợi ý về tiền: đang hụt thì bớt khoản lớn trước, chưa có đệm thì dựng đệm nhỏ trước, rồi mới tới nợ lãi cao và để dành */
const moneyTries = f => f.net < 0 ? [...TRY.cut, ...TRY.cash, ...(f.interest > 2e5 ? TRY.debt.map(x => ({ ...x, t: 'Ngừng dùng thẻ thêm trong một tháng', w: 'Khi định quẹt thẻ, tôi trả bằng tiền đang có hoặc để tới hôm sau', s: 'Chỉ bỏ thẻ ra khỏi ví và các ứng dụng mua hàng' })) : [])] : f.months < 1 ? [...TRY.cash, ...TRY.save, ...(f.interest > 2e5 ? TRY.debt : [])] : f.interest > 1e5 ? [...TRY.debt, ...TRY.save] : TRY.save;
function focus(data, today, L) {
  L ||= links(data, today); const ar = areas(data, today, L), fin = FIN.snapshot(data, today), c = [], done = new Set(live(data.exps).filter(x => (x.st || 'on') === 'on' && (x.k || 'try') === 'try').map(x => x.title)), pr = (fact(data, 'prio') || []).map(Number), hf = factL(data, 'heavy'), hv = hf && K.diff(hf.date, today) <= 60 ? +hf.v : -1, LV0 = 'Giả thuyết chung, chưa kiểm ở bạn';
  const T = L.T, m = [K.add(today, -27), today], add = (k, title, why, touch, own, sev, tries, sure) => { touch = [...new Set(touch)]; c.push({ k, title, why, touch, own, sev, tries, sure, w: sev * (1 + touch.length * .5) * (own ? 1.5 : 1) * (touch.some(d => pr.includes(d)) ? 1.25 : 1) * (touch[0] === hv ? 2 : touch.includes(hv) ? 1.2 : 1) * (sure === LV0 ? .6 : 1), hv: touch[0] === hv }); };
  const from = k => L.list.filter(x => x.a === k && x.dir > 0 && !feat(x.b).good), G = {};
  ['sleep_short', 'late_work', 'conflict', 'screen', 'alcohol', 'stress_hi', 'bills'].forEach(k => { const l = from(k); if (!l.length) return; const v = measure(T, k, ...m), f = feat(k), strong = l.filter(x => x.lv === 2); if (!v.n || v.v * v.n < 2) return; add('F|' + k, ({ sleep_short: 'Giấc ngủ', late_work: 'Những tối làm việc muộn', conflict: 'Những lần cãi vã', screen: 'Điện thoại lúc khuya', alcohol: 'Rượu bia', stress_hi: 'Những ngày căng thẳng', bills: 'Áp lực tiền' })[k], [`4 tuần qua có ${Math.round(v.v * v.n)} ngày ${f.when}.`, ...l.slice(0, 3).map(x => say(x) + `: ${x.hits.length} trên ${x.n1} ngày, so với ${x.back.length} trên ${x.n2} ngày khác.`)], [f.d, ...l.map(x => x.dB)], f.own, 1 + strong.length + v.v * 2, [...tryFor(k), ...l.flatMap(x => tryFor(x.b))].filter((x, i, a) => a.findIndex(y => y.t === x.t) === i).slice(0, 3), strong.length ? 'Có lặp lại' : 'Mới thoáng thấy'); });
  if (fin.level === 0 || fin.level === 1) add('F|cash', fin.net < 0 ? 'Tiền ra đang nhiều hơn tiền vào' : 'Quỹ dự phòng còn mỏng', [...fin.why, fin.net > 0 ? FIN.toThree(fin) : ''].filter(Boolean), [0], 1, fin.level === 0 ? 3.2 : 2, moneyTries(fin), 'Tính từ số liệu bạn khai và ghi');
  else if (fin.interest > 3e5) add('F|debt', 'Tiền lãi mỗi tháng', [`Đang trả khoảng ${S(fin.interest)} tiền lãi mỗi tháng mà nợ chưa nhỏ đi.`], [0], 1, 2, TRY.debt, 'Tính từ số liệu bạn khai');
  /* Khi chưa đủ ngày ghi để tự tìm mẫu: dựa vào lời kể, nói rõ là giả thuyết chung */
  if (!L.list.length) { const s = fact(data, 'sleep'), st = fact(data, 'stress'); if (s != null && s < 6.5) add('F|sleep0', 'Giấc ngủ', [`Bạn kể mỗi đêm ngủ khoảng ${K.hm(s)}.`, 'Ở nhiều người, ngủ ít hay đi cùng dễ cáu, khó tập trung và mua sắm bốc đồng. Ở bạn có vậy không thì chưa biết, cần khoảng 2 tuần chấm nhanh để thấy.'], [3, 5], 1, 2 + (6.5 - s), TRY.sleep_short, LV0); if (st >= 4) { const w = ar.filter(a => a.d !== 5 && a.self >= 2).map(a => a.d); add('F|stress0', 'Mức căng thẳng', [`Bạn kể mức căng thẳng ${st}/5.`, w.length ? `Những phần bạn thấy chưa ổn: ${w.map(d => K.DOM[d].toLowerCase()).join('; ')}. Phần nào kéo phần nào thì chưa rõ.` : 'Chưa rõ nguồn chính nằm ở đâu.'], [5, ...w], 0, 2, TRY.stress_hi, 'Theo lời bạn kể'); } const h = fact(data, 'workh'); if (h >= 10) add('F|work0', 'Giờ làm việc', [`Bạn kể mỗi ngày làm khoảng ${h} tiếng.`, 'Thời gian cho ngủ, người thân và vận động phải lấy từ phần còn lại.'], [1, 3, 2], 1, 2, TRY.late_work, 'Theo lời bạn kể'); if (fact(data, 'support') === 'none') add('F|alone', 'Lúc khó chưa có ai để gọi', ['Bạn kể hiện chưa có ai để gọi khi gặp chuyện khó.', 'Có một người biết chuyện thường làm mọi việc khác bớt nặng.'], [2, 5], 1, 2.2, TRY.friend, 'Theo lời bạn kể'); if (hv >= 0 && !c.some(x => x.touch.includes(hv))) add('F|say', ['Chuyện tiền', 'Công việc', 'Chuyện với người thân', 'Sức khỏe', 'Hướng đi của bạn', 'Những điều đang nặng đầu'][hv], ['Bạn nói đây là điều nặng nhất lúc này.', 'Chưa đủ để biết điều gì đứng sau. Một cuộc trò chuyện 5 phút sẽ gỡ được phần đầu.'], [hv], 1, 2, [], 'Theo lời bạn kể'); }
  H.symptoms(data, today).forEach(s => { const d = H.seeDoc(s); if (d) add('F|sym:' + s.name, s.name[0].toUpperCase() + s.name.slice(1), [d + '.', 'Ứng dụng không biết nguyên nhân. Đây là lúc nên hỏi bác sĩ, và bản tóm tắt đi khám đã sẵn.'], [3], 0, 3, TRY.sym, 'Theo số lần bạn ghi'); });
  const hide = new Set(live(data.marks).filter(x => x.v === 'hide').map(x => x.key));
  return c.filter(x => !hide.has(x.k)).map(x => ({ ...x, tries: x.tries.filter(t => !done.has(t.t)) })).sort((a, b) => b.w - a.w);
}
/* Đủ dữ liệu tới đâu: nói thẳng còn thiếu gì để bắt đầu thấy mẫu */
const ready = L => ({ days: L.days, need: Math.max(0, 14 - L.days), pulse: L.nPulse });
return { F, feat, LV, table, links, say, ask, altName, METRIC, metricName, measure, compare, show, periods, evaluate, areas, ST, tensions, focus, moneyTries, tryFor, triesOf, TRY, fact, factL, ready, goodUp, differ, tr1 };
})();
if (typeof module !== 'undefined') module.exports = INS;

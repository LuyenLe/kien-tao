/* Bản thử độc lập để Founder đánh giá. Không phải mã ứng dụng chính thức.
   Trạng thái chỉ ở trong bộ nhớ: không lưu, không gọi mạng, không có AI. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fresh = () => ({ start: 0, t: 0, tab: 'ghi', page: null, back: [], draft: '', drop: [], mine: [], st: {}, scale: 'day', day: 6, dom: '', who: '', guess: null, expl: null, explOwn: '', touch: {}, want: '', dec: [], pick: null, pickOwn: '', pickNeed: 'clear', pickNeedOwn: '', pickGuess: '', learn: [], words: [], word: '', meal: null, aug: null, augOwn: '', link: null, linkWhy: '', cut: {}, coach: true, co: {}, yearNow: '', yearWho: '', ev: {}, note: {}, seen: {}, n: 0 });
let S = fresh();
const T = () => TIMES[S.t], now = () => T().d;
const eff = p => { for (let q = p; q >= 0; q--) if (S.dec[q]) return S.dec[q]; };
let cache = {};
const life = () => { const k = [0, 1, 2].map(p => eff(p)?.k) + '|' + S.meal + '|' + S.aug; return cache.k === k ? cache.v : (cache = { k, v: buildLife(p => eff(p)?.k, S.meal, S.aug) }).v; };
const all = () => [...life(), ...S.mine].map(e => S.st[e.id] ? { ...e, plan: { ...e.plan, st: S.st[e.id] } } : e);
const upto = (a = 0, b = now()) => all().filter(e => e.d >= a && e.d <= b);
const srt = l => l.sort((a, b) => a.d - b.d || a.t.localeCompare(b.t));
const find = id => all().find(e => e.id === id);

/* ---- Phép đếm. Mọi con số trên màn hình đều đi qua đây ---- */
const R = (n, of) => ({ n, of });
const moved = l => { const k = l.filter(e => e.plan && e.plan.st !== 'open'); return R(k.filter(e => e.plan.st === 'moved').length, k.length); };
const daySet = (l, f) => new Set(l.filter(f).map(e => e.d));
const plans = (a, b) => { const l = upto(a, b), tired = daySet(l, e => e.mood === 'mệt'), p = l.filter(e => e.plan); return { all: moved(p), send: moved(p.filter(e => e.plan.send)), other: moved(p.filter(e => !e.plan.send)), tired: moved(p.filter(e => tired.has(e.d))), fine: moved(p.filter(e => !tired.has(e.d))), list: p }; };
const together = (fa, fb, a, b) => { const l = upto(a, b), A = daySet(l, fa), B = daySet(l, fb); let x = 0, y = 0; B.forEach(d => A.has(d) ? x++ : y++); return { a: R(x, A.size), b: R(y, b - a + 1 - A.size), days: [...A].sort((m, n) => m - n) }; };
const sleepAvg = (a, b) => { const l = upto(a, b).filter(e => e.sleep); return l.length ? l.reduce((s, e) => s + e.sleep, 0) / l.length : 0; };
const money = (a, b, sign) => upto(a, b).filter(e => e.money && Math.sign(e.money) === sign).reduce((s, e) => s + Math.abs(e.money), 0);
const rt = r => `${r.n} trong ${r.of}`, pc = r => r.of ? r.n / r.of : 0;
const dots = r => r.of > 40 ? '' : `<div class="ds" aria-hidden="true">${'<i class="f"></i>'.repeat(r.n)}${'<i></i>'.repeat(r.of - r.n)}</div>`;
const anx = () => { const l = upto(0, 83), A = daySet(l, e => e.mood === 'thấp thỏm'), m = l.filter(e => e.plan?.send && e.plan.st === 'moved'); return R(m.filter(e => A.has(e.d)).length, m.length); };
const PER = [[84, 111], [112, 139], [140, 364]];

/* ---- Mảnh giao diện ---- */
const B = (a, l, c = '') => `<button class="b ${c}" data-a="${a}">${l}</button>`;
const L = (a, l) => `<button class="t" data-a="${a}">${l}</button>`;
const op = (a, l, on) => `<button class="op" data-a="${a}" aria-pressed="${!!on}">${l}</button>`;
const inp = (m, ph, lab, big) => { const v = esc(m.split('.').reduce((o, k) => o?.[k], S)); return `<label class="sr" for="f-${m}">${lab}</label>` + (big ? `<textarea id="f-${m}" data-m="${m}" maxlength="400" placeholder="${ph}">${v}</textarea>` : `<input type="text" id="f-${m}" data-m="${m}" maxlength="200" placeholder="${ph}" value="${v}" autocomplete="off">`); };
const back = () => `<div class="bk">${L('back', 'Quay lại')}</div>`;
const go = (page) => { S.back.push([S.tab, S.page]); S.page = page; };
const coach = (id, text, rep = []) => !S.coach ? '' : `<section class="co" aria-label="Coach"><p class="s">Coach, lời soạn sẵn</p><p>${text}</p>${rep.map(([k, l]) => `<button class="b" data-a="co:${id}:${k}" aria-pressed="${S.co[id] === k}">${l}</button>`).join('')}${rep.find(r => r[0] === S.co[id])?.[2] ? `<p>${rep.find(r => r[0] === S.co[id])[2]}</p>` : ''}</section>`;
const eRow = e => `<button class="e ${e.mine ? 'me' : ''}" data-a="entry:${e.id}"><time>${e.t}</time><span>${esc(e.x)}</span></button>`;
const dayBlock = (d, l) => `<section class="day"><h3>${dateOf(d)}</h3>${l.length ? l.map(eRow).join('') : '<p class="s">Không ghi gì.</p>'}</section>`;
const writeWord = (from, lam) => `<h3>Viết lại một câu cho mình, nếu muốn</h3>${inp('word', 'Bằng lời của bạn', 'Câu bạn muốn giữ')}<div class="row">${B('word:' + from, 'Giữ câu này')}${lam ? L('lam:' + lam, 'Mượn lời của Lam') : ''}</div>${S.words.filter(w => w.from === from).map(w => `<p class="it">${esc(w.x)}</p>`).join('')}`;
const LAM = { draft: 'Đưa ra lúc còn dở thì nhẹ hơn.', phone: 'Điện thoại không phải lý do mình né. Nhưng bớt nó thì ngủ được.', sunday: 'Sáng Chủ nhật vốn không trống. Mình chọn một chỗ không có thật.', land: 'Chưa nghĩ xong vẫn nói được.', year: 'Mình hay sợ bị coi thường, nên nổi nóng trước khi hỏi.' };

/* ---- Bảy điều một người có thể làm. Không điều nào là mặc định ---- */
const C = {
  draft: ['Gửi bản nháp còn xấu ngay hôm sau', 'Khi nhận việc phải gửi cho ai'], phone: ['Để điện thoại ngoài phòng làm việc', 'Mỗi tối'], sunday: ['Dành sáng Chủ nhật cho việc phải gửi', 'Hai tiếng'], own: ['Cách khác, tôi tự nghĩ', ''],
  keep: ['Giữ nguyên', 'Tôi ổn với việc này'], need: ['Chưa đủ để quyết', 'Tôi muốn biết thêm'], shy: ['Muốn giải quyết, nhưng đang ngại', 'Biết vậy, chưa động vào'], stop: ['Dừng lại', '']
};
const cName = d => d ? (d.k === 'own' ? esc(d.own || 'Cách tôi tự nghĩ') : C[d.k][0]) : '';

/* ---- Màn hình ---- */
const V = {
  intro: () => `<h1>Hôm nay bạn là Lam</h1><p>Lam 33 tuổi, làm thiết kế ở một công ty nhỏ, sống một mình, nhà mẹ cách mười phút đi xe. Lam mới dùng Kiến Tạo được một tuần.</p><p>Bạn có thể ghi thêm vào đời sống của Lam, nhìn lại, chọn điều gì đó hoặc không chọn gì. Các mốc thời gian cho phép bạn nhảy tới sau này.</p><p>Không có đường đi đúng. Bỏ qua chỗ nào cũng được. Khung có các mốc thời gian chỉ để điều khiển bản thử, không thuộc sản phẩm.</p><p class="fake">Lam và mọi số liệu đều là giả. Xin đừng gõ chuyện thật của bạn. Những gì bạn gõ chỉ nằm trên trang này và mất khi đóng lại. Không có AI nào đang chạy.</p>${B('begin', 'Vào tuần đầu của Lam', 'p')}`,
  ghi: () => {
    const c = readLine(S.draft).filter(x => !S.drop.includes(x.k + x.v)), mine = srt(S.mine.filter(e => e.d === now()));
    return `<h1>Có gì vừa xảy ra?</h1><p class="s">${dateOf(now())}</p>${inp('draft', 'Viết như đang kể cho một người bạn', 'Có gì vừa xảy ra', 1)}
<div id="chips">${chips(c)}</div><div class="row">${B('keep', 'Giữ lại', 'p')}${L('borrow', 'Mượn một câu của Lam')}</div>
<h3>Hoặc chỉ một chạm</h3><div class="row">${['mệt', 'vui', 'bực', 'thấp thỏm', 'nhẹ nhõm', 'bình thường'].map(m => B('mood:' + m, m[0].toUpperCase() + m.slice(1), 'q')).join('')}</div>
${mine.length ? `<h2>Bạn vừa ghi</h2>${mine.map(eRow).join('')}` : ''}<h2>Trong ngày hôm nay</h2>${srt(upto(now()).filter(e => !e.mine)).map(eRow).join('') || '<p class="s">Chưa có gì.</p>'}${L('tab:dong', 'Xem những ngày trước')}`;
  },
  dong: () => {
    const people = [...new Set(all().map(e => e.who).filter(Boolean))], f = e => (S.dom === '' || e.dom === +S.dom) && (!S.who || e.who === S.who), d = Math.min(S.day, now()), wk = Math.floor(d / 7), a = wk * 7, b = Math.min(a + 6, now());
    let body;
    if (S.scale === 'all') body = `<svg id="strip" role="img" aria-label="Dòng đời theo bảy nhóm, từ đầu năm tới ${short(now())}"></svg><p class="s">Mỗi cột là một tuần, cột cao là ghi nhiều. Chạm vào một cột để mở tuần đó.</p>${S.dom !== '' || S.who ? `<h2>${upto().filter(f).length} mẩu ghi khớp</h2>${srt(upto().filter(f)).slice(-30).reverse().map(e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`).join('')}${upto().filter(f).length > 30 ? '<p class="s">Đang hiện 30 mẩu gần nhất.</p>' : ''}` : ''}`;
    else {
      const [x, y] = S.scale === 'day' ? [d, d] : [a, b], step = S.scale === 'day' ? 1 : 7, l = upto(x, y);
      const sl = sleepAvg(x, y), sp = money(x, y, -1), p = moved(l), md = [...new Set(l.map(e => e.mood).filter(Boolean))];
      body = `<div class="nav"><button class="b q" data-a="step:${-step}" ${x <= 0 ? 'disabled' : ''}>Trước</button><strong>${S.scale === 'day' ? dateOf(d) : `Tuần ${short(a)} đến ${short(b)}`}</strong><button class="b q" data-a="step:${step}" ${y >= now() ? 'disabled' : ''}>Sau</button></div>
${S.scale === 'week' ? `<div class="sum"><div><b>${sl ? hm(sl) : 'Không ghi'}</b>ngủ trung bình mỗi đêm có ghi</div><div><b>${vnd(sp)}</b>đã chi</div><div><b>${p.of ? rt(p) : 'Không có'}</b>việc định làm bị dời</div></div>${md.length ? `<p class="s">Đã cảm thấy: ${md.join(', ')}.</p>` : ''}` : ''}
${range(x, y).reverse().map(k => dayBlock(k, srt(l.filter(e => e.d === k && f(e))))).join('')}`;
    }
    return `<h1>Dòng đời</h1><div class="row" role="group" aria-label="Khoảng thời gian">${[['day', 'Ngày'], ['week', 'Tuần'], ['all', 'Từ đầu năm']].map(([k, n]) => `<button class="b q" data-a="scale:${k}" aria-pressed="${S.scale === k}">${n}</button>`).join('')}</div>
<div class="row"><label class="sr" for="f-dom">Lĩnh vực</label><select id="f-dom" data-s="dom"><option value="">Mọi lĩnh vực</option>${DOMAINS.map((n, i) => `<option value="${i}" ${S.dom === String(i) ? 'selected' : ''}>${n}</option>`).join('')}</select><label class="sr" for="f-who">Người</label><select id="f-who" data-s="who"><option value="">Mọi người</option>${people.map(k => `<option value="${k}" ${S.who === k ? 'selected' : ''}>${P[k]}</option>`).join('')}</select></div>${body}`;
  },
  entry: id => {
    const e = find(id); if (!e) return back();
    const parts = e.x.match(/[^.!?]+[.!?]*/g).map(s => s.trim()).filter(Boolean), cut = S.cut[id] || {}, open = S.cut[id], KN = [['fact', 'Đã xảy ra'], ['read', 'Mình suy ra'], ['ass', 'Mình cho là vậy']];
    const near = srt(upto(e.d, e.d).filter(k => k.id !== id)), same = e.who ? srt(upto().filter(k => k.who === e.who && k.id !== id && !k.plan && !k.follow && !k.meal && !k.money)).slice(-8) : [];
    return back() + `<p class="s">${dateOf(e.d)}, ${e.t}</p><h1 class="it" style="font-size:28px">${esc(e.x)}</h1><p class="s">${[DOMAINS[e.dom], e.who && P[e.who], e.mood && 'cảm thấy ' + e.mood, e.money && vnd(e.money), e.dur && hm(e.dur / 60), e.sleep && 'ngủ ' + hm(e.sleep)].filter(Boolean).join(' · ')}</p>
${e.plan ? `<div class="row">${[['done', 'Đã làm'], ['moved', 'Đã dời'], ['open', 'Chưa rõ']].map(([k, n]) => `<button class="b q" data-a="st:${id}:${k}" aria-pressed="${e.plan.st === k}">${n}</button>`).join('')}</div>` : ''}
${open ? `<h2>Tách ra xem</h2><p>Nếu một người khác đứng ở đó, họ có thấy đúng như vậy không?</p>${parts.map((s, i) => `<p class="it">${esc(s)}</p><div class="row">${KN.map(([k, n]) => `<button class="b q" data-a="cut:${id}:${i}:${k}" aria-pressed="${cut[i] === k}">${n}</button>`).join('')}</div>`).join('')}
<p class="s"><strong>Đã xảy ra:</strong> ai có mặt cũng thấy. <strong>Mình suy ra:</strong> ý nghĩa mình gán cho nó. <strong>Mình cho là vậy:</strong> điều mình đang tin mà chưa kiểm.</p>
${Object.keys(cut).length === parts.length ? `<h2>Bạn đã tách như sau</h2>${KN.map(([k, n]) => `<div class="lay"><b>${n}</b><p>${parts.filter((_, i) => cut[i] === k).map(esc).join(' ') || 'Không có gì'}</p></div>`).join('')}<p class="s">Không có đáp án. Bạn đổi lại lúc nào cũng được.</p>` : ''}` : `<div class="row">${B('split:' + id, 'Tách ra xem')}</div>`}
${same.length ? `<h2>Những lần khác có ${P[e.who].replace(/^[ACEM]/, c => c.toLowerCase())}</h2>${same.map(k => `<button class="e" data-a="entry:${k.id}"><time>${short(k.d)}</time><span>${esc(k.x)}</span></button>`).join('')}` : ''}
<h2>Cùng ngày hôm đó</h2>${near.map(eRow).join('') || '<p class="s">Không ghi gì thêm.</p>'}${e.mine ? L('del:' + id, 'Xóa mẩu này') : ''}`;
  },
  nhin: () => {
    const n = upto().length, card = (a, h, p) => `<button class="card" data-a="${a}"><span class="big">${h}</span>${p}</button>`;
    let c = '';
    const base = plans(0, 83), mealC = card('open:meal', 'Những ngày bạn ghi “vui”', 'Có một điều hay có mặt trong những ngày đó.');
    if (S.t === 0) { const ph = find(life().find(e => e.key === 'phong').id); c = `<div class="card"><span class="big">Mới một tuần, chưa nói được gì</span>Có ${n} mẩu ghi. Một điều xảy ra vài lần trong một tuần có thể chỉ là tình cờ.</div>` + card('entry:' + ph.id, 'Một chuyện của thứ Năm', `“${esc(ph.x)}”<br>Có thể mở ra xem, hoặc để đó.`); }
    if (S.t === 1) c = card('open:p1', S.guess ? 'Chuyện hay dời việc' : `Bạn định làm ${base.all.of} việc, dời ${base.all.n} việc`, S.guess ? 'Xem lại bằng chứng và điều bạn nghĩ.' : 'Theo bạn thì vì sao?') + mealC + card('open:coffee', 'Cà phê chiều và cáu gắt', 'Mới thoáng thấy. Có thể là trùng hợp.');
    if (S.t === 2 || S.t === 3) { const d = eff(S.t - 2); c = (d ? card('open:res', d.k === 'keep' ? 'Chuyện dời việc: bạn đã giữ nguyên' : d.k === 'stop' ? 'Chuyện dời việc: bạn đã dừng thử' : `Bốn tuần: ${cName(d).replace(/^./, x => x.toLowerCase())}`, ['keep', 'shy', 'stop'].includes(d.k) ? 'Có thể xem hoặc không.' : 'Xem điều đã xảy ra.') : card('open:p1', 'Chuyện hay dời việc', 'Bạn chưa chọn gì ở đây, và không cần phải chọn.')) + mealC + (d ? card('open:p1', 'Bằng chứng ban đầu', 'Ba tháng đầu năm, và điều bạn nghĩ lúc đó.') : ''); }
    if (S.t === 4) c = card('open:land', 'Mẹ hỏi chuyện mảnh đất', 'Lần thứ ba trong năm.') + card('open:p1', 'Chuyện hay dời việc', 'Từ đầu năm tới giờ.') + mealC;
    if (S.t === 5) c = card('open:year', 'Một năm vừa qua', 'Điều bạn đã chọn, điều đã đổi, điều vẫn lặp lại.') + card('open:coffee', 'Cà phê chiều và cáu gắt', 'Hồi tháng Ba mới thoáng thấy. Bây giờ có cả năm để so.') + mealC;
    return `<h1>Nhìn lại</h1><p class="s">${T().n}. ${n} mẩu ghi từ đầu năm.</p>${c}`;
  },
  p1: () => {
    const b = plans(0, 83), G = { tired: 'Tối tôi hay mệt', many: 'Có quá nhiều việc', kind: 'Có loại việc tôi hay né', none: 'Tôi không đoán được' };
    if (!S.guess) return back() + `<h1>Ba tháng qua bạn định làm ${b.all.of} việc, dời ${b.all.n} việc</h1><p>Trước khi xem dữ liệu, bạn đoán vì sao?</p>${Object.entries(G).map(([k, n]) => op('guess:' + k, n)).join('')}<p class="s">Đoán lệch cũng không sao.</p>${L('guess:skip', 'Xem luôn, không đoán')}`;
    const EX = {
      tired: ['Vì mệt', `Ngày bạn ghi “mệt”: dời ${rt(b.tired)}. Ngày không ghi “mệt”: dời ${rt(b.fine)}. Gần như nhau.`, 'Chữ “mệt” bạn ghi phản ánh đúng sức của bạn lúc làm việc đó.'],
      shown: ['Vì ngại người khác xem', `Việc phải gửi cho ai đó: dời ${rt(b.send)}. Việc khác: dời ${rt(b.other)}.`, 'Việc phải gửi không khó hơn các việc khác. Điều này chưa ai kiểm.'],
      unclear: ['Vì chưa rõ bắt đầu từ đâu', 'Bạn chưa ghi việc nào rõ, việc nào chưa rõ. Chưa có gì để so.', 'Gần như toàn bộ cách giải thích này đang là phỏng đoán.'],
      own: ['Vì một lý do khác', `Dời ${rt(b.all)} việc. Bản thử không kiểm được lý do bạn tự viết.`, 'Lý do bạn vừa nêu.'], none: ['Tôi chưa biết', `Dời ${rt(b.all)} việc.`, 'Không giả định gì.']
    }, x = EX[S.expl];
    const CH = [['Có người giao việc phải gửi đi'], ['Nghĩ “phải thật tốt mới gửi”'], ['Thấy ngại'], ['Mở điện thoại, để mai'], ['Người nhận nghĩ gì về mình']], TX = { in: 'Tôi tác động được', no: 'Ngoài tay tôi' };
    const later = S.t > 1 ? plans(84, now()).send : null, notm = b.list.filter(e => e.plan.send && e.plan.st === 'done');
    return back() + `<h1>${pc(b.send) - pc(b.other) > .2 ? 'Việc phải gửi cho người khác xem bị dời nhiều hơn' : 'Sau khi bạn sửa ghi chép, khuôn mẫu này không còn rõ'}</h1>${S.guess !== 'skip' ? `<p>Bạn đoán: <strong>${G[S.guess].toLowerCase()}</strong>.</p>` : ''}
<h3>Việc phải gửi cho ai đó: dời ${rt(b.send)}</h3>${dots(b.send)}<h3>Việc khác: dời ${rt(b.other)}</h3>${dots(b.other)}
<p>Ngày ghi “mệt” dời ${rt(b.tired)}. Ngày không ghi “mệt” dời ${rt(b.fine)}.</p><p>${pc(b.send) - pc(b.other) > .2 ? '<strong>Có lặp lại.</strong> ' : ''}Con số cho biết điều gì đi cùng điều gì, chưa cho biết vì sao.</p>${later ? `<p>Từ đó tới nay: việc phải gửi bị dời ${rt(later)}.</p>` : ''}
<details><summary>Xem ${notm.length} lần không bị dời</summary>${srt(notm).map(e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`).join('')}</details><details><summary>Xem ${b.send.n} lần bị dời</summary>${srt(b.list.filter(e => e.plan.send && e.plan.st === 'moved')).map(e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`).join('')}</details>
${coach('p1', S.guess === 'tired' ? 'Bạn đoán là do mệt. Ngày mệt và ngày không mệt, bạn dời gần như nhau. Bạn thấy điều đó nói gì?' : 'Có thể còn cách giải thích khác cho cùng con số này. Điều gì sẽ khiến bạn đổi ý về cách mình đang nghĩ?', [['still', 'Tôi vẫn nghĩ như cũ', 'Cũng được. Dữ liệu chỉ có những gì bạn đã ghi, có thể nó thiếu.'], ['doubt', 'Tôi bớt chắc hơn', 'Vậy có thể để cả hai cách giải thích cùng đứng đó.'], ['no', 'Không muốn trả lời', 'Được.']])}
<h2>Vì sao, theo bạn?</h2>${Object.entries(EX).map(([k, v]) => op('expl:' + k, v[0], S.expl === k)).join('')}${S.expl === 'own' ? inp('explOwn', 'Lý do của bạn', 'Lý do của bạn') : ''}
${x ? `<div class="lay"><b>Đã đếm được</b><p>${x[1]}</p></div><div class="lay"><b>Bạn suy ra</b><p>${S.expl === 'own' ? esc(S.explOwn || 'Chưa viết') : x[0] + '.'}</p></div><div class="lay"><b>Đang cho là vậy</b><p>${x[2]}</p></div>` : ''}
<details ${Object.keys(S.touch).length ? 'open' : ''}><summary>Nhìn từng khúc: phần nào trong tay mình?</summary><p class="s">Chuỗi này do bản thử dựng từ ghi chép của Lam. Chạm để đổi.</p><div class="lk5">${CH.map(([n], i) => `<button class="${S.touch[i] || ''}" data-a="touch:${i}"><span>${n}</span><span>${TX[S.touch[i]] || 'Chưa đặt'}</span></button>`).join('')}</div></details>
<h2>Bạn muốn làm gì với điều này?</h2><p>Có thể chọn, hoặc chỉ biết vậy rồi thôi.</p>${S.dec[S.t - 1] && S.t < 4 ? `<p>Bạn đang chọn: <strong>${cName(S.dec[S.t - 1])}</strong>.</p>` : ''}${B('choose', S.dec.some(Boolean) ? 'Xem lại lựa chọn' : 'Xem các lựa chọn')}${B('back', 'Biết vậy là đủ')}`;
  },
  choose: () => {
    const b = plans(0, 83), a = anx(), late = upto(0, 100).filter(e => e.latefin).length, w = upto().filter(e => e.want), o = k => op('pick:' + k, `<b>${C[k][0]}</b>${C[k][1] ? `<br>${C[k][1]}` : ''}`, S.pick === k);
    return back() + `<h1>Bạn làm gì với chuyện hay dời việc?</h1><h2>Bạn muốn gì ở đây?</h2><p>Không bắt buộc. Dưới đây là những câu Lam từng ghi, hoặc bạn viết câu khác.</p>${w.map(e => op('want:' + e.id, esc(e.x), S.want === e.x)).join('')}${`<label class="sr" for="f-want">Điều bạn muốn</label><input type="text" id="f-want" data-m="want" maxlength="200" autocomplete="off" placeholder="Điều tôi muốn là…" value="${w.some(e => e.x === S.want) ? '' : esc(S.want)}">`}
<h2>Rồi chọn, nếu muốn</h2><div class="two"><div><h3>Đổi một điều</h3>${['draft', 'phone', 'sunday', 'own'].map(o).join('')}</div><div><h3>Không đổi lúc này</h3>${['keep', 'need', 'shy'].map(o).join('')}<details><summary>Khó phân biệt ba điều này?</summary><p>Vài điều có trong ghi chép của Lam:</p><ul><li>${b.all.n} việc bị dời cuối cùng đều xong, ${late} việc trễ hạn.</li><li>Tối hôm dời một việc phải gửi, Lam ghi “thấp thỏm” ${rt(a)} lần.</li></ul><p>Những điều đó nặng hay nhẹ là do bạn thấy. Bạn đổi ý lúc nào cũng được.</p></details></div></div>
${S.pick === 'own' ? `<h3>Cách của bạn</h3>${inp('pickOwn', 'Khi…, tôi sẽ…', 'Cách của bạn')}` : ''}
${S.pick === 'need' ? `<h3>Bạn muốn biết thêm điều gì?</h3>${op('needw:clear', 'Có phải vì việc chưa rõ bắt đầu từ đâu không', S.pickNeed === 'clear')}${op('needw:own', 'Điều khác', S.pickNeed === 'own')}${S.pickNeed === 'own' ? inp('pickNeedOwn', 'Tôi muốn biết…', 'Điều bạn muốn biết') : ''}` : ''}
${S.pick && !['keep', 'shy'].includes(S.pick) && S.pick !== 'need' ? `<h3>Bốn tuần nữa, bạn đoán sẽ thế nào?</h3><div class="row">${['Bớt dời nhiều', 'Bớt một chút', 'Vẫn vậy', 'Không biết'].map(g => `<button class="b q" data-a="pg:${g}" aria-pressed="${S.pickGuess === g}">${g}</button>`).join('')}</div>` : ''}
${S.t > 3 ? '<p class="fake">Từ tháng Sáu, đời sống của Lam đã đi theo lựa chọn trước đó. Lựa chọn mới được ghi lại, nhưng bản thử không có diễn biến cho nó.</p>' : ''}
${S.pick ? B('decide', 'Ghi lại lựa chọn này', 'p') : ''}${B('back', 'Không chọn gì')}`;
  },
  chosen: () => { const d = S.dec[Math.min(S.t - 1, 2)] || S.lateDec; return `<h1>Đã ghi lại</h1><p class="it">${cName(d)}</p><p>${{ keep: 'Lam vẫn sống như cũ. Chuyện này sẽ không tự hiện lên nữa.', need: 'Không có gì phải quyết hôm nay.', shy: 'Biết là đủ cho hôm nay. Không ai nhắc bạn.' }[d.k] || 'Việc còn lại ở ngoài đời. Cứ ghi như mọi khi, không cần đánh dấu gì thêm.'}</p>${S.t < 5 ? B('time:' + (S.t + 1), 'Tới ' + (S.t < 3 ? 'bốn tuần sau' : TIMES[S.t + 1].n.toLowerCase()), 'p') : ''}${B('tab:nhin', 'Ở lại đây')}`; },
  res: () => {
    const p = S.t - 2, d = eff(p); if (!d) return V.p1();
    const [a, b] = PER[p], q = plans(a, b), was = plans(0, 83).send, l = upto(a, b), sends = l.filter(e => e.plan?.send), side = l.filter(e => e.side);
    let h = '', body = '', co = '', learn = 1;
    const cmp = `<h3>Trước đó, ba tháng: dời ${rt(was)}</h3>${dots(was)}`;
    if (d.k === 'draft') { const u = sends.filter(e => e.plan.used), v = sends.filter(e => !e.plan.used), mu = moved(u), mv = moved(v); h = 'Bốn tuần gửi bản nháp còn xấu'; body = `<h3>Có làm không? ${u.length} trong ${sends.length} lần</h3><h3>Có khác không?</h3><p>Khi làm: dời ${rt(mu)}</p>${dots(mu)}<p>Khi không làm: dời ${rt(mv)}</p>${dots(mv)}${cmp}<p><strong>Mới thoáng thấy.</strong> Số lần còn ít. Cũng có thể bạn chỉ làm được khi việc đó vốn dễ.</p>${side.length ? `<h3>Có thêm một điều ngoài dự tính</h3>${side.map(eRow).join('')}` : ''}`; co = coach('draft' + p, 'Bạn dời ít việc hơn, và chị Hương có một lời nhắc. Bạn thấy hai điều đó đi với nhau thế nào?', [['ok', 'Vẫn đáng', 'Ghi nhận. Bạn có thể xem lại điều này lần sau.'], ['cost', 'Cái giá hơi cao', 'Vậy có thể sửa cách làm, hoặc dừng.'], ['idk', 'Chưa biết', 'Để đó cũng được.']]); }
    if (d.k === 'phone') { const n = l.filter(e => e.phone).length; h = 'Bốn tuần để điện thoại ngoài phòng'; body = `<h3>Có làm không? ${n} trong 28 ngày có ghi là làm</h3><h3>Có khác không? Vẫn dời ${rt(q.send)}</h3>${dots(q.send)}${cmp}<p><strong>Chuyện dời việc gần như không đổi.</strong> Có thể điện thoại không phải gốc của chuyện này.</p><h3>Có thêm một điều ngoài dự tính</h3><p>Ngủ trung bình ${hm(sleepAvg(a, b))} mỗi đêm có ghi. Ba tháng đầu năm là ${hm(sleepAvg(0, 83))}. Đi cùng nhau, chưa chắc là nhờ nó.</p>`; co = coach('phone' + p, S.expl === 'shown' ? 'Hồi trước bạn nghĩ mình dời việc vì ngại người khác xem. Cách vừa thử có chạm tới điều đó không?' : 'Bạn đã làm đều mà chuyện dời việc vẫn vậy. Điều này khiến bạn nghĩ khác đi về lý do không?', [['yes', 'Có, nghĩ khác đi', 'Đó cũng là một điều học được từ bốn tuần này.'], ['no', 'Không', 'Được. Bốn tuần có thể còn ngắn.']]); }
    if (d.k === 'sunday') { const s = l.filter(e => e.sunday), u = s.filter(e => e.used).length; h = 'Bốn sáng Chủ nhật'; body = `<h3>Có làm không? ${u} trong ${s.length} tuần</h3>${srt(s).map(e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`).join('')}<h3>Có khác không? Dời ${rt(q.send)}</h3>${dots(q.send)}${cmp}<p><strong>Chưa nói được cách này có tác dụng hay không,</strong> vì nó hầu như chưa được thử. Đời sống đã có việc khác ở chỗ đó.</p>`; co = coach('sun' + p, 'Ba sáng Chủ nhật kia bạn đã chọn mẹ, giấc ngủ và bạn bè. Bạn thấy đó là lỡ hẹn, hay là một lựa chọn?', [['miss', 'Lỡ hẹn', 'Vậy có thể tìm một lúc khác hợp hơn, nếu vẫn muốn.'], ['pick', 'Một lựa chọn', 'Vậy bạn vừa thấy điều gì đang quan trọng hơn.']]); }
    if (d.k === 'own') { h = 'Cách của bạn'; body = `<p class="it">${esc(d.own || 'Bạn chưa viết ra')}</p><p><strong>Bản thử không bịa kết quả cho cách bạn tự nghĩ.</strong> Chỉ đời thật mới trả lời được. Trong bốn tuần này, đời sống của Lam trên dòng đời vẫn chạy theo nếp cũ.</p><p>Nếu dùng thật, chỗ này sẽ đặt hai câu cạnh nhau: bạn có làm không, và có gì khác không.</p>`; learn = 0; }
    if (d.k === 'need') { const y = moved(sends.filter(e => e.plan.clear)), z = moved(sends.filter(e => !e.plan.clear)); h = 'Điều bạn muốn biết thêm'; body = d.need === 'own' ? `<p class="it">${esc(d.needOwn || 'Bạn chưa viết ra')}</p><p>Bản thử không có dữ liệu cho câu hỏi này, nên không trả lời.</p>` : `<p>Bốn tuần qua Lam ghi thêm việc nào rõ, việc nào chưa rõ bước đầu.</p><h3>Việc đã rõ: dời ${rt(y)}</h3>${dots(y)}<h3>Việc chưa rõ: dời ${rt(z)}</h3>${dots(z)}<p><strong>Chưa thấy khác nhau.</strong> Số lần còn rất ít. Cách giải thích “vì chưa rõ” chưa mạnh lên.</p>`; learn = d.need !== 'own'; }
    if (d.k === 'keep') { h = 'Bạn đã chọn giữ nguyên'; body = `<p>Không có gì cần kiểm ở đây.</p><details><summary>Vẫn muốn xem số liệu</summary><p>Bốn tuần qua: dời ${rt(q.send)} việc phải gửi.</p>${dots(q.send)}</details>`; learn = 0; }
    if (d.k === 'stop') { h = 'Bạn đã dừng cách thử đó'; body = `<p>Dừng cũng là một quyết định. Điều đã thấy trong bốn tuần trước vẫn còn trên dòng đời.</p><details><summary>Xem bốn tuần qua</summary><p>Dời ${rt(q.send)} việc phải gửi.</p>${dots(q.send)}</details>`; learn = 0; }
    if (d.k === 'shy') { h = 'Chuyện này vẫn ở đây'; body = `<p>Bạn từng nói muốn giải quyết nhưng đang ngại. Điều đó không cần lý do.</p><details><summary>Xem bốn tuần qua</summary><p>Dời ${rt(q.send)} việc phải gửi.</p>${srt(l.filter(e => /dời việc/.test(e.x))).map(eRow).join('')}</details>`; learn = 0; }
    const nx = S.dec[p + 1], nb = (k, n) => `<button class="b" data-a="next:${k}" aria-pressed="${k === 'same' ? !!nx && nx.k === d.k && nx.from === 'same' : nx?.k === k}">${n}</button>`;
    return back() + `<h1>${h}</h1>${d.guess ? `<p>Bạn đoán: <strong>${esc(d.guess.toLowerCase())}</strong>.</p>` : ''}${body}${co}
${learn ? `<h2>Bốn tuần này nói gì với bạn?</h2>${[['fit', 'Cách tôi hiểu chuyện này có vẻ khớp'], ['off', 'Cách tôi hiểu chuyện này có lẽ chưa đúng'], ['nil', 'Chưa nói được gì']].map(([k, n]) => op(`learn:${p}:${k}`, n, S.learn[p] === k)).join('')}${writeWord('res' + p, LAM[d.k] ? d.k : '')}` : ''}
<h2>${['keep', 'shy'].includes(d.k) ? 'Bây giờ thì sao?' : 'Tiếp theo thì sao?'}</h2>${nb('same', d.k === 'keep' ? 'Vẫn ổn, giữ nguyên' : ['need', 'shy', 'stop'].includes(d.k) ? 'Vẫn để vậy' : 'Làm tiếp như vậy')}${B('choose', 'Chọn cách khác')}${['keep', 'shy', 'need', 'stop'].includes(d.k) ? '' : nb('stop', 'Dừng lại')}${B('back', 'Chưa quyết')}`;
  },
  meal: () => {
    const m = together(e => e.meal, e => e.mood === 'vui', 0, 83), l = S.t > 1 ? together(e => e.meal, e => e.mood === 'vui', 84, now()) : null;
    return back() + `<h1>Những ngày có bữa cơm với mẹ, bạn hay ghi “vui”</h1><h3>Ngày có cơm với mẹ: vui ${rt(m.a)}</h3>${dots(m.a)}<h3>Những ngày khác: vui ${rt(m.b)}</h3><p><strong>Có lặp lại.</strong> Có thể bữa cơm làm bạn vui, cũng có thể bạn hay ghé mẹ vào những ngày vốn đã nhẹ.</p><p class="s">Tính trong ba tháng đầu năm.</p>
${l ? `<h2>Từ đó tới nay</h2><p>${S.meal === 'set' ? 'Bạn đã hẹn mỗi thứ Năm.' : 'Không hẹn trước.'} Ngày có cơm với mẹ: vui ${rt(l.a)}. Ngày khác: vui ${rt(l.b)}.</p>${S.meal === 'set' ? '<p>Có những hôm Lam ghi “đi cho đủ hẹn, hơi gượng”. Hẹn cố định giữ được bữa cơm, nhưng không giữ được niềm vui của mọi bữa.</p>' : ''}` : ''}
<h2>Bạn muốn làm gì với điều này?</h2>${op('meal:keep', '<b>Cứ để tự nhiên</b>', S.meal === 'keep')}${op('meal:set', '<b>Hẹn mỗi thứ Năm</b>', S.meal === 'set')}${op('meal:unsure', '<b>Chưa biết</b>', S.meal === 'unsure')}${B('back', 'Xong')}`;
  },
  coffee: () => {
    const m = together(e => e.coffee, e => e.mood === 'cáu', 0, 83), y = S.t > 1 ? together(e => e.coffee, e => e.mood === 'cáu', 0, now()) : null, near = y && Math.abs(pc(y.a) - pc(y.b)) < .15;
    return back() + `<h1>Cà phê chiều và cáu gắt</h1><h3>Ngày uống cà phê chiều: cáu ${rt(m.a)}</h3>${dots(m.a)}<h3>Những ngày khác: cáu ${rt(m.b)}</h3><p><strong>Mới thoáng thấy.</strong> Chỉ có ${m.a.of} ngày. Khi so nhiều thứ với nhau, luôn có vài thứ trùng nhau do tình cờ.</p>
${y ? `<h2>${S.t === 5 ? 'Sau cả năm' : 'Tới hôm nay'}</h2><p>Ngày uống cà phê chiều: cáu ${rt(y.a)}. Những ngày khác: cáu ${rt(y.b)}.</p><p><strong>${near ? 'Khác biệt đã nhỏ đi nhiều. Có thể hồi tháng Ba phần lớn là trùng hợp.' : 'Vẫn chưa đủ để nói.'}</strong></p>` : `<p>Không cần làm gì với điều này.</p>`}${B('back', 'Xong')}`;
  },
  land: () => {
    const e = life().find(k => k.key === 'land'), sm = life().filter(k => k.plan?.send && k.plan.st === 'moved' && k.d < 84), pickE = [life().find(k => k.key === 'phong'), sm[sm.length - 1], life().find(k => k.key === 'em'), life().find(k => /Mua áo/.test(k.x) && k.d < 221), life().find(k => k.meal)].filter(Boolean);
    const o = (k, n, s = '') => op('aug:' + k, `<b>${n}</b>${s && '<br>' + s}`, S.aug === k);
    return back() + `<h1>Mẹ hỏi chuyện mảnh đất</h1><p class="it">${esc(e.x)}</p>${L('entry:' + e.id, 'Mở mẩu này, có thể tách ra xem')}
<h2>Chuyện này có làm bạn nhớ tới chuyện nào không?</h2>${pickE.map(k => op('link:' + k.id, `<span class="s">${short(k.d)}</span> ${esc(k.x)}`, S.link === k.id)).join('')}${op('link:none', 'Không nhớ tới chuyện nào', S.link === 'none')}
${S.link && S.link !== 'none' ? `<h3>Giống ở chỗ nào?</h3>${inp('linkWhy', 'Bằng lời của bạn, hoặc để trống', 'Giống ở chỗ nào')}` : ''}${S.link && S.words.length ? `<h3>Những câu bạn từng giữ</h3>${S.words.map(w => `<p class="it">${esc(w.x)}</p>`).join('')}` : ''}
<h2>Bạn làm gì với chuyện này?</h2><div class="two"><div><h3>Không đổi lúc này</h3>${o('keep', 'Để mẹ quyết', 'Tôi ổn với điều đó')}${o('need', 'Chưa đủ để quyết', 'Tôi chưa biết mình muốn gì với mảnh đất')}${o('shy', 'Muốn nói, nhưng đang ngại')}</div><div><h3>Làm một điều</h3>${o('say', 'Nói với mẹ điều mình đang nghĩ', 'Dù chưa nghĩ xong')}${o('ask', 'Hỏi mẹ vì sao muốn bán')}${o('own', 'Cách khác, tôi tự nghĩ')}</div></div>${S.aug === 'own' ? inp('augOwn', 'Tôi sẽ…', 'Cách của bạn') : ''}
${S.aug ? `<p>Đã ghi lại. Cuối năm có thể xem điều đã xảy ra.</p>` : ''}${writeWord('land', 'land')}${B('time:5', 'Tới cuối năm')}${B('back', 'Quay lại')}`;
  },
  year: () => {
    const rows = [], q = [0, 1, 2].map(p => plans(...PER[p]).send), WL = { fit: 'cách hiểu có vẻ khớp', off: 'cách hiểu có lẽ chưa đúng', nil: 'chưa nói được gì' }, WH = ['Tháng Ba', 'Tháng Tư', 'Tháng Năm'];
    S.dec.forEach((d, i) => { if (!d) return; const own = ['own'].includes(d.k); rows.push([WH[i], cName(d), own ? 'Bản thử không có kết quả cho cách này.' : `Sau đó, việc phải gửi bị dời ${rt(q[i])}.`, i < 2 && S.learn[i] ? 'Bạn thấy: ' + WL[S.learn[i]] + '.' : '']); });
    if (S.meal) rows.push(['Bữa cơm', { set: 'Hẹn mẹ mỗi thứ Năm', keep: 'Để những bữa cơm tự nhiên', unsure: 'Chưa biết làm gì với bữa cơm' }[S.meal], `${upto(84).filter(e => e.meal).length} bữa từ tháng Tư tới cuối năm.`, '']);
    if (S.aug) rows.push(['Tháng Tám', { say: 'Nói với mẹ điều mình đang nghĩ', ask: 'Hỏi mẹ vì sao muốn bán', own: esc(S.augOwn || 'Cách tôi tự nghĩ'), keep: 'Để mẹ quyết chuyện đất', need: 'Chưa quyết chuyện đất', shy: 'Muốn nói với mẹ, nhưng đang ngại' }[S.aug], S.aug === 'own' ? 'Bản thử không có kết quả cho cách này.' : '', '']);
    const talks = upto(222).filter(e => e.after), av = l => R(l.filter(e => e.talk === 'avoid').length, l.length), t0 = av(upto(0, 221).filter(e => e.talk)), t1 = av(talks.filter(e => e.talk)), late = upto().filter(e => e.late).length, h1 = [money(0, 180, 1), money(0, 180, -1)], h2 = [money(181, 364, 1), money(181, 364, -1)], first = plans(0, 83).send, last = q[2], start = life().find(e => e.key === 'start');
    const link = S.link && S.link !== 'none' && find(S.link);
    const cap = [['Tự nhận thức', S.guess && S.guess !== 'skip' ? 'Bạn đã đoán trước khi xem dữ liệu.' + (S.expl ? ' Rồi nêu cách giải thích của mình.' : '') : ''], ['Chấp nhận thực tại', Object.keys(S.cut).length ? 'Bạn đã tách điều đã xảy ra khỏi điều mình suy ra.' : S.dec.some(d => d?.k === 'keep') ? 'Bạn đã chọn giữ nguyên một điều.' : ''], ['Tự điều chỉnh', S.dec.filter(Boolean).length > 1 ? 'Bạn đã xem lại lựa chọn của mình sau khi thấy kết quả.' : ''], ['Chịu trách nhiệm với những lựa chọn trong phạm vi kiểm soát', Object.values(S.touch).length ? 'Bạn đã phân ra phần trong tay mình và phần ngoài tay mình.' : ''], ['Học hỏi và phát triển bản thân liên tục', S.words.length ? `Bạn đã giữ lại ${S.words.length} câu cho mình.` : ''], ['Kiến tạo cuộc sống có chủ đích', S.want ? 'Bạn đã nói ra điều mình muốn: ' + esc(S.want) : '']];
    return back() + `<h1>Một năm vừa qua</h1><h2>Bạn đã chọn gì</h2>${rows.length ? rows.map(r => `<div class="yr"><p class="s">${r[0]}</p><p><strong>${r[1]}</strong></p>${r[2] ? `<p>${r[2]}</p>` : ''}${r[3] ? `<p>${r[3]}</p>` : ''}</div>`).join('') : '<p>Bạn không chọn thay đổi hay giữ nguyên điều gì. Đời sống của Lam vẫn đi tiếp, và vẫn có những điều để nhìn.</p>'}
<h2>Chuyện khó nói trong nhà</h2><p>Trước tháng Tám, lảng đi ${rt(t0)} lần. Sau đó, lảng đi ${rt(t1)} lần.</p>${srt(talks).map(e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`).join('')}
${link ? `<p>Hồi tháng Tám, chuyện của mẹ làm bạn nhớ tới: “${esc(link.x)}”${S.linkWhy ? ` Giống ở chỗ: ${esc(S.linkWhy)}` : ''}</p>` : ''}
<h2>Điều gì đã khác, điều gì vẫn vậy</h2>
<div class="lay"><b>Công việc</b><p>Việc phải gửi bị dời: ba tháng đầu ${rt(first)}, từ tháng Năm tới cuối năm ${rt(last)}. Phong trễ ${late} lần trong năm.</p></div><div class="lay"><b>Sức khỏe</b><p>Ngủ trung bình ${hm(sleepAvg(0, 83))} ba tháng đầu, ${hm(sleepAvg(273, 364))} ba tháng cuối.</p></div><div class="lay"><b>Tài chính</b><p>Sáu tháng đầu thu ${tr(h1[0])}, chi ${tr(h1[1])}. Sáu tháng sau thu ${tr(h2[0])}, chi ${tr(h2[1])}.</p></div><div class="lay"><b>Gia đình</b><p>${upto().filter(e => e.meal).length} bữa cơm với mẹ được ghi lại.</p></div>
<p class="s">Khác đi không có nghĩa là nhờ lựa chọn của bạn. Trong một năm có nhiều thứ cùng đổi.</p>
${S.words.length ? `<h2>Những câu bạn đã giữ</h2>${S.words.map(w => `<p class="it">${esc(w.x)}</p>`).join('')}` : ''}
<h2>Đầu năm, Lam viết</h2><p class="it">${esc(start.x.split(': ')[1])}</p><h3>Bây giờ bạn sẽ viết thế nào?</h3>${inp('yearNow', 'Giữ nguyên câu cũ cũng được', 'Câu của bây giờ')}<div class="row">${L('lamyear', 'Mượn lời của Lam')}</div>
<details><summary>Nhìn qua sáu năng lực</summary><p class="s">Không chấm điểm. Chỉ là những việc bạn vừa làm trong lần thử này.</p>${cap.map(([n, x]) => `<div class="lay"><b>${n}</b><p>${x || 'Chưa có ví dụ trong lần thử này.'}</p></div>`).join('')}</details>${B('eval', 'Đánh giá bản thử', 'p')}${B('back', 'Quay lại')}`;
  },
  minh: () => { const w = upto().filter(e => e.want), d = S.t ? eff(S.t - 1) : null; return `<h1>Của mình</h1><h2>Điều mình muốn</h2>${w.map(eRowD).join('') + (S.want && !w.some(e => e.x === S.want) ? `<p class="it">${esc(S.want)}</p>` : '') || '<p class="s">Chưa có. Khi bạn ghi một câu có chữ “muốn”, câu đó sẽ nằm ở đây.</p>'}<h2>Điều đang chọn</h2>${d ? `<p><strong>${cName(d)}</strong></p>${S.t < 4 ? B('choose', 'Đổi ý') : ''}` : '<p class="s">Không có gì. Như vậy cũng được.</p>'}${S.meal ? `<p>${{ set: 'Hẹn mẹ mỗi thứ Năm', keep: 'Để những bữa cơm tự nhiên', unsure: 'Chưa biết làm gì với bữa cơm' }[S.meal]}.</p>` : ''}<h2>Câu mình giữ lại</h2>${S.words.map((x, i) => `<p class="it">${esc(x.x)}</p>${L('rmw:' + i, 'Bỏ câu này')}`).join('') || '<p class="s">Chưa có.</p>'}`; },
  eval: () => {
    const Q = evalQ(); S.seen.eval = 1;
    return back() + `<h1>Đánh giá bản thử</h1><p>Sáu câu hỏi của Founder. Trả lời theo điều bạn cảm thấy khi dùng, bỏ trống cũng được.</p>${Q.map(([q, did, jump], i) => `<section class="yr"><h2 style="margin-top:8px">${q}</h2><p class="s"><strong>Trong lần thử này:</strong> ${did}</p><p>${jump.map(([a, n]) => L(a, n)).join(' &nbsp; ')}</p><div class="row">${['Có', 'Một phần', 'Chưa'].map(k => `<button class="b q" data-a="ev:${i}:${k}" aria-pressed="${S.ev[i] === k}">${k}</button>`).join('')}</div>${inp('note.' + i, 'Ghi thêm nếu muốn', 'Ghi chú cho câu ' + (i + 1))}</section>`).join('')}
<div class="row">${B('copy', 'Sao chép đánh giá', 'p')}<span id="cp" class="s" role="status"></span></div><textarea id="out" class="sr" tabindex="-1" aria-hidden="true" readonly></textarea><h2>Bản thử này không chứng minh</h2><ul><li>Kiến Tạo giúp một người thật thay đổi. Diễn biến của Lam do dữ liệu giả quy định.</li><li>Người bận rộn có ghi đều qua nhiều tháng hay không.</li><li>AI Coach thật sẽ nói đúng và an toàn. Lời Coach ở đây là soạn sẵn, chuyên gia chưa xem.</li></ul>`;
  }
};
const tr = v => (v / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' triệu';
const eRowD = e => `<button class="e" data-a="entry:${e.id}"><time>${short(e.d)}</time><span>${esc(e.x)}</span></button>`;
const chips = c => !S.draft.trim() ? '' : c.length ? `<p class="s">Hiểu được từ câu này. Sai thì chạm để bỏ.</p><div class="ch">${c.map(x => `<button data-a="drop:${esc(x.k + x.v)}" aria-label="Bỏ ${x.l}: ${esc(x.s)}">${x.l}: <b>${esc(x.s)}</b></button>`).join('')}</div>` : '<p class="s">Giữ nguyên lời bạn viết.</p>';
const evalQ = () => {
  const m = S.mine.length, cuts = Object.keys(S.cut).filter(k => Object.keys(S.cut[k]).length).length, ds = S.dec.filter(Boolean).map(cName);
  return [
    ['Ghi nhận đời sống có tự nhiên, không bị ép theo biểu mẫu?', m ? `ghi ${m} mẩu` + (S.mine.some(e => e.x.length < 14) ? ', có mẩu chỉ một chạm.' : '.') : 'chưa ghi mẩu nào.', [['jump:0:ghi', 'Ghi thử']]],
    ['Có nhìn thấy những mô thức lặp lại qua thời gian?', [S.guess && 'đã xem chuyện dời việc', S.seen.meal && 'đã xem bữa cơm', S.seen.coffee && 'đã xem một điều trùng hợp', S.seen.all && 'đã nhìn dòng đời cả quãng'].filter(Boolean).join(', ') || 'chưa mở khuôn mẫu nào.', [['jump:1:nhin', 'Xem sau ba tháng'], ['jump:5:all', 'Xem cả năm']]],
    ['Có phân biệt được dữ kiện, suy diễn và giả định?', [cuts && `đã tách ${cuts} mẩu ghi`, S.expl && 'đã chọn một cách giải thích và thấy ba lớp của nó'].filter(Boolean).join(', ') || 'chưa tách mẩu nào.', [['jump:0:phong', 'Mở chuyện Phong gửi trễ'], ['jump:1:p1', 'Mở chuyện dời việc']]],
    ['Có tự xác định được điều mình muốn thay đổi?', S.want ? 'điều muốn: ' + esc(S.want) : 'chưa nói ra điều muốn.', [['jump:1:choose', 'Mở phần lựa chọn']]],
    ['Có thể đổi, giữ nguyên hoặc chưa quyết mà không bị hệ thống áp đặt?', ds.length ? 'đã chọn: ' + ds.join('; ') + '.' : 'chưa chọn gì, và vẫn đi tiếp được.', [['jump:1:choose', 'Thử một lựa chọn khác']]],
    ['Có học được từ kết quả, và nhận ra bài học dùng được ở chuyện khác?', [S.learn.filter(Boolean).length && 'đã nói bốn tuần thử cho biết điều gì', S.words.length && `đã giữ ${S.words.length} câu`, S.link && (S.link === 'none' ? 'không thấy chuyện tháng Tám giống chuyện nào' : 'đã nối chuyện tháng Tám với một chuyện cũ')].filter(Boolean).join(', ') || 'chưa tới phần này.', [['jump:2:nhin', 'Xem bốn tuần sau'], ['jump:4:land', 'Mở chuyện tháng Tám']]]
  ];
};

/* ---- Vẽ ---- */
const HINT = ['Ghi vài mẩu như Lam đang kể. Hoặc vào Nhìn lại, mở chuyện của thứ Năm.', 'Vào Nhìn lại. Lúc này đã có đủ để thấy vài điều.', 'Xem điều đã xảy ra, dù có chọn gì hay không.', 'Lam đã sống thêm bốn tuần nữa.', 'Trong nhà có một chuyện mới.', 'Có cả năm để nhìn.'];
const ctl = () => `<p class="big">Một năm của Lam</p><p class="intro">Bản thử Kiến Tạo, dữ liệu giả. Phần xanh này chỉ để điều khiển bản thử, không thuộc sản phẩm.</p><ol>${TIMES.map((t, i) => `<li><button class="tm" data-a="time:${i}" ${S.start && i === S.t ? 'aria-current="step"' : ''}><b>${t.n}</b><span>${t.s}</span></button></li>`).join('')}</ol><p>${S.start ? HINT[S.t] : 'Bấm vào một mốc để nhảy tới.'}</p><div class="ft"><button class="lk" data-a="coach" aria-pressed="${S.coach}">Coach ${S.coach ? 'đang bật' : 'đang tắt'}</button><button class="lk" data-a="eval">Đánh giá</button><button class="lk" data-a="reset">${S.rs ? 'Bấm lần nữa để xóa hết' : 'Làm lại'}</button></div>`;
const TB = [['ghi', 'Ghi'], ['dong', 'Dòng đời'], ['nhin', 'Nhìn lại'], ['minh', 'Của mình']];
function draw(top, say) {
  const id = document.activeElement?.id, act = document.activeElement?.dataset?.a, y = scrollY, tx = $('#ctl ol')?.scrollLeft || 0;
  const opened = top ? [] : [...document.querySelectorAll('#app details[open]>summary')].map(e => e.textContent);
  const [pg, arg] = S.start ? (S.page || S.tab).split(':') : ['intro'];
  if (['meal', 'coffee'].includes(pg)) S.seen[pg] = 1; if (pg === 'dong' && S.scale === 'all') S.seen.all = 1;
  $('#ctl').innerHTML = ctl(); $('#ctl ol').scrollLeft = tx;
  const cur = $('#ctl [aria-current]'), ol = $('#ctl ol'); if (cur && top && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = cur.parentElement.offsetLeft - 16;
  $('#app').innerHTML = V[pg](arg);
  $('#tabs').innerHTML = S.start ? TB.map(([k, n]) => `<button data-a="tab:${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${n}</button>`).join('') : '';
  document.querySelectorAll('#app details>summary').forEach(e => { if (opened.includes(e.textContent)) e.parentElement.open = true; });
  if ($('#strip')) strip();
  if (top) { scrollTo(0, innerWidth <= 940 && S.start ? $('#app').offsetTop - 8 : 0); $('#app').focus({ preventScroll: true }); }
  else { scrollTo(0, y); (id && document.getElementById(id) || act && [...document.querySelectorAll('[data-a]')].find(e => e.dataset.a === act))?.focus({ preventScroll: true }); }
  if (say) $('#live').textContent = say;
}
function strip() {
  const s = $('#strip'), w = s.clientWidth, lx = w < 520 ? 92 : 112, wk = Math.floor(now() / 7) + 1, dw = (w - lx) / wk, N = GROUPS.map(() => Array(wk).fill(0));
  upto().filter(e => (S.dom === '' || e.dom === +S.dom) && (!S.who || e.who === S.who)).forEach(e => e.g.forEach(g => N[g][Math.floor(e.d / 7)]++));
  let o = ''; GROUPS.forEach((n, i) => { const y = 20 + i * 35; o += `<text x="0" y="${y + 5}" font-size="14" fill="var(--ink)">${n}</text><line x1="${lx}" x2="${w}" y1="${y + 12}" y2="${y + 12}" stroke="var(--line)"/>`; N[i].forEach((c, k) => { if (c) { const h = Math.max(3, Math.min(1, c / Math.max(...N.flat(), 6)) * 30); o += `<rect x="${(lx + k * dw + dw * .12).toFixed(1)}" y="${(y + 12 - h).toFixed(1)}" width="${Math.min(dw * .76, 26).toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="var(--dot)"/>`; } }); });
  let last = -99; MN.forEach((_, m) => { const d = MON.slice(0, m).reduce((a, b) => a + b, 0), x = lx + d / 7 * dw; if (d <= now() && x - last > 26) { last = x; o += `<text x="${x}" y="272" font-size="13" fill="var(--ink)">${wk < 3 ? 'Tháng 1' : m + 1}</text>`; } });
  s.innerHTML = o; s.onclick = ev => { const x = ev.clientX - s.getBoundingClientRect().left; if (x < lx) return; S.day = Math.min(Math.floor((x - lx) / dw) * 7 + 6, now()); S.scale = 'week'; draw(1); };
}

/* ---- Hành động ---- */
const BORROW = ['Họp tới 8 rưỡi tối, mệt. Về đặt gà rán 185k.', 'Mai phải gửi chị Hương bản phác, ngại quá.', 'Ngủ 5 tiếng rưỡi.', 'Mẹ gọi hỏi ăn cơm chưa. Vui.', 'Muốn có một ngày không nhìn điện thoại.', 'Mua đôi giày chạy 890k, tự thưởng.'];
const setT = t => { S.t = +t; S.start = 1; S.day = now(); S.scale = 'day'; S.back = []; S.page = null; S.tab = S.t ? 'nhin' : 'ghi'; };
const A = {
  begin: () => { S.start = 1; draw(1); }, time: t => { setT(t); draw(1, T().n); }, tab: k => { S.tab = k; S.page = null; S.back = []; draw(1); },
  back: () => { const b = S.back.pop(); if (b) [S.tab, S.page] = b; else S.page = null; draw(1); },
  open: p => { S.tab = 'nhin'; go(p); draw(1); }, entry: id => { go('entry:' + id); draw(1); }, choose: () => { go('choose'); S.pick = null; draw(1); }, eval: () => { S.start = 1; if (S.page !== 'eval') go('eval'); draw(1); },
  jump: (t, k) => { setT(t); if (k === 'all') { S.tab = 'dong'; S.scale = 'all'; } else if (k === 'phong') { S.tab = 'nhin'; S.page = 'entry:' + life().find(e => e.key === 'phong').id; } else if (['p1', 'choose', 'land'].includes(k)) { if (k === 'choose' && !S.guess) S.guess = 'skip'; S.page = k; } else S.tab = k; draw(1); },
  coach: () => { S.coach = !S.coach; draw(); }, reset: () => { if (!S.rs && S.start) { S.rs = 1; draw(0, 'Bấm lần nữa để xóa hết'); return; } S = fresh(); draw(1); },
  drop: k => { S.drop.push(k); draw(); }, borrow: () => { S.draft = BORROW[S.n++ % BORROW.length]; S.drop = []; draw(); },
  keep: () => { const x = S.draft.trim(); if (!x) { $('[data-m=draft]').focus(); return; } S.mine.push(toEntry(x, readLine(x).filter(c => !S.drop.includes(c.k + c.v)), now(), 'm' + S.n++ + '_' + S.mine.length)); S.draft = ''; S.drop = []; draw(0, 'Đã giữ lại'); },
  mood: m => { S.mine.push({ id: 'm' + S.n++ + '_' + S.mine.length, d: now(), t: '21:00', x: m[0].toUpperCase() + m.slice(1) + '.', g: [2], dom: 3, mood: m, mine: 1 }); draw(0, 'Đã giữ lại'); },
  del: id => { S.mine = S.mine.filter(e => e.id !== id); A.back(); },
  scale: k => { S.scale = k; draw(); }, step: n => { S.day = Math.max(0, Math.min(now(), Math.min(S.day, now()) + +n)); draw(); },
  st: (id, k) => { const m = S.mine.find(e => e.id === id); m ? m.plan.st = k : S.st[id] = k; draw(); },
  split: id => { S.cut[id] = {}; draw(); }, cut: (id, i, k) => { S.cut[id][i] = k; draw(); },
  guess: k => { S.guess = k; draw(1); }, expl: k => { S.expl = k; draw(); }, touch: i => { const o = [undefined, 'in', 'no']; const n = o[(o.indexOf(S.touch[i]) + 1) % 3]; n ? S.touch[i] = n : delete S.touch[i]; draw(); },
  co: (id, k) => { S.co[id] = k; draw(); }, want: id => { const x = find(id).x; S.want = S.want === x ? '' : x; draw(); },
  pick: k => { S.pick = S.pick === k ? null : k; draw(); }, needw: k => { S.pickNeed = k; draw(); }, pg: g => { S.pickGuess = S.pickGuess === g ? '' : g; draw(); },
  decide: () => { const d = { k: S.pick, own: S.pickOwn.trim(), need: S.pickNeed, needOwn: S.pickNeedOwn.trim(), guess: ['draft', 'phone', 'sunday', 'own'].includes(S.pick) ? S.pickGuess : '' }; if (S.t < 4) { S.dec[Math.max(S.t - 1, 0)] = d; } else S.lateDec = d; S.pick = null; S.pickGuess = ''; S.page = 'chosen'; S.back = []; draw(1); },
  next: k => { const p = S.t - 2; S.dec[p + 1] = k === 'same' ? { ...eff(p), guess: '', from: 'same' } : { k }; draw(0, 'Đã ghi lại'); },
  learn: (p, k) => { S.learn[p] = k; draw(); }, word: from => { const x = S.word.trim(); if (!x) { $('[data-m=word]').focus(); return; } S.words.push({ x, from }); S.word = ''; draw(0, 'Đã giữ câu này'); }, lam: k => { S.word = LAM[k]; draw(); }, lamyear: () => { S.yearNow = LAM.year; draw(); }, rmw: i => { S.words.splice(i, 1); draw(); },
  meal: k => { S.meal = k; draw(); }, link: id => { S.link = id; draw(); }, aug: k => { S.aug = k; draw(); }, ev: (i, k) => { S.ev[i] = S.ev[i] === k ? undefined : k; draw(); },
  copy: async () => {
    const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
    const t = 'Đánh giá bản thử “Một năm của Lam”\n\n' + evalQ().map(([q, did], i) => `${i + 1}. ${q}\nTrả lời: ${S.ev[i] || 'chưa trả lời'}${S.note[i] ? '\nGhi chú: ' + S.note[i] : ''}\nTrong lần thử: ${strip(did)}`).join('\n\n');
    let ok = 0; try { await navigator.clipboard.writeText(t); ok = 1; } catch { const o = $('#out'); o.value = t; o.select(); try { ok = document.execCommand('copy'); } catch {} }
    if (ok) $('#cp').textContent = 'Đã sao chép. Dán vào cuộc trò chuyện với Claude.'; else { const o = $('#out'); o.className = ''; o.removeAttribute('aria-hidden'); o.tabIndex = 0; $('#cp').textContent = 'Hãy chọn và chép phần bên dưới.'; }
  }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [a, ...r] = b.dataset.a.split(':'); if (a !== 'reset') S.rs = 0; A[a]?.(...r); });
document.addEventListener('input', ev => { const m = ev.target.dataset.m; if (m) { const k = m.split('.'), v = ev.target.value; if (k[1]) S[k[0]][k[1]] = v; else S[m] = v; if (m === 'draft') { S.drop = []; $('#chips').innerHTML = chips(readLine(v)); } } });
document.addEventListener('change', ev => { const k = ev.target.dataset.s; if (k) { S[k] = ev.target.value; draw(); } });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; if ($('#strip')) strip(); } });
/* Nếu trang được cập nhật trong lúc đang mở, giữ lại chỗ người thử đang đứng. */
const hot = window.claude?.hot, start = d => { if (d?.S) S = { ...fresh(), ...d.S }; draw(); };
hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}

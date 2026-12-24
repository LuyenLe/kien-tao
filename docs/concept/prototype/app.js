{
'use strict';
const $ = id => document.getElementById(id), stage = $('stage'), say = $('say'), zones = $('zones'), layersEl = $('layers');
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null && k !== false)); return e; };
const btn = (text, on, cls = 'btn') => h('button', { type: 'button', className: cls, textContent: text, onclick: on });
const row = (...k) => h('div', { className: 'row' }, ...k);
const soft = t => h('p', { className: 'soft', textContent: t });

// Chuyện mẫu, hoàn toàn giả. Người dùng tự gỡ, tự đặt; "goi" chỉ là lời điền sẵn để thử nhanh.
const STORIES = {
  minh: { ten: 'Chuyện của Minh', cau: 'Hà lại nhắn vay 40 triệu. Nó chỉ nhớ tới mình khi cần tiền. Mình giận, và sợ mẹ buồn.',
    them: ['Hai lần trước Hà chưa trả', 'Mẹ có buồn không', 'Giúp đến mức nào', 'Trả lời khi nào'], thoitiet: 'Ba đêm ngủ ít. Vừa đóng học phí cho con.',
    phanxa: 'Chuyển luôn cho xong', giaPX: 'Lần thứ tư rồi cũng vậy', giaKhong: 'Chuyện vẫn nằm đó', nga: 'Gọi Hà, hỏi có chuyện gì', giaNga: 'Một cuộc gọi khó',
    buoc: 'Sáng mai gọi Hà. Giúp 10 triệu, coi như cho.', doan: 'Hà sẽ giận. Mẹ sẽ gọi.', that: 'Hà im một lúc, rồi nói mất việc hai tháng nay. Mẹ không biết chuyện.', thay: 'Mình hay tự viết nốt câu chuyện của người khác.' },
  an: { ten: 'Chuyện của An', cau: 'Sáng nay sếp giao dự án cho người khác. Chắc sếp không tin mình nữa. Mình buồn, và muốn nghỉ việc.',
    them: ['Dự án đã giao rồi', 'Sếp nghĩ gì về mình', 'Hỏi thẳng lý do', 'Nghỉ hay ở lại'], thoitiet: 'Cả tuần làm khuya. Đầu óc căng.',
    phanxa: 'Viết đơn nghỉ ngay tối nay', giaPX: 'Đi mà không biết vì sao', giaKhong: 'Mang nỗi ngờ đi làm mỗi ngày', nga: 'Xin sếp 15 phút, hỏi thẳng', giaNga: 'Có thể nghe điều khó nghe',
    buoc: 'Mai nhắn sếp xin một cuộc hẹn 15 phút.', doan: 'Sếp sẽ nói vòng vo.', that: 'Sếp nói thẳng: hai lần trước mình trễ hạn nên chưa yên tâm giao.', thay: 'Nghe thẳng thì đau, nhưng biết mình cần làm gì.' }
};
const Q = { sort: 'Trong câu này có gì?', weather: 'Lúc này mình đang thế nào?', hold: 'Điều gì trong tay mình?', ways: 'Có những ngả nào?' };

// Toàn bộ trạng thái chỉ ở đây. Tải lại trang là mất.
let s, kept = null, layers = [], hidden = new Set();
const fresh = () => ({ cau: '', g: {}, pieces: [], zone: {}, hold: [], tt: '', w: 'clear', when: '', ways: [], pick: -1, buoc: '', doan: '', that: '', seen: new Set() });

function view(name, ...kids) {
  stage.className = `v-${name} w-${s.w}`;
  zones.replaceChildren(); layersEl.replaceChildren();
  const n = s.seen.size;
  stage.style.setProperty('--mist', { hub: Math.max(.12, 1 - n * .28), home: s.cau ? 1 : 0, stop: Math.max(0, .7 - n * .25), sort: 0 }[name] ?? 0);
  say.replaceChildren(...kids.filter(Boolean)); say.scrollTop = 0; say.classList.remove('in'); void say.offsetWidth; say.classList.add('in');
  const t = say.querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
}
const h1 = t => h('h1', { textContent: t });
function field(id, value, label, tag = 'textarea') {
  const e = h(tag, { id, value: value || '', autocomplete: 'off' }); e.setAttribute('aria-label', label); e.placeholder = label;
  if (tag === 'textarea') { e.rows = 1; const fit = () => { e.style.height = 'auto'; e.style.height = e.scrollHeight + 'px'; }; e.addEventListener('input', fit); requestAnimationFrame(fit); document.fonts?.ready.then(fit); }
  return e;
}
const sample = v => v ? soft('Lời điền sẵn của chuyện mẫu. Bạn sửa được.') : null;

function home() {
  s = fresh();
  const f = field('cau', '', 'Một việc, một người, một ý nghĩ không chịu đi…'), go = btn('Nhìn vào điều này', () => begin(f.value), 'btn main');
  f.maxLength = 240; go.disabled = true; f.addEventListener('input', () => { go.disabled = !f.value.trim(); stage.style.setProperty('--mist', f.value.trim() ? 1 : 0); });
  view('home', h1('Điều gì đang ở trước mặt bạn?'), f, row(go, btn('Thử chuyện của Minh', () => begin(STORIES.minh.cau, STORIES.minh)), btn('Thử chuyện của An', () => begin(STORIES.an.cau, STORIES.an))),
    row(kept && btn('Nhìn lại một đoạn đã đi', look, 'lnk'), layers.length > 0 && btn('Nền dưới chân', ground, 'lnk'), hidden.size > 0 && btn('Lấy lại câu hỏi đã cất', () => { hidden.clear(); home(); }, 'lnk')));
}
function begin(cau, g = {}) {
  s = fresh(); s.cau = cau.trim(); s.g = g;
  s.pieces = s.cau.split(/(?<=[.!?…;,])\s+|\n+/).map(x => x.trim()).filter(Boolean);
  if (s.pieces.length === 0) return home();
  hub();
}
function hub() {
  const open = Object.keys(Q).filter(k => !hidden.has(k)), n = s.seen.size;
  view('hub', h('p', { className: 'me', textContent: s.cau }), h1(open.length ? 'Bạn muốn nhìn từ đâu?' : 'Bạn đã mang hết câu hỏi theo mình.'),
    row(...open.map(k => btn(Q[k], VIEWS[k], 'btn' + (s.seen.has(k) ? ' done' : '')))),
    row(n > 0 && btn('Mình đã biết sẽ làm gì', step, 'btn main'), btn('Dừng ở đây', stop, 'lnk')),
    n === 0 && soft('Bắt đầu từ câu nào cũng được. Một câu cũng đủ.'));
}
const finish = k => { s.seen.add(k); };
const back = k => row(btn('Nhìn tiếp', hub, 'btn main'), btn('Câu hỏi này mình tự hỏi được rồi', e => { hidden.add(k); e.target.replaceWith(soft('Đã cất. Từ nay Kiến Tạo thôi hỏi câu này.')); }, 'lnk'));

// 1. Gỡ
function sort() {
  const words = s.pieces.map(p => p.split(/\s+/)), box = h('p', { className: 'cut' });
  const draw = () => { box.replaceChildren(); words.forEach((ws, i) => { if (i) box.append(h('button', { type: 'button', ariaLabel: 'Nối lại hai mảnh', onclick: () => { words.splice(i - 1, 2, [...words[i - 1], ...ws]); draw(); } }, h('span', { className: 'bar' }))); ws.forEach((w, j) => box.append(j ? h('button', { type: 'button', textContent: w, onclick: () => { words.splice(i, 1, ws.slice(0, j), ws.slice(j)); draw(); } }) : w, ' ')); }); };
  draw();
  view('sort', h1('Trong câu này có mấy điều?'), soft('Chạm vào một chữ để cắt câu ở đó. Chạm vạch cam để nối lại.'), box, row(btn('Gỡ từng mảnh', () => { s.pieces = words.map(w => w.join(' ')); s.zone = {}; place(0); }, 'btn main'), btn('Quay lại', hub, 'lnk')));
}
const ZS = [['fog', 'Mình thêm vào, chưa chắc', 27.900], ['me', 'Có thật trong mình', 36], ['field', 'Đã xảy ra', 43.500]];
function drawZones(on) {
  zones.replaceChildren(...ZS.map(([k, t, top]) => { const b = h('button', { type: 'button', className: 'zone z-' + k, disabled: !on, onclick: () => on(k) }, h('b', { textContent: t }), ...s.pieces.filter((_, i) => s.zone[i] === k).map(p => h('span', { textContent: p }))); b.dataset.top = top; return b; }));
  stackZones();
}
// Giữ các vùng nằm dưới lời nói và không đè nhau khi chữ dài
const underSay = () => { const H = stage.clientHeight, cam = parseFloat(getComputedStyle(stage).getPropertyValue('--cam')) / 100; const low = Math.max(...[...say.children].map(e => e.getBoundingClientRect().bottom)) - stage.getBoundingClientRect().top; return { H, off: cam * H, y: cam * H + low + 14 }; };
function stackZones() {
  for (const tight of [false, true]) {
    stage.classList.toggle('tight', tight);
    let { H, off, y } = underSay();
    for (const z of zones.children) { z.style.top = z.dataset.top + '%'; const top = Math.max(z.offsetTop, y); z.style.top = top + 'px'; y = top + z.offsetHeight + 8; }
    if (y - off <= H) break;
  }
}
function place(i) {
  if (i >= s.pieces.length) return sorted();
  view('sort', h1('Mảnh này là gì?'), h('p', { className: 'piece', textContent: '“' + s.pieces[i] + '”' }), soft('Chạm vào chỗ của nó trong khung cảnh bên dưới.'), i > 0 && row(btn('Đặt lại mảnh trước', () => { delete s.zone[i - 1]; place(i - 1); }, 'lnk')));
  drawZones(k => { s.zone[i] = k; place(i + 1); });
}
function sorted() {
  finish('sort');
  const fog = Object.values(s.zone).includes('fog');
  view('sort', h1(fog ? 'Sương có thể đúng. Chỉ là mình chưa biết chắc.' : 'Mọi mảnh đều đã có chỗ.'), fog && btn('Tạm gạt sương sang bên', e => { stage.classList.toggle('thin'); e.target.textContent = stage.classList.contains('thin') ? 'Để sương trở lại' : 'Tạm gạt sương sang bên'; }), back('sort'));
  drawZones(null);
}
// 2. Thời tiết
function weather() {
  const W = { clear: 'Trời trong', cloud: 'Nhiều mây', rain: 'Mưa', wind: 'Gió mạnh' }, f = field('tt', s.tt || s.g.thoitiet, 'Điều gì đang ảnh hưởng tới mình? (không cần cũng được)');
  const bs = Object.entries(W).map(([k, t]) => { const b = btn(t, () => { s.w = k; stage.className = 'v-weather w-' + k; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); }); b.setAttribute('aria-pressed', s.w === k && s.seen.has('weather')); return b; });
  view('weather', h1('Trời trong bạn lúc này thế nào?'), row(...bs), h('div', { style: 'height:12px' }), f, sample(s.g.thoitiet), row(btn('Tiếp', () => { s.tt = f.value.trim(); when(); }, 'btn main'), btn('Quay lại', hub, 'lnk')));
}
function when() {
  finish('weather');
  const done = (t, m) => () => { s.when = t; view('weather', h1(m), back('weather')); };
  view('weather', s.tt && h('p', { className: 'me', textContent: s.tt }), h1('Chuyện này có cần trả lời ngay bây giờ không?'), soft('Trời xấu không làm chuyện này nhỏ đi. Nó chỉ giúp bạn chọn lúc.'),
    row(btn('Cần ngay', done('ngay', 'Vậy thì nhìn kỹ hơn một chút, rồi đi.')), btn('Để sau được', done('sau', 'Vậy cứ để đó. Chọn lúc cũng là một lựa chọn.')), btn('Chưa biết', done('?', 'Chưa biết cũng là một câu trả lời thật.'))));
}
// 3. Núi và đường
function hold() {
  if (!s.hold.length) s.hold = (s.g.them || s.pieces.filter((_, i) => s.zone[i] !== 'me')).map(t => ({ t, z: '' }));
  nextHold();
}
function drawHold(on) {
  const mk = (k, t, top) => { const b = h('button', { type: 'button', className: 'zone z-' + (k === 'mt' ? 'mt' : 'field'), disabled: !on, onclick: () => on(k) }, h('b', { textContent: t }), ...s.hold.filter(x => x.z === k).map(x => h('span', { textContent: x.t }))); b.dataset.top = top; return b; };
  zones.replaceChildren(mk('mt', 'Núi: không dời được', 29.500), mk('road', 'Đường: trong tay mình', 42.800)); stackZones();
}
function nextHold() {
  const i = s.hold.findIndex(x => !x.z);
  if (i < 0) return held();
  const x = s.hold[i];
  view('hold', h1('Điều này là núi hay là đường?'), h('p', { className: 'piece', textContent: x.t }), row(btn('Chỉ một phần trong tay mình', () => part(i)), btn('Bỏ qua', () => { s.hold.splice(i, 1); nextHold(); }, 'lnk')));
  drawHold(k => { x.z = k; nextHold(); });
}
function part(i) {
  const f = field('part', '', 'Phần nào trong tay mình?');
  view('hold', h('p', { className: 'piece', textContent: s.hold[i].t }), f, row(btn('Tách ra', () => { const v = f.value.trim(); s.hold[i].z = 'mt'; if (v) s.hold.splice(i + 1, 0, { t: v, z: 'road' }); nextHold(); }, 'btn main')));
  drawHold(null); f.focus();
}
function held() {
  finish('hold');
  const road = s.hold.some(x => x.z === 'road');
  view('hold', h1(!s.hold.length ? 'Chưa có gì để đặt.' : road ? 'Núi vẫn ở đó. Đường cũng vậy.' : 'Lần này toàn là núi. Cách mình đi vòng qua nó thì vẫn là của mình.'), row(btn('Thêm một điều', () => { const f = field('more', '', 'Còn điều gì nữa?'); view('hold', h1('Còn điều gì nữa?'), f, row(btn('Đặt nó', () => { const v = f.value.trim(); if (v) s.hold.push({ t: v, z: '' }); nextHold(); }, 'btn main'))); drawHold(null); f.focus(); })), back('hold'));
  drawHold(null);
}
// 4. Các ngả
function ways() {
  if (s.ways.length) return fork();
  const f = field('px', s.g.phanxa, 'Mình đã định…');
  view('ways', h1('Nếu không dừng lại, bạn đã định làm gì?'), f, sample(s.g.phanxa), row(btn('Đặt nó xuống', () => { const v = f.value.trim(); s.ways = [...(v ? [{ t: v, gia: s.g.giaPX || '' }] : []), { t: 'Không làm gì lúc này', gia: s.g.giaKhong || '' }]; if (s.g.nga) s.ways.push({ t: s.g.nga, gia: s.g.giaNga }); fork(); }, 'btn main'), btn('Quay lại', hub, 'lnk')));
}
function drawRoads() {
  const box = h('div', { className: 'roads' }, ...s.ways.map((w, i) => { const b = h('button', { type: 'button', className: 'road', onclick: () => { s.pick = i; price(i); } }, w.t, h('small', { textContent: w.gia ? 'Giá phải trả: ' + w.gia : 'Giá phải trả: chưa nghĩ tới' })); b.style.setProperty('--k', i % 3); b.setAttribute('aria-pressed', s.pick === i); return b; }));
  box.dataset.top = 42.3; zones.replaceChildren(box); stackZones();
}
function fork() {
  finish('ways');
  view('ways', h1('Ngả nào cũng có giá. Chạm vào một ngả để xem.'), row(s.ways.length < 4 && btn('Còn một ngả khác', other), btn('Nhìn tiếp', hub, 'lnk'), btn('Cất câu hỏi này', e => { hidden.add('ways'); e.target.replaceWith(soft('Đã cất.')); }, 'lnk')));
  drawRoads();
}
function other() {
  const f = field('nga', '', 'Một cách mà lúc đầu mình chưa nghĩ tới…');
  view('ways', h1('Còn cách nào nữa?'), f, row(btn('Thêm ngả này', () => { const v = f.value.trim(); if (v) s.ways.push({ t: v, gia: '' }); fork(); }, 'btn main'), btn('Thôi', fork, 'lnk'))); drawRoads(); f.focus();
}
function price(i) {
  const w = s.ways[i], f = field('gia', w.gia, 'Đi ngả này thì phải trả gì?');
  const save = () => { w.gia = f.value.trim(); };
  view('ways', h1('Đi ngả này thì phải trả gì?'), f, row(btn('Mình chọn ngả này', () => { save(); step(); }, 'btn main'), btn('Xem ngả khác', () => { save(); s.pick = -1; fork(); })));
  drawRoads();
}
// Chọn và đi
function step() {
  const w = s.ways[s.pick], f = field('buoc', s.buoc || s.g.buoc, 'Bước đầu tiên, đủ nhỏ để làm được');
  view('step', w && h('p', { className: 'me', textContent: w.t }), h1('Bước đầu tiên là gì?'), f, sample(s.g.buoc), row(btn('Tiếp', () => { s.buoc = f.value.trim(); s.buoc ? guess() : hub(); }, 'btn main'), btn('Quay lại', hub, 'lnk')));
}
function guess() {
  const f = field('doan', s.g.doan, 'Mình đoán là…');
  view('step', h('p', { className: 'me', textContent: s.buoc }), h1('Bạn đoán điều gì sẽ xảy ra?'), f, sample(s.g.doan), row(btn('Đi', () => { s.doan = f.value.trim(); out(); }, 'btn main')));
}
function out() {
  view('out', h1('Phần còn lại ở ngoài kia.'), h('p', { className: 'me', textContent: s.buoc }), s.doan && h('p', { className: 'me', textContent: 'Đoán: ' + s.doan }),
    row(btn('Giữ hai câu để nhìn lại', () => { kept = { ...s }; view('out', h1('Khi nào muốn, hãy quay lại.'), soft('Kiến Tạo sẽ không nhắc và không hỏi thăm.'), row(btn('Nhảy tới một ngày sau đó', look, 'btn main'), btn('Đóng lại', home, 'lnk')), soft('Nút nhảy ngày chỉ có trong nguyên mẫu.')); }, 'btn main'), btn('Buông hết', () => { s = fresh(); view('stop', h1('Đã buông. Không giữ lại gì.'), row(btn('Đóng lại', home, 'btn main'))); })));
}
function stop() {
  view('stop', h1('Vậy là đủ cho lúc này.'), soft('Không có gì dở dang ở đây.'), row(btn('Đóng lại', home, 'btn main'), btn('Nhìn thêm', hub, 'lnk')));
}
// Nhìn lại
function look() {
  if (!kept) return home(); s = { ...kept, w: 'clear' };
  const f = field('that', s.g.that, 'Chuyện thật ra đã…');
  view('look', h('p', { className: 'soft', textContent: 'Bạn đã chọn' }), h('p', { className: 'me', textContent: s.buoc }), s.doan && h('p', { className: 'soft', textContent: 'Bạn đã đoán' }), s.doan && h('p', { className: 'me', textContent: s.doan }), h1('Điều gì đã xảy ra?'), f, sample(s.g.that), row(btn('Đặt cạnh nhau', () => { s.that = f.value.trim(); see(); }, 'btn main'), btn('Mình chưa làm', () => view('look', h1('Vậy thì chưa có gì để so.'), soft('Lựa chọn ấy vẫn ở đó. Bạn có thể nhìn lại, đổi, hoặc bỏ.'), row(btn('Nhìn lại chuyện này', hub, 'btn main'), btn('Bỏ nó đi', () => { kept = null; home(); }), btn('Đóng lại', home, 'lnk'))), 'lnk')));
}
function see() {
  const f = field('thay', s.g.thay, 'Nếu có một câu muốn mang theo…');
  view('look', s.doan && h('p', { className: 'soft', textContent: 'Đã đoán' }), s.doan && h('p', { className: 'me', textContent: s.doan }), s.that && h('p', { className: 'soft', textContent: 'Đã xảy ra' }), s.that && h('p', { className: 'me', textContent: s.that }), h1('Giờ bạn thấy gì?'), f, sample(s.g.thay), row(btn('Để nó lắng xuống', () => { const v = f.value.trim(); kept = null; if (v) { layers.unshift(v); ground(); } else home(); }, 'btn main'), btn('Không giữ gì', () => { kept = null; home(); }, 'lnk')));
}
function ground() {
  view('ground', h1(layers.length ? 'Dưới chân bạn' : 'Nền đang trống, và như thế cũng được.'), row(btn('Về lại phía trước', home, 'btn main')));
  layersEl.replaceChildren(...layers.map((t, i) => { const d = h('div', { className: 'lay' }, h('span', { textContent: t }), h('button', { type: 'button', textContent: 'Bỏ', ariaLabel: 'Bỏ câu này, nó hết đúng rồi', onclick: () => { layers.splice(i, 1); ground(); } })); d.style.background = `var(--e${i % 4 + 1})`; return d; }));
}
const VIEWS = { sort, weather, hold, ways };
$('about').onclick = () => $('dlg').showModal();
$('rain').innerHTML = Array.from({ length: 26 }, (_, i) => { const x = (i * 37) % 100, y = (i * 53) % 88; return `<path d="M${x} ${y}l-1.500 9"/>`; }).join('');
addEventListener('resize', () => { if (zones.children.length) stackZones(); });
home();
}

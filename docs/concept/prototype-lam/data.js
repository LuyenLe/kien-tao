/* Dữ liệu giả của Lam. Không có người thật nào ở đây.
   Phần trước 25/3 cố định. Phần sau thay đổi theo lựa chọn của người thử. */
const P = { me: 'Mẹ', ph: 'Phong', hu: 'Chị Hương', em: 'Em trai', tu: 'Anh Tuấn' };
const GROUPS = ['Hoạt động', 'Thói quen', 'Cảm xúc', 'Sức khỏe', 'Tài chính', 'Quan hệ', 'Nhận thức'];
const DOMAINS = ['Tài chính', 'Công việc', 'Gia đình, quan hệ', 'Sức khỏe', 'Phát triển bản thân'];
const TIMES = [
  { d: 6, n: 'Tuần đầu', s: '7 tháng Một' },
  { d: 83, n: 'Sau ba tháng', s: '25 tháng Ba' },
  { d: 111, n: 'Bốn tuần sau', s: '22 tháng Tư' },
  { d: 139, n: 'Thêm bốn tuần', s: '20 tháng Năm' },
  { d: 223, n: 'Tháng Tám', s: '12 tháng Tám' },
  { d: 364, n: 'Cuối năm', s: '31 tháng Mười Hai' }
];
const MON = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MN = ['Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];
const WD = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const dm = d => { let m = 0; while (d >= MON[m]) d -= MON[m++]; return [d + 1, m]; };
const dateOf = d => { const [a, m] = dm(d); return `${WD[d % 7]}, ${a} tháng ${MN[m]}`; };
const short = d => { const [a, m] = dm(d); return `${a}/${m + 1}`; };

const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pickN = (r, arr, n) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* [câu, nhóm, lĩnh vực, thêm] */
const POOL = [
  ['Họp dự án nhà trẻ 2 tiếng.', [0], 1, { dur: 120 }], ['Vẽ lại mặt bằng tầng hai, 3 tiếng.', [0], 1, { dur: 180 }],
  ['Ra công trình cả buổi sáng.', [0], 1, { dur: 210 }], ['Trả lời thư khách, gần một tiếng.', [0], 1, { dur: 55 }],
  ['Ngồi sửa bản vẽ tới 9 giờ tối.', [0], 1, { dur: 150 }], ['Phỏng vấn một bạn thực tập.', [0, 5], 1, {}],
  ['Khách khen phương án cầu thang.', [5, 2], 1, { mood: 'hào hứng' }], ['Anh Tuấn đổi yêu cầu vào phút cuối.', [5], 1, { who: 'tu', mood: 'căng' }],
  ['Chị Hương mang bánh cho cả phòng.', [5], 1, { who: 'hu', mood: 'biết ơn' }], ['Cả phòng ăn trưa cùng nhau.', [5], 2, {}],
  ['Ăn trưa 55k.', [4], 0, { money: -55000 }], ['Ăn trưa cơm tấm 45k.', [4], 0, { money: -45000 }], ['Đi chợ 210k.', [4, 0], 0, { money: -210000 }],
  ['Đổ xăng 80k.', [4], 0, { money: -80000 }], ['Đặt đồ ăn tối 145k, lười nấu.', [4, 1], 0, { money: -145000 }], ['Cà phê sáng 35k.', [4], 0, { money: -35000 }],
  ['Mua sách 160k.', [4, 6], 4, { money: -160000 }], ['Mua áo 420k. Không định mua.', [4, 1], 0, { money: -420000, mood: 'tiếc' }],
  ['Tiền điện nước 640k.', [4], 0, { money: -640000 }], ['Mừng sinh nhật bạn 300k.', [4, 5], 2, { money: -300000 }],
  ['Chạy bộ 25 phút quanh hồ.', [3, 1], 3, { dur: 25 }], ['Đi bộ về nhà, 40 phút.', [3], 3, { dur: 40 }], ['Đau vai, ngồi nhiều quá.', [3], 3, {}],
  ['Bỏ bữa sáng.', [3, 1], 3, {}], ['Nấu canh chua, ăn ở nhà.', [3, 0], 3, {}], ['Tập giãn cơ 10 phút.', [3, 1], 3, { dur: 10 }],
  ['Lướt điện thoại hơn một tiếng trước khi ngủ.', [1, 0], 3, { dur: 70 }], ['Xem phim tới khuya.', [1, 0], 3, { dur: 120 }],
  ['Đọc sách 20 trang.', [1, 0], 4, { dur: 30 }], ['Học tiếng Anh 20 phút.', [1, 0], 4, { dur: 20 }], ['Tưới cây, dọn ban công.', [0], 3, { mood: 'nhẹ nhõm' }],
  ['Gọi điện cho mẹ 15 phút.', [5, 0], 2, { who: 'me', dur: 15 }], ['Em trai ghé chơi, ở lại ăn tối.', [5], 2, { who: 'em' }],
  ['Cả ngày không nói chuyện với ai ngoài công việc.', [5, 2], 2, { mood: 'cô đơn' }], ['Bạn cũ nhắn hỏi thăm.', [5], 2, { mood: 'biết ơn' }],
  ['Mưa to, kẹt xe gần một tiếng.', [0], 1, { dur: 55, mood: 'chán' }], ['Dọn nhà buổi sáng.', [0], 3, { dur: 90 }],
  ['Buổi chiều làm được nhiều việc, đầu óc sáng.', [0, 2], 1, { mood: 'hào hứng' }], ['Nghe nhạc, không làm gì cả.', [0, 2], 4, { mood: 'bình yên' }]
];
const WHAT = [['bản hồ sơ dự án nhà trẻ', 'hu'], ['phương án mặt bằng', 'tu'], ['báo giá đã sửa', 'tu'], ['slide họp thứ Sáu', 'hu'], ['nhận xét bản vẽ', 'ph'], ['kế hoạch quý', 'hu'], ['bản tổng kết tháng', 'hu'], ['thuyết minh ý tưởng', 'tu'], ['ảnh hiện trạng kèm ghi chú', 'tu'], ['danh sách vật liệu', 'ph'], ['đề xuất đổi vật liệu', 'hu'], ['bản phác mặt đứng', 'tu'], ['ý kiến về lịch thi công', 'ph'], ['bản mô tả công việc thực tập', 'hu']];
const OTHER = [['Đi đóng tiền điện', 0], ['Thay bóng đèn bếp', 3], ['Đặt lịch khám răng', 3], ['Sửa xe', 0], ['Chạy bộ buổi sáng', 3], ['Dọn tủ quần áo', 3], ['Mua thuốc ho cho mẹ', 2], ['Gọi thợ sửa máy giặt', 3], ['Học hết bài 4 tiếng Anh', 4], ['Đổi mật khẩu ngân hàng', 0], ['Trả sách thư viện', 4], ['Mua quà sinh nhật em trai', 2], ['Sắp lại bàn làm việc', 1], ['Lọc ảnh công trình', 1], ['Ghi lại chi tiêu tháng', 0], ['Rửa máy lạnh', 3], ['Hẹn bạn cũ đi cà phê', 2]];
const WANTS = [[33, 'Muốn tối Chủ nhật được nhẹ đầu.'], [58, 'Muốn có buổi tối mà không thấp thỏm chuyện công việc.'], [70, 'Muốn được tin là mình làm được việc.']];
const FIXED = [
  { d: 1, t: '21:30', x: 'Đầu năm, tự nhủ một câu: ai trễ hạn là không tôn trọng mình.', g: [6], dom: 4, key: 'start' },
  { d: 3, t: '17:40', x: 'Phong gửi file trễ hai ngày. Nó không coi mình ra gì. Tháng sau chắc cũng thế.', g: [5, 2], dom: 1, who: 'ph', mood: 'bực', late: 1, key: 'phong' },
  { d: 24, t: '21:05', x: 'Phong ở lại tới 9 giờ giúp mình dựng xong mô hình.', g: [5], dom: 1, who: 'ph', mood: 'biết ơn' },
  { d: 40, t: '12:20', x: 'Chị Hương kể tháng này Phong cũng trễ với chị ba lần.', g: [5], dom: 1, who: 'ph' },
  { d: 52, t: '18:00', x: 'Phong lại trễ. Lần này có nhắn trước.', g: [5], dom: 1, who: 'ph', late: 1 },
  { d: 150, t: '17:10', x: 'Phong trễ một ngày, xin lỗi rồi làm bù.', g: [5], dom: 1, who: 'ph', late: 1 },
  { d: 201, t: '18:20', x: 'Phong trễ. Mình chuyển phần gấp cho người khác từ hôm trước.', g: [5], dom: 1, who: 'ph', late: 1 },
  { d: 262, t: '17:30', x: 'Phong trễ hai ngày.', g: [5], dom: 1, who: 'ph', late: 1 },
  { d: 318, t: '16:45', x: 'Phong trễ, nhưng bản vẽ tốt.', g: [5], dom: 1, who: 'ph', late: 1 },
  { d: 12, t: '20:10', x: 'Em trai hỏi vay 5 triệu. Mình nói để xem, rồi lảng sang chuyện khác.', g: [5, 4], dom: 2, who: 'em', talk: 'avoid', key: 'em' },
  { d: 47, t: '19:30', x: 'Mẹ hỏi chuyện cưới xin. Mình cười trừ.', g: [5], dom: 2, who: 'me', talk: 'avoid' },
  { d: 66, t: '20:40', x: 'Nói thẳng với em trai là tháng này không cho vay được. Nó gật đầu.', g: [5, 4], dom: 2, who: 'em', talk: 'said' },
  { d: 102, t: '19:50', x: 'Mẹ hỏi có định đổi việc không. Mình bảo con đang bận, nói sau.', g: [5], dom: 2, who: 'me', talk: 'avoid' },
  { d: 145, t: '20:00', x: 'Mẹ nhắc chuyện bán mảnh đất ở quê. Mình ậm ừ.', g: [5, 4], dom: 2, who: 'me', talk: 'avoid' },
  { d: 168, t: '21:15', x: 'Kể cho mẹ nghe chuyện dự án bị cắt. Mẹ nghe hết.', g: [5], dom: 2, who: 'me', talk: 'said' },
  { d: 190, t: '19:20', x: 'Mẹ lại hỏi chuyện đất. Mình nói để hỏi em trai đã.', g: [5, 4], dom: 2, who: 'me', talk: 'avoid' },
  { d: 221, t: '20:30', x: 'Mẹ hỏi lần thứ ba chuyện bán mảnh đất ở quê. Mình chưa muốn bán, nhưng lại ậm ừ cho qua. Mẹ chắc nghĩ mình đồng ý rồi.', g: [5, 4], dom: 2, who: 'me', talk: 'avoid', mood: 'ngại', key: 'land' }
];
/* Sau tháng Tám. Lựa chọn nào cũng có chỗ được và chỗ mất; không lựa chọn nào bị phạt.
   [ngày, người, câu, 1 nói ra / 0 lảng đi / null không tính] */
const LATER = [[276, 'me', 'Mẹ hỏi chuyện cưới xin. Mình lại cười trừ.', 0], [325, 'em', 'Em trai lại quên lời hứa. Mình thôi không nói.', 0], [347, 'me', 'Mẹ hỏi có mệt không. Mình kể hết.', 1]];
const QUIET = [[226, 'me', 'Mẹ nhắc chuyện đất. Mình nói đang vội.', 0], [251, 'em', 'Em trai hỏi chuyện đất, mình bảo để sau.', 0], [297, 'me', 'Mẹ bảo chuyện đất để sang năm tính, năm nay mẹ mệt.', null], ...LATER];
const TALKS = {
  say: [[226, 'me', 'Nói với mẹ: con chưa muốn bán, mà cũng chưa nghĩ xong vì sao. Mẹ im lặng.', 1], [227, 'me', 'Mẹ giận, không gọi. Mình ngủ không ngon.', null], [231, 'me', 'Mẹ gọi lại. Kể là sợ sau này hai anh em khó chia. Mình không biết chuyện này.', null], [251, 'em', 'Hỏi em trai nghĩ gì về mảnh đất. Hai anh em cãi nhau một trận.', 1], [276, 'me', 'Mẹ hỏi chuyện cưới xin. Mình lại cười trừ.', 0], [297, 'me', 'Ba mẹ con ngồi lại. Chưa ai đồng ý với ai, để sang năm tính.', 1], [325, 'em', 'Nói với em trai là mình khó chịu khi nó hứa rồi quên. Nó không vui.', 1], [347, 'me', 'Mẹ hỏi có mệt không. Mình nói vẫn ổn, dù không ổn lắm.', 0]],
  ask: [[226, 'me', 'Hỏi mẹ vì sao muốn bán. Mẹ kể là sợ sau này hai anh em khó chia.', 1], [229, 'me', 'Mẹ tưởng mình hỏi là vì đồng ý bán. Mình chưa đính chính.', 0], [251, 'em', 'Kể với em trai điều mẹ lo. Hai anh em chưa nghĩ giống nhau.', 1], [297, 'me', 'Mẹ bảo để sang năm tính.', null], ...LATER],
  keep: [[226, 'me', 'Nói với mẹ: chuyện đất mẹ quyết, con ổn.', 1], [251, 'em', 'Em trai hỏi chuyện đất. Mình nói đã để mẹ quyết.', 1], [297, 'me', 'Mẹ bán xong mảnh đất. Mẹ nhẹ người. Mình cũng nhẹ, hơi tiếc một chút.', null], ...LATER],
  need: [[226, 'me', 'Nói với mẹ: con chưa nghĩ xong, cho con thêm thời gian. Mẹ bảo được.', 1], [251, 'em', 'Về quê xem lại mảnh đất với em trai. Vẫn chưa biết mình muốn gì.', null], [297, 'me', 'Mẹ hỏi nghĩ xong chưa. Mình nói chưa. Mẹ hơi sốt ruột.', 1], ...LATER]
};

const hourOf = (x, r) => { const [a, n] = /khuya|trước khi ngủ/i.test(x) ? [23, 1] : /9 giờ tối/.test(x) ? [21, 1] : /tối/i.test(x) ? [18, 3] : /trưa/i.test(x) ? [12, 1] : /sáng(?!\.$)/i.test(x) ? [7, 3] : /chiều|về nhà|kẹt xe/i.test(x) ? [16, 3] : [9, 11]; return String(a + Math.floor(r() * n)).padStart(2, '0') + ':' + Math.floor(r() * 6) + '0'; };
/* choice(p): lựa chọn đang có hiệu lực ở quãng p (0, 1, 2). Trả về mảng mẩu ghi. */
function buildLife(choice, meal, aug) {
  const E = []; let id = 0;
  const add = o => { E.push({ id: 's' + id++, g: [], ...o }); return E[E.length - 1]; };
  FIXED.forEach(f => add({ ...f }));
  WANTS.forEach(([d, x]) => add({ d, t: '22:00', x, g: [6], dom: 4, want: 1 }));
  const taken = new Set([...FIXED.map(f => f.d), ...WANTS.map(w => w[0])]);
  const mood = (d, m, t, x) => add({ d, t, x: x || m[0].toUpperCase() + m.slice(1) + '.', g: [2], dom: 3, mood: m });
  let wi = 0, oi = 0;
  const task = (r, d, send, moved, extra = {}) => {
    let x, o;
    if (send) { const [w, who] = WHAT[wi++ % WHAT.length]; const s = 'Phải gửi ' + P[who].replace(/^[AC]/, c => c.toLowerCase()) + ' ' + w + '.'; o = { who, dom: 1, x: s, w }; }
    else { const [w, dom] = OTHER[oi++ % OTHER.length]; o = { dom, x: w + '.', w: w[0].toLowerCase() + w.slice(1) }; }
    const tail = moved ? pickN(r, ['Để mai vậy.', 'Mở ra rồi lại đóng.', 'Chưa làm được.', 'Tối làm, rồi thôi.'], 1)[0] : (send ? pickN(r, ['Gửi xong buổi chiều.', 'Xong trước giờ ăn trưa.', 'Đã gửi.'], 1)[0] : 'Xong.');
    x = o.x + (extra.pre ? ' ' + extra.pre : '') + ' ' + tail;
    add({ d, t: send ? '16:' + (10 + Math.floor(r() * 49)) : '11:' + (10 + Math.floor(r() * 49)), x, g: [0, 1], dom: o.dom, who: o.who, plan: { send: !!send, st: moved ? 'moved' : 'done', ...extra } });
    if (moved) { const k = 2 + Math.floor(r() * 7); if (d + k <= 364) add({ d: d + k, t: '18:' + (10 + Math.floor(r() * 49)), x: 'Cuối cùng cũng xong ' + (send ? '' : 'việc ') + o.w + '.' + (extra.late ? ' Trễ hạn một ngày.' : ''), g: [0], dom: o.dom, who: o.who, follow: 1, latefin: extra.late }); }
  };

  /* Quãng nền: 12 tuần đầu */
  {
    const r = rng(11), days = pickN(r, range(0, 83).filter(d => !taken.has(d) && d % 7 < 5), 31), planDay = new Set(days);
    const spec = []; const put = (n, m, send, tired) => { for (let i = 0; i < n; i++) spec.push({ send, tired, moved: i < m }); };
    put(7, 5, 1, 1); put(7, 5, 1, 0); put(8, 2, 0, 1); put(9, 2, 0, 0);
    const tiredDays = new Set(); let anx = 0, lates = 0;
    pickN(r, spec, 31).forEach((s, i) => {
      const d = days[i]; const late = s.send && s.moved && lates < 2 ? (lates++, 1) : 0;
      task(r, d, s.send, s.moved, late ? { late } : {});
      if (s.tired) { tiredDays.add(d); mood(d, 'mệt', '19:30'); }
      if (s.moved && s.send && anx < 8) { anx++; mood(d, 'thấp thỏm', '22:40'); }
      if (s.moved && !s.send && !spec.anx) { spec.anx = 1; mood(d, 'thấp thỏm', '22:15'); }
    });
    const free = range(0, 83).filter(d => !planDay.has(d)); pickN(r, free, 12).forEach(d => mood(d, 'mệt', '18:45'));
    const all = range(0, 83), meals = pickN(r, all.filter(d => d !== 47), 10), notMeal = all.filter(d => !meals.includes(d));
    meals.forEach((d, i) => { add({ d, t: '18:50', x: pickN(r, ['Ăn cơm với mẹ.', 'Qua nhà mẹ ăn tối.', 'Mẹ nấu cá kho, ăn hai bát.'], 1)[0], g: [5, 3], dom: 2, who: 'me', meal: 1 }); if (i < 8) mood(d, 'vui', '20:20'); });
    pickN(r, notMeal, 9).forEach(d => mood(d, 'vui', '20:00'));
    const cof = pickN(r, all.filter(d => d > 6), 4), notCof = all.filter(d => !cof.includes(d));
    cof.forEach((d, i) => { add({ d, t: '16:05', x: 'Uống cà phê lúc 4 giờ chiều.', g: [1, 3], dom: 3, coffee: 1 }); if (i < 3) mood(d, 'cáu', '19:00'); });
    pickN(r, notCof, 10).forEach(d => mood(d, 'cáu', '18:30'));
  }
  /* Các quãng sau, tùy lựa chọn */
  const Q = [[84, 111], [112, 139], [140, 364]];
  Q.forEach(([a, b], p) => {
    const r = rng(100 + p), c = choice(p), cont = p > 0 && choice(p - 1) === c, n = p === 2 ? 30 : 6;
    const days = pickN(r, range(a, b).filter(d => !taken.has(d) && d % 7 < 5), n).sort((x, y) => x - y);
    const mk = (n, m) => pickN(r, range(0, n - 1).map(i => i < m), n);
    let T;
    if (c === 'draft') {
      const [u, um, v, vm] = p === 2 ? [22, 3, 8, 4] : cont ? [5, 1, 1, 1] : [4, 1, 2, 2];
      T = pickN(r, [...mk(u, um).map(m => ({ m, u: 1 })), ...mk(v, vm).map(m => ({ m, u: 0 }))], n);
    } else if (c === 'need' && p < 2) T = pickN(r, [[1, 0], [1, 0], [0, 0], [1, 1], [1, 1], [0, 1]].map(([m, clear]) => ({ m, clear })), n);
    else T = mk(n, p === 2 ? 18 : 4).map(m => ({ m }));
    T.forEach((t, i) => {
      const ex = {}; if (c === 'draft') { ex.used = t.u; if (t.u) ex.pre = 'Gửi luôn bản nháp còn xấu.'; }
      if ('clear' in t) { ex.clear = t.clear; ex.pre = t.clear ? 'Biết phải bắt đầu từ đâu.' : 'Chưa rõ bắt đầu từ đâu.'; }
      if (c === 'draft' && t.u && t.m) ex.pre = 'Viết nháp rồi mà không dám gửi.';
      task(r, days[i], 1, t.m, ex); if (t.m && r() < .75) mood(days[i], 'thấp thỏm', '22:30');
    });
    const oth = pickN(r, range(a, b).filter(d => !days.includes(d)), Math.round((b - a + 1) / 5)); oth.forEach(d => task(r, d, 0, r() < .24));
    if (c === 'draft') add({ d: Math.min(days[2] + 1, b), t: '09:20', x: p === 2 ? 'Chị Hương bảo dạo này dễ góp ý cho mình hơn.' : 'Chị Hương nhắn: lần sau gửi bản kỹ hơn chút nhé.', g: [5], dom: 1, who: 'hu', mood: p === 2 ? 'nhẹ nhõm' : 'ngại', side: 1 });
    if (c === 'draft' && p === 2) add({ d: 236, t: '15:20', x: 'Anh Tuấn tưởng bản nháp là bản cuối, đem trình luôn. Mất một buổi giải thích.', g: [5, 0], dom: 1, who: 'tu', mood: 'căng', side: 1 });
    if (c === 'keep' && p === 2) add({ d: 236, t: '15:20', x: 'Việc dời rồi cũng xong. Không ai phàn nàn gì.', g: [0], dom: 1 });
    if (c === 'phone') pickN(r, range(a, b), p === 2 ? 90 : 17).forEach(d => add({ d, t: '20:00', x: 'Để điện thoại ngoài phòng làm việc.', g: [1], dom: 3, phone: 1 }));
    if (c === 'sunday' && p < 2) { const S = range(a, b).filter(d => d % 7 === 6); [['Dành sáng nay làm hồ sơ. Được hai tiếng.', 1], ['Đưa mẹ đi khám mắt cả buổi sáng.', 0], ['Ngủ tới 9 giờ. Người cần ngủ.', 0], ['Đi đám cưới bạn ở xa.', 0]].forEach(([x, u], i) => add({ d: S[i], t: '10:30', x, g: [0], dom: u ? 1 : 2, sunday: 1, used: u })); }
    if (c === 'shy') add({ d: a + 9, t: '22:10', x: 'Lại nghĩ tới chuyện hay dời việc. Biết mà chưa muốn động vào.', g: [6], dom: 4 });
    const set = meal === 'set', M = set ? range(a, b).filter(d => d % 7 === 3) : pickN(r, range(a, b).filter(d => !taken.has(d)), Math.round((b - a + 1) / 9));
    (set ? M.filter((_, i) => i % 4 !== 2) : M).forEach((d, i) => { const forced = set && i % 3 === 1; add({ d, t: '18:50', x: forced ? 'Ăn cơm với mẹ. Hôm nay đi cho đủ hẹn, hơi gượng.' : 'Ăn cơm với mẹ.', g: [5, 3], dom: 2, who: 'me', meal: 1 }); if (!forced) mood(d, 'vui', '20:20'); });
    range(a, b).filter(d => !M.includes(d)).forEach(d => { if (r() < .12) mood(d, 'vui', '20:00'); });
    const cof = pickN(r, range(a, b), p === 2 ? 22 : 3); cof.forEach((d, i) => { add({ d, t: '16:05', x: 'Uống cà phê lúc 4 giờ chiều.', g: [1, 3], dom: 3, coffee: 1 }); if (p === 2 ? i < 3 : i < 1 && p) mood(d, 'cáu', '19:00'); });
    range(a, b).filter(d => !cof.includes(d)).forEach(d => { if (r() < .13) mood(d, 'cáu', '18:30'); if (r() < .22) mood(d, 'mệt', '19:10'); });
  });
  (TALKS[aug] || QUIET).forEach(([d, who, x, said]) => add({ d, t: '20:15', x, g: [5], dom: 2, who, talk: said == null ? undefined : said ? 'said' : 'avoid', after: 1 }));
  /* Đời thường */
  const r = rng(77);
  for (let d = 0; d <= 364; d++) {
    const p = d < 84 ? -1 : d < 112 ? 0 : d < 140 ? 1 : 2, quiet = r() < .13;
    if (r() < .7) { const h = Math.max(3.8, 6.1 + (r() - .5) * 2.6 + (p >= 0 && choice(p) === 'phone' ? .7 : 0)), H = Math.floor(h), m = Math.floor((h - H) * 6) * 10; add({ d, t: '07:00', x: `Ngủ ${H} tiếng${m ? ' ' + m : ''}.`, g: [3], dom: 3, sleep: H + m / 60 }); }
    if (!quiet) pickN(r, d % 7 > 4 ? POOL.filter(q => q[2] !== 1 && !/cả phòng/i.test(q[0])) : POOL, r() < .45 ? 2 : 1).forEach(([x, g, dom, ex]) => add({ d, t: hourOf(x, r), x, g, dom, ...ex }));
    const [a, mo] = dm(d);
    if (a === 5) { const v = mo > 5 ? 20 : 18; add({ d, t: '10:00', x: `Nhận lương ${v} triệu.`, g: [4], dom: 0, money: v * 1e6 }); }
    if (a === 6) { add({ d, t: '09:00', x: 'Tiền nhà 5 triệu.', g: [4], dom: 0, money: -5e6 }); add({ d, t: '09:05', x: 'Gửi mẹ 2 triệu.', g: [4, 5], dom: 2, who: 'me', money: -2e6 }); }
  }
  return E;
}

/* Đọc một câu tiếng Việt bằng quy tắc đơn giản, chạy ngay trên trang. Không phải AI. */
const MOODS = ['thấp thỏm', 'nhẹ nhõm', 'hào hứng', 'biết ơn', 'bình yên', 'cô đơn', 'mệt', 'vui', 'bực', 'cáu', 'buồn', 'lo', 'ngại', 'căng', 'chán', 'giận', 'tiếc', 'sợ'];
const has = (s, w) => new RegExp('(?<!\\p{L})(?:' + w + ')(?!\\p{L})', 'iu').test(s);
function readLine(s) {
  const c = []; let m, rest = s;
  const num = v => parseFloat(v.replace(',', '.'));
  if (m = s.match(/ngủ\D{0,14}(\d+(?:[.,]\d+)?)\s*(?:tiếng|giờ|h)(\s*rưỡi|\s*(\d{1,2})(?!\d))?/iu)) { const h = num(m[1]) + (/rưỡi/.test(m[2] || '') ? .5 : m[3] ? +m[3] / 60 : 0); if (h <= 16) { c.push({ k: 'sleep', v: h, l: 'Giấc ngủ', s: hm(h) }); rest = s.replace(m[0], ''); } }
  let v = 0;
  if (m = rest.match(/(\d+)\s*(?:tr|triệu)\s*(\d)(?!\d)/iu)) v = +m[1] * 1e6 + +m[2] * 1e5;
  else if (m = rest.match(/(\d+(?:[.,]\d+)?)\s*(k|nghìn|ngàn|tr|triệu)(?!\p{L})/iu)) v = num(m[1]) * (/^t/i.test(m[2]) ? 1e6 : 1e3);
  else if (m = rest.match(/(\d{1,3}(?:[.,]\d{3})+|\d{4,})\s*(?:đ|đồng)(?!\p{L})/iu)) v = +m[1].replace(/[.,]/g, '');
  if (v) { const inc = has(s, 'lương|thưởng|nhận được|được trả|bán được'); c.push({ k: 'money', v: inc ? v : -v, l: inc ? 'Thu' : 'Chi', s: vnd(v) }); rest = rest.replace(m[0], ''); }
  if (m = rest.match(/(\d+(?:[.,]\d+)?)\s*(tiếng|phút)(\s*rưỡi)?/iu)) { const n = num(m[1]) * (/t/i.test(m[2][0]) ? 60 : 1) + (m[3] ? 30 : 0); c.push({ k: 'dur', v: n, l: 'Thời gian', s: m[0].trim() }); rest = rest.replace(m[0], ''); }
  if (m = rest.match(/(?<!\d)(\d{1,2})\s*(?:(?:h|:|giờ)\s*(\d{2})?|(?=\s*rưỡi))(?!\p{L})(\s*rưỡi)?/iu)) { let h = +m[1]; const mi = m[3] ? 30 : +(m[2] || 0); if (h < 12 && has(rest, 'tối|chiều|đêm') && h > 0) h += 12; if (h < 24 && mi < 60) c.push({ k: 'at', v: String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0'), l: 'Lúc', s: String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') }); }
  MOODS.filter(w => has(s, w)).slice(0, 2).forEach(w => c.push({ k: 'mood', v: w, l: 'Cảm thấy', s: w }));
  const who = [['me', 'mẹ'], ['ph', 'Phong'], ['hu', 'Hương'], ['em', 'em trai'], ['tu', 'Tuấn']].find(([, w]) => has(s, w));
  if (who) c.push({ k: 'who', v: who[0], l: 'Có mặt', s: P[who[0]] });
  else if (m = s.match(/(?<!\p{L})(anh|chị|em|cô|chú|bác|bạn)\s+(\p{Lu}\p{L}+)/u)) c.push({ k: 'name', v: m[0], l: 'Có mặt', s: m[0] });
  if (has(s, 'mai|sẽ|phải|định|hứa|cần|tuần sau|hôm sau')) c.push({ k: 'plan', v: has(s, 'gửi|nộp|trình'), l: 'Dự định', s: has(s, 'gửi|nộp|trình') ? 'phải gửi cho ai đó' : 'việc sẽ làm' });
  if (has(s, 'muốn|mong|ước')) c.push({ k: 'want', v: 1, l: 'Điều muốn', s: 'giữ trong Của mình' });
  return c;
}
const hm = h => { const t = Math.round(h * 60), a = Math.floor(t / 60), b = t % 60; return a + ' tiếng' + (b ? ' ' + b + ' phút' : ''); };
const vnd = v => Math.abs(Math.round(v)).toLocaleString('vi-VN') + ' đ';
function toEntry(s, chips, d, id) {
  const e = { id, d, t: '21:00', x: s, g: [], dom: 4, mine: 1 };
  const on = (g, dom) => { if (!e.g.includes(g)) e.g.push(g); if (dom != null) e.dom = dom; };
  chips.forEach(c => {
    if (c.k === 'sleep') { e.sleep = c.v; on(3, 3); } if (c.k === 'money') { e.money = c.v; on(4, 0); } if (c.k === 'dur') { e.dur = c.v; on(0); }
    if (c.k === 'at') e.t = c.v; if (c.k === 'mood') { e.mood = e.mood || c.v; on(2); } if (c.k === 'who') { e.who = c.v; on(5, ['me', 'em'].includes(c.v) ? 2 : 1); }
    if (c.k === 'name') on(5, 2); if (c.k === 'plan') { e.plan = { send: !!c.v, st: 'open' }; on(0); if (c.v) e.dom = 1; } if (c.k === 'want') { e.want = 1; on(6, 4); }
  });
  if (has(s, 'chạy|tập|đau|ốm|ăn|khám')) on(3); if (has(s, 'lúc nào cũng|mỗi tối|mỗi sáng|thói quen|lướt')) on(1); if (has(s, 'nhận ra|hóa ra|bài học|lần sau')) on(6);
  if (!e.g.length) on(0); return e;
}
if (typeof module !== 'undefined') module.exports = { buildLife, readLine, toEntry, dateOf, TIMES };

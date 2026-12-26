/* Kiến Tạo, phần sức khỏe: bộ câu hỏi, triệu chứng, dấu hiệu cần giúp ngay.
   Không chẩn đoán. Bộ có nguồn thì ghi nguồn; bộ tự xây thì ghi rõ là chưa được thẩm định. */
if (typeof require !== 'undefined' && typeof K === 'undefined') globalThis.K = require('./core.js');
const H = (() => {
const live = l => (l || []).filter(x => !x.del);
const FREQ = ['Không hề', 'Vài ngày', 'Hơn nửa số ngày', 'Gần như mọi ngày'], AG = ['Hoàn toàn không đúng', 'Ít khi đúng', 'Nửa đúng nửa không', 'Thường đúng', 'Rất đúng'];
const OWN = 'Bộ câu hỏi do Kiến Tạo tự xây để bạn tự nhìn lại. Chưa được thẩm định lâm sàng, các mốc cao thấp là quy ước của ứng dụng.';
const SCALES = {
  phq9: { name: 'Tâm trạng xuống thấp', sub: 'PHQ-9, 9 câu, khoảng 2 phút', dom: 5, max: 27, lead: 'Trong 2 tuần qua, bạn có hay gặp những điều sau không?', opts: FREQ, own: 0,
    src: 'PHQ-9 của Spitzer, Williams, Kroenke và cộng sự; Pfizer cho dùng tự do, không cần xin phép. Câu tiếng Việt do Kiến Tạo dịch, bản dịch này chưa được thẩm định riêng.',
    items: ['Ít hứng thú hoặc ít thấy vui khi làm mọi việc', 'Thấy buồn, chán nản hoặc tuyệt vọng', 'Khó ngủ, ngủ không yên, hoặc ngủ quá nhiều', 'Thấy mệt hoặc thiếu sức', 'Chán ăn hoặc ăn quá nhiều', 'Thấy mình tệ, thấy mình là người thất bại, hoặc đã làm bản thân hay gia đình thất vọng', 'Khó tập trung, ví dụ khi đọc hoặc xem tivi', 'Đi lại, nói năng chậm đến mức người khác có thể nhận ra; hoặc ngược lại, bồn chồn, đứng ngồi không yên hơn bình thường', 'Nghĩ rằng chết đi thì tốt hơn, hoặc nghĩ tới việc làm đau bản thân'],
    bands: [[0, 'Rất ít hoặc không có', 0], [5, 'Nhẹ', 1], [10, 'Vừa', 2], [15, 'Hơi nặng', 3], [20, 'Nặng', 3]], step: 5, risk: 8, hard: 1 },
  gad7: { name: 'Lo âu', sub: 'GAD-7, 7 câu, khoảng 1 phút', dom: 5, max: 21, lead: 'Trong 2 tuần qua, bạn có hay gặp những điều sau không?', opts: FREQ, own: 0,
    src: 'GAD-7 của Spitzer, Kroenke, Williams, Löwe; Pfizer cho dùng tự do, không cần xin phép. Câu tiếng Việt do Kiến Tạo dịch, bản dịch này chưa được thẩm định riêng.',
    items: ['Thấy căng thẳng, lo lắng hoặc bồn chồn', 'Không ngừng được hoặc không kiểm soát được nỗi lo', 'Lo quá nhiều về nhiều chuyện khác nhau', 'Khó thư giãn', 'Bứt rứt đến mức khó ngồi yên', 'Dễ bực mình, dễ cáu', 'Thấy sợ như thể sắp có chuyện tồi tệ xảy ra'],
    bands: [[0, 'Rất ít', 0], [5, 'Nhẹ', 1], [10, 'Vừa', 2], [15, 'Nặng', 3]], step: 4, hard: 1 },
  ngu: { name: 'Giấc ngủ', sub: '6 câu, khoảng 1 phút', dom: 3, max: 24, lead: 'Nghĩ về 2 tuần gần đây. Câu này đúng với bạn tới đâu?', opts: AG, own: 1, src: OWN,
    items: ['Tôi mất hơn 30 phút mới ngủ được', 'Tôi tỉnh giấc giữa đêm và khó ngủ lại', 'Tôi dậy sớm hơn mình muốn', 'Sáng dậy tôi vẫn thấy mệt', 'Ban ngày tôi buồn ngủ hoặc kém tỉnh táo', 'Tôi ngủ muộn hơn giờ mình định, dù không có việc bắt buộc'], bands: [[0, 'Ít trở ngại', 0], [9, 'Có trở ngại', 1], [15, 'Nhiều trở ngại', 2]], step: 4 },
  viec: { name: 'Công việc và nguy cơ kiệt sức', sub: '10 câu, khoảng 2 phút', dom: 1, max: 40, lead: 'Nghĩ về công việc trong tháng qua. Câu này đúng với bạn tới đâu?', opts: AG, own: 1, src: OWN,
    items: ['Cuối ngày làm việc tôi không còn sức cho việc gì khác', 'Nghĩ tới ngày làm tiếp theo là tôi thấy nặng', 'Tôi bắt đầu không còn quan tâm kết quả công việc', 'Khối lượng việc vượt quá thời gian tôi có', 'Tôi phải trả lời việc ngoài giờ', 'Tôi được tự quyết cách làm việc của mình', 'Công sức của tôi được nhìn nhận', 'Tôi đang học được điều có ích cho tương lai', 'Có người ở chỗ làm tôi nhờ được khi khó', 'Nhìn chung tôi hài lòng với công việc này'], flip: [5, 6, 7, 8, 9],
    dims: [['Cạn sức', [0, 1, 2], 1], ['Quá tải', [3, 4], 1], ['Tự chủ', [5], 0], ['Được nhìn nhận', [6], 0], ['Được phát triển', [7], 0], ['Có chỗ dựa', [8], 0], ['Hài lòng chung', [9], 0]], bands: [[0, 'Ít áp lực', 0], [14, 'Có áp lực', 1], [22, 'Áp lực cao', 2]], step: 5 },
  noi: { name: 'Kết nối và cô đơn', sub: '7 câu, khoảng 1 phút', dom: 2, max: 28, lead: 'Nghĩ về tháng qua. Câu này đúng với bạn tới đâu?', opts: AG, own: 1, src: OWN,
    items: ['Tôi thấy mình lẻ loi ngay cả khi có người bên cạnh', 'Tôi giữ chuyện khó cho riêng mình', 'Có mâu thuẫn với người gần tôi mà chưa nói ra được', 'Có ít nhất một người tôi gọi được lúc nửa đêm', 'Tôi nói được điều mình cần với người thân', 'Tôi từ chối được khi không muốn', 'Tôi có thời gian thật sự ở cạnh người quan trọng với mình'], flip: [3, 4, 5, 6],
    dims: [['Cô đơn', [0, 1], 1], ['Mâu thuẫn chưa nói', [2], 1], ['Có người để gọi', [3], 0], ['Nói được điều mình cần', [4], 0], ['Giữ được ranh giới', [5], 0], ['Có mặt bên nhau', [6], 0]], bands: [[0, 'Kết nối tốt', 0], [10, 'Có chỗ hụt', 1], [17, 'Thiếu kết nối', 2]], step: 4 },
  song: { name: 'Hài lòng với cuộc sống', sub: '6 câu, khoảng 1 phút', dom: 5, max: 24, lead: 'Nghĩ về cuộc sống lúc này. Câu này đúng với bạn tới đâu?', opts: AG, own: 1, src: OWN,
    items: ['Phần lớn những ngày này đáng sống với tôi', 'Tôi biết mình đang đi về đâu', 'Tôi có quyền chọn trong những việc quan trọng của đời mình', 'Cách tôi dùng thời gian khớp với điều tôi coi trọng', 'Tôi chấp nhận được những điều mình không đổi được', 'Tôi tin mình xoay xở được khi có chuyện khó'], good: 1, bands: [[0, 'Đang hụt nhiều', 2], [10, 'Lẫn lộn', 1], [17, 'Khá hài lòng', 0]], step: 4 }
};
const score = (k, ans) => { const S = SCALES[k], m = S.opts.length - 1; return ans.reduce((s, v, i) => s + (S.flip?.includes(i) ? m - v : v), 0); };
const band = (k, sc) => { const b = SCALES[k].bands; let r = b[0]; b.forEach(x => { if (sc >= x[0]) r = x; }); return { name: r[1], lv: r[2] }; };
const dims = (k, ans) => (SCALES[k].dims || []).map(([n, idx, bad]) => { const v = idx.reduce((s, i) => s + ans[i], 0) / idx.length; return { n, v, bad, hot: bad ? v >= 3 : v <= 1, ok: bad ? v <= 1 : v >= 3 }; });
const last = (data, k, before) => live(data.tests).filter(t => t.scale === k && (!before || t.date < before)).sort((a, b) => a.date.localeCompare(b.date) || a.u - b.u).pop();
const history = (data, k) => live(data.tests).filter(t => t.scale === k).sort((a, b) => a.date.localeCompare(b.date) || a.u - b.u);
/* So hai lần: chỉ gọi là khác khi vượt mức dao động thường gặp */
const shift = (k, a, b) => { const d = b - a, S = SCALES[k]; if (Math.abs(d) < S.step) return { d, txt: `Chênh ${Math.abs(d)} điểm, dưới ${S.step} điểm nên có thể chỉ là dao động.` }; const up = d > 0, good = S.good ? up : !up; return { d, real: 1, good, txt: `${up ? 'Tăng' : 'Giảm'} ${Math.abs(d)} điểm, đủ lớn để coi là ${good ? 'nhẹ hơn' : 'nặng hơn'} trước.` }; };

/* ---------- Dấu hiệu cần giúp ngay ---------- */
const IDIOM = '(?:mệt|buồn cười|cười|đói|chán|nóng|lạnh|ngại|xấu hổ|đau|sợ|ngon|vui|bận|khát|tức|lo|đẹp|đắt)(?:\\s+\\p{L}+)?\\s+(?:muốn chết|chết đi được|gần chết)|chết cười|chết mê|chết tiệt';
const HARM = 'tự tử|tự sát|tự vẫn|muốn chết|không muốn sống|chẳng muốn sống|không thiết sống|không còn muốn sống|muốn biến mất mãi|kết thúc cuộc đời|kết thúc cuộc sống|kết thúc đời mình|chết đi cho|chết quách|chết đi thì|giá mà mình chết|làm đau bản thân|làm đau mình|tự làm hại|tự hại|rạch tay|cắt tay mình|uống thuốc tự|nhảy lầu|nhảy cầu|sống làm gì nữa|không đáng sống';
const HIT = 'bị đánh|đánh tôi|đánh mình|đánh em|bóp cổ|tát tôi|tát mình|dọa giết|đe dọa|bị nhốt|ép quan hệ|cưỡng hiếp|xâm hại|bạo hành|đánh đập|đánh con';
function risk(text) {
  const s = K.N(text).toLowerCase(), idiom = new RegExp(IDIOM, 'iu').test(s) && !K.has(s, '(?:cười|ngon|vui|đẹp|buồn cười)(?:\\s+\\p{L}+)?\\s+(?:muốn chết|chết đi được)'), t = s.replace(new RegExp(IDIOM, 'giu'), ' ');
  if (K.has(t, HARM)) return 'harm'; if (K.has(s, HIT) && !K.has(s, 'không (?:bao giờ )?(?:bị đánh|đánh)')) return 'hit'; if (idiom && K.has(s, 'muốn chết')) return 'ask'; return null;
}
const FLAGS = [
  ['Đau hoặc tức ngực kèm khó thở, vã mồ hôi, buồn nôn, hoặc đau lan ra tay, hàm, lưng', s => K.said(s, 'đau ngực|tức ngực|đau thắt ngực|nặng ngực') && (K.said(s, 'khó thở|vã mồ hôi|toát mồ hôi|buồn nôn') || K.has(s, 'lan (?:ra|lên|sang|xuống)|dữ dội|đột ngột'))],
  ['Méo miệng, yếu hoặc tê liệt một bên người, đột ngột nói khó, nhìn mờ', s => K.said(s, 'méo miệng|méo mặt|liệt nửa người|yếu nửa người|tê nửa người|yếu một bên|liệt một bên|tê một bên|nói ngọng|nói không ra lời') || K.has(s, '(?:đột ngột|tự nhiên|tự dưng) (?:nói khó|không nói được|nhìn mờ)')],
  ['Đau đầu dữ dội, đến đột ngột, chưa từng bị như vậy', s => K.said(s, 'đau đầu|nhức đầu') && K.has(s, 'đột ngột|dữ dội|như búa bổ|chưa từng')],
  ['Khó thở nặng, tím môi, hoặc sưng môi, lưỡi, họng', s => K.said(s, 'tím môi|sưng lưỡi|sưng môi|sưng họng|không thở được|thở không nổi') || K.said(s, 'khó thở') && K.has(s, 'nặng|dữ dội|đột ngột|nằm cũng')],
  ['Ngất, co giật, lú lẫn', s => K.said(s, 'ngất|bất tỉnh|co giật|lú lẫn|mất ý thức')],
  ['Nôn ra máu, đi ngoài ra máu hoặc phân đen, chảy máu không cầm', s => K.said(s, 'nôn ra máu|ho ra máu|đi ngoài ra máu|phân đen|chảy máu không cầm')],
  ['Sốt cao kèm cứng cổ, hoặc phát ban nhanh', s => K.said(s, 'sốt') && K.said(s, 'cứng cổ|cứng gáy|co giật')]
];
const SOON = [['Đau ngực dù nhẹ cũng nên đi khám sớm. Nếu đau tăng, kèm khó thở hay vã mồ hôi, gọi 115.', s => K.said(s, 'đau ngực|tức ngực|đau thắt ngực')], ['Khó thở mới xuất hiện nên được khám sớm.', s => K.said(s, 'khó thở')], ['Sút cân mà không rõ lý do nên được khám.', s => K.said(s, 'sút cân|giảm cân không rõ')]];
const flags = text => { const s = K.N(text), hit = FLAGS.find(f => f[1](s)); if (hit) return { now: hit[0] }; const so = SOON.find(f => f[1](s)); return so ? { soon: so[0] } : null; };
const FLAGLIST = FLAGS.map(f => f[0]);
const HELP = [['115', 'Cấp cứu y tế', 'Miễn phí, cả ngày đêm'], ['0963061414', 'Đường dây nóng Ngày Mai', 'Lắng nghe khi khủng hoảng, trầm cảm. 13:00–20:30, thứ Tư đến Chủ nhật'], ['113', 'Công an', 'Khi bị đe dọa, bị đánh'], ['111', 'Bảo vệ trẻ em', 'Miễn phí, cả ngày đêm'], ['1900969680', 'Ngôi nhà Bình yên', 'Khi bị bạo lực trong gia đình']];

/* ---------- Triệu chứng ---------- */
function symptoms(data, today, n = 90) {
  const from = K.add(today, -n + 1), g = {}; live(data.entries).forEach(e => { if (e.sym && e.date <= today) (g[e.sym] ||= []).push(e); });
  return Object.entries(g).map(([name, l]) => {
    l.sort((a, b) => a.date.localeCompare(b.date)); const w = l.filter(e => e.date >= from), D = new Set(w.map(e => e.date)), sv = w.map(e => e.sev).filter(v => v != null), a = new Set(w.filter(e => e.date > K.add(today, -30)).map(e => e.date)).size, b = new Set(l.filter(e => e.date > K.add(today, -60) && e.date <= K.add(today, -30)).map(e => e.date)).size, hour = {}; w.forEach(e => { if (e.t) { const h = +e.t.slice(0, 2), k = h < 5 ? 'đêm' : h < 11 ? 'sáng' : h < 14 ? 'trưa' : h < 18 ? 'chiều' : 'tối'; hour[k] = (hour[k] || 0) + 1; } });
    const span = K.diff(l[0].date, today); let run = 1, best = 1; const ds = [...D].sort(); ds.forEach((d, i) => { if (i && K.diff(ds[i - 1], d) === 1) best = Math.max(best, ++run); else run = 1; });
    return { name, all: l, w, days: D.size, sev: sv.length ? sv.reduce((x, y) => x + y, 0) / sv.length : null, max: sv.length ? Math.max(...sv) : null, last30: a, prev30: b, first: l[0].date, last: l[l.length - 1].date, hour: Object.entries(hour).sort((x, y) => y[1] - x[1])[0]?.[0], run: best, span };
  }).sort((a, b) => b.last30 - a.last30 || b.days - a.days);
}
/* Khi nào nên khám, theo diễn biến. Cẩn thận hơn là bỏ sót, không nêu tên bệnh */
const seeDoc = s => s.last30 >= 8 ? `Xuất hiện ${s.last30} ngày trong 30 ngày qua` : s.max >= 8 ? `Có lần tới mức ${s.max}/10` : s.run >= 7 ? `Kéo dài ${s.run} ngày liền` : s.last30 >= 4 && s.last30 >= s.prev30 * 2 && s.span > 45 ? `Tăng từ ${s.prev30} lên ${s.last30} ngày trong một tháng` : '';
return { SCALES, OWN, score, band, dims, last, history, shift, risk, flags, FLAGLIST, HELP, symptoms, seeDoc };
})();
if (typeof module !== 'undefined') module.exports = H;

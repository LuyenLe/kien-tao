/* Kiến Tạo, nhịp mỗi ngày: việc tốt nhỏ, thói quen xấu, và luật "lặp ba lần thì chặn ngay".
   Phần này chỉ tính, không vẽ. [PROPOSED] Nội dung theo hướng dẫn đã công bố, chưa có chuyên gia tại Việt Nam thẩm định.
   Nguyên tắc: bỏ một ngày không mất gì; không chuỗi ngày, không điểm; nhắc thì nói về hành động, không nói về con người. */
if (typeof require !== 'undefined' && typeof K === 'undefined') { globalThis.K = require('./core.js'); globalThis.FIN = require('./finance.js'); globalThis.H = require('./health.js'); globalThis.INS = require('./insight.js'); }
const HB = (() => {
const live = l => (l || []).filter(x => !x.del), avg = l => l.length ? l.reduce((a, b) => a + b, 0) / l.length : null, tr1 = INS.tr1, S = FIN.short;
const AREA = { suc: 'Sức khỏe', tien: 'Tài chính', tam: 'Tâm lý', phat: 'Phát triển' };

/* ---------- Việc tốt mỗi ngày ----------
   steps: liều, tăng dần khi đã quen. tiny: bản nhỏ cho ngày mệt, vẫn tính. run: có đếm giờ. why: nó kéo theo điều gì. */
const LIB = {
  di: { f: 'suc', n: 'Đi bộ', u: 'phút', steps: [10, 15, 20, 30], run: 'time', at: '18:30', cue: 'Ngay sau bữa tối', tiny: 'Đi 2 phút quanh nhà', why: 'Vận động đều giúp ngủ ngon hơn, nhẹ đầu hơn, và là việc dễ giữ nhất.' },
  sang: { f: 'suc', n: 'Ra chỗ sáng sau khi dậy', u: 'phút', steps: [5, 10, 15], run: 'time', at: '06:45', cue: 'Sau khi đánh răng', tiny: 'Mở cửa sổ, đứng một phút', why: 'Ánh sáng buổi sáng giữ đồng hồ cơ thể đều, nên tối dễ buồn ngủ đúng giờ.' },
  ngu: { f: 'suc', n: 'Cất điện thoại, lên giường', at: '22:45', cue: 'Khi chuông nhắc reo', tiny: 'Cắm sạc điện thoại ngoài phòng ngủ', why: 'Đủ giấc thì hôm sau bớt cáu, bớt thèm ngọt, bớt mua bốc đồng.' },
  rau: { f: 'suc', n: 'Nửa đĩa là rau ở một bữa chính', at: '12:00', cue: 'Khi lấy thức ăn', tiny: 'Thêm một món rau bất kỳ', why: 'No lâu hơn, nên bớt ăn vặt và đồ ngọt buổi chiều.' },
  nuoc: { f: 'suc', n: 'Uống nước lọc thay đồ ngọt', at: '15:00', cue: 'Lúc thèm một ly giữa chiều', tiny: 'Uống nước lọc trước, rồi mới quyết', why: 'Bớt đường, và cộng lại mỗi tháng cũng là một khoản tiền.' },
  co: { f: 'suc', n: 'Tập cơ tại nhà', u: 'phút', steps: [5, 10, 15], run: 'time', at: '07:00', cue: 'Trước khi tắm', tiny: 'Đứng lên ngồi xuống mười lần', why: 'Cơ khỏe thì đỡ mỏi lưng cổ khi ngồi nhiều.' },
  chi: { f: 'tien', n: 'Ghi các khoản chi hôm nay', run: 'quick', at: '21:00', cue: 'Khi ngồi xuống sau bữa tối', tiny: 'Ghi khoản lớn nhất', why: 'Thấy tiền đi đâu ngay trong ngày thì hôm sau tự dè tay hơn.' },
  cho: { f: 'tien', n: 'Món không cần thì để qua đêm', cue: 'Khi ngón tay sắp bấm mua', tiny: 'Bỏ vào giỏ, chưa bấm mua', why: 'Nhiều cơn muốn mua tự nguội đi sau một đêm.' },
  rieng: { f: 'tien', n: 'Để riêng một khoản nhỏ', u: 'đồng', steps: [20000, 50000, 100000], at: '08:00', cue: 'Khi mở điện thoại buổi sáng', tiny: 'Để riêng 10 nghìn', why: 'Để riêng trước rồi mới tiêu, thay vì chờ xem cuối tháng còn gì.' },
  com: { f: 'tien', n: 'Mang đồ ăn hoặc nước từ nhà', at: '07:15', cue: 'Trước khi ra khỏi cửa', tiny: 'Mang chai nước', why: 'Đỡ tiền ăn ngoài, và thường ăn lành hơn.' },
  tho: { f: 'tam', n: 'Thở chậm', u: 'phút', steps: [3, 5, 10], run: 'breath', at: '12:30', cue: 'Sau bữa trưa', tiny: 'Sáu nhịp thở', why: 'Hạ căng thẳng ngay lúc đó, nên bớt cáu và bớt quyết vội.' },
  viet: { f: 'tam', n: 'Viết ba điều ổn hôm nay', run: 'write', at: '21:30', cue: 'Khi đã nằm hoặc ngồi yên', tiny: 'Viết một điều', why: 'Kéo chú ý khỏi những gì hỏng, giúp đầu óc nhẹ hơn trước khi ngủ.' },
  noi: { f: 'tam', n: 'Nói chuyện thật với một người', u: 'phút', steps: [10, 15, 20], at: '19:30', cue: 'Khi cả hai đã ăn xong', tiny: 'Nhắn một câu hỏi thăm', why: 'Có người để nói là một chỗ dựa lớn khi khó.' },
  vui: { f: 'tam', n: 'Làm một việc mình thích', u: 'phút', steps: [10, 20, 30], run: 'time', at: '20:15', cue: 'Sau khi dọn dẹp xong', tiny: 'Nghe một bài hát, không làm gì khác', why: 'Khi mệt người ta bỏ việc vui trước tiên, rồi càng mệt hơn.' },
  hoc: { f: 'phat', n: 'Học một kỹ năng', u: 'phút', steps: [10, 15, 25, 40], run: 'time', at: '20:00', cue: 'Khi vừa pha xong ly nước', tiny: 'Mở bài ra, học 2 phút', why: 'Mỗi ngày một ít nhớ lâu hơn dồn vào cuối tuần.' },
  doc: { f: 'phat', n: 'Đọc sách', u: 'phút', steps: [5, 10, 20], run: 'time', at: '22:00', cue: 'Khi đã cất điện thoại', tiny: 'Đọc một trang', why: 'Thay chỗ cho giờ lướt điện thoại trước khi ngủ.' },
  kho: { f: 'phat', n: 'Làm việc khó nhất trước', u: 'phút', steps: [15, 25, 45], run: 'time', at: '08:30', cue: 'Trước khi mở tin nhắn', tiny: 'Làm 5 phút đầu', why: 'Xong việc khó thì cả ngày đỡ nặng đầu, tối đỡ phải làm bù.' },
  mai: { f: 'phat', n: 'Viết 3 việc cho ngày mai', run: 'write', at: '21:15', cue: 'Trước khi rời bàn', tiny: 'Viết một việc', why: 'Việc đã nằm trên giấy thì không phải nằm giữ trong đầu.' }
};
/* Bộ khởi đầu: mỗi lĩnh vực một việc chính, và các việc thay thế khi bấm "Đổi" */
const ORDER = { suc: ['di', 'ngu', 'sang', 'rau', 'co', 'nuoc'], tien: ['cho', 'chi', 'rieng', 'com'], tam: ['tho', 'viet', 'noi', 'vui'], phat: ['hoc', 'kho', 'mai', 'doc'] };
const def = h => LIB[h.key] || { f: h.f || 'phat', n: h.x || 'Việc của bạn', at: h.at, cue: '', tiny: 'Làm một phút', why: '' };
const dose = h => { const d = def(h); return d.steps ? d.steps[Math.min(d.steps.length - 1, Math.max(0, h.lv || 0))] : null; };
const nameOf = h => { const d = def(h), v = dose(h), n = h.x || d.n; return v ? `${n} ${d.u === 'đồng' ? S(v) : v + ' ' + d.u}` : n; };
const on = data => live(data.habits).filter(h => (h.st || 'on') === 'on');
const tick = (data, h, d) => live(data.ticks).find(t => t.h === (h.id || h) && t.date === d);

/* ---------- Thói quen xấu ----------
   day: tính theo ngày liền nhau. week: tính theo số lần trong 7 ngày. ft: dấu hiệu ứng dụng tự đọc được từ ghi chép.
   whys: điều kéo vào -> câu "nếu... thì..." để chặn lần sau. act: việc làm ngay trong hai phút. */
const BAD = {
  khuya: { f: 'suc', n: 'Thức khuya, ngủ dưới 6 tiếng', chip: 'Thức khuya', t: 'day', ft: 'sleep_short', prog: 'dugiac', swap: 'ngu', risk: '22:00',
    cost: 'Thiếu ngủ vài đêm liền làm người ta dễ cáu, thèm ngọt và quyết vội hơn. Ba phần kia của cuộc sống trả giá cùng.',
    act: ['Đặt chuông báo đi ngủ cho tối nay', 'Đặt sớm hơn giờ bạn thường ngủ 30 phút.'],
    whys: [['may', 'Mải điện thoại, phim', 'Nếu chuông reo lúc {gio}, thì tôi cắm sạc điện thoại ngoài phòng ngủ.'], ['viec', 'Làm nốt việc', 'Nếu tới {gio} mà việc chưa xong, thì tôi ghi bước tiếp theo ra giấy rồi gập máy.'], ['rieng', 'Chỉ có giờ đó là của mình', 'Nếu vừa xong việc nhà, thì tôi lấy 20 phút cho mình ngay lúc đó, không để dành tới khuya.'], ['mat', 'Nằm mà không ngủ được', 'Nếu nằm khoảng 20 phút chưa ngủ, thì tôi dậy, ngồi chỗ tối đọc gì đó nhẹ, buồn ngủ mới vào lại.', 'ngu']] },
  luot: { f: 'phat', n: 'Lướt điện thoại tới khuya', chip: 'Lướt điện thoại', t: 'day', ft: 'screen', prog: 'thoigian', swap: 'doc', risk: '21:30',
    cost: 'Một giờ mỗi tối là khoảng 30 giờ mỗi tháng, bằng cả một khóa học hoặc bốn đêm ngủ.',
    act: ['Đưa ứng dụng hay lướt nhất ra khỏi màn hình chính', 'Phải tìm mới mở được là đã bớt nhiều lần mở theo quán tính.'],
    whys: [['met', 'Mệt, muốn nghỉ', 'Nếu mệt và muốn cầm điện thoại, thì tôi nằm nghe nhạc 10 phút với màn hình úp xuống.'], ['quen', 'Tay tự cầm lên', 'Nếu về tới nhà, thì điện thoại nằm ở kệ gần cửa, không theo tôi vào phòng.'], ['tranh', 'Đang né một việc', 'Nếu thấy mình lướt để né việc, thì tôi làm đúng 2 phút của việc đó rồi mới lướt tiếp.'], ['mot', 'Buồn, thấy một mình', 'Nếu mở điện thoại vì buồn, thì tôi nhắn cho một người thật trước.']] },
  toi: { f: 'tam', n: 'Mang việc về làm buổi tối', chip: 'Làm việc tối', t: 'week', ft: 'late_work', prog: 'kietsuc', swap: 'mai', risk: '19:30',
    cost: 'Tối làm việc thường lấy vào giờ ngủ và giờ với người nhà, rồi hôm sau làm chậm hơn.',
    act: ['Viết tin nhắn hẹn sáng mai trả lời', 'Ví dụ: “Em nhận được rồi, sáng mai 9 giờ em gửi lại.”'],
    whys: [['nhan', 'Có người nhắn, thấy phải trả lời', 'Nếu có tin công việc sau 20:00, thì tôi trả lời một câu hẹn giờ sáng mai.'], ['nhieu', 'Ban ngày làm không hết', 'Nếu có việc mới chen vào, thì tôi hỏi: việc này thay cho việc nào?'], ['hoan', 'Ban ngày để dồn lại', 'Nếu ngồi vào bàn buổi sáng, thì tôi làm 25 phút việc khó nhất trước khi mở tin nhắn.'], ['so', 'Sợ bị đánh giá', 'Nếu thấy có lỗi khi không trả lời, thì tôi tự hỏi: có ai yêu cầu tối nay chưa?']] },
  ngoi: { f: 'suc', n: 'Cả ngày không vận động', chip: 'Không vận động', t: 'day', prog: 'vandong', swap: 'di', risk: '18:00',
    cost: 'Đoạn lợi nhất là từ không có gì lên một ít, nên chỉ cần mười phút là đã khác.',
    act: ['Đứng dậy đi 2 phút ngay bây giờ', 'Quanh phòng cũng được.'],
    whys: [['gio', 'Không có thời gian', 'Nếu ăn trưa xong, thì tôi đi bộ 10 phút trước khi ngồi xuống.'], ['met', 'Mệt', 'Nếu mệt, thì tôi chỉ đi 2 phút, thấy đủ thì dừng.'], ['quen', 'Quên mất', 'Nếu đi giày về tới cửa, thì tôi đi thêm một vòng rồi mới vào nhà.'], ['ngai', 'Trời, đường, ngại ra ngoài', 'Nếu không ra ngoài được, thì tôi đứng lên ngồi xuống 10 lần khi chờ nước sôi.']] },
  ngot: { f: 'suc', n: 'Đồ ngọt, trà sữa, nước ngọt', chip: 'Đồ ngọt', t: 'week', swap: 'nuoc', risk: '15:00',
    cost: 'Ba ly trà sữa một tuần thường cỡ 150 nghìn, và một ly nhiều đường có thể đã gần bằng lượng đường nên dùng cả ngày.',
    act: ['Uống một cốc nước lọc bây giờ', 'Rồi chờ 10 phút xem còn thèm không.'],
    whys: [['chieu', 'Đói giữa chiều', 'Nếu tới 15:00 thấy đói, thì tôi ăn trái cây hoặc hạt đã để sẵn trong túi.'], ['cang', 'Căng thẳng', 'Nếu thèm ngọt vì căng, thì tôi đi ra ngoài 5 phút trước khi đặt.'], ['nhom', 'Cả nhóm cùng đặt', 'Nếu cả nhóm đặt, thì tôi chọn cỡ nhỏ, ít đường.'], ['san', 'Trong nhà có sẵn', 'Nếu đi chợ, thì tôi không mua loại đó về nhà.']] },
  andem: { f: 'suc', n: 'Ăn khuya', chip: 'Ăn khuya', t: 'week', swap: 'rau', risk: '21:30', cost: 'Ăn sát giờ ngủ dễ làm ngủ chập chờn và ợ nóng, sáng ra lại bỏ bữa.', act: ['Đánh răng ngay sau bữa tối hôm nay', 'Một dấu hiệu đơn giản là hôm nay ăn xong rồi.'],
    whys: [['doi', 'Đói thật', 'Nếu hay đói lúc khuya, thì bữa tối tôi thêm đạm và rau.'], ['buon', 'Buồn miệng khi xem phim', 'Nếu mở phim, thì tôi để sẵn nước hoặc trà không đường bên cạnh.'], ['muon', 'Ăn tối quá muộn', 'Nếu biết sẽ về muộn, thì tôi ăn nhẹ lúc 17:30.']] },
  bobua: { f: 'suc', n: 'Bỏ bữa', chip: 'Bỏ bữa', t: 'week', swap: 'com', risk: '07:00', cost: 'Bỏ bữa rồi ăn bù thường làm chiều mệt, dễ cáu, và đau đầu ở người hay bị.', act: ['Để sẵn một món ăn nhanh cho sáng mai', 'Chuối, sữa, trứng luộc.'],
    whys: [['voi', 'Sáng quá vội', 'Nếu vừa rửa bát tối xong, thì tôi để sẵn đồ ăn sáng ở chỗ lấy chìa khóa.'], ['ban', 'Mải làm', 'Nếu chuông 12:00 reo, thì tôi đứng dậy đi ăn, việc để nguyên trên bàn.'], ['nhin', 'Cố nhịn để giảm cân', 'Nếu muốn giảm cân, thì tôi giữ đủ bữa và bớt đồ ngọt trước, không nhịn bữa.']] },
  ruou: { f: 'suc', n: 'Rượu bia', chip: 'Rượu bia', t: 'week', ft: 'alcohol', prog: 'ruou', swap: 'nuoc', risk: '18:00', cost: 'Uống buổi tối làm giấc ngủ nông hơn, dù dễ thiếp đi hơn.', act: ['Chọn trước hai tối không uống trong tuần này', 'Nói trước với người hay rủ.'], human: 'Nếu ngày nào cũng uống, hoặc run tay, vã mồ hôi khi không uống, đừng ngừng đột ngột. Hãy gặp bác sĩ trước.',
    whys: [['ru', 'Bạn bè, đối tác rủ', 'Nếu bị mời ly tiếp theo, thì tôi nói “Hôm nay em lái xe” và cầm sẵn ly nước.'], ['xa', 'Để xả căng', 'Nếu muốn uống cho nhẹ đầu, thì tôi tắm nước ấm và đi bộ 10 phút trước.'], ['ngu', 'Để dễ ngủ', 'Nếu khó ngủ, thì tôi không uống để ngủ mà dậy cùng một giờ mỗi sáng.', 'ngu']] },
  thuoc: { f: 'suc', n: 'Hút thuốc', chip: 'Hút thuốc', t: 'week', prog: 'thuocla', risk: '07:00', cost: 'Bỏ thuốc là một trong những việc có lợi nhất cho sức khỏe mà người hút thuốc có thể làm.', act: ['Bỏ bao thuốc và bật lửa ra khỏi túi', 'Lùi điếu tiếp theo 10 phút. Cơn thèm thường dịu sau vài phút.'],
    whys: [['cang', 'Căng thẳng', 'Nếu thèm vì căng, thì tôi thở chậm sáu nhịp rồi uống một cốc nước.'], ['ban', 'Có người hút cùng', 'Nếu cả nhóm ra hút, thì tôi ở lại hoặc cầm cà phê đứng chỗ khác.'], ['an', 'Sau bữa ăn', 'Nếu ăn xong, thì tôi đứng dậy đánh răng ngay.']] },
  mua: { f: 'tien', n: 'Mua theo cảm xúc', chip: 'Mua bốc đồng', t: 'week', ft: 'feel_buy', prog: 'camau', swap: 'cho', risk: '21:00', money: 1,
    cost: 'Món đồ làm dịu được một lúc, còn khoản tiền thì ở lại tới cuối tháng.',
    act: ['Xóa thẻ đã lưu trong ứng dụng mua hàng', 'Phải gõ lại số thẻ là đủ lâu để nghĩ lại.'],
    whys: [['cang', 'Căng, muốn tự thưởng', 'Nếu muốn mua sau một ngày căng, thì tôi bỏ vào giỏ và xem lại lúc ăn trưa hôm sau.'], ['sale', 'Thấy giảm giá', 'Nếu thấy giảm giá, thì tôi hỏi: không giảm thì mình có mua không?'], ['chan', 'Buồn chán, lướt rồi mua', 'Nếu mở ứng dụng mua hàng mà không có danh sách, thì tôi đóng lại và nhắn cho một người bạn.'], ['bang', 'Thấy người khác có', 'Nếu thích thứ người khác có, thì tôi ghi vào danh sách 30 ngày.']] },
  vay: { f: 'tien', n: 'Quẹt thẻ hoặc vay để tiêu', chip: 'Quẹt thẻ, vay tiêu', t: 'week', prog: 'no', swap: 'chi', risk: '12:00', cost: 'Thẻ không trả hết đúng hạn thường chịu lãi khoảng 20 đến 40% một năm.', act: ['Lấy thẻ tín dụng ra khỏi ví', 'Và gỡ khỏi các ứng dụng thanh toán.'],
    whys: [['het', 'Hết tiền trước cuối tháng', 'Nếu nhận lương, thì tôi chia ngay tiền ăn ra bốn phần cho bốn tuần.'], ['gap', 'Có việc gấp', 'Nếu có việc gấp, thì tôi hỏi trả làm nhiều lần trước khi quẹt thẻ.'], ['tien', 'Quẹt cho tiện', 'Nếu mua dưới 200 nghìn, thì tôi trả tiền mặt hoặc chuyển khoản.']] },
  cau: { f: 'tam', n: 'Cáu, to tiếng với người thân', chip: 'Cáu với người nhà', t: 'week', ft: 'conflict', prog: 'xungdot', swap: 'tho', risk: '18:30',
    cost: 'Chuyện đang bàn thường không giải được lúc nóng, còn lời nói ra thì ở lại lâu.',
    act: ['Nói một câu với người đó hôm nay', 'Ví dụ: “Lúc nãy mình to tiếng, mình không muốn vậy.”'], human: 'Nếu có đánh, dọa hoặc ai đó thấy sợ khi ở nhà, đó không còn là chuyện thói quen. Hãy mở phần Cần giúp ngay.',
    whys: [['met', 'Về nhà đã cạn sức', 'Nếu về tới cửa mà còn căng, thì tôi ngồi lại 5 phút rồi mới vào.'], ['noi', 'Nói mãi không ai nghe', 'Nếu cần nhờ, thì tôi nói một việc cụ thể, vào lúc cả hai đã ăn xong.'], ['tien', 'Chuyện tiền', 'Nếu sắp nói chuyện tiền, thì tôi hẹn trước 20 phút cuối tuần, có con số trên bàn.'], ['con', 'Con không nghe lời', 'Nếu sắp quát, thì tôi hạ giọng, ngồi thấp xuống ngang mắt con rồi mới nói.']] },
  nghi: { f: 'tam', n: 'Nằm nghĩ luẩn quẩn', chip: 'Nghĩ luẩn quẩn', t: 'day', prog: 'lolang', swap: 'viet', risk: '21:30', cost: 'Nghĩ vòng giống như đang giải quyết, nhưng ít khi ra được việc để làm.', act: ['Viết điều đang quay trong đầu ra một dòng', 'Rồi viết cạnh nó: việc nhỏ nhất tôi làm được là gì?'], human: 'Nếu hơn hai tuần gần như ngày nào cũng vậy, hoặc không ăn ngủ được, hãy nói với bác sĩ hoặc chuyên gia tâm lý.',
    whys: [['mai', 'Lo chuyện chưa xảy ra', 'Nếu bắt đầu “lỡ như”, thì tôi ghi lại và hẹn nó vào 15 phút lo lúc 18:00 mai.'], ['cu', 'Tua lại chuyện đã qua', 'Nếu tua lại lần thứ ba, thì tôi viết một điều sẽ làm khác, rồi đứng dậy đổi phòng.'], ['viec', 'Quá nhiều việc trong đầu', 'Nếu đầu đầy việc, thì tôi viết hết ra và khoanh đúng một việc cho sáng mai.']] },
  hoan: { f: 'phat', n: 'Trì hoãn việc quan trọng', chip: 'Trì hoãn', t: 'week', ft: 'moved', prog: 'trihoan', swap: 'kho', risk: '08:30', cost: 'Việc để đó không nhẹ đi, nó theo mình cả ngày rồi lấn sang buổi tối.', act: ['Làm 2 phút đầu của việc đó ngay bây giờ', 'Chỉ mở tệp, viết một dòng, hoặc bấm số.'],
    whys: [['to', 'Việc to quá, không biết bắt đầu', 'Nếu ngồi vào bàn, thì tôi chỉ viết ra bước đầu tiên làm được trong 10 phút.'], ['so', 'Sợ làm không tốt', 'Nếu ngại vì sợ dở, thì tôi làm một bản nháp cố ý xấu trong 15 phút.'], ['chan', 'Chán', 'Nếu chán việc đó, thì tôi làm 25 phút kèm nhạc rồi được nghỉ 5 phút.'], ['kmuon', 'Thật ra không muốn làm', 'Nếu dời tới lần thứ ba, thì tôi chọn: bỏ hẳn, giao cho người khác, hay làm bản nhỏ nhất.']] },
  che: { f: 'tam', n: 'Tự chê, tự trách mình', chip: 'Tự chê mình', t: 'week', prog: 'tutrach', swap: 'viet', risk: '21:00', cost: 'Tự trách nặng thường làm người ta né việc đó hơn, chứ không làm tốt hơn.', act: ['Viết lại câu vừa chê mình, như đang nói với một người bạn', 'Giữ sự thật, bỏ phần xúc phạm.'], human: 'Nếu có lúc nghĩ tới việc làm đau mình hoặc không muốn sống nữa, hãy mở phần Cần giúp ngay.',
    whys: [['sai', 'Vừa làm sai điều gì', 'Nếu làm sai, thì tôi viết: sai ở đâu, sửa một điều gì, rồi dừng.'], ['so', 'So với người khác', 'Nếu thấy mình kém ai đó, thì tôi so với chính mình ba tháng trước.'], ['nguoi', 'Có người nói nặng', 'Nếu bị chê, thì tôi tách ra: phần nào là góp ý, phần nào là giọng nói.']] },
  thu: { f: 'tam', n: 'Né gặp, né trả lời mọi người', chip: 'Thu mình', t: 'day', prog: 'codon', swap: 'noi', risk: '19:00', cost: 'Tránh mọi người lúc xuống tinh thần thì dễ chịu một lúc, nhưng càng lâu càng khó quay lại.', act: ['Nhắn cho một người: “Dạo này mình hơi mệt, hôm nào gọi nhé”', 'Không cần kể gì thêm.'], human: 'Nếu kéo dài hơn hai tuần, kèm buồn hoặc mất hứng gần như mỗi ngày, nên gặp chuyên gia tâm lý.',
    whys: [['met', 'Hết sức để nói chuyện', 'Nếu mệt mà có người nhắn, thì tôi trả lời một câu ngắn trong ngày.'], ['ngai', 'Ngại vì im lâu quá', 'Nếu ngại vì đã im lâu, thì tôi nhắn đúng một câu, không giải thích.'], ['buon', 'Không muốn ai thấy mình buồn', 'Nếu không muốn kể, thì tôi rủ làm chung một việc: đi bộ, ăn trưa.']] }
};
const BORDER = ['khuya', 'luot', 'mua', 'cau', 'hoan', 'ngoi', 'toi', 'ngot', 'nghi', 'andem', 'bobua', 'ruou', 'thuoc', 'vay', 'che', 'thu'];

/* ---------- Đọc các lần đã xảy ra: bạn chạm, hoặc ứng dụng đọc được từ ghi chép ---------- */
/* Trả về Map ngày -> số lần. T là bảng theo ngày của INS */
function events(data, k, today, T) {
  const b = BAD[k], m = new Map(); const no = new Set(); live(data.slips).filter(s => s.k === k && s.date <= today).forEach(s => s.n > 0 ? m.set(s.date, s.n) : no.add(s.date));
  if (b?.ft && T) T.forEach((r, d) => { if (d <= today && r.f[b.ft] && !m.has(d) && !no.has(d)) m.set(d, 1); }); return m;
}
/* Mốc trả lời gần nhất: chỉ đếm lại từ sau lần nhắc trước, để không nhắc hai lần về cùng ba lần cũ */
const pulls = (data, k) => live(data.pulls).filter(p => !k || p.k === k).sort((a, b) => a.date.localeCompare(b.date) || a.u - b.u);
function hit(data, k, today, T) {
  const b = BAD[k]; if (!b) return null; const m = events(data, k, today, T), last = pulls(data, k).pop();
  const n = d => { const v = m.get(d) || 0; return last && d <= last.date ? d === last.date ? Math.max(0, v - (last.at0 || 0)) : 0 : v; }, L = [];
  if (b.t === 'day') { /* ngày không biết gì thì bỏ qua, ngày biết là không có thì cắt; ba ngày phải nằm trong một tuần */
    const known = d => d !== today && b.ft === 'sleep_short' && T?.get(d)?.f.sleep_short === false || live(data.slips).some(s => s.k === k && s.date === d);
    for (let i = 0; i < 7 && L.length < 9; i++) { const d = K.add(today, -i); if (n(d)) L.push(d); else if (known(d) || L.length && i - K.diff(L[L.length - 1], today) > 1) break; }
    if (L.length < 3 || K.diff(L[0], today) > 2) return null; return { k, n: L.length, days: L.reverse(), t: 'day' };
  }
  let c = 0; for (let i = 0; i < 7; i++) { const d = K.add(today, -i), v = n(d); for (let j = 0; j < v; j++) L.push(d); c += v; } if (c < 3 || K.diff(L[0], today) > 2) return null; return { k, n: c, days: L.reverse(), t: 'week' };
}
/* Mọi thói quen đang chạm mốc ba lần, việc bạn tự chọn theo dõi đứng trước */
function hits(data, today, T) {
  const w = live(data.watch).filter(x => (x.st || 'on') === 'on').map(x => x.k), off = new Set(live(data.watch).filter(x => x.st === 'mute').map(x => x.k));
  return BORDER.filter(k => !off.has(k)).map(k => hit(data, k, today, T)).filter(Boolean).sort((a, b) => w.includes(b.k) - w.includes(a.k) || b.n - a.n);
}
/* Điều gì hay đi cùng ba lần đó, chỉ nói khi ngày thường ít có hơn hẳn */
function common(data, h, T) {
  if (!T) return ''; const ds = [...new Set(h.days)], f = BAD[h.k].ft, o = []; for (const [k, tx] of [['stress_hi', 'ngày căng thẳng cao'], ['late_work', 'ngày làm việc muộn'], ['sleep_short', 'ngày ngủ dưới 6 tiếng'], ['conflict', 'ngày có cãi vã']]) {
    if (k === f) continue; const kn = ds.filter(d => T.get(d)?.f[k] !== undefined), y = kn.filter(d => T.get(d).f[k]).length; let a = 0, b = 0; T.forEach((r, d) => { if (!ds.includes(d) && r.f[k] !== undefined) { b++; if (r.f[k]) a++; } });
    if (kn.length >= 3 && y / kn.length >= .66 && b >= 14 && a / b < .5) o.push([y / kn.length - a / b, `${y === kn.length ? `Cả ${y}` : `${y} trên ${kn.length}`} lần đều rơi vào ${tx}. Bình thường chỉ khoảng ${Math.round(a / b * 100)}% số ngày như vậy.`]); }
  return o.sort((a, b) => b[0] - a[0])[0]?.[1] || '';
}
/* Số tiền của những lần đó, chỉ cộng khoản đã ghi */
const spent = (data, h) => { const ds = new Set(h.days); return BAD[h.k].money ? live(data.entries).filter(e => ds.has(e.date) && e.why === 'feel' && e.money < 0).reduce((s, e) => s - e.money, 0) : 0; };
/* Lần nhắc thứ mấy trong bốn tuần: càng về sau càng đi sâu hơn */
const round = (data, k, today) => pulls(data, k).filter(p => K.diff(p.date, today) <= 28).length + 1;
const say = h => { const b = BAD[h.k], sp = K.diff(h.days[0], h.days[h.days.length - 1]) + 1; return h.t === 'day' && sp > h.n ? `${h.n} lần trong ${sp} ngày: ${b.n.toLowerCase()}` : h.t === 'day' ? `${h.n} ngày liền: ${b.n.toLowerCase()}` : `${h.n} lần trong 7 ngày: ${b.n.toLowerCase()}`; };
/* Chốt chặn đang chạy: sau khi chọn cách, theo dõi 7 ngày xem có đỡ không */
const guards = (data, today) => pulls(data).filter(p => p.st === 'do' && K.diff(p.date, today) <= 7);
function result(data, p, today, T) { const m = events(data, p.k, today, T), c = (a, b) => { let n = 0; for (let d = a; d <= b; d = K.add(d, 1)) n += m.get(d) || 0; return n; }; return { before: Math.max(c(K.add(p.date, -6), p.date), p.n || 0), after: c(K.add(p.date, 1), K.add(p.date, 7) < today ? K.add(p.date, 7) : today), days: Math.min(7, K.diff(p.date, today)) }; }

/* ---------- Việc trong một ngày: thói quen và việc của chương trình, xếp theo giờ ---------- */
function items(data, date) {
  const o = on(data).filter(h => h.from <= date).map(h => { const d = def(h), t = tick(data, h.id, date); return { id: h.id, k: 'h', key: h.key, f: h.f || d.f, n: nameOf(h), at: h.at || '', cue: h.cue || d.cue || '', tiny: d.tiny, run: d.run || '', why: d.why, min: d.u === 'phút' ? dose(h) : 0, v: t ? t.v : 0 }; });
  if (typeof PG !== 'undefined') live(data.plans).filter(p => (p.st || 'on') === 'on' && PG.P[p.prog] && p.from <= date).forEach(p => PG.tasks(p, date).forEach(x => { const m = x.t.match(/^(\d{1,2}):(\d\d)\s+(.*)/), v = PG.logOf(p, date)?.v?.['t.' + x.id]; o.push({ id: p.id + '|' + x.id, k: 'p', f: PG.P[p.prog].f, n: m ? m[3][0].toUpperCase() + m[3].slice(1) : x.t, at: m ? m[1].padStart(2, '0') + ':' + m[2] : '', cue: PG.P[p.prog].name, tiny: '', run: '', why: '', min: 0, v: v === 1 ? 1 : 0, plan: p.id }); }));
  live(data.entries).filter(e => e.date <= date && (e.plan === 'open' && K.diff(e.date, date) <= 3 || e.plan === 'done' && e.date === date)).forEach(e => o.push({ id: e.id, k: 'e', f: ['tien', 'phat', 'tam', 'suc', 'phat', 'tam'][e.dom] || 'phat', n: e.x, at: '', cue: e.date < date ? 'Còn từ hôm trước' : 'Việc đã định', tiny: '', run: '', why: '', min: 0, v: e.plan === 'done' ? 1 : 0 }));
  live(data.exps).filter(x => (x.st || 'on') === 'on' && (x.k || 'try') === 'try' && x.from <= date && K.diff(x.from, date) < (x.days || 28)).forEach(x => o.push({ id: x.id, k: 'x', f: ['tien', 'phat', 'tam', 'suc', 'phat', 'tam'][x.dom] || 'phat', n: x.title, at: '', cue: 'Đang thử', tiny: '', run: '', why: '', min: 0, v: (x.logs || []).find(l => l.date === date)?.ok === 1 ? 1 : 0 }));
  return o.sort((a, b) => (a.at || '99').localeCompare(b.at || '99'));
}
/* Việc nên làm lúc này: việc chưa làm gần giờ nhất. Việc không có giờ thì không chen vào */
function nowItem(l, hm) { const p = l.filter(x => !x.v && x.at); if (!p.length) return null; const past = p.filter(x => x.at <= hm); return past.length ? { it: past[past.length - 1], late: 1 } : { it: p[0], late: 0 }; }

/* ---------- Tiến bộ ---------- */
/* Mỗi việc đã làm là một viên gạch. Không có viên nào bị lấy lại */
function bricks(data, from, to) { const o = [], F = new Map(live(data.habits).map(h => [h.id, h.f || def(h).f])); live(data.ticks).forEach(t => { if (t.v > 0 && (!from || t.date >= from) && (!to || t.date <= to) && F.has(t.h)) o.push({ d: t.date, f: F.get(t.h), v: t.v }); }); if (typeof PG !== 'undefined') live(data.plans).forEach(p => PG.P[p.prog] && (p.logs || []).forEach(l => { if ((!from || l.date >= from) && (!to || l.date <= to)) Object.entries(l.v || {}).forEach(([k, v]) => { if (k.startsWith('t.') && v === 1) o.push({ d: l.date, f: PG.P[p.prog].f, v: 1 }); }); })); const R = { suc: 0, tien: 1, tam: 2, phat: 3 }; return o.sort((a, b) => a.d.localeCompare(b.d) || R[a.f] - R[b.f]); }
const doneIn = (data, h, a, b) => live(data.ticks).filter(t => t.h === h.id && t.v > 0 && t.date >= a && t.date <= b);
/* Mỗi tuần một đề nghị cho mỗi việc: tăng liều khi đã quen, thu nhỏ khi hay rớt, thôi không cần tích khi đã thành nếp */
function tune(data, today) {
  const o = []; on(data).forEach(h => { if (h.seen && K.diff(h.seen, today) < 7) return; const age = K.diff(h.from, today), y = K.add(today, -1), d7 = doneIn(data, h, K.add(y, -6), y).length, l14 = doneIn(data, h, K.add(y, -13), y), d14 = l14.length, D = def(h), n = nameOf(h);
    if (age >= 60 && doneIn(data, h, K.add(y, -59), y).length >= 48) o.push({ k: 'nep', h, t: `Đã thành nếp chưa: ${low(n)}?`, x: 'Hai tháng qua bạn làm hầu như mỗi ngày. Nếu giờ làm mà không phải nghĩ, có thể thôi tích và để chỗ cho việc mới.' });
    else if (age >= 14 && d14 >= 10 && l14.filter(t => t.v >= 1).length >= 7 && D.steps && (h.lv || 0) < D.steps.length - 1) o.push({ k: 'len', h, t: `Tăng một chút: ${low(nameOf({ ...h, lv: (h.lv || 0) + 1 }))}`, x: `Hai tuần qua bạn làm ${d14} trên 14 ngày. Đang ở mức ${D.u === 'đồng' ? S(dose(h)) : dose(h) + ' ' + D.u}, thêm một nấc thường vẫn giữ được.` });
    else if (age >= 3 && [1, 2, 3].every(i => tick(data, h, K.add(today, -i))?.v === 0)) o.push({ k: 'xuong', h, t: `Ba ngày liền chưa làm: ${low(n)}`, x: `Thường là việc còn to hoặc sai giờ. Hôm nay chỉ cần bản nhỏ: ${low(D.tiny)}.` });
    else if (age >= 7 && d7 <= 2) o.push({ k: 'xuong', h, t: `Thu nhỏ lại: ${low(n)}`, x: `Bảy ngày qua làm được ${d7} ngày. Thường là việc còn to hoặc sai giờ, không phải do bạn. ${(h.lv || 0) > 0 ? '' : `Có thể chỉ làm bản nhỏ: ${low(D.tiny)}.`}` }); });
  return o.sort((a, b) => ({ xuong: 0, len: 1, nep: 2 })[a.k] - ({ xuong: 0, len: 1, nep: 2 })[b.k]);
}
const low = s => s ? s[0].toLowerCase() + s.slice(1) : '';
/* Việc nào hay đi cùng ngày tốt hơn: so ngày có làm và ngày không làm. Chỉ nói khi đủ ngày và khác rõ */
const OUT = [['sleep', 'ngủ thêm khoảng', v => `${Math.round(v * 60 / 5) * 5} phút`, 1, 1, .33], ['mood', 'tâm trạng cao hơn', v => `${tr1(v)} trên 5`, 0, 1, .35], ['stress', 'căng thẳng thấp hơn', v => `${tr1(-v)} trên 5`, 0, -1, .35]];
function effects(data, today, T) {
  const o = [], from = K.add(today, -90); live(data.habits).forEach(h => { const done = new Map(live(data.ticks).filter(t => t.h === h.id && t.v > 0).map(t => [t.date, 1])), end = h.end || today; if (done.size < 6) return;
    OUT.forEach(([m, tx, fm, next, dir, min]) => { const a = [], b = []; for (let d = h.from > from ? h.from : from; d <= end && d < today; d = K.add(d, 1)) { const r = T.get(next ? K.add(d, 1) : d), v = r?.[m]; if (v == null) continue; (done.has(d) ? a : b).push(v); }
      if (a.length < 6 || b.length < 6) return; const x = avg(a), y = avg(b), sd = (l, m0) => l.reduce((s, v) => s + (v - m0) ** 2, 0) / (l.length - 1), se = Math.sqrt(sd(a, x) / a.length + sd(b, y) / b.length) || .01, d = x - y; if (d * dir < min || Math.abs(d) / se < 2) return;
      o.push({ h, m, z: Math.abs(d) / se, x: `Những ngày ${low(nameOf(h).replace(/ \d.*$/, ''))}, ${next ? 'đêm đó ' : ''}bạn ${tx} ${fm(d)}.`, n: `${a.length} ngày có, ${b.length} ngày không` }); }); });
  return o.sort((a, b) => b.z - a.z);
}
/* Mỗi thói quen xấu: số lần từng tuần, tuần mới nhất ở cuối */
const weekly = (data, k, today, T, n = 6) => { const m = events(data, k, today, T); return Array.from({ length: n }, (_, i) => { const to = K.add(today, -7 * (n - 1 - i)), a = K.add(to, -6); let c = 0; for (let d = a; d <= to; d = K.add(d, 1)) c += m.get(d) || 0; return { a, to, c }; }); };

/* ---------- Nhắc qua lịch của máy: không cần máy chủ, điện thoại tự reo ---------- */
function ics(data, today, close = '21:30') {
  const z = s => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'), dt = (d, t) => d.replace(/-/g, '') + 'T' + t.replace(':', '') + '00', end = t => { const m = +t.slice(0, 2) * 60 + +t.slice(3) + 10; return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const ev = (id, n, t, note) => ['BEGIN:VEVENT', `UID:${id}@kien-tao`, `DTSTAMP:${dt(today, '00:00')}Z`, `DTSTART:${dt(today, t)}`, `DTEND:${end(t) < t ? dt(K.add(today, 1), end(t)) : dt(today, end(t))}`, 'RRULE:FREQ=DAILY', `SUMMARY:${z(n)}`, `DESCRIPTION:${z(note)}`, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${z(n)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'];
  /* Tên trong lịch có thể bị người khác thấy trên màn hình khóa, nên chỉ ghi tên việc, không ghi thói quen xấu */
  const l = on(data).filter(h => h.at).flatMap(h => ev('h-' + h.id, nameOf(h), h.at, `Ngày mệt thì làm bản nhỏ: ${low(def(h).tiny)}.`)); return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kien Tao//Nhip moi ngay//VI', 'CALSCALE:GREGORIAN', ...l, ...ev('chot-ngay', 'Chốt ngày, 20 giây', close, 'Mở Kiến Tạo, chạm vài cái là xong.'), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
/* Chuẩn lịch: mỗi dòng không quá 75 byte */
const fold = s => { const o = []; let c = '', n = 0; for (const ch of s) { const b = unescape(encodeURIComponent(ch)).length; if (n + b > 73) { o.push(c); c = ' '; n = 1; } c += ch; n += b; } o.push(c); return o.join('\r\n'); };
return { AREA, LIB, ORDER, BAD, BORDER, def, dose, nameOf, on, tick, events, hit, hits, common, spent, round, say, pulls, guards, result, items, nowItem, bricks, tune, effects, weekly, ics, low };
})();
if (typeof module !== 'undefined') module.exports = HB;

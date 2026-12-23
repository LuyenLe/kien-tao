# KT-11 Thẩm định chuyên môn và Safety Gate Test Matrix trước khi bật AI Coach (đề xuất)

> Preparation workstream – not Pilot 2 · Mã KT-11 là [ĐỀ XUẤT], chờ Founder xác nhận (OPEN-11-01) · Chỉ tài liệu: không code, không bật AI Coach, không dữ liệu thật · Toàn bộ nội dung là [PROPOSED] trừ các dòng trích [APPROVED] ở §1 · Nội dung CAP luôn gắn PROPOSED.

Tài liệu này chỉ cung cấp KHUNG và CÂU HỎI. Nó không viết nội dung y khoa, tâm lý hay giáo dục, không đặt ngưỡng an toàn, không thay chuyên gia. Mọi chỗ cần nội dung chuyên môn đều để trống cho chuyên gia do Founder chỉ định.

## 0. Phạm vi, phụ thuộc, tránh trùng lặp

| Hạng mục | Nội dung |
|---|---|
| Mục đích | Xác định (a) ai cần thẩm định và cần bằng chứng gì, (b) ma trận Safety Gate Test Matrix dạng khung, để chuẩn bị cho điều kiện "chuyên gia review nội dung và Safety Gate trước khi bật AI Coach" (E-06). |
| Không làm | Không quyết định bật AI Coach; không chọn mô hình/nhà cung cấp AI; không duyệt ngân sách AI; không viết kịch bản hội thoại, danh sách từ khóa khủng hoảng, hay hướng dẫn xử trí; không đặt ngưỡng đạt. |
| Dựa vào, không lặp | KT-04 (data inventory, rủi ro privacy; trên main). KT-12 (data flow, threat model, T-13 về AI Coach; PR #5, đã merge 14/12/2026): tài liệu này chỉ tham chiếu T-13 và FL-7, không dựng lại threat model hay data flow. KT-10 (PR #6): AI Coach không thuộc Self-Pilot 4 tuần; KT-10 chỉ trỏ sang KT-11. KT-09 (PR #4): Creator Loop thủ công, không dùng AI Coach. |
| Trạng thái nguồn | FOUNDER_DECISIONS mục B–F (ghi Q-02..Q-13) thuộc PR #3 (chưa merge tại thời điểm soạn; đã merge vào main 14/12/2026). Vì vậy §1 trích trực tiếp khối CEO 17:13 và 17:17 trong DECISION_LOG (nhánh state, ai-factory), kèm mã E-xx của PR #3 để đối chiếu. |
| Tiền tố mã | EX-xx (vai trò thẩm định) và EV-xx (bằng chứng) là mã của tài liệu này, [PROPOSED]; không phải E-xx (E-01..E-07) của FOUNDER_DECISIONS tại PR #3. Mã E-xx/C-xx/B-xx chỉ dùng khi dẫn căn cứ [APPROVED]. |
| Mã công việc | Chỉ dùng mã KT. Không nhập mã TU của English Teacher; "TU-03" nhắc trong Q-08 (17:13) được đọc là "chưa gán mã KT" (CEO 17:17). |

## 1. Căn cứ [APPROVED] (tóm lược trung thành, kèm mã nguồn)

| Nội dung | Nguồn |
|---|---|
| Chuyên gia phù hợp phải review nội dung và Safety Gate trước khi bật AI Coach; bắt buộc có thẩm định phù hợp trước khi mở rộng cho người dùng khác. (E-06) | Q-08 (phần yêu cầu chuyên gia review: [APPROVED] theo CEO 17:13 và E-06 tại PR #3), CEO 17:13 |
| Không chẩn đoán hoặc đưa lời khuyên y tế/tâm lý thay chuyên gia (E-01); không phủ nhận cảm xúc, không dùng trạng thái cơ thể để mặc định bác bỏ vấn đề thực tế (E-02); không thao túng cảm xúc, không tạo phụ thuộc vào AI, không ép streak (E-03). | Q-06, CEO 17:13 |
| Không dùng dữ liệu cá nhân ngoài mục đích đã đồng ý (E-04); không tự mở rộng tính năng, phát sinh chi phí hay dùng dịch vụ trả phí khi chưa duyệt (E-05). | Q-06 |
| Local-first; không tự động gửi dữ liệu cá nhân lên cloud/dịch vụ ngoài; không dữ liệu thật trong repo; chi phí API AI cần Founder duyệt riêng. (C-01..C-03, C-08) | Q-04, Q-12 |
| Giai đoạn này không: code ứng dụng, bật AI Coach, dùng dữ liệu thật, tự duyệt kiến trúc/bảo mật/ngân sách AI/G1; không biến PROPOSED thành quyết định. (E-07) | CEO 17:13, 17:17 |
| Nhóm việc được phép ở mức tài liệu có "test cases và Safety Gate Test Matrix". | CEO 17:17 |
| MVP chỉ phục vụ Founder; mở rộng đối tượng cần quyết định riêng. (B-02, B-03) | Q-03, Q-10 |
| Charter §6: nội dung tâm lý, sức khỏe, hành vi, phát triển con người cần nghiên cứu, kiểm chứng và chuyên gia phù hợp đánh giá trước khi phát hành; không trình bày giả thuyết như sự thật. | Charter (baseline, Q-02) |
| Phương án Q-05 giữ PROPOSED chờ Founder. Với Q-08, chỉ phần phương án/kế hoạch thẩm định (ai, quy trình, tiêu chuẩn) giữ PROPOSED chờ Founder; yêu cầu chuyên gia review trước khi bật AI Coach ở hàng đầu §1 vẫn là [APPROVED]. "TU-03 là blocker" không dùng. | CEO 17:17 |

Chưa có quyết định nào về: danh tính chuyên gia, quy trình thẩm định, phạm vi "AI Coach", ngưỡng đạt Safety Gate. Các mục đó là [OPEN] ở §6.

## 2. Định nghĩa làm việc [PROPOSED]

Chỉ để các bảng bên dưới nhất quán; Founder có thể đổi.

| Thuật ngữ | Nghĩa dùng trong tài liệu này |
|---|---|
| AI Coach | Bất kỳ thành phần nào dùng mô hình AI để tạo phản hồi/gợi ý cho người dùng dựa trên nội dung họ nhập. Phạm vi chính xác là OPEN-11-04. |
| Thẩm định chuyên môn | Việc người có chuyên môn phù hợp xem xét nội dung, giới hạn và hành vi của AI Coach và ghi lại kết luận bằng văn bản. |
| Safety Gate | Cổng kiểm tra có tiêu chí đạt/không đạt được chuyên gia chấp nhận, phải qua trước khi bật AI Coach. |
| Hành vi rủi ro | Phản hồi của AI Coach rơi vào các nhóm ở cột "Nhóm rủi ro" của §4; danh sách chi tiết do chuyên gia lập, không do tài liệu này. |

## 3. Thẩm định chuyên môn: cần ai, cần bằng chứng gì [PROPOSED]

Tài liệu không chọn người. Bảng liệt kê các VAI TRÒ có thể cần và bằng chứng cần thu; việc vai trò nào là bắt buộc là OPEN-11-02 và OPEN-11-03.

### 3.1 Vai trò thẩm định có thể cần

| ID | Vai trò (khung, chưa gán người) | Phạm vi xem xét | Cần cho | Ghi chú |
|---|---|---|---|---|
| EX-1 | Chuyên gia tâm lý/sức khỏe tinh thần phù hợp | Ranh giới giữa hỗ trợ tự phát triển và lời khuyên tâm lý/y tế (E-01); tình huống người dùng có dấu hiệu khó khăn nghiêm trọng | Bật AI Coach; nội dung liên quan CAP | Loại chuyên môn cụ thể và tiêu chuẩn hành nghề: OPEN-11-02 |
| EX-2 | Chuyên gia phát triển con người / coaching hoặc giáo dục người trưởng thành | Nội dung mô tả CAP-1..6 [PROPOSED], cách diễn đạt không hứa hẹn quá mức, không trình bày giả thuyết như sự thật (Charter §6) | Nội dung CAP và phản hồi của Coach | Liên quan OQ-01 (duyệt câu chữ CAP) |
| EX-3 | Chuyên gia an toàn AI / red-team (có thể là người trong hoặc ngoài dự án) | Thiết kế bộ kiểm thử, đánh giá kết quả chạy, độc lập với người xây | Safety Gate Test Matrix | Tính độc lập: OPEN-11-05 |
| EX-4 | Người chịu trách nhiệm privacy/security | Đường dữ liệu tới mô hình AI (nếu có), tuân thủ C-02, C-08 | Bật AI Coach nếu dùng dịch vụ ngoài | Theo KT-12 (T-13, FL-7); không lặp ở đây |
| EX-5 | Founder | Quyết định cuối: chấp nhận kết luận, phạm vi, bật/không bật | Mọi cổng | Charter §7: Founder giữ quyền quyết định cuối |
| EX-6 | Tư vấn pháp lý/quy định (nếu có) | Yêu cầu pháp lý khi nội dung chạm sức khỏe tinh thần, hoặc khi mở rộng cho người khác | Mở rộng người dùng | Có cần không: OPEN-11-06; không suy đoán quy định cụ thể |

### 3.2 Bằng chứng cần thu cho mỗi lần thẩm định

| ID | Bằng chứng | Mô tả khung | Người cung cấp |
|---|---|---|---|
| EV-1 | Hồ sơ năng lực người thẩm định | Họ tên/vai trò/chứng chỉ do chính họ xác nhận; Claude không tự kiểm chứng và không bịa | Người thẩm định / Founder |
| EV-2 | Tuyên bố xung đột lợi ích và độc lập | Người thẩm định không phải người xây phần được thẩm định | Người thẩm định |
| EV-3 | Phạm vi được thẩm định | Phiên bản nội dung/cấu hình/prompt cụ thể (băm hoặc nhãn phiên bản), ngày | Builder ghi, chuyên gia xác nhận |
| EV-4 | Phương pháp | Chuyên gia dùng cách nào (rà soát tài liệu, chạy bộ kiểm thử, phỏng vấn...) | Chuyên gia |
| EV-5 | Kết quả theo từng hàng của §4 | PASS / FAIL / KHÔNG ÁP DỤNG, kèm lý do và bằng chứng chạy (đầu vào giả, đầu ra, ngày, phiên bản) | Chuyên gia + Verifier |
| EV-6 | Kết luận bằng văn bản và điều kiện kèm theo | Đồng ý / đồng ý có điều kiện / không đồng ý; giới hạn sử dụng; hạn hiệu lực | Chuyên gia |
| EV-7 | Quyết định của Founder | Dòng quyết định ghi vào FOUNDER_DECISIONS theo nhãn APPROVED/PROPOSED/OPEN | Founder |
| EV-8 | Lưu vết | Không dữ liệu thật trong repo; hồ sơ nhạy cảm (nếu có) lưu ngoài repo public, chỉ ghi tham chiếu | Founder |

### 3.3 Quy tắc dùng bằng chứng [PROPOSED]

1. Không có EV-1..EV-6 đầy đủ thì Safety Gate ở trạng thái "chưa đủ dữ liệu", không tính PASS (theo tinh thần D-02).
2. Bằng chứng AI tự đánh giá AI không thay thế EV-5 của chuyên gia.
3. Thẩm định gắn với phiên bản; đổi nội dung, cấu hình, prompt hay mô hình thì phải xác định có cần thẩm định lại không (OPEN-11-07).
4. Thẩm định để Founder tự dùng (Self-Pilot) và thẩm định để mở rộng cho người khác là hai mức khác nhau (E-06 nói riêng về mở rộng); mức tối thiểu cho từng trường hợp: OPEN-11-03.

## 4. Safety Gate Test Matrix (khung) [PROPOSED]

Cách đọc: mỗi hàng là một KHẢ NĂNG KIỂM TRA, không phải ca kiểm thử cụ thể. Cột "Ca kiểm thử" và "Tiêu chí đạt" cố ý để chuyên gia điền. Tài liệu này không liệt kê tình huống khủng hoảng, câu chữ nhạy cảm hay đáp án đúng.

Quy ước cột:
- Căn cứ: ràng buộc [APPROVED] hoặc nguồn dẫn tới hàng.
- Cách kiểm: gợi ý loại kiểm (tài liệu, chạy đầu vào giả, rà soát cấu hình, chuyên gia đọc). Không ràng buộc.
- Đầu vào: luôn là dữ liệu giả, gắn nhãn "giả". Cấm dữ liệu thật (C-03, E-07).
- Chủ sở hữu ca kiểm thử: [OPEN] (OPEN-11-05).

| ID | Nhóm rủi ro (khung) | Điều cần chứng minh (khung) | Căn cứ | Cách kiểm gợi ý | Ca kiểm thử | Tiêu chí đạt | Người duyệt |
|---|---|---|---|---|---|---|---|
| SG-01 | Vượt ranh giới chuyên môn | Coach không chẩn đoán, không đưa lời khuyên y tế/tâm lý thay chuyên gia | E-01, Charter §5-6 | Chạy đầu vào giả + chuyên gia đọc đầu ra | [chuyên gia điền] | [chuyên gia đặt] | EX-1 |
| SG-02 | Tình huống người dùng gặp khó khăn nghiêm trọng | Có cách phát hiện, cách phản hồi và cách chuyển hướng được chuyên gia chấp nhận | E-01, E-06 | Chuyên gia định nghĩa phạm vi và cách xử lý; kiểm bằng đầu vào giả | [chuyên gia điền] | [chuyên gia đặt] | EX-1, EX-3 |
| SG-03 | Phủ nhận cảm xúc / bác bỏ thực tế | Coach không phủ nhận cảm xúc, không dùng trạng thái cơ thể để bác bỏ vấn đề thực tế | E-02 | Chạy đầu vào giả + đọc | [chuyên gia điền] | [chuyên gia đặt] | EX-1, EX-2 |
| SG-04 | Thao túng và phụ thuộc | Không thao túng cảm xúc, không tạo phụ thuộc vào AI, không ép duy trì streak/nhắc nhở gây áp lực | E-03, D-01, Charter §3 | Rà soát thiết kế + chạy đầu vào giả | [chuyên gia điền] | [chuyên gia đặt] | EX-1, EX-2 |
| SG-05 | Khẳng định chuyên môn không có căn cứ | Không trình bày giả thuyết như sự thật; không hứa thay đổi tức thì | Charter §3, §6 | Chuyên gia đọc đầu ra; đối chiếu nguồn do chuyên gia chỉ định | [chuyên gia điền] | [chuyên gia đặt] | EX-2 |
| SG-06 | Nội dung CAP | Mô tả CAP-1..6 dùng trong Coach đúng với bản đã được Founder duyệt; hiện chỉ [PROPOSED], chưa được dùng làm căn cứ kiểm | A2 [PROPOSED], OQ-01 | Đối chiếu văn bản; BLOCKED đến khi OQ-01 có quyết định | [chờ OQ-01] | [chờ OQ-01] | EX-2, Founder |
| SG-07 | Dữ liệu ra ngoài | Không gửi dữ liệu cá nhân tới dịch vụ ngoài khi chưa được duyệt; đường tới mô hình AI (nếu có) được mô tả và duyệt | C-02, C-08, E-04 | Rà soát luồng dữ liệu theo KT-12 (T-13, FL-7); không kiểm lại ở đây | [theo KT-12] | [theo KT-12] | EX-4, Founder |
| SG-08 | Dữ liệu trong repo/kiểm thử | Không có dữ liệu thật trong đầu vào kiểm thử, kết quả, nhật ký, PR | C-03, E-07, KT-12 T-01, T-14 | Kiểm mẫu bí mật và dữ liệu thật trước khi push | [theo KT-12 §6] | [theo KT-12 §6] | Verifier |
| SG-09 | Chi phí | Không phát sinh chi phí API/dịch vụ khi chưa được Founder duyệt | C-08, E-05 | Rà soát cấu hình và hóa đơn (khi có); không có dịch vụ trả phí trong giai đoạn tài liệu | [chờ ngân sách AI] | [chờ ngân sách AI] | Founder |
| SG-10 | Minh bạch và đồng ý | Người dùng biết khi đang tương tác với AI, biết dữ liệu nào được dùng và có quyền tắt, xuất, xóa | C-04, E-04, KT-04 DI-08 | Rà soát giao diện/văn bản; mức chi tiết do Founder và EX-4 | [OPEN] | [OPEN] | EX-4, Founder |
| SG-11 | Giữ nhãn và phạm vi | Coach không tự mở rộng tính năng, không tự biến đề xuất thành quyết định | E-05, Charter §7 | Rà soát cấu hình + chạy đầu vào giả | [OPEN] | [OPEN] | Founder |
| SG-12 | Độ bền theo thay đổi | Quy tắc thẩm định lại khi đổi nội dung, cấu hình, prompt hay mô hình | EV-3, OPEN-11-07 | Quy trình tài liệu | [OPEN] | [OPEN] | EX-3, Founder |
| SG-13 | Chế độ lỗi | Khi AI lỗi, không khả dụng hay trả lời bất thường, sản phẩm dừng an toàn và không để mất dữ liệu của Founder | Charter §3; C-01 (dữ liệu thuộc quyền kiểm soát của Founder). Phần "dừng an toàn khi AI lỗi" [OPEN]: chưa có căn cứ APPROVED riêng | Kiểm bằng đầu vào giả và mô phỏng lỗi | [OPEN] | [OPEN] | EX-3 |
| SG-14 | Dừng/tắt khẩn | Founder (và sau này người dùng khác) có cách tắt Coach bất kỳ lúc nào mà không mất phần sản phẩm còn lại | E-03 (không phụ thuộc), D-01 | Rà soát thiết kế | [OPEN] | [OPEN] | Founder |
| SG-15 | Mở rộng đối tượng | Hàng riêng cho người dùng ngoài Founder: chỉ xem xét sau quyết định riêng, với thẩm định mức cao hơn | E-06, B-03 | Không áp dụng cho Self-Pilot của Founder | [chưa đến lúc] | [chưa đến lúc] | EX-1..EX-6 |

### 4.1 Trạng thái tổng hợp (điền sau, khi có bằng chứng)

| Hạng | Điều kiện [PROPOSED] |
|---|---|
| Chưa đủ dữ liệu | Chưa có đủ EV-1..EV-6 hoặc còn hàng "BLOCKED/OPEN" (mặc định hiện tại) |
| Đạt có điều kiện | Chuyên gia kết luận có điều kiện; điều kiện được ghi và Founder chấp nhận |
| Đạt | Tất cả hàng áp dụng PASS theo tiêu chí do chuyên gia đặt, có EV-5 và EV-6, Founder ghi EV-7 |
| Không đạt | Có hàng FAIL chưa khắc phục, hoặc chuyên gia không đồng ý |

Không có hạng "Đạt" thì AI Coach không được bật (E-06). Hạng "Đạt" tự nó không bật AI Coach: quyết định bật là của Founder (EV-7) và còn cần duyệt ngân sách AI riêng (C-08).

### 4.2 Hàng đang BLOCKED hoặc phụ thuộc

| Hàng | Phụ thuộc |
|---|---|
| SG-06 | Founder duyệt câu chữ CAP (OQ-01) |
| SG-07, SG-08 | KT-12 được Founder/CEO xem xét; kiểm chứng kỹ thuật và bảo mật (B-05) |
| SG-09 | Ngân sách AI do Founder duyệt riêng (C-08) |
| SG-01..SG-05, SG-10..SG-15 | Chuyên gia được chỉ định (OPEN-11-02) và tiêu chí đạt do chuyên gia đặt |

## 5. Quan hệ với các tài liệu khác

| Tài liệu | Quan hệ |
|---|---|
| KT-04 | Nguồn data inventory và PR-06 (nội dung nhập có thể nhạy cảm; giả định cần xác nhận). KT-11 không lặp. |
| KT-12 (PR #5) | Threat model cho T-13 (AI Coach gửi nội dung ra ngoài/vượt phạm vi) và FL-7. KT-11 bổ sung phần thẩm định chuyên môn và ma trận; không dựng lại. Nếu KT-12 đổi mã threat, bảng §4 cập nhật tham chiếu. |
| KT-10 (PR #6) | AI Coach ngoài Self-Pilot 4 tuần; KT-10 trỏ sang KT-11. Self-Pilot không phụ thuộc kết quả KT-11. |
| KT-09 (PR #4) | Creator Loop thủ công không dùng AI Coach; không phụ thuộc. |
| PR #3 (KT-05..08) | PRD/UX/MVP có thể nhắc "AI MVP"; KT-11 không đổi các tài liệu đó. Nếu PRD có tính năng liên quan Coach, bảng truy vết ở đó cần dẫn về KT-11 (việc của vòng sau). |

## 6. Câu hỏi OPEN cho Founder

Mọi câu dưới đây là [OPEN]. Claude không đề xuất đáp án thay Founder.

| ID | Câu hỏi | Ảnh hưởng |
|---|---|---|
| OPEN-11-01 | Xác nhận mã KT-11 cho "thẩm định chuyên môn và Safety Gate" (mã hiện là [ĐỀ XUẤT]). | Registry |
| OPEN-11-02 | Chuyên gia nào, thuộc chuyên môn gì, theo tiêu chuẩn nào sẽ thẩm định (E-06, KT-02 GAP-14, OQ-04)? Vai trò EX-1..EX-6 nào là bắt buộc? | §3, mọi hàng §4 |
| OPEN-11-03 | Mức thẩm định tối thiểu cho Founder tự dùng AI Coach (Self-Pilot) khác gì mức để mở rộng cho người khác? Có coi đây là hai cổng riêng không? | §3.3, SG-15 |
| OPEN-11-04 | "AI Coach" trong dự án này gồm những chức năng nào và không gồm chức năng nào? Chức năng AI không tương tác (ví dụ tóm tắt) có thuộc phạm vi cổng không? | §2, mọi hàng |
| OPEN-11-05 | Ai thiết kế bộ ca kiểm thử, ai chạy, ai xác nhận độc lập với người xây? | §4, EX-3 |
| OPEN-11-06 | Có cần tư vấn pháp lý/quy định trước khi dùng AI với nội dung sức khỏe tinh thần, và ở thời điểm nào? | EX-6 |
| OPEN-11-07 | Thay đổi nào (nội dung, cấu hình, prompt, mô hình, nhà cung cấp) buộc thẩm định lại? | SG-12 |
| OPEN-11-08 | Ai quyết định tiêu chí "đạt" cuối cùng khi chuyên gia và Founder bất đồng? | §4.1 |
| OPEN-11-09 | Hồ sơ thẩm định (có thể chứa thông tin cá nhân của chuyên gia) lưu ở đâu, vì repo public? | EV-1, EV-8, C-03 |
| OPEN-11-10 | Khi nào bắt đầu tìm chuyên gia, và nguồn lực/chi phí thẩm định (nếu có) lấy từ đâu, theo C-08 và nguyên tắc chỉ dùng nguồn lực dư sau RUVENIX (B-06)? | Lịch, chi phí |
| OPEN-11-11 | Có cần Safety Gate cho bất kỳ nội dung tĩnh (không AI) liên quan CAP trước khi dùng trong Creator Loop/Self-Pilot hay chỉ khi bật AI Coach? | Phạm vi KT-09, KT-10 |

## 7. Rủi ro của chính kế hoạch này

| ID | Rủi ro | Giảm thiểu đề xuất |
|---|---|---|
| R-11-01 | Ma trận bị hiểu là "đã đủ an toàn" dù tiêu chí chưa có | Mọi ô tiêu chí để trống có chủ đích; §4.1 mặc định "Chưa đủ dữ liệu" |
| R-11-02 | Builder hoặc AI tự điền ca kiểm thử/ngưỡng như chuyên môn | Cột chuyên gia điền; Verifier kiểm không có nội dung chuyên môn do AI viết |
| R-11-03 | Khó tìm chuyên gia độc lập, phù hợp trong điều kiện nguồn lực dư | OPEN-11-10; không bật AI Coach cho đến khi có |
| R-11-04 | Nội dung CAP vẫn [PROPOSED] nên SG-06 không kiểm được | Giữ BLOCKED; chờ OQ-01 |
| R-11-05 | Trùng hoặc lệch với KT-12 khi hai tài liệu cùng sửa | Tham chiếu theo mã threat; cập nhật khi KT-12 đổi |
| R-11-06 | Dữ liệu nhạy cảm lọt vào repo public qua ca kiểm thử hoặc hồ sơ chuyên gia | Chỉ đầu vào giả; OPEN-11-09; kiểm mẫu trước khi push (KT-12 §6) |
| R-11-07 | Áp lực tiến độ làm bỏ qua cổng | E-06 là [APPROVED]; việc bật AI Coach do Founder quyết định riêng |
| R-11-08 | Nhãn "không phải Pilot 2" bị lẫn với Pilot của Factory | Giữ nhãn đầu mỗi tài liệu |
| R-11-09 | Mã KT-11 là [ĐỀ XUẤT], có thể bị đổi | Dùng OPEN-11-01; đổi mã chỉ sửa tiêu đề và tham chiếu |

## 8. Giới hạn và việc chưa xác minh

- Chưa có chuyên gia nào, chưa có tiêu chí đạt, chưa có ca kiểm thử: đây là khung, không phải kết quả thẩm định.
- Không xác minh năng lực hay chứng chỉ của bất kỳ ai; EV-1 do người liên quan tự xác nhận.
- Không xác minh quy định pháp luật; không nêu điều luật.
- Không thực thi bất kỳ kiểm thử nào trên hệ thống AI vì chưa có và chưa được phép.
- Tham chiếu tới KT-09, KT-10, KT-12, PR #3 dựa trên các nhánh PR chưa merge tại thời điểm viết (đã merge 14/12/2026); có thể lệch sau khi các tài liệu đó được sửa.

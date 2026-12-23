# KT-10 Kế hoạch Self-Pilot ứng dụng 4 tuần (đề xuất, chưa được phép bắt đầu)

> Preparation workstream – not Pilot 2 · Mã KT-10 là [ĐỀ XUẤT], chờ Founder xác nhận (OPEN-10-01) · Chỉ tài liệu; không code, không AI Coach, không dữ liệu thật trong repo · Toàn bộ nội dung là [PROPOSED] trừ các dòng trích [APPROVED] ở §1.

Nhãn: [APPROVED] = Founder/CEO đã duyệt; [PROPOSED] = soạn thảo, chưa là quyết định; [OPEN] = cần Founder trả lời; UNKNOWN = không có trong nguồn, không được tự điền.

## 0. Phạm vi, phụ thuộc, tránh trùng lặp

| Hạng mục | Nội dung |
|---|---|
| Mục đích | Chuẩn bị (không kích hoạt) giai đoạn 4 của cấu trúc 6 tuần Q-05: Self-Pilot ứng dụng 4 tuần. Đây là tài liệu kế hoạch để Founder duyệt; không phải lệnh bắt đầu. |
| depends_on | KT-01, KT-02 (đã trên `main` qua PR #2): Known-Info, gap log, nguồn. |
| Liên quan (chưa merge tại thời điểm soạn; đã merge 14/12/2026) | PR #3 (KT-05..08: PRD, UX, `KT-08_prototype_prep.md` §3–§5), PR #4 (KT-09: giai đoạn thủ công 14 ngày), PR #5 (KT-12: data flow, threat model, privacy). Chỉ tham chiếu, không sao chép; ID `C-xx`, `E-xx`, `D-xx` và câu hỏi mở `OQ-xx` lấy từ `docs/source/FOUNDER_DECISIONS.md` của PR #3 (`F-xx` ở PRD §6 là ID tính năng, không phải câu hỏi mở); ID `V-xx`, `O-xx` và `T-xx` (mối đe dọa) từ KT-12; `OPEN-09-xx` và `T-01..T-06` (biểu mẫu, dùng kèm tiền tố "KT-09 T-xx") từ KT-09. Khi viết `T-xx`, luôn ghi kèm nguồn (KT-09 hoặc KT-12). Nếu các tài liệu đó đổi ID, tài liệu này cần cập nhật. |
| Không lặp lại | Câu hỏi học được (KT-08 §4); khung và biểu mẫu thử nghiệm thủ công (KT-09); tiêu chí kiểm chứng kỹ thuật/bảo mật V-01..V-08 (KT-12 §5). KT-10 chỉ thêm: điều kiện vào (gate), khung 4 tuần, quy tắc vận hành, kiểm soát áp lực/an toàn, đọc kết quả, kết thúc/dừng. |
| Ngoài phạm vi | Chọn công nghệ/hosting/đồng bộ, thiết kế kiến trúc, code, AI Coach, nội dung chuyên môn tâm lý/y tế, chỉ số cụ thể, người dùng khác. |
| Không dùng | Mã TU của English Teacher (cấm theo CEO 17:17). Dependency gate được mô tả bằng lời. |

## 1. Căn cứ [APPROVED] (trích; riêng hàng Q-05 là tóm lược theo CEO 17:17, B-07a, vẫn [PROPOSED] ở phần chi tiết)

| Căn cứ | Nội dung | Nguồn |
|---|---|---|
| Cấu trúc 6 tuần | 2 tuần Creator Loop thủ công, rồi 4 tuần Self-Pilot ứng dụng, chỉ bắt đầu sau khi bước đầu và các approval gate liên quan được thông qua. Không ép đủ 7 bước hay ghi chép hằng ngày. Thiếu dữ liệu = "chưa đủ dữ liệu", không tự kết luận thất bại. | Q-05 (CEO 17:13) – tóm lược theo 17:17, B-07a; không dùng mã TU; phần chi tiết vẫn [PROPOSED] |
| Người dùng | Chỉ Founder; không tài khoản, đăng nhập, thu phí, phát hành; mở rộng cần quyết định riêng. | Q-03, Q-10 |
| Dữ liệu | Local-first; không tự gửi dữ liệu cá nhân lên cloud/dịch vụ ngoài; không đưa dữ liệu thật vào repo; Founder có quyền xuất và xóa; đồng bộ, backup, encryption, recovery phải được thiết kế và kiểm chứng trước khi duyệt kiến trúc; không mặc định một thiết bị là nơi lưu cuối. | Q-04 |
| Nền tảng | Ưu tiên PWA, mobile-first; chưa duyệt công nghệ lưu trữ, hosting, VPN, đồng bộ cho đến khi kiểm chứng kỹ thuật và bảo mật xong. | Q-11 |
| Chi phí | Không chi phí định kỳ trong Self-Pilot; API AI, hosting, dịch vụ ngoài cần Founder duyệt riêng trước khi dùng. | Q-12 |
| Điều cấm | Không chẩn đoán/lời khuyên y tế-tâm lý thay chuyên gia; không phủ nhận cảm xúc; không thao túng, không tạo phụ thuộc AI, không ép streak; không tự mở rộng tính năng. | Q-06 |
| Chỉ số | Không KPI cứng; có chỉ số quan sát và bằng chứng hành vi nhưng không thành áp lực. | Q-07 |
| Chuyên gia | Chuyên gia review nội dung và Safety Gate trước khi bật AI Coach; thẩm định bắt buộc trước khi mở rộng cho người dùng khác. | Q-08 |
| Nguồn lực | Chỉ dùng nguồn lực dư sau RUVENIX; không deadline cứng. | Q-13 |
| Giai đoạn hiện tại | Không code ứng dụng, không bật AI Coach, không dữ liệu thật, không tự duyệt kiến trúc/bảo mật/ngân sách AI/G1. | CEO 17:13, 17:17 |
| Nhãn | Giữ "Preparation workstream – not Pilot 2"; Self-Pilot của sản phẩm khác Pilot của Factory. | CEO 17:17 |

## 2. Điều kiện vào (gate) [PROPOSED]

Self-Pilot ứng dụng KHÔNG được bắt đầu cho đến khi mọi gate dưới đây do Founder/CEO xác nhận. Tài liệu này không tự đánh dấu gate nào là đạt, và không ai/AI nào tự duyệt thay.

| ID | Gate | Căn cứ | Tình trạng |
|---|---|---|---|
| G-SP-1 | Giai đoạn thủ công 14 ngày đã chạy và Founder tự viết kết luận giữ/sửa/bỏ (KT-09 T-05, T-06) | Q-05 | [OPEN] chưa chạy |
| G-SP-2 | Founder quyết định rõ ràng chuyển sang giai đoạn ứng dụng, theo tiêu chí và quy trình do Founder xác định (KT-09 OPEN-09-07) | Q-05 | [OPEN] |
| G-SP-3 | Founder duyệt PRD và danh sách tính năng Core MVP, chọn phương án MVP (PR #3: tính năng Core MVP ở PRD §6; phương án MVP: OQ-02) | Q-03 | [OPEN] |
| G-SP-4 | Kiểm chứng kỹ thuật và bảo mật xong (KT-12 V-01..V-08) và Founder/CEO duyệt kiến trúc, lưu trữ, đồng bộ, backup, encryption, recovery | Q-04, Q-11, C-05 | [OPEN] chưa thực hiện |
| G-SP-5 | Thử khôi phục dữ liệu thành công trên dữ liệu giả, kể cả thiết bị thứ hai (KT-12 V-03) | C-05, C-06 | [OPEN] |
| G-SP-6 | Founder duyệt chi phí bằng 0 hoặc duyệt riêng từng khoản (hosting, dịch vụ ngoài) | Q-12 | [OPEN] |
| G-SP-7 | Founder duyệt chỉ số quan sát phi áp lực, ở dạng không biến thành KPI (OQ-06) | Q-07 | [OPEN] |
| G-SP-8 | Nguồn lực: sau RUVENIX, Founder chọn ngày bắt đầu; không deadline | Q-13 | [OPEN] |
| G-SP-9 | Nếu giao diện hoặc nội dung có chữ mang tính chuyên môn: chuyên gia phù hợp đã review (OQ-04 chưa xác định) | Q-08, E-06 | [OPEN]; nếu Founder quyết giữ ứng dụng không có chữ chuyên môn thì ghi rõ quyết định này |
| G-SP-10 | Xây dựng ứng dụng (code) được cho phép bằng quyết định riêng; hiện bị cấm | CEO 17:13, 17:17 | [OPEN]; ngoài phạm vi tài liệu |

Hệ quả: nếu bất kỳ gate nào chưa đạt, Self-Pilot ứng dụng không bắt đầu; đây là trạng thái bình thường, không phải thất bại (Q-13, D-02).

AI Coach: KHÔNG thuộc Self-Pilot ứng dụng 4 tuần theo kế hoạch này. Chỉ được bật sau khi chuyên gia thẩm định và Safety Gate đạt (E-06), cùng duyệt ngân sách AI riêng (Q-12). Kế hoạch Safety Gate và thẩm định là mã đề xuất KT-11, tài liệu riêng, không nhắc lại ở đây.

## 3. Điều kiện sản phẩm thử nghiệm [PROPOSED]

Mô tả đặc điểm cần có của bản dùng thử, không phải thiết kế:

- Chỉ chứa các tính năng Founder đã duyệt từ PRD (PR #3 §6, hiện [PROPOSED]); không thêm tính năng trong kỳ thử (E-05).
- Không nhắc nhở, thông báo đẩy, điểm số, streak, huy hiệu, so sánh (E-03, D-01). Nếu Founder muốn nhắc nhở: câu hỏi riêng, mặc định không.
- Không chữ chẩn đoán, phán đoán, lời khuyên tâm lý/y tế (E-01, E-02).
- Dùng được offline, trên điện thoại và máy tính (Q-11); không gửi dữ liệu ra ngoài (C-02; KT-12 V-01).
- Xuất và xóa dữ liệu hoạt động (C-04; KT-12 V-02, V-04).
- Dữ liệu thật của Founder chỉ ở thiết bị/tệp Founder giữ, không bao giờ vào repo, issue, PR, chat (C-03).
- Đồng bộ/backup: dùng phương án Founder đã duyệt ở G-SP-4, không phương án mặc định (C-06).

## 4. Khung 4 tuần [PROPOSED]

Khung tùy chọn, không phải lịch bắt buộc. 28 ngày theo lịch. Ngày không dùng là ngày không có dữ liệu, không phải ngày lỗi.

| Giai đoạn | Thời gian | Việc của Founder (đều tùy chọn) | Ghi chú |
|---|---|---|---|
| Khởi động | Trước ngày 1 | Xác nhận gate (§2); cài đặt thiết bị; thử xuất/khôi phục với dữ liệu giả; đọc quy tắc dừng (§7) | Không tính vào 28 ngày |
| Tuần 1 | Ngày 1–7 | Dùng khi muốn. Quan sát sự tiện/khó chịu | Làm quen, ít kỳ vọng |
| Tuần 2 | Ngày 8–14 | Dùng khi muốn. Tùy chọn: kiểm tra nhanh giữa kỳ (mẫu cần Founder duyệt) | Có thể bỏ qua |
| Tuần 3 | Ngày 15–21 | Dùng khi muốn; thử xuất một bản backup và khôi phục thử | Nếu Founder không muốn, ghi "bỏ qua" |
| Tuần 4 | Ngày 22–28 | Dùng khi muốn; chuẩn bị tự đánh giá | |
| Kết thúc | Ngày 28 hoặc sau | Tự đánh giá cuối giai đoạn; viết giữ/sửa/bỏ (Charter §9) | Không ràng buộc đúng ngày (Q-13) |

Không ép đủ 7 bước hay ghi chép hằng ngày (Q-05). Định nghĩa "7 bước": UNKNOWN (OQ-03 OPEN); kế hoạch không đặt tên bước.

## 5. Ghi nhận bằng chứng và dữ liệu [PROPOSED]

- Bằng chứng của Self-Pilot là ghi chép quan sát do Founder tự viết; không telemetry, không analytics tự động (KT-12 DF-D8).
- Dữ liệu thật ở ngoài repo. Chỉ kết luận tổng hợp không nhận dạng được, do Founder đồng ý, mới vào repo (nguyên tắc [PROPOSED]; xem KT-09 OPEN-09-04).
- Claude/AI không đọc dữ liệu thật của Founder nếu Founder chưa đồng ý rõ cho mục đích đó (C-07, E-04).
- Ghi nhận ba mức: có dữ liệu quan sát được; chưa đủ dữ liệu; không có dữ liệu. Cả ba là kết quả hợp lệ.
- Nhật ký điều chỉnh: mọi thay đổi khung/ứng dụng trong kỳ do Founder quyết định và ghi lại; thay đổi theo hướng tăng ép buộc không được phép.

## 6. Cách đọc kết quả [PROPOSED]

1. Không KPI, ngưỡng đạt/rớt hay điểm số (D-01). Chỉ số quan sát cụ thể: [OPEN] (OQ-06).
2. Câu hỏi học được dùng lại KT-08 §4 (nguyên [PROPOSED]); KT-10 không thêm câu hỏi chuyên môn.
3. Thêm một nhóm câu hỏi riêng cho giai đoạn ứng dụng, ở dạng quan sát: ứng dụng có thật sự dễ dùng hơn bản thủ công không; phần nào của ứng dụng gây ma sát; việc xuất/khôi phục có làm Founder yên tâm hay lo lắng; có cảm giác bị theo dõi hoặc bị ép không. Nhóm này là [PROPOSED], Founder duyệt hoặc sửa (OPEN-10-04).
4. Kết quả cuối là danh sách giữ / sửa / bỏ do Founder tự viết (Charter §9); Claude không viết kết luận thay Founder.
5. Thiếu dữ liệu = "chưa đủ dữ liệu", không kết luận thất bại (D-02). Không dùng kết quả để tuyên bố giá trị với người khác.
6. Bằng chứng từ một người dùng không thể khái quát hóa; mọi mở rộng đối tượng cần quyết định và thẩm định riêng (Q-10, Q-08).

## 7. Quy tắc dừng, an toàn, kiểm soát áp lực [PROPOSED]

- Founder tạm dừng hoặc dừng bất kỳ lúc nào, không cần lý do, không bị coi là thất bại (Q-05, E-03).
- Tín hiệu dừng gợi ý (Founder tự nhận biết, không đo tự động): cảm giác bị ép, lo âu tăng khi dùng, né tránh ứng dụng, dùng ứng dụng thay cho việc cần hỗ trợ thật. Ghi vào nhật ký điều chỉnh và xem là dữ liệu quan sát.
- Ứng dụng không thay thế tư vấn chuyên môn (E-01). Quy trình chuyển tiếp khi Founder gặp vấn đề vượt phạm vi một công cụ ghi chép: UNKNOWN, thuộc chuyên gia/quy trình chưa xác định (OQ-04 OPEN); tài liệu này không tự soạn, và không soạn chữ hỗ trợ khủng hoảng.
- Sự cố dữ liệu (mất dữ liệu, lỗi xuất/khôi phục, nghi lộ dữ liệu): dừng dùng bản ứng dụng, giữ bản sao hiện có, quay lại khung thủ công nếu Founder muốn; ghi nhận, không che giấu. Quy trình chi tiết gắn với phương án backup được duyệt ở G-SP-4.
- Nếu nghi dữ liệu thật vào repo công khai: coi như đã lộ; thu hồi/xóa phía nguồn; báo CEO; viết lại lịch sử cần quyết định riêng (KT-12 §6).
- Mọi thay đổi phạm vi trong kỳ (thêm tính năng, dịch vụ ngoài, chi phí) cần Founder duyệt riêng; không tự mở rộng (E-05).
- Ưu tiên RUVENIX: nếu Self-Pilot xung đột nguồn lực với RUVENIX, tạm dừng Self-Pilot (B-06, Q-13).

## 8. Kết thúc kỳ thử và bước tiếp theo [PROPOSED]

Đầu ra mong muốn: một trang tự đánh giá và danh sách giữ / sửa / bỏ do Founder viết; không báo cáo thành công/thất bại. Các quyết định sau kỳ thử (tiếp tục, sửa, dừng, mở rộng đối tượng, bật AI Coach) đều thuộc Founder/CEO và cần quyết định riêng; tài liệu này không tự đề xuất đáp án.

## 9. Rủi ro và dependency

| ID | Rủi ro / dependency | Xử lý trong tài liệu |
|---|---|---|
| R-01 | Xây hoặc dùng ứng dụng khi giá trị Creator Loop chưa kiểm chứng | G-SP-1, G-SP-2 |
| R-02 | Mất dữ liệu cục bộ | G-SP-4, G-SP-5; §7 |
| R-03 | Founder cảm thấy bị ép hoặc bị theo dõi | §3, §7; không streak/nhắc nhở/telemetry |
| R-04 | Kết luận sớm từ ít dữ liệu | §6 mục 5 |
| R-05 | Dữ liệu thật vào repo công khai (repo hiện public, Readiness Report ghi private) | §5, §7; KT-12 O-06 |
| R-06 | Chuyên gia thẩm định chưa xác định | G-SP-9; OQ-04 |
| R-07 | Định nghĩa "7 bước" thiếu | OQ-03; không suy diễn |
| R-08 | Phụ thuộc PR #3, #4, #5 (đã Verifier PASS và merge 14/12/2026); ID tham chiếu có thể đổi khi tài liệu được sửa | §0 |
| R-09 | Kế hoạch bị đọc như cho phép bắt đầu hoặc bắt đầu code | Nhãn đầu tài liệu; §2 |
| R-10 | Giai đoạn thủ công cho thấy giá trị thấp, nhưng kế hoạch ứng dụng vẫn bị tiếp tục theo quán tính | G-SP-2: quyết định rõ ràng của Founder; "dừng/sửa" là kết quả hợp lệ |

## 10. Truy vết

| Mục KT-10 | Căn cứ |
|---|---|
| §2 Gate | Q-05, Q-04, Q-11, Q-12, Q-13, E-06, C-05, CEO 17:13/17:17 |
| §3 Sản phẩm thử nghiệm | Q-03, Q-04, Q-06, Q-11, E-01..E-05 |
| §4 Khung 4 tuần | Q-05, Q-13, E-03 |
| §5, §6 | Q-04, Q-05, Q-07, D-01, D-02, Charter §4.3, §9 |
| §7 | Q-06, Q-08, Charter §5, §6 |
| Charter | §4.1 Self-Pilot First, §4.3 Evidence-based, §4.4 Cost-conscious, §9 Tiêu chí thành công |

## 11. Câu hỏi OPEN dành cho Founder

| ID | Câu hỏi | Nhãn |
|---|---|---|
| OPEN-10-01 | Xác nhận mã KT-10 cho Self-Pilot ứng dụng 4 tuần (trùng OQ-09)? | [OPEN] |
| OPEN-10-02 | Duyệt danh sách gate G-SP-1..G-SP-10: thêm, bớt, ai là người xác nhận từng gate (Founder hay CEO)? | [OPEN] |
| OPEN-10-03 | Duyệt khung 28 ngày liên tiếp (§4), hay độ dài/khung khác? | [OPEN] |
| OPEN-10-04 | Duyệt hoặc sửa nhóm câu hỏi học được riêng cho giai đoạn ứng dụng (§6 mục 3)? | [OPEN] |
| OPEN-10-05 | Tiêu chí và quy trình quyết định chuyển từ thủ công sang ứng dụng (trùng OPEN-09-07), do ai? | [OPEN] |
| OPEN-10-06 | Có cho phép Self-Pilot ứng dụng chạy mà không có chữ chuyên môn nào và không có chuyên gia thẩm định (G-SP-9), hay chờ OQ-04? | [OPEN] |
| OPEN-10-07 | Ai và khi nào cho phép bắt đầu xây ứng dụng (G-SP-10), vì hiện bị cấm? | [OPEN] |
| OPEN-10-08 | Quy trình chuyển tiếp khi Founder gặp vấn đề vượt phạm vi (§7), do chuyên gia nào soạn (OQ-04)? | [OPEN] |

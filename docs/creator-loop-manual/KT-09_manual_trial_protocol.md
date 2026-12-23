# KT-09 Quy trình thử nghiệm Creator Loop thủ công 14 ngày

> Preparation workstream – not Pilot 2 · Mã KT-09 là [PROPOSED] (đề xuất, chờ Founder xác nhận, xem OPEN-09-01) · Chỉ tài liệu; không code, không AI Coach, không dữ liệu thật trong repo

Nhãn: [APPROVED] = Founder/CEO đã duyệt; [PROPOSED] = soạn thảo, chưa là quyết định; [OPEN] = cần Founder trả lời; UNKNOWN = không có trong nguồn, không được tự điền.

Tài liệu này không lặp lại nội dung đã có trong PR #3 của repo (KT-05..08: `docs/requirements/KT-05_mvp_options.md`, `docs/prd/KT-06_PRD.md`, `docs/ux/KT-07_ux_journey.md`, `docs/prototype-prep/KT-08_prototype_prep.md`; PR chưa merge tại thời điểm soạn; đã merge vào `main` ngày 14/12/2026). Phần KT-08 §2–§4 chỉ nêu bộ công cụ ở mức mô tả; KT-09 bổ sung quy trình vận hành, biểu mẫu rỗng (file `KT-09_blank_templates.md`), điều kiện vào/ra và cách ghi nhận kết quả. Mã `OQ-xx` bên dưới là câu hỏi mở trong `FOUNDER_DECISIONS.md` (từ PR #3, nay trên `main`) (`F-01..F-08` trong PRD là ID tính năng, không phải câu hỏi mở); mã `OPEN-09-xx` là câu hỏi mới của KT-09.

## 1. Căn cứ [APPROVED] (không diễn giải thêm; ngoại lệ: Q-05 xem dòng "Cấu trúc thử nghiệm")

| Căn cứ | Nội dung | Nguồn |
|---|---|---|
| Cấu trúc thử nghiệm | 2 tuần kiểm chứng Creator Loop thủ công, sau đó 4 tuần Self-Pilot ứng dụng, chỉ bắt đầu sau khi bước đầu và các approval gate liên quan được thông qua. Không ép hoàn thành đủ 7 bước hoặc ghi chép hằng ngày. Thiếu dữ liệu = "chưa đủ dữ liệu", không tự kết luận thất bại. | Q-05 (CEO 17:13). Nhãn đúng: [PROPOSED], giữ PROPOSED chờ Founder theo chỉ thị CEO 17:17; không phải [APPROVED] |
| Chỉ Founder | Không tài khoản, không người dùng khác. | Q-03, Q-10 |
| Local-first | Dữ liệu thuộc Founder; không tự gửi lên cloud/dịch vụ ngoài; không đưa dữ liệu thật vào repository (repo này công khai); Founder có quyền xuất và xóa. | Q-04 |
| Điều cấm | Không chẩn đoán/lời khuyên y tế-tâm lý thay chuyên gia; không phủ nhận cảm xúc; không thao túng, không tạo phụ thuộc AI, không ép streak; không dùng dữ liệu ngoài mục đích đã đồng ý; không chi phí/dịch vụ trả phí khi chưa duyệt. | Q-06 |
| Chỉ số | Không KPI cứng; có chỉ số quan sát và bằng chứng hành vi nhưng không thành áp lực. | Q-07 |
| Nguồn lực | Chỉ dùng nguồn lực dư sau RUVENIX; không deadline cứng. | Q-13 |
| Mã công việc | Cấm dùng mã TU của English Teacher; Creator Loop thủ công chưa có mã KT được duyệt, KT-09 là đề xuất. | CEO 17:17 |
| Nhãn | Giữ "not Pilot 2". | CEO 17:17 (Q-09 thay thế) |

## 2. Giới hạn của tài liệu này
- Định nghĩa "7 bước" Creator Loop: UNKNOWN (OQ-03 [OPEN]). Tài liệu này không đặt tên, không đếm, không sắp xếp bước. Mọi chỗ cần bước đều dùng chỗ trống "Bước do Founder cung cấp".
- Không soạn câu hỏi gợi mở, bài tập, lời nhắc, hay chữ hướng dẫn mang tính tâm lý/phát triển bản thân. Mọi chữ như vậy phải do Founder cung cấp và, khi thuộc lĩnh vực chuyên môn, qua chuyên gia (Charter §6, E-06; chuyên gia chưa xác định, OQ-04 [OPEN]).
- Mô tả CAP-1..6 vẫn [PROPOSED] (A2); tài liệu này chỉ dùng tên năng lực khi Founder chọn gắn, không thêm mô tả.

## 3. Điều kiện bắt đầu [PROPOSED]
Danh sách đối chiếu trước ngày bắt đầu; chưa mục nào được tự coi là đạt.

| ID | Điều kiện | Tình trạng |
|---|---|---|
| ENT-01 | Founder xác nhận mã/nhãn của giai đoạn thủ công (KT-09) và cho phép bắt đầu | [OPEN] |
| ENT-02 | Founder cung cấp định nghĩa các bước Creator Loop (OQ-03), hoặc quyết định thử với khung rỗng, mỗi bước tự đặt tên (xem OPEN-09-03) | [OPEN] |
| ENT-03 | Founder chọn nơi lưu bản ghi thật ngoài repo (giấy hoặc tệp riêng) và tự chịu trách nhiệm giữ; không có bản ghi thật trong repo hay issue/PR | [OPEN] (nguyên tắc C-03 là [APPROVED]; nơi lưu cụ thể chưa chọn) |
| ENT-04 | Founder xác nhận không dùng AI/dịch vụ ngoài để xử lý bản ghi trong giai đoạn thủ công (khớp C-02, E-05) | [OPEN] |
| ENT-05 | Founder chọn ngày bắt đầu; không deadline cứng (Q-13) | [OPEN] |
| ENT-06 | Founder đã đọc quy tắc dừng ở §7 và biết quyền dừng bất kỳ lúc nào | [PROPOSED] |

## 4. Khung 14 ngày [PROPOSED]
14 ngày liên tiếp theo lịch, tương ứng "2 tuần" của Q-05. Cấu trúc chỉ là khung tùy chọn, không phải lịch bắt buộc.

| Giai đoạn | Ngày | Việc của Founder (đều tùy chọn) | Ghi chú |
|---|---|---|---|
| Khởi động | Ngày 0 (trước ngày 1) | Chuẩn bị nơi lưu ngoài repo; đọc §7; đặt ngày bắt đầu | Hoàn thành ENT-01..06 |
| Tuần 1 | Ngày 1–7 | Dùng biểu mẫu T-01 (ghi một mục) khi muốn; không cần mỗi ngày | Ngày không ghi là ngày không có dữ liệu, không phải ngày lỗi |
| Giữa kỳ | Ngày 7 hoặc 8 | Tùy chọn: điền biểu mẫu T-03 (xem nhanh giữa kỳ) | Có thể bỏ qua |
| Tuần 2 | Ngày 8–14 | Tiếp tục như tuần 1; có thể sửa khung nếu thấy không hợp (ghi lại bằng T-04) | Sửa khung là dữ liệu quan sát, không phải thất bại |
| Kết thúc | Ngày 14 hoặc sau | Điền biểu mẫu T-05 (tự đánh giá cuối giai đoạn) và T-06 (đối chiếu cổng) | Không ràng buộc phải làm đúng ngày 14 (Q-13) |

Không có: nhắc nhở tự động, chấm điểm, huy hiệu, chuỗi ngày liên tục, so sánh với người khác (E-03).

## 5. Ghi nhận và xử lý dữ liệu [PROPOSED]
- Bản ghi thật (nội dung Founder viết) nằm ngoài repo, ngoài issue, ngoài PR, ngoài mô tả commit (C-03).
- Chỉ thông tin đã tổng hợp, không nhận dạng được và do Founder đồng ý đưa vào mới được ghi vào repo, ví dụ kết luận giữ/sửa/bỏ ở dạng một dòng. Nguyên tắc "tổng hợp được phép vào repo" là [PROPOSED]; cần Founder xác nhận (OPEN-09-04).
- Không chụp ảnh/màn hình bản ghi thật gửi qua dịch vụ ngoài, nhờ AI tóm tắt, hoặc đồng bộ tự động trong giai đoạn này (C-02).
- Cách xuất/xóa: giai đoạn thủ công là giấy hoặc tệp của Founder, nên quyền xuất/xóa do Founder tự thực hiện (C-04). Sao lưu bản ghi thật trong giai đoạn thủ công: [OPEN] (OPEN-09-05); không mặc định một thiết bị là nơi lưu cuối (C-06).
- Việc Claude/AI đọc bản ghi thật: không được thực hiện nếu Founder chưa đồng ý rõ cho mục đích đó (C-07).

## 6. Cách đọc kết quả [PROPOSED]
Nguyên tắc theo Q-05 và Q-07; không đặt ngưỡng số.
1. Không có KPI, ngưỡng đạt/rớt, hay điểm số.
2. Ghi nhận theo ba mức bằng chứng: có dữ liệu quan sát được; chưa đủ dữ liệu; không có dữ liệu. "Chưa đủ dữ liệu" là kết quả hợp lệ và không được diễn giải là thất bại.
3. Câu hỏi học được dùng lại các câu của `KT-08_prototype_prep.md` §4 (nguyên là [PROPOSED]); KT-09 không thêm câu hỏi chuyên môn mới. Chỉ số quan sát cụ thể: [OPEN] (OQ-06).
4. Kết quả cuối là danh sách giữ / sửa / bỏ (Charter §9) do Founder tự viết; Claude không viết kết luận thay Founder.
5. Quyết định có chuyển sang Self-Pilot ứng dụng 4 tuần hay không thuộc Founder/CEO, kèm các approval gate liên quan (kiến trúc, bảo mật, backup/recovery, C-05). Tài liệu này không tự duyệt cổng nào.

## 7. Quy tắc dừng và kiểm soát áp lực [PROPOSED]
- Founder có thể tạm dừng hoặc dừng thử nghiệm bất kỳ lúc nào, không cần lý do, không bị coi là thất bại (Q-05, E-03).
- Nếu việc ghi chép gây cảm giác bị ép, ghi nhận điều đó vào T-04 (nhật ký điều chỉnh) và xem là dữ liệu quan sát.
- Giai đoạn thủ công không nhằm thay thế tư vấn chuyên môn (E-01). Quy trình chuyển tiếp khi Founder gặp vấn đề vượt phạm vi một công cụ ghi chép (ai, làm gì): UNKNOWN, thuộc chuyên gia/quy trình chưa xác định (OQ-04 [OPEN]); tài liệu này không tự soạn.
- Không điều chỉnh quy trình trong kỳ theo hướng thêm ép buộc (nhắc nhở, mục tiêu số ngày). Mọi thay đổi khung phải do Founder quyết và ghi vào T-04.

## 8. Ma trận truy vết

| Mục KT-09 | Căn cứ |
|---|---|
| §3 Điều kiện bắt đầu | Q-05, Q-04, C-03, C-02, E-05 |
| §4 Khung 14 ngày | Q-05 (2 tuần, không ép ghi hằng ngày), E-03 |
| §5 Dữ liệu | Q-04 (C-01..C-07), Charter §4.4 |
| §6 Cách đọc kết quả | Q-05, Q-07 (D-01, D-02), Charter §4.3, §9 |
| §7 Quy tắc dừng | Q-06 (E-01..E-03), Charter §5, §6 |
| §2 Giới hạn | Charter §6, E-06, CEO 17:17 |

## 9. Câu hỏi OPEN dành cho Founder

| ID | Câu hỏi | Nhãn |
|---|---|---|
| OPEN-09-01 | Xác nhận mã KT-09 cho giai đoạn thủ công 14 ngày ? | [OPEN] |
| OPEN-09-02 | Ngày bắt đầu, và có đồng ý khung §4 (14 ngày liên tiếp, giữa kỳ tùy chọn) không? | [OPEN] |
| OPEN-09-03 | Nếu OQ-03 (các bước Creator Loop) chưa có, có chạy thử với khung rỗng do Founder tự đặt tên bước không, hay chờ OQ-03? | [OPEN] |
| OPEN-09-04 | Loại thông tin tổng hợp nào Founder đồng ý đưa vào repo công khai, nếu có? | [OPEN] |
| OPEN-09-05 | Cách sao lưu bản ghi thật trong giai đoạn thủ công, do Founder tự chọn? | [OPEN] |
| OPEN-09-06 | Ai review bộ biểu mẫu (chuyên gia, OQ-04) trước khi dùng, hay Founder tự quyết vì giai đoạn thủ công chỉ dùng cá nhân? | [OPEN] |
| OPEN-09-07 | Tiêu chí để quyết định sang Self-Pilot ứng dụng sau T-06 do ai và theo quy trình nào? | [OPEN] |

## 10. Rủi ro và dependency

| ID | Rủi ro / dependency | Xử lý trong tài liệu |
|---|---|---|
| R-01 | OQ-03 chưa có nên khung Creator Loop rỗng | Biểu mẫu có chỗ trống; không suy diễn bước |
| R-02 | Rò rỉ bản ghi thật vào repo công khai | §5; mẫu chỉ rỗng; nhắc ở đầu biểu mẫu |
| R-03 | Founder cảm thấy bị ép | §4, §7; ghi nhận bằng T-04 |
| R-04 | Kết luận sớm từ ít dữ liệu | §6 mức "chưa đủ dữ liệu" |
| R-05 | Mất bản ghi (giấy/tệp) | OPEN-09-05 |
| R-06 | Chuyên gia chưa xác định, không thể thẩm định chữ trên biểu mẫu | OPEN-09-06; biểu mẫu không chứa chữ chuyên môn |
| D-01 | Phụ thuộc KT-05..08 (PR #3, đã merge 14/12/2026) được Founder review và OQ-03, OQ-06 | Tham chiếu, không sao chép |
| D-02 | Sang Self-Pilot ứng dụng phụ thuộc approval gate kiến trúc/bảo mật/backup (chưa duyệt) | §6 mục 5; ngoài phạm vi KT-09 |

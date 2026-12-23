# KT-06 PRD – KIẾN TẠO (BANYA) – bản nháp

> Preparation workstream – not Pilot 2 · Toàn bộ tài liệu là [PROPOSED] chờ Founder review. Không phải quyết định, không phải thiết kế kiến trúc.

Nhãn dùng: [APPROVED] (CEO duyệt, FOUNDER_DECISIONS), [PROPOSED], [OPEN], UNKNOWN. Mã B-xx/C-xx/E-xx/OQ-xx tham chiếu `docs/source/FOUNDER_DECISIONS.md`; Q-xx là câu hỏi trong `docs/discovery/KT-02_gap_log.md`; F-xx là tính năng ở §6.

## 1. Mục tiêu và phạm vi
- Mục tiêu: chuẩn bị PRD để Founder duyệt trước khi triển khai (Q-03). Truy vết: Charter §1, §2, §4.1–4.2.
- Phạm vi MVP [APPROVED]: chỉ Founder; không tài khoản/đăng nhập/thu phí/phát hành (B-02, B-03).
- Ngoài phạm vi: AI Coach, nội dung chuyên môn tâm lý/y tế, người dùng khác, hosting/VPN, thanh toán.

## 2. Vấn đề và giả thuyết
User problem: UNKNOWN (Charter không nêu cụ thể). Giả thuyết cần kiểm chứng trong Self-Pilot, không phải sự thật: một quy trình có cấu trúc giúp Founder chuyển nhận thức thành lựa chọn và hành động (Charter §1, §3). Truy vết: Charter §4.3.

## 3. Người dùng
Founder duy nhất (Q-03, Q-10, Charter §4.1). Mở rộng cần quyết định riêng.

## 4. Sáu năng lực
Tên [APPROVED] (mục A); mô tả [PROPOSED] (mục A2). PRD không viết thêm mô tả. Ánh xạ năng lực – tính năng ở §6.

## 5. Nguyên tắc sản phẩm (từ Charter §3, §5 và E-01..E-07)
Chủ động; thực tế, không hứa hẹn tức thì; phát triển từ gốc; hành động có chủ đích; không tạo phụ thuộc. Không streak ép buộc, không thao túng cảm xúc, không dùng chỉ số làm áp lực (E-03, D-01).

## 6. Tính năng Core MVP đề xuất [PROPOSED] – Founder duyệt (câu hỏi OQ-02)

Mọi tính năng không chứa nội dung chuyên môn; nhập liệu hoàn toàn do Founder. Mọi nhập liệu là tùy chọn, không bắt buộc hằng ngày (Q-05).

| ID | Tính năng | Mô tả ngắn | Truy vết | Năng lực liên quan (tham khảo) |
|---|---|---|---|---|
| F-01 | Ghi chú tự do | Founder tự viết một mục ghi chú, lưu cục bộ | Charter §4.1; C-01 | CAP-1 |
| F-02 | Gắn nhãn năng lực (tùy chọn) | Founder tự gắn mục ghi chú với CAP-1..6 hoặc không gắn | Charter §2 | CAP-1..6 |
| F-03 | Khung Creator Loop thủ công | Biểu mẫu theo các bước Creator Loop; số bước và tên bước UNKNOWN (câu hỏi OQ-03 OPEN) nên chỉ là khung rỗng, mỗi bước bỏ qua được | Q-05; Charter §3 | CAP-4, CAP-6 |
| F-04 | Xem lại | Danh sách và xem lại các mục theo thời gian; không điểm số, không streak | Charter §4.3; E-03 | CAP-5 |
| F-05 | Xuất dữ liệu | Xuất toàn bộ dữ liệu của Founder ra tệp do Founder giữ | C-04 | – |
| F-06 | Xóa dữ liệu | Xóa từng mục và xóa toàn bộ, có xác nhận | C-04 | – |
| F-07 | Trạng thái "chưa đủ dữ liệu" | Khi thiếu dữ liệu chỉ hiển thị trung tính, không kết luận | Q-05; D-02 | – |
| F-08 | Vỏ PWA offline | Dùng được trên điện thoại và máy tính, hoạt động không cần mạng | Q-11; C-02 | – |

Không đề xuất: nhắc nhở, thông báo đẩy, gợi ý tự động, AI Coach, phân tích cảm xúc, chia sẻ. Nếu Founder muốn nhắc nhở, cần câu hỏi riêng (mặc định không, E-03, E-05). Phần "AI MVP" (AI Coach) chưa mô tả: bị chặn bởi E-06 và OQ-04; chỉ ghi nhận là mục tương lai.

## 7. Yêu cầu phi chức năng [PROPOSED]
Mobile-first, dùng được trên máy tính (Q-11); offline; chi phí định kỳ 0 (Q-12); không gửi dữ liệu ra ngoài (C-02); ngôn ngữ giao diện: UNKNOWN (chưa có quyết định, không giả định); khả năng truy cập và hiệu năng: UNKNOWN (chỉ tiêu của English Teacher không áp dụng).

## 8. Dữ liệu, đồng bộ, backup, encryption, recovery [PROPOSED – cần kiểm chứng, KHÔNG chọn phương án]

Yêu cầu [APPROVED]: C-01..C-06. Dưới đây là các hướng cần so sánh trong tài liệu thiết kế/kiểm chứng (KT-12 đề xuất); không phương án nào được duyệt.

| Chủ đề | Hướng cần đánh giá | Tiêu chí đánh giá |
|---|---|---|
| Lưu cục bộ | Lưu trong trình duyệt/thiết bị; hoặc tệp do Founder giữ | Mất dữ liệu khi xóa dữ liệu trình duyệt; dung lượng; C-06 |
| Đồng bộ thiết bị | Không đồng bộ (chỉ xuất/nhập thủ công); hoặc trao đổi tệp thủ công; hoặc dịch vụ bên ngoài do Founder kiểm soát | C-02 (không tự gửi ra ngoài), Q-12 (không chi phí), bảo mật |
| Backup | Xuất định kỳ do Founder chủ động | Founder kiểm soát; phục hồi thử được |
| Encryption | Mã hóa tệp xuất/lưu trữ; cách quản lý khóa | Rủi ro mất khóa = mất dữ liệu |
| Recovery | Quy trình khôi phục từ bản xuất và thử khôi phục | Kiểm chứng trước khi duyệt kiến trúc (C-05) |

Mục "kiến trúc/bảo mật" chưa được duyệt; mọi quyết định thuộc Founder/CEO (không tự duyệt G1).

## 9. Tiêu chí học được và đo lường
KPI cứng: không (D-01). Chỉ số quan sát: OPEN (OQ-06). Câu hỏi học được dạng đề xuất tại `docs/prototype-prep/KT-08_prototype_prep.md` §4.

## 10. Bảng truy vết Charter → PRD

| Charter | PRD |
|---|---|
| §1 Tầm nhìn | §1, §2 |
| §2 Sáu năng lực | §4, §6 (cột năng lực) |
| §3 Triết lý | §5 |
| §4.1 Self-Pilot First | §3; KT-08 |
| §4.2 MVP-first | §6 (tối giản), `KT-05` |
| §4.3 Evidence-based | §2, §9 |
| §4.4 Cost-conscious | §7; C-08 |
| §5 Ranh giới | §5, §6 "Không đề xuất"; E-01..E-07 |
| §6 Nội dung chuyên môn | §6 (không có nội dung chuyên môn); E-06 |
| §7 Quản trị | PROPOSED/APPROVED labels |
| §8 Ưu tiên nguồn lực | B-06 |
| §9 Tiêu chí thành công | §9 |

## 11. Mâu thuẫn và dependency cần báo CEO

| ID | Vấn đề | Xử lý trong tài liệu |
|---|---|---|
| X-01 | Khối 17:13 (Q-05, Q-08) nhắc "TU-07" và "TU-03" – là mã English Teacher, không thuộc KT; theo 17:17 phải đọc là "chưa gán mã KT". Q-08 nói "TU-03 vẫn là blocker" không có định nghĩa trong KT | Không dùng mã TU; dependency ghi dạng mô tả; mã KT-09..KT-12 (Creator Loop 14 ngày, Self-Pilot 4 tuần, Safety Gate, Threat/Privacy) đã soạn và merge 14/12/2026, chờ Founder xác nhận (OQ-09) |
| X-02 | Q-09 (17:13) nói BANYA là "Pilot 2 của Factory", 17:17 thay bằng: giữ nhãn "Preparation workstream – not Pilot 2" | Đã giữ nhãn trong mọi tài liệu |
| X-03 | Q-05 nêu "7 bước" của Creator Loop; không có định nghĩa trong nguồn | Không tự suy diễn; OQ-03 OPEN; khung rỗng |
| X-04 | Q-02 chấp nhận Charter làm baseline nhưng Charter ghi DRAFT; Readiness Report 6.1 yêu cầu "approved" mới làm cơ sở PRD | PRD dựa Charter theo Q-02; không sửa Charter; OQ-08 |
| X-05 | Mô tả CAP (17:17) PROPOSED; tên CAP-4, CAP-6 khác mục A [APPROVED] | Giữ cả hai, OQ-07 |
| X-06 | Readiness Report nói repo kien-tao Private; thực tế repo công khai; mục KT-04 PR-02 đã cảnh báo | Không có dữ liệu thật; báo CEO |
| X-07 | Readiness Report 6.1 yêu cầu KT-05..08 chạy chỉ cho mục [APPROVED]; PRD này chủ yếu là PROPOSED theo chỉ thị 17:13/17:17 | Mọi mục PROPOSED được gắn nhãn |
| X-08 | Q-11 chọn PWA nhưng chưa duyệt công nghệ lưu trữ; Q-04 cấm một thiết bị là phương án cuối nhưng chưa có phương án đồng bộ được duyệt | §8 chỉ liệt kê hướng; không chọn |
| X-09 | Chuyên gia thẩm định (Q-08) chưa xác định | OQ-04 OPEN; AI Coach bị chặn |
| X-10 | Chỉ thị 17:17 cho phép KT-09..KT-12 độc lập; KT-05..08 hiện dừng chờ Founder review theo 17:13 | KT-05..08 dừng sau PR này |

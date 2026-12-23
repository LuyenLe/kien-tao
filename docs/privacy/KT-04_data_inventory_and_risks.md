# KT-04 Data Inventory và Rủi ro Privacy

> Preparation workstream – not Pilot 2 · Ghi chú 23/12/2026: ảnh chụp tại thời điểm soạn, trước quyết định CEO 06/12 17:13 và 17:17; trạng thái hiện hành xem `docs/source/FOUNDER_DECISIONS.md`

Phạm vi: chỉ discovery. Chính sách dữ liệu của Founder (FOUNDER_DECISIONS §C) chưa có dòng nào nên mọi loại dữ liệu cụ thể là UNKNOWN. Tài liệu này không đề xuất chính sách, không thiết kế tính năng.

## 1. Ràng buộc đã biết (Charter, DRAFT)

| ID | Nội dung | Nguồn |
|---|---|---|
| PV-K1 | Không mặc định là hệ thống thu thập dữ liệu cá nhân không cần thiết | CHARTER §5 |
| PV-K2 | Chính sách dữ liệu phải xác định trong tài liệu quyết định riêng của Founder | CHARTER §5 |
| PV-K3 | Hạn chế chi phí vận hành định kỳ; không triển khai hạ tầng trả phí thường xuyên nếu chưa cần | CHARTER §4.4 |
| PV-K4 | Founder là người dùng thử nghiệm đầu tiên | CHARTER §4.1 |

## 2. Data inventory

| ID | Hạng mục | Giá trị | Nguồn |
|---|---|---|---|
| DI-01 | Loại dữ liệu người dùng được thu thập | UNKNOWN | FOUNDER_DECISIONS §C trống |
| DI-02 | Dữ liệu định danh (tên, email, thiết bị...) | UNKNOWN | không có nguồn |
| DI-03 | Dữ liệu do người dùng nhập | UNKNOWN | không có nguồn |
| DI-04 | Dữ liệu sinh ra từ quá trình sử dụng | UNKNOWN | không có nguồn |
| DI-05 | Nơi lưu trữ / hạ tầng | UNKNOWN | không có nguồn |
| DI-06 | Thời hạn lưu giữ và quy trình xóa | UNKNOWN | không có nguồn |
| DI-07 | Bên xử lý thứ ba | UNKNOWN | không có nguồn |
| DI-08 | Cơ sở pháp lý / sự đồng ý | UNKNOWN | không có nguồn |
| DI-09 | Quyền truy cập nội bộ | UNKNOWN | không có nguồn |
| DI-10 | Dữ liệu Self-Pilot của Founder được dùng/lưu thế nào | UNKNOWN | không có nguồn |

Hiện chưa có tệp dữ liệu nào trong repo; repo là public.

## 3. Rủi ro privacy (mức discovery, chưa đánh giá mức độ)

| ID | Rủi ro | Căn cứ | Giảm thiểu |
|---|---|---|---|
| PR-01 | Thu thập dữ liệu vượt mức cần thiết khi chưa có chính sách dữ liệu | CHARTER §5; GAP-08 | Chờ Q-04 [PENDING] |
| PR-02 | Dữ liệu Founder/người dùng bị đưa vào repo public | repo public | Không commit dữ liệu thật, token; chỉ dùng dữ liệu giả khi cần |
| PR-03 | Không rõ thời hạn lưu và quy trình xóa | DI-06 | Chờ Q-04 |
| PR-04 | Bên thứ ba xử lý dữ liệu chưa được xác định | DI-07 | Chờ Q-04, Q-12 |
| PR-05 | Không có cơ sở đồng ý/thông báo cho người dùng | DI-08 | Chờ Q-04 |
| PR-06 | Nội dung do người dùng nhập có thể nhạy cảm (tâm lý/sức khỏe); mức nhạy cảm chưa được Founder xác nhận | CHARTER §5, §6; DI-03 UNKNOWN | Chờ Q-04, Q-08; đây là giả định cần xác nhận, không phải kết luận |
| PR-07 | Chi phí hạ tầng lưu trữ/bảo mật mâu thuẫn nguyên tắc cost-conscious | CHARTER §4.4 | Chờ Q-12 |

Câu hỏi liên quan: Q-04, Q-08, Q-12 (xem KT-02).

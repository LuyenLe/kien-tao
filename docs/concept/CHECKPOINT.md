# Checkpoint Kiến Tạo

**Trạng thái 27/12/2026:** CEO chưa hài lòng với bản 26/12 và yêu cầu đi từ hành động mỗi ngày: tạo thói quen tốt, tương tác cao, ít tốn thời gian, và khi một việc xấu lặp lại từ ba lần thì phải nhắc để kéo ra ngay. Đã dựng lại màn hình đầu quanh việc mỗi ngày (`app/habit.js`, `app/today.js`) [PROPOSED]. Bốn chuyên gia còn nguyên, chuyển sang trang Chuyên gia. Lời nhắc ba lần là ngoại lệ CEO cho phép; vẫn không đếm chuỗi ngày, không chấm điểm, không phán xét (E-03).

**Trạng thái 26/12/2026:** theo chỉ đạo "Autonomous Product Design & Build", ứng dụng tại `app/` [PROPOSED] được thiết kế và xây lại: bốn chuyên gia (sức khỏe, tài chính, tâm lý, phát triển bản thân) khám, kết luận, lập chương trình nhiều tuần và tái khám; phía dưới là ghi chép, trò chuyện và tìm điều lặp lại. CEO trả lại bản đầu ngày 26/12 vì chưa giống chuyên gia; bản này là bản sửa. Chạy trên máy, không mạng, không AI tạo sinh, không chi phí, chưa merge, chưa phát hành. Tài liệu: `docs/product/`. Bản thử `docs/concept/prototype-lam/` giữ nguyên.

**Điều kiện Founder đặt ra:** thước đo kiến tạo gồm cả hiểu điều mình muốn, thấy phần mình tác động được, chủ động chọn, và học từ kết quả không như dự kiến. "Để yên" ngang hàng với thay đổi; phân biệt giữ nguyên chủ động, chưa đủ thông tin và né tránh, không phán xét. Không mặc định lựa chọn chủ động luôn cho kết quả tốt. (Ghi nhận cho bản thử, chưa ghi vào FOUNDER_DECISIONS.)

**Hướng cốt lõi Founder xác nhận:** ghi nhận đời sống thực tế; tích lũy theo thời gian; nhận diện khuôn mẫu và mối liên hệ; giúp người dùng hiểu bản thân; chủ động điều chỉnh hành vi và lựa chọn; theo dõi thay đổi dài hạn; AI Coach đồng hành xuyên suốt (vẫn khóa theo E-06, E-07); sáu năng lực là mục tiêu phát triển.

| Tệp | Vai trò |
|---|---|
| `prototype-lam/` | Bản thử "Một năm của Lam" [PROPOSED]. `README.md` trong đó ghi điều đã và chưa chứng minh |
| `from-insight-to-creation.html` | Thiết kế [PROPOSED]: từ hiểu mình đến kiến tạo, chu trình 8 bước, Coach theo từng bước, thiết kế prototype. Thay mục 4 của tệp dưới |
| `vision-reconciliation.html` | Nền [PROPOSED]: nguồn, đối chiếu, kiến trúc, dữ liệu đời sống |
| `prototype/`, `visual-concept.html`, `creator-loop-concept.svg`, `FOUNDER_REVIEW.md` | Hướng cũ, đã dừng. Giữ để đối chiếu, không sửa, không dùng làm căn cứ |

**CEO chọn 26/12/2026:** chỉ dùng trên máy tính, không tìm nơi đặt web.

**CEO cho phép 26/12/2026:** bật AI trò chuyện trên trang xem thử riêng, chỉ với dữ liệu giả của Lam (`app/demo/ai.js`). Ứng dụng chính vẫn khóa AI. Chất lượng và độ an toàn của câu trả lời thật chưa được kiểm, chưa có chuyên gia duyệt.

**Còn chờ Founder:** chấp nhận mức bảo vệ dữ liệu trước khi ghi chuyện thật; merge. Xem `docs/product/04_CEO_TU_KIEM.md`.

**Còn thiếu nguồn:** trao đổi gốc ngày 14/11 và 22/11/2026 không truy cập được.

**Không làm:** sửa Charter, FOUNDER_DECISIONS, PRD, trang công khai; merge PR; phát hành; bật AI Coach; đưa dữ liệu thật vào repo hay lên mạng.

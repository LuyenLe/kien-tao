# Kiến Tạo, ứng dụng [PROPOSED, chưa merge, chưa phát hành]

Mỗi ngày vài việc nhỏ cho sức khỏe, tiền bạc, tâm trạng và năng lực, mỗi việc một chạm. Thói quen xấu lặp tới lần thứ ba thì ứng dụng dừng bạn lại và đưa cách thoát ra. Phía sau là bốn chuyên gia theo quy tắc: khám, kết luận có căn cứ, kế hoạch từng tuần, tái khám. Chạy hoàn toàn trên máy, không tài khoản, không gửi dữ liệu, không chi phí.

## Chạy

- Bấm đúp `app/index.html`. Hoặc gộp thành một tệp: `python3 app/build.py kien-tao.html`. Bản chỉ có dữ liệu mẫu: thêm `--demo` (bản này có thêm phần trò chuyện với AI, `app/demo/ai.js`).
- Kiểm thử: `node app/tests/unit.test.js` và `node app/tests/e2e.js` (cần Node và Playwright; chạy một nhóm: `node app/tests/e2e.js tien`).

## Tài liệu

| | |
|---|---|
| [Chiến lược](../docs/product/01_CHIEN_LUOC.md) | Vì sao người ta cần, và trả tiền |
| [Thiết kế](../docs/product/02_THIET_KE.md) | Hành trình, kiến trúc, quyết định đã chọn |
| [Kiểm thử và giới hạn](../docs/product/03_KIEM_THU_VA_GIOI_HAN.md) | Phần thật, phần mô phỏng, điều chưa chắc |
| [Để chuyên gia thẩm định](../docs/product/05_DE_CHUYEN_GIA_THAM_DINH.md) | Quy tắc, ngưỡng, nguồn của từng chương trình |
| [CEO tự kiểm](../docs/product/04_CEO_TU_KIEM.md) | 15 phút |

Bốn chuyên gia và người đồng hành trong ứng dụng chạy theo quy tắc soạn sẵn. AI Coach vẫn khóa theo E-06, C-02, C-08: ứng dụng chính không nạp `app/demo/ai.js` và vẫn chặn mọi đường gửi dữ liệu. Ngoại lệ CEO cho phép ngày 26/12/2026: bật AI trên trang xem thử riêng, chỉ với dữ liệu giả của Lam. Không chẩn đoán, không thay bác sĩ, chuyên gia tâm lý hay tư vấn tài chính.

Không sửa Charter, FOUNDER_DECISIONS, PRD. OQ-02, OQ-03, OQ-05 vẫn mở.

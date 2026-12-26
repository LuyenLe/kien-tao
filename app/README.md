# Kiến Tạo, ứng dụng cho riêng Founder [PROPOSED, chưa phát hành]

Làm theo yêu cầu của CEO sáng 25/12/2026 ("tự động làm cho tới khi hoàn thành sản phẩm"). Nằm trên nhánh làm việc, chưa merge, chưa đưa lên trang công khai nào.

## Mở

- Nhanh nhất: `python3 app/build.py kien-tao.html` rồi bấm đúp tệp vừa tạo. Một tệp, không cần mạng, dữ liệu nằm trong trình duyệt của máy đó.
- CEO chọn ngày 26/12/2026: chỉ dùng trên máy tính, chưa đặt lên địa chỉ web nào. Phần cài lên điện thoại (PWA) để đó, không dùng.
- Luôn mở bằng cùng một trình duyệt. Trên Chromium đã thử: đổi thư mục, đổi tên hoặc thay tệp bằng bản mới thì dữ liệu vẫn còn. Đổi trình duyệt, đổi tài khoản trình duyệt hoặc xóa dữ liệu duyệt web thì không còn.

## Có gì

Ghi bằng câu thường. Dòng đời theo ngày, tuần, tháng, năm, có tìm và lọc. Tự tìm điều hay đi cùng nhau, kèm mức chắc chắn và các lần trái ngược. Tách dữ kiện, suy diễn, giả định. Nối hai chuyện. Chọn đổi, giữ nguyên, chưa đủ để quyết, hoặc đang ngại. So trước và sau. Nhìn lại tháng và năm. Sao lưu, khôi phục, gộp hai máy, đặt mật khẩu, xóa.

Không có: AI Coach, nhắc nhở, điểm số, chuỗi ngày, tài khoản, đường gửi dữ liệu ra ngoài.

## Kiểm chứng (dữ liệu giả, Chromium)

`node app/tests/core.test.js` và `node app/tests/e2e.js`

| KT-12 | Kết quả |
|---|---|
| V-01 không gửi dữ liệu, chạy khi mất mạng | Đạt. Trang còn tự chặn mọi kết nối ra ngoài bằng CSP |
| V-02 xuất đủ | Đạt, đối chiếu từng mục |
| V-03 khôi phục trên máy sạch | Đạt, cả tệp thường và tệp có mật khẩu |
| V-04 xóa | Đạt trong kho của ứng dụng. Tệp sao lưu đã tải về phải tự xóa. Chưa kiểm dấu vết ở mức ổ đĩa |
| Nhiều cửa sổ cùng lúc | Đạt: 3 cửa sổ lưu dồn dập, đặt mật khẩu giữa chừng, không mất mẩu nào và không còn chữ đọc được trong kho. Bản đầu tiên từng hỏng ở đây, đã sửa |
| V-05 quên mật khẩu | Mất dữ liệu, không lấy lại được. Founder cần xác nhận chấp nhận |

Trên 60 bộ ghi chép ngẫu nhiên không có quy luật nào, ứng dụng báo nhầm "Có lặp lại" ở khoảng 4 bộ.

## Giới hạn đã biết

- Chưa thử trên iPhone, Safari, Firefox hay điện thoại thật.
- Safari có thể tự xóa dữ liệu của trang lâu không mở nếu chưa cài lên màn hình chính. Cần sao lưu.
- Bộ đọc câu là quy tắc đơn giản, sẽ có lúc hiểu sai; người dùng sửa được.
- Chưa có người rà soát bảo mật độc lập. Đồng bộ giữa hai máy là thủ công, qua tệp sao lưu.

Không sửa Charter hay FOUNDER_DECISIONS. OQ-02, OQ-03, OQ-05 vẫn mở: ứng dụng này là một phương án để xem, không phải quyết định đã chốt.

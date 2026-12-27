# Kiểm thử, phần thật, phần mô phỏng, giới hạn

**[PROPOSED]** Chạy ngày 27/12/2026 trên Chromium, toàn bộ bằng dữ liệu giả.

## Kết quả

| Bộ | Kết quả | Chạy |
|---|---|---|
| Phép tính | 70 đạt, 0 sai | `node app/tests/unit.test.js` |
| Bấm thật trên trình duyệt, 14 nhóm | 114 đạt, 0 sai | `node app/tests/e2e.js` (cần Playwright) |

## Những hành trình đã đi hết từ đầu tới cuối

| Hành trình | Kết quả |
|---|---|
| Người mới → bức tranh đầu tiên → đóng mở lại vẫn còn | Được |
| **Bắt đầu mới:** ba bước, 7 chạm → có việc hôm nay và điều muốn bỏ | Được |
| **Lần trượt thứ ba:** lời kéo lại hiện ngay → chọn cách chặn → đếm lại từ đầu → vòng hai nhắc lại điều đã chọn và đề nghị đi sâu hơn | Được |
| Mua theo cảm xúc, ngủ ít: được đếm từ ghi chép thường, không cần chạm riêng | Được |
| Để mai, bỏ qua, đừng nhắc nữa | Được tôn trọng; "để mai" thì hôm sau nhắc lại |
| Đồng hồ, thở theo nhịp, chốt ngày, điền lại hôm qua, sau nửa đêm, tệp lịch | Được |
| Bỏ qua mọi câu, nhập sai, quay lại | Được, không có số bịa |
| **Mười hai tuần của một người mới, chỉ điền mỗi tuần một lần** (tua đồng hồ): thấy điều lặp lại → thử thay đổi → sau 28 ngày được báo "nghiêng về phía đỡ hơn, có thể là tình cờ" → thử thêm → "có khác" → giữ lại | Được. Dữ liệu giả được cài sẵn một quy luật rõ |
| **Mất ngủ:** khám → kết luận → chốt khung nằm → việc mỗi ngày → nhật ký ngủ → tái khám, nới thêm 15 phút | Được |
| **Tiền:** khám → số liệu → kế hoạch từng tháng → kéo thử → khám lại không trùng | Được |
| **Ca không được tự làm:** ngưng thở, huyết áp 185/125, ý nghĩ làm đau mình, từng hưng cảm, uống nặng hằng ngày, rối loạn ăn uống, mang thai | Dừng hoặc đổi cách làm đúng như thiết kế |
| Cả 24 chương trình đi hết mọi lần tái khám; 300 hồ sơ khám ngẫu nhiên | Không lỗi, không chữ hỏng |
| Trò chuyện → sửa → bỏ chọn → lưu → thành thay đổi | Được |
| Ghi, sửa, xóa, hoàn tác, tìm, lọc | Được |
| Khai tiền, dán sao kê, tệp CSV, mức chi, nợ, mục tiêu, xuất CSV | Được, số khớp tính tay |
| Bộ câu hỏi, triệu chứng, tóm tắt đi khám | Được |
| Lời nguy hiểm hoặc dấu hiệu cấp cứu → hiện nơi giúp ngay | Được với các câu đã thử |
| Sao lưu, mở lại, gộp, mật khẩu, xóa hết, chuyển từ bản cũ | Được, bản cũ còn nguyên |
| Hai cửa sổ cùng lúc, mất mạng, mở tệp bằng bấm đúp | Được |
| Màn hình 320, 390, 768, 1280 điểm, nền sáng và tối | Không tràn, chữ đủ rõ, nút đủ lớn |
| Tệp sao lưu bị chèn mã độc | Không chạy được mã |

Lỗi thật do kiểm thử tìm ra và đã sửa trong đợt này: người nói nặng nhất là tiền mà ứng dụng lại chỉ vào giấc ngủ; báo "còn tiêu được 1,58 triệu mỗi ngày" khi chưa ghi khoản chi nào; ô giấc ngủ dễ hiểu lệch một ngày; khuyên để dành người đang hụt tiền; tệp lạ chạy được mã; tự chọn sẵn "Tôi ổn với việc này".

Lỗi tìm ra ngày 27/12 và đã sửa: hứa "để mai nhắc lại" mà hôm sau quên; đi bộ đã chạm mà không tính là có vận động; câu "ba lần là lúc thành nếp" không có căn cứ, đã viết lại; mở phần chỉnh giờ rồi bị đóng lại.

## Độ tin của phần tìm điều lặp lại

Trên 300 cuộc đời ngẫu nhiên, không có quy luật nào, mỗi cuộc đời 150 ngày:

- Khoảng 2% bị báo nhầm "Có lặp lại".
- Khoảng 27% có ít nhất một dòng "Mới thoáng thấy". Vì vậy đừng quyết điều gì dựa vào mức này.

## Phần nào thật, phần nào mô phỏng

| Phần | Tình trạng |
|---|---|
| Trò chuyện, tài chính, sức khỏe, tìm điều lặp lại, thử thay đổi, lưu, mật khẩu, sao lưu | **Chạy thật** |
| Người đồng hành | **Chạy thật, nhưng theo quy tắc soạn sẵn**, không phải AI tạo sinh. Không hiểu ngôn ngữ như người, có lúc hỏi chưa trúng |
| AI Coach | **Đang khóa.** Có chỗ cắm và phần xem trước gói dữ liệu. Không có đường gửi nào |
| Lam và sáu tháng của Lam | **Mô phỏng**, hư cấu hoàn toàn. Luôn có dải nhãn, không ghi vào dữ liệu thật |

## Giới hạn của nhịp mỗi ngày

- **Chưa người thật nào dùng.** Chưa biết nó có giữ được thói quen thật không.
- Lời nhắc ba lần chỉ hiện khi ứng dụng đang mở, và chỉ biết điều người dùng ghi. Điện thoại tự reo chỉ qua tệp lịch; chưa thử tệp này trên điện thoại thật.
- Con số ba lần do CEO chọn, không phải ngưỡng khoa học.
- "Việc nào đang kéo theo điều khác": với dữ liệu ngẫu nhiên, 2 trên 60 người giả bị báo nhầm. Đây là đi cùng nhau, không phải nguyên nhân.
- Lời khuyên của 18 việc tốt và 16 thói quen xấu chưa chuyên gia nào duyệt.

## Giới hạn còn lại

**Chuyên môn**
- Chưa chuyên gia tâm lý, y tế, tài chính nào thẩm định nội dung.
- PHQ-9 và GAD-7 do Kiến Tạo tự dịch, bản dịch chưa được thẩm định riêng. Ba bộ câu hỏi giấc ngủ, công việc, kết nối do Kiến Tạo tự xây.
- Nhận ra lời nguy hiểm dựa vào từ khóa nên có thể bỏ sót.
- Số điện thoại hỗ trợ lấy qua tìm kiếm, chưa gọi kiểm. Riêng 1900 969 680 mới thấy một nguồn.

**Dữ liệu**
- Chưa có một người dùng thật nào, kể cả Founder. Chưa biết phân tích có đúng và có ích ngoài đời không.
- Bộ đọc câu là quy tắc, sẽ có lúc hiểu sai. Mục đọc sai có thể chạm để bỏ.
- Đọc sao kê thử với mẫu tự soạn, chưa thử với tệp thật của từng ngân hàng.
- Kéo dài một lần thử cho tới khi thấy khác sẽ làm tăng khả năng thấy nhầm.

**Kỹ thuật**
- Chỉ thử trên Chromium. Chưa thử Safari, Firefox, điện thoại thật.
- Dữ liệu nằm trong một trình duyệt trên một máy. Xóa dữ liệu trình duyệt là mất, nếu chưa sao lưu. Quên mật khẩu là mất.
- Chưa có người độc lập rà soát bảo mật.
- **Nội dung chuyên môn chưa có người hành nghề nào thẩm định.** Quy tắc viết từ hướng dẫn đã công bố, phần lớn của nước ngoài. Cần thẩm định trước khi đưa cho người khác dùng. Danh sách để duyệt: `05_DE_CHUYEN_GIA_THAM_DINH.md`.
- Chưa kiểm được bằng nguồn gốc: mức tối thiểu 5 giờ của khung nằm (đang dùng 5 giờ 30), một bậc thuế cao, và một số đường dây hỗ trợ chưa gọi thử.
- Hỏi đáp tìm theo từ khóa. Câu hỏi lạ sẽ không có câu trả lời.
- Chưa có phần khám cho trẻ em, thai kỳ, bệnh mạn tính đang điều trị.

## Trò chuyện với AI trên trang xem thử (26/12/2026)

- Phạm vi: chỉ có trong bản `--demo`, chỉ với hồ sơ giả của Lam. Có phép thử canh bản thường không chứa phần này.
- Phân vai: AI hiểu lời kể, hỏi, giải thích. Tiền nợ, lãi, lương tính bằng bộ tính của ứng dụng, AI gọi tới.
- An toàn: câu có dấu hiệu nguy hiểm mà ứng dụng nhận ra thì không gửi đi, và nơi cần gọi hiện ngay. Nếu từ khóa bỏ sót mà AI nhận ra, ứng dụng cũng mở nơi giúp. Cả hai lớp vẫn có thể sót.
- Người xem đọc được đúng nội dung được gửi đi.
- Đã kiểm bằng AI giả: 8 phép thử về phần ứng dụng làm quanh AI (gửi, dừng, lỗi, hết hạn mức, chữ lạ, công cụ, màn hình).
- **Chưa kiểm:** câu trả lời thật của AI, về chất lượng lẫn an toàn. Chưa có chuyên gia duyệt. Vì vậy chưa mở cho người khác dùng.

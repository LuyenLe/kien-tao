# Hành trình, kiến trúc và quyết định thiết kế

**[PROPOSED]** 26/12/2026, sửa 27/12/2026

## Nhịp mỗi ngày

| Lúc | Người dùng làm | Mất bao lâu |
|---|---|---|
| Lần đầu | Chọn điều muốn khá lên → nhận vài việc nhỏ, đổi hoặc bỏ được → chọn điều muốn bỏ | 7 chạm trong bài thử |
| Sáng | Chạm số giờ ngủ | Một chạm |
| Trong ngày | Thấy một việc "Làm lúc này": bắt đầu đồng hồ, đã làm, hoặc bản nhỏ | Một chạm |
| Khi trượt | Chạm "vừa trượt". Ba chấm cho biết đang ở lần mấy | Một chạm |
| Tối | Chốt ngày: việc đã làm, lần trượt, tâm trạng, căng thẳng | Vài chạm |

**Luật ba lần.** Loại theo ngày (thức khuya, lướt điện thoại, ngồi cả ngày…): ba ngày liền. Loại theo tuần (mua bốc đồng, cáu, rượu bia…): ba lần trong bảy ngày. Đếm cả lần chạm lẫn điều đọc được từ ghi chép. Người dùng nói "không có" thì tin người dùng. Một ngày không ghi thì nói rõ "3 lần trong 4 ngày".

**Lời kéo lại.** Hiện ngay khi chạm lần thứ ba: những ngày nào, cái giá, một việc làm trong hai phút, điều gì kéo vào, câu "nếu… thì…". Tới giờ hay trượt thì nhắc lại đúng câu đó trong bảy ngày. Lặp lại vòng hai thì đề nghị chương trình của chuyên gia hoặc người thật. Luôn có: để mai, bỏ qua, đừng nhắc nữa.

**Chỉnh liều.** Làm đều hai tuần thì gợi tăng; ba ngày liền bỏ thì gợi nhỏ lại; khoảng hai tháng đều thì coi là đã thành nếp.

**Tiến bộ.** Mỗi việc đã làm là một viên gạch, không mất đi. Bốn lĩnh vực so 30 ngày này với 30 ngày trước. "Việc nào đang kéo theo điều khác" chỉ hiện khi khác biệt đủ rõ, kèm câu "đi cùng nhau chưa chắc là việc này tạo ra việc kia".

**Một ngày tính tới 4 giờ sáng,** để người thức khuya vẫn chốt đúng ngày.

18 việc tốt và 16 thói quen xấu nằm trong `app/habit.js`.

## Bốn chuyên gia

| Bước | Có gì |
|---|---|
| Khám | Bốn bộ câu hỏi, mỗi bộ 3 đến 4 phần. Câu nào cũng nói vì sao hỏi, bỏ qua được. Tiền khai ở đây đi thẳng vào phần số liệu |
| Kết luận | Một điều quan trọng nhất, các điều khác xếp theo thứ tự, căn cứ, chỗ chưa chắc, khi nào cần người thật, nguồn |
| Hội chẩn | Gộp cả bốn, chọn việc làm trước và nói vì sao. Việc khẩn luôn đứng đầu |
| Chương trình | 24 chương trình, từ 1 đến 12 tuần, tính theo số của từng người |
| Tái khám | Mỗi 7 ngày: xem đã làm gì, kết quả đổi thế nào, rồi chỉnh. Có thể chuyển chương trình khác hoặc chỉ đi khám |
| Hỏi | 52 câu trả lời viết sẵn, ghép với số của người hỏi. Không biết thì nói không biết |
| Công cụ | Lãi thật, lương thực nhận 2026, gộp nợ, sổ huyết áp, nên kiểm tra gì, gỡ ý nghĩ, danh sách lo, mở đầu chuyện khó |

Ví dụ khác biệt chuyên môn: mất ngủ và thiếu ngủ được tách riêng vì chữa ngược nhau; có dấu hiệu ngưng thở thì không cho tự tập ngủ; từng có cơn hưng cảm hoặc động kinh thì không cắt giờ nằm; uống rượu nặng hằng ngày thì không cho tự cắt đột ngột.

## Hành trình người dùng

1. **Ngày đầu, khoảng 5 phút.** Chọn điều đang nặng → tự thấy sáu phần thế nào → hai điều quan trọng nhất → vài con số. Ra ngay: bản đồ sáu phần, một điểm nên nhìn trước, các phép tính từ số vừa đưa. Bỏ qua câu nào cũng được.
2. **Một cuộc trò chuyện, khoảng 5 phút.** Chín chủ đề, hoặc kể tự do rồi ứng dụng đoán chủ đề. Mỗi câu hỏi nói rõ hỏi để làm gì. Cuối buổi: bạn kể gì, dữ liệu nói gì, đọc được gì kèm mức chắc chắn, còn thiếu gì, thử gì. Bạn sửa, bỏ chọn, rồi mới lưu.
3. **Mỗi tuần, vài phút.** Điền nhanh bảy ngày, hoặc dán sao kê, hoặc gõ một câu khi có chuyện.
4. **Sau khoảng hai tuần.** Bắt đầu thấy điều hay đi cùng nhau. Mở ra là từng ngày làm bằng chứng, ngày ngoại lệ, cách giải thích khác, câu hỏi để tự kiểm.
5. **Thử một thay đổi 28 ngày.** Mỗi ngày một chạm, quên cũng không sao. Hết hạn thì so trước và sau, giữ, chỉnh, bỏ, hoặc thử thêm hai tuần. Chọn "Để yên" cũng được ghi lại ngang hàng.
6. **Nhìn lại.** Tuần, tháng, quý: đoán trước rồi mới xem số thật.
7. **Khi cần người thật.** Bản tóm tắt một trang để đi khám; nút "Cần giúp" ở mọi màn hình.

## Sáu phần, nối làm một

| Phần | Có gì |
|---|---|
| Tài chính | Thu, chi cố định, sinh hoạt, nợ, tài sản, mục tiêu, mức cho nhóm chi. Tự tính dòng tiền, tháng dự phòng, tỷ lệ cố định, trả nợ, tiền lãi, để dành, tài sản ròng. Thử trả thêm vào nợ. Phát hiện khoản lạ, hướng chi, lý do chi |
| Công việc | Bộ câu hỏi áp lực và quyền tự quyết, kỹ năng, so các lựa chọn |
| Quan hệ | Người quan trọng, khoảng cách hiện tại và mong muốn, ranh giới, bộ câu hỏi kết nối |
| Thể chất | Giấc ngủ, vận động, triệu chứng theo thời gian, bệnh, thuốc, dị ứng, tóm tắt đi khám |
| Thói quen, phát triển | Thay đổi đang thử, mục tiêu, câu đáng giữ |
| Tinh thần | PHQ-9, GAD-7, tâm trạng, căng thẳng, trò chuyện gỡ rối |

Không có điểm số cuộc sống. Mỗi phần chỉ có bốn trạng thái: chưa rõ, đang vững, cần để ý, đang khó, luôn kèm lý do.

## Cách tìm điều lặp lại

Mỗi ngày là một hàng. Với từng cặp A và B, so tỷ lệ có B ở ngày có A và ngày không có A (kiểm định Fisher), cùng ngày hoặc hôm sau.

- **Có lặp lại:** vẫn đứng vững sau khi trừ hao cho việc so nhiều cặp (Benjamini–Hochberg 5%), p dưới 0,005, ít nhất 8 ngày, chênh từ 20 điểm phần trăm, cùng chiều ở cả nửa đầu và nửa sau.
- **Mới thoáng thấy:** chỉ đạt mức yếu hơn. Dễ là tình cờ, và ứng dụng nói rõ như vậy.
- Mỗi nhận định thử tách theo một điều khác để xem khoảng chênh có còn không. Không bao giờ viết "vì" hay "gây ra".
- **So trước và sau:** hoán vị nhãn 800 lần. "Có khác" khi p dưới 0,05; "đang nghiêng về phía…" khi từ 0,05 đến 0,2.

## Kiến trúc

HTML, CSS, JavaScript thuần, không thư viện, không máy chủ, không chi phí. Gộp được thành một tệp.

| Tệp trong `app/` | Việc |
|---|---|
| `core.js` | Dữ liệu, đọc câu tiếng Việt, đọc sao kê, gộp, mã hóa |
| `finance.js`, `health.js` | Phép tính tiền; bộ câu hỏi, triệu chứng, dấu hiệu nguy hiểm |
| `insight.js` | Điều lặp lại, so sánh, chỗ chưa khớp, điểm nên nhìn trước, đánh giá thay đổi |
| `coach.js` | Chín chủ đề trò chuyện; chỗ cắm AI thật, đang khóa |
| `expert.js`, `programs.js`, `know.js` | Khám và kết luận, 24 chương trình và tái khám, hỏi đáp |
| `habit.js` | Việc mỗi ngày, luật ba lần, chỉnh liều, tệp lịch |
| `store.js` | Lưu trên máy, nhiều cửa sổ, mật khẩu |
| `sample.js` | Sáu tháng của Lam, nhân vật hư cấu |
| `base`, `today`, `home`, `clinic`, `talk`, `life`, `money`, `see`, `mine` | Giao diện |

Riêng tư: trang tự chặn mọi kết nối ra ngoài. Mật khẩu: PBKDF2 600.000 vòng, AES-GCM. Xóa để lại dấu trống, không giữ nội dung.

## Quyết định đã tự chọn, Founder có thể đổi

| Quyết định | Vì sao |
|---|---|
| Bốn chuyên gia và người đồng hành chạy theo quy tắc, không phải AI tạo sinh | Điều kiện E-06, C-02, C-08 chưa đáp ứng. Giao diện và gói dữ liệu cho AI thật đã có sẵn |
| Không dùng WHO-5, CFPB, CBI | Giấy phép không cho dùng thương mại, hoặc chưa xác minh được |
| Không chuỗi ngày, không điểm số. Chỉ nhắc khi một việc lặp ba lần, hoặc tới giờ hay trượt mà người dùng đã chọn cách chặn | CEO yêu cầu 27/12/2026; phần còn lại giữ theo nguyên tắc không tạo áp lực |
| Điện thoại tự reo bằng tệp lịch, không phải thông báo của ứng dụng | Thông báo khi ứng dụng đóng cần máy chủ và nơi đặt web |
| Không tự đồng bộ | OQ-05 còn mở. Dùng tệp sao lưu và gộp |
| Mỗi ngày một chạm; quên thì điền lại hôm qua hoặc cả tuần | Ghi lâu là lý do bỏ ứng dụng thường gặp |
| Giữ nguyên bản cũ khi chuyển dữ liệu | Không có rủi ro mất |

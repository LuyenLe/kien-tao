# Kiến Tạo: hồ sơ để Founder đánh giá

> **ĐÃ DỪNG, 24/12/2026.** Founder xác định hướng trong tài liệu này lệch ý tưởng gốc. Không dùng làm căn cứ. Xem `vision-reconciliation.html`.

> Preparation workstream – not Pilot 2 · 24/12/2026 · Toàn bộ nội dung là [PROPOSED], trừ các dòng dẫn mã đã duyệt. Tài liệu này không sửa Charter, FOUNDER_DECISIONS hay PRD.

**Kết luận.** Sản phẩm đang được mô tả là một ứng dụng ghi chú an toàn, chưa phải Kiến Tạo. Ranh giới đã đúng; phần lõi thì trống. Đề xuất đổi lõi từ *ghi lại cuộc sống* sang *nhìn rõ một điều, rồi tự chọn bước tiếp*. Đã có prototype để thử ngay.

| Xem gì | Ở đâu |
|---|---|
| Prototype bấm được (khoảng 5 phút) | `prototype/index.html` |
| Concept hình ảnh, kể trọn một hành trình | `visual-concept.html` |

## 1. Đối chiếu với ý tưởng gốc

### Sản phẩm hiện tại thể hiện ý tưởng gốc đến đâu

| Mục tiêu trong chỉ thị 24/12 | PRD hiện có gì | Mức |
|---|---|---|
| Hiểu chính mình | Ghi chú tự do (F-01), tự gắn nhãn (F-02) | Có chỗ viết, không giúp nhìn |
| Nhìn đúng thực tại | Chỉ có nhãn CAP-2 | Chưa có |
| Nhận diện, điều chỉnh trạng thái | Chỉ có nhãn CAP-3 | Chưa có |
| Phân biệt điều kiểm soát được | Không có | Chưa có |
| Chủ động lựa chọn, chịu trách nhiệm | Khung Creator Loop rỗng (F-03) | Có tên, không có nội dung |
| Học từ trải nghiệm | Danh sách xem lại theo thời gian (F-04) | Xem lại, không so được đoán với thật |
| Kiến tạo cuộc sống có chủ đích | Không có | Chưa có |

### Năm điểm lệch lớn nhất

1. **Thiết kế khi chưa có vấn đề.** PRD §2 ghi vấn đề người dùng là UNKNOWN, rồi vẫn liệt kê 8 tính năng. Chỉ thị 24/12 mục 1 lần đầu nêu rõ vấn đề này.
2. **Cả 8 tính năng đều phục vụ thông tin.** Ghi, gắn nhãn, điền khung, xem lại, xuất, xóa, báo thiếu dữ liệu, chạy offline. Không tính năng nào có nội dung giúp phân biệt, lựa chọn hay đối chiếu.
3. **Đơn vị là "mục ghi" và "ngày".** Màn hình chính là "ghi nhanh + gần đây" (KT-07 §3); biểu mẫu thử có bảng đánh dấu 14 ngày (KT-09 T-02). Dù nói không ép, cấu trúc này vẫn là nhật ký.
4. **Năng lực bị biến thành nhãn dán.** Gắn "CAP-2" vào ghi chú không luyện được khả năng chấp nhận thực tại.
5. **Trang công khai là mục lục hồ sơ.** Trang mở đầu bằng "Cần quyết định" và 17 liên kết tài liệu. Không có con người, tình huống hay giá trị nào.

**Vì sao thành như vậy:** quy tắc "không tự suy diễn" được giữ đúng, nhưng chỗ trống lại được lấp bằng thứ an toàn nhất là quản lý ghi chú. Việc này gồm cả đề xuất ngày 23/12 của Claude trong Gói quyết định (duyệt F-01..F-08). **Claude rút lại đề xuất đó.**

**Cần giữ nguyên, vì đang đúng [APPROVED]:** chỉ Founder dùng (B-02, B-03), local-first (C-01, C-02), không ép ghi và không streak (B-07, E-03), không phủ nhận cảm xúc (E-02), không AI Coach khi chưa qua thẩm định (E-06).

## 2. Product Concept

**Kiến Tạo là chỗ để đứng lại khi có điều thật sự quan trọng, nhìn cho rõ, rồi tự chọn bước tiếp.** Xong thì đóng lại.

| Câu hỏi | Trả lời |
|---|---|
| Mở khi nào? | Khi một việc, một người hay một ý nghĩ không chịu đi. Không phải mỗi tối. |
| Giúp nhìn ra sao? | Người dùng tự gỡ câu nói của mình thành ba phần: đã xảy ra, có thật trong mình, mình thêm vào. |
| Nhận ra điều kiểm soát được bằng cách nào? | Tự đặt từng điều lên *núi* (không dời được) hoặc xuống *đường* (trong tay mình). Điều lẫn lộn thì tách làm hai. |
| Lựa chọn và hành động? | Phản xạ đầu tiên và "không làm gì" cũng là các ngả, đặt ngang hàng. Ngả nào cũng có giá. Chọn một, rồi nói bước đầu tiên đủ nhỏ. |
| Học từ kết quả? | Trước khi đi, đoán điều sẽ xảy ra. Khi quay lại, đặt điều đã đoán cạnh điều đã xảy ra. |
| Vì sao trưởng thành lâu dài? | Người dùng làm phép nhìn bằng tay mình, lặp lại trên chuyện thật, cho tới khi tự làm được trong đầu. *Đây là giả thuyết, chưa phải bằng chứng.* |

**Hình ảnh gốc là phong cảnh.** Sương là điều mình thêm vào. Núi là điều không dời được. Đường là điều trong tay mình. Thời tiết là trạng thái lúc này. Lớp đất dưới chân là điều đã thành của mình. Hình ảnh này bám khẩu hiệu "Vững từ gốc. Rộng đường đời."

**Dữ liệu đời sống là bối cảnh, không phải module.** Chúng chỉ xuất hiện khi ảnh hưởng tới điều đang nhìn, bằng lời của người dùng, không theo dõi liên tục và không vẽ biểu đồ.

| Dữ liệu | Dùng để | Không dùng để |
|---|---|---|
| Cảm xúc | Gọi tên, coi là điều có thật | Chấm điểm, thống kê |
| Giấc ngủ, sức khỏe | Chọn thời điểm: trả lời bây giờ hay để sau | Kết luận "bạn chỉ mệt thôi" (E-02) |
| Tài chính | Thấy giới hạn thật và giá của từng ngả | Quản lý thu chi |
| Thói quen | Nhận ra phản xạ lặp lại | Theo dõi chuỗi ngày |
| Sự kiện đời sống | Điểm bắt đầu | Lưu thành dòng thời gian |

Chưa tài liệu nào trong repo quyết định về các loại dữ liệu này, nên trạng thái là [OPEN].

## 3. Experience Architecture

![Creator Loop: hai lần ghé](creator-loop-concept.svg)

**Hai lần ghé, một khoảng trống.** Lần thứ nhất trước khi bước, lần thứ hai sau khi bước. Ở giữa là đời sống, nơi Kiến Tạo không nhắc, không hỏi thăm.

**Creator Loop là bản đồ phía sau, không phải biển chỉ đường.** Nó giúp người thiết kế biết còn thiếu gì. Người dùng không thấy tên bước, vào từ đâu cũng được, dừng ở đâu cũng trọn. Bảy tên bước lần đầu được ghi bằng văn bản trong chỉ thị 24/12, và vẫn [OPEN] tại OQ-03.

Sáu năng lực là *cơ bắp*, vòng lặp là *chuyển động*:

| Năng lực (tên [APPROVED]) | Luyện ở đâu trong vòng | Việc người dùng tự tay làm | Dấu hiệu lớn lên, thấy ngoài ứng dụng |
|---|---|---|---|
| Tự nhận thức | Awareness | Gọi tên điều có thật trong mình | Nhận ra sớm hơn |
| Chấp nhận thực tại | Understanding | Tách sự việc khỏi suy đoán; đặt lên núi | Bớt đẩy thứ không dời được |
| Tự điều chỉnh | Giữa Understanding và Choice | Xem thời tiết, chọn lúc | Biết chờ khi cần |
| Chịu trách nhiệm với những lựa chọn trong phạm vi kiểm soát | Choice, Action | Chọn một ngả và nhận giá của nó | Nói "mình chọn" thay vì "mình phải" |
| Học hỏi và phát triển bản thân liên tục | Reflection | So điều đoán với điều thật | Đoán bớt chắc, hỏi nhiều hơn |
| Kiến tạo cuộc sống có chủ đích | Evolution | Giữ một câu làm nền, bỏ câu hết đúng | Lựa chọn sau dựa trên nền đó |

**Giảm phụ thuộc bằng thiết kế:** khi một câu hỏi đã quen, người dùng cất nó đi và Kiến Tạo thôi hỏi. Sản phẩm mỏng dần theo thời gian.

## 4. User Journey: chuyện của Minh (nhân vật giả)

| Lúc | Điều diễn ra | Điều đổi trong Minh |
|---|---|---|
| Tối thứ Ba | Em gái nhắn vay 40 triệu, lần thứ ba trong năm. Minh định chuyển luôn cho xong, rồi mở Kiến Tạo | Dừng lại một nhịp |
| Gỡ | "Hà nhắn vay 40 triệu" là đã xảy ra. "Giận, sợ mẹ buồn" là có thật. "Nó chỉ nhớ tới mình khi cần tiền" là mình thêm vào | Thấy mình đang giận một điều chưa biết chắc |
| Thời tiết | Ba đêm ngủ ít, vừa đóng học phí. Để sáng mai trả lời | Chọn lúc, không gạt chuyện đi |
| Núi, đường | Hai khoản cũ và cảm xúc của mẹ là núi. Giúp bao nhiêu, trả lời khi nào là đường | Thôi lo thay phần của người khác |
| Các ngả | Chuyển luôn, im lặng, hay gọi hỏi có chuyện gì | Thấy một ngả lúc đầu không có |
| Chọn | Gọi Hà, giúp 10 triệu coi như cho. Đoán: Hà sẽ giận, mẹ sẽ gọi | Nhận đây là lựa chọn của mình |
| Sáng thứ Tư | Minh gọi. Kiến Tạo không có mặt | Hành động ngoài đời |
| 19 ngày sau | Hà mất việc hai tháng nay và không giận. Mẹ không biết chuyện | "Mình hay tự viết nốt câu chuyện của người khác" |
| Về sau | Một chuyện ở công ty, Minh tự gỡ khi đi bộ, không mở ứng dụng | Năng lực đã ở trong người |

Prototype có thêm chuyện của An, với kết quả khó nghe, để thấy việc nhìn lại vẫn có ích khi mọi thứ không êm đẹp.

## 5. Trả lời bốn câu hỏi của Founder

Đây là lập luận thiết kế. Chỉ Self-Pilot mới cho bằng chứng.

1. **Bỏ hết ghi chú, thống kê, quản lý thì còn gì?** Còn phép nhìn: gỡ, đặt, rẽ, đối chiếu. Prototype chứng minh ở mức thiết kế: nó không lưu gì mà hành trình vẫn đi trọn.
2. **Chỉ mở khi có chuyện quan trọng thì có ích không?** Đó chính là cách dùng mặc định. Điều cần kiểm: sau khi dùng, người dùng có thấy thêm ít nhất một lựa chọn chưa thấy lúc đầu không.
3. **Bỏ nhiều ngày rồi quay lại có áp lực không?** Không có ngày, chuỗi, việc tồn hay lời trách nào để hiện ra. Màn hình đầu luôn là cùng một câu hỏi.
4. **Trưởng thành hơn có bớt phụ thuộc không?** Câu hỏi được cất dần. Mở ít đi được coi là dấu hiệu tốt.

**Phản biện mạnh nhất:** một tờ giấy trắng hoặc một người bạn tốt có thể làm được y như vậy. Nếu Self-Pilot cho thấy giấy trắng tốt ngang, không nên xây ứng dụng.

## 6. Prototype và cách đánh giá

**Đã có:** một trang độc lập, hai chuyện mẫu, đi hết từ sự việc đến nền. Không lưu, không gửi dữ liệu, không AI, không chi phí. Đây không phải mã ứng dụng chính thức. Vì E-07 còn hiệu lực, hãy thử bằng chuyện mẫu hoặc chuyện giả định.

**Đề xuất cách thử tiếp, thay cho "14 ngày":** dùng với **ba điều thật sự quan trọng**, khi chúng xảy đến, ghi trên giấy ngoài repo. Một trong ba lần chỉ dùng giấy trắng để so. Câu hỏi sau mỗi lần, không chấm điểm:

- Chuyện trông có khác lúc đầu không?
- Có thấy một lựa chọn mà lúc đầu không thấy không?
- Có làm gì khác đi ngoài đời không?
- Giấy trắng có cho kết quả tương tự không?
- Có lúc nào thấy như đang điền form không? Nếu có, chỗ đó phải thiết kế lại.

**Chưa giải quyết:** người ta mở Kiến Tạo đúng lúc gặp chuyện nặng, nên cần cách chuyển tiếp khi vấn đề vượt phạm vi một công cụ. Hiện là UNKNOWN (OQ-04, OPEN-10-08), Claude không tự soạn. Trước khi có, chỉ nên thử với chuyện vừa sức.

## 7. Founder cần quyết định

| # | Câu hỏi | Đề xuất | Liên quan |
|---|---|---|---|
| 1 | Đổi lõi sản phẩm sang "nhìn rõ một điều, tự chọn bước tiếp"? | Đồng ý, nếu thấy đúng ý gốc sau khi thử prototype | OQ-02, B-08 |
| 2 | Creator Loop là gì trong sản phẩm? | Nhận 7 tên bước làm bản đồ phía sau, không phải quy trình. Hoặc giữ OPEN tới sau khi thử | OQ-03 |
| 3 | Thử theo "ba điều quan trọng" thay cho 14 ngày? | Đồng ý | B-07a, KT-09 |
| 4 | Mặc định không lưu, chỉ giữ câu người dùng tự chọn? | Đồng ý. Cách lưu lâu dài vẫn chờ kiểm chứng bảo mật | OQ-05, C-05 |
| 5 | Câu chữ của các câu hỏi: Founder tự duyệt hay cần chuyên gia xem trước? | Founder tự duyệt cho bản chỉ mình dùng; chuyên gia bắt buộc trước khi có người dùng khác (E-06) | OQ-04, OPEN-11-11 |
| 6 | Thay trang công khai bằng trang concept? | Thay sau khi chọn câu 1. Hiện chưa đụng vào | – |

Chưa cần trả lời ngay: câu chữ mô tả sáu năng lực (OQ-01), khác biệt tên (OQ-07), chỉ số quan sát (OQ-06), PR #8.

**Trạng thái:** ranh giới là [APPROVED]; concept, hình ảnh, prototype, hành trình là [PROPOSED]; bảy bước, loại dữ liệu đời sống, chuyên gia là [OPEN]; giá trị thật với Founder và cách chuyển tiếp khi quá sức là UNKNOWN.

## 8. Giới hạn của lần rà soát

- Repo không có bản ghi các cuộc trao đổi gốc. "Ý tưởng gốc" ở đây dựa trên Charter, FOUNDER_DECISIONS, DECISION_LOG và hai chỉ thị 24/12.
- Chưa có người dùng thật nào thử prototype.
- Các phép nhìn chưa được chuyên gia nào xem.

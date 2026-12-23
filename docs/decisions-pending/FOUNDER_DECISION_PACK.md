# Gói quyết định cho Founder – KIẾN TẠO (BANYA)

> Preparation workstream – not Pilot 2 · Soạn 23/12/2026 · Chỉ tổng hợp câu hỏi đang mở; tài liệu này **không quyết định gì**. Mọi dòng [ĐỀ XUẤT] là gợi ý của người soạn, không có hiệu lực cho đến khi Founder trả lời. Repo công khai: đừng ghi dữ liệu cá nhân thật vào phiếu trả lời.

## Trang 1 – bốn việc gấp (xếp theo mức mở khóa)

Gốc câu hỏi: `docs/source/FOUNDER_DECISIONS.md` (FD), PRD, KT-05, KT-09. Phiếu trả lời ở cuối tệp.

### 1. Bắt đầu 14 ngày thử thủ công (OQ-03, B-07a, OPEN-09-02..06)

**Hỏi:** Có chạy thử 14 ngày trên giấy hoặc tệp riêng không, và "7 bước" của Creator Loop là gì?

Câu chữ hiện có (B-07a, [PROPOSED]): "2 tuần kiểm chứng Creator Loop thủ công, rồi 4 tuần Self-Pilot ứng dụng, chỉ bắt đầu sau khi bước đầu và các approval gate liên quan được thông qua". Nguyên tắc đã duyệt (B-07): không ép đủ 7 bước hay ghi hằng ngày; thiếu dữ liệu = "chưa đủ dữ liệu". **Tên 7 bước không có trong bất kỳ tài liệu nào.**

| Phương án | Được | Mất |
|---|---|---|
| 1A. Founder viết 7 bước rồi chạy | Thử đúng ý tưởng gốc | Founder cần thời gian viết |
| 1B. Chạy với khung trống, tự đặt tên bước khi dùng | Bắt đầu được ngay | Kết quả không kiểm được đúng "7 bước" |
| 1C. Chưa chạy, chờ có 7 bước | Không phải làm lại | Cả chuỗi phía sau đứng yên |

**[ĐỀ XUẤT]** 1A nếu Founder đã có sẵn 7 bước; nếu chưa thì 1B. Kèm: đồng ý khung 14 ngày, giữa kỳ tùy chọn; bản ghi thật chỉ ở ngoài repo; không dùng AI hay dịch vụ ngoài để xử lý; Founder tự chọn nơi lưu và cách sao lưu; chỉ đưa vào repo một dòng kết luận giữ/sửa/bỏ; Founder tự quyết dùng biểu mẫu mà không chờ chuyên gia (biểu mẫu không có chữ chuyên môn).
**Mở khóa:** hoạt động thật đầu tiên (không cần code), rồi cổng G-SP-1 và G-SP-2. **Nếu để treo:** không có bằng chứng sử dụng nào; mọi việc về ứng dụng đứng yên.

### 2. Chọn phương án MVP và danh sách tính năng (OQ-02)

**Hỏi:** MVP đi theo hướng nào, và duyệt những tính năng nào?

- **A. Thủ công trước:** chỉ biểu mẫu/giấy, chưa có ứng dụng. Chi phí 0, không rủi ro dữ liệu số; không kiểm được trải nghiệm ứng dụng.
- **B. Ứng dụng tối giản:** PWA ghi chú có cấu trúc, không AI. Dùng hằng ngày được; xây trước khi biết Creator Loop có giá trị, và cần duyệt kiến trúc/bảo mật.
- **C. Thủ công rồi ứng dụng:** 2 tuần A, sau đó mới quyết định 4 tuần B. Kiểm giá trị trước khi đầu tư; lâu hơn.

Tính năng đề xuất (PRD §6, [PROPOSED], mọi nhập liệu đều tùy chọn): **F-01** ghi chú tự do lưu cục bộ · **F-02** tự gắn nhãn CAP-1..6 (tùy chọn) · **F-03** khung Creator Loop rỗng, bỏ qua được · **F-04** xem lại theo thời gian, không điểm, không streak · **F-05** xuất toàn bộ dữ liệu · **F-06** xóa từng mục và xóa hết · **F-07** trạng thái trung tính "chưa đủ dữ liệu" · **F-08** PWA chạy offline. Không đề xuất: nhắc nhở, thông báo đẩy, gợi ý tự động, AI Coach, phân tích cảm xúc, chia sẻ.

**Lưu ý thiếu sót:** danh sách **không có "nhập lại/khôi phục từ tệp xuất"**, trong khi C-05, KT-12 V-03 và cổng G-SP-5 đều đòi thử khôi phục.
**[ĐỀ XUẤT]** C; duyệt F-01..F-08 và bổ sung một tính năng nhập/khôi phục.
**Mở khóa:** PRD chốt được (G-SP-3), thiết kế kiểm chứng. **Nếu để treo:** KT-05..KT-08 vẫn là nháp, không soạn tiếp được thiết kế chi tiết.

### 3. Câu chữ và tên sáu năng lực (OQ-01, OQ-07)

**Hỏi:** Duyệt mô tả dưới đây không, và dùng tên nào?

| Mã | Tên đã duyệt (FD mục A) | Tên đề xuất | Mô tả đề xuất (nguyên văn, [PROPOSED]) |
|---|---|---|---|
| CAP-1 | Tự nhận thức. | Tự nhận thức | Nhận biết cảm xúc, suy nghĩ, nhu cầu, giá trị, điểm mạnh, giới hạn và các khuôn mẫu hành vi của bản thân. |
| CAP-2 | Chấp nhận thực tại. | Chấp nhận thực tại | Nhìn nhận sự việc như nó đang diễn ra, phân biệt sự thật với diễn giải, chấp nhận những điều ngoài khả năng kiểm soát mà không phủ nhận cảm xúc hay khó khăn thực tế. |
| CAP-3 | Tự điều chỉnh. | Tự điều chỉnh | Nhận biết trạng thái bản thân và từng bước điều chỉnh cảm xúc, suy nghĩ, phản ứng, năng lượng và hành vi phù hợp với hoàn cảnh. |
| CAP-4 | Chịu trách nhiệm với những lựa chọn trong phạm vi kiểm soát. | **Trách nhiệm với lựa chọn** | Nhận diện điều mình có thể kiểm soát, chủ động chịu trách nhiệm với lựa chọn và hành động của bản thân mà không tự đổ lỗi cho những điều ngoài quyền kiểm soát. |
| CAP-5 | Học hỏi và phát triển bản thân liên tục. | **Học hỏi và phát triển liên tục** | Học từ trải nghiệm, phản hồi và sai lầm để từng bước mở rộng hiểu biết, năng lực và khả năng thích nghi. |
| CAP-6 | Kiến tạo cuộc sống có chủ đích. | **Chủ động kiến tạo cuộc sống** | Xác định cuộc sống mình mong muốn, chuyển hóa giá trị và mục tiêu thành lựa chọn, hành động cụ thể, liên tục điều chỉnh hướng đi từ trải nghiệm thực tế. |

Tên khác nhau ở CAP-4, CAP-5, CAP-6 (OQ-07 mới ghi CAP-4 và CAP-6).
Phương án: **3A** duyệt mô tả, giữ tên đã duyệt (khớp Charter §2, không phải sửa mục A) · **3B** duyệt mô tả, đổi sang tên đề xuất (ngắn hơn; phải ghi thay đổi, Charter §2 sẽ lệch) · **3C** sửa câu chữ (ghi bản sửa vào phiếu).
**[ĐỀ XUẤT]** 3A, sau khi Founder tự đọc và sửa chỗ chưa đúng ý.
**Mở khóa:** hàng SG-06 của Safety Gate; dùng mô tả trong sản phẩm. **Nếu để treo:** không chặn việc 1 và 2 (chỉ dùng tên/mã), nhưng mọi tài liệu phải tiếp tục gắn PROPOSED.

### 4. Gộp PR #8 – dòng trạng thái Charter (OQ-08)

**Không phải câu hỏi mới** (Q-02 đã duyệt Charter; CEO 14/12 đồng ý sửa dòng Status). Chỉ còn thao tác merge của Founder. PR #8 ghi: "APPROVED — baseline chính thức (CEO, 06/12/2026, Q-02); thay đổi sau này **qua quyết định của Founder**". Câu được cho phép ngày 06/12 20:55 là "...thay đổi sau này **theo change control**".
Phương án: **4A** merge nguyên trạng · **4B** yêu cầu sửa đúng câu 20:55 rồi merge (khớp B-01; thêm một vòng) · **4C** để sau.
**[ĐỀ XUẤT]** 4B nếu muốn khớp chữ với B-01; 4A chấp nhận được nếu Founder coi hai cách nói là một.
**Mở khóa:** Charter hết ghi DRAFT trên `main`. **Nếu để treo:** người đọc tưởng Charter chưa duyệt.

---

## Phần 2 – Cần trước khi làm ứng dụng (trả lời được sau)

| Mã | Câu hỏi | Hiện đang ghi | Phương án và đánh đổi | [ĐỀ XUẤT] | Mở khóa | Nếu để treo |
|---|---|---|---|---|---|---|
| P-1: OPEN-09-07 = OPEN-10-05 | Ai quyết và dựa vào đâu để chuyển từ thử thủ công sang ứng dụng? | "thuộc Founder/CEO" (KT-09 §6); không có tiêu chí | (a) Founder tự quyết từ giữ/sửa/bỏ: nhẹ, chủ quan. (b) Ghi trước vài câu phải trả lời được: rõ hơn, tốn công | (b), không dùng ngưỡng số | G-SP-2 | Dễ đi tiếp theo quán tính |
| P-2: OPEN-10-07 (G-SP-10), mâu thuẫn N-01 | Có cho viết mã thử (dữ liệu giả) để kiểm chứng kỹ thuật không, và khi nào? | "Xây dựng ứng dụng (code) ... hiện bị cấm"; nhưng KT-12 V-01..V-04 cần bản chạy được mới kiểm được | (a) Sau thử thủ công, cho prototype bỏ đi chỉ dùng dữ liệu giả. (b) Cấm đến khi quyết riêng sau: an toàn, nhưng G-SP-4 không đạt được | (a), quyết sau việc 1 | G-SP-4, G-SP-5, chọn kiến trúc | Chuỗi cổng bị vòng tròn |
| P-3: OQ-05, O-07 | Đồng bộ giữa điện thoại và máy tính, sao lưu, khôi phục theo cách nào? | PRD §8 liệt kê hướng, "KHÔNG chọn" | (a) Xuất/nhập tệp thủ công: không chi phí, không gửi tự động; dễ quên. (b) Dịch vụ do Founder kiểm soát: tiện; cần duyệt riêng, thêm rủi ro. (c) Chỉ một máy: trái C-06 nếu là nơi lưu cuối | Kiểm (a) trước; quyết sau kiểm chứng | Kiến trúc, G-SP-4 | Chưa cần trước thử thủ công; chặn ứng dụng |
| P-4: O-03 | Có mã hóa tệp xuất không, chấp nhận rủi ro mất khóa? | "một phương án cần đánh giá ..., không mặc định" (KT-12 S-4) | (a) Mã hóa: lộ tệp ít hại; mất khóa là mất dữ liệu. (b) Không: khôi phục dễ; tệp lộ là đọc được | Quyết sau thử kịch bản mất khóa (V-05) | V-05 | Chặn G-SP-4 |
| P-5: O-02, O-04, O-05, O-08 | Giữ dữ liệu bao lâu; có khóa ứng dụng không; rủi ro nào chấp nhận; nội dung ghi nhạy cảm đến đâu? | Đều [OPEN]; KT-12 giả định mức nhạy cảm "cao" | Giữ đến khi Founder xóa hoặc đặt thời hạn; khóa máy hoặc thêm khóa ứng dụng; tự đánh giá hoặc nhờ chuyên gia bảo mật | Giữ đến khi xóa; dựa khóa máy; coi nội dung là nhạy cảm cao | Thiết kế bảo mật | Không kết thúc được đánh giá rủi ro |
| P-6: OQ-06 | Quan sát gì trong Self-Pilot mà không tạo áp lực? | KT-08 §4: "Founder có thực sự dùng khi muốn không? Phần nào ... giúp/không giúp? Có gây áp lực ...? Dữ liệu đủ để kết luận chưa...? Giữ/sửa/bỏ điều gì?" | (a) Chỉ câu hỏi định tính: không áp lực, khó so sánh. (b) Thêm vài số đếm tự xem: rõ hơn, dễ thành KPI (trái D-01) | (a) | G-SP-7 | Không có chuẩn đọc kết quả |
| P-7: OPEN-10-02, -03, -04, -06 | Duyệt 10 cổng vào, khung 28 ngày, câu hỏi giai đoạn ứng dụng, và chạy không có chữ chuyên môn? | KT-10 §2, §4, §6.3: "ứng dụng có thật sự dễ dùng hơn bản thủ công không; phần nào gây ma sát; xuất/khôi phục làm yên tâm hay lo lắng; có cảm giác bị theo dõi hoặc bị ép không" | Duyệt nguyên / sửa; chạy không chữ chuyên môn (không chờ chuyên gia) hoặc chờ OQ-04 | Duyệt nguyên; chạy không chữ chuyên môn và ghi rõ | G-SP-9, kế hoạch 4 tuần | Kế hoạch mãi là nháp |
| P-8: ngôn ngữ, nhắc nhở (KT-07 §5) | Giao diện tiếng gì? Có cần nhắc nhở không? | Ngôn ngữ: UNKNOWN. Nhắc nhở: "mặc định không" | Tiếng Việt / tiếng Anh / cả hai; không nhắc / nhắc do người dùng tự bật (nguy cơ áp lực) | Tiếng Việt; không nhắc | UX, chữ giao diện | Không soạn được chữ màn hình |
| P-9: O-06 | Repo `kien-tao` giữ công khai hay chuyển riêng tư? | Readiness Report ghi private; thực tế công khai | (a) Công khai: ruleset miễn phí; lỡ lộ là lộ hẳn. (b) Riêng tư: an toàn hơn; theo Readiness Report, ruleset trên repo riêng tư cần gói trả phí | Kiểm gói GitHub trước; nếu không phát sinh phí thì (b) | An toàn khi ghi kết luận vào repo | Rủi ro lộ còn nguyên |

## Phần 3 – Chỉ cần trước khi bật AI Coach (hoãn được lâu)

Căn cứ đã duyệt (E-06): chuyên gia phải review trước khi bật AI Coach. Để treo phần này **chỉ chặn AI Coach**, không chặn thử thủ công hay ứng dụng không AI.

| Mã | Câu hỏi | Phương án và đánh đổi | [ĐỀ XUẤT] | Mở khóa |
|---|---|---|---|---|
| C-1: OQ-04, OPEN-11-02, -10, OPEN-10-08 | Ai thẩm định, chuyên môn gì, khi nào tìm, nguồn lực; ai soạn cách chuyển tiếp khi gặp vấn đề vượt phạm vi? | Tìm sớm (chủ động, tốn công/có thể tốn tiền) hoặc khi đã quyết làm AI Coach (đỡ tốn, chờ lâu) | Chưa tìm cho đến khi Self-Pilot không AI cho kết quả "giữ" | SG-01..05, SG-10..15 |
| C-2: OPEN-11-04 | "AI Coach" gồm chức năng gì; tóm tắt tự động có tính không? | Định nghĩa rộng (mọi phản hồi từ AI) an toàn hơn; hẹp thì nhanh hơn, dễ lọt | Rộng, theo KT-11 §2 | Phạm vi cổng |
| C-3: OPEN-11-03 | Cổng cho Founder tự dùng và cho người khác có tách riêng? | Tách: nhẹ cho Founder, chặt khi mở rộng. Gộp: đơn giản, nặng | Tách | SG-15 |
| C-4: OPEN-11-05, -08 | Ai viết ca kiểm thử, ai chạy, ai xác nhận; bất đồng thì ai quyết? | Chuyên gia đặt tiêu chí, người độc lập chạy; Founder quyết cuối nhưng có thể trái ý chuyên gia | Không bật nếu chuyên gia không đồng ý | §4 của KT-11 |
| C-5: OPEN-11-06, -07, -09, -11 | Cần tư vấn pháp lý; khi nào thẩm định lại; hồ sơ chuyên gia lưu đâu; nội dung tĩnh có cần cổng? | Chặt thì an toàn, tốn công; lỏng thì nhanh, rủi ro | Hồ sơ lưu ngoài repo; thẩm định lại khi đổi mô hình/prompt/nội dung; ba ý còn lại hỏi chuyên gia | SG-12, EV-8 |

## Không cần trả lời lại

- **OQ-09 (= OPEN-09-01, OPEN-10-01, OPEN-11-01, O-01), mã KT-09..KT-12:** CEO 14/12 22:24 đã duyệt **có điều kiện** ("nếu không gây ảnh hưởng gì thì duyệt"; phát hiện ảnh hưởng thì hỏi lại). Các tài liệu chưa đổi nhãn (xem CONSISTENCY_CHECK).
- Q-02..Q-13: đã trả lời (DECISION_LOG 06/12 17:13 và 17:17).

## Phiếu trả lời (sao chép, điền, gửi lại)

```text
TRẢ LỜI CỦA FOUNDER – ngày: ____
1. Thử thủ công 14 ngày: [1A / 1B / 1C / khác]
   7 bước (nếu 1A): 1.__ 2.__ 3.__ 4.__ 5.__ 6.__ 7.__
   Đồng ý các điều kiện kèm theo: [có / sửa: ____]
   Ngày bắt đầu: ____
2. MVP: [A / B / C]
   Tính năng duyệt: [F-01..F-08 / bỏ: ____]   Thêm nhập/khôi phục: [có / không]
3. Sáu năng lực: [3A / 3B / 3C]   Câu chữ sửa: ____
4. PR #8: [4A / 4B / 4C]

(Tùy chọn, trả lời sau)
P-1: __  P-2: __  P-3: __  P-4: __  P-5: __  P-6: __  P-7: __  P-8: __  P-9: __
C-1: __  C-2: __  C-3: __  C-4: __  C-5: __
```

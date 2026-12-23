# KT-12 Data Flow, Threat Model, Privacy và Security Design (đề xuất)

> Preparation workstream – not Pilot 2 · Mức tài liệu, KHÔNG code · Mã KT-12 là [PROPOSED], chờ Founder xác nhận (OQ-09).
> Tài liệu này KHÔNG duyệt kiến trúc, bảo mật, hosting, ngân sách AI hay G1. Mọi mục [PROPOSED] chỉ là đề xuất để Founder/CEO xem xét và kiểm chứng.

Nhãn: [APPROVED] = đã được CEO/Founder duyệt (ghi trong `docs/source/FOUNDER_DECISIONS.md`, mục C, E, B của PR #3 @134ff57); [PROPOSED] = đề xuất chưa là quyết định; [OPEN] = cần Founder trả lời; UNKNOWN = chưa có nguồn.

## 0. Phạm vi, phụ thuộc, tránh trùng lặp

| Hạng mục | Nội dung |
|---|---|
| Phụ thuộc | KT-04 (`docs/privacy/KT-04_data_inventory_and_risks.md`, trên main): DI-01..DI-10 và PR-01..PR-07 |
| Tham chiếu PR #3 @134ff57 (đã merge 14/12/2026) | `docs/prd/KT-06_PRD.md` §6 (F-01..F-08, [PROPOSED]) và §8 (các hướng lưu trữ/đồng bộ/backup/encryption/recovery cần so sánh); `docs/source/FOUNDER_DECISIONS.md` mục B..F |
| Không lặp lại | KT-04 (inventory dạng UNKNOWN) và PRD §8 (bảng hướng cần đánh giá). Tài liệu này chỉ thêm: luồng dữ liệu, mô hình đe dọa, nguyên tắc privacy/security, tiêu chí kiểm chứng. Không chọn phương án nào ở PRD §8 |
| Ngoài phạm vi | Code, chọn công nghệ/hosting/VPN, AI Coach (bị chặn bởi E-06), dữ liệu thật, nội dung chuyên môn tâm lý/y tế |
| Không áp dụng | Khung công nghệ và mã TU của English Teacher |

Chú ý: khi soạn, PR #3 chưa merge nên các ID C-xx, E-xx, B-xx, F-xx, OQ-xx, X-xx trích từ PR #3 @134ff57 (nhánh `claude/kt-05-a1-prd-prep`); cần xác nhận lại sau khi PR #3 merge (đã merge 14/12/2026 đúng head 134ff57). Quy ước: F-xx = tính năng PRD (F-01..F-08), OQ-xx = câu hỏi mở (liên quan tài liệu này: OQ-02, OQ-05, OQ-09). Nếu tài liệu từ PR #3 đổi ID, tài liệu này cần cập nhật tham chiếu.

## 1. Ràng buộc đã duyệt dùng làm đầu vào [APPROVED]

| Ref | Nội dung rút gọn | Nguồn |
|---|---|---|
| C-01 | Local-first, dữ liệu thuộc quyền kiểm soát của Founder | CEO 17:13 Q-04 |
| C-02 | Không tự động gửi dữ liệu cá nhân lên cloud/dịch vụ ngoài | Q-04 |
| C-03 | Không đưa dữ liệu thật vào repository, đặc biệt repo công khai | Q-04 |
| C-04 | Founder có quyền xuất và xóa dữ liệu | Q-04 |
| C-05 | Đồng bộ, backup, encryption, recovery phải được thiết kế và kiểm chứng trước khi duyệt kiến trúc | Q-04 |
| C-06 | Không mặc định một thiết bị là nơi lưu cuối cùng | Q-04 |
| C-07/E-04 | Không dùng dữ liệu cá nhân ngoài mục đích Founder đồng ý | Q-06 |
| C-08/E-05 | Không chi phí định kỳ trong Self-Pilot; dịch vụ ngoài/API AI cần duyệt riêng | Q-12, Q-06 |
| B-02, B-03 | MVP chỉ Founder; không tài khoản, đăng nhập, thu phí, phát hành | Q-03, Q-10 |
| B-05 | Chưa duyệt công nghệ lưu trữ, hosting, VPN, đồng bộ cho tới khi kiểm chứng kỹ thuật và bảo mật xong | Q-11 |
| E-06, E-07 | Chuyên gia review trước khi bật AI Coach; giai đoạn này không code, không AI Coach, không dữ liệu thật | Q-08; CEO 17:13, 17:17 |

## 2. Data inventory mở rộng theo tính năng đề xuất [PROPOSED]

KT-04 để mọi loại dữ liệu là UNKNOWN vì chưa có mô tả tính năng. PRD §6 [PROPOSED] cho phép suy ra các loại dữ liệu sau. Đây là suy ra có điều kiện: nếu Founder không duyệt F-01..F-08 thì bảng này vô hiệu.

| ID | Loại dữ liệu | Phát sinh từ | Mức nhạy cảm | Ghi chú |
|---|---|---|---|---|
| DF-D1 | Nội dung ghi chú tự do của Founder | F-01 | [OPEN] giả định cao (có thể chứa nội dung tâm lý/sức khỏe, PR-06 của KT-04) | Founder nhập; mức nhạy cảm cần Founder xác nhận |
| DF-D2 | Nhãn gắn CAP-1..6 | F-02 | Trung bình (giả định) | Siêu dữ liệu về nội dung |
| DF-D3 | Nội dung từng bước Creator Loop | F-03 | [OPEN] | Số bước và tên bước UNKNOWN (OQ-03 OPEN) |
| DF-D4 | Dấu thời gian tạo/sửa mục | F-04 | Thấp đến trung bình | Có thể suy ra thói quen sinh hoạt |
| DF-D5 | Tệp xuất | F-05 | Bằng DF-D1..D4 gộp lại | Rời khỏi vùng kiểm soát của ứng dụng; rủi ro cao nhất khi lưu sai chỗ |
| DF-D6 | Metadata kỹ thuật cục bộ (phiên bản dữ liệu, khóa mã hóa nếu có) | F-08; PRD §8 | Cao nếu là khóa | Mất khóa = mất dữ liệu |
| DF-D7 | Dữ liệu định danh (tên, email, ID thiết bị) | Không có | Không thu thập | Phù hợp B-02 (không tài khoản). Đề xuất giữ nguyên tắc "không thu" |
| DF-D8 | Telemetry/analytics/crash report | Không có | Không thu thập | Đề xuất [PROPOSED]: mặc định không có; thêm cần câu hỏi riêng (C-02) |

Quan sát hành vi cho Self-Pilot (KT-08 §4, OQ-06 OPEN) chỉ là ghi chép thủ công của Founder, không phải telemetry tự động.

## 3. Data flow [PROPOSED]

Mô tả logic, không gắn công nghệ. Ranh giới tin cậy (TB) là nơi dữ liệu đổi mức kiểm soát.

### 3.1 Thành phần
- Founder (người dùng duy nhất).
- Thiết bị Founder (điện thoại, máy tính) chạy vỏ PWA offline (F-08).
- Kho cục bộ trên thiết bị (hình thức UNKNOWN, PRD §8).
- Tệp xuất/backup do Founder giữ (F-05).
- Repo public `LuyenLe/kien-tao` (chỉ tài liệu, ranh giới dữ liệu thật bị cấm, C-03).
- Dịch vụ ngoài (đồng bộ, hosting, AI): [OPEN], chưa duyệt, mặc định không có.

### 3.2 Luồng

| ID | Luồng | Mặc định đề xuất | Ranh giới | Ràng buộc |
|---|---|---|---|---|
| FL-1 | Founder nhập → kho cục bộ | Cho phép | TB-1 (Founder ↔ thiết bị) | C-01 |
| FL-2 | Kho cục bộ → hiển thị xem lại | Cho phép, không tính điểm/streak | Trong thiết bị | E-03, D-01 |
| FL-3 | Kho cục bộ → tệp xuất | Chỉ khi Founder chủ động | TB-2 (thiết bị ↔ tệp ngoài ứng dụng) | C-04; tệp có thể cần mã hóa [OPEN] |
| FL-4 | Tệp xuất → thiết bị khác (đồng bộ thủ công) | Chỉ khi Founder chủ động | TB-2, TB-3 (thiết bị ↔ thiết bị) | C-06; phương án [OPEN] (OQ-05) |
| FL-5 | Tệp xuất → nhập lại/khôi phục | Chỉ khi Founder chủ động; cần kiểm chứng trước Self-Pilot ứng dụng | TB-2 | C-05 |
| FL-6 | Xóa mục/xóa toàn bộ | Có xác nhận; phải xóa cả bản trong kho cục bộ; bản đã xuất không tự xóa được | TB-1, TB-2 | C-04; rủi ro T-09 |
| FL-7 | Bất kỳ luồng ra ngoài tự động (cloud, API AI, analytics) | CẤM (không có) | TB-4 (thiết bị ↔ Internet) | C-02, C-08, E-05, E-07 |
| FL-8 | Dữ liệu thật → repo/PR/issue/chat | CẤM | TB-5 (Founder/thiết bị ↔ repo public) | C-03 |

Sơ đồ (văn bản):

```
Founder --FL-1--> [Thiết bị: PWA + kho cục bộ] --FL-3--> [Tệp xuất/backup do Founder giữ]
                          ^                                    |
                          |------------- FL-5 (khôi phục) -----|
                          \--FL-4--> [Thiết bị khác] (thủ công, phương án OPEN)
Không có đường tự động tới Internet/cloud/AI (FL-7 CẤM). Không có đường tới repo public (FL-8 CẤM).
```

Giai đoạn Creator Loop thủ công 14 ngày (KT-08): dữ liệu nằm trong biểu mẫu giấy/tệp riêng của Founder ngoài repo, không đi qua FL-1..FL-6; luồng duy nhất cần quan tâm là FL-8.

## 4. Threat model [PROPOSED]

Phương pháp: STRIDE rút gọn trên các ranh giới ở §3. Mức rủi ro (T/V/Cao) là đánh giá sơ bộ của tác giả tài liệu, chưa được Verifier hay chuyên gia bảo mật xác nhận; Founder/CEO quyết định mức chấp nhận.

### 4.1 Tài sản và đối tượng đe dọa
- Tài sản: DF-D1..D6 (nội dung ghi chú, tệp xuất, khóa).
- Đối tượng/kịch bản: người khác dùng chung thiết bị; thiết bị mất/hỏng; sai sót của chính Founder; mã/dịch vụ bên thứ ba; kẻ tấn công từ xa (nếu sau này có mạng); AI/Builder vô tình đưa dữ liệu vào repo public.
- Ngoài mô hình (giả định, [OPEN]): kẻ tấn công cấp nhà nước; chiếm quyền root thiết bị.

### 4.2 Danh mục đe dọa

| ID | Đe dọa | Ranh giới | Liên hệ KT-04 | Mức sơ bộ | Giảm thiểu đề xuất [PROPOSED] |
|---|---|---|---|---|---|
| T-01 | Dữ liệu thật hoặc token bị commit/dán vào repo public, PR, issue, log | TB-5 | PR-02 | Cao (repo public, không hoàn tác được lịch sử) | Quy tắc C-03; chỉ dùng dữ liệu giả; kiểm tra mẫu bí mật trước khi push (xem §6); không gửi token qua chat |
| T-02 | Mất dữ liệu cục bộ (xóa dữ liệu trình duyệt, hỏng/mất thiết bị) | TB-1 | PR-03 | Cao (C-06 cấm mặc định 1 thiết bị) | Backup do Founder chủ động; thử khôi phục (§5, V-03) |
| T-03 | Mất khóa mã hóa dẫn tới mất vĩnh viễn dữ liệu | TB-2 | PRD §8 | Cao nếu chọn mã hóa | Đánh đổi mã hóa so với khả năng khôi phục phải được Founder quyết định (O-03) |
| T-04 | Người khác truy cập thiết bị đang mở/mở khóa và đọc ghi chú | TB-1 | PR-06 | Trung bình (giả định) | Dựa vào khóa thiết bị; có cần khóa ứng dụng hay không: [OPEN] (O-04) |
| T-05 | Tệp xuất để ở nơi không an toàn (thư mục đồng bộ cloud cá nhân, email, ổ chia sẻ), vô tình vi phạm C-02 | TB-2 | PR-04 | Cao | Hướng dẫn Founder nơi lưu; cảnh báo khi xuất; xuất là hành động thủ công (FL-3) |
| T-06 | Dịch vụ bên thứ ba (đồng bộ, hosting, AI) nhận dữ liệu cá nhân ngoài phạm vi | TB-4 | PR-04, PR-07 | Cao nếu được thêm | Mặc định không có (FL-7); mọi dịch vụ ngoài cần Founder duyệt riêng, kèm đánh giá riêng |
| T-07 | Mã nguồn/thư viện của bên thứ ba có lỗ hổng hoặc gửi dữ liệu ra ngoài (chuỗi cung ứng) | Trong thiết bị | – | Trung bình đến cao | Giữ phụ thuộc tối thiểu; rà soát khi chọn công nghệ (sau G1 của KT); không tải tài nguyên từ máy chủ ngoài khi chạy, nếu có thể |
| T-08 | Mã độc hoặc tệp nhập (FL-5) bị chỉnh sửa gây lỗi/hỏng dữ liệu | TB-2 | – | Trung bình | Kiểm tra định dạng và phiên bản khi nhập; không thực thi nội dung nhập; nhập là thao tác có xác nhận |
| T-09 | "Xóa" không thực sự xóa (bản xuất, bản backup, bộ nhớ đệm trình duyệt còn lại) | TB-1, TB-2 | PR-03 | Trung bình | Nêu rõ cho Founder những nơi còn bản sao; quy trình xóa gồm cả tệp xuất do Founder tự xử lý |
| T-10 | Rò rỉ qua metadata (dấu thời gian, nhãn CAP) khi chia sẻ ảnh chụp màn hình/tệp | TB-2 | – | Thấp đến trung bình | Nhắc Founder khi xuất; không đưa vào báo cáo repo |
| T-11 | Nội dung nhạy cảm Founder nhập bị diễn giải như lời khuyên chuyên môn/phán đoán | Trong sản phẩm | PR-06; E-01 | Trung bình | Giao diện không chẩn đoán, không phán đoán (E-01, E-02); chuyên gia review khi có nội dung chuyên môn (E-06) |
| T-12 | Streak/điểm/nhắc nhở tạo áp lực, thao túng hoặc phụ thuộc | Trong sản phẩm | – | Trung bình | Không có các cơ chế đó (E-03, D-01); đây là rủi ro privacy-dignity, không phải bảo mật kỹ thuật |
| T-13 | AI Coach (tương lai) gửi nội dung nhạy cảm lên dịch vụ ngoài, hoặc đưa lời khuyên vượt phạm vi | TB-4 | – | Cao | Bị chặn: E-06, E-07; chỉ xem xét sau khi có thẩm định chuyên môn và Safety Gate (KT-11 đề xuất) và duyệt ngân sách AI riêng |
| T-14 | Builder/agent (AI) vô tình dùng dữ liệu thật trong tài liệu, ví dụ hoặc kiểm thử | TB-5 | PR-02 | Trung bình | Dữ liệu ví dụ luôn là giả và gắn nhãn "giả"; Verifier kiểm tra |

### 4.3 Mức chấp nhận rủi ro
Chưa có chuẩn nào từ Founder: [OPEN] (O-05). Không tự đặt ngưỡng.

## 5. Tiêu chí kiểm chứng trước khi duyệt kiến trúc [PROPOSED]

C-05 và B-05 yêu cầu kiểm chứng trước khi duyệt. Danh sách dưới đây là các việc cần chứng minh được; không chọn phương án, chỉ nêu "bằng chứng cần có". Kiểm chứng chạy ở giai đoạn sau, với dữ liệu giả.

| ID | Cần chứng minh | Gắn với | Bằng chứng mong đợi |
|---|---|---|---|
| V-01 | Ứng dụng hoạt động offline và không phát yêu cầu mạng chứa dữ liệu người dùng | C-02, FL-7 | Quan sát lưu lượng mạng khi dùng với dữ liệu giả: không có gửi dữ liệu |
| V-02 | Founder xuất được toàn bộ dữ liệu ra tệp mở được ngoài ứng dụng | C-04, FL-3 | Đối chiếu số mục xuất với số mục trong kho |
| V-03 | Khôi phục từ tệp xuất vào thiết bị sạch cho kết quả đúng | C-05, FL-5, T-02 | Đối chiếu trước/sau; kể cả thiết bị thứ hai (C-06) |
| V-04 | Xóa một mục và xóa toàn bộ loại bỏ dữ liệu khỏi kho cục bộ | C-04, FL-6 | Kiểm tra kho sau xóa; liệt kê nơi còn bản sao (T-09) |
| V-05 | Nếu dùng mã hóa: mất khóa/quên mật khẩu hậu quả là gì và Founder chấp nhận không | T-03 | Thử nghiệm kịch bản mất khóa; Founder xác nhận (O-03) |
| V-06 | Không có token/dữ liệu thật trong repo và lịch sử | C-03, T-01 | Quét repo trước mỗi PR (§6) |
| V-07 | Danh sách phụ thuộc bên thứ ba đã rà soát, không phụ thuộc phát dữ liệu ra ngoài | T-07 | Danh sách phụ thuộc và kết quả rà soát |
| V-08 | Đồng bộ thiết bị (nếu có) không vi phạm C-02, Q-12 | FL-4 | Mô tả luồng và chi phí; Founder duyệt riêng |

Không kiểm chứng nào trong bảng trên đã được thực hiện. Trạng thái: chưa chạy.

## 6. Quy tắc vận hành cho repo public và quy trình làm việc [PROPOSED]

Kế thừa C-03 và KT-04 PR-02; không phải quyết định mới về kiến trúc.

1. Không commit, dán vào PR/issue/chat: dữ liệu thật của Founder, token, khóa, mật khẩu, tệp xuất thật, ảnh chụp màn hình chứa nội dung thật.
2. Ví dụ trong tài liệu luôn là dữ liệu giả, gắn nhãn "giả".
3. Trước khi push: rà `git diff` tìm chuỗi giống token/khóa/email/số điện thoại; nếu nghi ngờ, dừng và báo.
4. Nếu bí mật lỡ vào repo public: coi là đã lộ (lịch sử công khai); thu hồi/đổi bí mật; báo CEO; việc viết lại lịch sử cần quyết định riêng.
5. Không lưu secret trong repo sản phẩm (nguyên tắc chung của Factory, `AI_FACTORY_REVISION_2.3.md` mục "Không lưu bí mật").
6. Khác biệt cần báo: Readiness Report ghi kien-tao là private nhưng repo hiện là public (X-06 trong PR #3 @134ff57); chưa có quyết định đổi hiển thị. [OPEN] (O-06).

## 7. Nguyên tắc privacy đề xuất [PROPOSED]

Đây là cách diễn đạt lại C-01..C-08 và E-01..E-07 thành nguyên tắc kiểm tra được, không thêm yêu cầu pháp lý nào.

| ID | Nguyên tắc | Cơ sở |
|---|---|---|
| P-1 | Thu tối thiểu: chỉ lưu nội dung Founder chủ động nhập; không tài khoản, không định danh | Charter §5; B-02; DF-D7 |
| P-2 | Mục đích hẹp: dữ liệu chỉ dùng cho Founder tự xem lại và tự xuất; không dùng cho mục đích khác | C-07/E-04 |
| P-3 | Không gửi ra ngoài theo mặc định; không telemetry | C-02; DF-D8 |
| P-4 | Kiểm soát của Founder: xuất, xóa, từ chối nhập bất kỳ mục nào | C-04; Q-05 (không ép ghi chép) |
| P-5 | Minh bạch: giao diện nói rõ dữ liệu nằm ở đâu và xóa gồm những gì | T-09 |
| P-6 | Không dùng dữ liệu để gây áp lực: không streak, không điểm, không kết luận khi thiếu dữ liệu | E-03, D-01, D-02 |
| P-7 | Mở rộng người dùng khác là quyết định riêng và đòi hỏi đánh giá privacy/đồng ý/thẩm định mới; phân tích hiện tại không áp dụng cho họ | B-03, E-06 |

Căn cứ pháp lý, đồng ý, quyền người dùng khác: UNKNOWN; không đánh giá vì MVP chỉ có Founder. Cần luật sư/chuyên gia nếu mở rộng.

## 8. Nguyên tắc security đề xuất [PROPOSED]

| ID | Nguyên tắc | Ghi chú |
|---|---|---|
| S-1 | Bề mặt tấn công tối thiểu: không máy chủ, không tài khoản, không API do dự án vận hành trong MVP | Phù hợp B-02, C-08; chưa phải quyết định kiến trúc |
| S-2 | Phụ thuộc tối thiểu và rà soát (T-07) | Khi có công nghệ được duyệt |
| S-3 | Mặc định từ chối kết nối ra ngoài; thêm kết nối ra ngoài cần duyệt riêng | FL-7 |
| S-4 | Mã hóa tệp xuất/lưu trữ là một phương án cần đánh giá cùng rủi ro mất khóa, không mặc định | PRD §8; T-03 |
| S-5 | Bí mật không bao giờ nằm trong repo | §6 |
| S-6 | Mọi thay đổi bảo mật/kiến trúc qua cổng duyệt của Founder/CEO; agent không tự duyệt | Chỉ thị CEO 17:13, 17:17 |

## 9. Truy vết sang KT-04

| KT-04 | Xử lý trong tài liệu này |
|---|---|
| DI-01..DI-04 | Đề xuất có điều kiện ở §2 (DF-D1..D8); vẫn chờ Founder duyệt tính năng |
| DI-05 (lưu trữ) | Chưa chọn; luồng ở §3, kiểm chứng ở §5 |
| DI-06 (lưu giữ/xóa) | FL-6, V-04, T-09; thời hạn lưu giữ [OPEN] (O-02) |
| DI-07 (bên thứ ba) | Mặc định không có (FL-7, T-06) |
| DI-08 (đồng ý/pháp lý) | Chỉ Founder; mở rộng cần đánh giá riêng (P-7) |
| DI-09 (truy cập nội bộ) | Chỉ Founder; không vai trò khác (B-02) |
| DI-10 (dữ liệu Self-Pilot) | Thủ công ngoài repo ở giai đoạn 14 ngày; giai đoạn ứng dụng theo §3 |
| PR-01..PR-07 | PR-01→P-1; PR-02→T-01, T-14, §6; PR-03→T-02, T-09; PR-04→T-05, T-06; PR-05→P-7; PR-06→T-04, T-11; PR-07→P-3, S-1 |

## 10. Câu hỏi còn OPEN cho Founder/CEO

| ID | Câu hỏi | Nhãn |
|---|---|---|
| O-01 | Xác nhận mã KT-12 (và KT-09..KT-11) trong registry; trùng OQ-09 ở PR #3 @134ff57 | [OPEN] |
| O-02 | Thời hạn lưu giữ dữ liệu và quy trình xóa chi tiết (gồm bản xuất/backup) | [OPEN] |
| O-03 | Có mã hóa tệp xuất/lưu trữ không; chấp nhận rủi ro mất khóa ở mức nào? (liên quan OQ-05 ở PR #3 @134ff57) | [OPEN] |
| O-04 | Có cần khóa riêng cho ứng dụng (ngoài khóa thiết bị) không? | [OPEN] |
| O-05 | Mức chấp nhận rủi ro và phạm vi kẻ tấn công cần xét (§4.1, §4.3) | [OPEN] |
| O-06 | Repo `kien-tao` là public trong khi Readiness Report ghi private: giữ public hay chuyển private? (không agent nào đổi) | [OPEN] |
| O-07 | Có cho phép đồng bộ giữa thiết bị không, và nếu có thì cơ chế nào (thủ công hay dịch vụ do Founder kiểm soát)? | [OPEN] (OQ-05) |
| O-08 | Mức nhạy cảm của nội dung Founder nhập (giả định cao ở DF-D1); có cần chuyên gia privacy/bảo mật xem xét độc lập không? | [OPEN] |

## 11. Giới hạn của tài liệu

- Không có xác minh thực nghiệm; mọi mức rủi ro là đánh giá sơ bộ.
- Phụ thuộc vào tính năng PRD §6 đang [PROPOSED] chưa được Founder duyệt.
- Không phải tư vấn pháp lý.
- Không thay thế Verifier hay chuyên gia bảo mật độc lập.

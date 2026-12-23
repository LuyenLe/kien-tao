# Kiểm tra nhất quán tài liệu KIẾN TẠO – 23/12/2026

> Preparation workstream – not Pilot 2 · Đối chiếu toàn bộ `docs/`, `README.md`, `DECISION_LOG.md` (repo ai-factory, nhánh `state`, bản cuối 14/12 22:24), nhánh PR #8 và hai tài liệu nền của ai-factory (Readiness Report v1.2.1, Revision 2.3). Đường dẫn dưới đây tính từ `docs/`. Số dòng theo bản sau khi sửa (số dòng cũ không đổi).

## 1. Mâu thuẫn và thiếu sót nội dung (CHƯA sửa – cần người có thẩm quyền)

| ID | Mức | Vị trí | Phát hiện |
|---|---|---|---|
| N-01 | Cao | `self-pilot/KT-10_self_pilot_plan.md:43,49`; `security/KT-12_dataflow_threat_privacy_security.md:123,127-130` | Vòng phụ thuộc: cổng G-SP-4 đòi kiểm chứng V-01..V-08 (cần ứng dụng chạy được) trước khi duyệt kiến trúc, trong khi code đang bị cấm (G-SP-10). Chưa có lối cho prototype dùng dữ liệu giả. |
| N-02 | Cao | `prd/KT-06_PRD.md:34-35`; `security/...:129`; `self-pilot/...:44`; `source/FOUNDER_DECISIONS.md:58` | PRD có xuất (F-05) và xóa (F-06) nhưng không có tính năng nhập/khôi phục, trong khi C-05, V-03, G-SP-5 đòi khôi phục được. |
| N-03 | Trung bình | `source/FOUNDER_DECISIONS.md:97`; `prd/KT-06_PRD.md` X-05 | OQ-07 và X-05 chỉ nêu tên CAP-4, CAP-6 khác; CAP-5 cũng khác ("Học hỏi và phát triển bản thân liên tục" ở mục A, bỏ chữ "bản thân" ở A2). |
| N-04 | Trung bình | `prototype-prep/KT-08_prototype_prep.md:16`; `creator-loop-manual/KT-09_manual_trial_protocol.md` §3 | KT-08 đòi OQ-01..OQ-03 trước thử thủ công; điều kiện vào của KT-09 (ENT-01..06) không đòi OQ-01, OQ-02. |
| N-05 | Trung bình | DECISION_LOG 06/12 17:13 (Q-05) so với 17:17 | 17:13 ghi "Chọn cấu trúc thử nghiệm 6 tuần" trong khối [APPROVED]; 17:17 ghi "phương án Q-05 và Q-08 giữ PROPOSED". Tài liệu đang theo 17:17 (B-07a, B-10). Founder nên xác nhận một lần. |
| N-06 | Trung bình | Nhánh PR #8, `source/CHARTER.md:3` | PR #8 ghi "thay đổi sau này qua quyết định của Founder"; câu được cho phép (DECISION_LOG 20:55, FD OQ-08) và B-01 ghi "theo change control". |
| N-07 | Trung bình | `source/FOUNDER_DECISIONS.md:38` | "Change control" được dẫn nhưng không tài liệu nào định nghĩa quy trình. |
| N-08 | Thấp | `creator-loop-manual/KT-09_manual_trial_protocol.md:106-107` | ID D-01, D-02 (dependency) trùng D-01, D-02 của FOUNDER_DECISIONS, mà chính KT-09 cũng dẫn (§8). Tương tự, T-xx và R-xx dùng nhiều nghĩa giữa KT-09, KT-10, KT-12. |
| N-09 | Thấp | `discovery/KT-02_gap_log.md` | Mã Q-01..Q-13 vừa là câu hỏi KT-02 vừa là câu trả lời CEO; nội dung Q-05 của hai bên không cùng phạm vi (tiêu chí học được so với cấu trúc thử nghiệm). |
| N-10 | Thấp | `prd/KT-06_PRD.md:30` và bảng §6 | CAP-2, CAP-3 chỉ có nhãn gắn tùy chọn (F-02), không tính năng riêng; Charter §9 đòi sản phẩm phản ánh sáu năng lực. |
| N-11 | Thấp | `ux/KT-07_ux_journey.md` §5; `prd/KT-06_PRD.md` §2, §7 | Còn UNKNOWN chưa có mã câu hỏi: ngôn ngữ giao diện, vấn đề người dùng, khả năng truy cập, hiệu năng. |

## 2. Nhãn [APPROVED] và căn cứ

- **Không thấy** nhãn [APPROVED] nào ở mục B–E của FOUNDER_DECISIONS thiếu căn cứ trong DECISION_LOG (khối 06/12 17:13, 17:17). Riêng N-05 về phạm vi Q-05.
- Mục A (tên CAP-1..6 [APPROVED]): DECISION_LOG không có khối phê duyệt riêng; chỉ có ghi nhận heartbeat 06/12. Căn cứ nằm ở Readiness Report §6.1 (CEO cung cấp tên ngày 06/12) và Charter §2 (Q-02). Nên coi là đủ nhưng gián tiếp.
- OQ-08 (FD dòng 98) gắn [APPROVED]: căn cứ Q-02 và khối 20:55 (làm rõ của phiên điều phối), được CEO xác nhận thêm 14/12 22:24.
- **Chiều ngược lại – đã duyệt nhưng tài liệu vẫn ghi chờ:** CEO 14/12 22:24 duyệt có điều kiện mã KT-09..KT-12. Vẫn ghi chờ xác nhận tại: `source/FOUNDER_DECISIONS.md:99` (OQ-09); `prd/KT-06_PRD.md:82`; `creator-loop-manual/...:3,19,32,88`; `self-pilot/...:3,143`; `safety/...:3,144,168`; `security/...:3,193`. Không sửa vì đây là nhãn và quyết định; CEO/Founder xác nhận cách ghi.

## 3. Tham chiếu ngoài repo và trạng thái ở nơi khác (không sửa)

- "Readiness Report 6.1/6.4" (`requirements/KT-05_mvp_options.md:5`, `prd/KT-06_PRD.md:85,88`) và "AI_FACTORY_REVISION_2.3.md" (`security/...` §6 mục 5): nằm ở repo ai-factory (`docs/policy/`, `docs/source/`), người đọc repo này không mở được. Nội dung dẫn có tồn tại.
- Readiness Report ghi `kien-tao` private, thực tế công khai (đã nêu ở X-06, O-06).
- Readiness Report §6.1 đòi Charter có dòng "approved" mới làm cơ sở PRD; trên `main` vẫn ghi DRAFT cho đến khi PR #8 được merge (X-04).
- ai-factory nhánh `state`: `PROJECT_REGISTRY.md` còn ghi "Charter chưa approved", "Discovery only"; `TASK_REGISTRY.csv` còn ghi KT-* là `verified_pr_open` dù PR #2..#7 đã merge.
- `source/CHARTER.md:3` còn DRAFT: thuộc PR #8, không đụng.

## 4. Các dòng đã sửa (chỉ trạng thái cũ và tham chiếu sai; không đổi ý nghĩa, nhãn, quyết định)

| Tệp:dòng | Thay đổi |
|---|---|
| `discovery/KT-01_known_info_index.md:3` | Thêm ghi chú "ảnh chụp tại thời điểm soạn", dẫn sang FOUNDER_DECISIONS |
| `discovery/KT-02_gap_log.md:3` | Như trên (các câu [PENDING] đã được trả lời) |
| `privacy/KT-04_data_inventory_and_risks.md:3` | Như trên (mục C nay đã có nội dung) |
| `creator-loop-manual/KT-09_manual_trial_protocol.md:7` | Ghi PR #3 đã merge 14/12; "nhánh PR #3" thành "nay trên main" |
| `creator-loop-manual/KT-09_manual_trial_protocol.md:106` | PR #3 đã merge; phần còn chờ là Founder review, OQ-03, OQ-06 |
| `self-pilot/KT-10_self_pilot_plan.md:13` | PR #3..#5 đã merge 14/12; "các PR đó" thành "các tài liệu đó" |
| `self-pilot/KT-10_self_pilot_plan.md:124` | R-08: đã Verifier PASS và merge |
| `safety/KT-11_expert_review_and_safety_gate_matrix.md:13` | PR #5 "chờ merge" thành đã merge |
| `safety/KT-11_expert_review_and_safety_gate_matrix.md:14` | PR #3 đã merge 14/12 |
| `safety/KT-11_expert_review_and_safety_gate_matrix.md:176` | Thêm "đã merge 14/12" |
| `security/KT-12_dataflow_threat_privacy_security.md:13` | "(chưa merge)" thành "(đã merge 14/12/2026)" |
| `security/KT-12_dataflow_threat_privacy_security.md:18` | PR #3 đã merge đúng head 134ff57 |
| `prd/KT-06_PRD.md:5` | Sửa tham chiếu mã: F-xx là tính năng ở §6, Q-xx ở KT-02, câu hỏi mở là OQ-xx |
| `prd/KT-06_PRD.md:82` | "ở registry trạng thái todo" thành "đã soạn và merge 14/12/2026" (giữ nguyên phần chờ xác nhận) |
| `source/FOUNDER_DECISIONS.md:98` | "chưa thực hiện trong PR này" thành "chưa vào main (PR #8 chờ Founder merge)" |
| `source/SOURCE_INDEX.md:10` | Ghi số PR #8 đang chờ merge |
| `source/SOURCE_INDEX.md:14-16` | Thêm 3 dòng cho các thư mục còn thiếu trong chỉ mục |

Không commit, không push, không merge.

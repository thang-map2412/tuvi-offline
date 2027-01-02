# PROJECT_STATE v2.43: kiểm kê luận cung Mệnh và cung Thân (02/01/2027)
HTML không đổi: TuVi_v2_27_1.html, SHA-256 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d (trùng từng byte với TuVi_v2_27.html). Không dùng GitHub. Đây là kiểm kê, không sửa mã.

## PHẦN 1. TỔNG QUAN
### Đường hiển thị thực tế
| Thao tác | Hàm | Nội dung Mệnh, Thân |
|---|---|---|
| Bấm một ô | xem (d.843) → luanCung (d.618) → luan12 (d.421) | Bài cung |
| Nút trọn đời | luanDoi (d.751) → vietChuyenSau (d.508) + luan12 ×12 + vietLinhVuc (d.478) + vietDaiVan (d.729) | Mục I.1 "Mệnh và Thân", Mục II, Mục III.1–2, 5 |
| Luận năm | luanNam (d.752) | Đang ẩn (HIEN_NAM=false) |

Kho đang chạy: KHO (d.229), DONG (d.294), NET (d.680), SAOC (d.262, chỉ mặt trái), NHOM12 (d.409), Nạp âm NAP (d.678), HOA (d.167), SANG (d.218).

### Nội dung có trong mã nhưng không tới người dùng
Xác nhận bằng đồ thị gọi hàm, đo độ phủ (1.571 lá) và dò chuỗi trong chữ xuất ra (5.760 lá).
| Nội dung | Vị trí | Vì sao ẩn |
|---|---|---|
| Mô tả sao theo Mệnh/Thân, 4 bộ cách, điểm mạnh/yếu, "Hướng phát triển" | vietBanMenh d.684, 690–700, 712–717 | Mục I chỉ trích 3 đoạn bằng regex (d.528, 534, 539, 540) |
| vietTongQuan, vietTaiChinh | d.718, 651 | Không được gọi / chỉ được gọi bởi hàm không được gọi |
| Ba câu đánh giá theo mức của 5 chủ đề Mục III | tham số kl, d.482, 501–505 | Khuôn HTML không dùng |
| NHOM: 120 câu phụ tinh × cung | d.248–258 | Chỉ hàm doan (d.278, không được gọi) dùng |
| CAT, SAT (nghĩa chữ) | d.263–264 | Chỉ dùng làm danh sách lọc sao |
| TINH, HOP, nhanDinh của phanTichCung | d.314, 272, 370 | Được tính nhưng không đưa ra chữ |
| CUCH, BO, Y_CUNG, DOI_SAO, TRANG_THAI_QD | d.265, 296, 290, 292, 416 | Không nơi nào dùng |
| VIEC, tuanTriet, lietKeSao | d.266, 297, 312 | Chỉ nằm trong hàm không chạy |

### Đánh giá chung
Không nhóm nào đạt loại A: chưa bản ghi nào gắn nguồn đã đối chiếu, trừ các câu "Theo sách" có ghi trang (mà điều kiện còn thiếu). Mệnh ở mức C. Thân gần như chưa có quy tắc riêng.

### Vấn đề quan trọng nhất
1. **Trái sách về Cục và Bản Mệnh** (d.687). Tân Biên tr.31: Bản Mệnh sinh Cục tốt hơn Cục sinh Bản Mệnh. App ghi Mệnh sinh Cục là "cho đi nhiều hơn nhận", Cục sinh Mệnh là "môi trường nâng đỡ".
2. **Phản bối xét ngoài phạm vi Mệnh** (d.524): chỉ cần Thái Dương và Thái Âm cùng hãm ở bất kỳ đâu là ghi vào "Hạn chế cố hữu" của Mệnh. Xảy ra 6.780/17.280 lá; 3.796/17.280 lá không sao nào trong hai nằm ở tam phương tứ chính Mệnh. Tìm chữ "phản bối" trong sách không thấy.
3. **Mục I nói không có hạn chế, bài Mệnh lại liệt kê cản:** 5.300/17.280 lá.
4. **Sao hãm vẫn được ghi thành sở trường** ở "Năng lực nổi bật" (d.536), không điều kiện: 5.720/17.280 lá.
5. **Thân không có bộ nghĩa riêng**, và các quy tắc Mệnh–Thân của sách tr.52–55 chưa có.
6. Phần lớn nội dung viết sẵn không hiển thị (bảng trên).

## PHẦN 2. KIỂM KÊ 14 CHÍNH TINH
Áp chung cho cả 14 sao (không lặp lại ở từng sao):
- **Tại Mệnh:** câu KHO[sao][0] (d.229–243) hiện ở bài cung (luan12, d.428), cộng NET (d.680) ở Mục I (d.535–536).
- **Tại Thân: E.** Không có kho riêng. Bài cung Thân dùng câu KHO của *cung đó* (vd. nghĩa hôn nhân khi Thân cư Phu Thê) cộng một câu vai trò chung (d.425). Mục I liệt kê tên sao ở cung Thân (d.539) và ghép sở trường NET của Mệnh lẫn Thân (d.536). Mô tả "Con người khi trưởng thành (Thân)" ở d.712 không bao giờ hiển thị.
- **Hội chiếu vào Mệnh: E** với chính tinh. Chỉ liệt kê tên trong "Căn cứ" (d.515), không có lời luận.
- **Mượn đối cung:** dùng cùng câu, thêm tiền tố "mượn"; độ sáng lấy ở cung gốc của sao (chinhCung d.346).
- **Độ sáng:** câu KHO, NET giống nhau ở M, V, Đ, B, H. Chỉ thêm câu chung "Sao chủ sáng/hãm/bình…" (d.428).
- **Nguồn:** mọi bản ghi quyTac.trangThai="chua_doi_chieu", nguon=null (d.457). Trang sách ghi dưới đây là **nơi cần đối chiếu**, chưa phải nguồn đã khớp.
- TINH (d.314) và mặt thuận của SAOC (d.262) không hiển thị.

### Tử Vi
- Ý nghĩa chung: thuận “có uy, biết tổ chức, gánh được việc lớn” (không hiển thị); trái “tự ái cao, khó nghe góp ý, cần người phụ tá” (không bao giờ hiện vì sao này không hãm trong bảng).
- Tại Mệnh: KHO “bạn tự trọng, thích làm chủ”. NET: nghĩ “nhìn toàn cục, coi trọng vị thế”; làm “muốn tự mình sắp đặt”; sở trường “điều hành”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở không cung nào.
- Phối hợp: 5 cặp đồng cung trong DONG (Tử Vi+Thiên Phủ; Tử Vi+Thất Sát; Tử Vi+Phá Quân; Tử Vi+Tham Lang; Tử Vi+Thiên Tướng). Tuần/Triệt: "giảm uy lực rõ" (d.320); giáp Tử–Phủ tr.59. Bộ liên quan Tử Phủ Vũ Tướng có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.33; tọa Mệnh–Thân tr.55–59.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.55–59, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thiên Cơ
- Ý nghĩa chung: thuận “nhanh trí, giỏi tính toán, hoạch định” (không hiển thị); trái “nghĩ nhiều, hay đổi hướng, khó bền chí” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn nhạy bén, hay suy tính”. NET: nghĩ “phân tích, tính nhiều bước”; làm “xoay phương án liên tục”; sở trường “hoạch định, kỹ thuật”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Dần, Hợi.
- Phối hợp: 3 cặp đồng cung trong DONG (Thiên Cơ+Thái Âm; Thiên Cơ+Cự Môn; Thiên Cơ+Thiên Lương). Không có quy tắc riêng khác. Bộ liên quan Cơ Nguyệt Đồng Lương có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.35; tọa Mệnh–Thân tr.74–75.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.74–75, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thái Dương
- Ý nghĩa chung: thuận “nhiệt thành, rộng rãi, hợp việc công khai” (không hiển thị); trái “ôm đồm, vất vả vì người, dễ hao sức” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn nhiệt tình, sống hướng ngoại”. NET: nghĩ “nghĩ cho việc chung, thẳng”; làm “chủ động đứng ra”; sở trường “truyền đạt, công việc cộng đồng”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Tý, Thân, Dậu, Tuất, Hợi.
- Phối hợp: 3 cặp đồng cung trong DONG (Thái Dương+Thái Âm; Thái Dương+Cự Môn; Thái Dương+Thiên Lương). Tuần/Triệt xét M/V/H (d.319); tham gia phản bối (d.524). Bộ liên quan Cự Nhật có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.35; tọa Mệnh–Thân tr.68–73.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.68–73, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Vũ Khúc
- Ý nghĩa chung: thuận “quyết đoán, thực tế, giỏi quản tiền” (không hiển thị); trái “cứng nhắc, ít mềm mỏng, dễ cô độc” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn cứng cỏi, thực tế”. NET: nghĩ “thực tế, đo bằng kết quả”; làm “quyết nhanh, làm đến cùng”; sở trường “tài chính, kỹ nghệ”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Tỵ, Hợi.
- Phối hợp: 5 cặp đồng cung trong DONG (Vũ Khúc+Thiên Phủ; Vũ Khúc+Thiên Tướng; Vũ Khúc+Tham Lang; Vũ Khúc+Thất Sát; Vũ Khúc+Phá Quân). Không có quy tắc riêng khác. Bộ liên quan Tử Phủ Vũ Tướng có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.34; tọa Mệnh–Thân tr.65–67.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.65–67, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thiên Đồng
- Ý nghĩa chung: thuận “hiền hòa, lạc quan, dễ thích nghi” (không hiển thị); trái “ham an nhàn, thiếu quyết liệt” (bị thay bằng câu riêng ở d.533).
- Tại Mệnh: KHO “bạn hiền hòa, lạc quan”. NET: nghĩ “mềm, ưa dễ chịu, giàu trực cảm”; làm “thích ứng hơn là ép tiến độ”; sở trường “dịch vụ, chăm sóc”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Sửu, Thìn, Ngọ, Mùi, Dậu, Tuất.
- Phối hợp: 3 cặp đồng cung trong DONG (Thiên Đồng+Thái Âm; Thiên Đồng+Cự Môn; Thiên Đồng+Thiên Lương). Hãm có câu riêng (d.533); cặp Đồng+Cự (d.703). Bộ liên quan Cơ Nguyệt Đồng Lương có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.34; tọa Mệnh–Thân tr.62–64.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.62–64, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Liêm Trinh
- Ý nghĩa chung: thuận “kỷ luật, sắc sảo, chịu được áp lực” (không hiển thị); trái “nóng, cực đoan, dễ vướng tranh chấp giấy tờ” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn nguyên tắc, cá tính mạnh”. NET: nghĩ “xét đúng sai, có nguyên tắc”; làm “siết kỷ luật”; sở trường “tổ chức, giám sát”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Mão, Tỵ, Dậu, Hợi.
- Phối hợp: 5 cặp đồng cung trong DONG (Liêm Trinh+Thiên Phủ; Liêm Trinh+Thiên Tướng; Liêm Trinh+Thất Sát; Liêm Trinh+Phá Quân; Liêm Trinh+Tham Lang). Không có quy tắc riêng khác. Bộ liên quan không có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.34; tọa Mệnh–Thân tr.60–61.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.60–61, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thiên Phủ
- Ý nghĩa chung: thuận “ổn định, giữ của, quản lý tốt” (không hiển thị); trái “thận trọng quá, ngại đổi mới” (không bao giờ hiện vì sao này không hãm trong bảng).
- Tại Mệnh: KHO “bạn điềm đạm, biết lo xa”. NET: nghĩ “cân nhắc, giữ an toàn”; làm “tích lũy, làm chắc”; sở trường “quản trị nguồn lực”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở không cung nào.
- Phối hợp: 3 cặp đồng cung trong DONG (Tử Vi+Thiên Phủ; Liêm Trinh+Thiên Phủ; Vũ Khúc+Thiên Phủ). Tuần/Triệt: "giảm uy lực rõ" (d.320); giáp Tử–Phủ tr.59. Bộ liên quan Tử Phủ Vũ Tướng có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.36; tọa Mệnh–Thân tr.76–77.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.76–77, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thái Âm
- Ý nghĩa chung: thuận “tinh tế, bền bỉ, tích lũy, hợp nhà đất” (không hiển thị); trái “đa cảm, hay lo, ngại đối đầu” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn tinh tế, kín đáo”. NET: nghĩ “tinh tế, nghĩ sâu, giữ trong lòng”; làm “chuẩn bị kỹ rồi mới làm”; sở trường “nghiên cứu, kế toán, thẩm mỹ”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Dần, Mão, Thìn, Tỵ, Ngọ.
- Phối hợp: 3 cặp đồng cung trong DONG (Thiên Đồng+Thái Âm; Thái Dương+Thái Âm; Thiên Cơ+Thái Âm). Tuần/Triệt xét M/V/H (d.319); tham gia phản bối (d.524). Bộ liên quan Cơ Nguyệt Đồng Lương có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.36; tọa Mệnh–Thân tr.78–80.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.78–80, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Tham Lang
- Ý nghĩa chung: thuận “khéo giao tiếp, đa tài, ham học” (không hiển thị); trái “nhiều ham muốn, dễ phân tán, sa đà” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn đa tài, ham trải nghiệm”. NET: nghĩ “nhạy cơ hội, ham học cái mới”; làm “thử nhiều hướng”; sở trường “giao tế, kinh doanh”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Tý, Mão, Tỵ, Ngọ, Dậu, Hợi.
- Phối hợp: 3 cặp đồng cung trong DONG (Tử Vi+Tham Lang; Liêm Trinh+Tham Lang; Vũ Khúc+Tham Lang). Không có quy tắc riêng khác. Bộ liên quan Sát Phá Tham có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.37; tọa Mệnh–Thân tr.81–85.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.81–85, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Cự Môn
- Ý nghĩa chung: thuận “lập luận tốt, soi kỹ, sống bằng lời nói” (không hiển thị); trái “đa nghi, dễ thị phi, hiểu lầm” (bị thay bằng câu riêng ở d.533).
- Tại Mệnh: KHO “bạn lý luận tốt, hay nghi vấn”. NET: nghĩ “hoài nghi, soi kẽ hở”; làm “tranh luận cho ra lẽ”; sở trường “lập luận, tư vấn, đàm phán”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Sửu, Thìn, Tỵ, Mùi, Tuất.
- Phối hợp: 3 cặp đồng cung trong DONG (Thiên Đồng+Cự Môn; Thái Dương+Cự Môn; Thiên Cơ+Cự Môn). Hãm có câu riêng ở Hạn chế (d.533); đủ Đồng+Cự có câu mâu thuẫn (d.703); Vượng + Tuần/Triệt chỉ có trong hàm chết tuanTriet. Bộ liên quan Cự Nhật có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.37; tọa Mệnh–Thân tr.86–89.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.86–89, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thiên Tướng
- Ý nghĩa chung: thuận “công bằng, chu đáo, giỏi điều phối” (không hiển thị); trái “cả nể, lệ thuộc hoàn cảnh xung quanh” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn công bằng, chu đáo”. NET: nghĩ “coi công bằng, giữ chữ tín”; làm “dàn xếp, hỗ trợ”; sở trường “điều phối, hành chính”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Mão, Dậu.
- Phối hợp: 3 cặp đồng cung trong DONG (Tử Vi+Thiên Tướng; Liêm Trinh+Thiên Tướng; Vũ Khúc+Thiên Tướng). Tuần/Triệt: "giảm uy lực rõ" (d.320). Bộ liên quan Tử Phủ Vũ Tướng có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.chương 3; tọa Mệnh–Thân tr.90–91.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.90–91, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thiên Lương
- Ý nghĩa chung: thuận “nhân hậu, có người che chở, giỏi cố vấn” (không hiển thị); trái “hay lo chuyện người, dễ giáo điều” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn nhân hậu, chín chắn”. NET: nghĩ “nghĩ lâu dài, trọng đạo lý”; làm “khuyên giải, che chở”; sở trường “giảng dạy, y, pháp lý”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Tỵ, Dậu, Hợi.
- Phối hợp: 3 cặp đồng cung trong DONG (Thiên Đồng+Thiên Lương; Thái Dương+Thiên Lương; Thiên Cơ+Thiên Lương). Không có quy tắc riêng khác. Bộ liên quan Cơ Nguyệt Đồng Lương có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.38; tọa Mệnh–Thân tr.92–94.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.92–94, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Thất Sát
- Ý nghĩa chung: thuận “gan dạ, tự lập, mở đường” (không hiển thị); trái “vội vàng, thăng trầm, ít chịu gò bó” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn gan dạ, tự lập”. NET: nghĩ “dứt khoát, ít do dự”; làm “xông thẳng, chịu rủi ro”; sở trường “việc khó, khai phá”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Mão, Thìn, Dậu, Tuất.
- Phối hợp: 3 cặp đồng cung trong DONG (Tử Vi+Thất Sát; Liêm Trinh+Thất Sát; Vũ Khúc+Thất Sát). Không có quy tắc riêng khác. Bộ liên quan Sát Phá Tham có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.chương 3; tọa Mệnh–Thân tr.95–97.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.95–97, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

### Phá Quân
- Ý nghĩa chung: thuận “dám đổi mới, xông pha” (không hiển thị); trái “hao tốn, phá trước dựng sau, thiếu ổn định” (hiện khi hãm ở Mệnh).
- Tại Mệnh: KHO “bạn thích đổi mới, dám làm”. NET: nghĩ “không chịu khuôn cũ”; làm “phá đi làm lại”; sở trường “cải tổ, khởi dựng”.
- Tại Thân: không có câu riêng.
- Độ sáng: hãm ở Dần, Mão, Tỵ, Thân, Dậu, Hợi.
- Phối hợp: 3 cặp đồng cung trong DONG (Tử Vi+Phá Quân; Liêm Trinh+Phá Quân; Vũ Khúc+Phá Quân). Không có quy tắc riêng khác. Bộ liên quan Sát Phá Tham có trong dữ liệu nhưng không hiển thị.
- Sách cần đối chiếu: đặc tính tr.38; tọa Mệnh–Thân tr.98–100.
- Phân loại: Mệnh **C/B**; Thân **E**; độ sáng **C**; cặp đồng cung **B**.
- Đề xuất: đối chiếu tr.98–100, tách câu theo sáng/hãm, viết quy tắc Thân và hội chiếu.

## PHẦN 3. KIỂM KÊ PHỤ TINH (và Tuần, Triệt)
Phạm vi Mệnh/Thân giống nhau cho mọi sao: không sao nào có câu riêng cho Thân.
Ý nghĩa tọa thủ/hội chiếu đang hiển thị chỉ là **tên nhóm NHOM12** (d.409), vd. "va chạm, trì trệ (Đà La)". Hai kho có câu riêng đều **không hiển thị**: CAT/SAT (d.263–264, cụm nghĩa từng sao) và NHOM (d.248–258, 120 câu theo nhóm × cung). Không có quy tắc theo độ sáng cho phụ tinh trong lời luận Mệnh (Đ/H của lục sát chỉ hiện ở Căn cứ).
Cột loại: C = có nhãn nhóm hoặc quy tắc lẻ; F = sao đã an, chỉ liệt tên.

| Sao | Nhóm hiển thị | Nghĩa có sẵn nhưng ẩn | Quy tắc riêng đang chạy | Sách (đặc tính / Mệnh) | Loại |
|---|---|---|---|---|---|
| Bác Sỹ | — | — | — | tr.44 / — | F |
| Bát Tọa | — | — | — | tr.43 / — | F |
| Bạch Hổ | cản: đơn độc, lo buồn | CAT/SAT: áp lực nặng; câu NHOM theo cung | — | tr.41 / tr.121–123 (Lục Bại) | C |
| Bệnh Phù | — | — | — | tr.49 / — | F |
| Cô Thần | cản: đơn độc, lo buồn | CAT/SAT: cảm giác đơn độc; câu NHOM theo cung | — | tr.45 / — | C |
| Giải Thần | thuận: che chở, hóa giải | CAT/SAT: lối gỡ khi vướng mắc; câu NHOM theo cung | — | tr.45 / — | C |
| Hoa Cái | — | — | — | tr.45 / — | F |
| Hóa Khoa | thuận: học vấn, uy tín | CAT/SAT: uy tín, được giải vây; câu NHOM theo cung | giáp Khoa–Lộc tr.120 | tr.40 / tr.117–120 | C |
| Hóa Kỵ | cản: vướng mắc lặp lại | CAT/SAT: hiểu lầm và khúc mắc cần rà soát; câu NHOM theo cung | "mối bận tâm" (d.532); Phi Hóa; giáp Kình–Đà (tr.112 chưa xét Kỵ trong mã) | tr.41 / tr.117–120 | C |
| Hóa Lộc | thuận: nguồn lực tài vật | CAT/SAT: cơ hội sinh lợi; câu NHOM theo cung | "Lộc tại Mệnh" (d.530); giáp Khoa–Lộc tr.120 | tr.40 / tr.117–120 | C |
| Hóa Quyền | thuận: học vấn, uy tín | CAT/SAT: thế chủ động, quyền quyết định; câu NHOM theo cung | — | tr.40 / tr.117–120 | C |
| Hỏa Tinh | cản: va chạm, trì trệ | CAT/SAT: biến động đến nhanh; câu NHOM theo cung | giáp tr.114 | chương 3 / tr.113–114 | C |
| Hồng Loan | thuận: duyên và niềm vui | CAT/SAT: duyên lành, dễ có hỷ sự; câu NHOM theo cung | — | tr.44 / — | C |
| Hữu Bật | thuận: người giúp đỡ | CAT/SAT: bạn bè sẵn lòng giúp; câu NHOM theo cung | Tả Hữu giáp Mệnh d.526; giáp tr.110 | chương 3 / tr.108–109 | C |
| Hỷ Thần | — | — | — | tr.49 / — | F |
| Kiếp Sát | cản: va chạm, trì trệ | CAT/SAT: trở ngại bất ngờ; câu NHOM theo cung | — | tr.46 / — | C |
| Kình Dương | cản: va chạm, trì trệ | CAT/SAT: va chạm do nóng vội; câu NHOM theo cung | Hạn chế Mục I (d.533); "thêm quyết đoán" (d.535); giáp tr.112 | chương 3 / tr.110–112 | C |
| Linh Tinh | cản: va chạm, trì trệ | CAT/SAT: bực bội âm ỉ; câu NHOM theo cung | giáp tr.114 | chương 3 / tr.113–114 | C |
| Long Trì | thuận: học vấn, uy tín | CAT/SAT: thuận lợi thi cử, nhà cửa; câu NHOM theo cung | — | tr.43 / — | C |
| Long Đức | thuận: che chở, hóa giải | — | — | tr.48 / — | C |
| Lưu Hà | — | — | — | tr.46 / — | F |
| Lộc Tồn | thuận: nguồn lực tài vật | CAT/SAT: nguồn lộc bền và ý thức giữ của; câu NHOM theo cung | "Lộc tại Mệnh" (d.530); giáp tr.120 | tr.40 / tr.106–107 | C |
| Lực Sỹ | — | — | — | tr.48 / — | F |
| Nguyệt Đức | thuận: che chở, hóa giải | CAT/SAT: khả năng hòa giải bất đồng; câu NHOM theo cung | — | tr.45 / — | C |
| Phi Liêm | — | — | — | tr.49 / — | F |
| Phong Cáo | — | — | — | tr.44 / — | F |
| Phá Toái | — | CAT/SAT: việc dễ vỡ kế hoạch; câu NHOM theo cung | — | tr.46 / — | F |
| Phúc Đức | thuận: che chở, hóa giải | — | — | tr.48 / — | C |
| Phượng Các | thuận: học vấn, uy tín | CAT/SAT: tiếng thơm, sự nhã nhặn; câu NHOM theo cung | — | tr.43 / — | C |
| Phục Binh | — | — | — | tr.49 / — | F |
| Quan Phù | — | — | — | tr.47 / — | F |
| Quan Phủ | — | — | — | tr.49 / — | F |
| Quả Tú | cản: đơn độc, lo buồn | CAT/SAT: xu hướng khép mình; câu NHOM theo cung | — | tr.45 / — | C |
| Quốc Ấn | — | — | — | tr.44 / — | F |
| Tam Thai | — | — | — | tr.43 / — | F |
| Tang Môn | cản: đơn độc, lo buồn | CAT/SAT: chuyện buồn lo; câu NHOM theo cung | — | tr.41 / tr.121–123 (Lục Bại) | C |
| Thai Phụ | — | — | — | tr.44 / — | F |
| Thanh Long | — | CAT/SAT: thời cơ hanh thông; câu NHOM theo cung | — | tr.48 / — | F |
| Thiên Diêu | — | — | — | tr.43 / — | F |
| Thiên Giải | — | — | — | tr.45 / — | F |
| Thiên Hình | cản: va chạm, trì trệ | CAT/SAT: ràng buộc nguyên tắc, pháp lý; câu NHOM theo cung | — | tr.42 / — | C |
| Thiên Hư | cản: đơn độc, lo buồn | — | — | tr.42 / tr.121–123 (Lục Bại) | C |
| Thiên Hỷ | thuận: duyên và niềm vui | CAT/SAT: niềm vui, tin tốt; câu NHOM theo cung | — | tr.44 / — | C |
| Thiên Khôi | thuận: người giúp đỡ | CAT/SAT: người đi trước nâng đỡ; câu NHOM theo cung | quý (Mệnh–Di) d.525; yếu tố chi phối d.532; giáp tr.106 | chương 3 / tr.105 | C |
| Thiên Không | — | CAT/SAT: kỳ vọng cao mà khó thành; câu NHOM theo cung | — | tr.40 / — | F |
| Thiên Khốc | cản: đơn độc, lo buồn | — | — | tr.42 / tr.121–123 (Lục Bại) | C |
| Thiên La | — | — | — | tr.47 / — | F |
| Thiên Mã | thuận: nguồn lực tài vật | CAT/SAT: sự năng động, cơ hội từ đi xa; câu NHOM theo cung | đại vận, dấu hiệu biến động (d.545) | tr.42 / — | C |
| Thiên Phúc | thuận: che chở, hóa giải | — | — | tr.45 / — | C |
| Thiên Quan | thuận: che chở, hóa giải | — | — | tr.45 / — | C |
| Thiên Quý | thuận: người giúp đỡ | CAT/SAT: được coi trọng; câu NHOM theo cung | — | tr.43 / — | C |
| Thiên Sứ | — | — | — | tr.46 / — | F |
| Thiên Thương | — | — | — | tr.46 / — | F |
| Thiên Thọ | — | — | — | tr.44 / — | F |
| Thiên Trù | — | — | — | tr.45 / — | F |
| Thiên Tài | — | — | — | tr.46 / — | F |
| Thiên Việt | thuận: người giúp đỡ | CAT/SAT: quý nhân giúp âm thầm; câu NHOM theo cung | quý (Mệnh–Di) d.525; d.532; giáp tr.106 | chương 3 / tr.105 | C |
| Thiên Y | — | — | — | tr.45 / — | F |
| Thiên Đức | thuận: che chở, hóa giải | CAT/SAT: phúc che chở, giảm nhẹ rủi ro; câu NHOM theo cung | — | tr.45 / — | C |
| Thiếu Dương | — | — | — | tr.47 / — | F |
| Thiếu Âm | — | — | — | tr.47 / — | F |
| Thái Tuế | — | — | — | tr.47 / — | F |
| Tiểu Hao | cản: hao hụt | CAT/SAT: chi tiêu lặt vặt; câu NHOM theo cung | — | tr.41 / tr.121–123 (Lục Bại) | C |
| Triệt | — | — | như Tuần | chương 3 / — | C |
| Trực Phù | — | — | — | tr.47 / — | F |
| Tuần | — | — | câu Tuần/Triệt trên chính tinh (d.318–320, 429); VCD (d.429, 527) | chương 3 / — | C |
| Tuế Phá | — | — | — | tr.48 / — | F |
| Tướng Quân | — | — | — | tr.48 / — | F |
| Tả Phụ | thuận: người giúp đỡ | CAT/SAT: sự tiếp sức từ người cộng sự; câu NHOM theo cung | Tả Hữu giáp Mệnh d.526; giáp tr.110 | chương 3 / tr.108–109 | C |
| Tấu Thư | — | — | — | tr.49 / — | F |
| Tử Phù | — | — | — | tr.47 / — | F |
| Văn Khúc | thuận: học vấn, uy tín | CAT/SAT: khả năng diễn đạt, cảm thụ nghệ thuật; câu NHOM theo cung | giáp tr.104 | chương 3 / tr.101–104 | C |
| Văn Tinh | — | — | — | tr.45 / — | F |
| Văn Xương | thuận: học vấn, uy tín | CAT/SAT: lợi thế học vấn, giấy tờ; câu NHOM theo cung | giáp tr.104 | chương 3 / tr.101–104 | C |
| Ân Quang | thuận: người giúp đỡ | CAT/SAT: sự ghi ơn, được đáp đền; câu NHOM theo cung | — | tr.43 / — | C |
| Điếu Khách | — | — | — | tr.48 / — | F |
| Đà La | cản: va chạm, trì trệ | CAT/SAT: sự trì trệ, dây dưa; câu NHOM theo cung | Hạn chế Mục I (d.533); "thêm sức bền" (d.535); giáp tr.112 | chương 3 / tr.113 | C |
| Đào Hoa | thuận: duyên và niềm vui | CAT/SAT: sức hút, được mọi người mến; câu NHOM theo cung | — | tr.44 / — | C |
| Đường Phù | — | — | — | tr.44 / — | F |
| Đại Hao | cản: hao hụt | CAT/SAT: những khoản tốn lớn; câu NHOM theo cung | — | tr.41 / tr.121–123 (Lục Bại) | C |
| Đẩu Quân | — | — | — | tr.46 / — | F |
| Địa Giải | — | — | — | tr.45 / — | F |
| Địa Không | cản: hao hụt | CAT/SAT: kế hoạch dễ hụt hẫng; câu NHOM theo cung | đủ Không+Kiếp hội Mệnh (d.533); giáp tr.116 (Tỵ, Hợi) | chương 3 / tr.115–116 | C |
| Địa Kiếp | cản: hao hụt | CAT/SAT: hao tổn đột ngột; câu NHOM theo cung | đủ Không+Kiếp hội Mệnh (d.533); giáp tr.116 | chương 3 / tr.115–116 | C |
| Địa Võng | — | — | — | tr.47 / — | F |

Tổng 85 tên: C = 44, F = 41. Cột “—/chương 3” nghĩa là tôi chưa định vị được trang bằng tìm chữ. Vòng Tràng Sinh (12) không nằm trong bảng vì không được đưa vào lời luận Mệnh.

## PHẦN 4. TỔ HỢP VÀ CÁCH CỤC
### Đang hiển thị
| Tổ hợp | Điều kiện trong mã | Lời luận | Thiếu / vấn đề | Loại |
|---|---|---|---|---|
| Quý (d.525) | Khôi ở Mệnh và Việt ở Di, hoặc ngược | "tọa quý hướng quý…" | Không xét độ sáng, sát tinh; chưa đối chiếu | B |
| Tả Hữu giáp Mệnh (d.526) | Hai sao ở hai cung giáp | "có người kèm hai bên" | Trùng câu giáp tr.110 ở bài cung; sách đòi Mệnh sáng, mã Mục I không xét. Có công tắc D6 chỉ tắt điểm quý nhân | D |
| Phản bối (d.524) | Nhật, Nguyệt cùng hãm, bất kỳ cung | hạn chế Mệnh | Xem vấn đề 2 | D |
| VCD gặp Tuần/Triệt (d.527, 429) | Mệnh VCD và có Tuần/Triệt | "có chỗ che chắn" | Không xét Thiên Không, Địa Không (sách tr.53) | C |
| VCD + Nhật Nguyệt sáng (d.447) | hai sao sáng ở hai cung tam hợp | trích tr.71 | Sách có thêm trường hợp Tuần/Triệt "hoàn mỹ"; mã không nêu | C |
| Giáp Mệnh (d.451–453) | đủ hai sao ở hai cung giáp (tr.116 thêm Mệnh Tỵ/Hợi; tr.72 đang ẩn) | 8 cặp kèm trang 59–120 | Điều kiện "khi Mệnh sáng sủa / khi Mệnh xấu" chỉ in thành chữ, không được kiểm; tr.110 "nhiều sao sáng hội hợp" không kiểm. Hiện ở 4.229/17.280 lá | C |
| 24 cặp đồng cung (d.294, 427) | đúng 2 chính tinh | "là thế …" | Không phân biệt cung, độ sáng, phụ tinh; chưa đối chiếu | B |

Các trang trích (59, 71, 104, 106, 110, 112, 114, 116, 120) đều có đoạn tương ứng trong lớp chữ của PDF; chưa soát ảnh và chưa soát từng chữ.

### 24 cặp đồng cung
| Cặp | Lời |
|---|---|
| Tử Vi+Thiên Phủ | uy quyền đi cùng khả năng giữ của |
| Tử Vi+Thất Sát | có quyền biến, dám quyết, đường đi nhiều thử thách |
| Tử Vi+Phá Quân | thích phá lệ, làm lớn, dễ bất mãn khi bị gò |
| Tử Vi+Tham Lang | ham muốn và tham vọng mạnh, cần tiết chế |
| Tử Vi+Thiên Tướng | cương trực, muốn chủ trì, dễ va với khuôn phép |
| Liêm Trinh+Thiên Phủ | kỷ luật đi với thận trọng, hợp quản lý có quy củ |
| Liêm Trinh+Thiên Tướng | giữ nguyên tắc, hợp việc tổ chức, giám sát |
| Liêm Trinh+Thất Sát | quyết liệt, chịu áp lực cao, dễ cực đoan |
| Liêm Trinh+Phá Quân | đổi thay mạnh, dễ va chạm quy định |
| Liêm Trinh+Tham Lang | nhiều giao tế và cám dỗ, cần ranh giới |
| Vũ Khúc+Thiên Phủ | thiên về tiền bạc, tích trữ |
| Vũ Khúc+Thiên Tướng | làm việc chắc tay, hợp quản lý tài chính, chuyên môn |
| Vũ Khúc+Tham Lang | sách cổ cho là phát muộn, sau tuổi 30 mới vững |
| Vũ Khúc+Thất Sát | cứng rắn, xông pha, cần tránh rủi ro vì nóng vội |
| Vũ Khúc+Phá Quân | kiếm được nhưng khó giữ của |
| Thiên Đồng+Thái Âm | mềm mỏng, giàu cảm xúc |
| Thiên Đồng+Cự Môn | hay đổi ý, dễ bị hiểu lầm vì lời nói |
| Thiên Đồng+Thiên Lương | ôn hòa, hay giúp người |
| Thái Dương+Thái Âm | hai mặt động và tĩnh đan xen, khi hăng khi thu mình |
| Thái Dương+Cự Môn | tiến bằng lời nói, lý lẽ |
| Thái Dương+Thiên Lương | thích đứng ra khuyên giải, gánh việc chung |
| Thiên Cơ+Thái Âm | tính toán tinh tế, hay dịch chuyển |
| Thiên Cơ+Cự Môn | lý luận sắc, hay nghi vấn |
| Thiên Cơ+Thiên Lương | giỏi bàn mưu, cố vấn |

### Có dữ liệu nhưng không hiển thị
4 bộ Cơ Nguyệt Đồng Lương, Sát Phá Tham, Tử Phủ Vũ Tướng, Cự Nhật (d.690: đủ sao trong **tứ chính Mệnh**, kèm "gần cách" khi thiếu một); CUCH (d.265) trùng 4 bộ này với lời khác; BO (d.296): 8 bộ đôi trong tứ chính. Như vậy hiện **không cách chính tinh nào được công bố**, và quy tắc "chỉ cần đủ sao trong tứ chính" chưa có căn cứ nguồn.

## PHẦN 5. CÁC LỚP LUẬN
| Lớp | Đang làm | Còn thiếu | Loại |
|---|---|---|---|
| Độ sáng | Câu chung sáng/hãm/bình (d.428); câu riêng Cự, Đồng hãm | Nghĩa theo từng mức; Đ và B; độ sáng phụ tinh | C |
| Tam phương tứ chính | Gom phụ tinh "chiếu về" (d.430–431); Căn cứ | Chính tinh hội chiếu không có lời; Mệnh–Tài–Quan–Di chỉ liệt kê | F |
| Giáp cung | 8 cặp theo sách; Tả Hữu | 6 câu giáp chung đang tắt (HIEN_GIAP_CHUNG) | C |
| Nhị hợp, liên hệ | Liệt thuận/cản (d.439, 474) | Không có lời; lặp dữ liệu của cung khác | F |
| Vô chính diệu | Mượn đối cung, đọc độ sáng tại cung gốc (d.346); 2.860/17.280 lá | Sách tr.53: Tuần/Triệt với Không, hoặc chính diệu sáng hội chiếu; tr.31–32: trung tinh hội hợp. Nhánh "cả hai cung trống" (d.428) không bao giờ chạy | C |
| Tuần, Triệt tại Mệnh | Chỉnh từng chính tinh, gắn nhãn phương án P2 (d.318–320); 5.280/17.280 lá | Ảnh hưởng lên phụ tinh; "bộc lộ rõ" đi cùng "giảm lực" (3.042/17.280 lá) | B |
| Tuần, Triệt tại Thân | Chỉ câu chung của cung đó; 5.280/17.280 lá | Quy tắc Mệnh Tuần Thân Triệt, Mệnh Triệt Thân Tuần (tr.54) | E |
| Tuần/Triệt giáp ranh | Gán cả hai cung | Không có quy tắc riêng | E |
| Tứ Hóa tại/chiếu Mệnh | Chỉ vào nhóm tên; Kỵ có một câu; 5.248/17.280 lá Mệnh có Hóa tọa thủ | Nghĩa Lộc, Quyền, Khoa tại Mệnh (sách tr.117–120) | C/E |
| Phi Hóa từ can Mệnh | Bài cung: Lộc, Kỵ (d.435–436). Mục I: đủ bốn, có ghi "phái Phi Tinh, tham khảo" | Cung xung; quan hệ với Thân. Quy ước, không phải Tân Biên; đang nằm chung trang với luận Tam Hợp | B (quy ước) |
| Đại vận Tứ Hóa | vietDaiVan | Quy ước dự án (đã chốt) | B (quy ước) |
| Mệnh và Thân | Thân cư đâu, liệt sao, hành cung, "nửa sau cuộc đời" (d.539); so động/tĩnh (d.702) | Xem dưới | C |
| Bản Mệnh, Cục, âm dương | d.686–688 | Sinh/Vượng/Bại/Tuyệt địa (tr.52); ngũ hành chính tinh với Mệnh (tr.31–32, 53) | C / E |

### Mệnh Thân đồng cung và khác cung
Đồng cung (2.880/17.280 lá): Mục I ghi "Mệnh Thân đồng cung, trước sau một nếp". Bài cung Mệnh **không nhắc Thân** (d.425 bỏ qua khi là cung gốc). Khác cung: một đoạn chung cho mọi cung cư, ghép tên lĩnh vực. Không có quy tắc riêng cho Thân cư Phu Thê, Quan Lộc, Tài Bạch, Thiên Di, Phúc Đức, trong khi sách tr.54–55 có.

### Quy tắc Mệnh–Thân của sách chưa có trong app
Mốc 30 tuổi (tr.52; mã chỉ nhắc trong đoạn ẩn và chọn đại vận từ 30); Mệnh địa Sinh/Vượng/Bại/Tuyệt (tr.52); so sáng/mờ giữa Mệnh và Thân, Mệnh nhược Thân cường (tr.53); Mệnh Tuần Thân Triệt, Mệnh Không Thân Kiếp (tr.54); Thân cư 5 cung (tr.54–55).
**Lưu ý biên tập:** tr.52–55 có nhiều lời về chết non, chết xa nhà, góa bụa, tiết hạnh phụ nữ. Cần quy định cái gì không hiển thị trước khi đưa vào, như đã làm với TV-QD-02.

## PHẦN 6. LỜI VĂN VÀ TÍNH NHẤT QUÁN
| Vấn đề | Chi tiết | Vị trí | Mức |
|---|---|---|---|
| Mâu thuẫn | Mục I "Không có hạn chế nổi bật" / bài Mệnh có cản: 5.300 lá. Do Mục I chỉ xét Đà, Kình, Không+Kiếp, chính tinh hãm | d.533, 537 | Sai logic |
| Mâu thuẫn | Sao hãm vừa là sở trường vừa là hạn chế | d.533, 536 | Sai logic |
| Mâu thuẫn | "Sao chủ sáng… bộc lộ rõ" rồi "Tuần… giảm lực": 3.042 lá | d.428–429 | Cần câu nối |
| Dễ hiểu lầm | "Không có sát tinh, hao tinh" rồi Tổng hợp có cản (do chính tinh hãm): 908 lá | d.433, 475 | Diễn đạt |
| Khen khi hãm | KHO luôn tích cực, vd. "hiền hòa, lạc quan" cho Đồng hãm, chỉ thêm "phải chịu rèn" | d.428 | Thiếu điều kiện |
| Lặp | Một bản trọn đời mẫu: 12/293 câu dài lặp ≥2 lần (câu "sao chủ hãm" 9 lần, câu "đường gỡ" 10 lần) | d.428, 433 | Chuẩn hóa |
| Lặp | Đối cung Thiên Di in hai lần trong cùng đoạn "Liên hệ" (đối cung và cung cùng lĩnh vực) | d.474 | Gộp |
| Lặp | Nét tính: NET (Mục I), KHO (bài cung), câu chung Mục III.1 | d.535, 428, 501 | Gộp |
| Khẳng định tương lai | "Nửa sau cuộc đời, … chi phối"; "từ trung niên … chi phối mạnh"; "đổi nhịp"; "phát triển muộn" | d.539, 711, 702, 538 | Nên viết có điều kiện |
| Vượt phạm vi | "Chủ đề này nổi lên rõ trong khoảng 2–11 tuổi" ở bài Mệnh: suy từ đại vận, không có quy tắc luận | d.475 | Chưa có căn cứ |
| Vượt phạm vi | "lúc trẻ khó trả lời mình muốn gì"; "Sơn Đầu Hỏa gặp Thủy cục…" | d.704–705 | Chưa có căn cứ |
| Thuật ngữ | Chữ “Mệnh” dùng cho cả Bản Mệnh (nạp âm) và cung Mệnh trong cùng đoạn, dễ lẫn | d.687, 539 | Chuẩn hóa |
| Đếm tốt/xấu | Không thấy kết luận tốt xấu theo số sao trong phần đang chạy (phép đếm chỉ có ở hàm doan đã chết, d.287) | — | Đạt |
| Truy xuất | Bản ghi căn cứ có cho bài cung, Mục III, đại vận; Mục I chỉ có ở 3 nhận định, không nhận định nào thuộc Mệnh | d.454–470, 486, 522 | Thiếu |

## PHẦN 7. VIỆC CẦN XỬ LÝ
1. **Giữ nguyên:** mượn đối cung và độ sáng tại cung gốc (d.346); tam phương tứ chính; bảng độ sáng; không xếp hạng tốt xấu (d.475); nhãn "tham khảo" cho Phi Hóa (d.474, 716).
2. **Giữ, bổ sung nguồn:** KHO[·][0] (tr.55–100); NET; DONG; câu giáp Mệnh và VCD đã có trang (d.442–453); Tuần/Triệt P2 (d.318–320).
3. **Chuẩn hóa:** một danh sách hạn chế dùng chung cho Mục I và bài cung (d.430, 533); một cách gọi Bản Mệnh; câu nối sáng và Tuần/Triệt (d.429); điều kiện "Mệnh sáng sủa" phải được kiểm (d.452).
4. **Gộp:** KHO, NET, SAOC, TINH thành một hồ sơ mỗi sao; CUCH, BO, cach (d.690); CAT/SAT, NHOM, NHOM12; vietBanMenh vào một lớp dữ liệu thay cho trích bằng regex.
5. **Viết lại:** tương quan Cục–Bản Mệnh theo tr.31 (d.687); phản bối (d.524); "Năng lực nổi bật" theo độ sáng (d.536); đoạn Mệnh và Thân (d.539).
6. **Bổ sung quy tắc:** nghĩa Thân; chính tinh hội chiếu; Tứ Hóa tại Mệnh; VCD đầy đủ; Mệnh địa; Mệnh–Thân sáng/mờ; Tuần/Triệt, Không/Kiếp chia ở Mệnh–Thân; Thân cư 5 cung.
7. **Chưa đủ căn cứ, cần quyết:** cách cục chỉ cần đủ sao trong tứ chính; khi nào coi là "Mệnh sáng sủa"; có giữ Phi Hóa chung trang; hiển thị các lời nặng của sách; số phận các khối đang ẩn (dùng lại hay bỏ; chưa xóa gì).

## PHẦN 8. CẤU TRÚC KHO QUY TẮC ĐỀ XUẤT (chưa triển khai)
```json
{
 "rule_id": "MT.SAO.TUVI.MENH.001",
 "pham_vi": "menh | than | ca_hai",
 "nhom": "chinh_tinh | phu_tinh | to_hop | cach_cuc | giap | vcd | tuan_triet | tu_hoa | phi_hoa | menh_than | ban_menh_cuc",
 "dieu_kien": [{"sao":"Tử Vi","o":"menh","quan_he":"toa_thu"}],
 "loai_tru": [],
 "du_lieu_doc": ["L.P[].main", "L.P[].phu", "SANG", "L.cuc", "L.than"],
 "noi_dung_thuan": "",
 "noi_dung_can": "",
 "theo_do_sang": {"M":null,"V":null,"Đ":null,"B":null,"H":null},
 "phoi_hop": {"them_khi":[], "thay_the":[], "uu_tien":0, "nhom_loai_tru":null},
 "tuoi_ap_dung": null,
 "phai": "tam_hop | phi_tinh | quy_uoc_du_an",
 "nguon_sach": "Tân Biên",
 "so_trang": null,
 "trang_thai_nguon": "da_doi_chieu | chua_doi_chieu | quy_uoc | khong_co_trong_sach",
 "hien_thi": "cho_phep | an_theo_quyet_dinh",
 "ma_noi_dung_cu": ["KHO.TuVi.0", "NET.TuVi"]
}
```
Thêm `hien_thi`, `tuoi_ap_dung`, `phai` ngoài yêu cầu tối thiểu để xử lý mốc 30 tuổi, lời nặng và việc tách phái.

## PHẦN 9. THỨ TỰ ƯU TIÊN
1. ChatGPT quyết các mục nhóm 7.
2. Sửa ba lỗi logic: Cục–Bản Mệnh, phản bối, Mục I và bài cung mâu thuẫn.
3. Đối chiếu tr.31–32, 52–55 và lập quy tắc Mệnh–Thân.
4. Đối chiếu 14 chính tinh tr.55–100, tách theo độ sáng, làm trước vài sao để duyệt khuôn.
5. Đối chiếu phụ tinh tr.101–123; gộp ba kho phụ tinh.
6. VCD, Tuần/Triệt, Tứ Hóa tại Mệnh, cách cục.
7. Chuẩn hóa lời văn, rồi mới nhân sang cung khác.

## Phương pháp và giới hạn
- Đọc mã các kho và hàm trên; đồ thị gọi hàm; độ phủ V8; dò chuỗi trên 5.760 lá; đếm mâu thuẫn trên 17.280 lá (năm âm 1924–1983 × tháng × giờ × nam/nữ, một ngày mỗi tổ hợp).
- "Không hiển thị" nghĩa là không xuất hiện trên đường bấm ô và trọn đời trong các lá đã chạy, khớp với đọc mã.
- Sách: đọc lớp chữ tr.31–32, 52–55 và dò các trang trích. **Chưa đối chiếu nội dung 14 chính tinh và phụ tinh với sách**, chưa soát ảnh trang.
- Chưa chạy trên trình duyệt trong đợt này; không đánh giá tính đúng Tử Vi của các câu chưa đối chiếu.


---
# Lịch sử (giữ nguyên)

# PROJECT_STATE v2.42: chuyển sang xây dựng phần luận giải (02/01/2027)
## Đọc trước
- Chủ dự án xác nhận (02/01/2027): phần kỹ thuật đã làm xong; bắt đầu xây dựng phần luận giải. Kiểm tra tổng thể làm sau khi hoàn thiện app.
- HTML nền: TuVi_v2_27.html (0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d).
- Thay cho câu "không chuyển Giai đoạn 2" và mục "đưa khỏi Giai đoạn 1" về lời luận ở v2.41: các việc lời luận nay vào phạm vi đang làm.

## Đầu việc lời luận đang giữ (chưa giải quyết)
P2, Đắc địa và sao mượn; ngưỡng đếm; thang đánh giá; khoảng tuổi; Tuần/Triệt và giáp cung; điểm luanNam; 12 tháng lặp; nguồn các bảng lời luận; căn cứ Mục I còn dở; chuyển vietChuyenSau, vietLinhVuc sang lớp dữ liệu chung.

## Để lại cho kiểm tra tổng thể (không đánh dấu là đã đạt)
Nghiệm thu A04R-FIX, Mục 1, Chặng 2 (chưa thấy quyết định); 8 lá mức B; 48 ca tam phương (30/48); tháng nhuận, giờ Tý, lịch trước 1968; Golden chưa có người thứ hai; điện thoại thật, Safari, in giấy.

---
# PROJECT_STATE v2.41: rà soát tồn đọng Giai đoạn 1 (02/01/2027)
HTML giữ TuVi_v2_27.html (0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d). Không sửa mã, không chạy lại kiểm thử. Phần này là trạng thái hiện hành; các mục bên dưới là lịch sử, giữ nguyên.
Nguồn: lệnh "Rà soát và cập nhật tồn đọng" (ghi "lệnh 02/01") và các mục PROJECT_STATE dẫn kèm.

## 1. Đã giải quyết, đã chốt
|Việc|Quyết định|Nguồn|
|--|--|--|
|Hỏa Tinh Hợi Mão Mùi; Tân Hóa Quyền|Khởi Dậu; Thái Dương|lệnh tiếp quản; v2.23|
|Lưu Hà can Tân|Giữ Mão (tr.16); TB273, TB275 in Thìn là điểm bất nhất của lá mẫu, không phải lỗi thuật toán đã xác định|lệnh 02/01|
|Thiếu Dương, Thiên Mã TB275|An ở Thân và Tỵ; không an trùng theo bản mẫu|lệnh 02/01|
|Ngũ Hổ độn an can 12 cung|Đã xác minh quy tắc: ChatGPT đối chiếu mã v2.27 với bảng truyền thống và nguồn công khai (hồ sơ nguồn không kèm)|lệnh 02/01|
|Đại Vận Tứ Hóa theo can cung|Quy ước dự án; chưa đủ căn cứ nói Tân Biên xác nhận|v2.32, v2.33; lệnh 02/01|
|canPhat (Kỵ xung), cungNhan|PROJECT_CONVENTION. Không đồng nhất với Phi Hóa Bắc phái. Công thức can cung đã xác minh không làm cách dùng này thành quy tắc sách|lệnh 02/01|
|Thiên Khôi, Việt (gốc, lưu); 8 sao vận còn lại|Đã chốt|v2.32, v2.33|
|Độ sáng 14 chính tinh|Đã duyệt 168 ô; Vũ Khúc Tý, Phá Quân Mùi: Vượng|v2.35|
|Múi giờ trước 1975; lệch lịch 2072, 2077, 2085; kiểm sâu sau 2059|Đóng (UTC+7; không vá)|v2.31 mục 24.1|

## 2. Đã có quyết định, còn thiếu bằng chứng (không có việc phải làm ngay)
- Lưu Hà, Thiếu Dương, Thiên Mã: ảnh trang trong PDF (tr.15, 16, 273, 275) đã xem khi lập v2.23/v2.24, xác nhận chỗ in Thìn và in hai lần trong bản PDF này. Chưa đối chiếu bản in gốc 1956.
- Ngũ Hổ độn: tệp dự án chưa lưu danh mục nguồn ChatGPT đã dùng.
- Phi Hóa, Tự Hóa, cung liên quan, cung Đại Vận: theo lệnh 02/01, ChatGPT đã đọc mã và đối chiếu tài liệu; tệp dự án chưa có biên bản chi tiết.

## 3. Còn mở hoặc chưa xác định trạng thái
|Nội dung|Bằng chứng hiện có|Còn thiếu|
|--|--|--|
|Nghiệm thu A04R-FIX|v2.40: đã tái chạy|Quyết định nghiệm thu của ChatGPT|
|Nghiệm thu Mục 1 (A-03, A-04) và Chặng 2|v2.36-v2.38 đề xuất/chờ; v2.28 không đề xuất Chặng 2|Không thấy quyết định trong hồ sơ|
|8 lá mức B (tiêu chí 12 lá của lệnh đầu)|v2.23: PROVISIONAL, chỉ đối chiếu sao phụ|Đáp án độc lập, hoặc quyết định thay tiêu chí|
|48 ca tam phương (tiêu chí lệnh đầu)|30/48; 18 ca lệch do các điểm nay đã chốt ở mục 1|Quyết định: coi là ngoại lệ, hay A-03 thay thế. Không đổi thành PASS|
|Tháng nhuận, giờ Tý (23h)|v2.29: PROVISIONAL|Quy tắc được chốt|
|Lịch trước 1968|v2.30 chỉ kết luận 1968-2027|Nguồn lịch đối chiếu, hoặc quyết định đóng|

## 4. Đóng hoặc đưa khỏi Giai đoạn 1
- Nghiên cứu lại Lưu Hà; chạy lại A04R-FIX; lập đáp án giả định cho mục UNVERIFIED: đóng (lệnh 02/01).
- Bảng 14 chính tinh, app khác, kiểm toán lặp không có bằng chứng mới: đóng (mục 24.1). Bảng ngoại lệ mùng 1: không còn cần vì các năm lệch không vá.
- Giao diện điện thoại, thiết kế lại web, bản in/PDF đầy đủ luận giải: hoãn (mục 24.1).
- Việc thuộc lời luận (P2, sao mượn, ngưỡng đếm, thang đánh giá, khoảng tuổi, điểm luanNam, 12 tháng lặp, nguồn bảng lời luận, căn cứ Mục I còn dở, chuyển lớp dữ liệu): đưa khỏi tồn đọng Giai đoạn 1 vì lệnh đầu tiên (mục V) loại luận giải khỏi giai đoạn này. Chưa giải quyết; giữ cho giai đoạn sau.

## 5. Giới hạn kiểm chứng (ghi nhận, chưa cần xử lý)
- Golden: CHƯA có người thứ hai. tanbien.json, oracle.js do người đã đọc mã lập (v2.25, v2.38).
- A04R-FIX: PASS 13.684.772; FAIL 0; UNVERIFIED 8.691.056. Mutation: M1-M4, M6, M7 VERIFIED bắt; M5, M5b chỉ UNVERIFIED_MISMATCH. Không phải kiểm chứng độc lập hoàn toàn.
- Mục UNVERIFIED chưa có quy tắc và đáp án định trước: chưa đủ điều kiện kiểm chứng độc lập; không bắt buộc làm ngay.
- An sao (v2.33): PASS 103, PASS CÓ ĐIỀU KIỆN 31; miếu/hãm phụ tinh chưa kiểm.
- Tương thích và trình bày (không phải lỗi an sao): v2.25 đạt trên Chromium 1280px, iPhone 13 giả lập, 360px, offline; v2.28 xem PDF 3 trang của 1 lá. Điện thoại thật, Safari thật, in giấy: CHƯA THỬ.

## 6. Đánh giá
Các mâu thuẫn an sao trong danh sách gần nhất đã có hướng xử lý. Còn lại chủ yếu là quyết định nghiệm thu và vài tiêu chí của lệnh đầu (8 lá mức B, 48 ca, lịch). Giai đoạn 1 chưa được nghiệm thu; không chuyển Giai đoạn 2.

---
# PROJECT_STATE v2.40: A04R-FIX đã tái chạy, chờ nghiệm thu (02/01/2027)
- HTML không đổi: TuVi_v2_27.html (0a59ba7b…694d).
- 17.280 lá: VERIFIED_PASS 13.684.772 / FAIL 0; UNVERIFIED 8.691.056 (so 2.946.514, khớp hết, chưa so 5.744.542).
- Mutation: M1-M4, M6, M7 VERIFIED bắt; M5, M5b chỉ UNVERIFIED_MISMATCH.
- Thay trạng thái "CHƯA CHẠY" của v2.39. A04R CHƯA được tuyên bố nghiệm thu; ChatGPT quyết.
- Còn mở: canPhat, cungNhan chưa có nguồn sách; đáp án không do người thứ hai lập. Giai đoạn 1 chưa hoàn thành.

---
# PROJECT_STATE v2.39: A04R-FIX, chờ tệp để tái chạy (01/01/2027)
- HTML không đổi: TuVi_v2_27.html, SHA-256 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d.
- Đã sửa phân loại trong tp4.js, thêm phan_loai.js, gop.js, dot_bien.js, tu_thu.js. Chi tiết: BAO_CAO_A04R_FIX.md.
- 17.280 lá và M1-M7: CHƯA CHẠY (thiếu load.js, oracle.js). Số liệu mục 31 tính bằng mã cũ, không dùng để nghiệm thu A04R.
- A04R: CHƯA nghiệm thu. Tiếp theo: nhận load.js, oracle.js, dữ liệu oracle; chạy 5 lệnh trong báo cáo.

---
# PROJECT_STATE v2.38: hoàn tất bộ kiểm tp4 (MASTER A-04R)

## Đọc trước (trạng thái hiện tại)
- HTML hiện hành: TuVi_v2_27.html, SHA-256 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d. A-04R không sửa.
- Mục 1 (tam phương tứ chính): chờ ChatGPT nghiệm thu. Chi tiết mới nhất ở mục 31 cuối tệp.
- Không dùng GitHub; ChatGPT quản lý GitHub.
- Các phần bên dưới là lịch sử, giữ nguyên.

## Lịch sử: bản v2.25 (01/01/2027): tiếp quản A-02, hoàn thiện Chặng 2

## Đọc trước
- Nền: `TuVi_v2_24.html` (SHA-256 fafd98d1…4624; 3 tệp bàn giao trùng byte với GitHub, commit d5e21db). Ra: `TuVi_v2_25.html`, SHA-256 `a437cdca74aeb13008851c2ea7252a31bc6eca33a32e4e3ca6041a0dc53451b1`.
- **Kết luận đề xuất: CHẶNG 2 CHƯA HOÀN THÀNH về nghiệm thu.** Kiểm thử đã chạy xong; còn các điểm chỉ ChatGPT quyết được (mục "Chờ quyết").
- **Chưa đẩy lên GitHub** (không có quyền ghi). Cần chép TuVi_v2_25.html, tệp này và thư mục `golden/` lên repo.
- Căn cứ Mục I còn dở của v2.24 là việc lời luận, ngoài phạm vi A-02, không làm.

## Thay đổi HTML (chỉ 2 việc)
1. Sửa `amLich`: 07/05/2054 và 09/04/2062 trả ngày âm **0** (lá số sai, không báo lỗi). Thêm một bước lùi trăng mới. Quét 1900–2099: chỉ 2 ngày này đổi, nay là 30/3 và 30/2, khớp thiên văn.
2. Đồng bộ nhãn phiên bản hiển thị (đang ghi v2.22) thành v2.25.
Không đổi quy tắc an sao, lời luận.

## Bảng tổng kết
|Hạng mục|Trạng thái|Bằng chứng|Tồn đọng|
|--|--|--|--|
|Golden độc lập|PASS có điều kiện; ô theo quyết định dự án: PROVISIONAL|`node golden/run.js`: 518.400 lá (60 năm can chi × 12 tháng × 30 ngày × 12 giờ × nam/nữ), 0 lệch. Đáp án chép từ ảnh tr.7–17 vào `golden/tanbien.json`|Người viết đáp án đã đọc mã và test cũ; ChatGPT nên soát mẫu `tanbien.json` với sách|
|Đối chiếu sao, 12 cung|FAIL còn 4/534 mục, đã rõ nguyên nhân|`node golden/lamau.js`: 530/534 (TB272 133/133, TB273 132/133, TB274 133/133, TB275 132/135). Quan hệ xung, tam hợp, giáp, tên cung 144/144|Lưu Hà TB273, TB275; Thiên Mã, Thiếu Dương in hai lần ở TB275|
|Trường hợp đặc biệt|PROVISIONAL|`node golden/dacbiet.js` 25/25; `python3 golden/lich.py` (PyEphem)|Xem dưới|
|Hồi quy|PASS, trừ các mục đã giải thích|t24.js (v2.24→v2.25) 2.496 lá 0 lỗi; tự kiểm tra 9/9; lá 1994 đạt; test_gd1 30/48 và test_tuvi 6/7 như trước|18 FAIL tam phương cùng gốc với 4 mục trên. Ca "Hóa đại vận không ghi trùng" trượt vì đòi bản nền phải còn lỗi cũ|
|Giao diện|PASS trong phạm vi giả lập|`python3 golden/ui.py` 45/45, Chromium 1280px, iPhone 13 giả lập, 360px; offline|Điện thoại thật, Safari thật, bản in ra giấy: NOT TESTED; test_ui.js (puppeteer): NOT TESTED|

## Cách đọc kết quả Golden
- Đáp án dùng giá trị sách, cộng 2 quyết định dự án: Hỏa Tinh Hợi Mão Mùi khởi Dậu; Tân Quyền Thái Dương. Chạy đối chứng không áp 2 quyết định: chỉ 2 sao này lệch.
- Hai quyết định trên từng dựa một phần vào TB273, TB275, nên 2 lá này không xác nhận lại được chúng.
- Thử làm sai bảng Lộc Tồn trong app: test phát hiện 34 sai lệch.
- Lần quét đưa thẳng ngày âm; lịch âm kiểm riêng.
- 4 lá mẫu: đọc lại từ ảnh tr.272–275 vào `golden/la_mau.json` (lượt đọc thứ hai, không phải người độc lập hoàn toàn). Không gồm độ sáng, đại hạn.
- 8 lá mức B: đối chiếu bằng đáp án từ bảng sách, 0 lệch (trước: chỉ so công thức cùng dự án).

## Trường hợp đặc biệt
|Ca|Kết quả|
|--|--|
|Lịch 1968–2050, UTC+7|PASS: 30.316 ngày, 0 lệch|
|Lịch 1900–1967, UTC+7|PROVISIONAL: 30 ngày lệch (tháng 6–7/1944). Chưa có nguồn chốt múi giờ lịch Việt trước 1968; so UTC+8 lệch 927 ngày|
|Lịch 2051–2099|PROVISIONAL: 60 ngày lệch (12/2072–01/2073, 11/2077), đầu tháng âm chênh một ngày. Chưa sửa; muốn sửa phải thay phép tính thiên văn|
|Ranh giới Tết 2027, 23h/0h, 31/12, 29/2, 12 giờ chi|PASS (bảng giờ tr.6)|
|23h tính sang ngày sau hay giữ ngày|Cả hai tùy chọn chạy đúng; chọn mặc định: PROVISIONAL|
|Tháng nhuận, ngày 15/16|Chạy đúng cả hai tùy chọn; chưa thấy quy tắc trong sách (tìm chữ): PROVISIONAL|
|Đủ 5 cục, gồm Hỏa lục cục|PASS trong lần quét|
|Kim tứ cục ngày 21, 24 (sách in 21 hai lần, thiếu 24)|PROVISIONAL, theo dự án (Thìn, Mùi)|
|Tràng Sinh (sách thiếu chữ "Suy")|PROVISIONAL, theo dự án|
|Triệt tr.17: bảng ghi Canh ở Ngọ Mùi, thí dụ ghi Canh Ngọ ở Thân Dậu|Mâu thuẫn mới ghi nhận; app theo bảng|
|Tùy chọn Tứ Hóa can Canh, Hóa Khoa can Mậu|Đổi đúng sao trên giao diện|
|Độ sáng, đại hạn, lưu niên|NOT TESTED trong đợt này|

## Chờ ChatGPT quyết
1. Lưu Hà can Tân: giữ Mão (bảng tr.16) và coi lá mẫu in Thìn là ngoại lệ?
2. Duyệt Thiên Mã, Thiếu Dương TB275 là lỗi in thừa?
3. Chấp nhận các mục PROVISIONAL ở trên làm quy ước, và lịch ngoài 1968–2050 để sang Chặng 3?
4. Chấp nhận đáp án do Claude A lập, hay cần người soát độc lập?

Nếu 1–4 được chấp thuận thì đề xuất nghiệm thu Chặng 2.

## Chạy lại
Từ gốc repo: `node golden/run.js`; `node golden/lamau.js`; `node golden/dacbiet.js`; `pip install ephem` rồi `python3 golden/lich.py TuVi_v2_25.html 7 1968 2050`; `python3 golden/ui.py` (cần playwright).

---
# PROJECT_STATE v2.24 (31/12/2026): căn cứ Mục I, đợt 1

## Đọc trước
- Nền v2.23 (SHA-256 đã kiểm: 040642a9e682c65222405cce1d6b97cedb736628a44ffb0969a74e7773889bf3) → `TuVi_v2_24.html`, SHA-256 fafd98d1faa5e28675fdb6d0d2417ead83b6f8e13d54ea81937b223cd8654624.
- **Nhiệm vụ 1 CHƯA hoàn thành; Nhiệm vụ 2 CHƯA bắt đầu** (lệnh yêu cầu làm sau Nhiệm vụ 1). Giai đoạn 1 chưa hoàn thành.
- Mục I hiểu là toàn bộ đầu ra `vietChuyenSau` (6 chủ đề).

## Đã làm
- `vietChuyenSau(L,ghi)`: thu căn cứ khi truyền `ghi=[]`. Schema theo Mục III; `dieuKien` = {thuan, nguoc}; mã `I.2.KINH_DOANH`, `I.3.KIEM_TIEN`, `I.3.NHA_DAT`; `chua_doi_chieu`, nguồn null.
- `canCu` ghi sao làm điều kiện đúng (sao, cung, quan hệ, độ sáng, Tuần/Triệt). Điều kiện sai không có bản ghi sao.
- Không đổi câu chữ, điều kiện, quy tắc an sao. Hiển thị không gọi `ghi`.

## Chưa làm
- Mục I chủ đề 1, 4, 5, 6; chủ đề 2 còn loại việc, ngành gợi ý, Tự lập, Đổi hướng, giai đoạn; chủ đề 3 còn hỗ trợ, Giữ tiền, giai đoạn tài chính; các đoạn lấy từ `vietBanMenh`.
- Toàn bộ Nhiệm vụ 2.

## Kiểm thử (v2.23 so v2.24)
|Phép thử|Kết quả|
|--|--|
|`node t24.js`: 2.496 lá (1960-2011), 7.488 bản ghi, 19/19 điều kiện đã xuất hiện, 0 lỗi|ĐẠT. Gồm: `vietChuyenSau`, `luanDoi` giống từng ký tự; bật/tắt giống nhau; L.P không đổi; mã không trùng; sao đúng cung; không undefined/NaN|
|Tính đủ của `canCu` so với từng điều kiện|CHƯA KIỂM CHỨNG ĐỘC LẬP (chỉ kiểm sao ghi ra là đúng cung, và có điều kiện đúng thì canCu không rỗng)|
|Tự kiểm tra|9/9 ĐẠT|
|`test_gd1.js` (đổi tên tệp sang v2_24)|30/48, mức B 8/8 PROVISIONAL, hồi quy 1994 đạt: như v2.23; 18 FAIL giữ nguyên|
|Playwright 1280/768/390px: lập lá, lưu, tải lại, lỗi JS, tràn ngang|ĐẠT|
|Hồi quy so mốc v2.8; test_tuvi.js|CHƯA CHẠY (thiếu TuVi_v2_8.html, v2_9)|
|test_ui.js; nhập, xuất, xóa, in|CHƯA CHẠY|
|Mục II, IV và căn cứ|chỉ so đầu ra `luanDoi`; chưa kiểm riêng căn cứ|

## Chờ quyết
Giữ nguyên danh sách ở v2.23 (dưới đây) và mục V của lệnh.

## Tiếp theo
1. Căn cứ phần còn lại của Mục I (nêu ở "Chưa làm"). 2. Nhiệm vụ 2. 3. Kiểm thử còn CHƯA CHẠY.

---
# PROJECT_STATE v2.23, Chặng 2: hồ sơ 18 FAIL và chuẩn hóa Golden (31/12/2026)

## Đọc trước
- HTML không đổi: `TuVi_v2_23.html`, SHA-256 040642a9e682c65222405cce1d6b97cedb736628a44ffb0969a74e7773889bf3. Chờ ChatGPT quyết. Chặng 2, Giai đoạn 1 chưa nghiệm thu.
- **Chưa xác nhận được commit trên main.** Trang repo cho thấy 2 commit và các tệp tên v2_23; trang lịch sử và nội dung tệp không tải được. Kết quả dưới đây chạy trên bản tại máy của Claude C, chưa đối chiếu byte với GitHub. Người quản lý repo so SHA-256 ở trên trước khi nghiệm thu.
- Không phát hiện lỗi code trong phạm vi đã so. 18 FAIL đến từ 3 sao lệch: Lưu Hà (TB273, TB275), Thiếu Dương và Thiên Mã (TB275).

## 1. 18 trường hợp (một số thứ tự có thể nhiều dòng)
|#|Lá|Cung xét|Sao lệch (app so sách)|Sách|App|Nguyên nhân, phân loại|
|--|--|--|--|--|--|--|
|1|TB273|Tý|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|2|TB273|Mão|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|3|TB273|Thìn|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|4|TB273|Mùi|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|5|TB273|Thân|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|6|TB273|Dậu|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|7|TB273|Tuất|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|8|TB273|Hợi|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|9|TB275|Tý|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|10|TB275|Sửu|thiếu Thiếu Dương|Tỵ, Thân|Thân|lỗi lá mẫu: in thêm ở Tỵ (tr.9, vòng Thái Tuế: Thân)|
|11|TB275|Mão|thiếu Thiên Mã|Tỵ, Hợi|Tỵ|lỗi lá mẫu: in thêm ở Hợi (tr.15: Hợi Mão Mùi ở Tỵ)|
|11|TB275|Mão|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|12|TB275|Thìn|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|13|TB275|Tỵ|thiếu Thiếu Dương|Tỵ, Thân|Thân|lỗi lá mẫu: in thêm ở Tỵ (tr.9, vòng Thái Tuế: Thân)|
|13|TB275|Tỵ|thiếu Thiên Mã|Tỵ, Hợi|Tỵ|lỗi lá mẫu: in thêm ở Hợi (tr.15: Hợi Mão Mùi ở Tỵ)|
|14|TB275|Mùi|thiếu Thiên Mã|Tỵ, Hợi|Tỵ|lỗi lá mẫu: in thêm ở Hợi (tr.15: Hợi Mão Mùi ở Tỵ)|
|14|TB275|Mùi|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|15|TB275|Thân|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|16|TB275|Dậu|thiếu Thiếu Dương|Tỵ, Thân|Thân|lỗi lá mẫu: in thêm ở Tỵ (tr.9, vòng Thái Tuế: Thân)|
|16|TB275|Dậu|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|17|TB275|Tuất|thiếu Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|
|18|TB275|Hợi|thiếu Thiên Mã|Tỵ, Hợi|Tỵ|lỗi lá mẫu: in thêm ở Hợi (tr.15: Hợi Mão Mùi ở Tỵ)|
|18|TB275|Hợi|thiếu Thiếu Dương|Tỵ, Thân|Thân|lỗi lá mẫu: in thêm ở Tỵ (tr.9, vòng Thái Tuế: Thân)|
|18|TB275|Hợi|thừa Lưu Hà|Thìn|Mão|khác biệt do quyết định dự án (tr.16: Tân ở Mão; lá mẫu in Thìn)|

Quy tắc: "Sách"/"App" là mọi cung có sao đó trên cả lá. "thiếu/thừa" xét trong tứ chính của cung. Vị trí cung đối chiếu đúng ở cả 48 trường hợp.
- Lưu Hà: tr.16 (đã xem ảnh) Tân ở Mão; tr.273, tr.275 in ở Thìn. App theo bảng và quyết định dự án. Chưa đủ căn cứ để nói bên nào đúng về học thuật.
- Thiếu Dương TB275: tr.275 in ở cả Tật Ách (Tỵ) và Phu Thê (Thân). Vòng Thái Tuế từ Mùi cho Thân; bản ở Tỵ là in thừa.
- Thiên Mã TB275: tr.275 in ở cả Tật Ách (Tỵ) và Phụ Mẫu (Hợi). tr.15 (đã xem ảnh): Tỵ; bản ở Hợi là in thừa.

## 2. Bốn lá (mục sao gồm chính tinh, phụ tinh, Tứ Hóa; không gồm Tuần, Triệt)
|Lá|Mục theo sách|Khớp|Sách có, app không (tại cung)|App có, sách không (tại cung)|Cục|
|--|--|--|--|--|--|
|TB272|97|97|0|0|3|
|TB273|97|96|1|1|2|
|TB274|97|97|0|0|3|
|TB275|99|96|3|1|3|

Cục app khớp chữ in trên cả 4 trang. Tr.272-275 đã xem ảnh; không chép lại từng ô, phép so dùng bảng mục E (v2.22).

|Lá|Đã có quyết định|Còn thiếu bằng chứng|Đề xuất điều kiện Golden (ChatGPT quyết)|
|--|--|--|--|
|TB272|không cần|bảng chép chưa được người thứ hai soát|Người thứ hai soát bảng với ảnh trang; ghi rõ phạm vi Golden|
|TB274|không cần|như TB272|như TB272|
|TB273|Hỏa Tinh, Tân Quyền, Lưu Hà|bản in cũ cho ba quy tắc|Soát bảng; ghi Lưu Hà là ngoại lệ có chủ ý (đáp án = sách, trừ Lưu Hà ở Mão). Không tính lá này là chứng cứ độc lập cho Hỏa, Quyền|
|TB275|như TB273|như TB273, thêm đính chính 2 sao in thừa|Như TB273, thêm ChatGPT duyệt đính chính Thiếu Dương, Thiên Mã|

Lưu ý vòng lặp: quyết định Hỏa khởi Dậu và Tân Quyền Thái Dương có dựa một phần vào chính TB273, TB275, nên việc hai lá khớp không xác nhận lại hai quy tắc (Toàn Thư, đã ghi ở mục C v2.22, là nguồn khác).
Phạm vi Golden đề xuất: sao, Tứ Hóa, Tràng Sinh, Tuần, Triệt, Cục, tam phương. Ngoài phạm vi: lịch âm (đưa thẳng ngày âm), độ sáng, đại hạn, giáp, luận. Tràng Sinh, Tuần, Triệt theo kết quả v2.22, lần này không so lại.

## 3. Tám lá mức B: PROVISIONAL
- Đầu vào: 8 bộ ngày âm, giờ, giới tính trong `test_gd1.js`.
- Đáp án: chỉ có vị trí 79 sao phụ/Tuần/Triệt, sinh lúc chạy bằng `mong()` trong `test_tuvi.js`; chưa có đáp án cố định.
- Độc lập: không. Công thức viết riêng nhưng cùng dự án.
- Chưa kiểm: chính tinh, Tứ Hóa, Tràng Sinh, Mệnh, Thân, Cục, đại vận, tam phương, lịch âm. Thiếu Hỏa lục cục; lá Kim tứ cục (1972) giữ tạm.
- Quy trình đề xuất: (1) người thứ hai không viết công thức của dự án nhận danh sách đầu vào và sách, không xem app hay test; (2) an tay, ghi mỗi ô kèm số trang; (3) nộp và chốt SHA-256 trước khi so; (4) script chỉ so, không sinh đáp án; (5) ô lệch phân xử theo ảnh trang, giữ biên bản. Nên thêm hoặc thay một lá để có Hỏa lục cục.

## 4. Khả năng chạy kiểm thử
|Tệp|Kết quả lần này|Thiếu|Khắc phục tối thiểu|
|--|--|--|--|
|test_gd1.js|chạy được: tự kiểm tra 9/9; hồi quy 1994 PASS; 30/48; mức B 8/8 (PROVISIONAL)|-|Lưu ý: luôn thoát mã 0 kể cả FAIL; đọc đáp án từ PROJECT_STATE, nên tách thành tệp JSON|
|test_tuvi.js|không chạy được: ENOENT TuVi_v2_8.html|TuVi_v2_8.html, TuVi_v2_9.html, jsdom|Bổ sung hai tệp, `npm i jsdom`. Nó chỉ kiểm v2.9; muốn kiểm v2.23 phải sửa đường dẫn và ngoại lệ hồi quy (chờ duyệt)|
|test_ui.js|không chạy được: Cannot find module 'puppeteer-core'|puppeteer-core, @sparticuz/chromium|`npm i puppeteer-core @sparticuz/chromium`; `node test_ui.js TuVi_v2_23.html` (mặc định là v2_5)|

## 5. Chờ ChatGPT quyết
1. Lưu Hà ở TB273, TB275: ngoại lệ có chủ ý, hay giữ FAIL.
2. Duyệt đính chính Thiếu Dương, Thiên Mã.
3. Điều kiện Golden mục 2 và người soát.
4. Người lập đáp án mức B.

---
# PROJECT_STATE v2.23 (31/12/2026)
- Nền v2.22 → `TuVi_v2_23.html`, SHA-256 040642a9e682c65222405cce1d6b97cedb736628a44ffb0969a74e7773889bf3. **Giai đoạn 1 CHƯA đủ điều kiện nghiệm thu.**
- Sửa: Hỏa Tinh năm Hợi Mão Mùi khởi Dậu (Linh giữ Tuất); Tân Quyền = Thái Dương; TV-QD-03 = da_chot. Lưu Hà giữ nguyên. Thay các mục "chờ quyết" bên dưới.
- Đạt: tự kiểm tra 9/9; hồi quy lá 1994 (sao 12 cung); giao diện 1280/390px offline: lập lá, lưu, tải lại, không lỗi JS.
- Tam phương tứ chính (`node test_gd1.js`): 30/48 PASS. TB272 12/12, TB274 12/12, TB273 4/12, TB275 2/12. 18 FAIL: đúng vị trí cung, lệch sao do Lưu Hà (quyết định dự án khác lá mẫu) và Thiếu Dương, Thiên Mã in thừa ở TB275. Đáp án: bảng mục E (chép từ sách, chưa soát lại ảnh trang lần này).
- 8 lá mức B: PROVISIONAL, ngày âm trong `test_gd1.js`; 79 sao phụ/Tuần/Triệt mỗi lá khớp công thức viết riêng trong test_tuvi.js (cùng dự án, không phải nguồn độc lập). Không kiểm chính tinh, Tứ Hóa, Mệnh, Thân, Cục, đại vận. Chưa có Hỏa lục cục.
- Còn lại: ChatGPT quyết cách tính 18 FAIL và nhãn "Golden" cho TB273/275 (hiện: tạm); đáp án mức B độc lập; lịch âm từ 1968, tháng nhuận, giờ Tý, đại vận.
- Chưa chạy: test_ui.js, test_tuvi.js (cần bản v2.8/v2.9).

---
# PROJECT_STATE v2.22, Chặng 2: hồ sơ phụ lục tr.272-275 và ba mâu thuẫn (31/12/2026)

## Đọc trước
- Nền = đầu ra: `TuVi_v2_22.html`, SHA-256 `97451bc963f69acd61792d7403d6532761c0b69a32e44af841ce48061e315c5a`. Không sửa code, dữ liệu sao, golden.
- Mục này thay phần "chờ quyết" của mục khai thác phụ lục bên dưới. Chờ ChatGPT nghiệm thu; Chặng 2 chưa hoàn thành, chưa sang Chặng 3.
- Không kết luận được "quy tắc đúng" cho cả ba mâu thuẫn: chưa có bản in Tân Biên độc lập.

## A. Trạng thái bốn lá
| Lá | Năm, giới | Trạng thái | Khác app |
|---|---|---|---|
|TB272|Quý Sửu nam|dùng được|không|
|TB273|Tân Mão nam|tạm|Hỏa Tinh, Lưu Hà, Hóa Quyền|
|TB274|Giáp Thìn nữ|dùng được|không|
|TB275|Tân Mùi nam|tạm|Hỏa Tinh, Lưu Hà, Hóa Quyền; sách in thừa Thiếu Dương, Thiên Mã|

Không thấy khác biệt nào do thuật toán app làm sai quy tắc đã chọn, cũng không thấy khác biệt do cách hiểu quy tắc: ba chỗ lệch là do chữ bảng và lá mẫu khác nhau.

## B. Ba mâu thuẫn
| Nội dung | Quy tắc trong sách | Lá số mẫu | Kết quả kiểm chứng | Đề xuất |
|---|---|---|---|---|
|Hỏa Tinh, Hợi Mão Mùi|tr.11: Dần|2/2 lá khớp Dậu (TB273 Ngọ, TB275 Mùi)|CÓ DẤU HIỆU MÂU THUẪN, nghiêng về lỗi in ở bảng|Giữ code, chờ bản in; nếu ChatGPT chấp nhận bằng chứng hiện có thì trở lại Dậu|
|Lưu Hà, Tân|tr.16: Mão|2/2 lá: Thìn|CÓ DẤU HIỆU MÂU THUẪN, nghiêng về bảng (bằng chứng gián tiếp)|Giữ Mão|
|Hóa Quyền, Tân|tr.14: Thiên Lương|2/2 lá: Thái Dương|CÓ DẤU HIỆU MÂU THUẪN, nghiêng về Thái Dương|Giữ code, giữ cho_xac_nhan (TV-QD-03); ưu tiên đối chiếu bản in|

### Bằng chứng
**Hỏa Tinh**
- tr.11 (đã xem ảnh trang): hàng Hợi Mão Mùi "Dần, Tuất" trùng hệt hàng Thân Tý Thìn. Đây là dấu hiệu chép nhầm, không phải bằng chứng.
- tr.275, lời bình dưới lá: tiểu hạn năm Tỵ (cung Hợi theo tr.22) kể có Hỏa cùng Hình, Thương, Sứ. Hỏa ở Mùi thì nằm trong tam phương tứ chính của Hợi; ở Tý (theo bảng) thì không. Cùng tác giả, cùng tệp, nên không độc lập.
- Toàn Thư: Hợi Mão Mùi khởi Dậu, Linh khởi Tuất. Ba nhóm còn lại và cả cột Linh khớp tr.11; chỉ ô này khác.
- TB272 (Tỵ Dậu Sửu) và TB274 (Thân Tý Thìn) khớp bảng. Không có lá Dần Ngọ Tuất.

**Lưu Hà**
- tr.16: Tân Mão. Thí dụ của trang là tuổi Đinh, không kiểm được ô Tân.
- TB272 (Quý), TB274 (Giáp) khớp bảng.
- Khẩu quyết thần sát "辛逐兔" (Tân ở Mão) khớp bảng. Đây là nguồn mệnh lý Tứ Trụ, chỉ đọc qua trang mạng trích lại.
- Ngoài phạm vi, chỉ ghi nhận: khẩu quyết đó cho Đinh ở Thân, Canh ở Thìn, ngược tr.16 (Đinh Thìn, Canh Thân).

**Hóa Quyền**
- tr.14: Tân Cự, Lương, Khúc, Xương.
- Toàn Thư: "辛巨陽曲昌" (Cự, Nhật, Khúc, Xương). So 10 can, bảng tr.14 chỉ khác ở can Tân (Nhâm: một số bản Toàn Thư ghi 府 hoặc 左, không xét).
- Lộc, Khoa, Kỵ can Tân khớp ở cả hai lá. tr.88-90 (tuổi Tân hợp Cự) phù hợp cả hai phương án vì Lộc không đổi. Tìm theo mẫu toàn sách không thấy chỗ nào khác nói Tân Quyền.

### Về "nguồn chung" của hai lá can Tân
- Hai lá lệch đúng cùng ba điểm; rất có thể lập theo cùng một quy ước của người lập. Vì vậy không tính là hai nhân chứng độc lập.
- Cả hai cũng cùng nhóm chi Hợi Mão Mùi, nên riêng hai lá này không tách được sai khác do can hay do chi; Hỏa Tinh an theo chi, Lưu Hà và Quyền an theo can.
- Chạy thử trong bộ nhớ (Hỏa khởi Dậu, Lưu Hà Thìn, Tân Quyền Thái Dương): TB273 khớp hết, TB275 chỉ còn hai sao in thừa. Đây là kiểm tính nhất quán, không phải xác minh.

## C. Nguồn đã đối chứng
| Tài liệu | Tác giả, năm | Vị trí | Nội dung tìm được | Độ tin cậy |
|---|---|---|---|---|
|Tử Vi Đẩu Số Tân Biên (PDF dự án, đánh máy lại 2014)|Vân Đằng Thái Thứ Lang, 1956|tr.11, 14, 16, 22, 272-275|như trên|Nguồn chính; có lỗi chép đã biết|
|Bản PDF trên archive.org (dv01) https://archive.org/download/TuViDdauSoTanBien-VDThaiThuLang-DV/|cùng sách|tr.11, 14, 16|giống hệt ba bảng|KHÔNG độc lập (cùng bản đánh máy)|
|紫微斗數全書, bản chép trên Wikisource https://zh.wikisource.org/wiki/紫微斗數全書/全覽|đề Trần Đoàn; bản đời Minh trở đi; năm bản chép không rõ|quyển 2, không có số trang|Hỏa, Linh Hợi Mão Mùi: Dậu, Tuất; Tân: Cự Nhật Khúc Xương|Vừa: cổ thư cùng môn, khác sách; bản chép chưa đối chiếu ảnh in|
|Khẩu quyết Lưu Hà (dẫn 神峰通考) https://hoc.kabala.vn/sao-luu-ha-trong-tu-vi/|chưa xác minh bản gốc|không có trang|Tân Mão, Đinh Thân, Canh Thìn|Thấp|
|Bản in kéo lụa Tín Đức Thư Xã https://muabansachcu.vn/products/tu-vi-dau-so-tan-bien-van-dang-thai-thu-lang-ban-in-keo-lua|cùng sách|chưa đọc|chỉ thấy trang rao bán|Nên tìm: tr. an Hỏa Linh, Tứ Hóa, Lưu Hà và phụ lục lá số|

Số trang ở bản in khác có thể không trùng. Các blog, diễn đàn khác không dùng làm bằng chứng.

## D. Việc tiếp theo của Giai đoạn 1
1. Lấy ảnh bản in cũ cho ba quy tắc (người dùng).
2. Chặng 2 còn: fixture mức B (8 lá, đề xuất bên dưới), hạng mục tam phương tứ chính cho 12 cung, giáp ghi riêng.
3. Chặng 3: lịch âm từ 1968 (chưa bắt đầu).
4. Sau đó: Kim tứ cục, ba tên hiển thị, P2, độ sáng, lưu niên đại vận, nguồn các bảng luận, theo duyệt của ChatGPT.

## E. Bảng kiểm kê bốn lá
Địa chi suy từ tên cung và an Mệnh (nhãn in trên lá lệch). Ngày âm lấy từ sách. Tên đã quy chuẩn (Tả Phù = Tả Phụ, Thiên Riêu = Thiên Diêu, Lưu Niên = Văn Tinh, Quan Phủ = Quan Phù...). Tuần/Triệt khớp ở cả bốn lá. Chưa kiểm độ sáng, đại hạn.

### TB272 (tr.272): Quý Sửu, nam, âm lịch 23/9, giờ Dần. Dùng được
| Chi | Cung | Chính tinh | Phụ tinh theo sách | Tứ Hóa | Tràng Sinh | Tuần/Triệt | App v2.22 so sách | Phân loại, nghi vấn |
|---|---|---|---|---|---|---|---|---|
|Tý|QUAN LỘC|Liêm Trinh, Thiên Tướng|Bác Sỹ, Linh Tinh, Lộc Tồn, Trực Phù, Tả Phụ|-|Dưỡng|Triệt|khớp|-|
|Sửu|NÔ BỘC|Thiên Lương|Hoa Cái, Hỏa Tinh, Kình Dương, Phá Toái, Quan Phù, Thiên Thương, Thiên Thọ, Thái Tuế, Địa Kiếp|-|Thai|Triệt|khớp|-|
|Dần|THIÊN DI|Thất Sát|Cô Thần, Hồng Loan, Hữu Bật, Kiếp Sát, Lưu Hà, Phục Binh, Thiên Không, Thiếu Dương|-|Tuyệt|Tuần|khớp|-|
|Mão|TẬT ÁCH|Thiên Đồng|Tang Môn, Thiên Khôi, Thiên Sứ, Văn Tinh, Đại Hao, Địa Giải|-|Mộ|Tuần|khớp|-|
|Thìn|TÀI BẠCH|Vũ Khúc|Bát Tọa, Bệnh Phù, Phong Cáo, Thiên Giải, Thiên La, Thiếu Âm|-|Tử|-|khớp|-|
|Tỵ|TỬ TỨC|Thái Dương|Hỷ Thần, Long Trì, Quan Phù, Thiên Hình, Thiên Khốc, Thiên Phúc, Thiên Việt, Ân Quang, Đường Phù|-|Bệnh|-|khớp|-|
|Ngọ|PHU THÊ|Phá Quân|Nguyệt Đức, Phi Liêm, Thiên Quan, Tử Phù, Văn Khúc, Đào Hoa|Hóa Lộc|Suy|-|khớp|-|
|Mùi|HUYNH ĐỆ|Thiên Cơ|Thiên Hư, Tuế Phá, Tấu Thư, Đẩu Quân|-|Đế Vượng|-|khớp|-|
|Thân|MỆNH|Tử Vi, Thiên Phủ|Long Đức, Quốc Ấn, Thai Phụ, Thiên Hỷ, Tướng Quân, Văn Xương|-|Lâm Quan|-|khớp|-|
|Dậu|PHỤ MẪU|Thái Âm|Bạch Hổ, Giải Thần, Phượng Các, Thiên Diêu, Thiên Quý, Thiên Tài, Thiên Y, Tiểu Hao, Địa Không|Hóa Khoa|Quan Đới|-|khớp|-|
|Tuất|PHÚC ĐỨC|Tham Lang|Phúc Đức, Quả Tú, Tam Thai, Thanh Long, Thiên Trù, Thiên Đức, Địa Võng|Hóa Kỵ|Mộc Dục|-|khớp|-|
|Hợi|ĐIỀN TRẠCH|Cự Môn|Lực Sỹ, Thiên Mã, Điếu Khách, Đà La|Hóa Quyền|Tràng Sinh|-|khớp|-|

### TB273 (tr.273): Tân Mão, nam, âm lịch 6/6, giờ Mão. TẠM (can Tân)
| Chi | Cung | Chính tinh | Phụ tinh theo sách | Tứ Hóa | Tràng Sinh | Tuần/Triệt | App v2.22 so sách | Phân loại, nghi vấn |
|---|---|---|---|---|---|---|---|---|
|Tý|TÀI BẠCH|Vũ Khúc, Thiên Phủ|Bát Tọa, Hồng Loan, Phúc Đức, Thiên Đức, Văn Tinh, Đào Hoa, Đại Hao, Địa Giải|-|Mộ|-|khớp|-|
|Sửu|TỬ TỨC|Thái Dương, Thái Âm|Bệnh Phù, Linh Tinh, Quả Tú, Thiên Giải, Thiên Thọ, Điếu Khách, Đẩu Quân|Hóa Quyền|Tử|-|sách có, app không: Hóa Quyền|Hóa Quyền: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Dần|PHU THÊ|Tham Lang|Hỷ Thần, Tam Thai, Thiên Hình, Thiên Việt, Trực Phù, Đường Phù, Địa Kiếp|-|Bệnh|-|khớp|-|
|Mão|HUYNH ĐỆ|Cự Môn, Thiên Cơ|Phi Liêm, Thiên Khốc, Thiên Quý, Thái Tuế|Hóa Lộc|Suy|-|app có, sách không: Lưu Hà|Lưu Hà: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Thìn|MỆNH|Tử Vi, Thiên Tướng|Lưu Hà, Thiên Không, Thiên La, Thiếu Dương, Tấu Thư|-|Đế Vượng|Triệt|sách có, app không: Lưu Hà|Lưu Hà: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Tỵ|PHỤ MẪU|Thiên Lương|Cô Thần, Hữu Bật, Phong Cáo, Phá Toái, Quốc Ấn, Tang Môn, Thiên Mã, Thiên Phúc, Tướng Quân|-|Lâm Quan|Triệt|app có, sách không: Hóa Quyền|Hóa Quyền: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Ngọ|PHÚC ĐỨC|Thất Sát|Hỏa Tinh, Thiên Diêu, Thiên Hỷ, Thiên Khôi, Thiên Trù, Thiên Y, Thiếu Âm, Tiểu Hao|-|Quan Đới|Tuần|sách có, app không: Hỏa Tinh|Hỏa Tinh: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Mùi|ĐIỀN TRẠCH|-|Giải Thần, Hoa Cái, Long Trì, Phượng Các, Quan Phù, Thanh Long, Thiên Tài, Văn Khúc, Văn Xương|Hóa Khoa, Hóa Kỵ|Mộc Dục|Tuần|khớp|-|
|Thân|QUAN LỘC|Liêm Trinh|Kiếp Sát, Lực Sỹ, Nguyệt Đức, Tử Phù, Đà La, Địa Không|-|Tràng Sinh|-|khớp|-|
|Dậu|NÔ BỘC|-|Bác Sỹ, Lộc Tồn, Thai Phụ, Thiên Hư, Thiên Quan, Thiên Thương, Tuế Phá, Tả Phụ|-|Dưỡng|-|khớp|-|
|Tuất|THIÊN DI|Phá Quân|Kình Dương, Long Đức, Quan Phù, Địa Võng|-|Thai|-|khớp|-|
|Hợi|TẬT ÁCH|Thiên Đồng|Bạch Hổ, Phục Binh, Thiên Sứ, Ân Quang|-|Tuyệt|-|app có, sách không: Hỏa Tinh|Hỏa Tinh: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|

### TB274 (tr.274): Giáp Thìn, nữ, âm lịch 10/9, giờ Ngọ. Dùng được
| Chi | Cung | Chính tinh | Phụ tinh theo sách | Tứ Hóa | Tràng Sinh | Tuần/Triệt | App v2.22 so sách | Phân loại, nghi vấn |
|---|---|---|---|---|---|---|---|---|
|Tý|TÀI BẠCH|Cự Môn|Bạch Hổ, Thai Phụ, Thanh Long, Tả Phụ, Ân Quang|-|Dưỡng|-|khớp|-|
|Sửu|TỬ TỨC|Thiên Tướng|Lực Sỹ, Phá Toái, Phúc Đức, Quả Tú, Thiên Khôi, Thiên Đức, Đà La|-|Thai|-|khớp|-|
|Dần|PHU THÊ|Thiên Đồng, Thiên Lương|Bác Sỹ, Hữu Bật, Lộc Tồn, Thiên Khốc, Thiên Mã, Thiên Quý, Điếu Khách, Đẩu Quân|-|Tuyệt|Tuần|khớp|-|
|Mão|HUYNH ĐỆ|Vũ Khúc, Thất Sát|Kình Dương, Quan Phù, Trực Phù, Địa Giải|Hóa Khoa|Mộ|Tuần|khớp|-|
|Thìn|MỆNH|Thái Dương|Hoa Cái, Linh Tinh, Phục Binh, Thiên Giải, Thiên La, Thái Tuế, Văn Xương|Hóa Kỵ|Tử|-|khớp|-|
|Tỵ|PHỤ MẪU|-|Bát Tọa, Cô Thần, Kiếp Sát, Thiên Hình, Thiên Hỷ, Thiên Không, Thiên Trù, Thiếu Dương, Văn Tinh, Đại Hao, Địa Không, Địa Kiếp|-|Bệnh|-|khớp|-|
|Ngọ|PHÚC ĐỨC|Thiên Cơ|Bệnh Phù, Giải Thần, Phượng Các, Tang Môn|-|Suy|-|khớp|-|
|Mùi|ĐIỀN TRẠCH|Tử Vi, Phá Quân|Hỷ Thần, Thiên Quan, Thiên Việt, Thiếu Âm, Đường Phù|Hóa Quyền|Đế Vượng|-|khớp|-|
|Thân|QUAN LỘC|-|Hỏa Tinh, Long Trì, Phi Liêm, Phong Cáo, Quan Phù, Thiên Thọ, Thiên Tài|-|Lâm Quan|Triệt|khớp|-|
|Dậu|NÔ BỘC|Thiên Phủ|Lưu Hà, Nguyệt Đức, Tam Thai, Thiên Diêu, Thiên Phúc, Thiên Thương, Thiên Y, Tấu Thư, Tử Phù, Đào Hoa|-|Quan Đới|Triệt|khớp|-|
|Tuất|THIÊN DI|Thái Âm|Quốc Ấn, Thiên Hư, Tuế Phá, Tướng Quân, Văn Khúc, Địa Võng|-|Mộc Dục|-|khớp|-|
|Hợi|TẬT ÁCH|Liêm Trinh, Tham Lang|Hồng Loan, Long Đức, Thiên Sứ, Tiểu Hao|Hóa Lộc|Tràng Sinh|-|khớp|-|

### TB275 (tr.275): Tân Mùi, nam, âm lịch 30/11, giờ Dần. TẠM (can Tân)
| Chi | Cung | Chính tinh | Phụ tinh theo sách | Tứ Hóa | Tràng Sinh | Tuần/Triệt | App v2.22 so sách | Phân loại, nghi vấn |
|---|---|---|---|---|---|---|---|---|
|Tý|PHÚC ĐỨC|-|Hữu Bật, Linh Tinh, Nguyệt Đức, Tử Phù, Văn Tinh, Ân Quang, Đào Hoa, Đại Hao|-|Dưỡng|-|app có, sách không: Hỏa Tinh|Hỏa Tinh: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Sửu|ĐIỀN TRẠCH|-|Bệnh Phù, Phá Toái, Thiên Hư, Tuế Phá, Địa Kiếp|-|Thai|-|khớp|-|
|Dần|QUAN LỘC|-|Hỷ Thần, Long Đức, Thiên Hỷ, Thiên Quý, Thiên Việt, Tả Phụ, Đường Phù|-|Tuyệt|-|khớp|-|
|Mão|NÔ BỘC|Liêm Trinh, Phá Quân|Bạch Hổ, Giải Thần, Phi Liêm, Phượng Các, Thiên Thương|-|Mộ|-|app có, sách không: Lưu Hà|Lưu Hà: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Thìn|THIÊN DI|-|Lưu Hà, Phong Cáo, Phúc Đức, Quả Tú, Thiên La, Thiên Đức, Tấu Thư|-|Tử|Triệt|sách có, app không: Lưu Hà|Lưu Hà: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Tỵ|TẬT ÁCH|Thiên Phủ|Quốc Ấn, Thiên Mã, Thiên Phúc, Thiên Sứ, Thiên Tài, Thiếu Dương, Tướng Quân, Điếu Khách, Địa Giải|-|Bệnh|Triệt|sách có, app không: Thiếu Dương|Thiếu Dương: dữ liệu lá mẫu: in thừa (vòng Thái Tuế đã có ở Tý)|
|Ngọ|TÀI BẠCH|Thiên Đồng, Thái Âm|Thiên Giải, Thiên Khôi, Thiên Trù, Tiểu Hao, Trực Phù, Văn Khúc|Hóa Khoa|Suy|-|khớp|-|
|Mùi|TỬ TỨC|Vũ Khúc, Tham Lang|Bát Tọa, Hoa Cái, Hỏa Tinh, Tam Thai, Thanh Long, Thiên Hình, Thái Tuế|-|Đế Vượng|-|sách có, app không: Hỏa Tinh|Hỏa Tinh: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Thân|PHU THÊ|Thái Dương, Cự Môn|Cô Thần, Hồng Loan, Kiếp Sát, Lực Sỹ, Thai Phụ, Thiên Không, Thiếu Dương, Văn Xương, Đà La|Hóa Kỵ, Hóa Lộc, Hóa Quyền|Lâm Quan|-|sách có, app không: Hóa Quyền|Hóa Quyền: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Dậu|HUYNH ĐỆ|Thiên Tướng|Bác Sỹ, Lộc Tồn, Tang Môn, Thiên Quan, Thiên Thọ, Địa Không|-|Quan Đới|-|khớp|-|
|Tuất|MỆNH|Thiên Cơ, Thiên Lương|Kình Dương, Quan Phù, Thiếu Âm, Địa Võng|-|Mộc Dục|Tuần|app có, sách không: Hóa Quyền|Hóa Quyền: chưa đủ căn cứ (mâu thuẫn trong sách, xem mục B)|
|Hợi|PHỤ MẪU|Tử Vi, Thất Sát|Long Trì, Phục Binh, Quan Phù, Thiên Diêu, Thiên Khốc, Thiên Mã, Thiên Y, Đẩu Quân|-|Tràng Sinh|Tuần|sách có, app không: Thiên Mã|Thiên Mã: dữ liệu lá mẫu: in thừa (đã có ở Tỵ)|

---
# PROJECT_STATE v2.22, Chặng 2 (đang làm): khai thác phụ lục tr.272-275 (31/12/2026)

## Đọc trước
- Code KHÔNG đổi. `TuVi_v2_22.html` SHA-256 `97451bc963f69acd61792d7403d6532761c0b69a32e44af841ce48061e315c5a`.
- Chặng 1 đã nghiệm thu ĐẠT (dòng "chờ nghiệm thu" bên dưới là lịch sử). Chặng 2 CHƯA hoàn thành, chưa sang Chặng 3.
- Chưa nhận nguyên văn lệnh Chặng 2; đang theo tiêu chí trong lệnh bàn giao và phản hồi báo cáo tiếp nhận.
- Dữ liệu: `fixtures_A_TanBien.json` (mức A, 4 lá). golden_19941224.json chỉ là fixture hồi quy.

## Cách đối chiếu
Đưa thẳng ngày âm, giờ, giới tính của sách vào app (thay `amLich` trong môi trường thử, không sửa file). Địa chi suy từ tên cung và an Mệnh; nhãn địa chi in trên 4 lá bị lệch. Tên khác nhau được quy về một (xem meta của fixture). Không kiểm độ sáng, đại hạn, giáp, luận. Tam phương tứ chính chưa ghi thành hạng mục.

## Kết quả
| Lá | Năm, giới | Trạng thái | Lệch |
|---|---|---|---|
|TB272|Quý Sửu, nam|dùng được|không|
|TB273|Tân Mão, nam|tạm|Tân Quyền, Lưu Hà, Hỏa Tinh|
|TB274|Giáp Thìn, nữ|dùng được|không|
|TB275|Tân Mùi, nam|tạm|Tân Quyền, Lưu Hà, Hỏa Tinh; 2 sao in thừa|

Cả 4 lá: chính tinh 56/56, Tràng Sinh 48/48, Tuần 8/8, Triệt 8/8, Tứ Hóa 14/16, phụ tinh 312/318.

## Mâu thuẫn trong sách (chờ ChatGPT quyết, chưa sửa)
| Quy tắc | Chữ sách (app đang theo) | Lá số mẫu TB273 và TB275 |
|---|---|---|
|Hỏa Tinh, năm Hợi Mão Mùi|tr.11: khởi Dần|khớp khởi Dậu|
|Lưu Hà, can Tân|tr.16: Mão|Thìn|
|Hóa Quyền, can Tân|tr.14: Thiên Lương|Thái Dương|

## Độ phủ còn thiếu
Can Ất, Bính, Đinh, Mậu, Kỷ, Canh, Nhâm; chi Tý, Dần, Tỵ, Ngọ, Thân, Dậu, Tuất, Hợi; dương nam, âm nữ; Kim, Thổ, Hỏa cục; giờ Tý; tháng nhuận; 23h.

## Kế hoạch fixture mức B (đề xuất, chưa lập đáp án)
Lập tay theo chữ sách, người thứ hai soát. 8 lá: Canh Tuất 1970, Nhâm Tý 1972 (nam), Đinh Tỵ 1977 (nữ), Mậu Ngọ 1978, Canh Thân 1980, Bính Dần 1986, Ất Dậu 2005, Kỷ Hợi 2019. Chọn tháng, ngày, giờ để có tháng 1 và 12, ngày 1, 13, 30, giờ Tý và Hợi, cục Thổ và Hỏa. Kim tứ cục nếu có thì đánh dấu tạm.

---
# PROJECT_STATE v2.22, chốt 3 quy tắc an sao mơ hồ (31/12/2026)

## Đọc trước
- `TuVi_v2_22.html` SHA-256 `97451bc963f69acd61792d7403d6532761c0b69a32e44af841ce48061e315c5a`. Code đã đúng theo cả ba cách chốt nên **không sửa, không tạo bản mới**.
- Mục này thay trạng thái "Nguồn mơ hồ" của Thiên Quý, Hồng Loan, Thiên Hỷ ở bảng bên dưới. Tổng 81 quy tắc: 78 xác minh theo chữ sách, 3 xác minh theo cách hiểu đã duyệt.

## Trạng thái từng quy tắc
| Quy tắc | Nguồn | Cách chốt | Công thức trước = sau | Trạng thái |
|---|---|---|---|---|
|Hồng Loan|tr.12, mục 8.16|Mão là năm Tý, đếm nghịch đến chi năm sinh|`put(3-yz,"Hồng Loan")`|Đã xác minh theo cách hiểu đã duyệt. Sách in "kể là năm sinh"|
|Thiên Hỷ|tr.12, mục 8.16|đối cung Hồng Loan|`put(9-yz,"Thiên Hỷ")`|Đã xác minh (đối cung ghi rõ trong sách; vị trí theo Hồng Loan)|
|Thiên Quý|tr.12, mục 8.13|Văn Khúc là mùng 1, đếm nghịch đến ngày, tiến thuận 1 cung|`["Thiên Quý",4+g-d+1]`, với `d=al.d-1`, Văn Khúc = `4+g`|Đã xác minh theo cách hiểu đã duyệt. Sách viết "lùi lại một cung"; "tiến thuận" là diễn giải của dự án|

## Kiểm thử
- Hồng Loan, Thiên Hỷ: đủ 12 chi, khớp phép đếm từng bước, luôn đối cung: ĐẠT.
- Thiên Quý: 86.400 lá, đủ 360 tổ hợp 12 giờ x 30 ngày âm, khớp phép đếm từng bước: ĐẠT. Ngày 1, 2, 3, 15, 29, 30 nằm trong bảng dưới.
- Hồi quy 86.400 lá (81 quy tắc): 0 sai lệch. File không đổi byte nào nên sao khác, giao diện, luận giải không đổi.
- test_ui.js, test_tuvi.js: CHƯA CHẠY lại (file không đổi; kết quả v2.22 còn hiệu lực).
- Giới hạn: ngày âm, giờ lấy từ app, không kiểm lịch âm.

## Thiên Quý theo ngày âm (cột "đọc −1" là cách không chọn, lệch 2 cung)
| Ngày âm | VK Thìn (giờ Tý): code / duyệt / đọc −1 | VK Tuất (giờ Ngọ): code / duyệt / đọc −1 |
|---|---|---|
|1|Tỵ / Tỵ / Mão|Hợi / Hợi / Dậu|
|2|Thìn / Thìn / Dần|Tuất / Tuất / Thân|
|3|Mão / Mão / Sửu|Dậu / Dậu / Mùi|
|4|Dần / Dần / Tý|Thân / Thân / Ngọ|
|5|Sửu / Sửu / Hợi|Mùi / Mùi / Tỵ|
|6|Tý / Tý / Tuất|Ngọ / Ngọ / Thìn|
|7|Hợi / Hợi / Dậu|Tỵ / Tỵ / Mão|
|8|Tuất / Tuất / Thân|Thìn / Thìn / Dần|
|9|Dậu / Dậu / Mùi|Mão / Mão / Sửu|
|10|Thân / Thân / Ngọ|Dần / Dần / Tý|
|11|Mùi / Mùi / Tỵ|Sửu / Sửu / Hợi|
|12|Ngọ / Ngọ / Thìn|Tý / Tý / Tuất|
|13|Tỵ / Tỵ / Mão|Hợi / Hợi / Dậu|
|14|Thìn / Thìn / Dần|Tuất / Tuất / Thân|
|15|Mão / Mão / Sửu|Dậu / Dậu / Mùi|
|16|Dần / Dần / Tý|Thân / Thân / Ngọ|
|17|Sửu / Sửu / Hợi|Mùi / Mùi / Tỵ|
|18|Tý / Tý / Tuất|Ngọ / Ngọ / Thìn|
|19|Hợi / Hợi / Dậu|Tỵ / Tỵ / Mão|
|20|Tuất / Tuất / Thân|Thìn / Thìn / Dần|
|21|Dậu / Dậu / Mùi|Mão / Mão / Sửu|
|22|Thân / Thân / Ngọ|Dần / Dần / Tý|
|23|Mùi / Mùi / Tỵ|Sửu / Sửu / Hợi|
|24|Ngọ / Ngọ / Thìn|Tý / Tý / Tuất|
|25|Tỵ / Tỵ / Mão|Hợi / Hợi / Dậu|
|26|Thìn / Thìn / Dần|Tuất / Tuất / Thân|
|27|Mão / Mão / Sửu|Dậu / Dậu / Mùi|
|28|Dần / Dần / Tý|Thân / Thân / Ngọ|
|29|Sửu / Sửu / Hợi|Mùi / Mùi / Tỵ|
|30|Tý / Tý / Tuất|Ngọ / Ngọ / Thìn|

## Còn lại
Chặng 2 (Golden Test độc lập), Chặng 3 (lịch âm từ 1968), Tứ Hóa Tân, Kim tứ cục, ba tên hiển thị. Chờ ChatGPT nghiệm thu.

---
# PROJECT_STATE v2.22, Master Task 01: phụ tinh, Tuần, Triệt (31/12/2026)

## Đọc trước
- Nền và đầu ra: `TuVi_v2_22.html`, SHA-256 `97451bc963f69acd61792d7403d6532761c0b69a32e44af841ce48061e315c5a`. **Không sửa code.**
- PDF SHA-256 `941b104504dd552fe967354759da1683dda30a529aa59a8e570b05727f5b4458`. Đọc lớp chữ tr.11-17 và tr.9-10 (phụ tinh nằm trước tr.11: Thái Tuế, Lộc Tồn, Lục sát); xem ảnh tr.11, 14-17 để kiểm bảng. Tr.9, 10, 12, 13 chỉ đọc lớp chữ.
- Chặng 1: đã kiểm kê và đối chiếu xong, chờ ChatGPT nghiệm thu. Chưa làm Chặng 2.

## Kết quả
- 81 quy tắc: 78 "Đã xác minh", 3 "Nguồn mơ hồ" (Thiên Quý, Hồng Loan, Thiên Hỷ). 0 sai, 0 sao thiếu trong app, 0 sao trong app không có quy tắc (trừ nhãn Tứ Hóa).
- Cách đối chiếu: chép quy tắc từ chữ sách thành bộ tính riêng (bảng theo tên cung, phép đếm theo lời văn), so với app trên 86.400 lá (1968-2027). Không dùng công thức của app hay bộ 1.440 lá cũ.
- Giới hạn: người chép quy tắc cũng là người phát triển app, chưa có người thứ hai soát. Đầu vào (tháng, ngày âm, giờ, chiều, Mệnh, Thân) lấy từ app, nên KHÔNG kiểm lịch âm, tháng nhuận, giờ Tý, an Mệnh/Thân.

## Khác biệt, lỗi
- Không phát hiện lỗi an sao.
- Lỗi hiển thị (tên, không đổi vị trí): Thiên Riêu ghi "Thiên Diêu"; "Lưu Niên Văn Tinh" ghi "Văn Tinh"; sao cuối vòng Lộc Tồn sách in "Quan Phù", app ghi "Quan Phủ".
- Lỗi chữ nghi trong sách: Hồng Loan "năm sinh" (tr.12); Thiên Mã "Tân, Tý, Thìn" (tr.15).

## Tứ Hóa (tr.13-14) và Tràng Sinh (tr.10)
Không xét lại trong nhiệm vụ này. Lần trước (v2.19) bảng 10 can khớp chữ PDF; Tân vẫn chờ xác nhận.

## Phụ thuộc chưa xác minh
Cách tính tháng sinh khi tháng nhuận (`QT.nhuan`) và giờ Tý 23h (`QT.gioTy`) ảnh hưởng nhiều sao; chưa thấy quy tắc trong tr.9-17.

## Bảng kiểm kê (trích sách: cụm ngắn, mở đúng trang để đọc trọn)
| Mã | Sao | Trang, nguyên văn | Quy tắc theo sách | Code | Đối chiếu | Vấn đề | Hướng xử lý | Trạng thái |
|---|---|---|---|---|---|---|---|---|
|P01|Thái Tuế|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 1 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P02|Thiếu Dương|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 2 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P03|Tang Môn|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 3 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P04|Thiếu Âm|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 4 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P05|Quan Phù|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 5 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P06|Tử Phù|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 6 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P07|Tuế Phá|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 7 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P08|Long Đức|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 8 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P09|Bạch Hổ|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 9 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P10|Phúc Đức|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 10 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P11|Điếu Khách|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 11 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P12|Trực Phù|9: "cứ theo chiều thuận lần lượt mỗi cung an một sao"|Thái Tuế tại chi năm; vị trí 12 chiều thuận|themSao: put(yz+i)|Đúng|-|Giữ|Đã xác minh|
|P13|Lộc Tồn|9: "theo hàng Can của năm sinh"|bảng Can|lapGoc: LOC[yc]|Đúng|-|Giữ|Đã xác minh|
|P14|Lực Sỹ|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 1; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P15|Thanh Long|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 2; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P16|Tiểu Hao|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 3; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P17|Tướng Quân|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 4; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P18|Tấu Thư|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 5; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P19|Phi Liêm|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 6; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P20|Hỷ Thần|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 7; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P21|Bệnh Phù|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 8; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P22|Đại Hao|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 9; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P23|Phục Binh|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 10; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|-|Giữ|Đã xác minh|
|P24|Quan Phủ|10: "dương nam, âm nữ theo chiều thuận"|từ Lộc Tồn, cung kế thứ 11; âm nam, dương nữ đi nghịch|themSao: put(LOC[yc]+dir*i)|Đúng|Sách in "Quan Phù"; app ghi "Quan Phủ" (tránh trùng Quan Phù vòng Thái Tuế). Chỉ khác tên hiển thị|Giữ|Đã xác minh|
|P25|Bác Sỹ|16: "An Lộc Tồn ở cung nào an Bác Sỹ ở cung đó"|đồng cung Lộc Tồn|themSao: vòng Lộc Tồn, i=0|Đúng|-|Giữ|Đã xác minh|
|P26|Kình Dương|10: "ở cung đằng trước cung đã an Lộc Tồn"|Lộc Tồn +1|lapGoc: put(loc+1)|Đúng|-|Giữ|Đã xác minh|
|P27|Đà La|10: "ở cung đằng sau cung đã an Lộc Tồn"|Lộc Tồn −1|lapGoc: put(loc-1)|Đúng|-|Giữ|Đã xác minh|
|P28|Địa Kiếp|10: "kể là giờ Tý, đếm theo chiều thuận"|Hợi thuận đến giờ|lapGoc: put(11+g)|Đúng|-|Giữ|Đã xác minh|
|P29|Địa Không|10: "đếm theo chiều nghịch, đến giờ sinh"|Hợi nghịch đến giờ|lapGoc: put(11-g)|Đúng|-|Giữ|Đã xác minh|
|P30|Hỏa Tinh|10-11: "đến giờ sinh, ngừng lại ở cung nào"|cung khởi theo bảng chi năm; dương nam âm nữ thuận, còn lại nghịch|lapGoc: put(hs+dir*g)|Đúng|-|Giữ|Đã xác minh|
|P31|Linh Tinh|10-11: "đếm theo chiều nghịch đến giờ sinh"|cung khởi theo bảng; chiều ngược Hỏa Tinh|lapGoc: put(ls-dir*g)|Đúng|-|Giữ|Đã xác minh|
|P32|Tả Phụ|11: "Bắt đầu từ cung Thìn kể là tháng Giêng"|Thìn thuận đến tháng|lapGoc: put(3+thg)|Đúng|-|Giữ|Đã xác minh|
|P33|Hữu Bật|11: "Bắt đầu từ cung Tuất kể là tháng Giêng"|Tuất nghịch đến tháng|lapGoc: put(11-thg)|Đúng|-|Giữ|Đã xác minh|
|P34|Văn Xương|11: "Bắt đầu từ cung Tuất kể là giờ Tý"|Tuất nghịch đến giờ|lapGoc: put(10-g)|Đúng|-|Giữ|Đã xác minh|
|P35|Văn Khúc|11: "Bắt đầu từ cung Thìn kể là giờ Tý"|Thìn thuận đến giờ|lapGoc: put(4+g)|Đúng|-|Giữ|Đã xác minh|
|P36|Long Trì|11: "Bắt đầu từ cung Thìn kể là năm Tý"|Thìn thuận đến năm|themSao: 4+yz|Đúng|-|Giữ|Đã xác minh|
|P37|Phượng Các|11: "Bắt đầu từ cung Tuất kể là năm Tý"|Tuất nghịch đến năm|themSao: 10-yz|Đúng|-|Giữ|Đã xác minh|
|P38|Thiên Khôi|11: "phải tùy theo hàng Can của năm sinh"|bảng Can|lapGoc: KHOI[yc]|Đúng|-|Giữ|Đã xác minh|
|P39|Thiên Việt|11: "phải tùy theo hàng Can của năm sinh"|bảng Can|lapGoc: VIET[yc]|Đúng|-|Giữ|Đã xác minh|
|P40|Thiên Khốc|11-12: "Bắt đầu từ cung Ngọ kể là năm Tý"|Ngọ nghịch đến năm|themSao: 6-yz|Đúng|-|Giữ|Đã xác minh|
|P41|Thiên Hư|12: "đếm theo chiều thuận đến năm sinh"|Ngọ thuận đến năm|themSao: 6+yz|Đúng|-|Giữ|Đã xác minh|
|P42|Tam Thai|12: "Xem Tả Phụ ở cung nào kể cung ấy là mồng một"|từ Tả Phụ thuận đến ngày|themSao: 4+n+d|Đúng|-|Giữ|Đã xác minh|
|P43|Bát Tọa|12: "Xem Hữu Bật ở cung nào"|từ Hữu Bật nghịch đến ngày|themSao: 10-n-d|Đúng|-|Giữ|Đã xác minh|
|P44|Ân Quang|12: "lùi lại một cung an Ân Quang"|từ Văn Xương thuận đến ngày, lùi 1|themSao: 10-g+d-1|Đúng|-|Giữ|Đã xác minh|
|P45|Thiên Quý|12: "lùi lại một cung an Thiên Qúy"|từ Văn Khúc nghịch đến ngày, lùi 1 (ngược chiều đếm)|themSao: 4+g-d+1|Đúng theo cách đọc đã nêu|"Lùi" khi đang đếm nghịch được đọc là ngược chiều đếm (đối xứng Ân Quang). Nếu đọc là lùi trên địa bàn (−1) sẽ lệch 2 cung. Cần chốt|Giữ, chờ xác minh|Nguồn mơ hồ|
|P46|Thiên Đức|12: "Bắt đầu từ cung Dậu kể là năm Tý"|Dậu thuận đến năm|themSao: 9+yz|Đúng|-|Giữ|Đã xác minh|
|P47|Nguyệt Đức|12: "Bắt đầu từ cung Tỵ kể cả năm Tý"|Tỵ thuận đến năm|themSao: 5+yz|Đúng|-|Giữ|Đã xác minh|
|P48|Thiên Hình|12: "Bắt đầu từ cung Dậu kể là tháng Giêng"|Dậu thuận đến tháng|themSao: 9+n|Đúng|-|Giữ|Đã xác minh|
|P49|Thiên Diêu|12: "Bắt đầu từ cung Sửu kể là tháng Giêng"|Sửu thuận đến tháng|themSao: 1+n|Đúng|Sách ghi "Thiên Riêu"; app ghi "Thiên Diêu". Chỉ khác tên|Giữ|Đã xác minh|
|P50|Thiên Y|12: "an Thiên Y ngay ở cung đó"|đồng cung Thiên Riêu|themSao: 1+n|Đúng|-|Giữ|Đã xác minh|
|P51|Hồng Loan|12: "Bắt đầu từ cung Mão kể là năm sinh"|đọc là "kể là năm Tý", Mão nghịch đến năm|lapGoc: put(3-yz)|Đúng theo cách đọc đã nêu|Sách in "kể là năm sinh" rồi "đếm đến năm sinh": đọc đúng chữ thì không đếm được. App đọc là năm Tý. Nghi lỗi in, cần bản in khác|Giữ, chờ xác minh|Nguồn mơ hồ|
|P52|Thiên Hỷ|12: "an ở cung đối với cung an Hồng Loan"|đối cung Hồng Loan|lapGoc: put(9-yz)|Đúng theo cách đọc đã nêu|Phụ thuộc cách đọc Hồng Loan|Giữ, chờ xác minh|Nguồn mơ hồ|
|P53|Quốc Ấn|12: "đếm theo chiều thuận đến cung thứ chín"|Lộc Tồn là 1, thuận đến 9|themSao: LOC+8|Đúng|-|Giữ|Đã xác minh|
|P54|Đường Phù|12-13: "đến cung thứ tám, ngừng lại an Đường Phù"|Lộc Tồn là 1, nghịch đến 8|themSao: LOC+5|Đúng|-|Giữ|Đã xác minh|
|P55|Thiên Giải|13: "Bắt đầu từ cung Thân kể là tháng Giêng"|Thân thuận đến tháng|themSao: 8+n|Đúng|-|Giữ|Đã xác minh|
|P56|Địa Giải|13: "Bắt đầu từ cung Mùi kể là tháng Giêng"|Mùi thuận đến tháng|themSao: 7+n|Đúng|-|Giữ|Đã xác minh|
|P57|Giải Thần|13: "Phượng Các ở cung nào an Giải Thần"|đồng cung Phượng Các|themSao: 10-yz|Đúng|-|Giữ|Đã xác minh|
|P58|Thai Phụ|13: "Bắt đầu từ cung Ngọ là giờ Tý"|Ngọ thuận đến giờ (= Văn Khúc +2)|themSao: 6+g|Đúng|-|Giữ|Đã xác minh|
|P59|Phong Cáo|13: "Bắt đầu từ cung Dần là giờ Tý"|Dần thuận đến giờ (= Văn Khúc −2)|themSao: 2+g|Đúng|-|Giữ|Đã xác minh|
|P60|Thiên Tài|13: "Bắt đầu từ cung an Mệnh kể là năm Tý"|Mệnh thuận đến năm|themSao: menh+yz|Đúng|-|Giữ|Đã xác minh|
|P61|Thiên Thọ|13: "Bắt đầu từ cung an Thân kể là năm Tý"|Thân thuận đến năm|themSao: than+yz|Đúng|-|Giữ|Đã xác minh|
|P62|Thiên Thương|13: "Bao giờ cũng an ở cung Nô Bộc"|cung Nô Bộc (Mệnh +5)|themSao: menh+5|Đúng|-|Giữ|Đã xác minh|
|P63|Thiên Sứ|13: "Bao giờ cũng an ở cung Tật Ách"|cung Tật Ách (Mệnh +7)|themSao: menh+7|Đúng|-|Giữ|Đã xác minh|
|P64|Thiên La|13: "Bao giờ cũng an ở cung Thìn"|Thìn|themSao: 4|Đúng|-|Giữ|Đã xác minh|
|P65|Địa Võng|13: "Bao giờ cũng an ở cung Tuất"|Tuất|themSao: 10|Đúng|-|Giữ|Đã xác minh|
|P66|Thiên Quan|14: "Tùy theo hàng Can của năm sinh"|bảng Can|themSao: mảng theo yc|Đúng|-|Giữ|Đã xác minh|
|P67|Thiên Phúc|14: "Tùy theo hàng Can của năm sinh"|bảng Can|themSao: mảng theo yc|Đúng|-|Giữ|Đã xác minh|
|P68|Cô Thần|14: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: 2+3*co|Đúng|-|Giữ|Đã xác minh|
|P69|Quả Tú|14: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: 10+3*co|Đúng|-|Giữ|Đã xác minh|
|P70|Đào Hoa|14-15: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: [9,6,3,0][k]|Đúng|-|Giữ|Đã xác minh|
|P71|Thiên Mã|15: "Tùy theo hàng Chi của năm sinh"|bảng Chi|lapGoc: MA[yz%4]|Đúng|Sách in "Tân, Tý, Thìn" (lỗi chữ của "Thân")|Giữ|Đã xác minh|
|P72|Kiếp Sát|15: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: [5,2,11,8][k]|Đúng|-|Giữ|Đã xác minh|
|P73|Phá Toái|15: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: [5,1,9][yz%3]|Đúng|-|Giữ|Đã xác minh|
|P74|Hoa Cái|15: "Tùy theo hàng Chi của năm sinh"|bảng Chi|themSao: [4,1,10,7][k]|Đúng|-|Giữ|Đã xác minh|
|P75|Lưu Hà|16: "Tùy theo hàng Can của năm sinh"|bảng Can|themSao: mảng theo yc|Đúng|-|Giữ|Đã xác minh|
|P76|Thiên Trù|16: "Tùy theo hàng Can của năm sinh"|bảng Can|themSao: mảng theo yc|Đúng|-|Giữ|Đã xác minh|
|P77|Văn Tinh|16: "Tùy theo hàng Can của năm sinh"|bảng Can|themSao: mảng theo yc|Đúng|Sách ghi "Lưu Niên Văn Tinh"|Giữ|Đã xác minh|
|P78|Đẩu Quân|16: "đếm theo chiều nghịch đến tháng sinh"|Thái Tuế nghịch đến tháng; từ đó thuận đến giờ|themSao: yz-n+g|Đúng|-|Giữ|Đã xác minh|
|P79|Thiên Không|16: "ở cung đằng trước cung đã an Thái Tuế"|Thái Tuế +1|themSao: yz+1|Đúng|-|Giữ|Đã xác minh|
|P80|Tuần|16-17: "Tùy theo năm sinh, trong khoảng mười năm"|bảng con giáp: 2 cung|lapGoc: tuan-2, tuan-1|Đúng|-|Giữ|Đã xác minh|
|P81|Triệt|17: "Tùy theo hàng Can của năm sinh"|bảng Can: 2 cung|lapGoc: triet[yc%5]|Đúng|-|Giữ|Đã xác minh|

## Trường hợp đưa vào Golden Test (Chặng 2)
1. Hỏa, Linh: đủ 4 nhóm chi năm x 2 chiều; giờ Tý và giờ khác.
2. Vòng Lộc Tồn: dương nam, âm nữ, âm nam, dương nữ.
3. Thiên Quý: ngày âm và giờ sao cho hai cách đọc "lùi" ra khác cung.
4. Hồng Loan, Thiên Hỷ: đủ 12 chi năm, đối chiếu bản in khác.
5. Tam Thai, Bát Tọa, Ân Quang, Thiên Quý: ngày 1, 13, 30.
6. Đẩu Quân: tháng 1 và 12, giờ Tý và Hợi.
7. Tuần: 6 con giáp; Triệt: 5 nhóm can.
8. Cô Quả, Đào Hoa, Thiên Mã, Kiếp Sát, Phá Toái, Hoa Cái: đủ 12 chi.
9. Khôi Việt, Quan Phúc, Lưu Hà, Thiên Trù, Văn Tinh: đủ 10 can.
10. Sinh tháng nhuận (trước/sau ngày 15), sinh 23h, sát Tết.
11. Nguồn độc lập đề xuất: lá số mẫu ở phụ lục sau tr.271 (chưa đọc), lập tay theo sách rồi nhờ người thứ hai soát.

## Còn lại và đề xuất
- Chốt cách đọc Thiên Quý, Hồng Loan (cần bản in khác).
- Quyết định đổi 3 tên hiển thị.
- Nhiệm vụ tiếp: Chặng 2, Golden Test độc lập (chờ nghiệm thu).

---
# PROJECT_STATE v2.22 (31/12/2026)
## Đọc trước
- Nền `TuVi_v2_21.html`: `3c0b5fa12bd0d813ae4fd6831a809c17c26d6d7ed087815145e562919b8d5d4e`
- Mới `TuVi_v2_22.html`: `97451bc963f69acd61792d7403d6532761c0b69a32e44af841ce48061e315c5a`
- D5, D6 ở mục v2.21.1 bên dưới nay ĐÃ triển khai.
## Thay đổi có chủ ý (đổi công tắc thành true để phục hồi; không xóa code, dữ liệu)
| Công tắc | Tác dụng |
|---|---|
|HIEN_GIAP_CHUNG=false| `luan12` không còn câu "Giáp cung: …" (6 cặp) và căn cứ L12.GIAP. GIAP_CUNG, giapCua giữ nguyên |
|HIEN_TAHUU_QUANHE=false| `vietChuyenSau`: Tả Hữu giáp Mệnh không cộng 2 điểm quý nhân, không vào mục quan hệ |
|HIEN_NHATNGUYET_GIAP=false| Ẩn "không quyền cũng giàu" (tr.72). Lý do: tr.232 xếp Nhật Nguyệt mờ ám giáp Mệnh vào bần tiện cục, chưa có điều kiện độ sáng được duyệt. Không thêm câu đối lập |
Còn giữ (chưa được yêu cầu ẩn): câu "Tả Hữu giáp Mệnh: có người kèm hai bên" ở Mục I; cách Tả Hữu tr.110 trong "Theo sách"; dòng liệt kê "Căn cứ … Giáp:".
## Kiểm thử (so v2.21: luận trọn đời, luận năm, 12 cung)
- 2.496 lá: 2.393 khớp đúng bản cũ sau khi bỏ hai loại câu đã ẩn; 103 lá khác thêm, chỉ ở "Các yếu tố chi phối" và mục Quý nhân, đều là lá Tả Hữu giáp Mệnh.
- 1.196 lá Nhật Nguyệt đồng hãm: 985 khớp; 211 khác thêm cùng loại Tả Hữu.
- Cả hai bộ: 0 câu "Giáp cung:", 0 "không quyền cũng giàu", 0 "(giáp Mệnh)", sao không đổi, không có khác biệt ngoài dự kiến.
- test_ui.js nguyên bản: ĐẠT đủ (gồm lưu, tải lại, xuất, nhập, xóa, in, khổ 390px giả lập).
- test_tuvi.js bản sao (đích v2.21/v2.22): 5 ĐẠT (tự kiểm 9/9, golden, lớp dữ liệu, công thức an sao, dữ liệu lưu hỏng). 2 TRƯỢT dự kiến: "hồi quy" do chữ luận đổi có chủ ý; "Hóa đại vận" vì bài test đòi bản cũ còn lỗi.
- test_tuvi.js nguyên bản: CHƯA CHẠY (cần v2_8, v2_9; không thuộc danh sách bắt buộc của V2.22).
- Lỗi phát sinh: không phát hiện trong các phép trên.
## Xương Khúc giáp Mệnh (chỉ báo cáo, chưa sửa)
- App: "thông minh, được quý mến khi Mệnh sáng sủa tốt đẹp" (tr.104).
- tr.104 ("Xương, Khúc giáp Mệnh tối vi kỳ" và câu xuất ngoại) không nêu điều kiện sáng sủa. Tìm theo mẫu toàn sách chỉ thấy chữ "giáp" đi với Xương, Khúc ở tr.104. Chưa thấy nguồn độc lập cho điều kiện; điều kiện do bản v2.19 thêm vào.
- Đề xuất: bỏ cụm "khi Mệnh sáng sủa tốt đẹp", chờ duyệt. Lưu ý app không tự kiểm "sáng sủa", chỉ ghi bằng chữ.
## Tồn đọng
Xương Khúc; S01-S16 chưa triển khai (S13 đã có câu, chờ sửa điều kiện); TV-QD-03 Tứ Hóa Tân.

---
# PROJECT_STATE v2.21.1, bổ sung kiểm kê giáp cung (31/12/2026)

## Đọc trước
- Chỉ kiểm kê. **Code không đổi.** HTML vẫn là `TuVi_v2_21.html`, SHA-256 `3c0b5fa12bd0d813ae4fd6831a809c17c26d6d7ed087815145e562919b8d5d4e` (vào = ra).
- Đã đọc lớp chữ và ảnh tr.92, 104, 232 (kèm lớp chữ tr.91, 103 làm ngữ cảnh). Mục này bổ sung cho bản kiểm kê bên dưới và được ưu tiên.

## Quyết định ChatGPT đã duyệt (ĐÃ GHI NHẬN, CHƯA TRIỂN KHAI trong HTML)
| Mã | Quyết định | Hiện trạng app | Chỗ cần sửa khi được giao |
|---|---|---|---|
|D1| Không mặc định giáp một phía | không đổi | - |
|D2| S06, S10 treo | chưa triển khai | - |
|D3| S02, S03, S05, S07 chờ xác minh | chưa triển khai riêng | - |
|D4| Phân biệt Lộc Tồn và Hóa Lộc | chưa có quy tắc giáp dùng Lộc | - |
|D5| Ẩn 6 câu giáp chung khỏi lời luận chính thức, giữ code | **vẫn đang hiển thị** | `luan12`: câu "Giáp cung: …" |
|D6| Tả Hữu giáp Mệnh ngừng tác động lời luận quan hệ và điểm quý nhân | **vẫn đang tác động** | `vietChuyenSau`: `taHuu` trong điểm quý nhân và `qnG` |
Cần làm rõ khi giao triển khai D6: câu "Tả Hữu giáp Mệnh: có người kèm hai bên" (mục cách cục) và mục "Theo sách" ở cung Mệnh có ẩn theo không.

## Nguyên văn và ngữ cảnh (cụm ngắn; mở đúng trang để đọc trọn)
| Mã | Trang | Cụm nguyên văn | Ngữ cảnh | Loại |
|---|---|---|---|---|
|S12|92| "Thiên Tướng, Liêm Trinh, Kình Dương giáp hình trượng nan đào" | Phú giải Thiên Tướng. Diễn giải: Mệnh tại Tý, Ngọ có Liêm, Tướng đồng cung, "lại giáp Kình"; khó tránh tù tội | cách cục riêng (Mệnh) |
|S13|104| "Xương, Khúc giáp Mệnh tối vi kỳ" | Phú về Xương, Khúc: rất thông minh, được kính trọng, quý mến. Không nêu điều kiện sáng sủa | quy tắc giáp Mệnh |
|S14|104| "Xương, Khúc giáp Mệnh, xuất ngoại đa cận quý nhân" | ra ngoài hay gần quý nhân | quy tắc giáp Mệnh, ý nghĩa khác S13 |
|S15|104| "Xương, Khúc giáp Trì, quý nhi thả hiền" | Mệnh có Nhật sáng tọa thủ, giáp Xương, giáp Khúc: quý hiển, giàu sang | cách cục riêng |
|S16|232| "Nhật, Nguyệt mờ ám xấu xa thủ Mệnh, chiếu Mệnh hay giáp Mệnh" | 19.3.4 Nhật Nguyệt Tàng Hung, bần tiện cục | cách cục riêng |
Không thấy đoạn nào ở ba trang là "chỉ mô tả vị trí". Chữ "Giáp" ở tr.103 là tuổi Giáp, không phải giáp cung.

## Đối chiếu với S01-S11
- Cả S12-S16 đều nói về Mệnh: **không trang nào bổ sung nguồn cho giáp cung ngoài Mệnh**, nên C01-C06 giữ nguyên trạng thái chưa rõ nguồn.
- Giáp một phía: S12 dùng "giáp Kình" với một sao, tức ở riêng cách này sách dùng "giáp" cho một bên (215 trong 1.295 lá Liêm, Tướng tại Tý/Ngọ có Kình kề bên). Đây là bằng chứng cho từng cách, không phải quy tắc chung; D1 giữ nguyên. S04 vẫn mở.
- S10: S12 cũng có Tướng, Liêm, Kình nhưng Liêm **đồng cung** với Tướng và chỉ Kình giáp. S10 ghi Kình và Liêm cùng giáp. Hai chỗ khác nhau; không sửa chữ S10, vẫn treo.
- Lộc: tr.232 (19.3.6) viết rõ "Lộc Tồn hay Hóa Lộc" nhưng không phải quy tắc giáp. Chữ "Lộc" trần ở S09, S11 vẫn chưa xác định.
- S02, S03, S05, S06, S07: ba trang không giải thích thêm.

## Bảng đối chiếu bổ sung (nối tiếp mục C)
| Mã | Trang | Diễn giải | Cung | Cặp cung | Sao | Điều kiện kích hoạt trong code | Câu trong code | Hàm | Trạng thái | Đề xuất | Chắc chắn |
|---|---|---|---|---|---|---|---|---|---|---|---|
|S12|92| tù tội | Mệnh Tý/Ngọ | một sao, một bên | Kình (Mệnh có Liêm, Tướng) | không có (cặp Kình Đà đòi đủ hai sao) | không | không | thiếu | chờ duyệt, lưu ý câu nặng về tù tội | Cao |
|S13|104| thông minh, được quý mến | Mệnh | hai bên | Xương, Khúc | đủ cặp; câu ghi thêm "khi Mệnh sáng sủa tốt đẹp" | "Giáp Mệnh theo Tân Biên: … (tr.104 …)" | luan12 | khác điều kiện | đối chiếu nguồn của điều kiện thêm | Vừa |
|S14|104| ra ngoài gần quý nhân | Mệnh | hai bên | Xương, Khúc | không có | không | không | thiếu | chờ duyệt | Cao |
|S15|104| quý hiển | Mệnh có Nhật sáng | hai bên | Xương, Khúc | không kiểm Nhật | chỉ câu S13 | luan12 | thiếu | chờ duyệt | Cao |
|S16|232| bần tiện khi Nhật, Nguyệt mờ ám | Mệnh | hai bên (cùng thủ, chiếu) | Nhật, Nguyệt | không xét độ sáng | "Thái Dương và Thái Âm (tr.72: không quyền cũng giàu)" | luan12 | khác điều kiện; có thể trái nghĩa | ưu tiên: xét ẩn hoặc thêm điều kiện độ sáng | Vừa |

### Đo trên 86.400 lá (1968-2027)
- Nhật Nguyệt giáp Mệnh: 2.401 lá, trong đó 1.196 lá cả hai sao hãm (coi "mờ ám" = hãm là giả định), 1.205 lá không sao nào hãm. App hiện nói "cũng giàu" cho cả hai nhóm. Lỗi này phát sinh từ phần thêm ở v2.19.
- Xương Khúc giáp Mệnh: 2.402 lá (Mệnh tại Sửu, Mùi); S15: 196 lá.

## Tồn đọng
1. Triển khai D5, D6 (cần MASTER TASK cho sửa code).
2. S16 đối với câu Nhật Nguyệt giáp Mệnh đang hiển thị.
3. S13 điều kiện thêm; S12, S14, S15 chưa có.
4. S02-S07, S09-S11 còn mở; TV-QD-03 (Tứ Hóa Tân) chờ xác nhận.
5. Kiểm thử phần mềm: CHƯA CHẠY lại (code không đổi).

---
# PROJECT_STATE v2.21, bản kiểm kê Giáp cung ngoài Mệnh (31/12/2026)

## Đọc trước
- Nhiệm vụ 2 (kiểm kê): đã xong phần được giao. **Không sửa code.** Chờ ChatGPT duyệt, chưa triển khai.
- HTML vào = ra: `TuVi_v2_21.html`, SHA-256 `3c0b5fa12bd0d813ae4fd6831a809c17c26d6d7ed087815145e562919b8d5d4e`.
- PDF dùng: bản tải lên, 277 trang, SHA-256 `941b104504dd552fe967354759da1683dda30a529aa59a8e570b05727f5b4458`. Đọc lớp chữ và xem ảnh tr.156, 196, 223, 229, 230, 231: khớp nhau.
- Cột diễn giải là diễn giải sát nghĩa kèm tên mục, không chép nguyên văn đoạn dài; mở đúng trang để đọc nguyên văn.

## A. Quy tắc trong sách (6 trang được giao)
"Hai phía" = hai cung liền trước và sau. Sách không nói rõ sao nào phải ở phía nào.
| Mã | Trang, mục | Diễn giải sát nghĩa | Cung | Giáp bởi | Điều kiện | Ý nghĩa; ngoại lệ |
|---|---|---|---|---|---|---|
|S01| 156, 7.53 | Không, Kiếp giáp cung Điền Trạch | Điền | Địa Không, Địa Kiếp | không nêu thêm | gian phi rình gần nhà, trộm cướp ở hàng xóm; không nêu ngoại lệ |
|S02| 196, 12.36 | Tên mục gộp "Không, Kiếp giáp cung Tài Bạch" và "Không, Kiếp, Phục" | Tài | Địa Không, Địa Kiếp (hoặc bộ có Phục Binh) | tên mục không rõ là một hay hai điều kiện | kẻ trộm rình gần nhà |
|S03| 223, 15.2.37 | Nhật, Nguyệt, Thai đồng cung; hoặc "Tử Tức" có Thai tọa và Nhật Nguyệt giáp | Mục thuộc chương 15 HUYNH ĐỆ nhưng chữ ghi Tử Tức | Thái Dương, Thái Âm | Thai tọa thủ | anh chị em sinh đôi |
|S04| 229, 19.1.1 Tài Ấm Giáp Ấn | Tướng sáng tọa thủ, có Lương giáp | Mệnh, Điền, Tài | Thiên Lương | Tướng sáng sủa | phú cục |
|S05| 229, 19.1.4 Nhật Nguyệt Giáp Tài | Sửu có Tham, Vũ; hoặc Mùi có Phủ, có Nhật Nguyệt giáp | Mệnh, Điền, Tài | Thái Dương, Thái Âm | đúng cung Sửu/Mùi; câu chữ không rõ "giáp" có áp cho trường hợp Sửu | phú cục |
|S06| 229, 19.1.6 Tài Lộc Giáp Mã | Thân bài: Vũ tọa thủ, có Vũ, Lộc giáp | Mệnh, Điền, Tài | ghi "Vũ, Lộc" | Vũ tọa | phú cục. Nghi lỗi in (tên mục nói Mã) |
|S07| 229, 19.2.1 Kim Dư Phù Giá | Tử sáng tọa thủ, có Tả, Hữu, Thiếu Dương, Thiếu Âm giáp | Mệnh, Quan | 4 sao | Tử sáng; không rõ cần đủ cả bốn hay một cặp | quý cục |
|S08| 230, 19.2.16 Nhật Nguyệt Giáp Mệnh | Xem 19.1.4, nghĩa là quý | Mệnh (dẫn chiếu) | Thái Dương, Thái Âm | theo 19.1.4 | có danh chức. Liên quan Mệnh, không làm lại |
|S09| 230, 19.2.17 Lộc Mã Bội Ấn | Tướng sáng tọa thủ, có Lộc, Mã giáp | Mệnh, Quan | Lộc, Thiên Mã | Tướng sáng; "Lộc" không rõ Lộc Tồn hay Hóa Lộc | quý cục |
|S10| 230-231, 19.2.18 Hình Tù Giáp Ấn | Ấn (Tướng) tọa thủ, có Hình, Liêm giáp; sách chú Hình là Kình Dương | Mệnh, Quan | Kình Dương, Liêm Trinh | Tướng tọa | xếp trong quý cục |
|S11| 231, 19.2.27 Tài Ấn Giáp Lộc | Lộc tọa thủ, có Vũ, Tướng giáp | Mệnh, Quan | Vũ Khúc, Thiên Tướng | Lộc tọa | quý cục |

### Kiểm tra khả năng xảy ra (86.400 lá, 1968-2027, chỉ xét vị trí, bỏ điều kiện "sáng sủa")
| Mã | Số lá-trường hợp | Nhận xét |
|---|---|---|
|S01 / S02| 2.438 / 2.428 | xảy ra được |
|S03| chưa đo | Thai thuộc vòng Tràng Sinh, không nằm trong danh sách phụ tinh |
|S04| Tướng tọa 21.653; Lương một phía 21.653; hai phía 0 | Lương luôn kề một phía: "giáp" ở đây không thể là hai phía |
|S05| Mùi 1.484/1.484; Sửu 2.212/2.212 | cứ đúng chủ tinh tại cung là Nhật Nguyệt kẹp hai bên |
|S06| "Vũ, Lộc": 0; nếu đọc "Mã, Lộc": 677 | như in thì không thể xảy ra |
|S07| Tả/Hữu 402; Thiếu Dương/Âm 1.190 | xảy ra được |
|S09| 369 | Lộc = Lộc Tồn hoặc Hóa Lộc (giả định) |
|S10| 0 | Kình và Liêm không bao giờ cùng kẹp Tướng; cách đọc khác chưa đo |
|S11| 1.440 | Lộc giả định như S09 |

## B. Vị trí giáp cung trong code v2.21
| Nơi | Cặp, thứ tự, hướng | Hiển thị thực tế (6.336 lá mẫu) |
|---|---|---|
|`quanHe(c).giap`| c-1, c+1 | dữ liệu |
|`GIAP_CUNG`, `giapCua`| Tả Hữu(+), Khôi Việt(+), Xương Khúc(+), Nhật Nguyệt(+), Không Kiếp(-), Kình Đà(-) | bảng |
|`luan12`| 6 cặp đúng thứ tự trên; mỗi phía một sao; +"(kèm đỡ)", -"(ép hai bên)"; cả 12 cung | có: luận trọn đời và bấm cung (15.708 câu mỗi đường) |
|`luan12`, mục Theo sách| 9 cách giáp Mệnh (v2.19) | chỉ Mệnh; ngoài phạm vi |
|`luan12` ghi căn cứ| mã `L12.GIAP` cho 6 cặp | không hiển thị |
|`phanTichCung`| 5: Tả Hữu, Xương Khúc, Khôi Việt, Không Kiếp, Kình Đà; không hướng | không (chỉ đi tới `vietCung`, `taoNguoiViet.cung`, không chạy trên đường hiển thị) |
|`vietBanMenh`| Tả Hữu, Mệnh: "quanh mình có người đỡ…" | không (chỉ trích ba đoạn khác) |
|`vietChuyenSau` `taHuu`| Tả Hữu, Mệnh | có: câu cách cục; cộng 2 vào yếu tố quý nhân; thêm "Tả Phụ, Hữu Bật (giáp Mệnh)" ở mục Gia đình và quan hệ |
|`vietChuyenSau` `can(r)`| liệt kê sao hai cung kề (chính tinh và 10 phụ tinh) cho Mệnh, Quan, Tài, Điền, Phối, Tật | có: dòng "Căn cứ … Giáp:"; không phải quy tắc |
|`duLieuCung`, `gocNhin`| hai chi giáp | dữ liệu |
|`luanNam`| không có giáp | 0 |

Phân loại:
- Giáp thật (có kiểm hai phía): `luan12`, `phanTichCung`, `vietBanMenh`, `taHuu`.
- Bộ đôi trong tam phương, không phải giáp: `BO` (gồm cả Lộc Tồn + Thiên Mã "Lộc Mã"), các phép `cap()` "hội Mệnh", `quy` (tọa quý hướng quý).
- Câu nhắc giáp mà không có điều kiện: không thấy (chỉ có dòng liệt kê `can(r)`).

## C. Đối chiếu (1 quy tắc 1 dòng)
| Mã | Trang | Diễn giải | Cung | Cặp cung | Sao | Điều kiện kích hoạt trong code | Câu trong code | Hàm | Trạng thái | Đề xuất | Chắc chắn |
|---|---|---|---|---|---|---|---|---|---|---|---|
|S01|156| trộm cướp gần nhà | Điền | hai cung kề | Không, Kiếp | có, chung mọi cung | "Địa Không, Địa Kiếp (ép hai bên)" | luan12 | khác nội dung | xét thêm câu đúng tr.156 cho Điền | Cao |
|S02|196| trộm rình gần nhà | Tài | kề | Không, Kiếp | như trên | như trên | luan12 | khác nội dung (và tên mục gộp) | chờ chốt cách đọc tên mục | Vừa |
|S03|223| sinh đôi | Huynh/Tử Tức | kề | Nhật, Nguyệt + Thai | không kiểm Thai | "Thái Dương, Thái Âm (kèm đỡ)" | luan12 | thiếu (câu code khác hẳn) | chốt cung trước | Thấp |
|S04|229| phú cục | Mệnh, Điền, Tài | một phía | Lương | không có | không | không | thiếu | chốt nghĩa "giáp" một phía | Vừa |
|S05|229| phú cục | Mệnh, Điền, Tài | kề | Nhật, Nguyệt | chỉ kiểm cặp, không kiểm chủ tinh và cung | câu chung | luan12 | khác điều kiện | chốt trường hợp Sửu | Vừa |
|S06|229| phú cục | Mệnh, Điền, Tài | kề | Vũ/Mã, Lộc | không có | không | không | thiếu; chưa rõ (nghi lỗi in) | cần bản in khác | Thấp |
|S07|229| quý cục | Mệnh, Quan | kề | Tả, Hữu; Thiếu Dương, Âm | chỉ Tả Hữu, không kiểm Tử; không có Thiếu Dương, Âm | câu chung Tả Hữu | luan12 | khác điều kiện | chốt cần đủ mấy sao | Vừa |
|S08|230| quý | Mệnh | kề | Nhật, Nguyệt | v2.19 kiểm cặp ở Mệnh, dẫn tr.72 | "không quyền cũng giàu" | luan12 | khác điều kiện (ghi nhận, ngoài phạm vi) | không làm lại nếu không được giao | Vừa |
|S09|230| quý cục | Mệnh, Quan | kề | Lộc, Mã | không có (`BO` là tam phương, không phải giáp) | không | không | thiếu | chốt "Lộc" | Vừa |
|S10|231| quý cục | Mệnh, Quan | kề | Kình, Liêm | không có | không | không | thiếu; chưa rõ (không xảy ra) | không triển khai khi chưa rõ | Vừa |
|S11|231| quý cục | Mệnh, Quan | kề | Vũ, Tướng | không có | không | không | thiếu | chốt "Lộc" | Vừa |
|C01|-| Tả Hữu giáp | 11 cung ngoài Mệnh | kề | Tả, Hữu | mỗi phía một sao | "(kèm đỡ)" | luan12 | thừa/chưa rõ nguồn trong 6 trang (tr.229 chỉ cho cung có Tử) | chờ duyệt: giữ, gắn nhãn, hoặc ẩn | Vừa |
|C02|-| Khôi Việt giáp | như trên | kề | Khôi, Việt | như trên | "(kèm đỡ)" | luan12 | chưa rõ nguồn | như trên | Vừa |
|C03|-| Xương Khúc giáp | như trên | kề | Xương, Khúc | như trên | "(kèm đỡ)" | luan12 | chưa rõ nguồn | như trên | Vừa |
|C04|-| Nhật Nguyệt giáp | như trên | kề | Nhật, Nguyệt | như trên | "(kèm đỡ)" | luan12 | chưa rõ nguồn (trừ S03, S05) | như trên | Vừa |
|C05|-| Không Kiếp giáp | ngoài Mệnh, Điền, Tài | kề | Không, Kiếp | như trên | "(ép hai bên)" | luan12 | chưa rõ nguồn | như trên | Vừa |
|C06|-| Kình Đà giáp | như trên | kề | Kình, Đà | như trên | "(ép hai bên)" | luan12 | chưa rõ nguồn | như trên | Vừa |
|C07|-| 5 cặp | 12 cung | kề | xem B | như trên | tên cặp | phanTichCung | chưa rõ nguồn; không hiển thị | để nguyên | Cao |
|C08|-| Tả Hữu giáp Mệnh ảnh hưởng mục quan hệ | dùng ngoài cung Mệnh | kề Mệnh | Tả, Hữu | mỗi phía một sao | xem B | vietChuyenSau | chưa rõ nguồn cho phần cộng 2 và mục quan hệ | chờ duyệt | Cao |

## D. Giới hạn và việc chờ quyết
- "Thiếu / chưa rõ nguồn" chỉ xét trong 6 trang được giao. Tìm theo mẫu còn thấy chữ giáp ở tr.92 (Liêm, Tướng giáp Kình), tr.104 (Xương, Khúc giáp "Trì"), tr.232 (bần tiện cục có giáp Mệnh): chưa đọc, chưa đối chiếu. Có thể còn cách diễn đạt khác chưa tìm ra.
- Chờ quyết: (1) "giáp" có được hiểu là một phía (S04); (2) cách đọc S02, S03, S05, S06, S07, S10; (3) "Lộc" trong S09, S11; (4) số phận các câu chung C01-C06; (5) có giao đọc thêm tr.92, 104, 232 không.
- Vẫn chờ: TV-QD-03 (Tứ Hóa Tân).
- Kiểm thử phần mềm: CHƯA CHẠY lại (code không đổi; kết quả v2.21 bên dưới còn hiệu lực).

---
# PROJECT_STATE v2.21 (31/12/2026)
## Đọc trước
- Đầu vào `TuVi_v2_20.html`: `030634cc9db759303280622e7cc20c3037bd3659aef8bdd5bed6d46be688579e`
- Đầu ra `TuVi_v2_21.html`: `3c0b5fa12bd0d813ae4fd6831a809c17c26d6d7ed087815145e562919b8d5d4e`
## Quyết định
| Mã | Nội dung | Trạng thái |
|---|---|---|
| TV-QD-01 | Tam Không hội hợp: ít nhất 3/4 Tuần, Triệt, Thiên Không, Địa Không ở tam phương tứ chính (gồm cung đang xét), mỗi yếu tố đếm một lần. Quy ước đề xuất của dự án, không phải định nghĩa của sách. Chỉ áp cho câu Phúc Đức vcd (tr.142), khi không có Tuần, Triệt án ngữ. tr.119 chưa áp dụng | ĐẠT |
| TV-QD-02 | Câu giảm thọ, chết non tr.53-54 (Mệnh vcd): `khong_hien_thi`. App không lưu nguyên văn, chỉ ghi mục trạng thái; không có câu thay thế | ĐẠT |
| TV-QD-03 | Tân: Hóa Quyền = Thiên Lương (tr.14): `cho_xac_nhan`. Cần đối chiếu toàn bộ bảng 10 can (đã khớp 10/10 với lớp chữ PDF ở v2.19; chưa có bản in/nguồn thứ hai) | CHƯA XÁC MINH |
## Hàm thay đổi
- Mới: `tamKhongHoiHop(L,c)`; hằng `YEU_TO_TAM_KHONG`, `TRANG_THAI_QD`.
- Sửa: `luan12` (một câu Phúc Đức). Số phiên bản.
## Kiểm thử
- 384 phép (12 cung × 16 tổ hợp 0-4 yếu tố, thêm lượt lặp trùng; yếu tố ngoài tam phương luôn có mặt và không được tính): ĐẠT.
- Bảng HOA v2.20 = v2.21: ĐẠT.
- 6.336 lá (1968-2011), sao không đổi. So luận trọn đời, luận năm, 12 cung trên mọi lá Mệnh vcd (1.006) và lá giờ 0, 8, 16: ngoài câu tr.142 và số phiên bản không khác: ĐẠT.
- Lá Mệnh vcd: không đường nào ở trên có "giảm thọ", "chết non", "yểu": ĐẠT.
- test_ui.js nguyên bản: 17/17. test_tuvi.js bản sao (đích v2.20/v2.21): 5 ĐẠT; 2 TRƯỢT như v2.20 (hồi quy so bản cũ; Hóa đại vận đòi bản cũ có lỗi).
## Còn chờ
- TV-QD-03. Nhiệm vụ 2 (Giáp cung ngoài Mệnh) chưa bắt đầu.

---
# PROJECT_STATE v2.20 (31/12/2026)
## Đọc trước
- Mới nhất: `TuVi_v2_20.html`, SHA-256 `030634cc9db759303280622e7cc20c3037bd3659aef8bdd5bed6d46be688579e`. Nền v2.19 `25d9083e…0100`.
- ĐÃ DỪNG ở Nhiệm vụ 1, chờ quyết định. Chưa bắt đầu Giáp cung ngoài Mệnh.
## Phạm vi mới
- Chỉ hỗ trợ sinh từ 01/01/1968 (dương lịch), UTC+7. Sinh trước 1968: cảnh báo, vẫn lập lá số; không kiểm thử. Việc đối chiếu lịch trước 1968: KHÔNG THUỘC PHẠM VI. Lịch 1968 trở đi: CHƯA XÁC MINH bằng nguồn độc lập.
- Luận vận 01–80 tuổi âm: Mục IV bỏ đại vận bắt đầu trên 80, cắt mốc cuối ở 80; bài cung bỏ câu tuổi ngoài phạm vi. Quy ước tuổi, an sao không đổi.
## Nhiệm vụ 1: đã làm (`luan12`)
- tr.71 Mệnh vcd, Nhật Nguyệt sáng hợp chiếu; tr.143 Phúc; tr.157 Điền; tr.166-167 Quan Lộc (Tuần, Triệt).
- tr.142 Phúc: chỉ kết luận "kém phúc" khi không có Tuần, Triệt án ngữ và không có Tuần/Triệt/Thiên Không/Địa Không hội chiếu; trường hợp còn lại ghi chưa xác định.
- Quy tắc mượn chính tinh xung chiếu (tr.131,147,171,180,207,224) đã có từ trước. Tr.267 (cung hạn vcd) chưa áp dụng.
- Trạng thái: CHƯA XÁC MINH đủ (Tam Không, Mệnh tr.53-54).
## Chờ ChatGPT quyết
1. Định nghĩa "Tam Không hội hợp". Bằng chứng: tr.119 diễn giải "Tuần, Triệt án ngữ và Thiên, Địa Không hội hợp"; tr.142 tách "Tuần, Triệt án ngữ" và "Tam Không hội hợp"; chưa thấy định nghĩa liệt kê. Đề xuất: ít nhất 3 trong 4 sao Tuần, Triệt, Thiên Không, Địa Không ở tam phương tứ chính (quy ước, chưa có trang sách).
2. tr.53-54 Mệnh vcd có câu về giảm thọ, chết non. Đề xuất: không hiển thị.
3. Tứ Hóa Tân (Quyền: Thiên Lương theo tr.14) vẫn chờ xác nhận.
## Kiểm thử (sinh 1968-2011, lá mẫu)
- Sao không đổi so v2.19; bài cung không có khoảng tuổi vượt 80; không undefined/NaN: ĐẠT.
- test_ui.js nguyên bản: 17/17 ĐẠT.
- test_tuvi.js bản sao (đích v2.19/v2.20): 5 ĐẠT, 2 TRƯỢT (chữ luận đổi có chủ ý/quy tắc cũ; Hóa đại vận đòi bản cũ có lỗi). Bộ này còn lấy mẫu từ 1960.
- Chưa kiểm riêng từng câu mới theo từng nhánh.
## Tiếp theo
Sau quyết định: hoàn tất NV1, rồi Giáp cung ngoài Mệnh (tr.156, 196, 223, 229-231; rà câu giáp cũ).

---
# PROJECT_STATE v2.19 (31/12/2026)
## Đọc trước
- Mới nhất: `TuVi_v2_19.html`, SHA-256 `25d9083e0193e54c45bc91439a565f89de55702716297c09428456e75dfe0100`. Nền v2.18 `3b8879df…2d21`.
- Giai đoạn 1 chưa hoàn thành. Mục này ưu tiên hơn lịch sử bên dưới.
## Thay đổi
- Tên nạp âm theo tr.241: Lò Trung Hỏa, Kim Bạc Kim, Đại Dịch Thổ. Giữ "Bình Địa Mộc" (sách in "Binh", lỗi chính tả).
- Tứ Hóa Tân: Quyền đổi Thái Dương → Thiên Lương theo bảng mục 8.23. KHÁC bảng phổ biến; chưa có bản in thứ hai xác nhận. Đảo lại: HOA[7].
- Vô chính diệu: thêm câu riêng cho Tài (tr.197), Phúc (tr.142), Điền (tr.157). Không chép sao đối cung.
- Giáp Mệnh (tr.59,72,104,106,110,112,114,116,120): 9 cách, thêm mục "Theo sách" ở cung Mệnh, ghi điều kiện bằng chữ (app không tự phán "sáng sủa"). Câu giáp chung cũ ở 12 cung giữ nguyên.
## Trạng thái
| Mục | Trạng thái |
|---|---|
|A Ngũ hành, Nạp âm| ĐẠT |
|B Giáp cung| CHƯA XÁC MINH đủ: xong giáp Mệnh; chưa làm giáp cung khác (tr.156, 196, 223, cục tr.229-231), chưa rà câu giáp cũ |
|C Vô chính diệu| CHƯA XÁC MINH đủ: xong Tài, Phúc, Điền; Phụ Mẫu (tr.131) dùng quy tắc mượn sẵn có; Mệnh tr.31-32, tr.180, 207 và Tam Không chưa xử lý |
|D Tứ Hóa| ĐẠT theo sách (10/10 can khớp bảng); Tân chờ người dùng xác nhận |
|E Lịch| CHƯA XÁC MINH: chạy mã với +8 thay +7 thì 927/24836 ngày (1900-1967) khác ngày/tháng âm. Chưa đối chiếu lịch độc lập; không sửa |
|F Kim tứ cục| CHƯA XÁC MINH, giữ mã |
|G Độ sáng| CHƯA CHẠY |
|H Tràng Sinh| ĐẠT: 7488/7488 lá đủ 12 sao, đúng khởi (tr.10) và chiều |
## Kiểm thử
- test_ui.js nguyên bản: 17/17 ĐẠT.
- test_tuvi.js bản sao (đích v2.18/v2.19, [HMM,Dan]): 5 ĐẠT; 2 TRƯỢT: hồi quy (khác do Hỏa Tinh/Tứ Hóa), Hóa đại vận (đòi bản cũ có lỗi).
- Bổ sung: lá không phải can Tân, dữ liệu sao không đổi so v2.18; không undefined/NaN. Chưa kiểm riêng nội dung từng câu mới.
## Không cần làm lại
Hỏa Tinh, nhị hợp 12 cung, nạp âm, Tứ Hóa (trừ xác nhận Tân), Tràng Sinh.
## Tiếp theo
1. Xác nhận Tân. 2. Quy tắc Tam Không, vcd các cung còn lại. 3. Giáp cung ngoài Mệnh. 4. Lịch: chọn nguồn đối chiếu trước 1968, lưu ý miền Bắc/Nam. 5. Độ sáng. 6. Kim tứ cục.

---
# PROJECT_STATE v2.18 (31/12/2026)
## Đọc trước
- Mới nhất: `TuVi_v2_18.html`, SHA-256 `3b8879dfd2f6a05445a5c3a59b4665986308441a213572d4bc3316440fc62d21`. Nền v2.17 `ac8c2de1…d34a9` (MASTER TASK ghi `ac8cde1b…`, chỉ 63 ký tự, coi là lỗi chép; hash thật khớp lệnh bàn giao và state cũ).
- Giai đoạn 1 CHƯA hoàn thành. Phần dưới dòng kẻ là lịch sử; mục này được ưu tiên.
## Đã sửa
- Hỏa Tinh Hợi Mão Mùi khởi Dần (tr.11); chiều an và Linh Tinh giữ nguyên.
- Nhị hợp vào `luan12` đủ 12 cung (tr.20), câu riêng, không tính điểm; lưu căn cứ `L12.NH`. Chưa đưa vào Mục I, III, IV.
## Trạng thái nhiệm vụ
| # | Việc | Trạng thái |
|---|---|---|
|1| Hỏa Tinh | ĐẠT |
|2| Nhị hợp (12 cung) | ĐẠT |
|3A| Ngũ hành 60 hoa giáp tr.5-6 so hành của NAP | ĐẠT, 60/60 |
|3B| Nguyên thể 30 cặp tr.241-242 | KHÔNG ĐẠT: lệch tên, chưa sửa: sách/mã Lò/Lư Trung Hỏa; Binh/Bình Địa Mộc (sách lỗi in); Kim Bạc/Kim Bạch Kim; Đại Dịch/Đại Trạch Thổ. 26 cặp khớp |
|4| Giáp cung | CHƯA CHẠY |
|5| Vô chính diệu (tr.131,142,157,180,197,207) | CHƯA CHẠY đối chiếu từng cung |
|6| Tứ Hóa 10 can, bảng tr.14 | KHÔNG ĐẠT: 9 can khớp (gồm Canh, Mậu). Tân: sách Quyền = Thiên Lương, mã = Thái Dương. Chưa sửa, chờ duyệt (có thể sách lỗi in, cần bản in khác) |
|7| Lịch âm, múi giờ lịch sử | CHƯA CHẠY (mã: Hồ Ngọc Đức, cố định +7) |
|8| Kim tứ cục | CHƯA XÁC MINH; giữ mã |
|9| Tràng Sinh | CHƯA CHẠY lại (kết quả cũ: v2.12) |
|10| Độ sáng | CHƯA XÁC MINH (14 vị trí tự kiểm lấy từ tuvi.vn) |
## Kiểm thử
- test_ui.js NGUYÊN BẢN (puppeteer-core + @sparticuz/chromium), v2.18: 17/17 ĐẠT; 390px trang 390px.
- test_tuvi.js nguyên bản: CHƯA CHẠY (cần v2_8, v2_9). Bản sao đổi tên đích (v2.8→v2.17, v2.9→v2.18): 4 ĐẠT (tự kiểm 9/9, golden, lớp dữ liệu, dữ liệu hỏng); 3 TRƯỢT: hồi quy (khác do Hỏa Tinh), công thức an sao (test còn Hỏa Tinh khởi Dậu), Hóa đại vận (đòi bản cũ có lỗi, v2.17 đã hết lỗi).
- Bản sao thứ hai thêm [HMM,Dan]: công thức an sao ĐẠT 1440 lá.
- Golden 1994 (tuổi Tuất) không bị ảnh hưởng; chỉ có 1 lá, nguồn gốc độc lập chưa xác minh.
- Test bổ sung: 7488 lá; ngoài Hỏa Tinh không sao nào đổi; 1879 lá Hợi Mão Mùi dời đúng; 5609 lá còn lại giữ; bài cung (giờ 8) chỉ thêm câu nhị hợp; nhị hợp 2 chiều đúng.
- Offline/điện thoại thật: chưa thử trên máy thật.
## Tiếp theo
Chờ duyệt Tứ Hóa Tân và tên nạp âm; rồi nhiệm vụ 4, 5, 7, 9, 10. Cần v2_8 và v2_9 nếu muốn chạy test_tuvi.js nguyên bản.

---
# PROJECT_STATE v2.17 (31/12/2026)

## 0. Đọc trước
- Mới nhất: `TuVi_v2_17.html`, SHA-256 `ac8c2de1b6428293bff9f32928f958a5c5c8be40d51fb724cec5b2e69f3d34a9`. Nền v2.16.
- Định hướng hiện hành (Master Task Tân Biên): chuẩn là **Tử Vi Đẩu Số Tân Biên, Vân Đằng Thái Thứ Lang, Sài Gòn 1956** (`Tu-vi-dau-so.pdf`, 277 trang, có lớp chữ; số trang in = số trang PDF). Ba đợt tuần tự; chưa nghiệm thu đợt trước thì không sang đợt sau.
- Mỗi lần cập nhật bàn giao đúng 2 file: HTML và PROJECT_STATE.
- Không triển khai Phi Hóa/tự Hóa Bắc phái trong đợt này (mã Phi Hóa đã có từ trước vẫn còn, chờ quyết định). Lỗi code cũ để xử lý sau Giai đoạn 1.
- Đã đọc: tr.1-2, mục lục tr.3, tr.5-11, tr.17-20, tr.277, đoạn trích tr.31. **Chưa đọc phần còn lại** (gồm tr.12-16).

## 1. Đợt 1: danh mục quy tắc và đối chiếu
| Quy tắc | Sách ghi / cách tính | Mục, trang | Ngoại lệ, ghi chú | Đối chiếu với mã | Đã áp dụng |
|---|---|---|---|---|---|
| 12 cung địa chi | Tý đến Hợi, vị trí cố định | 1, tr.5 | | khớp (đọc) | có |
| Bản Mệnh (nạp âm) | bảng 60 hoa giáp | 2, tr.5-6 | | chưa đối chiếu | có |
| Âm dương | theo can hoặc chi | 3, tr.6 | | khớp chiều an sao | có |
| Giờ | Tý 23-1, mỗi chi 2 giờ | 4, tr.6 | sách không nói đổi ngày lúc 23h | khớp công thức | có |
| An Mệnh | Dần là tháng 1, thuận đến tháng, nghịch đến giờ | 5, tr.6 | | 8.760 lá mẫu, 0 lệch | có |
| 12 cung chức | theo chiều thuận | 5, tr.6 | tr.6 in thiếu Phụ Mẫu; tr.20 có | mã đủ 12 | có |
| An Thân | thuận tháng rồi thuận giờ | 6, tr.7 | Thân chỉ ở Mệnh, Phúc, Quan, Di, Tài, Phối | 0 lệch | có |
| Cục | bảng can năm và cung Mệnh | 7, tr.7 | | 60/60 khớp | có |
| Tử Vi | bảng cục và ngày âm | 8.1, tr.7-8 | lỗi in ở Kim tứ cục (mục 3) | 148/150 tổ hợp khớp | có |
| Vòng Tử Vi | Liêm +4, Đồng +7, Vũ +8, Nhật +9, Cơ +11 | 8.1, tr.7 | | 0 lệch | có |
| Thiên Phủ | đối xứng với Tử Vi qua trục Dần-Thân | 8.2, tr.9 (hình) | | 0 lệch | có |
| Vòng Phủ | Âm +1, Tham +2, Cự +3, Tướng +4, Lương +5, Sát +6, Phá +10 | 8.2, tr.9 | | 0 lệch | có |
| Tam hợp | Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi | 9.1, tr.18-19 | | khớp `quanHe` | có |
| Xung chiếu | cung đối | 9.2, tr.19 | | khớp | có |
| Nhị hợp | 6 cặp | 9.3, tr.20 | hình in "Thân" ở chỗ Dần | **mới thêm `quanHe.nhiHop`** | dữ liệu có, lời luận chưa |
| Cách xem | tam hợp, xung chiếu, nhị hợp | 9.4, tr.20 | thí dụ cung Sửu in sai cung xung (ghi Tý) | lời luận chưa xét nhị hợp | một phần |
| Giáp cung | chưa thấy trong tr.5-20 đã đọc | | | chưa xác minh | có (từ trước) |
| Vô chính diệu | gọi tên tại tr.31; chưa thấy quy tắc mượn sao | 1.6, tr.31 | cần đọc thêm | chưa xác minh | có (mượn chính tinh đối cung) |
| Đổi dương-âm lịch, tháng nhuận | Phần 1 đã đọc không có thuật toán | | "nhuận" xuất hiện tr.76, 94, 115, chưa đọc | cần tài liệu lịch độc lập | có |

Trạng thái xác minh: "0 lệch" là so mã với công thức lấy từ sách trên 8.760 lá (1924-2043); "khớp (đọc)" là so bằng mắt.

## 2. Vị trí nội dung Đợt 2 và 3 (chưa triển khai)
| Nội dung | Trang |
|---|---|
| Thái Tuế (8.3), Lộc Tồn (8.4) | 9-10; vòng Lộc Tồn trong sách không liệt kê Bác Sỹ |
| Tràng Sinh (8.5) | 10 |
| Kình Đà, Không Kiếp, Hỏa Linh | 10-11 |
| Tả Hữu, Xương Khúc, Long Phượng, Khôi Việt, Khốc Hư | 11-12 |
| Phụ tinh còn lại, Tứ Hóa (nhắc tr.13) | 12-16 (chưa đọc) |
| Tuần, Triệt | 16-17 |
| Khởi hạn (đại hạn, tiểu hạn, lưu niên) | 20-24 |
| Đặc tính sao, miếu hãm | 33-51 (chưa đọc, vị trí bảng chưa xác định) |
| Luận 12 cung | 52-224 |
| Luận vận hạn | 248-271 |

## 3. Dị bản và chỗ sách không rõ (chờ quyết định)
1. **Hỏa Tinh tuổi Hợi Mão Mùi (tr.11):** sách ghi khởi **Dần**; mã khởi **Dậu**. Phương án: (a) theo sách; (b) giữ Dậu, ghi là dị bản nếu có bản in khác xác nhận. Không đổi khi chưa duyệt. Đề xuất: đối chiếu một bản in khác trước; nếu không có thì theo sách vì sách là chuẩn đã chọn. Ảnh hưởng: một phần tư số lá.
2. **Tử Vi, Kim tứ cục (tr.8):** số 21 in hai lần, thiếu 24. Mã đặt ngày 24 ở Mùi, ngày 21 ở Thìn, đúng với quy luật bảng. Đề xuất giữ mã.
3. **Tràng Sinh (tr.10):** danh sách in thiếu "Suy" (chỉ có 10 tên sau Tràng Sinh, cần 11). Mã có Suy giữa Đế Vượng và Bệnh. Đề xuất giữ.
4. **Nhị hợp:** đã có nguồn; có đưa vào lời luận không (đổi nội dung).

## 4. Kiểm thử v2.17
Golden, tự kiểm tra 9/9, an sao 1.440 lá, hồi quy 2.496 lá (luận và 12 cung không đổi so v2.8), lớp dữ liệu: ĐẠT. `test_ui.js` bản chuyển Playwright: ĐẠT. Ca jsdom: KHÔNG ĐẠT (thiếu thư viện). `test_ui.js` gốc, điện thoại thật: CHƯA CHẠY. Golden lập theo cách an cũ; nếu duyệt đổi Hỏa Tinh thì lá mẫu 1994 (tuổi Tuất) không bị ảnh hưởng.

## 5. Tiêu chí nghiệm thu Đợt 1 và việc tiếp theo
Còn lại: quyết định mục 3; đối chiếu nạp âm (tr.5-6); tìm quy tắc giáp cung và vô chính diệu trong sách; chốt tài liệu lịch pháp. Sau đó nghiệm thu rồi sang Đợt 2 (đọc tr.12-17 trước).

---
# Lịch sử đến v2.16 (giữ nguyên; định hướng ở trên được ưu tiên)

# PROJECT_STATE: Tử Vi offline (cập nhật 30/12/2026, sau v2.16)

## 1. Phiên bản và trạng thái
- Mới nhất: `TuVi_v2_16.html` (nền v2.15, không ghi đè). SHA-256: `a12f4ab2dc212a24c113aa28e80509a85f0f9ee68224c83f67bb856a478df6a7`
- Nền v2.15: `aa3b8027551d722151d44f13f5dc00ec4c6c3e43834093cd55de5135f03b48b4`
- **Giai đoạn 1 CHƯA hoàn thành.** Đọc mục 18.

## 2. Quyết định đã chốt
- ChatGPT quản lý, duyệt thay đổi lớn.
- Nam phái Tam Hợp làm nền; Tứ Hóa/Phi Hóa là hệ quy tắc riêng; không trộn phái, không bịa quy tắc.
- Không chấm điểm cộng trừ cơ học; mọi nhận định truy được sao, cung, quan hệ, quy tắc.
- 7 lớp: dữ liệu, quan hệ, quy tắc chung, 12 bộ quy tắc cung, tổng hợp, sinh lời, giao diện.
- Tuần/Triệt phương án P2; Hóa Khoa can Mậu mặc định Hữu Bật; độ sáng theo Tân Biên.
- Không đổi thuật toán an sao; không xóa chức năng hay mã cũ chưa có phương án được duyệt.
- Thí điểm Mệnh, Quan Lộc, Phu Thê trước, rồi mới đủ 12 cung.
- Mỗi giai đoạn: HTML đầy đủ, số phiên bản mới, test, cập nhật file này.
- Luận tháng và nút 2027 đang ẩn (`HIEN_THANG`, `HIEN_NAM`).

## 3. v2.6 bước 1: gỡ cơ chế chấm điểm chết
Đã gỡ:
- `DIEM`, `nenCung`, `bacNen`, `CHU`, `KQ`.
- Trong `luan12`: biến `d`, `bac`, `muc2` (hàm cục bộ), các trọng số 0,6 / 0,2 / 0,4, giới hạn 0,9.
- Trong `vietLinhVuc`: `bac`, `bacTai`, `tai`. Trong `vietChuyenSau`: `nen`.
- `napMuc` và lượt chạy trước `luan12` 12 lần. `luanCung`, `luanDoi` không còn gọi nó.
- Sửa chú thích cũ "mức mạnh yếu lấy từ Mục II"; số phiên bản trên lá số đổi sang v2.6.

Chỉnh sửa cuối (theo kiểm tra trực tiếp của ChatGPT):
- `<title>` (đang ghi v1.5) và dòng tiêu đề đầu trang (đang ghi V2.5) đổi thành v2.6. Lần bàn giao trước mới đổi số trên lá số.
- `xet` cục bộ của `vietChuyenSau`: bỏ `n`, `tin` và ngưỡng cao/trung bình/thấp; chỉ còn trả `{a,b}`; sửa dòng chú thích đi kèm. Điều kiện đầu vào và cách tạo chữ luận giữ nguyên. Không có nơi nào đọc `.n` hay `.tin`.
- Không đụng `xet` toàn cục (phục vụ `luanNam`), ngưỡng đếm Mục I, P2, Tuần/Triệt.

Giữ nguyên: `NHOM12`, `yeuTo`, `moTaYT`, phần tử thứ ba của cặp giáp (dùng cho chữ "kèm đỡ / ép hai bên"), toàn bộ chữ luận, giao diện, an sao, regex xóa nhãn trong `luanDoi`, ngưỡng đếm ở Mục I, `luanNam`, `phanTichLuuNguyet`, các danh sách giáp, mã cũ chưa dùng.

## 3b. v2.6 bước 2 (ra v2.7): tách đoạn "Các giai đoạn cần xét"
Nguồn cũ: khối `const van=` trong `vietTaiChinh`; `vietChuyenSau` gọi cả hàm này rồi cắt một dòng `<li>` bằng regex.

Đã làm:
- `giaiDoanTaiChinh(L)`: trả mảng câu (dữ liệu), giữ nguyên thứ tự tích sản → dòng tiền → thu nhập nghề nghiệp, lọc tuổi 20–59, ba nhánh (Hóa Kỵ vận chạm / chủ tinh hãm / chưa đủ căn cứ).
- `vietGiaiDoanTaiChinh(L)`: dựng dòng `<li>`, gồm cả câu dự phòng khi mảng rỗng.
- `vietTaiChinh` và `vietChuyenSau` cùng gọi hàm trên; bỏ regex trong `vietChuyenSau`.
- Số phiên bản đổi sang v2.7 ở `<title>`, đầu trang và lá số.

Kiểm thử bước 2 (v2.6 so v2.7):
| Phép thử | Kết quả |
|---|---|
| 2.496 lá: Mục I, II, III, IV, 12 cung bấm | 0 khác |
| 2.496 lá: toàn bộ HTML của `vietTaiChinh` | 0 khác |
| Dòng mới so dòng cắt bằng regex cũ | 0 khác |
| Số lần xuất hiện trong Mục I, trong phần tài chính, trong cả luận trọn đời | đúng 1 ở mỗi nơi |
| Các nhánh có thật trong dữ liệu | Hóa Kỵ 1.876 câu, chủ tinh hãm 476, chưa đủ căn cứ 1.395; không lá nào rỗng |
| Nhánh rỗng (ép `cuc` = 100 và -100, 200 lá, 400 lượt) | 400/400 khớp câu dự phòng cũ |
| undefined, NaN, lỗi JS; `node --check` 10 khối script | 0 |
| Chromium 40 lá, hai bộ tùy chọn | 0 khác, 0 lỗi console, tự kiểm tra 9/9 |

Phần luận tài chính đầy đủ (`vietTaiChinh`) chỉ được `vietTongQuan` hiển thị, mà hàm đó không chạy; nên so bằng cách gọi trực tiếp.

Chỗ cắt còn lại ở `vietLinhVuc` đã được xóa trong v2.8 (mục 3c).

Ngoài ra `vietChuyenSau` vẫn cắt ba đoạn HTML của `vietBanMenh` bằng regex (`lay`): không thuộc nhiệm vụ này.

## 3c. v2.8: bỏ lần gọi `vietTaiChinh` thừa trong `vietLinhVuc`
Đã xóa đúng một dòng `const thoi=(vietTaiChinh(L).match(...))`. `thoi` chỉ xuất hiện ở dòng khai báo, hàm không có `eval`/`with`. Số phiên bản đổi sang v2.8 ở ba chỗ. Không đổi gì khác.

| Phép thử (v2.7 so v2.8) | Kết quả |
|---|---|
| 2.496 lá: Mục I, II, III, IV, 12 cung bấm, `vietLinhVuc` | 0 khác |
| 2.496 lá: `giaiDoanTaiChinh`, `vietGiaiDoanTaiChinh`, `vietTaiChinh` gọi trực tiếp | 0 khác |
| Đếm lời gọi trong `vietLinhVuc` | v2.7: 1 lần `vietTaiChinh`; v2.8: 0 |
| Đếm lời gọi trong một lượt `luanDoi` | `vietTaiChinh` 1 → 0; `vietGiaiDoanTaiChinh` 2 → 1 (còn lần của `vietChuyenSau`) |
| undefined, NaN, lỗi JS; `node --check` 10 khối (dữ liệu thật) | 0 |
| Chromium 40 lá, hai bộ tùy chọn | 0 khác, 0 lỗi console, tự kiểm tra 9/9 |

Đầu vào thiếu hoặc bất thường (`vietLinhVuc`, 200 lá mỗi trường hợp, dữ liệu bị sửa giả):
- `cuc` = 100 hoặc -100; không phụ tinh, không sao lưu, không chính tinh, không sao nào; thiếu `cuc`: đầu ra hai bản giống nhau.
- Thiếu `dir` hoặc `menh`: cả hai bản cùng báo lỗi.
- **Khác hành vi:** thiếu `luu` hoặc `stem` thì v2.7 báo lỗi còn v2.8 chạy được, do không còn đi qua `vietTaiChinh`. `lapGoc`/`themSao` luôn tạo hai trường này nên không xảy ra với lá số thật.
- Thiếu `cuc` cho ra chữ có NaN (ở v2.8 đã kiểm; v2.7 giống hệt). Cũng không xảy ra với lá số thật, không sửa.

## 4. Kết quả kiểm thử v2.6 (bước 1)
Các phép thử dưới đây đã chạy lại trên bản sau chỉnh sửa cuối. Thêm: `node --check` cả 10 khối script, 0 lỗi cú pháp; trên Chromium tiêu đề trang, tiêu đề đầu trang và lá số đều ghi v2.6.

| Yêu cầu | Cách thử | Kết quả |
|---|---|---|
| 2.496 lá 1960–2011 | Node, DOM giả, v2.5 so v2.6 | Đã chạy đủ |
| Mục I, II, III, IV | So chuỗi từng mục | 0 lá khác |
| 12 cung bấm xem | So chuỗi từng cung | 0 khác ở cả 12 cung |
| undefined, NaN, lỗi JS | Cùng lượt chạy | 0 |
| `NHOM12`, `moTaYT` | So `moTaYT` 12 cung mỗi lá; đếm kết quả | Giống v2.5; `NHOM12` đủ 9 nhóm, vẫn ra cả thuận và cản |
| Không còn phụ thuộc điểm | Tìm tên; kiểm tra lúc chạy | Không còn tên nào; `KQ`, `nenCung` là `undefined` |
| Trình duyệt (Chromium, không giao diện) | 40 lá, bấm 12 ô và "Luận trọn đời", so lưới, bảng kiểm tra, bài luận (bỏ qua số phiên bản) | 0 khác, 0 lỗi console; tự kiểm tra 9/9 |
| Tùy chọn khác mặc định | Lặp lại dòng trên, chọn phương án cuối của `qGio`, `qNhuan`, `qCanh`, `qMau`, `kt` | 0 khác, 0 lỗi; 9/9 |

Giới hạn (áp dụng cho v2.6, v2.7, v2.8): không có `test_tuvi.js`, `test_ui.js`, golden, `TuVi_v2_4.html`, `BaoCao_v2_4_sang_v2_5.md` nên **chưa chạy bộ test cũ của dự án**. Lá trong Node lấy 4 ngày mỗi tháng, giờ và giới tính xoay vòng, không phải mọi tổ hợp. Chưa thử trên điện thoại thật, chưa đối chiếu sách.

## 5. Kiểm tra P2
**Giới hạn chính: trong các file hiện có không có văn bản định nghĩa P2.** Chỉ có tên phương án và câu chữ trong `apTuanTriet`. Vì vậy chưa thể kết luận trường hợp nào sai so với P2; bảng dưới là hành vi thực tế. Không sửa gì.

`apTuanTriet(ten, sang, tt)`, áp dụng giống nhau cho Thái Dương và Thái Âm, và cho Tuần, Triệt, hoặc cả hai:

| Độ sáng | Không Tuần/Triệt | Có Tuần/Triệt |
|---|---|---|
| M, V | không thêm câu | "che bớt độ sáng" |
| Đ | không thêm câu | câu chung: "giảm lực cả mặt thuận lẫn mặt bất lợi" |
| B | không thêm câu | câu chung (không xảy ra: hai sao này không có độ sáng B trong bảng) |
| H | không thêm câu | "làm mặt hãm nhẹ đi" |

Độ sáng theo chi:
- Thái Dương: M ở Tỵ, Ngọ; V ở Dần, Mão, Thìn; Đ ở Sửu, Mùi; H ở Thân đến Tý.
- Thái Âm: M ở Dậu, Tuất, Hợi; V ở Thân, Tý; Đ ở Sửu, Mùi; H ở Dần đến Ngọ.

Phát hiện:
1. **Đắc địa (Đ)** đi vào câu chung vì hàm chỉ xét chuỗi "MVH". Trên 2.496 lá: 145 cung Thái Dương Đ tọa thủ và 145 cung Thái Âm Đ tọa thủ gặp Tuần/Triệt.
2. Hàm cũ `tuanTriet` (không được gọi) ghi Thái Âm đắc địa gặp Tuần/Triệt "tăng vẻ sáng", khác `apTuanTriet`. Mã chết này không đủ làm chuẩn cho P2.
3. **Cung vô chính diệu mượn Nhật, Nguyệt** không đi qua `apTuanTriet`. `luan12` chỉ phân biệt sao mượn hãm ("bớt tối"); M, V, Đ dùng câu chung, không nói che sáng. Câu này không gắn nhãn P2.
4. Nhãn `[B, phương án P2]` hiện khi bấm cung, bị xóa trong luận trọn đời (không sửa theo phạm vi).

Đề xuất, chờ duyệt:
- ChatGPT gửi nguyên văn P2, đưa vào file này.
- Chốt riêng cho Đ: (a) giữ câu chung; (b) coi như M, V là bị che; (c) riêng Thái Âm Đ tăng sáng. Không chọn trước khi có căn cứ.
- Chốt P2 có áp dụng cho sao mượn hay không.

## 6. Kiến trúc hiện tại
Một file HTML: lịch âm → `lapGoc`, `themSao`, `tinhVan` → các bộ luận → `lap()` hiển thị.

| Hàm | Vai trò thực tế |
|---|---|
| `vietChuyenSau` | Mục I; cắt HTML của `vietBanMenh` bằng regex; gọi `vietGiaiDoanTaiChinh` |
| `luan12` | Mục II và bấm cung; tự tính quan hệ |
| `vietLinhVuc` | Mục III; dùng `moTaYT`, `NET` |
| `vietDaiVan` | Mục IV; từ `phanTichCung` chỉ lấy `cung`, `i` |
| `vietTaiChinh` | Chỉ còn `vietTongQuan` gọi, mà hàm đó không chạy; giữ nguyên |
| `giaiDoanTaiChinh`, `vietGiaiDoanTaiChinh` | Đoạn "Các giai đoạn cần xét", dùng chung |
| `phanTichCung` | Được định làm lớp trung tâm nhưng `nhanDinh` chưa tới màn hình |
| `duLieuCung` | Trả dữ liệu cung; chưa nơi nào đọc |
| `taoNguoiViet` | Chỉ `ten` được dùng trên đường hiển thị |

Trùng lặp chưa xử lý:
- Mượn đối cung: `viTriSao`, `phanTichCung`, `luan12`, `vietLinhVuc.chu`, `vietChuyenSau.chu`, `vietBanMenh.chinh`, `doan`.
- Tam phương tứ chính: `duLieuCung`, `phanTichCung`, `xet`, `luan12`, `vietChuyenSau.tu`, `vietBanMenh.tu`, `vietLinhVuc.hoi`, `vietTaiChinh.truc`.
- Giáp cung khác danh sách: `duLieuCung`, `phanTichCung`, `luan12`, `vietChuyenSau`, `vietBanMenh`.
- Tuần/Triệt: `apTuanTriet`, nhánh vô chính diệu của `luan12`, `doan`, `tuanTriet` (không dùng).

Mã không chạy trên đường hiển thị (giữ nguyên): `vietCung`, `vietTongQuan`, `tuanTriet`, `lietKeSao`, `NGHIA`, `CUCH`, ba câu theo bậc trong `C12`, mảng ba bậc `kl` của `vietLinhVuc`. `canCu`, `doan`, `xet` chỉ phục vụ `luanNam` đang ẩn.

## 7. Nhiệm vụ còn lại (chưa được giao, chờ duyệt)
1. Mở rộng `duLieuCung` (can cung, `muon`, `phiHoa` riêng; kiểm Hóa đại vận ghi trùng với `vanCan`).
2. Chuyển lần lượt `luan12` → `vietLinhVuc` → `vietDaiVan` → `vietChuyenSau` sang cấu trúc chung; đầu ra không đổi.
3. Gắn căn cứ cho từng nhận định, chạy ẩn. Schema đề xuất:
   `{id, cung, noiDung, huong, canCu:[{sao,chi,quanHe,sang,lop}], bienDoi:[], quyTac:{id,phai,phuongAn,trangThai}, nguon:{sach:null,trang:null}}`
4. Hiển thị căn cứ, xử lý nhãn trong `luanDoi` (cần duyệt giao diện).
5. Giai đoạn 2: kho quy tắc. Quy tắc chưa có nguồn để trạng thái đề xuất.

## 8. Tồn đọng
- Vấn đề P2 ở mục 5.
- Mục I còn ngưỡng đếm (`co_.length>=2`, `>=3`, `duyen.length>=4`, `pmT.length>=2`, `ngoai.length>=2`).
- `luanNam` có cơ chế điểm riêng (`xet().d`): phải xử lý trước khi mở lại. `phanTichLuuNguyet` cũng đếm sao.
- Mục I còn khoảng tuổi, trái yêu cầu cũ.
- Ba thang đánh giá khác nhau; Tuần/Triệt và giáp cung chưa thống nhất.
- 12 tháng còn lặp nội dung (đang ẩn).
- Chưa xác minh: lưu niên đại vận, một số phụ tinh, tháng nhuận.
- Chưa xác minh nguồn: `KHO, NHOM, DONG, C12, NET, BD, TAC, TN, CQ, NGANH`, `NHOM12`.
- Bản giao nhiệm vụ cũ từng bị cắt ở mục VI: cần xác nhận đã được các lệnh sau thay thế.

## 9. NHÁP: kiểm toán và thiết kế `duLieuCung` (nền v2.8, không sửa code)
**Trạng thái: bước 1 của 9.5 đã làm ở v2.9 (xem mục 10); phần dưới giữ làm hồ sơ thiết kế.** Lệnh giao việc bị cắt sau dòng "`cung`: tên cung" ở mục 3.A. Phần dưới bám theo mục tiêu, sáu điểm cần phân biệt và 3.A đã nhận; chờ phần còn lại.

### 9.1 `duLieuCung(L,c)` hiện trả về
| Trường | Nguồn | Ghi chú |
|---|---|---|
| `i` | `c - L.menh` | chỉ số cung chức, dễ nhầm với `chi` |
| `than` | `L.than===c` | |
| `banCung, xungChieu, tamHop[2], giap[2]` | cùng một khuôn dưới đây | chép nguyên dữ liệu cung liên quan, không tham chiếu |
| `.chi, .cung` | vị trí địa chi, `CUNG` | |
| `.chinh[{sao,sang}]` | `P.main`, `SANG` | |
| `.phu[{sao,sang}]` | `P.phu` trừ Tứ Hóa, Tuần, Triệt | `sang` chỉ có Đ/H cho sao trong `DAC_SAT` |
| `.tuanTriet[]` | chuỗi trong `P.phu` | |
| `.hoa[{loai,sao,lop}]` | chuỗi trong `P.phu`, `P.luu`, tách bằng regex | lớp: nguyên cục, đại vận, lưu niên |
| `.luu[]` | `P.luu` trừ Tứ Hóa | chỉ là tên có tiền tố `L.`, không có trường lớp |

Nơi đọc: không có. `phanTichCung` gọi và trả ra trường `duLieu`, không ai dùng.

### 9.2 Thiếu
- Can cung (`L.stem(c)`).
- Sao mượn khi vô chính diệu, và mượn từ đâu.
- Phi Hóa (mỗi nơi đang tự tính bằng `HOA[L.stem(c)]`).
- Vòng Tràng Sinh: `themSao` trả về một hàm, không lưu vào `P`.
- Tuổi đại vận; cung đại vận, tiểu vận, lưu niên đại vận; năm đang xem.
- Tùy chọn quy tắc đã dùng (`HOA[4]`, `HOA[6]` là biến toàn cục bị giao diện ghi đè; giờ Tý, tháng nhuận).

### 9.3 Trùng lặp và rủi ro
- `P.luu` chứa Hóa đại vận của **một** đại vận ứng với năm xem. `vietDaiVan` cần 9 đại vận nên tự tính lại. Lớp vận không nên gắn cứng vào cung.
- `phanTichCung` với `lop` khác "goc" cộng `vanCan`: Hóa đại vận bị ghi hai lần (đo: 2.843 trên 29.952 lượt cung, khi truyền `vanCan` là can của chính cung đó). Đường hiển thị hiện gọi không tham số nên chưa bị.
- Hóa được mã hóa thành chuỗi rồi tách lại bằng regex ở nhiều nơi.
- Đo trên 2.496 lá: không có tên sao lặp trong một cung; mỗi lá đủ 4 Hóa mỗi lớp; Tuần/Triệt không lặp trong một cung.

### 9.4 Cấu trúc đề xuất (chờ duyệt)
Ba phần tách nhau; mỗi sao chỉ nằm ở cung thực của nó, quan hệ chỉ trỏ bằng `chi`.
```js
// A. Nguyên cục: 12 phần tử theo chi, không đổi theo năm xem
cung = { chi, can, tenCung, iCung, laThan, trangSinh,
  chinhTinh:[{ten, sang}], phuTinh:[{ten, sang}],
  tuan:false, triet:false,
  tuHoa:[{loai, sao, can}] }            // Tứ Hóa can năm sinh
// B. Góc nhìn khi xét một cung
gocNhin = { chi, xungChieu:chi, tamHop:[chi,chi], giap:[chi,chi],
  muon: null | {tuChi, sao:[tên]} }
// C. Lớp vận: tính theo yêu cầu
van = { tang:"daiVan"|"luuNien"|"tieuVan"|"luuNienDaiVan",
  chi, can, nam, tuoi:[tu,den],
  sao:[{ten, chi}], tuHoa:[{loai, sao, chiSao}] }
// Phi Hóa: trường riêng, hệ quy tắc riêng
phiHoa = [{tuChi, tuCan, loai, sao, denChi, tuHoa:boolean}]
laSo = { menh, than, cuc, tuyChon:{gioTy, nhuan, hoaCanh, khoaMau}, cung:[12] }
```
Cách đáp ứng sáu điểm cần phân biệt:
| Yêu cầu | Cách làm |
|---|---|
| Tọa thủ / từ cung khác | sao chỉ ở `cung[chi]`; sao khác đọc qua `gocNhin` hoặc `muon` |
| Nguyên cục / vận | `cung` chỉ chứa nguyên cục; vận ở `van.tang` |
| Tứ Hóa / Phi Hóa | `tuHoa` và `phiHoa` là hai trường, không gộp |
| Tam hợp, xung chiếu, giáp | ba khóa riêng trong `gocNhin` |
| Vị trí sao / cung đang xét | `chiSao`, `denChi` khác `gocNhin.chi` |
| Tuần, Triệt | hai cờ riêng; tác động để ở lớp quy tắc (P2), không ở lớp dữ liệu |

Không thêm nhị hợp, lục hại hay quan hệ khác khi chưa được duyệt.

### 9.5 Trình tự khi được giao code
1. Viết hàm mới chỉ đọc `L`, chưa nối vào phần hiển thị; giữ `duLieuCung` cũ.
2. Test đối chiếu trên 2.496 lá: không rơi sao, Hóa đủ theo lớp, quan hệ và sao mượn khớp cách tính hiện có; đầu ra hiển thị không đổi.
3. Chuyển từng bộ luận, mỗi bước một phiên bản.

### 9.6 Cần ChatGPT quyết
- Gửi phần còn lại của lệnh.
- Giữ tên `duLieuCung` với khuôn mới, hay thêm hàm mới song song trong giai đoạn chuyển tiếp.
- Sao mượn: chỉ chính tinh (như hiện nay) hay cả phụ tinh.
- Có đưa vòng Tràng Sinh vào dữ liệu cung không.

## 10. v2.9 (Claude A tiếp nhận)

### 10.1 Kiểm chứng báo cáo trước
| Nhận định | Kết quả |
|---|---|
| SHA-256 v2.8 | Khớp |
| Đã gỡ `DIEM`, `nenCung`, `bacNen`, `KQ`, `napMuc` | Đúng, không còn tên nào |
| Hóa đại vận ghi trùng khi truyền `vanCan` | Đúng, tái hiện được (349 lượt cung trên mẫu 312 lá) |
| "Không có test cũ, golden" | Ở phiên này có; đã chạy. `test_tuvi.js` cũ (v2.3 so v2.4) chạy qua; bộ test v2.5 đạt trên v2.8 sau khi bỏ lời gọi `napMuc` đã gỡ |

### 10.2 Lỗi đã sửa
| Lỗi | Bằng chứng trước khi sửa | Sửa |
|---|---|---|
| Dữ liệu lưu không phải mảng hoặc có `null` làm app lỗi khi mở | 4 kiểu dữ liệu gây TypeError | `hopLe`, `doc` chỉ trả mục hợp lệ; chép bản gốc sang khóa `tuvi-laso-loi`; hiện cảnh báo |
| Lá lưu hoặc nhập sai ngày, giờ gây lỗi | Giờ "zz": TypeError | Lọc khi đọc và khi nhập; nhập thì báo số lá bị bỏ |
| `phanTichCung` ghi Hóa đại vận hai lần | Mục 9.3 | Bỏ `ĐV` lấy từ `luu` khi đã có `vanCan`. Đường hiển thị không dùng nhánh này |
| Trang rộng 415px trên màn hình 390px | Tái hiện trong kịch bản `test_ui.js` (đổi cỡ sau thao tác lưu); không tái hiện khi mở mới | CSS cho ô chọn file; giao diện khác không đổi |

### 10.3 Mục 9, bước 1: lớp dữ liệu song song (CHƯA nối hiển thị, schema chờ duyệt)
- `duLieuLaSo(L)`: 12 cung theo chi, can, tên cung, Thân, vòng Tràng Sinh, chính tinh, phụ tinh, Tuần, Triệt, Tứ Hóa nguyên cục, tùy chọn quy tắc.
- `gocNhin(D,c)`: xung chiếu, tam hợp, giáp, sao mượn (chỉ chính tinh).
- `phiHoa(L)`: 48 dòng, trường riêng. `daiVanThu(L,n)`, `lopVan(L,nam)`: tính trên bản sao, không ghi vào `L`.
- Thay đổi kèm: `themSao` lưu thêm `L.trangSinh` (vẫn trả về như cũ).
- Lựa chọn tạm, ChatGPT có thể đổi: giữ `duLieuCung` cũ; sao mượn chỉ chính tinh; có đưa vòng Tràng Sinh.

### 10.4 Kiểm thử (`node test_tuvi.js`, bản mới)
| Phép thử | Kết quả |
|---|---|
| Tự kiểm tra trong app; golden chỉ đọc | 9/9; đạt |
| 2.496 lá so v2.8: an sao, luận trọn đời, luận năm, 12 cung bấm | 0 khác |
| 2.496 lá lớp dữ liệu: không rơi sao, quan hệ và sao mượn khớp, Phi Hóa, lớp vận khớp `tinhVan` | Đạt |
| 1.440 lá, 60 can chi: 79 phụ tinh, Tuần, Triệt so công thức viết riêng | 0 lệch |
| Dữ liệu lưu hỏng, 6 kiểu | Đạt |
| `test_ui.js`, Chromium không đầu (lưu, nhập, xuất, xóa, in, PDF, 390px) | Đạt hết |

Giới hạn: công thức đối chiếu do Claude viết theo Tân Biên, không phải nguồn độc lập thứ hai; không kiểm vòng Tràng Sinh và độ sáng bằng bộ này. Chính tinh được kiểm bởi tự kiểm tra trong app (bảng Tử Vi 150 ngày) và golden. Chưa thử điện thoại thật, Safari, Firefox, hộp thoại in thật.

### 10.5 Vì sao Giai đoạn 1 chưa hoàn thành
| Việc | Loại | Lý do chưa làm |
|---|---|---|
| Tuần/Triệt: Đắc địa, sao mượn (mục 5) | Cần kiểm chứng | Không có nguyên văn P2 |
| Thống nhất danh sách giáp, tổ hợp sao, liên kết cung | Cần duyệt | Đổi chữ luận và cách diễn giải |
| Chuyển `luan12`, III, IV, I sang lớp dữ liệu mới | Cần duyệt schema | Bước 3 của 9.5 |
| Nhị hợp | Cần duyệt | App chưa có; 9.4 không cho thêm quan hệ khi chưa duyệt. Lệnh mới có yêu cầu "kiểm tra Nhị hợp" nhưng chưa nêu quy tắc dùng |
| Phi Hóa đưa vào luận | Cần duyệt | Chưa có mô hình |
| Truy xuất căn cứ từng nhận định, nhãn bị xóa | Cần duyệt giao diện | Mục 7 |
| Lịch trước 1968; lưu niên đại vận, tháng nhuận | Cần nguồn | Chưa đối chiếu nguồn thứ hai |
| Ngưỡng đếm và khoảng tuổi ở Mục I; điểm trong `luanNam` đang ẩn | Cần duyệt | Đổi nội dung |
| Nguồn cho `KHO, NHOM, DONG, C12, NET, BD, TAC, TN, CQ, NGANH, NHOM12` | Cần nguồn | Không tự tạo |

### 10.6 Cần ChatGPT quyết và bước tiếp
1. Gửi nguyên văn P2; chốt Đ và sao mượn.
2. Duyệt schema 10.3.
3. Duyệt danh sách giáp dùng chung và cách dùng nhị hợp.
4. Chốt nguồn đối chiếu thứ hai.
Sau khi duyệt 2: chuyển `luan12` sang lớp dữ liệu mới với đầu ra không đổi, mỗi bộ luận một phiên bản.

## 11. v2.10: một phần của Master Command V2
### Đã làm
- Thêm `quanHe`, `tuChinh`, `chinhCung` làm nguồn chung cho xung chiếu, tam hợp, giáp, sao mượn; `gocNhin` dùng cùng nguồn.
- Chuyển sang dùng chung: `luan12` (mượn, chiếu), `vietLinhVuc.chu`, `vietChuyenSau` (`tu`, `chu`), `vietBanMenh` (`tu`, `chinh`). Đầu ra giữ nguyên.
- Đổi số phiên bản ba chỗ.

### Kiểm thử
| Bộ | Kết quả |
|---|---|
| `test_tuvi.js` (bản sao: trỏ sang v2.10, bỏ ca golden) | tự kiểm tra 9/9; hồi quy so v2.8 ĐẠT 2.496 lá; lớp dữ liệu ĐẠT; Hóa đại vận không trùng; an sao 1.440 lá ĐẠT (nhãn "v2.9" trong kết quả là v2.10) |
| Ca "dữ liệu lưu hỏng" | TRƯỢT vì thiếu module `jsdom`, chưa kiểm được |
| Golden | Không chạy: thiếu `golden_19941224.json` |
| `test_ui.js` | Không chạy: thiếu file |
| Chromium 40 lá, v2.9 so v2.10, tùy chọn mặc định | 0 khác, 0 lỗi console, tự kiểm tra 9/9, không undefined/NaN |

Chưa kiểm: nhập/xuất dữ liệu, các kích thước màn hình.

### Chưa làm (theo Master Command V2)
- Mục II: chưa rà thêm lớp dữ liệu.
- Mục III: `vietDaiVan` chưa dùng `daiVanThu`; `phanTichCung`, `vietTaiChinh`, giáp cung trong `luan12`/`vietChuyenSau`/`vietBanMenh`, cách nhận diện Hóa vẫn tính riêng.
- Mục IV (chất lượng luận), V (tồn đọng ở mục 8, gồm P2), VI (lưu căn cứ): chưa làm.
- Không bật `HIEN_THANG`, `HIEN_NAM`; không đổi an sao.

### Cần ChatGPT quyết
- Nguyên văn P2 và cách xử lý Đ.
- Danh sách giáp cung chuẩn (gộp sẽ đổi nội dung luận).
- Gửi `golden_19941224.json`, `test_ui.js`.

## 12. Chạy bổ sung trên v2.10 khi đã có golden và `test_ui.js` (thay các dòng "không chạy" ở mục 11)
Không sửa HTML; SHA-256 không đổi.
| Bộ | Kết quả |
|---|---|
| Golden 24/12/1994 (trong `test_tuvi.js`, chỉ đọc) | ĐẠT |
| `test_tuvi.js` (chỉ đổi tên file đích sang v2.10) | 6 ca ĐẠT; ca "dữ liệu lưu hỏng" trượt vì thiếu `jsdom` |
| Ca dữ liệu lưu hỏng, viết lại bằng Playwright | 6/6: không lỗi trang, giữ bản gốc, nút in còn gắn |
| `test_ui.js`, chuyển sang Playwright (không phải bản gốc trên puppeteer) | v2.8 và v2.10: mọi phép ĐẠT, không lỗi JavaScript |
| Chiều rộng ở khung 390px (chỉ ghi nhận) | trang v2.10 390px (v2.8: 415px); lưới lá số 758px |

Khác bản gốc của `test_ui.js`: trình duyệt Playwright Chromium; khung 390px không bật `isMobile`; lỗi console không được thu (chỉ `pageerror`). Đã có kiểm lưu, xuất, nhập, xóa, in, PDF, khung 1280px và 390px. Chưa thử điện thoại thật.

## 13. v2.11 theo Master Command V2.10
### Đã làm (đầu ra không đổi)
- `cungCuaSao`, `hoaCuaCan`: thay 8 chỗ tự dò cung của sao chịu Hóa.
- `vietDaiVan` lấy can đại vận từ `daiVanThu`, Hóa từ `hoaCuaCan`.
- `duLieuCung`, `phanTichCung`, `luan12`, `vietBanMenh` lấy giáp cung từ `quanHe`; `xet`, `canCu` lấy tam phương từ `tuChinh`; luận năm lấy sao mượn từ `chinhCung`.
- Đổi số phiên bản ba chỗ.

### Danh sách giáp đang khác nhau (chưa gộp, cần quyết định)
| Hàm | Số cặp | Cặp |
|---|---|---|
| `doan` | 8 | Tả Phụ+Hữu Bật; Văn Xương+Văn Khúc; Thiên Khôi+Thiên Việt; Lộc Tồn+Thiên Mã; Đào Hoa+Hồng Loan; Địa Không+Địa Kiếp; Kình Dương+Đà La; Hỏa Tinh+Linh Tinh |
| `phanTichCung` | 5 | Tả Phụ+Hữu Bật; Văn Xương+Văn Khúc; Thiên Khôi+Thiên Việt; Địa Không+Địa Kiếp; Kình Dương+Đà La |
| `luan12` | 6 | Tả Phụ+Hữu Bật; Thiên Khôi+Thiên Việt; Văn Xương+Văn Khúc; Thái Dương+Thái Âm; Địa Không+Địa Kiếp; Kình Dương+Đà La |

Ngoài ra `vietBanMenh` gọi `giap("Tả Phụ","Hữu Bật")` và `duLieuCung` trả mọi sao hai cung giáp. Gộp một danh sách sẽ làm đổi lời luận. Phương án: (a) giữ riêng từng nơi (không đổi đầu ra, còn lệch); (b) một bảng chung có cột "nơi áp dụng" (một nguồn, không đổi đầu ra, đề xuất làm trước); (c) gộp thành một danh sách chuẩn (nhất quán, đổi lời luận, cần nguồn).

### Kiểm thử v2.11 (Node; Playwright Chromium)
| Phép thử | Kết quả |
|---|---|
| Golden; tự kiểm tra; an sao 1.440 lá | ĐẠT; 9/9; ĐẠT |
| Hồi quy 2.496 lá so v2.8 (an sao, luận trọn đời, luận năm, 12 cung) | ĐẠT |
| So trực tiếp v2.10 `phanTichCung`, `duLieuCung`, `canCu`, `daiVanThu`, `phiHoa`, 2.496 lá | 0 khác |
| Trình duyệt v2.10 so v2.11: 390/768/1280px, 14 lá mỗi khung, khung 768px dùng tùy chọn khác mặc định | 0/45 khác, 0 lỗi console, không undefined/NaN, trang không tràn ngang |
| `test_ui.js` bản chuyển Playwright | mọi phép ĐẠT |
| Dữ liệu lưu hỏng, viết lại bằng Playwright | 6/6 |
| `test_tuvi.js` ca jsdom | TRƯỢT: thiếu module. `test_ui.js` bản gốc (puppeteer): CHƯA CHẠY |

Bộ gốc không bị sửa; chỉ chạy bản sao đổi tên tệp đích.

Đối chiếu phép thay thế (chưa chứng minh tương đương):
| Gốc | Thay thế |
|---|---|
| puppeteer + @sparticuz/chromium | Playwright Chromium |
| `setViewport` có `isMobile` | `setViewportSize`, chỉ bật `hasTouch` |
| `select`, `uploadFile`, `emulateMediaType` | `selectOption`, `setInputFiles`, `emulateMedia` |
| Các điều kiện đạt/trượt | giữ nguyên văn |
| jsdom: 6 dữ liệu hỏng, không lỗi, nút in gắn, giữ bản gốc | cùng 6 dữ liệu và 3 điều kiện, trang phục vụ qua địa chỉ giả |

### Chưa làm
- Nhiệm vụ A: chưa rà kiểu/null từng trường; chưa kiểm chứng Tràng Sinh.
- Nhiệm vụ C: `vietChuyenSau`, `vietLinhVuc`, `vietBanMenh` còn đọc thẳng `L.P`; Tuần/Triệt còn xử lý riêng từng nơi; `lopVan` còn dò Hóa trên bản sao.
- Nhiệm vụ D (chất lượng 12 cung), E (lưu căn cứ): chưa làm.
- Nhiệm vụ F: tồn đọng mục 8 giữ nguyên, chưa phân loại đầy đủ. P2 chưa xác minh.
- Nguyên nhân: lượt này chỉ thực hiện phần chuyển nguồn có thể đối chiếu tự động; các phần trên chưa được thực hiện, không phải do bị chặn (trừ P2, giáp cung, nguồn quy tắc).

### Hướng tiếp
Lưu căn cứ chạy nền cho Mệnh, Quan Lộc, Phu Thê (không đổi chữ), rồi phân loại tồn đọng mục 8.

## 14. v2.12 theo Master Command V2.11
### 14.1 Đã làm
- `canCuNhanDinh(L,c)`: lưu căn cứ chạy nền cho Mục II / bấm cung, dùng được cả 12 cung. `luan12(L,c,ghi)` chỉ thu thập khi có `ghi`; chữ luận và giao diện không đổi.
- Schema: `{id,cung,chi,noiDung,huong,canCu:[{sao,chi,quanHe,sang,lop,tuan,triet}],bienDoi,quyTac:{id,phai,phuongAn,trangThai},nguon:{sach,trang}}`.
- Mọi quy tắc ghi `chua_doi_chieu`, nguồn `null`. Phi Hóa ghi `phai:"phi-hoa"`. Chỉ câu Tuần/Triệt của sao tại cung có chính tinh ghi `phuongAn:"P2"`.
- Đổi số phiên bản ba chỗ.

Giới hạn của căn cứ: chỉ phủ Mục II / bấm cung, chưa phủ Mục I, III, IV; lớp chỉ có nguyên cục (các mục này không xét vận); "Thế chính" là một bản ghi cả đoạn, chưa tách từng câu; câu về vai trò cung, "Trở lực" khi không có sát tinh, hoặc cung trống có thể có `canCu` rỗng; phần lớn phụ tinh có `sang:null` vì không có bảng độ sáng.

### 14.2 Kiểm thử v2.12
| Phép thử | Kết quả |
|---|---|
| Căn cứ: 2.496 lá × 12 cung, 528.362 bản ghi | `noiDung` đều có trong bài luận; sao đúng vị trí; sao mượn chỉ là chính tinh đối cung; mã không trùng trong một cung; không undefined/NaN; 0 lỗi |
| Bật thu thập không đổi chữ; không ghi vào `L.P` | 0 khác |
| Tràng Sinh: đủ 12 trạng thái, đúng vị trí theo cục và chiều đang dùng | 0 sai trên 2.496 lá (kiểm nhất quán với quy ước trong mã, chưa đối chiếu sách) |
| Golden; tự kiểm tra; an sao 1.440 lá, 60 can chi; hồi quy 2.496 lá so v2.8; lớp dữ liệu; Hóa đại vận không trùng | ĐẠT |
| Trình duyệt v2.11 so v2.12, 390/768/1280px, có tùy chọn khác mặc định | 0/45 khác; 0 lỗi console; không undefined/NaN |
| `test_ui.js` bản chuyển Playwright; dữ liệu lưu hỏng bản Playwright | mọi phép ĐẠT; 6/6 |
| `test_tuvi.js` ca jsdom; `test_ui.js` gốc | TRƯỢT do thiếu thư viện; CHƯA CHẠY |
Bộ gốc không sửa. Bảng đối chiếu phép thay thế: mục 13.

### 14.3 Phân loại tồn đọng
A: làm được trong GĐ1, không đổi kết quả luận. B: cần phê duyệt. C: thiếu nguồn.
| Vấn đề | Vị trí | Hành vi và ảnh hưởng hiện tại | GĐ1 / đủ căn cứ | Đề xuất | Nhóm, cần duyệt |
|---|---|---|---|---|---|
| P2, Đắc địa, sao mượn | `apTuanTriet`, `luan12` | Đ nhận câu chung; sao mượn không qua P2; đổi câu luận | Có / chưa | chờ nguyên văn | B, có |
| Ngưỡng đếm Mục I | `vietChuyenSau` | số dấu hiệu quyết định có nêu ý hay không | Có / chưa | thay bằng điều kiện nêu rõ | B, có |
| Điểm `luanNam` | `xet().d` | đang ẩn, sẽ đổi kết luận khi mở | Chưa mở / chưa | bỏ điểm trước khi mở | B, có |
| Đếm sao lưu nguyệt | `phanTichLuuNguyet` | đang ẩn | Không (luận tháng) | để sau | B, có |
| Khoảng tuổi Mục I | `vietChuyenSau` (`moc`) | có hiện tuổi, trái yêu cầu cũ | Có / cần xác nhận | bỏ hoặc giữ | B, có |
| Ba thang đánh giá | Mục I, `xet`, `muc_` | cách gọi mức độ khác nhau | Có / chưa | chốt một cách diễn đạt | B, có |
| Tuần/Triệt | `apTuanTriet`, nhánh trống của `luan12`, `doan`, `tuanTriet` (không chạy), Mục I | bốn cách đọc đang chạy hoặc ẩn, một hàm chết | Có / chưa | gom sau khi có P2 | B, có |
| Danh sách giáp | `doan`, `phanTichCung`, `luan12`, `vietBanMenh` | khác cặp | Có / đủ cho gom dữ liệu | bảng `{a,b,huong,noiDung,apDung[]}` | A (gom), B (hợp nhất) |
| Nhị hợp | chưa có | không ảnh hưởng | Không | chỉ ghi nhận | C |
| 12 tháng lặp | luận tháng | đang ẩn | Không | giai đoạn sau | B |
| Lịch trước 1968 | `amLich` | có thể lệch lịch Việt Nam cũ; ảnh hưởng an sao | Có / chưa | đối chiếu lịch độc lập | C |
| Lưu niên đại vận | `tinhVan` (`ln`) | công thức chưa đối chiếu | Có / chưa | đối chiếu sách | C |
| Tháng nhuận | `lapGoc`, `QT.nhuan` | theo tùy chọn | Có / chưa | đối chiếu sách | C |
| Nguồn bảng `KHO, NHOM, DONG, C12, NET, BD, TAC, TN, CQ, NGANH, NHOM12` | các bộ luận | quyết định phần lớn câu chữ, chưa có nguồn | Có / chưa | gắn nguồn từng bảng | C |
| Lệnh cũ bị cắt (mục VI; mục 3.A) | không ở mã | có thể còn yêu cầu chưa biết | / chưa | xác nhận đã được thay thế | B, có |

### 14.4 Chưa làm
- Nhiệm vụ A: mới kiểm NaN/undefined, vị trí, Tràng Sinh; chưa rà kiểu từng trường.
- Nhiệm vụ C: chưa chuyển thêm hàm nào (`vietChuyenSau`, `vietLinhVuc`, `vietBanMenh`, `vietDaiVan` còn đọc `L.P`); chưa tạo bảng giáp chung.
- Nhiệm vụ D: chưa rà chất lượng 12 cung.
- Không thay đổi nội dung luận giải.

### 14.5 Cần ChatGPT duyệt
Các dòng nhóm B; nguyên văn P2; cách hiển thị căn cứ (đề xuất: mục gập "Căn cứ" dưới mỗi đoạn ở bài cung).

## 15. v2.13 theo Master Command V2.12
### 15.1 Đã làm
- `GIAP_CUNG` `{a,b,huong,noiDung,apDung}` và `giapCua(hàm)`: `luan12`, `phanTichCung`, `vietBanMenh` đọc từ bảng, giữ đúng cặp và thứ tự riêng. `apDung` là `{tên hàm: thứ tự}`; `noiDung` để null vì chưa có nội dung được duyệt. Hai cung giáp lấy từ `quanHe`.
- `vietDaiVan(L,ghi)`, `canCuDaiVan(L)`: căn cứ nền cho các dòng Hóa đại vận ở Mục IV (`phai:"tu-hoa"`, `chua_doi_chieu`, nguồn null). `bienDoi` ghi loại, sao, can, cung phát sinh, cung nhận, khoảng tuổi.
- Đổi số phiên bản ba chỗ. Không đổi câu chữ, giao diện, an sao.

**Đính chính mục 13 và 14.3:** danh sách 8 cặp trước đây ghi là giáp cung của `doan` thực ra là `BO` (bộ đôi trong tam phương tứ chính). Giáp cung chỉ có ở `luan12` (6 cặp), `phanTichCung` (5), `vietBanMenh` (1).

### 15.2 Kiểm tra kiểu dữ liệu (2.496 lá, 1.466.858 lượt kiểm, 0 lỗi)
| Trường | Quy tắc | null / rỗng |
|---|---|---|
| `menh`, `than`, `chi`, `iCung`, `can`, `cuc` | số nguyên trong miền (cung 0–11, can 0–9, cục 2–6) | không |
| `tenCung`, `trangSinh`, `tuyChon.*`, tên sao | chuỗi khác rỗng | không |
| `laThan`, `tuan`, `triet`, `tuHoa` (Phi Hóa) | boolean | không |
| `sang` | M, V, Đ, B, H | null khi không có bảng độ sáng |
| `chinhTinh`, `phuTinh`, `tuHoa` | mảng | được rỗng |
| `muon` | `{tuChi,sao[]}` khi vô chính diệu | null khi có chính tinh |
| `denChi`, `chiSao` | cung | null khi không tìm thấy sao |
| `daiVan`, `tieuVan` của `lopVan` | đối tượng | null khi ngoài phạm vi |
| căn cứ Mục II | `id`, `noiDung`, `canCu[]` đúng kiểu; `nguon.sach` null | `canCu` được rỗng |

Không tự điền giá trị mặc định. Không phát hiện lỗi nên không sửa dữ liệu; không ảnh hưởng bộ luận. Chưa kiểm: kiểu của `tuoi`, `nam` ngoài tính nguyên; dữ liệu cố ý làm hỏng trong lớp mới; ý nghĩa theo sách.

### 15.3 Kiểm thử
| Phép thử | Kết quả |
|---|---|
| v2.12 so v2.13, 2.496 lá: luận trọn đời, `phanTichCung` 12 cung | 0 khác |
| Căn cứ Mục IV: 89.856 bản ghi, mỗi dòng Hóa một bản ghi, khớp chữ, vị trí sao và `daiVanThu`; bật thu thập không đổi chữ; không ghi vào `L.P` | 0 lỗi |
| Căn cứ Mục II chạy lại (`cc13.js`) | xem 14.2; lượt này 0 lỗi |
| Golden; tự kiểm tra; an sao 1.440 lá; hồi quy v2.8; lớp dữ liệu; Hóa đại vận | ĐẠT |
| Trình duyệt v2.12 so v2.13, 390/768/1280px, có tùy chọn khác mặc định | 0/45 khác, 0 lỗi console, không undefined/NaN |
| `test_ui.js` chuyển Playwright (thay thế) ; dữ liệu lưu hỏng bản Playwright | ĐẠT; 6/6 |
| `test_tuvi.js` ca jsdom | TRƯỢT vì thiếu thư viện |
| `test_ui.js` gốc; điện thoại thật | CHƯA KIỂM |

### 15.4 Rà chất lượng 12 cung (mới một phần)
- **Khoảng tuổi:** bài cung nào cũng ghi "Chủ đề này nổi lên rõ trong khoảng X–Y tuổi"; 9.984/29.952 lượt cung (một phần ba) bắt đầu từ 80 tuổi trở lên, kể cả trên 110. Đề xuất bỏ câu này, hoặc chỉ nêu khi dưới 80. Đổi nội dung, chờ duyệt (nhóm B).
- Chín tiêu chí còn lại của nhiệm vụ D: chưa rà.

### 15.5 Chưa làm
- Căn cứ Mục I, Mục III, phần "vùng" của Mục IV.
- `vietChuyenSau`, `vietLinhVuc` chưa chuyển thêm; còn đọc `L.P`.
- Rà chất lượng 12 cung đầy đủ.

### 15.6 Tồn đọng (thay bảng 14.3 về cách trình bày; mô tả hành vi xem 14.3)
| Vấn đề | Nhóm | Ảnh hưởng | Căn cứ đủ? | Đã làm | Còn thiếu / đề xuất | Người quyết | Điều kiện tiếp tục |
|---|---|---|---|---|---|---|---|
| P2, Đắc địa, sao mượn | B | Cao | Đ nhận câu chung; sao mượn không qua P2; đổi câu luận | kiểm kê | chờ nguyên văn | ChatGPT và người dùng | có quyết định bằng văn bản |
| Ngưỡng đếm Mục I | B | Vừa | số dấu hiệu quyết định có nêu ý hay không | kiểm kê | thay bằng điều kiện nêu rõ | ChatGPT và người dùng | có quyết định bằng văn bản |
| Điểm `luanNam` | B | Thấp (đang ẩn) | đang ẩn, sẽ đổi kết luận khi mở | kiểm kê | bỏ điểm trước khi mở | ChatGPT và người dùng | có quyết định bằng văn bản |
| Đếm sao lưu nguyệt | B | Thấp (đang ẩn) | đang ẩn | kiểm kê | để sau | ChatGPT và người dùng | có quyết định bằng văn bản |
| Khoảng tuổi Mục I | B | Vừa | có hiện tuổi, trái yêu cầu cũ | kiểm kê | bỏ hoặc giữ | ChatGPT và người dùng | có quyết định bằng văn bản |
| Ba thang đánh giá | B | Vừa | cách gọi mức độ khác nhau | kiểm kê | chốt một cách diễn đạt | ChatGPT và người dùng | có quyết định bằng văn bản |
| Tuần/Triệt | B | Cao | bốn cách đọc đang chạy hoặc ẩn, một hàm chết | kiểm kê | gom sau khi có P2 | ChatGPT và người dùng | có quyết định bằng văn bản |
| Danh sách giáp | A (gom) | Vừa | khác cặp | v2.13 đã gom vào GIAP_CUNG | bảng `{a,b,huong,noiDung,apDung[]}` | ChatGPT và người dùng | có quyết định bằng văn bản |
| Nhị hợp | C | Thấp | không ảnh hưởng | kiểm kê | chỉ ghi nhận | người cung cấp nguồn, ChatGPT duyệt | có sách hoặc lịch đối chiếu độc lập |
| 12 tháng lặp | B | Thấp (đang ẩn) | đang ẩn | kiểm kê | giai đoạn sau | ChatGPT và người dùng | có quyết định bằng văn bản |
| Lịch trước 1968 | C | Cao | có thể lệch lịch Việt Nam cũ; ảnh hưởng an sao | kiểm kê | đối chiếu lịch độc lập | người cung cấp nguồn, ChatGPT duyệt | có sách hoặc lịch đối chiếu độc lập |
| Lưu niên đại vận | C | Vừa | công thức chưa đối chiếu | kiểm kê | đối chiếu sách | người cung cấp nguồn, ChatGPT duyệt | có sách hoặc lịch đối chiếu độc lập |
| Tháng nhuận | C | Cao | theo tùy chọn | kiểm kê | đối chiếu sách | người cung cấp nguồn, ChatGPT duyệt | có sách hoặc lịch đối chiếu độc lập |
| Nguồn bảng `KHO, NHOM, DONG, C12, NET, BD, TAC, TN, CQ, NGANH, NHOM12` | C | Cao | quyết định phần lớn câu chữ, chưa có nguồn | kiểm kê | gắn nguồn từng bảng | người cung cấp nguồn, ChatGPT duyệt | có sách hoặc lịch đối chiếu độc lập |
| Lệnh cũ bị cắt (mục VI; mục 3.A) | B | Chưa rõ | có thể còn yêu cầu chưa biết | kiểm kê | xác nhận đã được thay thế | ChatGPT và người dùng | có quyết định bằng văn bản |
| Khoảng tuổi trong bài cung (mới) | B | Vừa | Đủ để nhận thấy, chưa đủ để đổi | đo | bỏ hoặc giới hạn tuổi | ChatGPT và người dùng | có quyết định |

## 16. v2.14 theo Master Command V2.13.1
### Chặng 1: đã sửa
| Mục | Thay đổi |
|---|---|
| AUD-01 | `vietDaiVan` giữ mảng `{h,goc,html}`; không còn `split("</li>")` |
| AUD-02 | Tả Hữu giáp Mệnh trong `vietChuyenSau` đọc `GIAP_CUNG`; `can(r)` lấy hai cung từ `quanHe`, giữ danh sách lọc riêng. Đính chính mục 15.1: `vietChuyenSau` cũng xét giáp |
| AUD-03 | `hopLe` kiểm `gt, kt, qg, qn, qc, qm` theo đúng lựa chọn của ô chọn; `gio` đúng HH:MM; `ten` là chuỗi; `ns` trong min/max của ô ngày; `nam` (năm xem, không phải năm sinh) trong min/max của ô. Thiếu `kt, qg, qn, qc, qm, nam` vẫn nhận; thiếu `gt` bị từ chối |
| Căn cứ Mục IV | Thêm Hóa nguyên cục vào `canCu`, `bienDoi`; thêm `quanHeCung` cho Kỵ xung (can phát, cung phát, cung nhận, cung bị xung) |
| Nhãn P2 | `noiDung` Mục II bỏ nhãn bằng cùng mẫu `NHAN` của `luanDoi`; `quyTac.phuongAn` giữ "P2" |

AUD-04, AUD-05: giữ nguyên.
**Thay đổi hành vi có chủ ý:** bản ghi nhập hoặc đã lưu có giá trị không hợp lệ (kể cả `ten` là số, `gio` thừa ký tự, ngày sinh ngoài 1900–2099, trước đây được nhận) nay bị bỏ qua. Khi nhập có thông báo; dữ liệu đã lưu bị lọc khỏi danh sách, bản gốc vẫn theo cơ chế sao giữ sẵn có. Câu thông báo nhập đã đổi.

### Chặng 2: kiểm thử
| Phép thử | Kết quả |
|---|---|
| v2.13 so v2.14, 2.496 lá: luận trọn đời, 12 cung bấm | 0 khác |
| Căn cứ Mục IV, 89.856 bản ghi: Hóa nguyên cục khớp câu chữ (không thiếu, không thừa), Kỵ xung đúng | 0 lỗi |
| Căn cứ Mục II, 528.362 bản ghi: `noiDung` có trong luận trọn đời | 0 lệch (trước: 18.343) |
| Thêm `<li>` lồng vào câu (trong bộ nhớ) | 36 bản ghi, 0 lệch, không lỗi (v2.13: ném lỗi) |
| Nhập tệp sai trên Chromium, gồm `gt, qm, qg, qn, qc, kt` lạ; bản cũ tối thiểu; 1 đúng 1 sai | sai bị từ chối, đúng được giữ |
| Golden; tự kiểm tra; an sao 1.440 lá; hồi quy 2.496 lá so v2.8; lớp dữ liệu | ĐẠT |
| Trình duyệt v2.13 so v2.14, 390/768/1280px | 0/45 khác, 0 lỗi console |
| `test_ui.js` chuyển Playwright; dữ liệu lưu hỏng bản Playwright | ĐẠT; 6/6 |
| `test_tuvi.js` ca jsdom; `test_ui.js` gốc; điện thoại thật | TRƯỢT (thiếu thư viện); CHƯA CHẠY; CHƯA KIỂM |
Chưa chạy lại riêng: bộ kiểm kiểu 1.466.858 lượt (`k.js`).

### Chặng 3: nhiệm vụ Giai đoạn 1 còn lại
| Loại | Nhiệm vụ |
|---|---|
| Làm được ngay | Căn cứ Mục I, III, phần "vùng" Mục IV; chuyển `vietChuyenSau`, `vietLinhVuc` sang lớp dữ liệu; rà kiểu trường còn lại |
| Cần kiểm chứng thêm | 9 tiêu chí chất lượng 12 cung; Tràng Sinh và độ sáng theo sách; điện thoại thật; bộ test gốc |
| Chờ phê duyệt | Khoảng tuổi (AUD-04: tuổi tới 125, Mục IV chỉ 9 đại vận), P2/Đ/sao mượn, ngưỡng đếm, thang đánh giá, `luanNam`, hợp nhất Tuần/Triệt và giáp |
| Thiếu nguồn | Nhị hợp, lịch trước 1968, lưu niên đại vận, tháng nhuận, nguồn các bảng quy tắc |
Bảng chi tiết từng tồn đọng: mục 15.6.

Đề xuất tiếp: căn cứ phần "vùng" Mục IV, rồi Mục III.

## 17. v2.15 (Master Task V2.14 → V2.15)
### Lỗi cũ đã sửa
**Lỗi do v2.14 gây ra (đã tái hiện):** nút Lưu không kiểm dữ liệu, danh sách đã lưu lại lọc theo miền 1900–2099, nên lá sinh 1899 hoặc năm xem 2100 lưu xong biến mất, không báo. v2.15: nút Lưu kiểm `hopLe` và báo nếu từ chối; dữ liệu đã lưu không bị ẩn vì miền `ns`, `nam`; nhập tệp vẫn kiểm miền.

### AUD-03: quy tắc trường và nguồn giá trị
| Trường | Thiếu | Giá trị hợp lệ lấy từ | Lý do |
|---|---|---|---|
| `ns`, `gio` | từ chối | định dạng; min/max ô ngày (chỉ khi nhập, lưu mới) | bắt buộc để lập lá số |
| `gt` | từ chối | lựa chọn ô `gt` | thiếu thì ứng dụng tính như nữ mà không báo |
| `ten` | đã lưu: nhận; nhập: từ chối | chuỗi | điều kiện nhập có từ trước |
| `kt`, `qg`, `qn`, `qc`, `qm` | nhận | lựa chọn thực của ô chọn | `kho.onchange` có mặc định (`qg`…`qm`) hoặc giữ giá trị đang chọn (`kt`) |
| `nam` | nhận | min/max ô năm xem (chỉ khi nhập, lưu mới) | giữ năm đang nhập |

Rủi ro còn lại: chưa có mã của bản rất cũ để xác nhận mọi bản đều lưu `gt` (nút Lưu từ v2.5 đến nay có lưu: chưa kiểm riêng từng bản). Bản ghi ngoài miền đã lưu từ trước nay hiện lại, nhưng xuất rồi nhập lại sẽ bị từ chối (chờ quyết định). Khóa sao giữ `-loi` chỉ giữ một bản, lần sau có mục hỏng sẽ ghi đè.

### Công việc mới: căn cứ phần "vùng" Mục IV
Sinh tại hàm `vung` trong `vietDaiVan`. Công việc, Tài chính, Tình cảm chỉ có khi đại vận kết thúc từ 16 tuổi; Gia đình luôn xét.
| `quyTac.id` | Mẫu câu | Điều kiện | Căn cứ | Số bản ghi |
|---|---|---|---|---|
| `DV.VUNG.QUA` | vận đi qua R, thuận/cản | cung vận là cung R | sao mà `moTaYT` thực sự dùng (chính tinh M, V, Đ, H; phụ tinh trong `NHOM12`) | 12.236 |
| `DV.VUNG.XUNG` | cung vận xung chiếu R | đối cung vận là R | quan hệ cung, `canCu` rỗng | 12.724 |
| `DV.VUNG.HOA` | Hóa X vào R | sao chịu Hóa đại vận ở R | sao, vị trí, Hóa đại vận | 50.275 |
| `DV.VUNG.KY` | Kỵ xung R | Kỵ ở đối cung R | sao Kỵ, cung phát, cung nhận, cung bị xung | 12.523 |

Mọi quy tắc `chua_doi_chieu`, nguồn null: đúng kỹ thuật (dữ liệu mã dùng), chưa xác minh theo Tử Vi. `huong` để null. Bản ghi vùng phân biệt bằng trường `vung`; bản ghi dòng Hóa (`DV.HOA`) không đổi.

### Kiểm thử
| Phép thử | Kết quả |
|---|---|
| v2.14 so v2.15, 2.496 lá: luận trọn đời, 12 cung | ĐẠT, 0 khác |
| Ghép bản ghi vùng so 51.276 dòng hiển thị; sao đúng vị trí; sao của QUA khớp `moTaYT`; quan hệ; mã không trùng; không ghi `L.P`; `DV.HOA` không đổi | ĐẠT, 0 lỗi |
| Lưu lá sinh 1899, năm xem 2100; bản ghi cũ ngoài miền | ĐẠT (từ chối có báo; bản cũ hiện lại) |
| Nhập 28 tệp bất thường và hợp lệ (Chromium) | ĐẠT |
| Golden; tự kiểm tra 9/9; an sao 1.440 lá; hồi quy 2.496 lá so v2.8; lớp dữ liệu; Hóa đại vận | ĐẠT |
| `test_ui.js` chuyển Playwright (thay thế); dữ liệu lưu hỏng bản Playwright | ĐẠT; 6/6 |
| v2.14 so v2.15 trình duyệt 390/768/1280px | ĐẠT, 0/45 khác, 0 lỗi console |
| `test_tuvi.js` ca jsdom | KHÔNG ĐẠT (thiếu thư viện) |
| `test_ui.js` gốc; điện thoại thật; bộ kiểm kiểu `k.js`, căn cứ Mục II | CHƯA CHẠY |

### Đang dở / chưa làm
Căn cứ Mục III, Mục I; chuyển `vietChuyenSau`, `vietLinhVuc` sang lớp dữ liệu; rà kiểu còn lại; chất lượng 12 cung. Chưa bắt đầu code các mục này.
### Đã được phê duyệt
Theo mục 2 và 16; không có quyết định mới. Chờ quyết định và thiếu nguồn: mục 15.6 và 16 (khoảng tuổi, P2, ngưỡng đếm, thang đánh giá, `luanNam`, Tuần/Triệt, giáp, Nhị hợp, lịch cũ, nguồn bảng).
### Phiên tiếp theo
1. Căn cứ Mục III (`vietLinhVuc`), đối chiếu từng dòng như trên. 2. Mục I. 3. Chuyển lớp dữ liệu.
Ghi chú môi trường: các script kiểm nằm ở thư mục tạm, không bàn giao; bộ gốc: `test_tuvi.js`, `test_ui.js`, `golden_19941224.json`.

## 18. v2.16 (Master Task V2.15 → V2.16)
### Lỗi cũ
- **Khóa `-loi` bị ghi đè (đã sửa):** bản hỏng khác nội dung được giữ thêm ở `tuvi-laso-loi-<thời điểm>`; nội dung đã có thì không chép lại. Khóa cũ và định dạng dữ liệu không đổi. Chưa giới hạn số bản; nếu bộ nhớ trình duyệt đầy thì việc sao giữ thất bại như trước.
- **Xuất rồi nhập lại bản ghi ngoài miền (chưa đổi, cần duyệt):** bản đang lưu không mất khi nhập (nhập chỉ gộp thêm), nhưng chuyển sang máy khác thì bản ngoài miền bị từ chối, có thông báo. Phương án: (a) nhập chấp nhận ngoài miền như dữ liệu đã lưu, tương thích hơn; (b) giữ nguyên. Đề xuất (a).

### Căn cứ Mục III (`vietLinhVuc(L,ghi)`, `canCuLinhVuc(L)`)
Trường: `id, muc, linhVuc (1–5), cung, chi, noiDung, dieuKien, canCu, bienDoi, loai, quyTac, nguon`. Mọi quy tắc `chua_doi_chieu`, nguồn null. Không hiển thị.
| `quyTac.id` | Chữ | Điều kiện / dữ liệu | Căn cứ |
|---|---|---|---|
| `III.YT` | "Cung (thuận; cản)" | `moTaYT` tại cung, không tính sao mượn | sao mà `moTaYT` dùng |
| `III.GHI` 1 | nét tính | Mệnh có hay không có chính tinh | chính tinh Mệnh |
| `III.VAN_TINH` | văn tinh hội Mệnh | Xương, Khúc, Khôi, Việt, Hóa Khoa ở tam phương tứ chính | sao tìm được, quan hệ; không có thì rỗng |
| `III.TU_DUY`, `III.GOI` 2 | lối tư duy, gợi ý | cờ `NET[n][3]` của chính tinh Mệnh hoặc mượn | chính tinh, ghi rõ mượn |
| `III.GHI` 4 | Điền có Lộc hay không | Hóa Lộc, Lộc Tồn tại Điền | sao Lộc |
| `III.GHI` 5 | các đại vận sau | `moTaYT` 4 cung đại vận | sao, lớp đại vận (sao nguyên cục tại cung vận) |
| `III.GHI` 3, `III.GOI` còn lại | câu cố định | không dùng dữ liệu | rỗng, `loai:"co_dinh"` |

Câu "Chưa đủ căn cứ để xếp hạng chung" không tạo bản ghi. Biến `tuChu, so, lo, ky, giup` và các mảng ba bậc được tính nhưng không hiển thị nên không ghi.

### Phát hiện mới (chưa sửa, đổi nội dung nên cần duyệt)
Khi Thân cư Mệnh hoặc cư Phúc Đức, mục 1 và 5 của Mục III liệt kê lặp một cung hai lần (ví dụ "Mệnh (...); Mệnh (...)"). Đề xuất bỏ lần lặp.

### Kiểm thử
| Phép thử | Kết quả |
|---|---|
| v2.15 so v2.16, 2.496 lá: luận trọn đời, 12 cung, căn cứ Mục IV | ĐẠT, 0 khác |
| Mục III: 64.896 bản ghi ghép lại đúng ba đoạn của từng mục; sao đúng vị trí; mã không trùng; bật thu thập không đổi chữ; không ghi `L.P` | ĐẠT, 0 lỗi; mọi nhánh điều kiện đều có lá kích hoạt |
| Bộ kiểm kiểu `k.js` (1.466.858 lượt) | ĐẠT, tái lập |
| Căn cứ Mục II (528.362) | ĐẠT, tái lập |
| Golden; tự kiểm tra; an sao 1.440 lá; hồi quy 2.496 lá so v2.8 | ĐẠT |
| Lưu, nhập, xuất, xóa (`test_ui.js` chuyển Playwright, thay thế); lưu lá ngoài miền; giữ nhiều bản lỗi | ĐẠT |
| Dữ liệu lưu hỏng bản Playwright | 6/6 |
| v2.15 so v2.16, 390/768/1280px | ĐẠT, 0/45 khác, 0 lỗi console |
| `test_tuvi.js` ca jsdom | KHÔNG ĐẠT: thiếu module; đã thử `npm i`, không cài được (không có mạng) |
| `test_ui.js` gốc (puppeteer) | CHƯA CHẠY, cùng lý do |
| Điện thoại thật; 28 ca nhập bất thường của v2.15 | CHƯA CHẠY |

Hai script tạm được chỉnh giả định cho đúng thiết kế đã đổi: `k.js` chỉ tính bản ghi `DV.HOA` (bỏ bản ghi vùng); kiểm Mục II so sau khi bỏ nhãn P2. Bộ gốc không sửa. Giới hạn mẫu: chỉ 4 giờ sinh (0, 9, 17, 23), nên vị trí Thân không đủ đa dạng.

### Chưa làm
- Căn cứ Mục I (`vietChuyenSau`): chưa kiểm kê, chưa code.
- Chuyển `vietLinhVuc`, `vietChuyenSau` sang lớp dữ liệu chung: chưa làm thêm.
- Chất lượng 12 cung.

### Chờ phê duyệt
Như mục 17, cộng: chính sách nhập bản ngoài miền; câu lặp cung ở Mục III.

### Phiên tiếp theo
1. Kiểm kê và căn cứ Mục I. 2. Chuyển lớp dữ liệu. 3. Thêm giờ sinh vào mẫu hồi quy.

## 19. v2.26 (Claude B tiếp quản theo Master Command, nền v2.25)
SHA-256 TuVi_v2_26.html: 931050aca9477ede4c5b825d5ec4c8877d708a9b0a949e301fbcc40a98f481f6
Trạng thái: CHƯA đề xuất READY FOR CHATGPT ACCEPTANCE.

### Đã sửa
- Mục III không còn lặp một cung khi Thân cư Mệnh/Phúc Đức (cả chữ hiển thị và bản ghi căn cứ).
- In: bảng kiểm tra 12 cung bị cắt cột bên phải; đã sửa bằng CSS in.
- Số phiên bản. Không đổi thuật toán an sao, lịch, giao diện màn hình.

### Kiểm thử trên v2.26
- golden/run.js phương án A: 518.400 lá, 0 lệch. dacbiet.js 25/25 (chạy trước khi sửa CSS in).
- golden/ui.py: 45/45, gồm 07/05/2054 và 09/04/2062 (điện thoại chỉ là giả lập).
- In A4 (Chromium, 1 lá mẫu 24/12/1994 00:00): đã xem trang 1-2 trước sửa, trang 2 sau sửa; trang 3-4 chưa xem.
- golden/lich.py: CHƯA CHẠY (thiếu module ephem, không có mạng). test_tuvi.js, test_ui.js: không có trong bộ bàn giao.

### Kiểm chứng độc lập Golden: CHƯA THỰC HIỆN
Phiên B không lập golden, nhưng không có sách Tân Biên nên không thể dựng đáp án độc lập; B cũng đã thấy một phần run.js và kết quả chạy. B và A có thể cùng mô hình. Đề xuất: người kiểm chứng khác, hoặc phiên mới chỉ nhận ảnh trang sách và quyết định dự án.

### Chưa làm
- Rà quy tắc an sao đối chiếu sách (thiếu sách), sao ngoài phạm vi golden, Tứ Hóa/miếu hãm độc lập.
- Rà luận giải (tổng quan, cung, tổ hợp, vận), căn cứ Mục I, chuyển lớp dữ liệu, chất lượng 12 cung.

### Ghi nhận để quyết định / làm sau
- Bản in không gồm phần luận giải (CSS ẩn #luan có chủ ý): cần ChatGPT quyết có in luận không.
- Nhãn "Tuần - Triệt" che một phần tên cung giáp ranh (giao diện, để giai đoạn bố cục).
- Các mục chờ duyệt ở mục 17, 18 và các quy ước PROVISIONAL giữ nguyên.

## 20. PROJECT_STATE v2.27 (HTML giữ nguyên v2.26)
SHA-256 TuVi_v2_26.html: 931050aca9477ede4c5b825d5ec4c8877d708a9b0a949e301fbcc40a98f481f6
Trạng thái: CHƯA đủ điều kiện đề xuất nghiệm thu Chặng 2.

### Quyết định đã chốt (giữ nguyên)
Hỏa/Linh Hợi-Mão-Mùi khởi Dậu/Tuất; Lưu Hà Tân tại Mão; Hóa Quyền Tân tại Thái Dương (bảng tr.14 ghi Thiên Lương); Thiên Mã/Thiếu Dương tr.275 không nhân đôi; Kim tứ cục tr.8 là lỗi in; giữ sao Suy; các mục PROVISIONAL giữ nguyên.

### Đã đọc
PDF tr.6-19 và 272-275 (tr.1, 276, 277 đã xem ảnh). Phần luận giải chưa đọc.

### Lá số mẫu tr.272-275 (la.py, ss.js): so tên sao theo cung, gồm vòng Tràng Sinh, loại Tứ Hóa
| Trang | Dữ liệu (âm lịch) | Khớp nguyên chữ |
|---|---|---|
| 272 | Quý Sửu 23/9 Dần, nam | 105/109 |
| 273 | Tân Mão 6/6 Mão, nam | 105/109 |
| 274 | Giáp Thìn 10/9 Ngọ, nữ | 104/109 |
| 275 | Tân Mùi 30/11 Dần, nam | 104/109 |

18 mục không khớp nguyên chữ: 16 do cách viết/lỗi đánh máy (Tả Phù, Lưu Niên, Thiên Riêu, Quan Phù, Phong Cao, Quốc Ân, Linh Linh); 2 là Lưu Hà tr.273, 275 (quyết định dự án). Chưa thấy lỗi ứng dụng trong phạm vi so.
- Cục khớp; tên cung đối được theo Mệnh do app tính.
- Tr.275 sách có thêm Thiên Mã, Thiếu Dương lặp.
- Tr.272 nhãn địa chi in xoay 180 độ so với cách tính; Tuần, Triệt khớp khi xoay lại (xem bằng mắt).
- Tr.273, 275 (tuổi Tân): Hóa Quyền nằm cùng cung app (Thái Dương) theo phép so loại Hóa; nên mở ảnh xác nhận.
- Chưa so: miếu/hãm, Tuần/Triệt tr.273-275, âm lịch và đại vận in trên lá.

### Bản in (lá 24/12/1994 00:00, A4, Chromium, đã xem đủ 4 trang)
Không thấy cột bị cắt. Còn: tiêu đề "Tự kiểm tra bộ máy" rơi cuối tr.3; nút "Chạy tự kiểm tra" bị in ở tr.4; nhãn Tuần-Triệt che tên cung Tử Tức; #luan ẩn; bản in có bảng "Phi Hóa theo can cung" (cần đối chiếu với định hướng không dùng Phi Hóa Bắc phái). Mới in 1 lá.

### Chưa làm
Bảng trạng thái từng sao (quy tắc, code, trang); phần sao còn lại theo tr.9-13; kiểm luận giải Mục I, 12 cung, tổ hợp, vận; Golden độc lập (người lập phép so đã xem golden); lich.py (thiếu ephem).

### Bước tiếp
1. Lập bảng từng sao. 2. Đọc phần luận giải, bắt đầu Mệnh, Quan Lộc, Phu Thê. 3. Sửa 2 lỗi in trang 3-4. 4. Golden độc lập do người chưa xem code.

## 21. PROJECT_STATE v2.28, HTML v2.27
SHA-256 TuVi_v2_27.html: 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d
Trạng thái: KHÔNG đề xuất nghiệm thu Chặng 2.

### Đã xong, có bằng chứng
- In: bỏ Phi Hóa, tiêu đề và nút tự kiểm tra khỏi bản in; nhãn Tuần-Triệt không còn che tên cung. PDF 3 trang, đã xem đủ (1 lá). Màn hình không đổi (ngoài số phiên bản).
- Tam phương tứ chính (tp.js): dữ liệu và câu "Căn cứ" (tên cung, địa chi, chính tinh), 20.736 lượt, 0 lệch.
- Hồi quy v2.27: golden 518.400 lá 0 lệch (không độc lập); dacbiet 25/25; ui 45/45.

### Làm một phần
- bang_sao.csv: 111 dòng. Cột dòng code tự tìm theo tên, chưa rà tay. "4 lá mẫu + golden" chưa phải đối chiếu toàn miền.
- Tam phương: các chỗ dùng quan hệ trong code (xet, Tam Không, VAN_TINH, hoi, truc) mới đọc lướt công thức +4/+6/+8; chưa kiểm từng câu luận, chưa kiểm phụ tinh trong câu Căn cứ.

### Chưa làm
Miếu/vượng/đắc/bình/hãm; luận giải (12 cung, tổ hợp, tổng quan, vận); phần luận giải vẫn không in.

### Không kiểm được
lich.py: thiếu ephem, pip không tải được. Golden độc lập: cần người chưa xem code và kết quả.

### Cách chạy (cùng thư mục)
node book.js TuVi_v2_27.html ; node tp.js TuVi_v2_27.html ; la.py rồi node ss.js (ss.js đang cố định TuVi_v2_26.html; cần PDF sách tại đường dẫn ghi trong la.py).

## 22. PROJECT_STATE v2.29: kiểm chứng an sao (HTML giữ v2.27, không sửa)
### Kết quả (kiem_chung_an_sao/ket_qua.csv, từng sao)
134 tên sao app đặt: PASS 103; PASS CÓ ĐIỀU KIỆN 17; CHƯA ĐỦ CĂN CỨ 14; FAIL 0; CHƯA KIỂM TRA 0. bang_sao.csv cũ (111 dòng) thiếu các sao lưu và đại vận; nay thay bằng ket_qua.csv.
- Điều kiện (17): 6 sao hệ Tử Vi (Kim tứ cục ngày 21, 24); Suy và 6 sao sau Suy; Hỏa, Linh; Lưu Hà; Hóa Quyền (Tân).
- Chưa đủ căn cứ (14): L.Hồng Loan, L.Thiên Hỷ, L.Thiên Khôi, L.Thiên Việt, L.Đào Hoa, L.Kiếp Sát, L.Hóa x4, ĐV Hóa x4. Sách tr.267 chỉ kê 9 sao lưu. Chưa rà toàn sách; cần ChatGPT quyết giữ, ghi nguồn khác hay bỏ.
### Phạm vi và phương pháp
- Sao gốc: 60 năm x 12 tháng x 30 ngày x 12 giờ x nam/nữ = 518.400 tổ hợp âm lịch; gồm đủ tháng 1/12, ngày 1/30, giờ Tý/Hợi, mọi Can Chi.
- Sao lưu (9 sao có sách): sinh 1964-1973, tuổi 1-80, nam/nữ. 14 sao còn lại chỉ kiểm kê, không kiểm vị trí.
- Không gồm đổi dương lịch sang âm lịch, giờ 23h, tháng nhuận (PROVISIONAL).
- Công thức trong kiem.js viết lại từ sách, không đọc tanbien.json. Người viết đã xem code và golden: KHÔNG phải kiểm chứng độc lập.
- Lần chạy đầu báo lệch Tam Thai, Bát Tọa, Ân Quang, Thiên Quý do công thức kiểm sai một ngày; đã sửa công thức kiểm, không sửa app.
- Dòng code trong bảng ghi theo đọc tay đoạn 162-215; cần người khác rà lại.
### Công cụ
- node kiem.js ../TuVi_v2_27.html ket_qua.csv (Node; khoảng 1 phút).
- python3 la.py <sách.pdf> (cần pdfplumber), rồi node ss.js <app.html> (cần book.js, la.json). tp.js, book.js nhận đường dẫn HTML.
- lich.py: dùng ephem cho điểm sóc (next_new_moon) và kinh độ Mặt Trời; chưa chạy được (pip không tải được). Lịch CHƯA được kiểm ở đợt này. Phương án: chạy trên máy có ephem, hoặc viết lại hai hàm thiên văn.
### Sai lệch tài liệu đã biết
Giữ nguyên mọi quyết định ở mục 20. SHA-256: xem SHA256.txt.

## 23. PROJECT_STATE v2.30: nghiên cứu lịch âm (HTML giữ v2.27, không sửa)
- Hồ sơ trong lich_am/. Chạy: node so_sanh.js <app.html> (chỉ cần Node).
- 1968–2027: app khớp bộ tính Meeus mọi ngày (PASS CÓ ĐIỀU KIỆN). FAIL: 2072-12, 2085-10 (theo số JPL do Qelunai công bố). CHƯA ĐỦ CĂN CỨ: 2077-11.
- Chờ ChatGPT duyệt: bảng ngoại lệ mùng 1; vấn đề UTC+8 miền Nam 1968–1975; đã đọc (chỉ đọc) trang công khai github.com theo danh sách nguồn bắt buộc, dù mục XII.9 cấm thao tác GitHub; không đụng kho của dự án.

## 24. PROJECT_STATE v2.31: quyết định thu hẹp phạm vi và phương án 14 sao vận (HTML giữ v2.27)
### 24.1 Đã đóng hoặc hoãn (chủ dự án chốt 01/01/2027)
Đóng: UTC+8 miền Nam trước 1975 (cố định UTC+7); lệch lịch 2072/2077/2085 (không vá, vẫn là giới hạn đã biết); kiểm sâu lịch sau 2059; bảng 14 chính tinh; nghiên cứu app khác; kiểm toán lặp khi không có bằng chứng mới. Hoãn: giao diện điện thoại, thiết kế lại web, bản in/PDF đầy đủ luận giải.

### 24.2 14 sao vận: PHƯƠNG ÁN ĐỀ XUẤT, CHƯA PHÊ DUYỆT
Bốn sao theo Chi năm lưu niên
| Chi năm | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L.Hồng Loan | Mão | Dần | Sửu | Tý | Hợi | Tuất | Dậu | Thân | Mùi | Ngọ | Tỵ | Thìn |
| L.Thiên Hỷ | Dậu | Thân | Mùi | Ngọ | Tỵ | Thìn | Mão | Dần | Sửu | Tý | Hợi | Tuất |
| L.Đào Hoa | Dậu | Ngọ | Mão | Tý | Dậu | Ngọ | Mão | Tý | Dậu | Ngọ | Mão | Tý |
| L.Kiếp Sát | Tỵ | Dần | Hợi | Thân | Tỵ | Dần | Hợi | Thân | Tỵ | Dần | Hợi | Thân |

Khôi, Việt theo khẩu quyết Toàn Thư (甲戊庚牛羊, 乙己鼠猴鄉, 丙丁豬雞位, 壬癸兔蛇藏, 六辛逢馬虎)
| Can | Giáp, Mậu, Canh | Ất, Kỷ | Bính, Đinh | Tân | Nhâm, Quý |
|---|---|---|---|---|---|
| L.Thiên Khôi | Sửu | Tý | Hợi | Ngọ | Mão |
| L.Thiên Việt | Mùi | Thân | Dậu | Dần | Tỵ |
Dị bản: Canh đi với Tân (Ngọ, Dần) là bảng Tân Biên tr.11, app đang dùng. Dị bản Mậu, Đinh, Nhâm, Quý: nội dung nghiên cứu chưa được gửi kèm, CHỜ BỔ SUNG.

Tứ Hóa (dùng cho Lưu niên theo can năm; Đại vận theo can cung Đại vận)
| Can | Lộc | Quyền | Khoa | Kỵ |
|---|---|---|---|---|
| Giáp | Liêm Trinh | Phá Quân | Vũ Khúc | Thái Dương |
| Ất | Thiên Cơ | Thiên Lương | Tử Vi | Thái Âm |
| Bính | Thiên Đồng | Thiên Cơ | Văn Xương | Liêm Trinh |
| Đinh | Thái Âm | Thiên Đồng | Thiên Cơ | Cự Môn |
| Mậu | Tham Lang | Thái Âm | Hữu Bật | Thiên Cơ |
| Kỷ | Vũ Khúc | Tham Lang | Thiên Lương | Văn Khúc |
| Canh | Thái Dương | Vũ Khúc | Thái Âm | Thiên Đồng |
| Tân | Cự Môn | Thái Dương | Văn Khúc | Văn Xương |
| Nhâm | Thiên Lương | Tử Vi | Tả Phụ | Vũ Khúc |
| Quý | Phá Quân | Cự Môn | Thái Âm | Tham Lang |
Dị bản: Canh: Khoa Thiên Đồng, Kỵ Thái Âm (app có lựa chọn), hoặc Khoa Thiên Phủ; Nhâm: Khoa Thiên Phủ; Mậu: Khoa Thái Dương (app có lựa chọn).

Nguồn gốc bảng: phần tôi ghi thêm (bảng cụ thể, dị bản) lấy từ hiểu biết sẵn có, CHƯA đối chiếu nguyên văn; tra cứu nhanh không ra đoạn khẩu quyết. Cần đính kèm tài liệu của đợt nghiên cứu.

### 24.3 So chỉ đọc với app v2.27 (k/vd.js, năm xem 1990-2049; không phải nghiệm thu)
- Hồng Loan, Thiên Hỷ, Đào Hoa, Kiếp Sát lưu: trùng phương án mọi năm.
- Khôi, Việt lưu: chỉ khác ở can Canh (app Ngọ/Dần; phương án Sửu/Mùi).
- Tứ Hóa: bảng HOA trong code (dòng 167) trùng bảng trên ở bản mặc định đọc được; chưa kiểm vị trí sao Hóa lưu và đại vận.

### 24.4 Cần quyết trước khi phê duyệt
1. Khôi/Việt can Canh: theo Toàn Thư sẽ khác sao gốc (Tân Biên) trong cùng lá số.
2. Tứ Hóa đại vận lấy can cung là thao tác phi hóa; cần ghi rõ có phải ngoại lệ của quy định không dùng Phi Hóa Bắc phái làm căn cứ.

## 25. PROJECT_STATE v2.32: hai quyết định chính thức (HTML giữ v2.27, không sửa)
### Bảng quy tắc đã chốt (bổ sung; thay cho 24.4 và phần Khôi Việt đề xuất ở 24.2)
| Quy tắc | Đầu vào | Nội dung | Đối chiếu code v2.27 |
|---|---|---|---|
| Thiên Khôi, Việt gốc | can năm sinh | Tân Biên tr.11; Canh: Ngọ, Dần | 1.080 lượt, 0 lệch |
| L.Thiên Khôi, Việt | can năm đang xét | chung bảng với sao gốc | 21.120 lượt, 0 lệch |
| Đại Vận Tứ Hóa | can cung Đại Vận | tra bảng Tứ Hóa của dự án, gắn vào cung có sao gốc | 19.800 lượt, 0 lệch; trước Đại Vận đầu không gắn (1.320 lượt) |
| Lưu Niên Tứ Hóa (phân biệt) | can năm đang xét | | 21.120 lượt, 0 lệch |

Bảng can: Giáp/Mậu Sửu-Mùi; Ất/Kỷ Tý-Thân; Bính/Đinh Hợi-Dậu; Canh/Tân Ngọ-Dần; Nhâm/Quý Mão-Tỵ (Khôi-Việt). Toàn Thư và dị bản: chỉ tham khảo.
Ngoại lệ phi hóa CHỈ gồm lấy can Đại Vận tra Tứ Hóa. Không gồm phi hóa giữa các cung, tự hóa, nhập xuất.

Phạm vi kiểm (k/qd.js): sinh 1968-2027, tháng 1/6/12, giờ 3 mốc, nam/nữ, tuổi 1-80 (lấy mẫu; đủ từng tuổi ở một phần). Kỳ vọng dùng bảng HOA của app (Tân Quyền Thái Dương).

### Trạng thái 14 sao vận
Đã chốt: 6 (L.Khôi, L.Việt, 4 ĐV Hóa). Chờ duyệt: L.Hồng Loan, L.Thiên Hỷ, L.Đào Hoa, L.Kiếp Sát. Chờ xác nhận bảng: 4 L.Hóa (đầu vào can năm đã nêu). ket_qua.csv của đợt trước chưa được xuất lại.

### Ghi nhận, không sửa
Code v2.27 vẫn có phần Phi Hóa tham khảo trên màn hình: bảng "Phi Hóa theo can cung" (gồm tự hóa; đã loại khỏi bản in) và câu tham khảo trong phần luận, có ghi không tính vào thuận/cản.

## 26. PROJECT_STATE v2.33: phê duyệt 8 sao vận (HTML giữ v2.27)
### ĐÃ CHỐT (ChatGPT xác nhận, 01/01/2027)
| Sao | Quy ước dự án | Đối chiếu v2.27 |
|---|---|---|
| L.Hồng Loan | khởi Mão tại năm Tý, đếm nghịch theo chi năm xem | trùng |
| L.Thiên Hỷ | đối cung L.Hồng Loan | trùng |
| L.Đào Hoa | tam hợp chi năm xem: Thân Tý Thìn-Dậu; Tỵ Dậu Sửu-Ngọ; Dần Ngọ Tuất-Mão; Hợi Mão Mùi-Tý | trùng |
| L.Kiếp Sát | tương tự: Tỵ; Dần; Hợi; Thân | trùng |
| L.Hóa Lộc, Quyền, Khoa, Kỵ | can năm xem, bảng Tứ Hóa chung của dự án, gắn vào vị trí sao trên lá số gốc; Tân Quyền Thái Dương | 21.120 lượt, 0 lệch |

Đại Vận Tứ Hóa: can cung Đại Vận, cùng bảng. Cả hai không đồng nhất với Phi Hóa theo can cung.
Đây là quy ước của dự án, không phải quy tắc thống nhất của mọi trường phái. Dị bản ở mục 24.2 chỉ để tham khảo.

### Tổng trạng thái an sao (ket_qua_v2.csv, thay ket_qua.csv về trạng thái)
134 tên: PASS 103; PASS CÓ ĐIỀU KIỆN 31; FAIL 0; CHƯA ĐỦ CĂN CỨ 0. Không còn sao chờ quyết định.
Còn giới hạn: chưa có kiểm chứng độc lập; miếu/vượng/hãm chưa kiểm riêng; dòng code trong bảng chưa được người khác rà.

## 27. PROJECT_STATE v2.34: bảng độ sáng 14 chính tinh (HTML giữ v2.27)
- Chỉ thị: Tân Biên là nguồn nền duy nhất, hệ 5 cấp, kết thúc tìm tài liệu mở rộng.
- Đã lập: do_sang/DAC_TA_DO_SANG.md, do_sang.csv. Sách tr.33-38: 168/168 ô một cấp; app trùng 168/168.
- Lá số mẫu: 54/56; Vũ Khúc tại Tý và Phá Quân tại Mùi: dùng Vượng theo mục quy tắc (đề xuất quyết định dự án).
- Trạng thái: CHỜ ChatGPT PHÊ DUYỆT. Miếu/hãm phụ tinh ngoài phạm vi đợt này.

## 28. PROJECT_STATE v2.35: ĐỘ SÁNG 14 CHÍNH TINH ĐÃ CHỐT (HTML giữ v2.27)
- ChatGPT phê duyệt bảng 14 x 12 = 168 vị trí (do_sang/do_sang.csv), nguồn Tân Biên tr.33-38.
- Quy ước chính thức: mục quy tắc từng sao ưu tiên hơn ký hiệu trên lá số mẫu. Vũ Khúc tại Tý: Vượng. Phá Quân tại Mùi: Vượng.
- Đối chiếu: app v2.27 trùng 168/168; lá số mẫu 54/56.
- Giới hạn: chưa có người thứ hai đọc lại toàn bộ bảng.
- Không tìm thêm dị bản/tài liệu độ sáng, trừ khi kiểm thử phát hiện lỗi cụ thể. Không sửa code. Thay cho trạng thái "chờ phê duyệt" ở mục 27.

## 29. PROJECT_STATE v2.36: MASTER A-03, Mục 1 tam phương tứ chính (HTML giữ v2.27, không sửa)
SHA-256 TuVi_v2_27.html: 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d (khớp mục 21)
Đề xuất: Mục 1 ĐẠT, chờ ChatGPT nghiệm thu. Không đổi trạng thái chung của Chặng 2. Không dùng GitHub.

### Cơ chế
- Định nghĩa: `quanHe(c)` (xung = c+6, tam hợp = c+4, c+8); `tuChinh(c)` = [bản cung, xung, tam, tam]. c là địa chi, Tý = 0. Tên cung = CUNG[(c - Mệnh) mod 12]. Quan hệ tính lại theo từng lá, không lưu trong lá số.
- Dùng qua `quanHe`/`tuChinh`: xet, canCu, duLieuCung, chinhCung, gocNhin, phanTichCung (xung), tamKhongHoiHop, luan12, vietChuyenSau, vietBanMenh, vietLinhVuc (VAN_TINH), vietDaiVan (Kỵ xung).
- Tự viết lại độ lệch (đọc mã: đúng): phanTichCung (+4,+8), vietLinhVuc.hoi, vietTaiChinh.truc, vietChuyenSau (câu Căn cứ, ghi quanHe, cung H4), luan12 (vai trò theo chỉ số cung [6,4,8]).
- Giao diện: hàm `xem(c)` tô [c, c+4, c+8, c+6]; lập lá mới gọi xem(Mệnh).
- Các dòng `cham` (bộ Mệnh/Quan/Tài, Điền/Tài/Quan cộng đối cung) không phải tứ chính của một cung, không xét.

### Kiểm thử (tam_phuong/)
- Đáp án: bộ tam hợp và cặp đối viết bằng tên địa chi (Tân Biên tr.18-20) cùng bảng tên cung của lệnh A-03; không dùng công thức +4/+6/+8.
- tp3.js: 17.280 lá (1924-1983 x 12 tháng x 12 giờ x nam/nữ, ngày thay đổi theo công thức), đủ 12 vị trí Mệnh và Thân. 14.032.334 phép kiểm, 0 lỗi.
  - quanHe 207.360; tuChinh 207.360; bảng tên cung 207.360; lớp dữ liệu 622.080.
  - Chữ canCu 1.866.240; chữ bài 12 cung 2.277.758; chữ Mục I 103.680; bản ghi căn cứ 8.540.496.
  - Bỏ qua 318.632 bản ghi "cung đại vận" (không phải quan hệ tứ chính).
- Đột biến: làm sai tam hợp, xung, câu vai trò, hoiChieu: cả 4 đều bị phát hiện.
- ui3.py (Chromium, 1280px và 390px): 12 vị trí Mệnh x 12 ô = 288 lượt bấm/Enter; ô tô, viền, địa chi, tiêu đề bài, đối cung đều khớp; lá mới không sót ô cũ; không lỗi JS.
- Chạy: cùng thư mục với HTML: `node tp3.js TuVi_v2_27.html 2 0` và `... 2 1` (cần load.js); `python3 ui3.py TuVi_v2_27.html`.

### Giới hạn
- Hoi/truc: bản ghi được kiểm quan hệ, nhưng việc "không bỏ sót cung" chỉ xác nhận bằng đọc mã.
- Không đánh giá nội dung, ý nghĩa lời luận. Phần lưu năm, lưu tháng đang ẩn không kiểm chữ.
- 390px là khổ giả lập, không phải điện thoại. test_tuvi.js, test_ui.js (nhắm bản v2.9, v2.5) không chạy. tp.js của mục 21 không có trong bộ bàn giao.
- Sách chỉ xem ảnh tr.18-20 cho việc này.

### Ghi nhận, không xử lý
- Tr.20: hai hình in "Thân" ở ô góc dưới trái (đúng là Dần); thí dụ cung Sửu in xung chiếu Tý, tam hợp Dậu và Mùi (đúng: xung Mùi; tam hợp Tỵ, Dậu; nhị hợp Tý). App đúng theo hình tam hợp/xung chiếu.
- Sách tr.20 khuyên xem thêm nhị hợp; app xét riêng, đúng định nghĩa tứ chính của lệnh.
- Giao diện tô bốn ô cùng một kiểu, không phân biệt bản cung, tam hợp, xung (để giai đoạn bố cục).
- Nhiều hàm chép lại độ lệch thay vì gọi tuChinh: chưa gây lỗi, có thể gom khi được giao.
- Tệp PROJECT_STATE: tiêu đề đầu tệp vẫn là v2.25, các bản mới nối ở cuối (mục 19 trở đi).

### Nhiệm vụ tiếp theo
Chờ ChatGPT giao.


## 30. PROJECT_STATE v2.37: MASTER A-04, hàm `hoi` (HTML giữ v2.27, không sửa)
SHA-256 TuVi_v2_27.html: 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d (nền và bàn giao là một)
Trạng thái Mục 1: CHỜ ChatGPT NGHIỆM THU.

### Kết luận
Nghi vấn SAI: không có lỗi lẫn chỉ số. Có hai hàm `hoi` khác phạm vi:
| Hàm cha | Định nghĩa | Đầu vào | Lời gọi |
|---|---|---|---|
| vietLinhVuc (dòng 479-480) | c=r=>m12(menh+r); co=(r,ds_) đọc P[c(r)].phu; hoi xét [r,r+6,r+4,r+8] rồi gọi co | độ lệch từ Mệnh | hoi(0) x2 |
| vietChuyenSau (dòng 509-510) | ds_(k)=main+goc(phu); tu=tuChinh; hoi=(k,a)=>a có trong tu(k) | địa chi tuyệt đối | 28 |
- Biến: menh, than là địa chi (lapGoc). Ta=c(8), D=c(3), Q=c(4), H4=c(10) đều đã đổi sang địa chi. goc bỏ phần trong ngoặc của tên sao. Không có hàm all trong hai hàm cha; all ở lapGoc gộp main+phu.
- Đoạn mã trích trong lệnh A-04 (co=(r,n)=>all(c(r))..., chu=r=>{...}) không có nguyên văn trong v2.27 hay v2.24.
- Lời gọi theo cung: Mệnh, Thân, Tài Bạch, Điền Trạch, Phu Thê (bảng đầy đủ: ket_qua.txt). Thiên Di không có lời gọi hoi; hai dấu hiệu "ở Thiên Di" chỉ xét riêng cung đó bằng co(c(6),n), đúng với câu chữ.

### Kiểm thử (a4/)
- a4.js: 17.280 lá, 30/30 vị trí gọi đã chạy (512.640 lượt gọi); đối số thực được đổi ra địa chi và so với cung dự định; kết quả so với đáp án trong dap_an.json. 
- Lá tổng hợp: 12 Mệnh x 12 cung gốc x 12 vị trí sao; vắng sao; nhiều sao; chính tinh; truc (vietTaiChinh). Tổng 2.084.256 phép kiểm, 0 lỗi.
- Đối chứng (doi_chung.sh, mẫu 432 lá): 6/6 lỗi cố ý bị phát hiện: 3180, 576, 598, 1456, 2531, 576 phép sai.
- Không có bản "sau khi sửa" vì không sửa.

### Giải thích số liệu A-03
- 17.280: số lá (60 năm x 12 tháng x 12 giờ x 2 giới; mỗi tổ hợp một ngày).
- 14.032.334: số phép khẳng định của tp3.js. Không phải số lá hay số ca độc lập; một quan hệ được kiểm lại ở nhiều lớp.
- 318.632 (159.260 + 159.372): số MỤC căn cứ (không phải bản ghi) có quanHe "cung đại vận" trong bản ghi không có trường cung, trên 17.280 lá.
- 7.982: cùng loại đó, đo trên lượt thử 432 lá (cứ 40 lá lấy 1), là tập con của 17.280, không cộng thêm. Đã tái lập đúng 7.982. Báo cáo trước gọi là "bản ghi": sai.
- ĐÍNH CHÍNH mục 29: còn các loại quanHe không được kiểm mà không nêu: cung liên quan 4.936.012; nhị hợp 1.676.160; phi hóa đến 379.976; tự hóa 34.744; an Thân 17.280.
- Đính chính thứ hai: mục 29 ghi hoi/truc "đã đọc mã: đúng, việc không bỏ sót cung chỉ xác nhận bằng đọc mã"; nay đã kiểm bằng chạy.
- Bổ sung (tp4.js, 17.280 lá, 31.611.794 phép, 0 lỗi): nhị hợp so với tr.20 đạt 1.676.160/1.676.160; sao ghi trong mục căn cứ (gồm cung đại vận, cung liên quan, phi hóa, tự hóa) đều có ở ô ghi; ngoại lệ duy nhất 17.280 mục "an Thân", không phải tên sao.
- Vẫn chưa kiểm: cung đại vận, cung liên quan, phi hóa đến, tự hóa có được chọn đúng ô hay không. Không phải quan hệ tứ chính, nên không đổi kết luận Mục 1.

### Giới hạn
- Cung dự định của 30 lời gọi do Claude A xác định từ câu luận (dap_an.json); ChatGPT nên soát.
- Không đánh giá ý nghĩa lời luận. truc chỉ kiểm bằng lá tổng hợp.
- Cùng một người viết A-03 và A-04.
- Chạy: đặt TuVi_v2_27.html trong a4/; node a4.js TuVi_v2_27.html --tat; sh doi_chung.sh. tp4.js: node tp4.js TuVi_v2_27.html 2 0 và 2 1 (cần load.js cùng thư mục).

## 31. PROJECT_STATE v2.38: MASTER A-04R
Nền và bàn giao: TuVi_v2_27.html (không đổi). Trạng thái: chờ ChatGPT nghiệm thu.
Đính chính mục 29: tp3 không kiểm Kỵ xung của vietDaiVan. Đính chính mục 30: số 31.611.794 và "an Thân không phải tên sao là ngoại lệ duy nhất" được thay bằng số liệu dưới đây.

### Tổng hợp 17.280 lá (hai phân vùng 8.640 + 8.640, không trùng, phủ đủ)
| Nhóm | Số lượng |
|---|---|
| VERIFIED_PASS | 13.684.772 |
| VERIFIED_FAIL | 0 |
| UNVERIFIED | 8.691.056 |
Đây là số phép/mục, không phải số lá hay số ca độc lập. Chưa thể nói 17.280 lá đã được xác minh toàn bộ. Chi tiết từng nhóm: tong_hop.log.

### Kỵ xung chiếu
- Phép cũ `?true:true` luôn đúng, và còn **chưa chạy lần nào**: tp4 không gọi vietDaiVan (0 dòng "Kỵ" trong log cũ). tp3 cũng vậy.
- Nguồn trong app: vietDaiVan sinh `{canPhat, cungPhat, cungNhan, cungBiXung}` ở bản ghi DV.HOA và DV.VUNG.KY.
- VERIFIED: đủ một bản ghi DV.HOA mỗi đại vận; cungPhat là cung đại vận (tr.20); cungBiXung đối cung cungNhan (tr.19-20).
- UNVERIFIED: canPhat (Ngũ Hổ độn) và cungNhan (Tứ Hóa theo can cung đại vận). Tìm theo từ khóa trong sách không thấy hai quy tắc này. Đã so với đáp án dựng riêng (bảng can trong tp4, cột Kỵ tr.14, vị trí sao từ oracle.js): khớp toàn bộ, nhưng chỉ chứng minh app làm đúng QUY ƯỚC DỰ ÁN.
- UNVERIFIED: việc chọn bản ghi DV.VUNG.KY nào vào lời luận.

### An Thân
17.280 mục (8.640 mỗi phân vùng) trước nằm ở KO vì bị coi là tên sao. Nay kiểm vị trí theo tr.6-7 (từ Dần đếm thuận tới tháng, tiếp thuận tới giờ): VERIFIED_PASS 17.280.

### Đính chính số liệu cũ
31.611.794 "phép kiểm" của tp4 cũ gồm 15.903.300 lượt đếm sao hiện diện (do bộ lọc tổng không có tác dụng). Còn lại 15.708.494, bản mới tái lập đúng số này ở các phép tương ứng; trong đó 2.519.678 phép "nội bộ" nay chuyển sang UNVERIFIED.

### Cách phân nhóm
- VERIFIED: đáp án lấy ngoài kết quả đang kiểm (bảng tam hợp, xung, nhị hợp, tên cung, cách an Mệnh/Thân, đại hạn). Các nhóm "căn cứ: tọa thủ/tam hợp/xung chiếu/mượn" chỉ xác nhận NHÃN QUAN HỆ so với cung gốc của bản ghi, không xác nhận sao được an đúng ô.
- UNVERIFIED gồm cả hai phép "nội bộ" (so lời văn với vị trí sao của chính app) và các mục phi hóa, tự hóa, cung liên quan, cung đại vận.
- Hiện diện sao (15.886.020 có, 0 không) ghi riêng, không tính PASS.

### Đối chứng
dot_bien.log: 7/7 bị bắt (cungNhan ở cả hai loại bản ghi, cungBiXung, cungPhat, canPhat, mất bản ghi, vị trí an Thân). Mẫu 87 lá.

### Chạy lại (mọi tệp cùng một thư mục, kèm TuVi_v2_27.html)
    node tp4.js TuVi_v2_27.html 2 0 phan_0.json > tp4r_phan_0.log
    node tp4.js TuVi_v2_27.html 2 1 phan_1.json > tp4r_phan_1.log
    node tong_hop.js phan_0.json phan_1.json
    sh dot_bien.sh
Đầu vào: năm âm 1924-1983, tháng 1-12, giờ chi 0-11, nam/nữ; một ngày mỗi tổ hợp: (năm+7×tháng+3×giờ)%30+1. Phân vùng 0 là lá số thứ tự chẵn, 1 là lẻ.

### Giới hạn
- oracle.js và tanbien.json do Claude A lập ở phiên trước, sau khi đã đọc mã app: độc lập với kết quả đang kiểm, không phải kiểm chứng của người thứ hai.
- A-04 (hoi, truc, 30 lời gọi, dap_an.json) không thay đổi, không chạy lại.

### Tồn đọng, cần ChatGPT quyết
- Chốt căn cứ cho Ngũ Hổ độn và Tứ Hóa đại vận theo can cung (hoặc giữ là quy ước dự án).
- Các mục vị trí UNVERIFIED (phi hóa, tự hóa, cung liên quan, cung đại vận, chọn bản ghi DV.VUNG.KY) cần quy tắc làm đáp án nếu muốn xác minh.

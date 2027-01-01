# A04R-FIX (01/01/2027): mã đã sửa, CHƯA TÁI CHẠY. Không đề nghị nghiệm thu.

**Thiếu tệp:** `load.js`, `oracle.js` (và mọi tệp oracle.js đọc, theo PROJECT_STATE có thể gồm tanbien.json). Không có chúng thì không chạy được 17.280 lá và M1-M7. Tôi không dựng lại oracle.js: đáp án mới viết sau khi đọc mã app sẽ không còn là đáp án cũ.

## Đã sửa
1. `VERIFIED_FAIL` chỉ gồm phép verified. Bỏ `+uvLech`.
2. `UNVERIFIED` = tổng số mục chưa xác minh (trước: trừ đi mục lệch). Thêm COMPARED, MATCH, MISMATCH, NOT_COMPARED.
3. Lỗi thứ hai: mục "thiếu chi/quanHe" được cộng vào tổng verified mà không kiểm, nên thành PASS. Nay là UNVERIFIED chưa so.
4. Mẫu lỗi in tách hai nhóm.
5. `dot_bien.sh` → `dot_bien.js`: chạy bản gốc, so từng phép trước/sau; lỗi chạy ghi FAIL (trước ghi "LỌT"). Chuỗi của M5 xuất hiện 2 lần, script cũ chỉ sửa lần đầu; thêm M5b cho lần thứ hai.
6. `gop.js` (mới, vì không nhận được tong_hop.js): gộp, kiểm phủ 0..17279, không trùng.

## Số liệu
|Nhóm|Trước (PROJECT_STATE v2.38, không chạy lại)|Sau sửa|
|--|--|--|
|VERIFIED_PASS|13.684.772|CHƯA CHẠY|
|VERIFIED_FAIL|0|CHƯA CHẠY|
|UNVERIFIED|8.691.056|CHƯA CHẠY|
|COMPARED / MATCH / MISMATCH / NOT_COMPARED|không báo|CHƯA CHẠY|

## Mutation
|Mã|Trường bị đổi|Phép phải bắt|Nhóm|Kết quả|
|--|--|--|--|--|
|M1|DV.HOA cungNhan|DV.HOA cungBiXung đối cung cungNhan|VERIFIED|CHƯA CHẠY|
|M2|DV.VUNG.KY cungNhan|DV.VUNG.KY, cùng phép|VERIFIED|CHƯA CHẠY|
|M3|DV.HOA cungBiXung|như M1|VERIFIED|CHƯA CHẠY|
|M4|DV.HOA cungPhat|cungPhat là cung đại vận|VERIFIED|CHƯA CHẠY|
|M5, M5b|canPhat|không có; dự kiến UNVERIFIED_MISMATCH|UNVERIFIED|CHƯA CHẠY|
|M6|mất quanHeCung|đủ bản ghi DV.HOA|VERIFIED|CHƯA CHẠY|
|M7|vị trí an Thân|an Thân đúng cung Thân|VERIFIED|CHƯA CHẠY|

Câu "7/7 bị bắt" ở v2.38 không được hiểu là 7 phép VERIFIED bắt: M5 khi đó được tính vào VERIFIED_FAIL do lỗi cộng gộp.

## Đã thực sự chạy (thu.log)
- `node --check tp4.js`: đạt.
- `node tu_thu.js`: đạt; chỉ thử logic phân loại và gộp bằng số giả, không kiểm lá số.
- `node tp4.js`: dừng ở thiếu load.js. `node dot_bien.js`: dừng, mã thoát 2.
- Đếm trong HTML: cả 5 chuỗi đột biến đều tìm thấy (canPhat 2 lần, còn lại 1 lần).

## Chạy lại
Node 22. Cùng một thư mục: các tệp bàn giao, TuVi_v2_27.html, load.js, oracle.js và dữ liệu của oracle.

    node tu_thu.js
    node tp4.js TuVi_v2_27.html 2 0 phan_0.json > tp4_phan_0.log
    node tp4.js TuVi_v2_27.html 2 1 phan_1.json > tp4_phan_1.log
    node gop.js phan_0.json phan_1.json > tong_hop.log
    node dot_bien.js > dot_bien.log

## Giới hạn
oracle.js do Claude A lập sau khi đã đọc mã app (theo v2.38): không phải kiểm chứng của người thứ hai. HTML không đổi (0a59ba7b…694d).

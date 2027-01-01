# A04R-FIX (02/01/2027): đã tái chạy đầy đủ; chờ ChatGPT nghiệm thu

17.280 lá (hai phân vùng) và mutation đã chạy bằng mã đã sửa, với load.js, oracle.js, tanbien.json được cung cấp.

## Đã sửa
1. `VERIFIED_FAIL` chỉ gồm phép verified. Bỏ `+uvLech`.
2. `UNVERIFIED` = tổng số mục chưa xác minh (trước: trừ đi mục lệch). Thêm COMPARED, MATCH, MISMATCH, NOT_COMPARED.
3. Lỗi thứ hai: mục "thiếu chi/quanHe" được cộng vào tổng verified mà không kiểm, nên thành PASS. Nay là UNVERIFIED chưa so.
4. Mẫu lỗi in tách hai nhóm.
5. `dot_bien.sh` → `dot_bien.js`: chạy bản gốc, so từng phép trước/sau; lỗi chạy ghi FAIL (trước ghi "LỌT"). Chuỗi của M5 xuất hiện 2 lần, script cũ chỉ sửa lần đầu; thêm M5b cho lần thứ hai.
6. `gop.js` (mới, vì không nhận được tong_hop.js): gộp, kiểm phủ 0..17279, không trùng.

## Số liệu
|Nhóm|Trước (mã cũ)|Sau (chạy lại)|
|--|--|--|
|VERIFIED_PASS|13.684.772|13.684.772|
|VERIFIED_FAIL|0|0|
|UNVERIFIED|8.691.056|8.691.056|
|UNVERIFIED_COMPARED|không báo|2.946.514|
|UNVERIFIED_MATCH|không báo|2.946.514|
|UNVERIFIED_MISMATCH|không báo|0|
|UNVERIFIED_NOT_COMPARED|không báo|5.744.542|

Phủ index 0..17279, không thiếu, không trùng (gop.js). Từng phép verified, số mục/đã so/khớp của từng nhóm unverified và danh sách chỉ số lá giống hệt phan_0.json, phan_1.json cũ. Số liệu chính không đổi vì dữ liệu này không có mục lệch hay mục thiếu chi/quanHe. Hiện diện sao không tính PASS.

## Mutation (mẫu 87 lá, bước 200; so với bản gốc từng phép)
|Mã|Trường bị đổi|Phép bắt được|Số lỗi|Kết quả|
|--|--|--|--|--|
|M1|DV.HOA cungNhan|DV.HOA cungBiXung đối cung cungNhan|696|VERIFIED_FAIL|
|M2|DV.VUNG.KY cungNhan|DV.VUNG.KY, cùng phép|353|VERIFIED_FAIL|
|M3|DV.HOA cungBiXung|DV.HOA cungBiXung đối cung|696|VERIFIED_FAIL|
|M4|DV.HOA cungPhat|cungPhat là cung đại vận|696|VERIFIED_FAIL|
|M5|DV.HOA canPhat|chỉ phép canPhat (quy ước)|696|UNVERIFIED_MISMATCH|
|M5b|DV.VUNG.KY canPhat|chỉ phép canPhat (quy ước)|353|UNVERIFIED_MISMATCH|
|M6|mất quanHeCung|đủ bản ghi DV.HOA|87|VERIFIED_FAIL|
|M7|vị trí an Thân|an Thân đúng cung Thân|87|VERIFIED_FAIL|

M1, M2 còn làm lệch phép unverified cungNhan (696, 353). Tổng: M1-M4, M6, M7 được phép VERIFIED bắt; M5, M5b KHÔNG được phép VERIFIED nào bắt. Câu "7/7" cũ phải đọc là 6 VERIFIED + 1 UNVERIFIED.

## Đã chạy
tu_thu.js (số giả, thử logic), tp4.js phân vùng 0 và 1, gop.js, dot_bien.js. Không chạy lại A-04, không sửa HTML.

## Chạy lại
Node 22. Cùng một thư mục: các tệp bàn giao, TuVi_v2_27.html, load.js, oracle.js và dữ liệu của oracle.

    node tu_thu.js
    node tp4.js TuVi_v2_27.html 2 0 phan_0.json > tp4_phan_0.log
    node tp4.js TuVi_v2_27.html 2 1 phan_1.json > tp4_phan_1.log
    node gop.js phan_0.json phan_1.json > tong_hop.log
    node dot_bien.js > dot_bien.log

## Giới hạn
oracle.js do Claude A lập sau khi đã đọc mã app (theo v2.38): không phải kiểm chứng của người thứ hai. HTML không đổi (0a59ba7b…694d).

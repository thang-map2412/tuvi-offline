# BÁO CÁO A-04R (HTML giữ v2.27, không sửa; chờ ChatGPT nghiệm thu)

## Tổng hợp 17.280 lá (hai phân vùng 8.640 + 8.640, không trùng, phủ đủ)
| Nhóm | Số lượng |
|---|---|
| VERIFIED_PASS | 13.684.772 |
| VERIFIED_FAIL | 0 |
| UNVERIFIED | 8.691.056 |
Đây là số phép/mục, không phải số lá hay số ca độc lập. Chưa thể nói 17.280 lá đã được xác minh toàn bộ. Chi tiết từng nhóm: tong_hop.log.

## Kỵ xung chiếu
- Phép cũ `?true:true` luôn đúng, và còn **chưa chạy lần nào**: tp4 không gọi vietDaiVan (0 dòng "Kỵ" trong log cũ). tp3 cũng vậy.
- Nguồn trong app: vietDaiVan sinh `{canPhat, cungPhat, cungNhan, cungBiXung}` ở bản ghi DV.HOA và DV.VUNG.KY.
- VERIFIED: đủ một bản ghi DV.HOA mỗi đại vận; cungPhat là cung đại vận (tr.20); cungBiXung đối cung cungNhan (tr.19-20).
- UNVERIFIED: canPhat (Ngũ Hổ độn) và cungNhan (Tứ Hóa theo can cung đại vận). Tìm theo từ khóa trong sách không thấy hai quy tắc này. Đã so với đáp án dựng riêng (bảng can trong tp4, cột Kỵ tr.14, vị trí sao từ oracle.js): khớp toàn bộ, nhưng chỉ chứng minh app làm đúng QUY ƯỚC DỰ ÁN.
- UNVERIFIED: việc chọn bản ghi DV.VUNG.KY nào vào lời luận.

## An Thân
17.280 mục (8.640 mỗi phân vùng) trước nằm ở KO vì bị coi là tên sao. Nay kiểm vị trí theo tr.6-7 (từ Dần đếm thuận tới tháng, tiếp thuận tới giờ): VERIFIED_PASS 17.280.

## Đính chính số liệu cũ
31.611.794 "phép kiểm" của tp4 cũ gồm 15.903.300 lượt đếm sao hiện diện (do bộ lọc tổng không có tác dụng). Còn lại 15.708.494, bản mới tái lập đúng số này ở các phép tương ứng; trong đó 2.519.678 phép "nội bộ" nay chuyển sang UNVERIFIED.

## Cách phân nhóm
- VERIFIED: đáp án lấy ngoài kết quả đang kiểm (bảng tam hợp, xung, nhị hợp, tên cung, cách an Mệnh/Thân, đại hạn). Các nhóm "căn cứ: tọa thủ/tam hợp/xung chiếu/mượn" chỉ xác nhận NHÃN QUAN HỆ so với cung gốc của bản ghi, không xác nhận sao được an đúng ô.
- UNVERIFIED gồm cả hai phép "nội bộ" (so lời văn với vị trí sao của chính app) và các mục phi hóa, tự hóa, cung liên quan, cung đại vận.
- Hiện diện sao (15.886.020 có, 0 không) ghi riêng, không tính PASS.

## Đối chứng
dot_bien.log: 7/7 bị bắt (cungNhan ở cả hai loại bản ghi, cungBiXung, cungPhat, canPhat, mất bản ghi, vị trí an Thân). Mẫu 87 lá.

## Chạy lại (mọi tệp cùng một thư mục, kèm TuVi_v2_27.html)
    node tp4.js TuVi_v2_27.html 2 0 phan_0.json > tp4r_phan_0.log
    node tp4.js TuVi_v2_27.html 2 1 phan_1.json > tp4r_phan_1.log
    node tong_hop.js phan_0.json phan_1.json
    sh dot_bien.sh
Đầu vào: năm âm 1924-1983, tháng 1-12, giờ chi 0-11, nam/nữ; một ngày mỗi tổ hợp: (năm+7×tháng+3×giờ)%30+1. Phân vùng 0 là lá số thứ tự chẵn, 1 là lẻ.

## Giới hạn
- oracle.js và tanbien.json do Claude A lập ở phiên trước, sau khi đã đọc mã app: độc lập với kết quả đang kiểm, không phải kiểm chứng của người thứ hai.
- A-04 (hoi, truc, 30 lời gọi, dap_an.json) không thay đổi, không chạy lại.

## Đính chính phân loại sau rà soát ChatGPT (01/01/2027)
- Bản tp4.js trước đó cộng `uvLech` vào `VERIFIED_FAIL` và trừ khỏi `UNVERIFIED`. Cách phân loại này sai về ngữ nghĩa.
- Bản sửa giữ `VERIFIED_PASS`, `VERIFIED_FAIL`, `UNVERIFIED` thành ba nhóm độc lập:
  - `VERIFIED_FAIL` chỉ đếm lỗi trong các phép đã xác minh.
  - `UNVERIFIED` giữ toàn bộ số mục chưa có căn cứ xác minh.
  - Bổ sung `UNVERIFIED_DA_SO`, `UNVERIFIED_KHOP`, `UNVERIFIED_LECH` để thể hiện phần đã đối chiếu và lệch mà không đổi nhãn.
- Do đó, khi chạy đột biến M5 (sai canPhat), kết quả đúng phải được ghi nhận ở `UNVERIFIED_LECH`, không phải `VERIFIED_FAIL`. Không được gọi M5 là một VERIFIED mutation.
- Bản sửa đã cập nhật mã trên GitHub. Chưa tuyên bố chạy lại hai phân vùng và bảy đột biến trên bản sửa cho đến khi có log thực tế.

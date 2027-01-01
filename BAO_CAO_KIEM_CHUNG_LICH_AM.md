# Báo cáo kiểm chứng lịch âm (01/01/2027)
Tệp: TuVi_v2_27.html, SHA-256 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d. Môi trường: Linux, Node v22, không mạng. Lệnh: `node so_sanh.js TuVi_v2_27.html`.

## Thuật toán đang dùng
A (trong app): Hồ Ngọc Đức, UTC+7, công thức Sóc/Mặt Trời rút gọn; có thêm bước lùi một Sóc khi ngày Sóc lớn hơn ngày cần đổi. B (lich_am.js): Meeus ch.25/49 đủ số hạng + ΔT Espenak–Meeus. A và B cùng gốc Meeus và cùng quy tắc lịch pháp: KHÔNG độc lập hoàn toàn. Không có phương pháp thứ ba chạy được (cột AlgorithmC = CHƯA CÓ).

## Kết quả
| Hạng mục | Kết quả | Trạng thái |
|---|---|---|
| A so B, 51.134 ngày 1968–2107 | khớp 51.074, lệch 60 (2 đoạn: 2072-12-09…2073-01-07, 2077-11-15…12-14) | xem dưới |
| Ngày sinh 1968–2027 | A = B mọi ngày | PASS CÓ ĐIỀU KIỆN |
| Tháng nhuận | không ngày nào lệch về số tháng nhuận giữa A và B | PASS CÓ ĐIỀU KIỆN |
| 2072-12 | A sai so với JPL (Sóc 09/12 23:59:56; A bắt đầu tháng 10/12) | FAIL |
| 2085-10 | A và B đều sai so với JPL (Sóc 19/10 00:01:15; cả hai chọn 18/10) | FAIL |
| 2077-11 | A: tháng bắt đầu 16/11; B: 15/11 (Sóc 23:59:50); không có mốc ngoài | CHƯA ĐỦ CĂN CỨ |
| 2054-05-07, 2062-04-09 | A, B, JPL khớp | PASS |
| Mốc ngoài trong CSV | 14 ngày; A khớp 12 | |
| Đổi ngược âm → dương (B) | 0 sai trên toàn miền | kiểm nội bộ |
| Đối chiếu lịch nhà nước in | chưa làm | CHƯA KIỂM TRA |
| Chạy LichTa, vn-lunar-calendar, qelunai | chưa làm (không mạng) | CHƯA KIỂM TRA |

Ghi chú về nguồn: mốc Tết 2023–2027 lấy từ Qelunai (ghi là báo Việt Nam, không có URL) và baomoi.com; mốc 1985, 2007, 2030, 2053 từ trang Hồ Ngọc Đức (cùng họ thuật toán với A). 18 mốc Sóc 1983–1985 trên trang đó khớp B tới dưới 0,05 phút, nên nhiều khả năng cũng tính theo Meeus: không coi là bằng chứng độc lập.
JPL: số liệu do Qelunai công bố, tôi không tự chạy. Qelunai báo cáo phương pháp Meeus rút gọn của họ chỉ sai ngày Sóc so JPL ở 1944 và 1967 trong 1900–2100. Mẫu lỗi của "lõi cũ" trong CLEANROOM (2054, 2062, 2072, 2085) trùng với A; tôi suy ra đó cùng thuật toán, tài liệu không nêu tên.

## lich.py
Dùng PyEphem ở ba chỗ: next_new_moon, kinh độ Mặt Trời (Sun + Ecliptic), next_solstice. Thay thế lần lượt: newMoonTime, solarLongitude, và sector (kinh độ 270°) trong lich_am.js. lich.py chưa chạy được là thiếu thư viện, không phải bằng chứng app sai. Phạm vi mặc định của nó (1968–2050) không chứa các ca lệch nói trên.

## Đề xuất (chưa sửa HTML, chờ ChatGPT duyệt)
1. Giữ thuật toán A; thêm bảng ngoại lệ ngày mùng 1 đã được JPL xác nhận: 09/12/2072 và 19/10/2085. Thay đổi nhỏ nhất, không động đến ngày sinh 1968–2027.
2. Trước khi sửa, tra 2077-11-15 bằng JPL DE440s trên máy có skyfield.
3. Không cần thay toàn bộ bằng B: B vẫn sai ca 2085.
4. Sau sửa: chạy lại so_sanh.js và hồi quy hai ngày 2054/2062.

## Ca sát nửa đêm và nhật ký chạy
```
Tệp TuVi_v2_27.html sha256 0a59ba7b829f01e7c45c83704f69067eff848dce6b309fc6c0c6e31f187d694d node v22.24.0 2027-01-01
Số ngày 51134 | khớp 51074 | lệch 60 | ngày âm A ngoài 1..30: 0 | B đổi ngược sai: 0 | độ dài tháng B { '29': 812, '30': 918 }
LỆCH 2072-12-09 → 2073-01-07 30 ngày; A 30/10/2072 B 1/11/2072
LỆCH 2077-11-15 → 2077-12-14 30 ngày; A 30/9/2077 B 1/10/2077
Sóc cách 00:00 ≤10 phút: 25 1976-03-31 00:08:01; 1994-05-11 00:06:40; 1995-09-24 23:54:51; 1996-12-10 23:56:19; 1997-10-01 23:51:39; 1997-12-29 23:56:36; 1998-09-21 00:01:26; 2008-11-27 23:54:42; 2031-04-21 23:57:02; 2051-03-12 23:52:10; 2054-05-08 00:00:23; 2062-12-30 23:56:42; 2070-12-02 23:53:28; 2072-12-09 23:58:48; 2073-08-04 00:03:47; 2073-12-28 23:55:06; 2077-11-15 23:59:50; 2078-11-04 23:56:02; 2079-08-27 00:02:21; 2084-03-07 00:03:34; 2084-08-02 00:03:56; 2085-10-18 23:59:32; 2086-04-13 23:52:54; 2090-09-24 00:02:43; 2099-09-14 23:50:23
Trung khí cách 00:00 ≤15 phút: 35 / 1680 1971-01-21 00:12:55; 1975-04-21 00:07:58; 1980-12-21 23:58:13; 1981-03-20 23:59:03; 1983-08-24 00:02:48; 1985-02-19 00:08:34; 1986-10-24 00:08:20; 2004-05-20 23:55:39; 2007-11-22 23:46:14; 2008-01-20 23:46:56; 2008-04-19 23:53:01; 2012-08-23 00:05:04; 2013-12-22 00:04:11; 2014-03-20 23:47:27; 2019-10-24 00:07:28; 2033-05-21 00:05:53; 2033-09-22 23:50:00; 2038-07-22 23:57:42; 2040-11-22 00:01:54; 2041-01-20 00:11:00; 2041-04-19 23:45:15; 2052-10-22 23:54:28; 2067-07-22 23:52:15; 2070-04-20 00:05:30; 2073-06-20 23:59:01; 2073-11-22 00:07:10; 2074-08-22 23:59:26; 2080-03-19 23:46:46; 2083-12-21 23:48:15; 2095-05-21 00:01:29; 2095-09-23 00:02:27; 2096-07-22 00:13:43; 2102-06-21 23:57:59; 2103-08-24 00:00:19; 2106-11-23 00:03:42
JPL 2054-05-08 00:01:00 | B 2054-05-08 00:00:23 sai -0.6 phút | ngày JPL 2054-05-08 A 2054-05-08 B 2054-05-08
JPL 2062-04-10 00:17:36 | B 2062-04-10 00:16:48 sai -0.8 phút | ngày JPL 2062-04-10 A 2062-04-10 B 2062-04-10
JPL 2072-12-09 23:59:56 | B 2072-12-09 23:58:48 sai -1.1 phút | ngày JPL 2072-12-09 A 2072-12-10 B 2072-12-09
JPL 2085-10-19 00:01:15 | B 2085-10-18 23:59:32 sai -1.7 phút | ngày JPL 2085-10-19 A 2085-10-18 B 2085-10-18
Bảng Sóc trang quy tắc HND: 18 mốc, |sai B| lớn nhất 0.0 phút
CSV 145 dòng; có mốc ngoài 14 ; A khớp mốc 12
```

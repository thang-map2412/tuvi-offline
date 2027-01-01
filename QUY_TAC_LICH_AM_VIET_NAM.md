# Quy tắc chuyển Dương lịch sang Âm lịch Việt Nam (phạm vi: ngày sinh từ 01/01/1968, UTC+7)

## 1. Quy tắc lịch pháp
1. Mùng 1 là ngày dân sự UTC+7 chứa thời điểm Sóc.
2. Đông chí (kinh độ Mặt Trời 270°) luôn nằm trong tháng 11.
3. Giữa hai tháng 11 liên tiếp có 13 tháng thì năm có nhuận.
4. Tháng nhuận là tháng đầu tiên sau tháng 11 không chứa Trung khí; mang số tháng đứng trước. Trung khí rơi đúng ngày nào (theo UTC+7) thì thuộc tháng chứa ngày đó.
5. Trung khí là các mốc 0°, 30°, …, 330° (12 mốc). Tiết khí còn lại ở 15°, 45°, …; chúng không quyết định tháng nhuận. Độ dài 29/30 ngày cũng không quyết định nhuận.

## 2. Công thức (mã đầy đủ, chạy được: lich_am.js; bảng hệ số nằm trong mã)
Đơn vị: JD là số thực, mốc 12:00; JDN là số nguyên ứng với một ngày dân sự. Không dùng `Date` theo múi giờ máy.

| Hàm | Vào → ra | Công thức |
|---|---|---|
| gregorianToJdn(d,m,y) | ngày → JDN | a=⌊(14−m)/12⌋; Y=y+4800−a; M=m+12a−3; JDN=d+⌊(153M+2)/5⌋+365Y+⌊Y/4⌋−⌊Y/100⌋+⌊Y/400⌋−32045 |
| deltaT(y) | năm → giây (TT−UT) | đa thức Espenak–Meeus theo đoạn: 1961–1986, 1986–2005, 2005–2050, 2050–2150 |
| newMoonTime(k) | số Sóc (k=0: 06/01/2000) → JD UT | Meeus ch.49: T=k/1236.85; JDE=2451550.09766+29.530588861k+0.00015437T²−…; cộng 24 số hạng theo M, M′, F (hệ số E cho M), số hạng Ω và 14 hiệu chỉnh hành tinh; JD(UT)=JDE−ΔT/86400 |
| newMoonDay(k) | → JDN | ⌊JD(UT)+0.5+7/24⌋ |
| solarLongitude(jd) | JD UT → độ | Meeus ch.25: đổi sang TT; L0, M, phương trình tâm 3 số hạng; trừ 0.00569 (quang sai) và 0.00478·sinΩ (chương động) |
| sector(jdn) | → 0..11 | ⌊λ/30⌋ tại 00:00 giờ VN (JD=jdn−0.5−7/24) |
| lunarMonth11(y) | → k | Sóc cuối cùng có ngày ≤ 31/12/y; nếu sector(ngày đó) ≥ 9 thì lùi một Sóc |
| leapMonthOffset(k11) | → vị trí | i nhỏ nhất ≥1 mà sector(đầu tháng k11+i) = sector(đầu tháng k11+i+1) |
| solarToLunar | ngày → {d,m,y,leap} | tìm Sóc k chứa ngày; a,b là hai tháng 11 bao quanh; diff=k−a; tháng=diff+11; nếu b−a=13 và diff≥off thì tháng=diff+10, nhuận khi diff=off; tháng>12 trừ 12; tháng≥11 và diff<4 thì năm trừ 1; ngày=JDN−newMoonDay(k)+1 |
| lunarToSolar | âm → [d,m,y] hoặc null | làm ngược; trả null nếu tháng nhuận không tồn tại hoặc ngày 30 của tháng thiếu |

## 3. Trường hợp biên
- Sóc hoặc Trung khí cách 00:00 vài phút: ngày có thể lệch. Phải đối chiếu lịch thiên văn chính xác (ví dụ JPL DE440s) và ghi thành bảng ngoại lệ.
- Đổi năm âm ở mùng 1 tháng Giêng, không phải 01/01 dương.
- Quy ước giờ Tý/23h thuộc phần an sao, vẫn PROVISIONAL, không đổi ở tài liệu này.

## 4. Phạm vi và giới hạn
- Kiểm tra từng ngày 01/01/1968 – 31/12/2107 (sinh đến 2027, tuổi đến 80).
- Chuỗi rút gọn và ΔT dự báo: ở tương lai xa sai số thời điểm Sóc đã quan sát 0,6–1,7 phút so với JPL.
- Miền Nam dùng UTC+8 trong một phần giai đoạn 1968–1975 là vấn đề chưa được xét: dự án quy định UTC+7. ChatGPT nên biết khi công bố phạm vi.

## 5. Nguồn
- Hồ Ngọc Đức, quy tắc: https://www.xemamlich.uhm.vn/calrules_en.html (trang amlich.html được chỉ định tải lỗi).
- Meeus, Astronomical Algorithms 2e, ch.7/25/49 (công thức viết từ hiểu biết sẵn có, không đọc trực tiếp sách).
- Phương pháp và đối chiếu JPL của Qelunai: https://qelunai.com/en/phuong-phap/ ; github.com/qelunai/qelunai-lunar/blob/main/CLEANROOM.md
- LichTa: dùng thuật toán Hồ Ngọc Đức, kho chỉ công bố bản build. FelixTNG/vn-lunar-calendar: lõi Rust theo Meeus và phương pháp Hồ Ngọc Đức; mới đọc README, chưa đọc mã và test.

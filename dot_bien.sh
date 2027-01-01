#!/bin/sh
# sh dot_bien.sh — mỗi đột biến sửa MỘT chỗ; phân loại đúng VERIFIED/UNVERIFIED. Mẫu 87 lá (bước 200)
run(){ cls=${4:-VERIFIED_FAIL}; python3 - "$1" "$2" <<'P'
import sys;s=open('TuVi_v2_27.html').read();a,b=sys.argv[1],sys.argv[2];assert s.count(a)>=1,a;open('m.html','w').write(s.replace(a,b,1))
P
cp m.html dot_bien_tmp.html; out=$(node tp4.js dot_bien_tmp.html 200 0); f=$(echo "$out" | grep "\"$cls\"" | sed -E 's/.*:[[:space:]]*([0-9]+).*/\\1/' | head -1)
[ "${f:-0}" -gt 0 ] && r="BẮT ĐƯỢC" || r="LỌT"; echo "$r | $3 | $cls=${f:-lỗi chạy} | $1 -> $2"; }
H='cungPhat:c,cungNhan:h.chi,cungBiXung:xung.denChi'; V='cungPhat:c,cungNhan:h.chi,cungBiXung:x}'
run "$H" 'cungPhat:c,cungNhan:m12(h.chi+1),cungBiXung:xung.denChi' 'M1 DV.HOA sai cungNhan'
run "$V" 'cungPhat:c,cungNhan:m12(h.chi+1),cungBiXung:x}' 'M2 DV.VUNG.KY sai cungNhan'
run "$H" 'cungPhat:c,cungNhan:h.chi,cungBiXung:m12(h.chi+5)' 'M3 sai cungBiXung'
run "$H" 'cungPhat:m12(c+1),cungNhan:h.chi,cungBiXung:xung.denChi' 'M4 sai cungPhat'
run 'canPhat:L.stem(c),cungPhat:c' 'canPhat:(L.stem(c)+1)%10,cungPhat:c' 'M5 sai canPhat' UNVERIFIED_LECH
run 'quanHeCung:xung?[' 'quanHeCung:false?[' 'M6 mất bản ghi Kỵ xung'
run 'cc("Thân",c,"an Thân")' 'cc("Thân",m12(c+1),"an Thân")' 'M7 sai vị trí an Thân'
rm -f m.html dot_bien_tmp.html

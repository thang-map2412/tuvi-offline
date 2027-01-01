#!/bin/sh
# sh doi_chung.sh — làm sai từng chỗ trong bản sao HTML; dòng nào cũng phải có loi > 0
m(){ python3 -c "
import sys;s=open('TuVi_v2_27.html').read();a,b=sys.argv[1],sys.argv[2];assert a in s,a;open('m.html','w').write(s.replace(a,b,1))" "$1" "$2"; echo "$3 | $1 -> $2 | $(node a4.js m.html --nhanh 2>&1 | head -1)"; }
m 'co(m12(k),[s]).length' 'co(m12(k-menh),[s]).length' 'A lẫn hệ chỉ số (LV)'
m 'hoi(H4,["Thiên Mã"])' 'hoi(10,["Thiên Mã"])' 'B độ lệch 10 vào hoi tuyệt đối'
m 'hoi(Ta,["Hóa Kỵ"])' 'hoi(8,["Hóa Kỵ"])' 'C độ lệch 8 thay Ta'
m '[r,r+6,r+4,r+8].some' '[r,r+6,r+4,r+7].some' 'D sai ô tam hợp (LV)'
m 'tu(k).some(x=>co(x,n))' 'tu(k).slice(0,3).some(x=>co(x,n))' 'E bỏ một cung (CS)'
m 'truc=r=>[r,r+6,r+4,r+8]' 'truc=r=>[r,r+6,r+4]' 'F bỏ một cung (truc)'
rm m.html

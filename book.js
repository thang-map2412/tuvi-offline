// node book.js app.html — bảng chép trực tiếp từ sách (trang PDF 6–19)
const fs=require('fs'),vm=require('vm');
const src=[...fs.readFileSync(process.argv[2],'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).slice(0,-1).join('\n;\n');
const ctx={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))ctx[i]={value:'',dataset:{}};vm.createContext(ctx);
vm.runInContext(src+';var AL;amLich=()=>AL;globalThis.mk=(y,m,d,h,n)=>{AL={y,m,d,leap:false};const L=lapGoc(2000,1,15,h,n);themSao(L);L.hoa(L.yc,"Hóa ","phu");return L};',ctx);
const Z='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' '),m=x=>((x%12)+12)%12,w=s=>s.split(' ').map(x=>Z.indexOf(x));
const can={'Lộc Tồn':w('Dần Mão Tỵ Ngọ Tỵ Ngọ Thân Dậu Hợi Tý'),'Thiên Khôi':w('Sửu Tý Hợi Hợi Sửu Tý Ngọ Ngọ Mão Mão'),'Thiên Việt':w('Mùi Thân Dậu Dậu Mùi Thân Dần Dần Tỵ Tỵ'),
'Lưu Hà':w('Dậu Tuất Mùi Thìn Tỵ Ngọ Thân Mão Hợi Dần'),'Thiên Trù':w('Tỵ Ngọ Tý Tỵ Ngọ Thân Dần Ngọ Dậu Tuất'),'Văn Tinh':w('Tỵ Ngọ Thân Dậu Thân Dậu Hợi Tý Dần Mão'),
'Thiên Quan':w('Mùi Thìn Tỵ Dần Mão Dậu Hợi Dậu Tuất Ngọ'),'Thiên Phúc':w('Dậu Thân Tý Hợi Mão Dần Ngọ Tỵ Ngọ Tỵ')};
// theo Chi: thứ tự [Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi]
const tam={'Đào Hoa':w('Dậu Ngọ Mão Tý'),'Thiên Mã':w('Dần Hợi Thân Tỵ'),'Kiếp Sát':w('Tỵ Dần Hợi Thân'),'Hoa Cái':w('Thìn Sửu Tuất Mùi')};
// trang 7–8: mỗi cục, ngày theo cung Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn
const tv={2:'8,9|10,11|12,13|14,15|16,17|18,19|20,21|22,23|1,24,25|2,3,26,27|4,5,28,29|6,7,30',3:'4,12,14|7,15,17|10,18,20|13,21,23|16,24,26|19,27,29|22,30|25|2,28|3,5|6,8|1,9,11',
4:'6,16,19,25|10,20,23,29|14,21,27|18,28|22|26|1,30|5|3,9|4,7,13|8,11,17|2,12,15,21',5:'8,20,24|1,13,25,29|6,18,30|11,23|16,28|21|2,26|7|4,12|5,9,17|10,14,22|3,15,19,27',6:'10,24,29|2,16,30|8,22|14,28|1,20|7,26|3,13|9,19|5,15,25|6,11,21|12,17,27|4,18,23'};
for(const c in tv){const d=tv[c].split(/[|,]/).map(Number),thieu=[...Array(30)].map((_,i)=>i+1).filter(x=>!d.includes(x)),trung=[...new Set(d.filter((x,i)=>d.indexOf(x)!==i))];if(thieu.length||trung.length)console.log('Bảng cục',c,'thiếu',thieu,'trùng',trung)}
const bad={},hit=(s,k)=>{(bad[s]??=new Set).add(k)};
const names=(L,c)=>[...L.P[c].main,...L.P[c].phu];
const at=(L,s)=>[...Array(12).keys()].filter(c=>names(L,c).some(x=>x===s));
const eq=(L,s,z,k)=>{const a=at(L,s);if(a.length!==1||a[0]!==m(z))hit(s,k+': sách '+Z[m(z)]+', app '+a.map(i=>Z[i]))};
for(let y=1924;y<1984;y++){const c=(y+6)%10,z=m(y+8);for(let g=0;g<12;g++){const L=ctx.mk(y,1,1,g*2,true);
 for(const s in can)eq(L,s,can[s][c],'can'+c);
 const t=[8,0,4].includes(z)?0:[5,9,1].includes(z)?1:[2,6,10].includes(z)?2:3;for(const s in tam)eq(L,s,tam[s][t],'chi'+z);
 eq(L,'Phá Toái',w('Tỵ Sửu Dậu')[z%3],'chi'+z);
 const q=Math.floor(m(z+1)/3);eq(L,'Cô Thần',w('Dần Tỵ Thân Hợi')[q],'chi'+z);eq(L,'Quả Tú',w('Tuất Sửu Thìn Mùi')[q],'chi'+z);
 eq(L,'Thiên Không',z+1,'chi'+z);eq(L,'Đẩu Quân',z+g,'g'+g);}}
for(const k in bad)console.log(k,[...bad[k]].slice(0,3));
console.log('Sao đã đối chiếu',Object.keys(can).length+Object.keys(tam).length+5,'; sao lệch',Object.keys(bad).length);
const HOA='Liêm Trinh,Phá Quân,Vũ Khúc,Thái Dương|Thiên Cơ,Thiên Lương,Tử Vi,Thái Âm|Thiên Đồng,Thiên Cơ,Văn Xương,Liêm Trinh|Thái Âm,Thiên Đồng,Thiên Cơ,Cự Môn|Tham Lang,Thái Âm,Hữu Bật,Thiên Cơ|Vũ Khúc,Tham Lang,Thiên Lương,Văn Khúc|Thái Dương,Vũ Khúc,Thái Âm,Thiên Đồng|Cự Môn,Thiên Lương,Văn Khúc,Văn Xương|Thiên Lương,Tử Vi,Tả Phụ,Vũ Khúc|Phá Quân,Cự Môn,Thái Âm,Tham Lang'.split('|').map(x=>x.split(','));
let n=0,e=[],ts=new Set;const O=w('Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn');
for(let y=1924;y<1984;y++)for(let th=1;th<=12;th++)for(let d=1;d<=30;d+=1){const L=ctx.mk(y,th,d,(d%12)*2,true),c=(y+6)%10;
 const i=tv[L.cuc]?.split('|').findIndex(x=>x.split(',').map(Number).includes(d));if(!(L.cuc===4&&(d===21||d===24))){n++;if(at(L,'Tử Vi')[0]!==O[i])e.push('TV')}
 ['Lộc','Quyền','Khoa','Kỵ'].forEach((h,k)=>{const s=HOA[c][k],a=at(L,s)[0];if(!names(L,a).some(x=>x.startsWith('Hóa '+h)))e.push('Hóa '+h+' '+s)});
 const S={2:8,3:11,4:5,5:8,6:2}[L.cuc],dr=(y%2==0)?1:-1;for(let q=0;q<12;q++)if(!String(L.trangSinh(m(S+dr*q))).startsWith('Tràng Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng'.split('|')[0])&&q==0)e.push('TS '+L.trangSinh(S))}
console.log('Tử Vi/Tứ Hóa:',n,'lượt; lệch',e.length,[...new Set(e)].slice(0,4));console.log([...ts].slice(0,2));

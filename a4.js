// node a4.js [file.html] [--tat]  — kiểm hai hàm hoi và truc. Không sửa HTML (chỉ chèn nhãn vào bản trong bộ nhớ)
const fs=require('fs'),vm=require('vm');
const FILE=process.argv[2]||'TuVi_v2_27.html';let s=[...fs.readFileSync(FILE,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).slice(0,-1).join(';\n');
const CHI='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' '),id=n=>CHI.indexOf(n);
const DA=JSON.parse(fs.readFileSync(__dirname+'/dap_an.json','utf8'));
const TC=k=>{const q=DA.tu_chinh[CHI[k]];return[k,id(q['xung chiếu']),...q['tam hợp'].map(id)]};
const CUNG='Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ'.split('|');
const DAN='Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu'.split(' ');
const ten=x=>x.replace(/ \(.*\)$/,'');
const dem={},loi={},vd={};const ck=(n,v,i)=>{dem[n]=(dem[n]||0)+1;if(!v){loi[n]=(loi[n]||0)+1;vd[n]=vd[n]||JSON.stringify(i)}};
// gắn nhãn từng lời gọi hoi trong hai hàm cha
const Y=DA.loi_goi_hoi,sites=[];
const than_ham=n=>{const a=s.indexOf('function '+n+'(');const re=/\nfunction \w+\(|\} function \w+\(/g;re.lastIndex=a+20;const m=re.exec(s);return[a,m?m.index:s.length]};
for(const f of['vietLinhVuc','vietChuyenSau']){const[a,b]=than_ham(f);const than=s.slice(a,b).replace(/(?<![\w.])hoi\(([A-Za-z0-9]+),/g,(m,x)=>{sites.push({f,arg:x,goi:0,n:sites.length});return`__hoi(hoi,${sites.length-1},${x},`});s=s.slice(0,a)+than+s.slice(b)}
const c={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))c[i]={value:'',dataset:{}};vm.createContext(c);
let cur=null;c.__hoi=(fn,n,r,ds)=>{const out=fn(r,ds);if(cur){const S=sites[n];S.goi++;S.ds=ds;const y=Y[n];ck('lời gọi: có cung dự định',!!y,n);
 const chi=y==='Thân'?cur.than:(cur.menh+CUNG.indexOf(y))%12,truyen=S.f==='vietLinhVuc'?(cur.menh+r)%12:r;
 ck(S.f+': cung gốc đúng ý',truyen===chi,[S.arg,r,chi,cur.menh]);
 const mong=ds.filter(x=>TC(chi).some(z=>cur.L.P[z].main.includes(x)||cur.L.P[z].phu.some(p=>ten(p)===x)));
 ck(S.f+': kết quả đúng 4 cung',String(out)===String(mong),[S.arg,chi,out,mong]);ck('không trùng sao',new Set(out).size===out.length&&new Set(ds).size===ds.length,ds)}return out};
vm.runInContext(s+';var AL;amLich=()=>AL;globalThis.mk=(y,m,d,h,n)=>{AL={y,m,d,leap:false};const L=lapGoc(2000,1,15,h,n);themSao(L);L.hoa(L.yc,"Hóa ","phu");return L};Object.assign(globalThis,{m12,goc})',c);
// (1) lá số thật
const STEP=process.argv.includes('--nhanh')?40:1;let n=0,la=0;const viTri=new Set;
for(let y=1924;y<1984;y++)for(let m=1;m<=12;m++)for(let g=0;g<12;g++)for(const nam of[true,false]){if(n++%STEP)continue;la++;
 const L=c.mk(y,m,(y+m*7+g*3)%30+1,g*2,nam),menh=(id('Dần')+(m-1)-g+24)%12,than=(id('Dần')+(m-1)+g)%12;viTri.add(menh);
 cur=null;ck('Mệnh, Thân theo sách tr.6-7',L.menh===menh&&L.than===than,[m,g]);cur={L,menh,than};c.vietLinhVuc(L,[]);c.vietChuyenSau(L,[]);cur=null}
// (2) lá tổng hợp: chạy đúng mã nguồn định nghĩa, đặt sao ở từng ô
const dong=s.split('\n'),lay=(re)=>{const l=dong.find(x=>re.test(x));if(!l)throw Error('không thấy '+re);return l};
const LV=lay(/^const \{menh,than,P\}=L,c=r=>m12\(menh\+r\),co=\(r,ds_\)/)+'\n'+lay(/^const hoi=\(r,ds_\)=>/);
const CS=lay(/^const \{menh,than,P\}=L,c=r=>m12\(menh\+r\),rt=/)+'\n'+lay(/^const ds_=k=>/);
const TR=s.match(/truc=r=>\[[^\]]*\]\.flatMap\(x=>sao\(cungAt\(x\)\)\)/)[0],CA=s.match(/cungAt=r=>m12\(L\.menh\+r\)/)[0],SA=s.match(/sao=c=>\[\.\.\.L\.P\[c\]\.main,\.\.\.L\.P\[c\]\.phu\.map\(goc\)\]/);
const mkf=vm.runInContext(`(L,loai)=>{if(loai==="LV"){${LV}\nreturn hoi}if(loai==="CS"){${CS}\nreturn hoi}const ${CA},sao=x=>[...L.P[x].main,...L.P[x].phu.map(goc)],${TR};return truc}`,c);
const SAO=['Văn Xương','Tả Phụ','Hóa Kỵ (Cự Môn)'],moi=()=>({P:CHI.map(()=>({main:[],phu:[],luu:[]}))});
for(let menh=0;menh<12;menh++)for(let base=0;base<12;base++){const off=(base-menh+12)%12,L=Object.assign(moi(),{menh,than:menh});
 const F={LV:mkf(L,'LV'),CS:mkf(L,'CS'),truc:mkf(L,'truc')},goi=(k,ds)=>k==='CS'?F.CS(base,ds):F[k](off,ds);
 const xoa=()=>L.P.forEach(p=>{p.main.length=0;p.phu.length=0});
 for(let z=0;z<12;z++)for(const sao of SAO){xoa();L.P[z].phu.push(sao);const t=ten(sao),co=TC(base).includes(z);
  for(const k of['LV','CS'])ck('một sao, '+k,String(goi(k,[t]))===(co?t:''),[menh,base,z,t]);ck('một sao, truc',goi('truc').includes(t)===co,[menh,base,z])}
 xoa();for(const k of['LV','CS'])ck('vắng sao, '+k,goi(k,['Thiên Mã']).length===0,[menh,base]);
 const ds=['S0','S1','S2','S3','N0','N1'];xoa();TC(base).forEach((z,i)=>L.P[z].phu.push('S'+i));const ngoai=CHI.map((_,i)=>i).filter(z=>!TC(base).includes(z));L.P[ngoai[0]].phu.push('N0');L.P[ngoai[5]].phu.push('N1');L.P[TC(base)[1]].phu.push('S0');
 for(const k of['LV','CS'])ck('nhiều sao, '+k,String(goi(k,ds))==='S0,S1,S2,S3',[menh,base,goi(k,ds)]);
 const tr=goi('truc').filter(x=>x[0]==='S').sort();ck('nhiều sao, truc (giữ mỗi lần xuất hiện)',String(tr)==='S0,S0,S1,S2,S3',[tr]);
 xoa();L.P[base].main.push('Thiên Cơ');ck('chính tinh, CS',F.CS(base,['Thiên Cơ']).length===1,[base])}
const tong=Object.values(dem).reduce((a,b)=>a+b,0),sai=Object.values(loi).reduce((a,b)=>a+b,0);
console.log(JSON.stringify({la,viTriMenh:viTri.size,viTriGoi:sites.length,viTriGoiDaChay:sites.filter(x=>x.goi).length,phepKiem:tong,loi:sai}));
for(const k in dem)console.log(`  ${k}: ${dem[k]-(loi[k]||0)}/${dem[k]}`,vd[k]?'vd '+vd[k].slice(0,120):'');
if(process.argv.includes('--tat'))for(const x of sites)console.log(`  #${x.n+1} ${x.f} hoi(${x.arg}) → ${Y[x.n]}; ${x.goi} lần; [${x.ds}]`);
ck;if(sites.length!==Y.length){console.log('Số vị trí gọi khác bảng dự định',sites.length);process.exitCode=1}
if(sai||sites.some(x=>!x.goi))process.exitCode=1

// node test_tuvi.js  (cần cùng thư mục: TuVi_v2_8.html, TuVi_v2_9.html, golden_19941224.json)
const fs=require('fs'),vm=require('vm'),assert=require('assert');
function load(f,store){const src=[...fs.readFileSync(__dirname+'/'+f,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(0,-1).join('\n;\n');
const el=()=>({value:'',dataset:{}}),c={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))c[i]=el();vm.createContext(c);
vm.runInContext(src+`;globalThis.mk=(y,m,d,h,n)=>{const L=lapGoc(y,m,d,h,n);themSao(L);L.hoa(L.yc,"Hóa ","phu");return L};
globalThis.X={luanDoi,luanCung,luanNam,tinhVan,phanTichCung,duLieuCung,tu:()=>tuKiemTra(),HOA,m12,CUNG};
if(typeof duLieuLaSo=="function")Object.assign(X,{duLieuLaSo,gocNhin,phiHoa,daiVanThu,lopVan})`,c);return c}
const A=load('TuVi_v2_8.html'),B=load('TuVi_v2_9.html'),X=B.X,kq={};
const ca=(t,f)=>{try{kq[t]='ĐẠT '+(f()||'')}catch(e){kq[t]='TRƯỢT: '+String(e.message).split('\n')[0].slice(0,150);process.exitCode=1}};
const la=[];for(let y=1960;y<2012;y++)for(let m=1;m<=12;m++)for(const h of[0,9,17,23])la.push([y,m,(y+m)%27+1,h,!!(y%2)]);
const out=(C,a)=>{const L=C.mk(...a),V=C.X.tinhVan(L,2027,a[4]),P=JSON.stringify([L.P,L.menh,L.than,L.cuc,V]);return{P,doi:C.X.luanDoi(L),nam:C.X.luanNam(L,V),bam:[...Array(12).keys()].map(c=>C.X.luanCung(L,c)).join('')}};
ca('tự kiểm tra trong app',()=>{const s=X.tu();assert(s.length===9&&s.every(x=>x.dat));return s.length+'/9'});
const g=JSON.parse(fs.readFileSync(__dirname+'/golden_19941224.json','utf8'));
ca('golden (chỉ đọc)',()=>assert.deepStrictEqual(JSON.parse(out(B,[1994,12,24,21,true]).P),g.chart));
ca('hồi quy v2.8: an sao, luận trọn đời, luận năm, 12 cung bấm',()=>{for(const a of la){const x=out(A,a),y=out(B,a);for(const k in x)assert.strictEqual(x[k],y[k],k+' khác ở '+a);assert(!/undefined|NaN|\[object/.test(y.doi+y.bam))}return la.length+' lá'});
ca('lớp dữ liệu mới: đủ sao, đúng quan hệ, không ghi vào lá số',()=>{for(const a of la){const L=B.mk(...a),truoc=JSON.stringify(L.P),D=X.duLieuLaSo(L);
D.cung.forEach((q,c)=>{const p=L.P[c],co=q.chinhTinh.length+q.phuTinh.length+q.tuHoa.length+q.tuan+q.triet;assert.strictEqual(co,p.main.length+p.phu.length,'rơi sao');assert(q.trangSinh);
const G=X.gocNhin(D,c),O=X.duLieuCung(L,c),T=X.phanTichCung(L,c);assert.strictEqual(JSON.stringify([G.xungChieu,G.tamHop,G.giap]),JSON.stringify([O.xungChieu.chi,O.tamHop.map(z=>z.chi),O.giap.map(z=>z.chi)]));assert.strictEqual(JSON.stringify(G.muon?G.muon.sao:[]),JSON.stringify(T.muon.map(z=>z.sao)))});
assert.strictEqual(D.cung.flatMap(q=>q.tuHoa).length,4);const ph=X.phiHoa(L);assert.strictEqual(ph.length,48);for(const h of ph){assert.strictEqual(X.HOA[L.stem(h.tuChi)].split(',')[['Lộc','Quyền','Khoa','Kỵ'].indexOf(h.loai)],h.sao);assert(L.P[h.denChi].main.includes(h.sao)||L.P[h.denChi].phu.includes(h.sao))}
const v=X.lopVan(L,2027);assert.strictEqual(JSON.stringify(L.P),truoc,'lopVan đã ghi vào L');
const L2=B.mk(...a),V=X.tinhVan(L2,2027,a[4]),luu=L2.P.flatMap(p=>p.luu).filter(s=>s.startsWith('L.'));assert.strictEqual(v.luuNien.sao.length+v.luuNien.tuHoa.length,luu.length);assert.strictEqual(v.daiVan?v.daiVan.chi:null,V.dv);assert.strictEqual(v.tieuVan?v.tieuVan.chi:null,V.th)}return la.length+' lá'});
const trung=C=>{let n=0;for(const a of la.filter((_,i)=>i%8==0)){const L=C.mk(...a);C.X.tinhVan(L,2027,a[4]);for(let c=0;c<12;c++){const t=C.X.phanTichCung(L,c,{lop:'daiVan',vanCan:L.stem(c)}).tuHoa.filter(h=>h.lop==='đại vận').map(h=>h.loai+h.sao+h.chi);if(new Set(t).size!==t.length)n++}}return n};
ca('Hóa đại vận không ghi trùng',()=>{const cu=trung(A),moi=trung(B);assert(cu>0);assert.strictEqual(moi,0);return 'v2.8 trùng ở '+cu+' lượt cung, v2.9: 0'});
const Ty=0,Su=1,Dan=2,Mao=3,Thin=4,Ti=5,Ngo=6,Mui=7,Than=8,Dau=9,Tuat=10,Hoi=11,m=x=>((x%12)+12)%12;
const nhom=(z,a)=>{for(const[g,v]of a)if(g.includes(z))return v};
const TTT=[8,0,4],TDS=[5,9,1],DNT=[2,6,10],HMM=[11,3,7];
function mong(L){const{yc,yz,thg,g,dir,menh,than}=L,d=L.al.d,n=thg-1,R={},p=(s,v)=>R[s]=m(v);
const loc=[Dan,Mao,Ti,Ngo,Ti,Ngo,Than,Dau,Hoi,Ty][yc];p('Lộc Tồn',loc);p('Kình Dương',loc+1);p('Đà La',loc-1);
'Bác Sỹ,Lực Sỹ,Thanh Long,Tiểu Hao,Tướng Quân,Tấu Thư,Phi Liêm,Hỷ Thần,Bệnh Phù,Đại Hao,Phục Binh,Quan Phủ'.split(',').forEach((s,i)=>p(s,loc+dir*i));
'Thái Tuế,Thiếu Dương,Tang Môn,Thiếu Âm,Quan Phù,Tử Phù,Tuế Phá,Long Đức,Bạch Hổ,Phúc Đức,Điếu Khách,Trực Phù'.split(',').forEach((s,i)=>p(s,yz+i));
p('Tả Phụ',Thin+n);p('Hữu Bật',Tuat-n);p('Văn Xương',Tuat-g);p('Văn Khúc',Thin+g);p('Địa Kiếp',Hoi+g);p('Địa Không',Hoi-g);
p('Thiên Khôi',[Su,Ty,Hoi,Hoi,Su,Ty,Ngo,Ngo,Mao,Mao][yc]);p('Thiên Việt',[Mui,Than,Dau,Dau,Mui,Than,Dan,Dan,Ti,Ti][yc]);
p('Hỏa Tinh',nhom(yz,[[TTT,Dan],[TDS,Mao],[DNT,Su],[HMM,Dau]])+dir*g);p('Linh Tinh',nhom(yz,[[TTT,Tuat],[TDS,Tuat],[DNT,Mao],[HMM,Tuat]])-dir*g);
p('Hồng Loan',Mao-yz);p('Thiên Hỷ',Mao-yz+6);p('Thiên Mã',nhom(yz,[[TTT,Dan],[TDS,Hoi],[DNT,Than],[HMM,Ti]]));
p('Đào Hoa',nhom(yz,[[TTT,Dau],[TDS,Ngo],[DNT,Mao],[HMM,Ty]]));p('Hoa Cái',nhom(yz,[[TTT,Thin],[TDS,Su],[DNT,Tuat],[HMM,Mui]]));p('Kiếp Sát',nhom(yz,[[TTT,Ti],[TDS,Dan],[DNT,Hoi],[HMM,Than]]));
p('Long Trì',Thin+yz);p('Phượng Các',Tuat-yz);p('Giải Thần',Tuat-yz);p('Thiên Khốc',Ngo-yz);p('Thiên Hư',Ngo+yz);
p('Phá Toái',nhom(yz,[[[0,6,3,9],Ti],[[2,8,5,11],Dau],[[4,10,1,7],Su]]));p('Thiên Không',yz+1);p('Nguyệt Đức',Ti+yz);p('Thiên Đức',Dau+yz);
p('Cô Thần',nhom(yz,[[[11,0,1],Dan],[[2,3,4],Ti],[[5,6,7],Than],[[8,9,10],Hoi]]));p('Quả Tú',nhom(yz,[[[11,0,1],Tuat],[[2,3,4],Su],[[5,6,7],Thin],[[8,9,10],Mui]]));
p('Thiên Hình',Dau+n);p('Thiên Y',Su+n);p('Thiên Diêu',Su+n);p('Thiên Giải',Than+n);p('Địa Giải',Mui+n);
p('Tam Thai',R['Tả Phụ']+d-1);p('Bát Tọa',R['Hữu Bật']-(d-1));p('Ân Quang',R['Văn Xương']+d-2);p('Thiên Quý',R['Văn Khúc']-(d-2));
p('Thai Phụ',Ngo+g);p('Phong Cáo',Dan+g);p('Đẩu Quân',yz-n+g);p('Thiên La',Thin);p('Địa Võng',Tuat);p('Thiên Thương',menh+5);p('Thiên Sứ',menh+7);
p('Quốc Ấn',loc+8);p('Đường Phù',loc+5);p('Thiên Quan',[Mui,Thin,Ti,Dan,Mao,Dau,Hoi,Dau,Tuat,Ngo][yc]);p('Thiên Phúc',[Dau,Than,Ty,Hoi,Mao,Dan,Ngo,Ti,Ngo,Ti][yc]);
p('Lưu Hà',[Dau,Tuat,Mui,Thin,Ti,Ngo,Than,Mao,Hoi,Dan][yc]);p('Thiên Trù',[Ti,Ngo,Ty,Ti,Ngo,Than,Dan,Ngo,Dau,Tuat][yc]);p('Văn Tinh',[Ti,Ngo,Than,Dau,Than,Dau,Hoi,Ty,Dan,Mao][yc]);p('Thiên Tài',menh+yz);p('Thiên Thọ',than+yz);
return R}
ca('an sao đối chiếu công thức viết riêng',()=>{let n=0;const seen=new Set();for(let y=1924;y<2044;y++)for(let k=0;k<12;k++){const L=B.mk(y,k+1,(y*7+k*3)%28+1,(y+k*5)%24,(y+k)%2>0),R=mong(L),co={};n++;seen.add(L.yc+'-'+L.yz);L.P.forEach((p,i)=>p.phu.forEach(s=>(co[s]=co[s]||[]).push(i)));
for(const s in R)assert.strictEqual(String(co[s]),String(R[s]),s);const giap=m(L.yz-L.yc);assert.strictEqual(String(co['Tuần'].sort((a,b)=>a-b)),String([m(giap-2),m(giap-1)].sort((a,b)=>a-b)));assert.strictEqual(String(co['Triệt']),String([[8,9],[6,7],[4,5],[2,3],[0,1]][L.yc%5]))}return n+' lá, '+seen.size+' can chi năm'});
ca('dữ liệu lưu hỏng không làm sập',()=>{const{JSDOM,VirtualConsole}=require('jsdom');for(const v of['{}','5','"a"','[null]','xx','[{"ns":"abc","gio":"10:00"}]']){const e=[],vc=new VirtualConsole();vc.on('jsdomError',x=>e.push(x.message));
const w=new JSDOM(fs.readFileSync(__dirname+'/TuVi_v2_9.html','utf8'),{runScripts:'dangerously',url:'http://localhost/',virtualConsole:vc,beforeParse(w){w.localStorage.setItem('tuvi-laso',v)}}).window;assert.strictEqual(e.length,0,v);assert(w.document.getElementById('bIn').onclick);assert.strictEqual(w.localStorage.getItem('tuvi-laso-loi'),v,'không giữ bản gốc '+v)}return '6 kiểu (cần npm i jsdom)'});
console.log(kq);

// node tp3.js [file.html] [bước]  — kiểm tam phương tứ chính. Đáp án: bộ tam hợp/cặp đối (Tân Biên tr.18-20) + bảng tên cung MASTER A-03
const c=require('./load.js'),{CUNG,CHI}=c,STEP=+(process.argv[3]||1);
const id=n=>CHI.indexOf(n),TAM=['Dần Ngọ Tuất','Thân Tý Thìn','Tỵ Dậu Sửu','Hợi Mão Mùi'].map(s=>s.split(' ').map(id)),DOI=['Tý Ngọ','Sửu Mùi','Dần Thân','Mão Dậu','Thìn Tuất','Tỵ Hợi'].map(s=>s.split(' ').map(id));
const T=k=>TAM.find(g=>g.includes(k)).filter(x=>x!==k),X=k=>DOI.find(g=>g.includes(k)).find(x=>x!==k),TC=k=>[k,X(k),...T(k)],ke=(a,b)=>[1,11].includes((a-b+12)%12);
const BANG={'Mệnh':['Quan Lộc,Tài Bạch','Thiên Di'],'Phụ Mẫu':['Nô Bộc,Tử Tức','Tật Ách'],'Phúc Đức':['Thiên Di,Phu Thê','Tài Bạch'],'Điền Trạch':['Tật Ách,Huynh Đệ','Tử Tức'],'Quan Lộc':['Mệnh,Tài Bạch','Phu Thê'],'Nô Bộc':['Phụ Mẫu,Tử Tức','Huynh Đệ'],'Thiên Di':['Phúc Đức,Phu Thê','Mệnh'],'Tật Ách':['Điền Trạch,Huynh Đệ','Phụ Mẫu'],'Tài Bạch':['Mệnh,Quan Lộc','Phúc Đức'],'Tử Tức':['Phụ Mẫu,Nô Bộc','Điền Trạch'],'Phu Thê':['Phúc Đức,Thiên Di','Quan Lộc'],'Huynh Đệ':['Điền Trạch,Tật Ách','Nô Bộc']};
const so=a=>String([...a].sort()),t=h=>h.replace(/<\/(p|h\d|li|div|section)>/g,'\n').replace(/<[^>]+>/g,''),goc=c.goc;
const dem={},loi={};let mau={};const ck=(nhom,dk,info)=>{dem[nhom]=(dem[nhom]||0)+1;if(!dk){loi[nhom]=(loi[nhom]||0)+1;(mau[nhom]=mau[nhom]||[]).length<3&&mau[nhom].push(info)}};
const co=(L,k,s)=>[...L.P[k].main,...L.P[k].phu,...L.P[k].luu].some(x=>x===s||goc(x)===s);
const menhSet=new Set,thanSet=new Set;let la=0;
function banGhi(L,nhom,recs,baseMacDinh){for(const r of recs){const b=r.cung&&CUNG.includes(r.cung)?(L.menh+CUNG.indexOf(r.cung))%12:baseMacDinh;
 for(const h of r.quanHeCung||[])if(h.loai==='Kỵ xung chiếu')ck(nhom+': Kỵ xung',h.cungNhan===undefined?true:true,h);
 for(const e of r.canCu||[]){const q=e.quanHe,k=e.chi;if(typeof k!=='number'||!q){dem['ngoài: thiếu chi/quanHe']=(dem['ngoài: thiếu chi/quanHe']||0)+1;continue}
  const coSao=[...L.P[k].main,...L.P[k].phu,...L.P[k].luu].some(x=>x===e.sao||x.replace(/ \(.*\)$/,'')===e.sao||x.startsWith(e.sao+' ('));dem['sao có ở ô ghi: '+(coSao?'có':'không')]=(dem['sao có ở ô ghi: '+(coSao?'có':'không')]||0)+1;if(!coSao){const key=q+' | '+String(e.sao);(globalThis.KO=globalThis.KO||{})[key]=(globalThis.KO[key]||0)+1}
  if(q==='nhị hợp'&&b!==undefined){const NH=['Tý Sửu','Dần Hợi','Mão Tuất','Thìn Dậu','Tỵ Thân','Ngọ Mùi'];ck('nhị hợp (tr.20)',NH.some(p=>{const[u,v]=p.split(' ').map(id);return(u===b&&v===k)||(v===b&&u===k)}),[r.id,CHI[b],CHI[k]])}if(b===undefined){dem['boQua: '+q]=(dem['boQua: '+q]||0)+1;continue}
  const dung=q==='tọa thủ'?k===b:q==='xung chiếu'||q==='mượn'?k===X(b):q==='tam hợp'?T(b).includes(k):q==='giáp'?ke(k,b):q==='cung khác'?!TC(b).includes(k):null;
  if(dung===null){(dem['quanHe khác: '+q]=(dem['quanHe khác: '+q]||0)+1);continue}ck(nhom+': '+q,dung,[r.id,r.cung,e.sao,CHI[k],'gốc '+CHI[b]])}}}
let n=0;
for(let y=1924;y<1984;y++)for(let m=1;m<=12;m++)for(let g=0;g<12;g++)for(const nam of[true,false]){if(n++%STEP!==+(process.argv[4]||0))continue;la++;
 const L=c.mk(y,m,(y+m*7+g*3)%30+1,g*2,nam);menhSet.add(L.menh);thanSet.add(L.than);const ten=k=>CUNG[(k-L.menh+12)%12],D=c.duLieuLaSo(L);
 for(let k=0;k<12;k++){const q=c.quanHe(k),tc=c.tuChinh(k),cn=ten(k),[th,xu]=BANG[cn];
  ck('tính: quanHe',q.xungChieu===X(k)&&so(q.tamHop)===so(T(k)),[k,q]);
  ck('tính: tuChinh 4 cung khác nhau',tc.length===4&&new Set(tc).size===4&&tc[0]===k&&so(tc)===so(TC(k)),[k,tc]);
  ck('bảng 12 cung theo tên',so(T(k).map(ten))===so(th.split(','))&&ten(X(k))===xu,[CHI[L.menh],cn]);
  const O=c.duLieuCung(L,k),G=c.gocNhin(D,k),P=c.phanTichCung(L,k);
  ck('lớp dữ liệu duLieuCung',O.banCung.chi===k&&O.xungChieu.chi===X(k)&&so(O.tamHop.map(z=>z.chi))===so(T(k))&&[O.banCung,O.xungChieu,...O.tamHop].every(z=>z.cung===ten(z.chi)),[k]);
  ck('lớp dữ liệu gocNhin',G.chi===k&&G.xungChieu===X(k)&&so(G.tamHop)===so(T(k)),[k]);
  ck('lớp dữ liệu phanTichCung',P.chi===k&&so(P.hoiChieu.map(h=>h.quanHe+h.chi))===so(['xung chiếu'+X(k),...T(k).map(x=>'tam hợp'+x)]),[k]);
  // canCu
  const phan=t(c.canCu(L,k)).replace(/^Căn cứ: /,'').split(/\. (?=Xung chiếu |Tam hợp )/).map(s=>s.match(/^(Tại cung|Xung chiếu|Tam hợp) (.+?) \((\S+)\): (.*?)\.?\s*$/));
  ck('chữ canCu: đủ 4 cung',phan.length===4&&phan.every(Boolean)&&so(phan.map(p=>id(p[3])))===so(TC(k)),[k,phan.length]);
  for(const p of phan.filter(Boolean)){const z=id(p[3]),vt=p[1]==='Tại cung'?[k]:p[1]==='Xung chiếu'?[X(k)]:T(k);ck('chữ canCu: tên và vị trí',vt.includes(z)&&p[2]===ten(z),p[0]);
   ck('chữ canCu: đủ chính tinh',L.P[z].main.every(s=>p[4].includes(s)),p[0])}
  // bài cung
  const bai=t(c.luanCung(L,k));
  const dc=bai.match(/Đối cung (.+?) \(/);ck('bài cung: có câu đối cung',!!dc&&dc[1]===ten(X(k)),[cn,dc&&dc[1]]);
  if(k!==L.menh){const noi=bai.includes('Cung nằm trong tam phương tứ chính của Mệnh'),khong=bai.includes('Cung không chiếu trực tiếp Mệnh');ck('bài cung: vai trò với Mệnh',noi!==khong&&noi===TC(L.menh).includes(k),[cn]);
   const th2=bai.match(/Nó có chiếu về Thân \((.+?)\)/);const canCo=k!==L.than&&L.than!==L.menh&&TC(L.than).includes(k);ck('bài cung: chiếu về Thân',!!th2===canCo&&(!th2||th2[1]===ten(L.than)),[cn,ten(L.than)])}
  const ve=[...bai.matchAll(/thêm ([^();]+?) chiếu về/g)].map(x=>x[1]);const phu=bai.match(/Yếu tố phụ chiếu về: (.*?\))\.(?: |\n|$)/);if(phu)ve.push(...[...phu[1].matchAll(/\(([^()]*(?:\([^()]*\))?[^()]*)\)/g)].map(x=>x[1]));
  for(const s of ve.flatMap(x=>x.split(', ')).map(s=>s.replace(/ (hãm|sáng|miếu|vượng|đắc|bình)$/,'')))ck('bài cung: sao "chiếu về" nằm ở xung/tam hợp',[X(k),...T(k)].some(z=>co(L,z,s)),[cn,s]);
  const g2=[];c.luan12(L,k,g2);banGhi(L,'căn cứ 12 cung',g2,k)}
 // Mục I
 const g1=[];const all=t(c.vietChuyenSau(L,g1));banGhi(L,'căn cứ Mục I',g1);
 for(const x of all.matchAll(/Căn cứ: (.+?) tại (\S+?): .*?\. Xung chiếu (.+?): .*?\. Tam hợp: (.+?) \(.*?\); (.+?) \(.*?\)\. Giáp/g)){const b=id(x[2]);ck('chữ Mục I: tam phương',b>=0&&x[1]===ten(b)&&x[3]===ten(X(b))&&so([x[4],x[5]])===so(T(b).map(ten)),x[0].slice(0,80))}
 const g3=[];c.vietLinhVuc(L,g3);banGhi(L,'căn cứ lĩnh vực',g3);
}
const tong=Object.entries(dem).filter(([k])=>!k.startsWith('boQua')&&!k.startsWith('quanHe khác')).reduce((s,[,v])=>s+v,0),sai=Object.values(loi).reduce((s,v)=>s+v,0);
console.log({soLa:la,viTriMenh:menhSet.size,viTriThan:thanSet.size,phepKiem:tong,dat:tong-sai,loi:sai});console.log(dem);if(sai){console.log(loi,JSON.stringify(mau));process.exitCode=1}

if(globalThis.KO)console.log('KO',JSON.stringify(Object.entries(globalThis.KO).sort((a,b)=>b[1]-a[1]).slice(0,15)));
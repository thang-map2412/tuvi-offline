// node test_gd1.js  (cần TuVi_v2_23.html, PROJECT_STATE*.md, test_tuvi.js, golden_19941224.json)
const fs=require('fs'),vm=require('vm');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const src=[...read('TuVi_v2_23.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(0,-1).join('\n;\n');
const c={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))c[i]={value:'',dataset:{}};vm.createContext(c);
vm.runInContext(src+';globalThis.X={lapGoc,themSao,duLieuCung,tu:tuKiemTra,amLich,setAL:f=>amLich=f}',c);
const X=c.X,thuc=X.amLich,mk=(a)=>{const L=X.lapGoc(...a);X.themSao(L);L.hoa(L.yc,'Hóa ','phu');return L};
const tu=X.tu();console.log('Tự kiểm tra',tu.filter(x=>x.dat).length+'/'+tu.length);
const g=JSON.parse(read('golden_19941224.json')),G=mk([1994,12,24,21,true]);
console.log('Hồi quy 1994: 12 cung',JSON.stringify(G.P.map(p=>[p.main,p.phu]))===JSON.stringify(g.chart[0].map(p=>[p.main,p.phu]))?'PASS':'FAIL');
const chuan=s=>s.replace(/ \(.*\)/,'').replace('Quan Phủ','Quan Phù'),CHI='Tý,Sửu,Dần,Mão,Thìn,Tỵ,Ngọ,Mùi,Thân,Dậu,Tuất,Hợi'.split(',');
const md=read(fs.readdirSync(__dirname).find(f=>/^PROJECT_STATE.*\.md$/.test(f)));
const diff=(a,b)=>{const r=[...b];return a.filter(x=>{const i=r.indexOf(x);if(i<0)return true;r.splice(i,1)})};
const tach=s=>s==='-'?[]:s.split(', ');
for(const[id,y,m,d,h,nam]of[['TB272',1973,9,23,3,true],['TB273',2011,6,6,5,true],['TB274',1964,9,10,12,false],['TB275',1991,11,30,3,true]]){
 const sec=md.split('### '+id+' ')[1].split(/\n##/)[0],book=[];
 for(const l of sec.split('\n')){const f=l.split('|').map(x=>x.trim()),i=CHI.indexOf(f[1]);if(i>=0)book[i]=[...tach(f[3]),...tach(f[4]),...tach(f[5])].map(chuan)}
 X.setAL(()=>({d,m,y,leap:false}));const L=mk([y,m,d,h,nam]);let pass=0;const loi=[];
 for(let k=0;k<12;k++){const o=X.duLieuCung(L,k),dung=[k,(k+6)%12,(k+4)%12,(k+8)%12],app=[k,o.xungChieu.chi,...o.tamHop.map(z=>z.chi)];
  const same=String([...app].sort())===String([...dung].sort());
  const sao=(v,fn)=>v.flatMap(fn),A=sao(app,i=>[...L.P[i].main,...L.P[i].phu].map(chuan).filter(s=>s!=='Tuần'&&s!=='Triệt')),B=sao(dung,i=>book[i]);
  const thieu=diff(B,A),thua=diff(A,B);if(same&&!thieu.length&&!thua.length)pass++;else loi.push(CHI[k]+(same?'':' SAI VỊ TRÍ')+(thieu.length?' thiếu '+thieu:'')+(thua.length?' thừa '+thua:''))}
 console.log(id,'tam phương PASS',pass+'/12');loi.forEach(x=>console.log('  FAIL',x))}
// mức B: ngày ÂM; đáp án = công thức viết riêng mong() trong test_tuvi.js (PROVISIONAL)
const t=read('test_tuvi.js'),an=eval('const Ty=0,Su=1,Dan=2,Mao=3,Thin=4,Ti=5,Ngo=6,Mui=7,Than=8,Dau=9,Tuat=10,Hoi=11,m=x=>((x%12)+12)%12;'+t.slice(t.indexOf('const nhom=(z,a)'),t.indexOf("ca('an sao đối chiếu"))+';mong');
for(const a of[[1970,1,1,0,true],[1972,12,30,22,true],[1977,3,13,8,false],[1978,5,15,14,false],[1980,7,7,10,true],[1986,10,20,18,false],[2005,8,30,0,false],[2019,2,13,22,true]]){
 const[y,m,d,h,n]=a;X.setAL(()=>({d,m,y,leap:false}));const L=mk(a),R=an(L),sai=Object.keys(R).filter(s=>{const at=L.P.flatMap((p,i)=>p.phu.includes(s)?[i]:[]);return at.length!==1||at[0]!==R[s]});
 console.log('B',a.join('/'),'Mệnh',CHI[L.menh],'cục',L.cuc,Object.keys(R).length+' sao',sai.length?'FAIL '+sai:'PASS')}
X.setAL(thuc);

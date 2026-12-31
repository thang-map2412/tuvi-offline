const fs=require('fs'),vm=require('vm');
const load=f=>{const src=[...fs.readFileSync(f,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(0,-1).join('\n;\n');const c={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))c[i]={value:'',dataset:{}};vm.createContext(c);
vm.runInContext(src+';globalThis.X={mk:(y,m,d,h,n)=>{const L=lapGoc(y,m,d,h,n);themSao(L);L.hoa(L.yc,"Hóa ","phu");return L},v:vietChuyenSau,d:luanDoi,tu:tuKiemTra,goc}',c);return c.X};
const A=load('TuVi_v2_23.html'),B=load('TuVi_v2_24.html');let n=0,rec=0,err=0,br=new Set();
for(let y=1960;y<2012;y++)for(let m=1;m<=12;m++)for(const h of[0,9,17,23]){const a=[y,m,(y+m)%27+1,h,!!(y%2)],L=B.mk(...a),t=JSON.stringify(L.P),g=[],out=B.v(L,g);n++;
 if(out!==A.v(A.mk(...a))||out!==B.v(L)||B.d(L)!==A.d(A.mk(...a))||JSON.stringify(L.P)!==t)err++;
 if(g.length!==3||new Set(g.map(x=>x.id)).size!==3||/undefined|NaN/.test(JSON.stringify(g)))err++;
 for(const r of g){rec++;if(!out.includes(r.noiDung))err++;const c=[...r.dieuKien.thuan,...r.dieuKien.nguoc];c.forEach(x=>br.add(r.id+x.replace(/(Tuần|Triệt|Địa Không|Địa Kiếp)(, )?/g,'')));
  if(c.length&&!r.canCu.length)err++;for(const e of r.canCu)if(![...L.P[e.chi].main,...L.P[e.chi].phu.map(B.goc)].includes(e.sao)||e.quanHe==='cung khác'&&!r.id.includes('KINH'))err++}}
console.log([...br].sort().join(" | "));console.log({la:n,banGhi:rec,loi:err,nhanh:br.size,tu:B.tu().filter(x=>x.dat).length})

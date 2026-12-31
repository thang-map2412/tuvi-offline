process.argv[2]='TuVi_v2_26.html';
const fs=require('fs'),vm=require('vm');eval(fs.readFileSync('book.js','utf8').split('\n').slice(2,6).join('\n').replace(/^const (src|ctx)/gm,'var $1'));
const N=s=>s.normalize('NFC').toLowerCase().replace(/qúy/g,'quý').replace(/sỹ/g,'sĩ').replace(/-/g,' ').replace(/\s+/g,' ');
const IN=[[1913,9,23,4,true],[1951,6,6,6,true],[1904,9,10,12,false],[1931,11,30,4,true]];
const CU=vm.runInContext('CUNG',ctx),LS=['L'];
JSON.parse(fs.readFileSync('la.json')).forEach((b,k)=>{const L=ctx.mk(...IN[k]),TS=[...Array(12)].map((_,c)=>L.trangSinh(c));
 const app=c=>[...L.P[c].main,...L.P[c].phu.filter(s=>s!='Tuần'&&s!='Triệt').map(s=>s.replace(/^(Hóa \S+).*/,'$1')),TS[c]];
 const all=[...new Set([...Array(12).keys()].flatMap(app))].sort((a,b)=>b.length-a.length);
 let ok=0,n=0;const D=[];console.log('== tr.'+b.trang,'cục',L.cuc,'Mệnh',L.menh,'Thân',L.than);
 for(let c=0;c<12;c++){const ten=CU[(c-L.menh+12)%12];const re=N(ten).replace('mệnh','mệnh( viên)?').replace('phu thê','(phu thê|thê thiếp|phu quân)');
  const o=b.o.filter(x=>c==(L.menh+2)%12?x.includes('PHÚC ĐỨC'):new RegExp(re,'i').test(N(x)));if(o.length!==1){D.push(ten+': ô='+o.length);continue}
  let t=' '+N(o[0]).replace(/\([mvđbh]\)/g,' ')+' ';const thieu=[];
  for(const s of app(c)){n++;const q=N(s);const i=t.indexOf(q);if(i<0)thieu.push(s);else{ok++;t=t.slice(0,i)+' _ '+t.slice(i+q.length)}}
  const du=all.filter(s=>t.includes(' '+N(s)+' '));
  if(thieu.length||du.length)D.push(`${ten}[${c}]: app có/sách không: ${thieu}; sách có: ${du} | còn: ${t.replace(/_/g,'').replace(N(ten),'').replace(/\d+/g,'').replace(/\s+/g,' ').trim().slice(0,70)}`)}
 console.log(ok+'/'+n,'\n'+D.join('\n'))});

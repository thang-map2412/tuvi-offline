// node tp.js app.html — tam phương tứ chính: dữ liệu và câu "Căn cứ"
process.argv[1];const fs=require('fs'),vm=require('vm');
eval(fs.readFileSync(__dirname+'/book.js','utf8').split('\n').slice(2,6).join('\n').replace(/^const (src|ctx)/gm,'var $1'));
const R=s=>vm.runInContext(s,ctx),CU=R('CUNG'),cc=R('canCu'),tc=R('tuChinh'),Z='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
let n=0,bad=0;const rows={};
for(let y=1960;y<1972;y++)for(let th=1;th<=12;th++)for(let g=0;g<12;g++){const L=ctx.mk(y,th,15,g*2,true);
 for(let c=0;c<12;c++){const t=[c,(c+6)%12,(c+4)%12,(c+8)%12];n++;let ok=String(tc(c))===String(t);
  const seg=cc(L,c).split(/(?=Tại cung |Xung chiếu |Tam hợp )/).slice(1);
  ok=ok&&seg.length===4&&t.every((x,k)=>seg[k].includes(CU[(x-L.menh+12)%12]+' ('+Z[x]+')')&&L.P[x].main.every(s=>seg[k].includes(s)));
  if(!ok)bad++;const r=rows[c]??={chi:Z[c],xung:Z[t[1]],tamhop:Z[t[2]]+', '+Z[t[3]],so:0,lech:0};r.so++;if(!ok)r.lech++}}
console.log('cung|xung|tam hợp|số lượt|lệch');Object.values(rows).forEach(r=>console.log(Object.values(r).join('|')));console.log('Tổng',n,'lệch',bad);

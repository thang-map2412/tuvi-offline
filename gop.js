// node gop.js phan_0.json phan_1.json : gộp, kiểm phủ đủ index 0..17279
const fs=require('fs'),assert=require('assert'),{tongHop}=require('./phan_loai.js');
const P=process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f,'utf8'))),ix=P.flatMap(p=>p.chiSo);
assert.strictEqual(ix.length,17280,'số lá');assert.strictEqual(new Set(ix).size,17280,'trùng lá');assert(ix.every(i=>Number.isInteger(i)&&i>=0&&i<17280),'index ngoài khoảng');
const dem={},loi={},uv={};for(const p of P){for(const[k,x]of Object.entries(p.verified)){dem[k]=(dem[k]||0)+x.tong;loi[k]=(loi[k]||0)+x.loi}
 for(const[k,x]of Object.entries(p.unverified)){const a=uv[k]=uv[k]||{soMuc:0,daSo:0,khop:0};for(const f in a)a[f]+=x[f]}}
const r=tongHop(dem,loi,uv);for(const k of Object.keys(r).filter(k=>/^[A-Z]/.test(k)))assert.strictEqual(r[k],P.reduce((s,p)=>s+p[k],0),'lệch tổng '+k);
console.log(JSON.stringify({soLa:ix.length,phuDu:'0..17279',...r},null,1));if(r.VERIFIED_FAIL)process.exitCode=1;

// node tong_hop.js phan0.json phan1.json — ghép hai phân vùng, kiểm phủ đủ 17.280 lá, không trùng
const fs=require('fs'),P=process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f,'utf8')));
const all=P.flatMap(p=>p.chiSo),set=new Set(all),phu=all.length===17280&&set.size===17280&&Math.min(...set)===0&&Math.max(...set)===17279;
console.log('Lá mỗi phần:',P.map(p=>p.soLa).join(' + '),'| không trùng, phủ 0..17279:',phu);
const sum=k=>P.reduce((a,p)=>a+p[k],0);console.log({VERIFIED_PASS:sum('VERIFIED_PASS'),VERIFIED_FAIL:sum('VERIFIED_FAIL'),UNVERIFIED:sum('UNVERIFIED'),UNVERIFIED_DA_SO:sum('UNVERIFIED_DA_SO'),UNVERIFIED_KHOP:sum('UNVERIFIED_KHOP'),UNVERIFIED_LECH:sum('UNVERIFIED_LECH')});
const g={};for(const p of P)for(const[k,v]of Object.entries(p.verified)){g[k]=g[k]||[0,0];g[k][0]+=v.tong;g[k][1]+=v.loi}
console.log('\nVERIFIED (tổng | lỗi)');for(const[k,v]of Object.entries(g))console.log(`  ${k}: ${v[0]} | ${v[1]}`);
const u={};for(const p of P)for(const[k,v]of Object.entries(p.unverified)){u[k]=u[k]||[0,0,0];u[k][0]+=v.soMuc;u[k][1]+=v.daSo;u[k][2]+=v.khop}
console.log('\nUNVERIFIED (số mục | đã đối chiếu | khớp) — không cộng vào PASS');for(const[k,v]of Object.entries(u))console.log(`  ${k}: ${v.join(' | ')}`);
console.log('\nHiện diện sao ở ô ghi (không phải bằng chứng vị trí đúng, không tính PASS):',P.reduce((a,p)=>[a[0]+p.hienDien_khongTinhPASS.co,a[1]+p.hienDien_khongTinhPASS.khong],[0,0]).join(' có, ')+' không');
if(!phu||sum('VERIFIED_FAIL'))process.exitCode=1;

// Tổng hợp và phân xét kết quả; dùng chung cho tp4.js, gop.js, dot_bien.js
const sum=a=>a.reduce((p,v)=>p+v,0);
function tongHop(dem,loi,uv){const v=Object.fromEntries(Object.entries(dem).map(([k,n])=>[k,{tong:n,loi:loi[k]||0}]));
 const u=Object.fromEntries(Object.entries(uv).map(([k,a])=>[k,{soMuc:a.soMuc,daSo:a.daSo,khop:a.khop,lech:a.daSo-a.khop,chuaSo:a.soMuc-a.daSo}]));
 const V=Object.values(v),U=Object.values(u),F=sum(V.map(x=>x.loi));
 return{VERIFIED_PASS:sum(V.map(x=>x.tong))-F,VERIFIED_FAIL:F,UNVERIFIED:sum(U.map(x=>x.soMuc)),UNVERIFIED_COMPARED:sum(U.map(x=>x.daSo)),UNVERIFIED_MATCH:sum(U.map(x=>x.khop)),UNVERIFIED_MISMATCH:sum(U.map(x=>x.lech)),UNVERIFIED_NOT_COMPARED:sum(U.map(x=>x.chuaSo)),verified:v,unverified:u}}
// mongDoi: tên phép VERIFIED phải bắt được đột biến (null = không có phép VERIFIED phù hợp)
function phanXet(goc,mut,mongDoi){if(!mut)return{ketQua:'FAIL: lỗi chạy',verified:{},unverified:{}};
 const d=(nhom,f)=>Object.fromEntries(Object.entries(mut[nhom]).map(([k,x])=>[k,x[f]-((goc[nhom][k]||{})[f]||0)]).filter(e=>e[1]));
 const verified=d('verified','loi'),unverified=d('unverified','lech');
 const ketQua=mongDoi&&verified[mongDoi]>0?'VERIFIED_FAIL (phép phù hợp bắt được)':Object.keys(verified).length?'FAIL: chỉ phép VERIFIED ngoài dự kiến đổi':Object.keys(unverified).length?'UNVERIFIED_MISMATCH (không phép VERIFIED nào bắt)':'FAIL: lọt';
 return{ketQua,verified,unverified}}
module.exports={tongHop,phanXet};

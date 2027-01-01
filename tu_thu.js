// Tự thử logic phân loại bằng SỐ GIẢ; không phải kết quả kiểm lá số
const assert=require('assert'),fs=require('fs'),{execFileSync}=require('child_process'),{tongHop,phanXet}=require('./phan_loai.js');
const uv=(s,d,k)=>({u:{soMuc:s,daSo:d,khop:k}}),g=tongHop({a:10},{},uv(8,5,5)),m=tongHop({a:10},{},uv(8,5,3)),v=tongHop({a:10},{a:4,u:2},uv(8,5,3));
assert.deepStrictEqual([m.VERIFIED_PASS,m.VERIFIED_FAIL,m.UNVERIFIED,m.UNVERIFIED_COMPARED,m.UNVERIFIED_MATCH,m.UNVERIFIED_MISMATCH,m.UNVERIFIED_NOT_COMPARED],[10,0,8,5,3,2,3]);
assert.strictEqual(v.VERIFIED_FAIL,4);assert(phanXet(g,m,null).ketQua.startsWith('UNVERIFIED_MISMATCH'));assert(phanXet(g,m,'a').ketQua.startsWith('UNVERIFIED'));
assert(phanXet(g,v,'a').ketQua.startsWith('VERIFIED_FAIL'));assert(phanXet(g,v,'b').ketQua.startsWith('FAIL'));assert(phanXet(g,g,'a').ketQua.startsWith('FAIL: lọt'));assert(phanXet(g,null,'a').ketQua.startsWith('FAIL: lỗi'));
const ghi=(f,a,b)=>fs.writeFileSync(f,JSON.stringify({...m,chiSo:[...Array(8640).keys()].map(i=>a*i+b)}));ghi('t0.json',2,0);ghi('t1.json',2,1);
assert(execFileSync('node',['gop.js','t0.json','t1.json']).toString().includes('"UNVERIFIED_MISMATCH": 4'));ghi('t1.json',2,0);
assert.throws(()=>execFileSync('node',['gop.js','t0.json','t1.json'],{stdio:'pipe'}));fs.rmSync('t0.json');fs.rmSync('t1.json');
console.log('TỰ THỬ PHÂN LOẠI: ĐẠT (số giả)');

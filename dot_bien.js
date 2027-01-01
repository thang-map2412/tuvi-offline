// node dot_bien.js : chạy gốc + M1-M7 (mẫu 87 lá, bước 200), so TỪNG PHÉP KIỂM trước/sau. Log: dot_bien.log
const fs=require('fs'),{execFileSync}=require('child_process'),{phanXet}=require('./phan_loai.js');
for(const f of['load.js','oracle.js','tp4.js','TuVi_v2_27.html'])if(!fs.existsSync(f)){console.error('Thiếu '+f+': KHÔNG chạy mutation');process.exit(2)}
const src=fs.readFileSync('TuVi_v2_27.html','utf8'),H='cungPhat:c,cungNhan:h.chi,cungBiXung:xung.denChi',V='cungPhat:c,cungNhan:h.chi,cungBiXung:x}',C='canPhat:L.stem(c),cungPhat:c';
const BX=l=>'Kỵ xung '+l+': cungBiXung đối cung cungNhan (tr.19-20)';
const M=[['M1',H,H.replace('h.chi','m12(h.chi+1)'),BX('DV.HOA')],['M2',V,V.replace('h.chi','m12(h.chi+1)'),BX('DV.VUNG.KY')],
['M3',H,H.replace('xung.denChi','m12(h.chi+5)'),BX('DV.HOA')],['M4',H,H.replace('cungPhat:c','cungPhat:m12(c+1)'),'Kỵ xung DV.HOA: cungPhat là cung đại vận (tr.20)'],
['M5',C,C.replace('L.stem(c)','(L.stem(c)+1)%10'),null,0],['M5b',C,C.replace('L.stem(c)','(L.stem(c)+1)%10'),null,1],
['M6','quanHeCung:xung?[','quanHeCung:false?[','Kỵ xung: đủ một bản ghi DV.HOA mỗi đại vận đến 80 tuổi'],['M7','cc("Thân",c,"an Thân")','cc("Thân",m12(c+1),"an Thân")','an Thân: đúng cung Thân (tr.6-7)']];
const chay=html=>{fs.rmSync('m.json',{force:true});try{execFileSync('node',['tp4.js',html,'200','0','m.json'],{stdio:'ignore'})}catch(e){}return fs.existsSync('m.json')?JSON.parse(fs.readFileSync('m.json','utf8')):null};
const goc=chay('TuVi_v2_27.html');if(!goc||goc.VERIFIED_FAIL){console.error('Bản gốc chạy lỗi hoặc có VERIFIED_FAIL');process.exit(2)}
console.log('GỐC',JSON.stringify(goc));
for(const[id,a,b,mong,lan=0]of M){const p=src.split(a);if(p.length<lan+2){console.log(id,'FAIL: không tìm thấy chỗ sửa');process.exitCode=1;continue}
 fs.writeFileSync('m.html',p.slice(0,lan+1).join(a)+b+p.slice(lan+1).join(a));const r=phanXet(goc,chay('m.html'),mong);
 console.log(id,JSON.stringify({sua:a+' -> '+b,lanXuatHien:lan+1,phepMongDoi:mong,...r}));if(mong&&!r.ketQua.startsWith('VERIFIED_FAIL'))process.exitCode=1}
fs.rmSync('m.html',{force:true});fs.rmSync('m.json',{force:true});

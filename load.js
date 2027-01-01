const fs=require('fs'),vm=require('vm');
const s=[...fs.readFileSync(process.argv[2]||__dirname+'/TuVi_v2_27.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).slice(0,-1).join(';\n');
const c={kt:{value:'0'}};for(const i of 'canhbao,f,gio,gioH,gioM,ns,nam,gt,ten,qGio,qNhuan,qCanh,qMau'.split(','))c[i]={value:'',dataset:{}};vm.createContext(c);
vm.runInContext(s+';var AL;amLich=()=>AL;globalThis.mk=(y,m,d,h,n)=>{AL={y,m,d,leap:false};const L=lapGoc(2000,1,15,h,n);themSao(L);L.hoa(L.yc,"Hóa ","phu");return L};Object.assign(globalThis,{CUNG,CHI,goc})',c);module.exports=c;

// node so_sanh.js <app.html> — A: hàm lịch trích từ app; B: lich_am.js
const fs=require('fs'),vm=require('vm'),path=require('path'),crypto=require('crypto'),B=require(path.join(__dirname,'lich_am.js'));
const f=process.argv[2];if(!f){console.error('Cách dùng: node so_sanh.js <app.html>');process.exit(2)}
const h=fs.readFileSync(f,'utf8'),src=h.match(/<script>\s*\/\/ Calendar Engine([\s\S]*?)<\/script>/)[1];
const A={};vm.runInNewContext(src+';this.al=amLich;this.nm=newMoon;this.sun=sun',A);
console.log('Tệp',path.basename(f),'sha256',crypto.createHash('sha256').update(h).digest('hex'),'node',process.version,new Date().toISOString().slice(0,10));
const s=x=>x.d+'/'+x.m+(x.leap?'n':'')+'/'+x.y,iso=j=>{const[d,m,y]=B.jdnToDate(j);return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0')};
const J0=B.gregorianToJdn(1,1,1968),J1=B.gregorianToJdn(31,12,2107),diff=[],all={};let n=0,rt=0,bad0=0,len={},prev;
for(let j=J0;j<=J1;j++){const[d,m,y]=B.jdnToDate(j),a=A.al(d,m,y),b=B.solarToLunar(d,m,y);n++;all[iso(j)]=[s(a),s(b)];
 if(a.d<1||a.d>30)bad0++;if(s(a)!==s(b))diff.push([iso(j),s(a),s(b)]);
 const r=B.lunarToSolar(b.d,b.m,b.y,b.leap);if(!r||B.gregorianToJdn(...r)!==j)rt++;
 if(b.d===1){if(prev){const L=j-prev;len[L]=(len[L]||0)+1}prev=j}}
console.log('Số ngày',n,'| khớp',n-diff.length,'| lệch',diff.length,'| ngày âm A ngoài 1..30:',bad0,'| B đổi ngược sai:',rt,'| độ dài tháng B',len);
const grp=[];for(const x of diff){const g=grp.at(-1);if(g&&B.gregorianToJdn(...x[0].split('-').reverse().map(Number))-g.j===1){g.to=x[0];g.n++;g.j++}else grp.push({from:x[0],to:x[0],n:1,j:B.gregorianToJdn(...x[0].split('-').reverse().map(Number)),a:x[1],b:x[2]})}
for(const g of grp)console.log('LỆCH',g.from,'→',g.to,g.n,'ngày; A',g.a,'B',g.b);
// Sóc và Trung khí sát nửa đêm (theo B)
const phut=jd=>{const t=((jd+.5+7/24)%1)*1440;return t>720?t-1440:t},hm=jd=>{const t=Math.round((((jd+.5+7/24)%1)*86400));return iso(B.civil(jd))+' '+new Date(t*1000).toISOString().slice(11,19)};
const soc=[],tk=[];for(let k=-400;k<1340;k++){const t=B.newMoonTime(k),c=B.civil(t);if(c<J0||c>J1)continue;if(Math.abs(phut(t))<=10)soc.push(hm(t))}
let p=B.sector(J0),cnt=0;for(let j=J0+1;j<=J1;j++){const q=B.sector(j);if(q!==p){let lo=j-1.5-7/24,hi=j-.5-7/24;for(let i=0;i<40;i++){const md=(lo+hi)/2;Math.floor(B.solarLongitude(md)/30)===p?lo=md:hi=md}cnt++;if(Math.abs(phut(hi))<=15)tk.push(hm(hi));p=q}}
console.log('Sóc cách 00:00 ≤10 phút:',soc.length,soc.join('; '));console.log('Trung khí cách 00:00 ≤15 phút:',tk.length,'/',cnt,tk.join('; '));
// mốc tham chiếu ngoài
const JPL=['2054-05-08 00:01:00','2062-04-10 00:17:36','2072-12-09 23:59:56','2085-10-19 00:01:15'];
const HND='1983-12-04 12:25:49,1984-01-03 05:15:34,1984-02-01 23:46:20,1984-03-02 18:30:51,1984-04-01 12:09:34,1984-05-01 03:45:21,1984-05-30 16:47:52,1984-06-29 03:18:24,1984-07-28 11:51:08,1984-08-26 19:25:21,1984-09-25 03:10:31,1984-10-24 12:08:13,1984-11-22 22:56:45,1984-12-22 11:46:36,1985-01-21 02:28:16,1985-02-19 18:42:38,1985-03-21 11:58:36,1985-04-20 05:22:00'.split(',');
const near=u=>{const jd=u/86400000+2440587.5,k=Math.round((jd-2451550.1)/29.530588853);return[(B.newMoonTime(k)-jd)*1440,k]};
for(const x of JPL){const[e]=near(Date.parse(x.replace(' ','T')+'+07:00'));const[,k]=near(Date.parse(x.replace(' ','T')+'+07:00'));console.log('JPL',x,'| B',hm(B.newMoonTime(k)),'sai',e.toFixed(1),'phút | ngày JPL',x.slice(0,10),'A',iso(A.nm(k+1237)),'B',iso(B.newMoonDay(k)))}
const er=HND.map(x=>Math.abs(near(Date.parse(x.replace(' ','T')+'Z'))[0]));console.log('Bảng Sóc trang quy tắc HND:',er.length,'mốc, |sai B| lớn nhất',Math.max(...er).toFixed(1),'phút');
// CSV: mốc ngoài + ca biên + mọi ngày lệch
const REF={'1985-01-21':['1/1/1985','HND calrules_en'],'2007-02-17':['1/1/2007','HND calrules_en'],'2030-02-02':['1/1/2030','HND calrules_en'],'2053-02-18':['1/1/2053','HND calrules_en'],'2023-01-22':['1/1/2023','Qelunai (báo VN)'],'2024-02-10':['1/1/2024','Qelunai (báo VN)'],'2025-01-29':['1/1/2025','Qelunai (báo VN)'],'2026-02-17':['1/1/2026','baomoi.com; Qelunai'],'2027-02-06':['1/1/2027','baomoi.com; Qelunai'],'1985-03-21':['1/2n/1985','suy từ HND calrules_en: tháng 21/03-19/04/1985 nhuận'],'2054-05-07':['30/3/2054','Qelunai CLEANROOM (JPL DE440s)'],'2062-04-09':['30/2/2062','Qelunai CLEANROOM (JPL DE440s)'],'2072-12-09':['1/11/2072','Qelunai CLEANROOM (JPL DE440s)'],'2085-10-18':['','Qelunai CLEANROOM: tháng 9 bắt đầu 19/10'],'2085-10-19':['1/9/2085','Qelunai CLEANROOM (JPL DE440s)']};
const ca=new Map;const add=(d,note)=>{if(all[d])ca.set(d,ca.has(d)?ca.get(d)+'; '+note:note)};
for(const d in REF)add(d,'mốc ngoài');for(const x of diff)add(x[0],'A khác B');
for(const x of [...soc,...JPL]){const j=B.gregorianToJdn(...x.slice(0,10).split('-').reverse().map(Number));[-1,0,1].forEach(o=>add(iso(j+o),'quanh Sóc sát nửa đêm'))}
const q=v=>'"'+String(v).replace(/"/g,'""')+'"';let ref=0,refOk=0;
const out=['SolarDate,ExpectedLunarDay,ExpectedLunarMonth,ExpectedLunarYear,ExpectedLeap,AlgorithmA,AlgorithmB,AlgorithmC,MatchStatus,Notes,Source'];
for(const d of [...ca.keys()].sort()){const[a,b]=all[d],r=REF[d]&&REF[d][0];let e=r?r.split('/'):[];let st=a!==b?'A≠B':'A=B';if(r){ref++;st+=r===b?'; B=mốc':'; B≠mốc';if(r===a){refOk++;st+='; A=mốc'}else st+='; A≠mốc'}else st+='; không có mốc ngoài';
 out.push([d,e[0]||'',e[1]?.replace('n','')||'',e[2]||'',r?String(e[1].endsWith('n')):'',a,b,'CHƯA CÓ',st,ca.get(d),REF[d]?REF[d][1]:''].map(q).join(','))}
fs.writeFileSync('KIEM_CHUNG_LICH_AM.csv','\ufeff'+out.join('\n'));console.log('CSV',out.length-1,'dòng; có mốc ngoài',ref,'; A khớp mốc',refOk);

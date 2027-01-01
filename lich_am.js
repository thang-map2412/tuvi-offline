// Âm lịch Việt Nam UTC+7 theo J. Meeus, Astronomical Algorithms 2e: ch.7, ch.25, ch.49; ΔT: Espenak & Meeus 2006.
const R=Math.PI/180,sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),I=Math.floor,TZ=7;
function gregorianToJdn(d,m,y){const a=I((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+I((153*M+2)/5)+365*Y+I(Y/4)-I(Y/100)+I(Y/400)-32045}
function jdnToDate(j){let a=j+32044,b=I((4*a+3)/146097),c=a-I(146097*b/4),d=I((4*c+3)/1461),e=c-I(1461*d/4),m=I((5*e+2)/153);return[e-I((153*m+2)/5)+1,m+3-12*I(m/10),100*b+d-4800+I(m/10)]}
function deltaT(y){let t;if(y<1986){t=y-1975;return 45.45+1.067*t-t*t/260-t*t*t/718}
 if(y<2005){t=y-2000;return 63.86+.3345*t-.060374*t*t+.0017275*t**3+.000651814*t**4+.00002373599*t**5}
 if(y<2050){t=y-2000;return 62.92+.32217*t+.005589*t*t}
 if(y<2150)return -20+32*((y-1820)/100)**2-.5628*(2150-y);throw new RangeError('ΔT ngoài phạm vi')}
const yearOf=jd=>2000+(jd-2451545)/365.2425;
// thời điểm Sóc thứ k (k=0: 06/01/2000), trả JD theo UT
function newMoonTime(k){const T=k/1236.85;
 let J=2451550.09766+29.530588861*k+.00015437*T*T-.00000015*T**3+.00000000073*T**4;
 const E=1-.002516*T-.0000074*T*T,M=2.5534+29.1053567*k-.0000014*T*T-.00000011*T**3,
 P=201.5643+385.81693528*k+.0107582*T*T+.00001238*T**3-.000000058*T**4,
 F=160.7108+390.67050284*k-.0016118*T*T-.00000227*T**3+.000000011*T**4,O=124.7746-1.56375588*k+.0020672*T*T+.00000215*T**3;
 [[-.4072,0,0,1,0],[.17241,1,1,0,0],[.01608,0,0,2,0],[.01039,0,0,0,2],[.00739,1,-1,1,0],[-.00514,1,1,1,0],[.00208,2,2,0,0],[-.00111,0,0,1,-2],[-.00057,0,0,1,2],[.00056,1,1,2,0],[-.00042,0,0,3,0],[.00042,1,1,0,2],[.00038,1,1,0,-2],[-.00024,1,-1,2,0],[-.00007,0,2,1,0],[.00004,0,0,2,-2],[.00004,0,3,0,0],[.00003,0,1,1,-2],[.00003,0,0,2,2],[-.00003,0,1,1,2],[.00003,0,-1,1,2],[-.00002,0,-1,1,-2],[-.00002,0,1,3,0],[.00002,0,0,4,0]].forEach(([c,e,m,p,f])=>J+=c*E**e*sin(m*M+p*P+f*F));
 J+=-.00017*sin(O);
 [[325,299.77,.107408,-.009173],[165,251.88,.016321],[164,251.83,26.651886],[126,349.42,36.412478],[110,84.66,18.206239],[62,141.74,53.303771],[60,207.14,2.453732],[56,154.84,7.30686],[47,34.52,27.261239],[42,207.19,.121824],[40,291.34,1.844379],[37,161.72,24.198154],[35,239.56,25.513099],[23,331.55,3.592518]].forEach(([c,a,b,q=0])=>J+=c*1e-6*sin(a+b*k+q*T*T));
 return J-deltaT(yearOf(J))/86400}
const civil=jdUT=>I(jdUT+.5+TZ/24);
const newMoonDay=k=>civil(newMoonTime(k));
// kinh độ biểu kiến Mặt Trời (độ) tại JD(UT), ch.25 độ chính xác thấp (~0.01°)
function solarLongitude(jdUT){const T=(jdUT+deltaT(yearOf(jdUT))/86400-2451545)/36525,
 L=280.46646+36000.76983*T+.0003032*T*T,M=357.52911+35999.05029*T-.0001537*T*T,
 C=(1.914602-.004817*T-.000014*T*T)*sin(M)+(.019993-.000101*T)*sin(2*M)+.000289*sin(3*M);
 return (((L+C-.00569-.00478*sin(125.04-1934.136*T))%360)+360)%360}
const sector=j=>I(solarLongitude(j-.5-TZ/24)/30); // tại 00:00 giờ VN đầu ngày j
function lunarMonth11(y){let k=I((gregorianToJdn(31,12,y)-2451550)/29.530588853);while(newMoonDay(k)>gregorianToJdn(31,12,y))k--;if(sector(newMoonDay(k))>=9)k--;return k}
function leapMonthOffset(k11){let i=1,a=sector(newMoonDay(k11+1)),b;for(;i<14;i++,a=b){b=sector(newMoonDay(k11+i+1));if(a===b)return i}throw new Error('Không tìm được tháng nhuận')}
const C11=new Map,m11=y=>{if(!C11.has(y))C11.set(y,lunarMonth11(y));return C11.get(y)};
function solarToLunar(d,m,y){const day=gregorianToJdn(d,m,y);let k=I((day-2451550.1)/29.530588853)+1;while(newMoonDay(k)>day)k--;
 let ly,a=m11(y),b;if(a>=k){ly=y;b=a;a=m11(y-1)}else{ly=y+1;b=m11(y+1)}
 const diff=k-a;let lm=diff+11,leap=false;if(b-a===13){const off=leapMonthOffset(a);if(diff>=off){lm=diff+10;leap=diff===off}}
 if(lm>12)lm-=12;if(lm>=11&&diff<4)ly--;return{d:day-newMoonDay(k)+1,m:lm,y:ly,leap}}
function lunarToSolar(d,m,y,leap){const a=lunarMonth11(m<11?y-1:y),b=lunarMonth11(m<11?y:y+1);let off=(m+1)%12;
 const n=b-a===13?leapMonthOffset(a):0;if(leap){if(!n||(n+10-1)%12+1!==m)return null;off=n}else if(n&&off>=n)off++;
 const s=newMoonDay(a+off);if(d<1||s+d-1>=newMoonDay(a+off+1))return null;return jdnToDate(s+d-1)}
module.exports={gregorianToJdn,jdnToDate,deltaT,newMoonTime,newMoonDay,solarLongitude,lunarMonth11,leapMonthOffset,solarToLunar,lunarToSolar,sector,civil};

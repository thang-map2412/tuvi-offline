import pdfplumber,re,unicodedata as u,json
with pdfplumber.open('/mnt/user-data/uploads/Tu-vi-dau-so.pdf') as d:
  out=[]
  for n in (272,273,274,275):
    pg=d.pages[n-1];xs=[36,166,298,428,558];ys={272:[60,228,397,582,752],273:[85,237,388,538,688],274:[60,211,361,511,661],275:[60,215,368,522,676]}[n]
    cell=lambda a,b,c,e:' '.join((pg.crop((a,b,c,e)).extract_text() or '').split())
    cells=[cell(xs[i],ys[j],xs[i+1],ys[j+1]) for j in range(4) for i in range(4) if not(i in(1,2) and j in(1,2))]
    mid=cell(167,ys[1]+1,427,ys[3]-1);out.append(dict(trang=n,giua=mid,o=cells));print(n,mid[:200])
json.dump(out,open('la.json','w'),ensure_ascii=False)

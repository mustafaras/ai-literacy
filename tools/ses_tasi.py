"""Hazır ses parçalarını bir bölüm dosyasından ötekine taşır; yeniden üretmez, baytlar aynen kalır. Sahnesi başka bölüme geçen anlatı için.
Kullanım: python tools/ses_tasi.py <eski bölüm> <yeni bölüm> parça[=yeni ad] ...      Örnek: 7-belediye 8-ileri harita kapanis k8=k9
Eski ve yeni bölüm aynıysa parça yalnız ad değiştirir: 8-ileri 8-ileri kapanis.1=final
Parça adı nokta içermiyorsa o sahnenin bütün parçaları (.s .1 .2 .b …) birlikte gider."""
import json,sys
from pathlib import Path
K=Path(__file__).resolve().parent.parent/'src/ses';eski,yeni,*L=sys.argv[1:]
yaz=lambda d,ad,P:((d/f'{ad}.mp3').write_bytes(b''.join(b for _,b in P.values())),(d/f'{ad}.json').write_text(json.dumps(dizi(P),separators=(',',':'))+'\n'))
def dizi(P):
    o,D=0,{}
    for k,(q,b) in P.items():D[k]={**q,'y':[o,len(b)]};o+=len(b)
    return D
def oku(d,ad):
    if not (d/f'{ad}.json').exists():return {}
    J=json.loads((d/f'{ad}.json').read_text());B=(d/f'{ad}.mp3').read_bytes();return {k:(q,B[q['y'][0]:q['y'][0]+q['y'][1]]) for k,q in J.items()}
for d in [K/'erkek',K/'kadin']:
    A=oku(d,eski);B=A if yeni==eski else oku(d,yeni);n=0
    for q in L:
        a,b=(q.split('=')+[q])[:2] if '=' in q else (q,q)
        for k in [k for k in A if k==a or k.startswith(a+'.')]:B[b+k[len(a):]]=A.pop(k);n+=1
    yaz(d,eski,A);yaz(d,yeni,B);print(d.name,n,'parça taşındı')

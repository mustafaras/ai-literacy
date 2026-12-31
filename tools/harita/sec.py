"""5.338 taşın yerleşeceği binaları seçer: alanın her yerinden eşit sıklıkta, tanınan yapılar ve dev bloklar hariç (onlar kendi biçimiyle çizilir)."""
import sys;sys.path.insert(0,'harita')
from isle import *
R,EL=1513,1.3;EX,EY=R*EL*1.12,R*1.12
YAPI=['Sagrada','Catedral','Batlló','Milà','Arc de Triomf','Santa Maria','Boqueria','Mercat','Palau','Llotja','Glòries','Església','Parròquia']
O=[]
for x in pq.read_table('harita/building.parquet').to_pylist():
    H=xy(max(halka(x['geometry']),key=len));k=kutu(H);a=alan(H);ad=(x['names']or{}).get('primary') or ''
    if k is None or not 60<a<1800 or max(k[3:5])>75 or any(q in ad for q in YAPI) or (k[1]/EX)**2+(k[2]/EY)**2>.78:continue
    if np.hypot(k[1]-238,k[2]-1231)<75:continue
    O.append(dict(x=k[1],y=k[2],w=k[3],h=k[4],r=k[5]))
np.random.default_rng(5).shuffle(O);print('aday',len(O));json.dump(dict(S=O[:5338],R=R,EL=EL,C=[0,0]),open('harita/sec.json','w'))

"""SWC (Allen 508378649) + fsaverage5 -> src/data/anatomy.json. Olcum koordinatlari korunur; yalniz sadelestirme ve olcekleme."""
import json,base64,gzip,zlib,xml.etree.ElementTree as ET
from pathlib import Path
import numpy as np
R=Path(__file__).resolve().parents[1];K=R/'kaynak'
b64=lambda a,d:base64.b64encode(np.ascontiguousarray(a,dtype=d).tobytes()).decode()
raw=np.loadtxt(K/'cell-508378649.swc');ids=raw[:,0].astype(int);ix={v:i for i,v in enumerate(ids)}
typ=raw[:,1].astype(int);par=np.array([ix.get(int(p),-1) for p in raw[:,6]]);pt=raw[:,2:5]-raw[0,2:5];pt[:,1]*=-1;rad=raw[:,5]
ch=[[] for _ in raw];dist=np.zeros(len(raw))
for i,p in enumerate(par):
    if p>=0: ch[p].append(i);dist[i]=dist[p]+np.linalg.norm(pt[i]-pt[p])
def rdp(idx,eps):
    if len(idx)<3:return idx
    a,b=pt[idx[0]],pt[idx[-1]];d=b-a;L=np.linalg.norm(d);q=pt[idx]-a
    h=np.linalg.norm(np.cross(q,d),axis=1)/L if L>1e-9 else np.linalg.norm(q,axis=1)
    k=int(h.argmax())
    return idx if False else (rdp(idx[:k+1],eps)[:-1]+rdp(idx[k:],eps) if h[k]>eps else [idx[0],idx[-1]])
starts=[(0,c) for c in ch[0]]+[(i,c) for i in range(1,len(raw)) if len(ch[i])>1 for c in ch[i]]
rows=[];lens=[];types=[]
for a,c in starts:
    run=[a,c]
    while len(ch[run[-1]])==1:run.append(ch[run[-1]][0])
    keep=rdp(run,2.6);lens.append(len(keep));types.append(int(typ[c]))
    for i in keep:rows.append([*pt[i],rad[i] if i else rad[c],dist[i]])
rows=np.array(rows)
root=ET.fromstring(gzip.open(K/'pial_left.gii.gz','rb').read())
v,f=[np.frombuffer(zlib.decompress(base64.b64decode(a.findtext('Data'))),dtype='<f4' if 'FLOAT32' in a.attrib['DataType'] else '<i4').reshape(-1,3) for a in root.findall('DataArray')]
v=v.astype(float)
# RAS -> x: on(+y), y: ust(+z), z: sol yan yuz izleyiciye (-x)
p=np.stack([-v[:,1],v[:,2],-v[:,0]],1);p-=(p.max(0)+p.min(0))/2;p/=np.ptp(p,axis=0).max()
n=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
if np.median((n*p[f].mean(1)).sum(1))<0:f=f[:,[0,2,1]]
out=dict(cell=b64(rows,'<f4'),lens=lens,types=types,points=len(raw),brainV=b64(p,'<f4'),brainF=b64(f,'<u2'))
(R/'src/data/anatomy.json').write_text(json.dumps(out,separators=(',',':')))
for t in(2,3,4):
    m=typ==t;print(t,m.sum(),pt[m].min(0).round(),pt[m].max(0).round(),dist[m].max().round())
print('sade nokta',len(rows),'dal',len(lens),'beyin',np.ptp(p,axis=0))

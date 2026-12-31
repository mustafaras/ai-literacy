import json,base64,math,numpy as np
from PIL import Image
J=json.load(open('harita/sec.json'));S,R,EL,(CX,CY)=J['S'],J['R'],J['EL'],J['C'];LON,LAT=2.1715,41.3925;KX,KY=111320*math.cos(math.radians(LAT)),110950
z=14;TX,TY=[int(v) for v in open('harita/yuk/l.txt').read().split()[:2]];L=[tuple(map(int,l.split())) for l in open('harita/yuk/l.txt')];mxx,mxy=max(a for a,_ in L),max(b for _,b in L)
M=np.zeros(((mxy-TY+1)*256,(mxx-TX+1)*256))
for x,y in L:
    a=np.asarray(Image.open(f'harita/yuk/{x}-{y}.png').convert('RGB')).astype(float);M[(y-TY)*256:(y-TY+1)*256,(x-TX)*256:(x-TX+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
def yuk(x,y):
    lon=(x+CX)/KX+LON;lat=(y+CY)/KY+LAT;n=2**z;u=((lon+180)/360*n-TX)*256;v=((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-TY)*256;i,j=int(v),int(u);a,b=v-i,u-j
    return (M[i,j]*(1-a)+M[i+1,j]*a)*(1-b)+(M[i,j+1]*(1-a)+M[i+1,j+1]*a)*b
G=121;EX=R*EL*1.12;EY=R*1.12;ar=np.array([[yuk(-EX+2*EX*c/(G-1),-EY+2*EY*r/(G-1)) for c in range(G)] for r in range(G)])
k=np.ones(5)/5
for _ in range(1):ar=np.apply_along_axis(lambda q:np.convolve(np.pad(q,2,'edge'),k,'valid'),0,ar);ar=np.apply_along_axis(lambda q:np.convolve(np.pad(q,2,'edge'),k,'valid'),1,ar)
taban=np.percentile(ar,3);print('arazi',ar.min().round(),ar.max().round())
# komşu parametreler komşu binalara: Hilbert sırası
def hil(x,y,n=256):
    d=0;s=n//2
    while s:
        rx=int((x&s)>0);ry=int((y&s)>0);d+=s*s*((3*rx)^ry)
        if ry==0:
            if rx:x,y=n-1-x,n-1-y
            x,y=y,x
        s//=2
    return d
S.sort(key=lambda o:hil(int((o['x']/EX+1)/2*255),int((o['y']/EY+1)/2*255)))
B=np.array([[o['x'],o['y'],max(o['w'],7),max(o['h'],7),o['r']*1000] for o in S]);B[:,:4]*=10;b=np.clip(np.round(B),-32768,32767).astype('<i2')
a8=np.round((np.clip(ar-taban,0,None))/150*255).clip(0,255).astype(np.uint8)
D=dict(kaynak='Barselona. Bina: Overture Maps 2026-12-16 (OpenStreetMap katkıcıları), ODbL 1.0. Yükselti: Terrain Tiles (AWS Open Data).',R=round(R),EL=EL,EX=round(EX),EY=round(EY),G=G,bina=base64.b64encode(b.tobytes()).decode(),arazi=base64.b64encode(a8.tobytes()).decode())
json.dump(D,open('src/data/kent.json','w'),ensure_ascii=False);print(len(json.dumps(D))//1024,'KB',len(b))

import sys;sys.setrecursionlimit(20000);sys.path.insert(0,'harita')
from isle import *
J=json.load(open('harita/sec.json'));R,EL=J['R'],J['EL'];C=np.array(J['C'],float);EX,EY=R*EL*1.12,R*1.12;q=lambda a:xy(np.asarray(a))-C
def cizgi(b):
    e='<' if b[0]==1 else '>';t=struct.unpack(e+'I',b[1:5])[0]&0xff
    if t==1:return [np.frombuffer(b,e+'f8',2,5).reshape(1,2)]
    if t==2:n=struct.unpack(e+'I',b[5:9])[0];return [np.frombuffer(b,e+'f8',n*2,9).reshape(-1,2)]
    if t in(3,6):return halka(b)
    return []
def dp(P,t):
    if len(P)<3:return P
    a,b=P[0],P[-1];d=b-a;l=np.hypot(*d);v=P-a;u=np.abs(d[0]*v[:,1]-d[1]*v[:,0])/l if l>1e-6 else np.hypot(*v.T);i=int(u.argmax())
    return np.vstack([dp(P[:i+1],t)[:-1],dp(P[i:],t)]) if u[i]>t else np.array([a,b])
icde=lambda P,k=1:np.any((P[:,0]/EX)**2+(P[:,1]/EY)**2<k)
def yaz(L):
    o=[]
    for bas,P in L:P=np.clip(np.round(P*10),-32700,32700).astype(int);o+=[len(P),*bas,*P.ravel()]
    import base64;return base64.b64encode(np.array(o,'<i2').tobytes()).decode()
T=pq.read_table('harita/building.parquet').to_pylist();S={(round(o['x']),round(o['y'])) for o in J['S']};B=[];MIN=[]
for x in T:
    P=q(max(halka(x['geometry']),key=len));k=kutu(P);a=alan(P)
    if k is None or a<14 or (round(k[1]),round(k[2])) in S or not icde(P,.97):continue
    h=x['height'] or (x['num_floors'] or 0)*3.1 or (4 if a<60 else 9 if a<220 else 13 if a<900 else 10)
    P=dp(P,.9)[:-1]
    if len(P)<3:continue
    if np.dot(P[:,0],np.roll(P[:,1],-1))-np.dot(P[:,1],np.roll(P[:,0],-1))<0:P=P[::-1]
    B.append(((int(min(h,90)*10),),P))
G={'trunk':17,'primary':14,'secondary':11,'tertiary':8.5,'residential':5.5,'unclassified':5.5,'living_street':5,'pedestrian':5,'service':3.5,'steps':2.2,'footway':1.8,'path':1.6,'standard_gauge':3}
Y=[]
for x in pq.read_table('harita/segment.parquet').to_pylist():
    g=G.get(x['class'])
    if not g:continue
    for P in cizgi(x['geometry']):
        P=q(P)
        if icde(P):Y.append(((int(g*10),1 if x['class']=='standard_gauge' else 0),dp(P,1.2)))
A=[];AG=[]
YES={'grass','park','garden','cemetery','forest','wood','scrub','pitch','playground','recreation_ground','tree_row','heath'}
rng=np.random.default_rng(3)
for f in('land_use','land'):
    for x in pq.read_table(f'harita/{f}.parquet').to_pylist():
        c=x['class']
        if c=='tree':P=q(cizgi(x['geometry'])[0]);icde(P) and AG.append(P[0]);continue
        if c not in YES:continue
        for P in cizgi(x['geometry']):
            P=q(P)
            if len(P)<4 or not icde(P):continue
            A.append(((0,),dp(P,2)[:-1]))
            if c in('forest','wood','park','cemetery','garden'):
                a=alan(P);n=int(min(260,a/(170 if c in('forest','wood') else 420)));lo,hi=P.min(0),P.max(0)
                for _ in range(n*2):
                    p=lo+(hi-lo)*rng.random(2)
                    if n>0 and ic(p,P) and icde(p[None]):AG.append(p);n-=1
W=[]
for x in pq.read_table('harita/water.parquet').to_pylist():
    for P in cizgi(x['geometry']):
        P=np.clip(q(P),-3200,3200)# deniz çokgeni alandan çok büyük
        if len(P)>3 and np.allclose(P[0],P[-1]) and alan(P)>400 and (icde(P) or x['subtype'] in('ocean','physical')):
            P=dp(P,3)[:-1]
            if len(P)>2:W.append(((1,),P))
D=[]
for x in pq.read_table('harita/infrastructure.parquet').to_pylist():
    g=cizgi(x['geometry'])
    if not g:continue
    P=q(max(g,key=len))
    if x['class']=='city_wall' and len(P)>1 and icde(P):D.append(((90,),dp(P,.8)))
# sivri kuleler: bina parçalarından gerçek yer, yükseklik ve taban
for x in pq.read_table('harita/building_part.parquet').to_pylist():
    if x['roof_shape']=='pyramidal' and (x['height'] or 0)>50:
        P=q(max(halka(x['geometry']),key=len));c=P.mean(0)
        if icde(c[None]):MIN+=[c,np.array([x['height'],np.sqrt(alan(P)/np.pi)])]
rng.shuffle(AG);AG=AG[:11000];print('bina',len(B),'yol',len(Y),'alan',len(A),'su',len(W),'ağaç',len(AG),'sur',len(D),'kule',len(MIN)//2)
O=dict(kaynak='Barselona. Overture Maps 2026-12-16; OpenStreetMap katkıcıları; ODbL 1.0',bina=yaz(B),yol=yaz(Y),alan=yaz(A+W),sur=yaz(D),agac=yaz([((),np.array(AG))]),kule=yaz([((),np.array(MIN))]))
json.dump(O,open('src/data/sehir.json','w'),ensure_ascii=False);print({k:len(v)//1024 for k,v in O.items()},'KB')

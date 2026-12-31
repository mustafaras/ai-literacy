import struct,json,collections,numpy as np,pyarrow.parquet as pq
def halka(b):
    e='<' if b[0]==1 else '>';t=struct.unpack(e+'I',b[1:5])[0]&0xff;P=[]
    def poly(o):
        n=struct.unpack(e+'I',b[o:o+4])[0];o+=4;R=[]
        for i in range(n):
            m=struct.unpack(e+'I',b[o:o+4])[0];o+=4;a=np.frombuffer(b,e+'f8',m*2,o).reshape(-1,2);o+=16*m
            if i==0:R=a
        return R,o
    if t==3:return [poly(5)[0]]
    if t==6:
        n=struct.unpack(e+'I',b[5:9])[0];o=9
        for _ in range(n):r,o=poly(o+5);P.append(r)
    return P
LON,LAT=2.1715,41.3925
K=np.array([111320*np.cos(np.radians(LAT)),110950]);xy=lambda a:(a-np.array([LON,LAT]))*K
def ic(p,R):
    x,y=p;c=False;a=R;b=np.roll(R,1,0)
    with np.errstate(all='ignore'):k=((a[:,1]>y)!=(b[:,1]>y))&(x<(b[:,0]-a[:,0])*(y-a[:,1])/(b[:,1]-a[:,1])+a[:,0])
    return k.sum()%2==1
def hull(P):
    P=sorted(set(map(tuple,P)));
    def y(Q):
        H=[]
        for p in Q:
            while len(H)>1 and (H[-1][0]-H[-2][0])*(p[1]-H[-2][1])-(H[-1][1]-H[-2][1])*(p[0]-H[-2][0])<=0:H.pop()
            H.append(p)
        return H[:-1]
    return np.array(y(P)+y(P[::-1]))
def kutu(R):
    H=hull(R);en=None
    for a,b in zip(H,np.roll(H,-1,0)):
        d=b-a;l=np.hypot(*d)
        if l<.3:continue
        u=d/l;v=np.array([-u[1],u[0]]);p=H@u;q=H@v;w,h=np.ptp(p),np.ptp(q)
        if en is None or w*h<en[0]:c=u*(p.min()+p.max())/2+v*(q.min()+q.max())/2;en=(w*h,c[0],c[1],w,h,np.arctan2(u[1],u[0]))
    return en
def alan(R):x,y=R.T;return abs(np.dot(x,np.roll(y,1))-np.dot(y,np.roll(x,1)))/2
if __name__=='__main__':
    D=pq.read_table('harita/division_area.parquet').to_pylist();A=[d for d in D if 'Altında' in ((d['names']or{}).get('primary') or '')];print([(d['names']['primary'],d['subtype']) for d in A]);print(collections.Counter(d['subtype'] for d in D),[d['names']['primary'] for d in D if d['subtype']in('neighborhood','microhood','locality')][:60])
    T=pq.read_table('harita/building.parquet').to_pylist();print(collections.Counter((x['sources'][0]['dataset'],x['sources'][0].get('license')) for x in T));print('yükseklik',sum(x['height'] is not None for x in T),'kat',sum(x['num_floors'] is not None for x in T));print([x['names']['primary'] for x in T if x['names'] and x['names'].get('primary')][:120])

import os,sys,time,pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.parquet as pq
from pyarrow import fs
px=os.environ['HTTPS_PROXY'];print(px.split('@')[-1])
s=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=px,tls_ca_file_path='/root/.ccr/ca-bundle.crt',connect_timeout=15,request_timeout=40)
B=(2.138,41.372,2.207,41.412)
def al(tema,tip,kol):
    t=time.time();d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={tema}/type={tip}/',filesystem=s,format='parquet')
    b=pc.field
    f=(b('bbox','xmin')<B[2])&(b('bbox','xmax')>B[0])&(b('bbox','ymin')<B[3])&(b('bbox','ymax')>B[1])
    T=d.to_table(columns=kol,filter=f);pq.write_table(T,f"harita/{tip}.parquet");print(tip,T.num_rows,round(time.time()-t,1),'sn',flush=True)
al(*{'b':('buildings','building',['id','geometry','height','num_floors','names','sources','bbox']),'d':('divisions','division_area',['id','geometry','names','subtype','bbox']),'p':('places','place',['id','geometry','names','categories','confidence','sources','bbox'])}[sys.argv[1]])

"""A fully reproducible, deliberately tiny, genuine decoder Transformer.
(V8 A03 betiğinin aynısı; ek olarak ara ağırlıkları ve bir örneğin tam gradyanını kaydeder.)
No proprietary model internals and no external/personal data. NumPy forward + analytic
reverse-mode gradients; frozen weights exported for browser inference and diagnostics.
"""
from pathlib import Path
import numpy as np, json, hashlib, math
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'kayit'; OUT.mkdir(exist_ok=True)
SEED=261226; rng=np.random.default_rng(SEED); D=16; H=2; DH=D//H; F=32; L=2; T=8; EPS=1e-5; STEPS=850; B=32
# Counts are explicit properties of a fictional corpus, not weather statistics.
templates=[('bugün hava çok soğuk .',45),('bugün hava çok sıcak .',30),('bugün hava çok güzel .',15),('bugün hava çok rüzgarlı .',10),('yarın hava çok sıcak .',44),('yarın hava çok soğuk .',20),('yarın hava çok güzel .',26),('yarın hava çok rüzgarlı .',10),('ankara bugün soğuk .',20),('izmir bugün sıcak .',20),('öğrenci kitabı okudu .',20),('öğrenci metni okudu .',10),('memur raporu hazırladı .',20),('memur raporu inceledi .',14),('memur tabloyu düzenledi .',12),('belediye raporu yayımladı .',10)]
vocab=['<PAD>','<BOS>','<EOS>']+sorted({x for s,n in templates for x in s.split()});V=len(vocab); index={x:i for i,x in enumerate(vocab)}
seq=[]
for sentence,n in templates:
 row=[1]+[index[x] for x in sentence.split()]+[2];row=row+[0]*(T+1-len(row));assert len(row)==T+1;seq.extend([row]*n)
X=np.array(seq,dtype=int);N=len(X)
params={};def_dummy=None
def weight(name,shape,s=None):params[name]=rng.normal(0,s or 0.12,size=shape)
def bias(name,n,one=False):params[name]=np.ones(n) if one else np.zeros(n)
weight('E',(V,D));weight('P',(T,D),.06)
for l in range(L):
 p=f'b{l}.'
 for n in ['q','k','v','o']:weight(p+n,(D,D))
 for n in ['g1','g2']:bias(p+n,D,True)
 for n in ['n1','n2']:bias(p+n,D)
 weight(p+'w1',(D,F));bias(p+'c1',F);weight(p+'w2',(F,D));bias(p+'c2',D)
bias('gf',D,True);bias('nf',D);weight('U',(D,V));bias('bo',V)
def softmax(x):e=np.exp(x-np.max(x,axis=-1,keepdims=True));return e/e.sum(axis=-1,keepdims=True)
def ln(x,g,b):
 mu=x.mean(-1,keepdims=True);va=((x-mu)**2).mean(-1,keepdims=True);iv=1/np.sqrt(va+EPS);xh=(x-mu)*iv;return xh*g+b,(xh,iv,g,mu,va)
def ln_back(d,c):
 h,iv,g,*_=c;dh=d*g;return iv*(dh-dh.mean(-1,keepdims=True)-h*(dh*h).mean(-1,keepdims=True)),(d*h).sum((0,1)),d.sum((0,1))
def gelu(x):return .5*x*(1+np.tanh(np.sqrt(2/np.pi)*(x+.044715*x**3)))
def gelu_grad(x):
 u=np.sqrt(2/np.pi)*(x+.044715*x**3);t=np.tanh(u);return .5*(1+t)+.5*x*(1-t*t)*np.sqrt(2/np.pi)*(1+3*.044715*x*x)
def matgrad(x,d):return x.reshape(-1,x.shape[-1]).T@d.reshape(-1,d.shape[-1])
def split(x):return x.reshape(x.shape[0],x.shape[1],H,DH).transpose(0,2,1,3)
def merge(x):return x.transpose(0,2,1,3).reshape(x.shape[0],x.shape[2],D)
def forward(ids,trace=False):
 B0,S=ids.shape;x=params['E'][ids]+params['P'][:S];initial=x.copy();caches=[];ts=[];mask=np.triu(np.ones((S,S),bool),1)
 for l in range(L):
  p=f'b{l}.';u,c1=ln(x,params[p+'g1'],params[p+'n1']);q,k,v=(split(u@params[p+n]) for n in ['q','k','v']);scores=q@k.transpose(0,1,3,2)/math.sqrt(DH);a=softmax(np.where(mask,-1e9,scores));heads=a@v;cat=merge(heads);att=cat@params[p+'o'];r=x+att;n,c2=ln(r,params[p+'g2'],params[p+'n2']);z=n@params[p+'w1']+params[p+'c1'];act=gelu(z);ff=act@params[p+'w2']+params[p+'c2'];y=r+ff
  caches.append((x,u,c1,q,k,v,a,cat,att,r,n,c2,z,act,ff));
  if trace:ts.append(dict(x=x,u=u,q=q,k=k,v=v,scores=scores,attention=a,heads=heads,concat=cat,att=att,residual=r,norm=n,mu=c2[3],var=c2[4],pre=z,activation=act,ffn=ff,out=y))
  x=y
 h,cf=ln(x,params['gf'],params['nf']);logits=h@params['U']+params['bo'];pr=softmax(logits)
 return (logits,pr,(caches,h,cf),dict(ids=ids,token=params['E'][ids],position=params['P'][:S][None,:,:],initial=initial,blocks=ts,final=h,logits=logits,prob=pr))
def loss_grads(ids,target):
 z,pr,(cache,h,cf),_=forward(ids);valid=target!=0;N=valid.sum();pick=np.take_along_axis(pr,target[:,:,None],axis=-1).squeeze(-1);loss=-np.log(np.maximum(pick[valid],1e-14)).mean();back=pr.copy();np.put_along_axis(back,target[:,:,None],np.take_along_axis(back,target[:,:,None],-1)-1,axis=-1);back*=valid[:,:,None]/N
 g={};g['U']=matgrad(h,back);g['bo']=back.sum((0,1));d=back@params['U'].T;d,g['gf'],g['nf']=ln_back(d,cf)
 for l in reversed(range(L)):
  p=f'b{l}.';x,u,c1,q,k,v,a,cat,att,r,n,c2,z,act,ff=cache[l]
  g[p+'w2']=matgrad(act,d);g[p+'c2']=d.sum((0,1));dz=(d@params[p+'w2'].T)*gelu_grad(z);g[p+'w1']=matgrad(n,dz);g[p+'c1']=dz.sum((0,1));dr,gg,gb=ln_back(dz@params[p+'w1'].T,c2);g[p+'g2']=gg;g[p+'n2']=gb;dr=dr+d
  g[p+'o']=matgrad(cat,dr);dc=split(dr@params[p+'o'].T);da=dc@v.transpose(0,1,3,2);dv=a.transpose(0,1,3,2)@dc;ds=a*(da-(da*a).sum(-1,keepdims=True));dq=ds@k/math.sqrt(DH);dk=ds.transpose(0,1,3,2)@q/math.sqrt(DH)
  du=np.zeros_like(u)
  for name,head in [('q',dq),('k',dk),('v',dv)]:
   dm=merge(head);g[p+name]=matgrad(u,dm);du+=dm@params[p+name].T
  dx,gg,gb=ln_back(du,c1);g[p+'g1']=gg;g[p+'n1']=gb;d=dx+dr
 g['E']=np.zeros_like(params['E']);np.add.at(g['E'],ids,d);g['P']=np.zeros_like(params['P']);g['P'][:ids.shape[1]]=d.sum(0)
 return float(loss),g
# Audit a genuine training gradient with central differences before any update.
def loss_eval(ids,y):
 p=forward(ids)[1];v=y!=0;q=np.take_along_axis(p,y[:,:,None],-1).squeeze(-1);return float(-np.log(np.maximum(q[v],1e-14)).mean())
xs=X[:4,:-1];ys=X[:4,1:];_,gg=loss_grads(xs,ys);grad_errors={}
for name,at in [('E',(1,3)),('b0.q',(2,4)),('b0.k',(1,6)),('b0.v',(2,7)),('b1.w1',(3,5)),('b1.w2',(5,7)),('gf',(2,)),('U',(2,5))]:
 old=params[name][at];delta=1e-5;params[name][at]=old+delta;a=loss_eval(xs,ys);params[name][at]=old-delta;b=loss_eval(xs,ys);params[name][at]=old;ga=(a-b)/(2*delta);gb=gg[name][at];err=abs(ga-gb);grad_errors[name]=float(err);assert err<2e-6,(name,ga,gb,err)
print('gradient check',grad_errors,flush=True)
m={k:np.zeros_like(x) for k,x in params.items()};v={k:np.zeros_like(x) for k,x in params.items()};hist=[]
unique=np.array(list(dict.fromkeys(tuple(x) for x in X)),dtype=int);counts=np.array([n for s,n in templates],float)
def full_train_loss():
 # weighted full-corpus mean across non-PAD targets, using only unique patterns for efficiency
 y=unique[:,1:];pr=forward(unique[:,:-1])[1];picked=np.take_along_axis(pr,y[:,:,None],-1).squeeze(-1);valid=y!=0;loss=-np.log(np.maximum(picked,1e-14))*valid;return float((loss.sum(1)*counts).sum()/(valid.sum(1)*counts).sum())
SNAP={0,8,20,50,150,400,850};snaps={};snapk={}
for step in range(STEPS+1):
 if step in SNAP:
  snaps[step]={k:x.copy() for k,x in params.items()};q=forward(np.array([[1]+[index[w] for w in 'bugün hava çok'.split()]]))[1][0,-1];snapk[step]=[full_train_loss()]+[float(q[index[w]]) for w in ['soğuk','sıcak','güzel','rüzgarlı']]
 if step%25==0 or step==STEPS: hist.append([step,full_train_loss()]);
 if step%100==0:print(step,hist[-1][1],flush=True)
 if step==STEPS:break
 batch=X[rng.integers(0,N,B)];_,g=loss_grads(batch[:,:-1],batch[:,1:]);gn=math.sqrt(sum(float((a*a).sum()) for a in g.values()));scale=min(1,1.0/max(gn,1e-12));rate=.008 if step<550 else .0035
 for name in params:
  a=g[name]*scale;m[name]=.9*m[name]+.1*a;v[name]=.999*v[name]+.001*a*a;params[name]-=rate*(m[name]/(1-.9**(step+1)))/(np.sqrt(v[name]/(1-.999**(step+1)))+1e-8)
assert hist[-1][1]<hist[0][1]*.6
# Training audit, exact frozen model and reference forward traces. No generalisation claim.
def trace(words):
 ids=np.array([[index[w] for w in words]],int);tr=forward(ids,True)[3]
 def convert(x):
  if isinstance(x,dict):return {k:convert(v) for k,v in x.items()}
  if isinstance(x,list):return [convert(y) for y in x]
  if isinstance(x,np.ndarray):return x[0].tolist()
  return x
 return convert(tr)
# PCA only on learned embedding matrix, via SVD (illustration not semantic benchmark).
E=params['E'];u,s,vh=np.linalg.svd(E-E.mean(0),full_matrices=False);coords=(E-E.mean(0))@vh[:2].T
# Greedy continuation of the resolved prefix, up to EOS/context length.
main=['<BOS>','bugün','hava','çok'];changed=['<BOS>','yarın','hava','çok'];autogen=[];prefix=main.copy()
for j in range(4):
 tr=trace(prefix);p=tr['prob'][-1];top=int(np.argmax(p));autogen.append({'prefix':prefix.copy(),'token':vocab[top],'prob':float(p[top])});prefix.append(vocab[top]);
 if top==2 or len(prefix)>=T:break
for words in [main,changed]:
 q=trace(words)['prob'][-1];print(words,[(vocab[i],round(q[i],4)) for i in np.argsort(q)[-5:][::-1]],flush=True)

frozen=json.loads((ROOT/'src/data/tiny-model.json').read_text(encoding='utf8'))['weights']
print('dondurulmuş ağırlıkla en büyük fark',max(float(np.abs(params[n]-np.array(frozen[n])).max()) for n in params))
ORDER=['E','P']+[f'b{b}.{n}' for b in (0,1) for n in ['g1','n1','q','k','v','o','g2','n2','w1','c1','w2','c2']]+['gf','nf','U','bo']
flat=lambda d:np.concatenate([np.asarray(d[n]).ravel() for n in ORDER])
for n in params:params[n]=np.array(frozen[n])
ids=np.array([[index[w] for w in main]]);tg=np.zeros_like(ids);tg[0,3]=index['soğuk'];ls,g=loss_grads(ids,tg)
print('örnek kaybı',ls,'dL/dU[3,soğuk]',g['U'][3,index['soğuk']])
import base64
def pack(a,k):return base64.b64encode(np.clip(np.round(a*k),-32767,32767).astype('<i2').tobytes()).decode()
fg=flat(g);out={'not':'int16; değer = sayı / ölçek','adim':sorted(snaps),'kayip':[snapk[s][0] for s in sorted(snaps)],'p':[snapk[s][1:] for s in sorted(snaps)],'egri':hist,'olcekW':8000,'agirlik':[pack(flat(snaps[s]),8000) for s in sorted(snaps)],'olcekG':16000,'gradyan':pack(fg,16000),'gradyanMax':float(np.abs(fg).max()),'ornekKaybi':ls}
(ROOT/'src/data/egitim-izi.json').write_text(json.dumps(out,ensure_ascii=False),encoding='utf8');print('ok',len(fg),out['gradyanMax'],out['kayip'])

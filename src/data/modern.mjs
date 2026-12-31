import {forwardTiny,softmaxTiny,mm,dot,normTiny,geluTiny} from './tiny-transformer.mjs';
const sum=a=>a.reduce((s,v)=>s+v,0);
const maxDiff=(a,b)=>Math.max(...a.flat(Infinity).map((v,i)=>Math.abs(v-b.flat(Infinity)[i])));
export function moe(){
 const x=[.8,-.4,.6],R=[[.8,-.2,.5,-.6],[.1,.9,-.5,.4],[.6,.3,.2,.1]];
 const experts=Array.from({length:4},(_,e)=>Array.from({length:3},(_,i)=>Array.from({length:2},(_,j)=>((e+1)*(i+2)*(j+1)%7-3)/5)));
 const logits=mm([x],R)[0],p=softmaxTiny(logits),chosen=p.map((v,i)=>i).sort((a,b)=>p[b]-p[a]).slice(0,2),g=p.map((v,i)=>chosen.includes(i)?v/sum(chosen.map(j=>p[j])):0);
 const outputs=experts.map(w=>mm([x],w)[0]); // separate dense reference
 const sparse=chosen.map(i=>({i,output:mm([x],experts[i])[0]})); // actual selected experts only
 const weighted=experts.map((_,i)=>{const r=sparse.find(a=>a.i===i);return r?r.output.map(v=>v*g[i]):[0,0]});
 const out=[0,1].map(j=>sum(weighted.map(r=>r[j])));
 const dense=[0,1].map(j=>sum(outputs.map(r=>r[j]))/4);
 return {x,R,experts,logits,p,chosen,g,outputs,sparse,weighted,out,dense,total:36,active:24,denseParams:24};
}
const bias=(a,b)=>a.map(r=>r.map((v,j)=>v+b[j]));
export function cacheStep(model,token,prior=[]){
 const W=model.weights,D=model.d,H=model.heads,DH=model.headDim,t=prior[0]?.k[0].length??0,id=model.vocab.indexOf(token);
 if(t>=model.context||id<0)throw Error('Invalid cache position or token');
 if(prior.length&&prior.length!==model.layers)throw Error('Invalid cache layers');
 let x=[W.E[id].map((v,j)=>v+W.P[t][j])],cache=[],traces=[];
 for(let l=0;l<model.layers;l++){
  const p='b'+l+'.',u=normTiny(x,W[p+'g1'],W[p+'n1'],model.eps).out;
  const row=kind=>mm(u,W[p+kind])[0],q=row('q'),k=row('k'),v=row('v');
  const K=Array.from({length:H},(_,h)=>[...(prior[l]?.k[h]??[]),k.slice(h*DH,(h+1)*DH)]),V=Array.from({length:H},(_,h)=>[...(prior[l]?.v[h]??[]),v.slice(h*DH,(h+1)*DH)]);
  cache.push({k:K,v:V});const attention=K.map((ks,h)=>softmaxTiny(ks.map(z=>dot(q.slice(h*DH,(h+1)*DH),z)/Math.sqrt(DH))));
  const heads=attention.flatMap((a,h)=>mm([a],V[h])[0]),att=mm([heads],W[p+'o'])[0],r=[x[0].map((z,j)=>z+att[j])];
  const n=normTiny(r,W[p+'g2'],W[p+'n2'],model.eps).out,pre=bias(mm(n,W[p+'w1']),W[p+'c1']),ff=bias(mm(pre.map(r=>r.map(geluTiny)),W[p+'w2']),W[p+'c2'])[0];
  x=[r[0].map((z,j)=>z+ff[j])];traces.push({attention,out:x[0]});
 }
 const final=normTiny(x,W.gf,W.nf,model.eps).out,logits=bias(mm(final,W.U),W.bo)[0];
 return {cache,logits,p:softmaxTiny(logits),h:final[0],traces,t:t+1};
}
export function cacheDemo(model){
 const tokens=[...model.prefix,'soğuk','.','<EOS>'];let cache=[];
 return tokens.map((token,i)=>{const r=cacheStep(model,token,cache);cache=r.cache;const full=forwardTiny(model,tokens.slice(0,i+1));return {...r,token,fullDiff:maxDiff(r.logits,full.logits.at(-1)),probDiff:maxDiff(r.p,full.prob.at(-1)),cacheDiff:Math.max(...cache.map((c,l)=>Math.max(maxDiff(c.k,full.blocks[l].k),maxDiff(c.v,full.blocks[l].v)))),bytes:2*model.layers*(i+1)*model.heads*model.headDim*4,newRows:2*model.layers,reuseRows:2*model.layers*i,fullRows:2*model.layers*(i+1)}});
}
export function quantize(matrix,bits){
 if(![4,8].includes(bits)||!matrix.length||!matrix[0].length||matrix.flat().some(v=>!Number.isFinite(v)))throw Error('Invalid quantization');
 const n=matrix.flat().length,limit=2**(bits-1)-1,scale=Math.max(...matrix.flat().map(Math.abs))/limit||1;
 const q=matrix.map(r=>r.map(v=>Math.max(-limit,Math.min(limit,Math.sign(v)*Math.floor(Math.abs(v)/scale+.5))))),recon=q.map(r=>r.map(v=>v*scale)),err=matrix.flat().map((v,i)=>recon.flat()[i]-v);
 return {bits,scale,q,recon,rmse:Math.sqrt(sum(err.map(v=>v*v))/n),max:Math.max(...err.map(Math.abs)),bytes:Math.ceil(n*bits/8)+4};
}
export function quantDemo(model){
 const base=forwardTiny(model,model.prefix),h=base.final.at(-1),U=model.weights.U;
 return {U,base:base.prob.at(-1),logits:base.logits.at(-1),bytes:U.flat().length*4,variants:[8,4].map(bits=>{const q=quantize(U,bits),logits=mm([h],q.recon)[0].map((v,i)=>v+model.weights.bo[i]),p=softmaxTiny(logits);return {...q,logits,p,delta:maxDiff(p,base.prob.at(-1)),logitRMSE:Math.sqrt(sum(logits.map((v,i)=>(v-base.logits.at(-1)[i])**2))/p.length)}})};
}
const docs=[
 {id:'B1',title:'Kültür merkezi',text:'kültür merkezi rezervasyon kayıt süresi üç gün',fact:'Rezervasyon kayıt süresi üç gün.'},
 {id:'B2',title:'Kütüphane',text:'kütüphane kitap ödünç süresi on dört gün',fact:'Kitap ödünç süresi on dört gün.'},
 {id:'B3',title:'Park bakımı',text:'park bakım talebi kayıt numarası ile izlenir',fact:'Park bakım talebi kayıt numarası ile izlenir.'},
 {id:'B4',title:'Spor salonu',text:'spor salonu rezervasyon süresi iki saat',fact:'Rezervasyon süresi iki saat.'}
];
const tokenize=t=>t.toLocaleLowerCase('tr').match(/[\p{L}\p{N}]+/gu)??[];
export function rag(query='kültür merkezi rezervasyon süresi'){
 const vocab=[...new Set(docs.flatMap(d=>tokenize(d.text)))].sort(),idf=vocab.map(w=>Math.log((docs.length+1)/(docs.filter(d=>tokenize(d.text).includes(w)).length+1))+1),embed=t=>vocab.map((w,j)=>tokenize(t).filter(a=>a===w).length*idf[j]),q=embed(query),norm=v=>Math.sqrt(dot(v,v));
 const rows=docs.map(d=>{const v=embed(d.text);return {...d,v,score:norm(q)?dot(q,v)/(norm(q)*norm(v)):0}}).sort((a,b)=>b.score-a.score);
 const selected=rows[0].score>=.38?rows[0]:null;return {query,vocab,idf,q,rows,selected,answer:selected?selected.fact+' ['+selected.id+']':'Dayanak bulunamadı.'};
}
export function multimodal(){
 const img=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>((i>=2&&i<=5&&j>=2&&j<=5)||(i===1&&j>=3&&j<=4)||(i===6&&j>=3&&j<=4))?1:0));
 const patches=Array.from({length:4},(_,p)=>Array.from({length:16},(_,k)=>img[Math.floor(p/2)*4+Math.floor(k/4)][p%2*4+k%4]));
 const W=Array.from({length:16},(_,k)=>[.25,(k%4-1.5)/8,(Math.floor(k/4)-1.5)/8,((k%2)*2-1)/8]);
 const vis=mm(patches,W),text=[[.2,.7,-.1,.4],[.5,-.3,.8,.1]],tokens=[...vis,...text];
 const att=tokens.map(q=>softmaxTiny(tokens.map(k=>dot(q,k)/2))),out=mm(att,tokens);
 return {img,patches,W,vis,text,tokens,att,out};
}
function rng(seed){let s=seed>>>0;const u=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296};return {u,n:()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u())}}
export function diffusion(seed=261226){
 const N=12,prototypes=[0,1,2].map(kind=>Array.from({length:N*N},(_,i)=>{const x=i%N-5.5,y=Math.floor(i/N)-5.5;return (kind===0?Math.hypot(x,y)<3.9:kind===1?Math.abs(x)+Math.abs(y)<5.8:Math.abs(x)<2||Math.abs(y)<2)?1:-1}));
 const beta=[.08,.17,.27,.42,.58,.76],alpha=beta.map(b=>1-b),ab=[1];alpha.forEach(a=>ab.push(ab.at(-1)*a));
 const r=rng(seed),draw=p=>{const u=r.u();return p.findIndex((_,i)=>u<sum(p.slice(0,i+1)))},startKind=draw([1/3,1/3,1/3]);
 // Exact draw from q(x_T): mixture component plus Gaussian noise, not recovery of a given input.
 let x=prototypes[startKind].map(v=>Math.sqrt(ab.at(-1))*v+Math.sqrt(1-ab.at(-1))*r.n());const start=x.slice(),steps=[];
 for(let t=beta.length;t>=1;t--){
  const logs=prototypes.map(z=>-sum(z.map((v,i)=>(x[i]-Math.sqrt(ab[t])*v)**2))/(2*(1-ab[t]))),p=softmaxTiny(logs),c=draw(p);
  const A=Math.sqrt(ab[t-1])*beta[t-1]/(1-ab[t]),B=Math.sqrt(alpha[t-1])*(1-ab[t-1])/(1-ab[t]),variance=beta[t-1]*(1-ab[t-1])/(1-ab[t]);
  const next=prototypes[c].map((v,i)=>A*v+B*x[i]+Math.sqrt(variance)*r.n());
  steps.push({t,x:x.slice(),p,c,A,B,variance,next});x=next;
 }
 return {N,seed,prototypes,beta,ab,start,steps,final:x};
}

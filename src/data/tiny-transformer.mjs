/** Genuine local numerical inference for the 5,338-parameter Genesis Tiny Decoder.
 * Exact frozen, NumPy-trained matrices. No model API, simulated values or storyboarded probabilities.
 * pre-LN decoder, learned positions, 2 heads / 2 blocks, GELU. Double precision JavaScript. */
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const softmaxTiny=(v,T=1)=>{if(!(T>0))throw Error('Temperature must be positive');const z=v.map(x=>x/T),m=Math.max(...z),e=z.map(x=>Math.exp(x-m)),s=e.reduce((a,b)=>a+b,0);return e.map(x=>x/s)};
export const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0)));
export const add=(a,b)=>a.map((row,i)=>row.map((v,j)=>v+b[i][j]));
const bias=(a,b)=>a.map(r=>r.map((v,j)=>v+b[j]));
export const geluTiny=x=>.5*x*(1+Math.tanh(Math.sqrt(2/Math.PI)*(x+.044715*x*x*x)));
export const normTiny=(a,g,b,eps)=>{const means=[],vars=[],standard=[];const out=a.map(r=>{const mu=r.reduce((s,v)=>s+v,0)/r.length,va=r.reduce((s,v)=>s+(v-mu)**2,0)/r.length;means.push(mu);vars.push(va);const st=r.map(v=>(v-mu)/Math.sqrt(va+eps));standard.push(st);return st.map((v,j)=>v*g[j]+b[j])});return {out,means,vars,standard}};
const split=(a,H,DH)=>Array.from({length:H},(_,h)=>a.map(r=>r.slice(h*DH,(h+1)*DH)));
const merge=(heads)=>heads[0].map((_,i)=>heads.flatMap(h=>h[i]));
export function forwardTiny(model,tokens,intervention=null){const W=model.weights,D=model.d,H=model.heads,DH=model.headDim,S=tokens.length;if(S<1||S>model.context)throw Error('Context boundary');const ids=tokens.map(t=>{const n=model.vocab.indexOf(t);if(n<0)throw Error('Unknown token: '+t);return n});if(intervention){const {ablate,patch}=intervention;
 if(ablate&&(!Number.isInteger(ablate.block)||ablate.block<0||ablate.block>=model.layers||!Number.isInteger(ablate.head)||ablate.head<0||ablate.head>=H))throw Error('Invalid ablation');
 if(patch&&(!Number.isInteger(patch.block)||patch.block<0||patch.block>=model.layers||!Number.isInteger(patch.row)||patch.row<0||patch.row>=S||patch.vector.length!==D||!patch.vector.every(Number.isFinite)))throw Error('Invalid activation patch');
 if(ablate&&patch)throw Error('One intervention at a time');}
 const token=ids.map(i=>W.E[i]),position=W.P.slice(0,S),initial=add(token,position);let x=initial;const blocks=[];
 for(let l=0;l<model.layers;l++){const p='b'+l+'.',ln1=normTiny(x,W[p+'g1'],W[p+'n1'],model.eps),u=ln1.out,Q=split(mm(u,W[p+'q']),H,DH),K=split(mm(u,W[p+'k']),H,DH),V=split(mm(u,W[p+'v']),H,DH);
  const scores=Q.map((head,h)=>head.map(row=>K[h].map(k=>dot(row,k)/Math.sqrt(DH))));const attention=scores.map(head=>head.map((row,i)=>softmaxTiny(row.map((v,j)=>j<=i?v:-Infinity))));const heads=attention.map((head,h)=>mm(head,V[h]));
  if(intervention?.ablate?.block===l){const h=intervention.ablate.head;heads[h]=heads[h].map(row=>row.map(()=>0));}
  const concat=merge(heads),att=mm(concat,W[p+'o']),residual=add(x,att),ln2=normTiny(residual,W[p+'g2'],W[p+'n2'],model.eps),n=ln2.out,pre=bias(mm(n,W[p+'w1']),W[p+'c1']),activation=pre.map(r=>r.map(geluTiny)),ffn=bias(mm(activation,W[p+'w2']),W[p+'c2']),out=add(residual,ffn);
  if(intervention?.patch?.block===l){out[intervention.patch.row]=intervention.patch.vector.slice();}
  blocks.push({x,u,q:Q,k:K,v:V,scores,attention,heads,concat,att,residual,norm:n,mu:ln2.means.map(v=>[v]),var:ln2.vars.map(v=>[v]),standard:ln2.standard,pre,activation,ffn,out,ln1});x=out;
 }
 const norm=normTiny(x,W.gf,W.nf,model.eps),final=norm.out,logits=bias(mm(final,W.U),W.bo),prob=logits.map(v=>softmaxTiny(v));return {ids,tokens,token,position,initial,blocks,final,logits,prob,norm};
}
export function distribution(model,trace,T=1){const logits=trace.logits.at(-1),p=softmaxTiny(logits,T);return model.vocab.map((token,i)=>({token,i,logit:logits[i],p:p[i]})).sort((a,b)=>b.p-a.p||a.i-b.i)}
export function sampleTiny(p,u){if(u<0||u>=1)throw Error('u in [0,1)');let sum=0;for(let i=0;i<p.length;i++){sum+=p[i];if(u<sum)return i}return p.length-1;}
export function rolloutTiny(model,start,max=4){const prefix=start.slice(),steps=[];for(let i=0;i<max&&prefix.length<model.context;i++){const trace=forwardTiny(model,prefix),dist=distribution(model,trace),selected=dist[0];steps.push({prefix:prefix.slice(),trace,dist,selected});prefix.push(selected.token);if(selected.token==='<EOS>')break;}return {steps,prefix};}

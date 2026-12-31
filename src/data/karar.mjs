/** Output-head and decoding lesson. Every displayed numeric value derives from
 * the same frozen trained decoder, not a language-model API or invented series. */
import {forwardTiny,distribution,rolloutTiny,sampleTiny} from './tiny-transformer.mjs';
export const sum=a=>a.reduce((x,y)=>x+y,0);
export const entropy=rows=>-sum(rows.map(r=>r.p>0?r.p*Math.log(r.p):0));
export function restrictDistribution(rows,kind,value){
 if(!rows.length||!rows.every(r=>Number.isFinite(r.p)&&r.p>=0)||Math.abs(sum(rows.map(r=>r.p))-1)>1e-8)throw Error('Normalized nonempty distribution required');
 const sorted=rows.slice().sort((a,b)=>b.p-a.p||a.i-b.i);
 let kept;
 if(kind==='k'){if(!Number.isInteger(value)||value<1||value>rows.length)throw Error('k outside vocabulary');kept=sorted.slice(0,value)}
 else if(kind==='p'){if(!(value>0&&value<=1))throw Error('p outside (0,1]');let cumulative=0;kept=[];for(const row of sorted){kept.push(row);cumulative+=row.p;if(cumulative>=value-8*Number.EPSILON)break;}}
 else throw Error('Unknown filter');
 const mass=sum(kept.map(r=>r.p));return {kept:kept.map(r=>({...r,original:r.p,p:r.p/mass})),mass,excluded:sorted.length-kept.length,entropy:entropy(kept.map(r=>({...r,p:r.p/mass})))};
}
export function aggregate(rows,n=4){
 const selected=rows.slice(0,n);
 const rest=rows.slice(n);
 return rest.length?[...selected,{token:'Diğer '+rest.length,i:-1,p:sum(rest.map(r=>r.p)),logit:NaN}]:selected;
}
export function decisionData(model){
 const trace=forwardTiny(model,model.prefix),h=trace.final.at(-1),rows=distribution(model,trace),u=.66;
 const contributions=rows.slice(0,2).map(row=>{
  const w=model.weights.U.map(r=>r[row.i]),products=h.map((v,k)=>v*w[k]),bias=model.weights.bo[row.i];
  return {...row,w,products,bias,subtotal:sum(products),calculated:sum(products)+bias};
 });
 const temps=[.5,1,1.5].map(T=>{const dist=distribution(model,trace,T);return {T,dist,entropy:entropy(dist),chosen:dist[sampleTiny(dist.map(r=>r.p),u)],greedy:dist[0]}});
 const filters=[restrictDistribution(rows,'k',2),restrictDistribution(rows,'p',.85)];
 const rollout=rolloutTiny(model,model.prefix);
 return {trace,h,rows,contributions,temps,filters,rollout,u,entropy:entropy(rows)};
}

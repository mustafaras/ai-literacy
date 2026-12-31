/** Explicit didactic models, not recordings of human neurons or proprietary models. */
export const lifParams={rest:-70,threshold:-55,tau:20,dt:1,events:[{t:4,dv:10},{t:9,dv:-3},{t:13,dv:13}],duration:30};
export function lifTrace(p=lifParams){
 let v=p.rest;const samples=[],spikes=[];
 for(let t=0;t<=p.duration;t++){
  if(t>0)v=p.rest+(v-p.rest)*Math.exp(-p.dt/p.tau);
  const event=p.events.find(e=>e.t===t);if(event)v+=event.dv;
  const before=v,fired=v>=p.threshold;
  if(fired){spikes.push(t);v=p.rest;}
  samples.push({t,v:before,after:v,fired,event:event?.dv??0});
 }
 return {samples,spikes};
}
export const ann={x:[1,1,1],w:[[.60,-.25,.90],[-.20,.40,.30]],b:[-.40,-.10],outW:[.80,.30],outB:-.10};
export function annForward(m=ann){
 const relu=z=>Math.max(0,z),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
 const z=m.w.map((w,i)=>dot(m.x,w)+m.b[i]),h=z.map(relu),outZ=dot(h,m.outW)+m.outB;
 return {z,h,outZ,y:relu(outZ)};
}
export const memories=[['0011100','0100010','1000001','1111111','1000001','1000001','1000001'],['1000001','1000001','1000001','1111111','1000001','1000001','1000001']].map(a=>a.join('').split('').map(v=>v==='1'?1:-1));
export const corruption=[2,9,18,27,34,45];
export function hopfield(patterns=memories,flips=corruption){
 const n=patterns[0].length;
 const w=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:patterns.reduce((a,p)=>a+p[i]*p[j],0)/n));
 const s=patterns[0].slice();for(const i of flips)s[i]*=-1;
 const energy=a=>-.5*a.reduce((e,si,i)=>e+w[i].reduce((sum,wij,j)=>sum+wij*si*a[j],0),0);
 const distance=a=>a.reduce((d,x,i)=>d+(x!==patterns[0][i]?1:0),0);
 const steps=[{s:s.slice(),energy:energy(s),distance:distance(s),changed:null,field:null}];
 for(let pass=0;pass<4;pass++){
  let changed=0;
  for(let i=0;i<n;i++){const field=w[i].reduce((v,wij,j)=>v+wij*s[j],0),next=field>1e-12?1:field< -1e-12?-1:s[i];if(next!==s[i]){s[i]=next;steps.push({s:s.slice(),energy:energy(s),distance:distance(s),changed:i,field});changed++;}}
  if(!changed)break;
 }
 return {w,steps,final:s,stable:s.every((v,i)=>{const field=w[i].reduce((a,wij,j)=>a+wij*s[j],0);return Math.abs(field)<1e-12||Math.sign(field)===v})};
}
/** Actual deterministic 8→12→8→3 toy forward network, for the overview illustration.
 * Fixed chosen weights, not a trained system; activations are shared with the display. */
export function atlasForward(){
 const dims=[8,12,8,3],x=[.8,.15,.62,.28,.91,.34,.55,.72],layers=[x],weights=[];
 for(let l=0;l<dims.length-1;l++){
  const w=Array.from({length:dims[l+1]},(_,j)=>Array.from({length:dims[l]},(_,i)=>Math.sin((i+1)*(j+2)*1.21+(l+1)*.73)*.45+.12));
  weights.push(w);layers.push(w.map((row,j)=>Math.max(0,row.reduce((s,v,i)=>s+v*layers[l][i],0)-.08+((j%3)-1)*.025)));
 }
 return {dims,layers,weights};
}

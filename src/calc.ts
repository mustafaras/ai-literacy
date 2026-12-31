/** Hesap katmanı: görselden bağımsız, saf fonksiyonlar. Sahneler ve formüller yalnız buradaki sayıları kullanır. */
export type Mat={name:string;rows:number;cols:number;offset:number};
const ORDER=['E','P',...[0,1].flatMap(b=>['g1','n1','q','k','v','o','g2','n2','w1','c1','w2','c2'].map(n=>`b${b}.${n}`)),'gf','nf','U','bo'];
export function parameters(model:any){
  const mats:Mat[]=[],vals:number[]=[];
  for(const name of ORDER){const w=model.weights[name];const m=Array.isArray(w[0])?w as number[][]:[w as number[]];
    mats.push({name,rows:m.length,cols:m[0].length,offset:vals.length});for(const r of m)vals.push(...r)}
  return {mats,values:Float32Array.from(vals),get:(n:string)=>mats.find(m=>m.name===n)!};
}

/* Yapay nöron: şemsiye kararı (kurgu) */
export const sigmoid=(z:number)=>1/(1+Math.exp(-z));
export const NEURON={x:[.9,.7,.3],w:[1,2,-1.5],b:-1.2};
export function neuron(n=NEURON){const c=n.x.map((x,i)=>x*n.w[i]);const z=c.reduce((a,v)=>a+v,0)+n.b;return {c,z,y:sigmoid(z)}}

/* Sızıntılı topla-ateşle (LIF) hücre modeli; τ dV/dt = −(V−V₀)+R·I, anlık girdiler ΔV */
export const LIF={tau:12,rest:-70,th:-55,reset:-75,dV:7,events:[12,45,90,94,98],end:130};
export function lif(p=LIF){const dt=.05,t:number[]=[],v:number[]=[];const spikes:number[]=[];let V=p.rest,k=0;
  for(let i=0;i*dt<=p.end+1e-9;i++){const T=i*dt;V=p.rest+(V-p.rest)*Math.exp(-dt/p.tau);
    if(k<p.events.length&&T>=p.events[k]-1e-9){V+=p.dV;k++}
    t.push(T);v.push(V);if(V>=p.th){spikes.push(T);V=p.reset}}
  return {t,v,spikes,dt}}

/* İki parametreli gerçek kayıp yüzeyi. Kurgu veri: dosya kalınlığı (10 sayfa) → inceleme süresi (10 dk) */
export const DATA={x:[0,.5,1,1.5,2],y:[.7,1.05,1.9,2.3,3.05]};
export const loss=(w:number,b:number)=>DATA.x.reduce((s,x,i)=>s+(w*x+b-DATA.y[i])**2,0)/DATA.x.length;
export const grad=(w:number,b:number):[number,number]=>{let gw=0,gb=0;DATA.x.forEach((x,i)=>{const e=w*x+b-DATA.y[i];gw+=2*e*x;gb+=2*e});return [gw/DATA.x.length,gb/DATA.x.length]};
export type Step={w:number;b:number;L:number;g:[number,number]};
export function descend(w:number,b:number,eta:number,n:number):Step[]{const o:Step[]=[];for(let i=0;i<=n;i++){const g=grad(w,b);o.push({w,b,L:loss(w,b),g});w-=eta*g[0];b-=eta*g[1]}return o}
export const START:[number,number]=[-.6,-1.6];export const ETA=.1,ETA_BIG=.425,STEPS=40;
export function optimum():[number,number]{const n=DATA.x.length,mx=DATA.x.reduce((a,v)=>a+v)/n,my=DATA.y.reduce((a,v)=>a+v)/n;const w=DATA.x.reduce((s,x,i)=>s+(x-mx)*(DATA.y[i]-my),0)/DATA.x.reduce((s,x)=>s+(x-mx)**2,0);return [w,my-w*mx]}

/* Ofis uygulaması: ornek-dosyalar/talepler.csv ve kalite_hatasi.csv (kurgu kayıtlar) */
export type Rec={id:string;date:string;amount:number|null;status:string};
export function parseCsv(s:string):Rec[]{return s.replace(/^\uFEFF/,'').trim().split(/\r?\n/).slice(1).map(l=>{const [id,date,a,status]=l.split(',');return {id,date,amount:a.trim()===''?null:Number(a),status:status.trim()}})}
export function openTotal(r:Rec[]){const open=r.filter(x=>x.status==='Açık').sort((a,b)=>a.date.localeCompare(b.date));const missing=open.filter(x=>x.amount===null).map(x=>x.id);return {open,missing,total:open.reduce((s,x)=>s+(x.amount??0),0),final:missing.length===0}}

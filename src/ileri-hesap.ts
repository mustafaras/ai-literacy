/** 25 ileri sahnenin hesapları. Sahne, anlatım, formül ve test aynı işlevi okur; üç.js ve içerik dosyası içe aktarılmaz. */
import {BUGUN,YARIN} from './model.ts';
export const sig=(z:number)=>1/(1+Math.exp(-z)),gelu=(x:number)=>.5*x*(1+Math.tanh(Math.sqrt(2/Math.PI)*(x+.044715*x**3)));
const erf=(x:number)=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x<0?-y:y};
export const Fi=(x:number)=>.5*(1+erf(x/Math.SQRT2)),fi=(x:number,m=0,s=1)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
/* Adım boyu: L = ½λw², λ = 1; her adımda hata (1−η) ile çarpılır */
export const adimHata=(eta:number,t:number)=>Math.abs(1-eta)**t;
/* Momentum: L = ½(x² + 20y²) çukurunda 40 adım */
export const VADI=(beta:number,eta=.045,n=40)=>{let x=-2.6,y=.55,a=0,b=0;const o=[[x,y]];for(let i=0;i<n;i++){a=beta*a+x;b=beta*b+20*y;x-=eta*a;y-=eta*b;o.push([x,y])}return o};export const vadiL=(p:number[])=>.5*(p[0]**2+20*p[1]**2);
/* Düzenlileştirme: L = ½[(w₁−2)² + 4(w₂−1)²] + ½λ‖w‖² */
export const duzen=(l:number)=>[2/(1+l),4/(4+l)];
/* Yanlılık–varyans: gerçek işlev sin(2πx), 25 örnek, gürültü σ = 0,3; çokterimli derecesi 0–9, 200 yineleme */
const rnd=(s:number)=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
export const YV=(()=>{const r=rnd(261226),g=()=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(6.283185*r()),n=25,X=Array.from({length:n},(_,i)=>(i+.5)/n),T=Array.from({length:40},(_,i)=>(i+.5)/40),f=(x:number)=>Math.sin(6.283185*x),leg=(d:number,x:number)=>{const t=2*x-1,p=[1,t];for(let k=2;k<=d;k++)p.push(((2*k-1)*t*p[k-1]-(k-1)*p[k-2])/k);return p.slice(0,d+1)};
  const coz=(A:number[][],b:number[])=>{const m=A.map((q,i)=>[...q,b[i]]),k=b.length;for(let c=0;c<k;c++){let p=c;for(let i=c+1;i<k;i++)if(Math.abs(m[i][c])>Math.abs(m[p][c]))p=i;[m[c],m[p]]=[m[p],m[c]];for(let i=0;i<k;i++)if(i!==c){const q=m[i][c]/m[c][c];for(let j=c;j<=k;j++)m[i][j]-=q*m[c][j]}}return m.map((q,i)=>q[k]/q[i])};
  return Array.from({length:10},(_,d)=>{const P=X.map(x=>leg(d,x)),Q=T.map(x=>leg(d,x)),A=P[0].map((_,i)=>P[0].map((_,j)=>P.reduce((s,p)=>s+p[i]*p[j],0))),M=200,or=T.map(()=>0),kr=T.map(()=>0);let eg=0;for(let m=0;m<M;m++){const y=X.map(x=>f(x)+.3*g()),c=coz(A,P[0].map((_,i)=>P.reduce((s,p,k)=>s+p[i]*y[k],0)));eg+=P.reduce((s,p,k)=>s+(y[k]-p.reduce((a,v,i)=>a+v*c[i],0))**2,0)/n/M;Q.forEach((q,k)=>{const v=q.reduce((a,z,i)=>a+z*c[i],0);or[k]+=v/M;kr[k]+=v*v/M})}
    const y2=T.reduce((s,x,k)=>s+(or[k]-f(x))**2,0)/40,va=kr.reduce((s,v,k)=>s+v-or[k]**2,0)/40;return {d,yan:y2,var:va,top:y2+va+.09,egitim:eg}})})();export const YVMIN=YV.reduce((a,b)=>b.top<a.top?b:a);
/* Örneklem: ortalamanın olağan sapması */
export const oh=(s:number,n:number)=>s/Math.sqrt(n);
/* Bayes: Beta(1+k, 1+n−k) */
const lg=(z:number):number=>z<.5?Math.log(Math.PI/Math.sin(Math.PI*z))-lg(1-z):(()=>{z-=1;const c=[.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];let x=c[0];for(let i=1;i<9;i++)x+=c[i]/(z+i);const t=z+7.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x)})();
export const beta=(x:number,a:number,b:number)=>x<=0||x>=1?0:Math.exp((a-1)*Math.log(x)+(b-1)*Math.log(1-x)+lg(a+b)-lg(a)-lg(b));export const betaOrt=(k:number,n:number)=>(k+1)/(n+2);
/* Entropi ve KL (bit) */
export const H=(p:number[])=>-p.reduce((s,v)=>s+(v>1e-15?v*Math.log2(v):0),0),KL=(p:number[],q:number[])=>p.reduce((s,v,i)=>s+(v>1e-15?v*Math.log2(v/q[i]):0),0);
const pB=BUGUN.prob[3] as number[],pY=YARIN.prob[3] as number[];export const BEL={hB:H(pB),hY:H(pY),kl:KL(pB,pY),lk:KL(pY,pB),ppl:2**H(pB)};
/* LoRA: d × d matris yerine d × r ve r × d */
export const lora=(d:number,r:number)=>({tam:d*d,az:2*d*r,oran:2*r/d});
/* Konum imzalarının iç çarpımı: yalnız uzaklığa bağlıdır */
export const konumIc=(k:number,d=64)=>{let s=0;for(let i=0;i<d/2;i++)s+=Math.cos(k/10000**(2*i/d));return s/(d/2)};
/* Üç adaylı softmax */
export const yum=(z:number[],T=1)=>{const m=Math.max(...z),e=z.map(v=>Math.exp((v-m)/T)),s=e.reduce((a,b)=>a+b,0);return e.map(v=>v/s)};
/* Çekirdek örnekleme: gerçek dağılım, p eşiği */
export const CEKIRDEK=(esik:number)=>{const s=(BUGUN.dist as {token:string,p:number}[]);let t=0,n=0;while(t<esik&&n<s.length)t+=s[n++].p;return {n,t,liste:s.slice(0,n)}};
/* Difüzyonun ileri süreci: doğrusal takvim, 1000 adım (Ho vd. 2020) */
export const ALFA=(()=>{const a=[1];for(let t=1;t<=1000;t++)a.push(a[t-1]*(1-(1e-4+(t-1)/999*(.02-1e-4))));return a})();
/* Wilson aralığı, %95 */
export const wilson=(k:number,n:number,z=1.96)=>{const p=k/n,m=1+z*z/n,c=(p+z*z/2/n)/m,h=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/m;return [c-h,c+h]};
/* Simpson: iki gişe, iki iş türü (kurgu) */
export const SIMPSON={A:{kolay:[18,20],zor:[32,80]},B:{kolay:[64,80],zor:[6,20]}};export const oran=(g:'A'|'B')=>{const s=SIMPSON[g];return (s.kolay[0]+s.zor[0])/(s.kolay[1]+s.zor[1])};
/* ROC: iki normal, ayrım d′ */
export const ROC=(e:number,d:number)=>({yp:1-Fi(e),dp:1-Fi(e-d)}),AUC=(d:number)=>Fi(d/Math.SQRT2);
/* Eşik maliyeti: sorun oranı π, kaçırma C_k, yanlış alarm C_y */
export const esikM=(e:number,ck:number,d=1.5,pi=.1,cy=1)=>pi*ck*Fi(e-d)+(1-pi)*cy*(1-Fi(e)),esikE=(ck:number,d=1.5,pi=.1,cy=1)=>d/2+Math.log((1-pi)*cy/(pi*ck))/d;
/* Laplace gürültüsü: ölçek 1/ε */
export const laplace=(x:number,b:number)=>Math.exp(-Math.abs(x)/b)/(2*b);
export const amdahl=(p:number,n:number)=>1/((1-p)+p/n);
/* Onay kararı: bakmanın bedeli K, hata olasılığı q, hatanın bedeli B */
export const onayE=(K:number,B:number)=>K/B;
/* Tercih eğitimi: ön eğitilmiş modelin puanlarından başlar, beş adım; yalnız iki çıktı kaydırması güncellenir */
export const TERCIH=(()=>{const V=BUGUN.logits[3] as number[],d=BUGUN.dist as {token:string,i:number}[],h=d.find(q=>q.token==='sıcak')!.i,c=d.find(q=>q.token==='soğuk')!.i,z=V.slice(),o:{prob:number[],fark:number}[]=[];for(let i=0;i<=5;i++){o.push({prob:yum(z),fark:z[h]-z[c]});const g=.5/(1+Math.exp(z[h]-z[c]));z[h]+=g;z[c]-=g}return o})();

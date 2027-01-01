import {N} from '../sabit.ts';import {TEMA,LIGHT,hash,sm,clamp,type RGB} from '../theme.ts';import type {Par,Studyo,V3,V4} from './studyo.ts';
/** Akan mozaik: sunumun 5.338 taşı, stüdyo nesnelerinin yüzünü döşer ve sonraki sahnenin yerlerine akar. Dağılma yok: her taş sırasını bekler, dalga tek yönde ilerler. */
export type Tas={p:V3;b:V3;q:V4;c:RGB;t:number};const BOS:Tas={p:[0,0,0],b:[0,0,0],q:[0,0,0,1],c:[.5,.5,.5],t:1};
/** taş sahnelerinin pembe ara tonu kuma döner (tiles.ts ile aynı kural) */const kum=(r:number,g:number,b:number):RGB=>{const d=r-b;if(d<=.002)return [r,g,b];const k=sm(clamp((d/(r+1e-4)-.4)/.52));return [r,b+d*Math.min(1,Math.max((g-b)/d,.52-.32*k)),b]};
type Izgara={k:string;/** 0 ön, 1 üst, 2 sol yüz · 3 küre */y:number;u:number;v:number};
/** Koyu stüdyoda renksiz cam karanlık okunur: taşa dönerken beyaz parlamasın diye taşı o temanın nötr taşıdır */const camTas=(x:Par):RGB=>{if(x.t!=='cam'||TEMA.ad==='Açık')return x.c;const k=.9*(1-sm(clamp((Math.max(...x.c)-Math.min(...x.c)-.18)/.22))),n=[LIGHT.tile.r,LIGHT.tile.g,LIGHT.tile.b];return [0,1,2].map(j=>x.c[j]+(n[j]-x.c[j])*k) as RGB};
const dn=(q:V4,v:V3):V3=>{const [x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return [v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
const kati=(x:Par)=>x.s!=='isin'&&!x.golge&&x.t!=='isik'&&x.h[0]>.004;const renkli=(c:RGB)=>Math.max(...c)-Math.min(...c)>.16?2:1;
export class Akis{private m:ReturnType<Studyo['mozaik']>;private g:Izgara[]=[];private A:Tas[]=[];private B:Tas[]=[];private gec=new Float32Array(N);
  constructor(st:Studyo){this.m=st.mozaik(N)}
  /** Taşları yüz alanına göre paylaştırır; ızgara geçiş boyunca değişmez */
  izgara(...L:Par[][]){this.kota(N,...L)}
  private kota(N:number,...L:Par[][]){const M=new Map<string,Par>();for(const P of L)for(const x of P)if(kati(x)){const o=M.get(x.k);if(!o||x.h[0]*x.h[1]>o.h[0]*o.h[1])M.set(x.k,x)}const F:[string,number,number,number][]=[];for(const x of M.values()){const [a,b,c]=x.h;if(x.s==='kure')F.push([x.k,3,a*3.5,a*3.5]);else F.push([x.k,0,a*2,b*2],[x.k,1,a*2,c*2],[x.k,2,c*2,b*2])}
    const top=F.reduce((s,f)=>s+f[2]*f[3],0)||1,r=Math.sqrt(top/N)*1.012;this.g=F.map(([k,y,u,v])=>({k,y,u:Math.max(1,Math.round(u/r)),v:Math.max(1,Math.round(v/r))}));let n=this.g.reduce((s,q)=>s+q.u*q.v,0);while(n>N){const q=this.g.reduce((a,b)=>a.u*a.v>b.u*b.v?a:b);q.v--;n-=q.u}}
  /** Parçaların yüzünü döşer. k(ad): taşın yüzeyden çıkışı 0–1 */
  private dose(L:Par[],k:(a:string)=>number,koy:(t:Tas)=>void){const M=new Map(L.filter(kati).map(x=>[x.k,x]));for(const {k:ad,y,u,v} of this.g){const x=M.get(ad),e=x?k(ad):0;if(!x||e<=.001){for(let i=0;i<u*v;i++)koy(BOS);continue}const [a,b,c]=x.h,q=x.q??[0,0,0,1] as V4,t=x.t==='metal'||x.t==='cam'?renkli(x.c):1,D=.016,cik=D*(e*1.15-1),c0=camTas(x);
      if(y===3){const n=u*v,r=a*Math.sqrt(12.5/n)*.46;for(let i=0;i<n;i++){const h=1-2*(i+.5)/n,s=Math.sqrt(1-h*h),f=i*2.39996,d:V3=[Math.cos(f)*s,h,Math.sin(f)*s],w=1+d[2],l=Math.hypot(d[1],d[0],w)||1;koy({p:[x.p[0]+d[0]*(a+cik),x.p[1]+d[1]*(a+cik),x.p[2]+d[2]*(a+cik)],b:[r*e,r*e,D],q:[-d[1]/l,d[0]/l,0,w/l],c:c0,t})}continue}
      const U=(y===2?c:a)/u,V=(y===1?c:b)/v;for(let j=0;j<v;j++)for(let i=0;i<u;i++){const s=(2*i+1)*U-(y===2?c:a),w=(2*j+1)*V-(y===1?c:b),p:V3=y===0?[s,w,c+cik]:y===1?[s,b+cik,-w]:[-a-cik,w,s];if(x.d&&x.d>.01&&y===2&&Math.hypot(p[1],p[2])<x.d+U){koy(BOS);continue}const o=dn(q,p);koy({p:[x.p[0]+o[0],x.p[1]+o[1],x.p[2]+o[2]],b:y===0?[U,V,D]:y===1?[U,D,V]:[D,V,U],q,c:c0,t})}}}
  private yaz(t:Tas,i:number,s=1){if(t.b[0]*s>.0006)this.m.koy(t.p[0],t.p[1],t.p[2],t.c,s,t.t,3,i,t.b,t.q)}
  /** Hareket eden parçaların üstünde duran mozaik */
  kapla(L:Par[],k:(a:string)=>number){let i=0;this.m.bas();this.dose(L,k,t=>this.yaz(t,i++));this.m.bit();this.m.o.visible=true}
  kapat(){this.m.o.visible=false}
  private alan(f:Float32Array):Tas[]{return Array.from({length:N},(_,i)=>{const o=i*13,c=kum(f[o+6],f[o+7],f[o+8]);return {p:[f[o],f[o+1],f[o+2]],b:[f[o+3]/2,f[o+4]/2,f[o+5]/2],q:[f[o+9],f[o+10],f[o+11],f[o+12]],c,t:renkli(c)} as Tas})}
  private yuz(L:Par[],ek:Tas[]=[]):Tas[]{this.kota(N-ek.length,L);const o:Tas[]=[...ek];this.dose(L,()=>1,t=>o.push(t));while(o.length<N)o.push(BOS);return o}
  /** İki dizilişi eşler: bakır bakıra, nötr nötre; sonra soldan sağa, aşağıdan yukarı. Yollar kesişmez. */
  private esle(A:Tas[],B:Tas[]){const an=(t:Tas)=>(t.b[0]<.0006?2e3:t.t===2?0:1e3)+t.p[0]*3+t.p[2]*.3+t.p[1]*.02,s=(T:Tas[])=>{const L=T.map((t,i)=>[an(t),i]).sort((a,b)=>a[0]-b[0]).map(x=>T[x[1]]),o:Tas[]=[];/* sütun sütun: her sütun kendi içinde aşağıdan yukarı eşlenir, yollar kesişmez */for(let i=0;i<N;i+=76)o.push(...L.slice(i,i+76).sort((a,b)=>a.p[1]-b.p[1]||a.p[2]-b.p[2]));return o};this.A=s(A);this.B=s(B);let lo=1e9,hi=-1e9;for(const b of this.B)if(b.b[0]>.0006){lo=Math.min(lo,b.p[0]);hi=Math.max(hi,b.p[0])}for(let i=0;i<N;i++){const b=this.B[i],a=this.A[i],x=b.b[0]>.0006?b.p[0]:a.p[0];this.gec[i]=.96*clamp((x-lo)/(hi-lo+1e-6))+.04*hash(i);/* görünmeyen uç, eşinin yanından doğar ya da onun içinde kaybolur */if(b.b[0]<.0006)this.B[i]={...BOS,p:a.p,c:a.c,q:a.q,t:a.t};if(a.b[0]<.0006)this.A[i]={...BOS,p:[b.p[0],b.p[1],b.p[2]-.12],c:b.c,q:b.q,t:b.t}}}
  giris(cur:Float32Array,L:Par[],ek:Tas[]=[]){const A=this.alan(cur);let n=0;for(const t of A)if(t.b[0]>.002)n++;/* sahne biçimini kendi gövdesiyle çiziyorsa (nöronun dalları) taşlar o gövdenin üstünde beklemektedir: görünür olurlar */if(n<N*.4)for(const t of A)if(t.b[0]<=.002)t.b=[.024,.024,.024];this.esle(A,this.yuz(L,ek))}
  /** stüdyodan stüdyoya: giden nesnenin yüzü gelen nesnenin yüzünü döşer */
  gecir(A:Par[],ea:Tas[],B:Par[],eb:Tas[]){const a=this.yuz(A,ea);this.esle(a,this.yuz(B,eb))}
  cikis(L:Par[],to:Float32Array,ek:Tas[]=[]){this.esle(this.yuz(L,ek),this.alan(to))}
  /** m: 0–1. göm: sondaki taşların yüzeye gömülmesi 0–1 */
  ak(m:number,gom=0){const koyu=TEMA.ad==='Açık'?.48:0;this.m.bas();for(let i=0;i<N;i++){const a=this.A[i],b=this.B[i],k=sm(clamp(m*2-this.gec[i])),e=Math.sin(Math.PI*k),L=Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1],b.p[2]-a.p[2]),f=(j:number)=>a.p[j]+(b.p[j]-a.p[j])*k,g=(j:number)=>a.b[j]+(b.b[j]-a.b[j])*k;const d=a.q[0]*b.q[0]+a.q[1]*b.q[1]+a.q[2]*b.q[2]+a.q[3]*b.q[3]<0?-1:1,q=[0,1,2,3].map(j=>a.q[j]*(1-k)*d+b.q[j]*k) as V4,l=Math.hypot(...q)||1;
      this.yaz({p:[f(0),f(1)+e*Math.min(.55,L*.10),f(2)+e*Math.min(.30,L*.05)],b:[g(0),g(1),g(2)],q:q.map(v=>v/l) as V4,/* açık stüdyoda uçan taş zemine karışmasın: yolda koyulaşır */c:[0,1,2].map(j=>(a.c[j]+(b.c[j]-a.c[j])*k)*(1-koyu*Math.min(1,e*1.5))) as RGB,t:k<.5?a.t:b.t},i,1-gom)}this.m.bit();this.m.o.visible=true}
}

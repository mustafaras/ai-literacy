/** Denklemle müzik: bütün sesler tek formülden hesaplanır, hazır kayıt yoktur.
 *    y(t) = Σ_k g_k · E(t − t_k) · Σ_h a_h · sin(h · φ_k(t))      φ_k(t) = 2π f_k (t − t_k) + titreşim
 *  Çalgıyı ayıran yalnız a_h katsayıları ile E'nin biçimidir.
 *  Parça: Johann Pachelbel, Re majör Kanon (17. yüzyıl sonu; telif süresi dolmuştur), kısaltılmış ve bizim çalgılamamızla. Kanonun kendisi bir toplamdır: ikinci ses birincinin G, üçüncüsü 2G saniye gecikmişidir. */
import {hash} from './theme.ts';import {IKILI_SN,MAKINE1,MAKINE2,insanYaz} from './denklem-ikili.ts';
export type Nota={/** başlangıç ve süre (sn) */t:number;d:number;/** La4'ten yarım ses uzaklığı */n:number;/** çalgı */c:number;g:number};
/** f = 440 · 2^(n/12) */export const frekans=(n:number)=>440*2**(n/12);
/** a: katsayılar · at: doğuş, λ: sönüm, sal: bitince sönme (sn) · v: titreşim derinliği · pan: yer · u: uyumsuz tınlayan gövdelerin oranları · k: kaç kişi çalıyor */
export type Calgi={ad:string;a:number[];at:number;lam:number;sal:number;v:number;pan:number;g:number;u?:number[];k?:number};
const YAY=[1,.82,.60,.52,.36,.30,.22,.17,.13,.10,.08,.06];
export const CALGI:Calgi[]=[
 {ad:'birinci keman',a:YAY,at:.055,lam:.22,sal:.16,v:.0042,pan:-.42,g:.150,k:2},
 {ad:'ikinci keman',a:YAY.map((x,h)=>x*(h>4?.8:1)),at:.06,lam:.22,sal:.16,v:.0038,pan:-.08,g:.130,k:2},
 {ad:'viyola',a:[1,.9,.62,.40,.30,.18,.12,.08,.05],at:.07,lam:.22,sal:.18,v:.0034,pan:.30,g:.130,k:2},
 {ad:'çello',a:[1,.95,.72,.42,.34,.20,.14,.10,.06,.04],at:.08,lam:.25,sal:.24,v:.0026,pan:.46,g:.190},
 {ad:'arp',a:[1,.52,.26,.20,.10,.07,.04,.03],at:.004,lam:2.3,sal:.5,v:0,pan:-.60,g:.120},
 {ad:'flüt',a:[1,.34,.13,.05,.03],at:.07,lam:.15,sal:.13,v:.0038,pan:.10,g:.150},
 {ad:'korno',a:[.75,1,.80,.55,.36,.22,.13,.08,.05],at:.075,lam:.18,sal:.20,v:.0008,pan:.22,g:.120,k:2},
 {ad:'org',a:[1,.62,.12,.38,.04,.06,.02,.16],at:.09,lam:0,sal:.35,v:0,pan:0,g:.120},
 {ad:'timpani',a:[1,.72,.46,.30,.18],at:.004,lam:2.1,sal:.5,v:0,pan:.55,g:.330,u:[1,1.504,1.742,2,2.245]},
 {ad:'çan',a:[1,.60,.42,.24,.13],at:.003,lam:.95,sal:1.6,v:0,pan:-.30,g:.055,u:[1,2,2.76,5.4,8.9]},
 /* orkestrada yoktur: son adımda makinenin yalın, hep aynı sesi */{ad:'makine',a:[1,.22,.07,.02],at:.022,lam:.10,sal:.07,v:0,pan:-.34,g:.105}];
/** dörtlük (sn) ve bas ezgisinin bir dönüşü: sekiz dörtlük */export const DORT=.9,G=8*DORT;
const SES:Record<string,number>={c:-9,d:-7,e:-5,f:-4,g:-2,a:0,b:2},oku=(s:string,t0:number,c:number,g=1,ok=0):Nota[]=>{let t=t0;const o:Nota[]=[];for(const x of s.split(' ')){const [a,d]=x.split(':'),u=+(d??1)/8*DORT;if(a!=='r'){const m=a.match(/^([a-g])(#?)(\d)$/)!;o.push({t,d:u,n:SES[m[1]]+(m[2]?1:0)+12*(+m[3]-4)+ok*12,c,g})}t+=u}return o};
const hep=(s:string,d:number)=>s.split(' ').map(x=>x+':'+d).join(' ');
/** ezginin çeşitlemeleri; her biri bir dönüş (64 otuz ikilik) sürer */
const V=['f#5 e5 d5 c#5 b4 a4 b4 c#5','d5 c#5 b4 a4 g4 f#4 g4 e4'].map(s=>hep(s,8)).concat([
 hep('d4 f#4 a4 g4 f#4 d4 f#4 e4 d4 b3 d4 a4 g4 b4 a4 g4',4),
 hep('f#4 d4 e4 c#5 d5 f#5 a5 a4 b4 g4 a4 f#4 d4 d5',4)+' d5:6 c#5:2',
 hep('d5 c#5 d5 d4 c#4 a4 e4 f#4 d4 d5 c#5 b4 c#5 f#5 a5 b5 g5 f#5 e5 g5 f#5 e5 d5 c#5 b4 a4 g4 f#4 e4 g4 f#4 e4',2),
 hep('d4 e4 f#4 g4 a4 e4 a4 g4 f#4 b4 a4 g4 a4 g4 f#4 e4 d4 b3 b4 c#5 d5 c#5 b4 a4 g4 f#4 e4 b4 a4 b4 a4 g4',2),
 'a5:2 f#5 g5 a5:2 f#5 g5 a5 a4 b4 c#5 d5 e5 f#5 g5 f#5:2 d5 e5 f#5:2 f#4 g4 a4 b4 a4 g4 a4 f#4 g4 a4 g4:2 b4 a4 g4:2 f#4 e4 f#4 e4 d4 e4 f#4 g4 a4 b4 g4:2 b4 a4 b4:2 c#5 d5 a4 b4 c#5 d5 e5 f#5 g5 a5',
 'f#5:2 d5 e5 f#5:2 e5 d5 e5 c#5 d5 e5 f#5 e5 d5 c#5 d5:2 b4 c#5 d5:2 d4 e4 f#4 g4 f#4 e4 f#4 d5 c#5 d5 b4:2 d5 c#5 b4:2 a4 g4 a4 g4 f#4 g4 a4 b4 c#5 d5 b4:2 d5 c#5 d5:2 c#5 b4 c#5 d5 e5 d5 c#5 d5 b4 c#5',
 /* yükselen doruk ezgisi */hep('f#5 a5 b5 a5 b5 a5 b5',8)+' c#6:8']);
const BAS=hep('d3 a2 b2 f#2 g2 d2 g2 a2',8),AK=['d3 a3 d4 f#4','a2 e3 a3 c#4','b2 f#3 b3 d4','f#2 c#3 f#3 a3','g2 d3 g3 b3','d3 f#3 a3 d4','g2 d3 g3 b3','a2 e3 a3 c#4'],ARP=AK.map(s=>hep(s,2)).join(' '),KO1=hep('a3 a3 b3 a3 b3 a3 b3 c#4',8),KO2=hep('f#3 e3 d3 c#3 d3 f#3 g3 e3',8),TIM='d2:8 r:40 a1:4 a1:4 a1:4 a1:4',TIMD='d2:8 a1:8 r:16 d2:8 d2:8 r:8 '+hep('a1 a1 a1 a1',2);
/** dönüş sayısı */export const TUR=22;
/** Yapı: bas yalnız başlar; üç ses birer dönüş arayla girer; ortada çekilir; sonunda bütün çalgılar */
export const KANON:Nota[]=(()=>{const o:Nota[]=[],k=(s:string,g:number,c:number,gg=1,ok=0)=>o.push(...oku(s,g*G,c,gg,ok));
 for(let g=0;g<TUR-1;g++){const sessiz=g>=11&&g<14;k(BAS,g,3,g<1?.9:sessiz?.55:1);if(g>0||true)k(ARP,g,4,g<1?.55:sessiz?.95:g>14?.8:.7,g%4===3&&g<11?1:0)}
 const SIRA=[0,1,2,3,4,5,6,7];for(let v=0;v<3;v++)SIRA.forEach((s,i)=>k(V[s],1+v+i,v,(.78+.05*Math.min(i,4))*(v?.92:1)));
 for(let g=5;g<11;g++){const w=.35+.10*(g-5);k(KO1,g,6,w);k(KO2,g,6,w*.9)}
 k(V[0],8,5,.55,1);k(V[1],9,5,.6,1);k(V[0],10,5,.5,1);
 /* soluk: flüt ve arp */k(V[0],11,5,.95);k(V[3],12,5,.95);k(V[2],13,0,.55);k(V[1],13,5,.8);k(KO1,13,6,.35);k(TIM,13,8,.35);
 /* yükseliş ve doruk */const D:[number,number,number,number,number][]=[[14,0,1,.8,0],[14,2,2,.8,0],[14,1,5,.6,0],[15,4,0,.95,0],[15,0,1,.95,0],[15,3,2,.9,0],[16,6,0,1,0],[16,4,1,.95,0],[16,0,6,1.05,0],[16,1,2,.9,0],[17,7,0,1,0],[17,6,1,.95,0],[17,1,6,1.05,0],[17,0,5,.7,1],[18,8,0,1.1,0],[18,7,1,1,0],[18,0,6,1.1,0],[18,4,2,.95,0],[19,0,0,1.15,1],[19,6,1,1.05,0],[19,8,6,1.1,-1],[19,7,2,1,0],[19,1,5,.8,1],[20,8,0,1.25,0],[20,6,1,1.1,0],[20,0,6,1.25,0],[20,4,2,1.05,0],[20,0,5,.85,1]];for(const [g,s,c,w,ok] of D)k(V[s],g,c,w,ok);
 for(let g=14;g<21;g++){k(KO1,g,6,.55+.06*(g-14));k(KO2,g,6,.5+.06*(g-14));k(g<16?TIM:TIMD,g,8,.45+.09*(g-14));if(g>15){k(BAS,g,7,.55+.10*(g-16),-1);k(hep('f#4 e4 d4 c#4 d4 f#4 g4 e4',8),g,7,.35+.07*(g-16))}if(g>16)k(g%2?'d5:32 g4:32':'d5:16 b4:16 g4:16 a4:16',g,9,.8+.1*(g-17))}
 /* son: Re majör, uzun uzun söner */const s=TUR-1,uz=(x:string,c:number,g:number)=>x.split(' ').forEach((a,i)=>o.push(...oku(a+':56',s*G+(c===4?i*.07:0),c,g)));uz('d6 a5',0,.95);uz('f#5 d5',1,.9);uz('a4 f#4',2,.9);uz('d3 d2',3,1);uz('d2 a2 d3 f#3 a3 d4 f#4 a4 d5 f#5 a5 d6',4,.9);uz('d5',5,.7);uz('d4 a3 f#3',6,.95);uz('d2 d3 a3',7,.9);uz('d5 a5',9,1.3);for(let i=0;i<26;i++)o.push({t:s*G+i*.085,d:.1,n:SES.d-24,c:8,g:.95*Math.exp(-i*.05)});
 /* gürlük: fısıltıdan başlar, ortada çekilir, sonda açılır */const DIN=[.50,.52,.56,.60,.64,.68,.72,.76,.80,.78,.66,.50,.52,.54,.66,.80,.94,1.02,1.10,1.18,1.26,1.20];for(const q of o)q.g*=DIN[Math.min(DIN.length-1,Math.floor(q.t/G+1e-6))];
 return o.sort((a,b)=>a.t-b.t)})();
/** giriş: tek bir sesin katsayıları birer birer açılır (h = 1…6) */export const DOGUS=1.15;
/** aynı telin oranları: bütün, 4/5, 2/3, 1/2 */export const ORAN:[number,string,string][]=[[1,'1 : 1','Re'],[5/4,'5 : 4','Fa♯'],[3/2,'3 : 2','La'],[2,'2 : 1','Re']];
/** son adım: makinenin notaları; insanınki ayrıca yazılır */export const SOLO:Nota[]=[...MAKINE1,...MAKINE2];
const bitis=(L:Nota[])=>Math.max(...L.map(q=>q.t+q.d));
/** parçaların süresi (sn), son sesin sönmesi dahil */export const SURE=[9.5,9.5,bitis(KANON)+5.5,IKILI_SN];
/* ---- formül ---- */
const TAU=Math.PI*2,NU=5.6;
/** E(τ): doğar, yavaşça söner, nota bitince kesilmeden biter */export const zarf=(c:Calgi,d:number,a:number)=>a<=0?0:(1-Math.exp(-a/c.at))*Math.exp(-c.lam*a)*(a>d?Math.exp(-(a-d)/c.sal):1);
/** φ(τ), devir olarak */const evre=(c:Calgi,f:number,a:number,ph:number)=>f*a+(c.v?c.v*f/(TAU*NU)*Math.min(1,a/.35)*Math.sin(TAU*NU*a+ph):0);
const kisi=(c:Calgi)=>c.k??1,akort=(j:number,k:number)=>k<2?1:1+(j?.0021:-.0019);/** bu notada kaç kat duyulur */export const harm=(c:Calgi,f:number,sr:number)=>Math.max(1,Math.min(c.a.length,Math.floor(sr*.45/f)));
/** tek notanın t anındaki değeri, yavaş ama açık hesap (test bununla karşılaştırır) */
export const deger=(q:Nota,i:number,t:number,sr:number)=>{const c=CALGI[q.c],a=t-q.t;if(a<=0||a>q.d+c.sal*5)return 0;const f0=frekans(q.n);let s=0;for(let j=0;j<kisi(c);j++){const f=f0*akort(j,kisi(c)),H=harm(c,f,sr),p=evre(c,f,a,j*2+i%5);for(let h=0;h<H;h++)s+=c.a[h]*Math.sin(TAU*p*(c.u?c.u[h]:h+1))}return s/kisi(c)*c.g*q.g*zarf(c,q.d,a)};
/** Bütün parçayı sol ve sağ kulağa yazar; iş parçalara bölünür ki görüntü durmasın */
export class Uretim{private i=0;private tab=new Map<string,Float32Array>();bitti=false;L:Float32Array;R:Float32Array;private N:Nota[];private sr:number;/** notalardan sonra üstüne yazılan ses */ek?:Iterator<unknown>;
  constructor(N:Nota[],sr:number,L:Float32Array,R:Float32Array){this.N=N;this.sr=sr;this.L=L;this.R=R}
  /** bir devrin tablosu: Σ a_h sin(2πh u) */private tablo(ci:number,H:number){const k=ci+':'+H;let T=this.tab.get(k);if(!T){const c=CALGI[ci];T=new Float32Array(2049);for(let i=0;i<2049;i++){let s=0;for(let h=0;h<H;h++)s+=c.a[h]*Math.sin(TAU*(h+1)*i/2048);T[i]=s}this.tab.set(k,T)}return T}
  private not(q:Nota,ix:number){const c=CALGI[q.c],sr=this.sr,{L,R}=this,i0=Math.ceil(q.t*sr),i1=Math.min(L.length,Math.floor((q.t+q.d+c.sal*5)*sr)),f0=frekans(q.n),K=kisi(c),gg=c.g*q.g/K,dA=Math.exp(-1/sr/c.at),dL=Math.exp(-c.lam/sr),dS=Math.exp(-1/sr/c.sal);
    for(let j=0;j<K;j++){const f=f0*akort(j,K),H=harm(c,f,sr),pan=Math.max(-1,Math.min(1,c.pan+(K>1?(j?.16:-.16):0))),gl=Math.cos((pan+1)*Math.PI/4)*1.414*gg,gr=Math.sin((pan+1)*Math.PI/4)*1.414*gg,ph=j*2+ix%5,e0=i0/sr-q.t;let A=Math.exp(-e0/c.at),E=Math.exp(-c.lam*e0),S=1;
      if(c.u){const U=c.u.slice(0,H);for(let i=i0;i<i1;i++){const a=i/sr-q.t;if(a>q.d)S*=dS;let s=0;for(let h=0;h<U.length;h++)s+=c.a[h]*Math.sin(TAU*f*a*U[h]);s*=(1-A)*E*S;L[i]+=s*gl;R[i]+=s*gr;A*=dA;E*=dL}continue}
      const T=this.tablo(q.c,H),w=TAU*NU/sr,cw=2*Math.cos(w);let x0=Math.sin(TAU*NU*(e0-1/sr)+ph),x1=Math.sin(TAU*NU*e0+ph);const vb=c.v*f/(TAU*NU),bit=q.t+q.d;
      for(let i=i0;i<i1;i++){const t=i/sr,a=t-q.t;if(t>bit)S*=dS;let u=f*a+vb*Math.min(1,a/.35)*x1;u=(u-Math.floor(u))*2048;const k=u|0,s=(T[k]+(T[k+1]-T[k])*(u-k))*(1-A)*E*S;L[i]+=s*gl;R[i]+=s*gr;A*=dA;E*=dL;const y=cw*x1-x0;x0=x1;x1=y}}}
  /** en çok ms kadar çalışır; bitince tepeyi ayarlar */
  adim(ms=6){if(this.bitti)return true;const s=performance.now();while(this.i<this.N.length){this.not(this.N[this.i],this.i);this.i++;if(performance.now()-s>ms)return false}while(this.ek&&!this.ek.next().done)if(performance.now()-s>ms)return false;let t=0;for(const B of [this.L,this.R])for(let i=0;i<B.length;i++){const v=Math.abs(B[i]);if(v>t)t=v}const g=.92/Math.max(t,1e-6);for(const B of [this.L,this.R])for(let i=0;i<B.length;i++)B[i]*=g;return this.bitti=true}}
/** ilk iki parça: katsayıların birer birer açılması ve tam sayı oranları */
const kisaParca=(p:number,sr:number,L:Float32Array,R:Float32Array)=>{const n=L.length;for(let i=0;i<n;i++){const t=i/sr;let s=0;if(p===0){const son=Math.min(1,Math.max(0,(SURE[0]-t)/3.2));for(let h=1;h<7;h++){const a=t-(h-1)*DOGUS;if(a>0)s+=(1-Math.exp(-a/.25))/Math.pow(h,1.15)*Math.sin(TAU*220*h*t)}s*=.20*son*son}else ORAN.forEach(([r],k)=>{const a=t-.35-k*1.15;if(a>0)for(let h=1;h<6;h++)s+=.13*(1-Math.exp(-a/.006))*Math.exp(-a*(.42+.16*h))/Math.pow(h,1.25)*Math.sin(TAU*293.665*r*h*a)});const g=Math.min(1,(n-i)/sr/.5);L[i]=R[i]=s*g}};
/** parçaların gürlüğü: orkestra dolgun, son adım fısıltıya yakın */export const DUZEY=[.42,.42,.66,.17];
/** Çalar: saat, ses kartının saatidir. Ses açılamazsa aynı hızda sessiz yürür */
export class Denklem{private ctx?:AudioContext;private src?:AudioBufferSourceNode;private g?:GainNode;private yank?:ConvolverNode;private P:({L:Float32Array;R:Float32Array;buf?:AudioBuffer;u?:Uretim}|undefined)[]=[];private t0=0;private duv=0;private durdu=0;parca=-1;caliyor=false;/** hareketi azalt: tek an */sabit=false;sr=32000;
  private hazirla(p:number){const v=this.P[p];if(v)return v;const n=Math.ceil(SURE[p]*this.sr);let buf:AudioBuffer|undefined,L:Float32Array,R:Float32Array;try{buf=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:this.sr});L=buf.getChannelData(0);R=buf.getChannelData(1)}catch{L=new Float32Array(n);R=new Float32Array(n)}const o:{L:Float32Array;R:Float32Array;buf?:AudioBuffer;u?:Uretim}={L,R,buf};if(p<2)kisaParca(p,this.sr,L,R);else{o.u=new Uretim(p===2?KANON:SOLO,this.sr,L,R);if(p===3)o.u.ek=insanYaz(this.sr,L,R)}return this.P[p]=o}
  /** boş zamanda sıradaki parçaları hesaplar */
  private bek:null|[number,number]=null;get bekliyor(){return !!this.bek}
  onden(ms=5){if(this.bek){const [p,sn]=this.bek;if(this.P[p]!.u!.adim(24))this.cal(p,sn);return}for(const p of [0,1,2,3]){const o=this.P[p];if(!o){this.hazirla(p);return}if(o.u&&!o.u.bitti){o.u.adim(ms);return}}}
  get hazirMi(){return !!this.P[2]?.u?.bitti}
  /** salon: sönen gürültüyle katlama */private salon(x:AudioContext){const n=Math.floor(x.sampleRate*3.4),b=x.createBuffer(2,n,x.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<n;i++){const t=i/x.sampleRate,a=.7*Math.exp(-t*2.6)+.06;y+=((hash(i*2+c*7919+3)*2-1)-y)*a;d[i]=y*Math.exp(-t*1.9)*Math.min(1,t/.018)}}return b}
  /** kullanıcının seçtiği yükseklik; 1 = özgün denge. Üstüne çıkmaz: tepe kırpılmasın */private yk=1;duzey(v:number){this.yk=Math.min(1,v);if(this.caliyor&&this.g&&this.ctx)this.g.gain.setTargetAtTime(DUZEY[this.parca]*this.yk,this.ctx.currentTime,.05)}
  /** p. parça sn sonra başlar */
  cal(p:number,sn=.5){this.dur(.6);const o=this.hazirla(p);this.parca=p;/* ses daha hesaplanmadıysa görüntü donmaz: hesap kare kare biter, parça o zaman başlar */this.bek=null;if(o.u&&!o.u.bitti){this.bek=[p,sn];return}this.caliyor=true;this.durdu=0;this.duv=performance.now()/1000+sn;try{const x=this.ctx??=new AudioContext({latencyHint:'playback'});void x.resume();if(!this.yank){this.yank=x.createConvolver();this.yank.buffer=this.salon(x);const w=x.createGain();w.gain.value=.50;this.yank.connect(w);w.connect(x.destination)}this.g=x.createGain();this.g.gain.value=DUZEY[p]*this.yk;this.g.connect(x.destination);this.g.connect(this.yank);this.src=x.createBufferSource();if(!o.buf)throw 0;this.src.buffer=o.buf;this.src.connect(this.g);this.t0=x.currentTime+sn;this.src.start(this.t0)}catch{this.ctx=undefined}}
  dur(sn=.5){this.bek=null;if(!this.caliyor)return;this.caliyor=false;const x=this.ctx,g=this.g,s=this.src;if(x&&g&&s){g.gain.setTargetAtTime(0,x.currentTime,Math.max(.01,sn/3));s.stop(x.currentTime+sn*1.6+.05)}this.src=undefined}
  bekle(v:boolean){if(!this.caliyor)return;const n=performance.now()/1000;if(v){this.durdu=n;void this.ctx?.suspend()}else if(this.durdu){this.duv+=n-this.durdu;this.durdu=0;void this.ctx?.resume()}}
  /** parçanın o anki saniyesi; başlamadan önce eksi. Denetim için elle verilebilir */elle:number|null=null;
  get an(){if(this.elle!==null)return this.elle;if(this.sabit)return this.parca===2?16*G+2.2:this.parca===3?IKILI_SN-5:6;if(this.bek)return -this.bek[1];if(!this.caliyor)return 0;if(this.ctx?.state==='running'||this.ctx&&this.durdu)return this.ctx.currentTime-this.t0-(this.ctx.outputLatency||0);return (this.durdu||performance.now()/1000)-this.duv}
  /** o anki saniyesi geçerli mi */get acik(){return this.caliyor||!!this.bek||this.sabit||this.elle!==null}
  get bitti(){return this.caliyor&&!this.sabit&&this.an>=SURE[this.parca]}
  /** o an hoparlöre giden sayı, iki kulağın ortası */deger(t:number){const o=this.P[this.parca];if(!o||t<0)return 0;const x=t*this.sr,i=Math.floor(x),y=(k:number)=>((o.L[k]??0)+(o.R[k]??0))/2;return y(i)+(y(i+1)-y(i))*(x-i)}}

/** İnsan ve makine aynı dokuz notayı çalar. Makine: y = Σ a_h sin(2πh f t), her nota 0,90 sn. İnsan: aynı toplam, ama süre, frekans ve güç notadan notaya kayar; bu kaymalar elle yazılmıştır (INSAN), kayıt yoktur.
 *  İnsan sesi tek bir kesintisiz titreşimdir: φ durmadan birikir, f notadan notaya kayar (portamento), titreme geç gelir, a_h kemanın gövdesine göre değişir. */
import {hash} from './theme.ts';import type {Nota} from './denklem-muzik.ts';
/** süre (sn) · La4'ten yarım ses · güç · titremenin derinliği */type I4=[number,number,number,number];
/** ezgi: Fa♯ Mi Re Do♯ Si La Si Do♯ Re */const EZGI=[-3,-5,-7,-8,-10,-12,-10,-8,-7];
export const MAK_D=.9,T_MAK=.6,T_INS=T_MAK+8*MAK_D+2.9;
/** tek başına, alçak telde: bekler, bırakır, yeniden tutunur */const A:I4[]=[[1.46,0,.62,.0040],[1.18,0,.56,.0036],[1.34,0,.64,.0044],[1.12,0,.52,.0034],[1.58,0,.68,.0050],[1.86,0,.50,.0042],[1.14,0,.58,.0038],[1.52,0,.74,.0052],[3.30,0,.62,.0050]].map(([d,,g,v],i)=>[d,EZGI[i],g,v]);
/** birlikte, bir oktav yukarıda: açılır, sonra sessizliğe karışır */const B:I4[]=[[1.50,0,.60,.0044],[1.24,0,.62,.0044],[1.30,0,.72,.0050],[1.16,0,.70,.0046],[1.62,0,.84,.0056],[1.74,0,.72,.0052],[1.22,0,.62,.0044],[1.86,0,.56,.0050],[5.60,0,.50,.0046]].map(([d,,g,v],i)=>[d,EZGI[i]+12,g,v]);
const diz=(L:I4[],t0:number)=>{let t=t0;return L.map(([d,n,g,v])=>{const o={t,d,n,c:0,g,v};t+=d;return o})};
export const INSAN1=diz(A,T_INS),T_BIR=INSAN1[8].t+INSAN1[8].d+.9,INSAN2=diz(B,T_BIR),T_SON=INSAN2[8].t;
/** insanın çaldığı notalar; v titremenin derinliği */export const INSAN:(Nota&{v:number})[]=[...INSAN1,...INSAN2];
const MC=10;/** makinenin notaları: önce tek başına, tam zamanında; sonra insanın altında yumuşak bir eşlik. Makine insanı bekler: vuruşlarını onun süresinden alır */
const AKOR=[[-19,-12,-7],[-24,-17,-8],[-22,-15,-7],[-27,-15,-12],[-26,-19,-10],[-31,-19,-12],[-26,-19,-10],[-24,-17,-8],[-31,-19,-12,-3]];
export const MAKINE1:Nota[]=EZGI.map((n,i)=>({t:T_MAK+i*MAK_D,d:i<8?MAK_D*.94:1.7,n,c:MC,g:.80}));
export const MAKINE2:Nota[]=INSAN2.flatMap((q,i)=>AKOR[i].map((n,k)=>({t:q.t+(i<8?k*q.d/3:k*.34),d:i<8?q.d*(1-k/3)+.25:5.2-k*.3,n,c:MC,g:i<8?.34:.40})));
export const IKILI_SN=T_SON+INSAN2[8].d+2.6;
/** 0 makine · 1 insan · 2 birlikte · 3 son nota */export const evreNo=(t:number)=>t<T_INS-.7?0:t<T_BIR-.5?1:t<T_SON+.6?2:3;
const sm=(x:number)=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)};
/** insanın t anındaki frekansı (yarım ses, kesirli) ve gücü; sahnedeki çizgi de bunu okur */
export const insanAn=(L:typeof INSAN1,t:number):{i:number;n:number;g:number;titre:number;bas:number}=>{let i=0;while(i<L.length-1&&t>=L[i+1].t)i++;const q=L[i],o=L[i-1],a=t-q.t,u=a/q.d;if(a<0)return {i:0,n:q.n,g:0,titre:0,bas:0};
 /* kayma: önceki notadan bu notaya saniyenin sekizde biri kadar sürede yürür */const k=o?Math.exp(-Math.max(0,a)/.040):0,n=q.n+(o?(o.n-q.n)*k:0);
 /* titreme: ses oturduktan sonra büyür; hızı da sabit değildir */const w=q.v*sm((a-.22)/.65)*(1-.35*sm((u-.8)/.2)),hz=5.35+.35*Math.sin(t*.9+i),titre=w*Math.sin(2*Math.PI*hz*a+i*1.7);
 /* yay: nota içinde kabarır; son nota hiçliğe iner */const son=i===L.length-1,kab=son?Math.pow(Math.max(0,1-u),1.25)*(.55+.45*sm(a/.9)):.70+.30*Math.sin(Math.PI*Math.min(1,Math.max(0,.10+u*.92))),on=o?1-.34*Math.exp(-((a/.075)**2)):sm(a/.42);return {i,n,g:q.g*kab*on*(u>1?Math.max(0,1-(u-1)*6):1),titre,bas:u}};
/** kemanın gövdesi: hava (280 Hz), ağaç (460 ve 560 Hz) ve eşik (2,4 kHz) tınlamaları; üstü yumuşar */
const govde=(f:number)=>(.34+.95*Math.exp(-((Math.log2(f/282)/.20)**2))+.80*Math.exp(-((Math.log2(f/465)/.17)**2))+.72*Math.exp(-((Math.log2(f/565)/.15)**2))+.42*Math.exp(-((Math.log2(f/1050)/.30)**2))+.46*Math.exp(-((Math.log2(f/2400)/.42)**2)))/(1+(f/3300)**3);
/** İnsan sesini parça parça yazar: her adımda yaklaşık 0,1 saniyelik ses */
export function* insanYaz(sr:number,Lk:Float32Array,Rk:Float32Array){const TB=new Float32Array(4097);for(let i=0;i<4097;i++)TB[i]=Math.sin(2*Math.PI*i/4096);const BL=64,H=16;
 for(const [L,pan] of [[INSAN1,.30],[INSAN2,.24]] as const){let ph=.13,A0=new Float64Array(H),A1=new Float64Array(H),hv=0,hv2=0,f0=0;const bas=L[0].t,son=L[8].t+L[8].d+.25,i0=Math.ceil(bas*sr),i1=Math.min(Lk.length,Math.floor(son*sr)),gl=Math.cos((pan+1)*Math.PI/4)*1.414,gr=Math.sin((pan+1)*Math.PI/4)*1.414;
  for(let b=i0,say=0;b<i1;b+=BL,say++){const t=b/sr,q=insanAn(L,t),f=440*2**(q.n/12)*(1+q.titre+.0007*(hash(say>>5)-.5)),g=q.g*(1+1.6*q.titre/.005*.05)*(1+.05*Math.sin(t*2.3+1)),par=.30+.62*g;for(let h=0;h<H;h++){const fh=f*(h+1);A1[h]=fh>sr*.45?0:Math.pow(h+1,-1.18)*govde(fh)*Math.exp(-h*(.20-.13*par))*g}f0||=f;const e=Math.min(BL,i1-b);for(let j=0;j<e;j++){const u=j/BL;ph+=(f0+(f-f0)*u)/sr;if(ph>1)ph-=1;let s=0;for(let h=0;h<H;h++){let x=ph*(h+1);x=(x-Math.floor(x))*4096;s+=(A0[h]+(A1[h]-A0[h])*u)*TB[x|0]}
     /* kılın fısıltısı: çok az, yalnız yay çekilirken */const r=hash(b+j)*2-1;hv+=(r-hv)*.30;hv2+=(hv-hv2)*.05;s+=(hv-hv2)*.022*g;Lk[b+j]+=s*gl*.155;Rk[b+j]+=s*gr*.155}f0=f;[A0,A1]=[A1,A0];if(say%50===49)yield}}}

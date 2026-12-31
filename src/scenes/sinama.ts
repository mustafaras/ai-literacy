import {sayi} from '../dil.ts';import {Bars,N} from '../tiles.ts';import {LIGHT,ramp,hash,sm,lerp,clamp,tr,type RGB} from '../theme.ts';import {FL,kar,halka,type Def} from './ortak.ts';import {MUD} from '../deney.ts';import {TeraziModel,kefeIci,sal,ACI,yigin} from './parca/terazi.ts';
/** 1 taş = 0,01 puan. Taş adetleri dört gerçek ölçümden gelir; kolun açısı aynı farkın kendisidir. */
const [CI,HI]=MUD.selected as number[];const OLC=[MUD.base[0],MUD.base[1],MUD.ab[0],MUD.pa[0]] as any[];
export const TAS_SAYI=OLC.map(m=>[Math.round(m.s[CI]*100),Math.round(m.s[HI]*100)]);export const FARK=OLC.map(m=>m.margin as number);
const O={yari:3.15,h:3.42,ip:1.36,kefe:1.0,kadran:1.32},B=.112,MX=[0,1].map(q=>Math.max(...TAS_SAYI.map(t=>t[q]))),YG=MX.map(n=>yigin(n,B,.86));
const ham=(s:any,k:number,a=0,c=1)=>clamp(((s?.b[k]??0)-a)/(c-a));
const deger=(s:any)=>{let v=FARK[0]*sal(ham(s,0,.42,1));for(let k=1;k<4;k++)v=lerp(v,FARK[k],sal(ham(s,k,.3,1)));return v};
const hiz=(s:any)=>{const e=.012,q={b:(s?.b??[]).map((v:number)=>v>0&&v<1?Math.min(1,v+e):v)};return clamp((deger(q)-deger(s))/e*.03,-.14,.14)};
const cumle=(a:string,k='')=>`<span class="cumle">“<i class="${k}">${a}</i> hava çok …”</span>`;
export const sinama:Def={id:'sinama',ozel:true,giris:'esle',beats:[7,7,6,7],camTime:3.4,poses:[[-2.6,2.7,16.8,0,2.5,0,28,-.17,.072],[1.8,3.3,16.4,0,2.5,0,28,-.17,.072],[0,3.0,16.6,0,2.5,0,28,-.17,.072],[2.8,3.9,16.8,0,2.5,0,28,-.17,.072]],
 kur(S){const M=(S as any).M=new TeraziModel(O);S.group.add(M.g);S.group.add(((S as any).b=new Bars(1,.6,true)).mesh);
  const uc=(sg:number)=>()=>{const v=deger(S.s)*ACI;const p=kefeIci(O,sg,v,0,0,-.1,.95);return p as any};for(const [q,ad,c] of [[0,'soğuk','pos'],[1,'sıcak','neg']] as const)S.label(`<b class="${c}">${ad}</b><small data-ts="${q}"></small>`,'c dn',uc(q?1:-1),()=>S.K(0,.3,.5));
  const ust=():any=>[0,O.h+O.kadran+.62,0];S.label('<b>fark <span data-m></span></b>','c up fark',ust,()=>S.K(0,.45,.65));
  const ad=[cumle('bugün'),cumle('yarın','neg'),cumle('bugün')+'<small>1. dikkat başlığı kapalı</small>',cumle('bugün')+'<small>bir ara değer “yarın” cümlesinden</small>'];ad.forEach((t,i)=>S.label(t,'c up deney',()=>[-3.15,O.h+O.kadran+.5,0],()=>(i?S.K(i,.0,.14):S.K(0,.08,.25))*(i<3?1-S.K(i+1,0,.1):1)));},
 tiles(f,_K,s){let n=0;const a=deger(s)*ACI,w=hiz(s);for(const q of [0,1]){const C=TAS_SAYI.map(t=>t[q]),D=TAS_SAYI.map(t=>t[1-q]),sg=q?1:-1;for(let i=0;i<MX[q];i++,n++){const h=hash(n);let var_=i<C[0]?1:0,faz=i>=D[0]?1:0;for(let k=1;k<4;k++){const g=sm(ham(s,k,.12+.2*h,.4+.2*h));var_=lerp(var_,i<C[k]?1:0,g);faz=lerp(faz,i>=D[k]?1:0,g)}
     const u=i/MX[q],e=sm(clamp((ham(s,0)*1.9-u*1.0)/.42)),[x,y,z]=YG[q][i],p=kefeIci(O,sg,a,w,x,y,z);/* dökülmeden önce: kefenin üstünde asılı ince iplik */const t=u*9+q*2,X=sg*O.yari+Math.cos(t)*.07,Y=O.h+.35+u*2.1,Z=-.35+Math.sin(t)*.07;
     const dx=sg*4.6+Math.cos(i*2.4)*.5,dz=1.2+Math.sin(i*2.4)*.35,gec=Math.sin(Math.PI*var_);const px=lerp(dx,lerp(X,p[0],e),var_),py=lerp(.03,lerp(Y,p[1],e),var_)+gec*1.1,pz=lerp(dz,lerp(Z,p[2],e*e),var_),b=B*lerp(.55,.93,e)*lerp(.55,1,var_);
     f.set(n,px,py,pz,b,b,b,kar(kar(FL,ramp(.5+.05*h,!q),var_),ramp(1,!q),faz*var_*e+.25*(1-e)))}}halka(f,n,5.1,.62)},
 update(_K,s,S){const M=(S as any).M as TeraziModel,v=deger(s);M.g.visible=s.vis>.01;M.acil.value=s.vis>=1?99:s.vis*5.6;M.poz(v*ACI,hiz(s));for(let k=0;k<4;k++)M.iz(k,FARK[k]*ACI,k<3?s.P(k+1,.15,.4):0);
  /* aktarılan tek değer */const u=ham(s,3,.06,.36),g=Math.sin(Math.PI*u)*s.vis,b=(S as any).b as Bars;b.set(0,lerp(-3.1,0,sm(u)),lerp(O.h+O.kadran+.7,O.h,sm(u))+Math.sin(Math.PI*u)*.5,.35,.2*g,.2*g,.2*g,[LIGHT.neg.r,LIGHT.neg.g,LIGHT.neg.b]);b.done();
  const e=document.querySelector('[data-m]');if(e){const t=tr(v,2);if(e.textContent!==sayi(t))e.textContent=sayi(t)}
  document.querySelectorAll<HTMLElement>('[data-ts]').forEach(e=>{const q=+e.dataset.ts!;let c=TAS_SAYI[0][q];for(let k=1;k<4;k++)c=lerp(c,TAS_SAYI[k][q],s.P(k,.12,.6));const t=`${tr(c/100,2)} puan · ${Math.round(c)} taş`;if(e.textContent!==sayi(t))e.textContent=sayi(t)})}};

import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import {RENKLER} from './renk.ts';import {ramp,canli,LIGHT,TEMA,temada,hash,clamp,lerp,sm} from '../theme.ts';import {params} from '../model.ts';
import {ACILIS,DONUS,E0,HALKA,ILK,KN,OTURMA,boy,girdi,halkaNo,inis,izgara,kalkisD,planPay,spots,vurus,vurusD,yerde,type Anlar,type Donus} from './yer.ts';import {GEX,GEZ,ISIN,YAR,kur,planla,type Kurulu} from './maket.ts';import Isci from './isci.ts?worker&inline';import type {Studyo} from '../studyo/studyo.ts';import {ZEMINLI} from '../studyo/glsl.ts';
/** Kent: açılışın ve finalin paylaştığı tek kopya. Çevre, ışığı pişirilmiş tek parça makettir; 5.338 taşın yeri ekran kartında, tek bir zaman değerinden hesaplanır. Gölge haritası yoktur:
 *  duran her şeyin gölgesi pişirilmiş haritadan, inmekte olan taşınki altındaki yumuşak lekeden, ilk taşınki kesin geometriden gelir. */
/* ---- gölgelendiriciler ---- */
/** kutunun düz zemine düşen gölgesi: dipte keskin, uçta yumuşak */
export const KUTU_G=`float kutuU(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
/* K: x, z, açı, zeminden yükseklik · B: en, boy, derinlik. y: noktanın aynı zeminden yüksekliği */
float kutuG(vec2 p,float y,vec4 K,vec3 B,vec3 L){vec2 v=-L.xz/L.y,q=p-K.xy;float R=length(B.xz)+(K.w+B.y)*length(v);if(dot(q,q)>R*R*1.7||y>K.w+B.y)return 1.;float c=cos(K.z),s=sin(K.z);mat2 M=mat2(c,s,-s,c);vec2 a=M*q,d=M*v;float h0=max(K.w-y,0.),h1=K.w+B.y-y,lo=h0,hi=h1;/* kesit boyunca uzaklık dışbükeydir: en yakın kesit üçe bölerek bulunur */for(int i=0;i<9;i++){float m1=mix(lo,hi,.36),m2=mix(lo,hi,.64);if(kutuU(a-d*m1,B.xz*.5)-m1*.05<kutuU(a-d*m2,B.xz*.5)-m2*.05)hi=m2;else lo=m1;}float h=.5*(lo+hi),e=B.y*.02+h*.10;return smoothstep(-e,e,kutuU(a-d*h,B.xz*.5));}
/* dipteki temas gölgesi */float kutuT(vec2 p,vec4 K,vec3 B){vec2 q=p-K.xy;float c=cos(K.z),s=sin(K.z);float d=max(kutuU(mat2(c,s,-s,c)*q,B.xz*.5),0.)/B.y;float u=K.w/B.y;return 1.-.62*exp(-d*3.4/(1.+u))/(1.+u*u*60.);}
`;
export const ISIK_G=`uniform vec3 uL,uGun,uGok2,uYer2,uKars,uGol,uSisR;uniform vec4 uPar,uSis;
vec3 isik(vec3 al,vec3 N,float gv,float ao,vec3 V){float d=max(dot(N,uL),0.),a=max(dot(N,normalize(vec3(-uL.x,.35,-uL.z*.4))),0.);vec3 E=uGun*d*gv+(mix(uYer2,uGok2,N.y*.5+.5)+uKars*a)*ao;vec3 H=normalize(uL+V);float s=pow(max(dot(N,H),0.),uPar.x)*uPar.y*gv*step(.0,dot(N,uL)),f=pow(1.-max(dot(N,V),0.),4.)*uPar.z*ao;/* metal: yüzün rengi bakışla döner, göğü ve ufku yansıtır */if(uPar.w>0.){vec3 R=reflect(-V,N);float u=smoothstep(-.15,.95,R.y),h=exp(-R.y*R.y*26.);E=E*mix(1.,.62,uPar.w)+uPar.w*ao*(uGok2*1.9*u+uGun*.55*h*max(dot(normalize(R.xz+1e-5),normalize(uL.xz)),0.));}return al*E+mix(vec3(1.),al*2.2,uPar.w)*(s*uGun+f*(uGok2+uKars));}
vec3 sisle(vec3 c,float d){float k=max(d-uSis.x,0.)*uSis.y;return mix(c,uSisR,1.-exp(-k*k));}
`;
const ORT=`uniform float uE0Y;uniform sampler2D tG,tY,tT;uniform vec2 uE0;uniform vec4 uV,uPl;uniform float uT,uHaz;uniform vec4 uIK;uniform vec3 uIB;
#define GEX ${GEX.toFixed(3)}
#define GEZ ${GEZ.toFixed(3)}
#define YAR ${YAR.toFixed(3)}
float halka(vec2 p){vec2 q=p-uE0;float c=max(abs(q.x+q.y),abs(q.x-q.y))*.70710678;return clamp(log(max(c,1e-4)/.105)/log(1.335)+1.,0.,15.)/15.;}
/* halkanın vuruşu, maketin yükselişi, planın belirişi: hepsi aynı halkadan */
float vurA(float k){return mix(uV.x,uV.y,k);}
float yuks(float k){float t=max(vurA(k)-.12,uV.z+k*uV.w);float x=clamp((uT-t)/.62,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
/* pişirilmiş gölge, çevresiyle birlikte gelir */float otur(float k){return uHaz*yuks(k);}
float indi(float k){return uHaz*smoothstep(-.10,.12,uT-vurA(k));}
float planA(float k){return uHaz*smoothstep(0.,.9,uT-mix(uPl.x,uPl.y,pow(k,uPl.z)));}
float yerT(vec2 p){return texture2D(tT,p/vec2(GEX,GEZ)*.5+.5).r*.5;}
`;
const PIS=KUTU_G+ISIK_G+ORT+`
uniform vec3 uP0,uP1;uniform float uPlan,uPlT;vec4 hP;float hA;
/* kuş bakışında kent kendi planına dönüşür */vec3 plana(vec3 c){float v=uPlT<.5?pow(hP.z,1.35):pow(hP.x,1.5)*1.25;return mix(c,mix(uP0,uP1,min(v,1.)),uPlan*hA);}
/* x: güneş payı, y: gökyüzü payı */
vec2 pis(vec3 P,vec3 N,float ac){vec2 q=P.xz+N.xz*.007;vec2 m=abs(q-uE0);float w=1.-smoothstep(YAR-.16,YAR-.05,max(m.x,m.y)),z=yerT(q);vec4 a=w<1.?texture2D(tG,q/vec2(GEX,GEZ)*.5+.5):vec4(0.),b=w>0.?texture2D(tY,(q-uE0)/YAR*.5+.5):vec4(0.);a=mix(a,b,w);hP=a;hA=ac;
 float e=mix(.0035,.0016,w)+a.y*.085,pay=e+mix(.0045,.0025,w),g=smoothstep(-e,e,P.y-z-a.x*a.x*.95+pay),gt=smoothstep(-e,e,P.y-z-a.w*a.w*.95+pay),o=N.y>.5?a.z:mix(a.z,1.,smoothstep(0.,.10,P.y-z));/* haritanın kenarından taşan iz zemine düşmez */vec2 ke=abs(q)/vec2(GEX,GEZ);g=mix(mix(1.,gt,(1.-smoothstep(.77,.85,max(ke.x,ke.y)))*min(indi(halka(P.xz)),indi(halka(P.xz+normalize(uL.xz)*a.y*1.5)))),g,ac);o=mix(mix(.74,1.,N.y>.5?1.:smoothstep(0.,.07,P.y-z)),o,ac);
 return vec2(g*kutuG(P.xz,P.y-uE0Y,uIK,uIB,uL),o);}
`;
const VS_MAK=ORT+`attribute vec4 ek;varying vec3 vW;varying vec4 vE;void main(){vec3 p=position;float k=halka(ek.yy*0.+p.xz);k=clamp(log(max(ek.y,1e-4)/.105)/log(1.335)+1.,0.,15.)/15.;float y=yuks(k);p.y=mix(ek.x-.004,p.y,y);vW=p;vE=vec4(y,otur(k),ek.z,ek.w);gl_Position=y<=.0005?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`;
const FS_MAK=PIS+`uniform vec3 uRe[4],uTasR;uniform float uSade;varying vec3 vW;varying vec4 vE;void main(){vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),V=cameraPosition-vW;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;int t=int(vE.z+.5);vec3 al=t==0?uRe[0]*(.90+.14*vE.w):t==1?uRe[1]*(.82+.34*vE.w):mix(t==2?uRe[2]:uRe[3],uTasR*.92,uSade);if(t==1)N=normalize(N+vec3(0.,.55,0.));vec2 g=pis(vW,N,vE.y);gl_FragColor=vec4(sisle(plana(isik(al,N,g.x,g.y,V)),d),1.);}`;
/** taşın yeri: açılışta yukarıdan iner; dönüşte müzikteki yerinden kalkar, kentin üstüne gelir, aynı biçimde iner */
const TAS_V=`attribute vec4 iY,iB,iR;
#ifdef DONUS
attribute vec4 sP,sB,sQ;attribute vec3 sC;uniform vec2 uKal;
#endif
uniform float uKip;uniform vec2 uIni;
/* k: 0 havada, 1 yerinde */struct Tas{vec3 p;vec3 b;vec4 q;vec3 c;float k;float a;float var;};
float si(float x){x=clamp(x,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
Tas yerles(){Tas t;float h=iB.w/15.,L=vurA(h)+iR.w*.16-.16;vec3 S=vec3(iY.x,iY.y+iB.y*.5,iY.z);vec4 Q=vec4(0.,sin(iY.w*.5),0.,cos(iY.w*.5));
#ifdef DONUS
 float K0=mix(uKal.x,uKal.y,h)+iR.w*.9,x=clamp((uT-K0)/max(L-K0,.1),0.,1.),k=si(x);vec3 p0=sP.xyz,p1=p0+vec3(0.,.55+.5*iR.w,0.),p2=S+vec3(0.,1.1+.5*iR.w,0.);float u=1.-k;t.p=u*u*u*p0+3.*u*u*k*p1+3.*u*k*k*p2+k*k*k*S;float m=si(k*1.5);t.b=mix(sB.xyz,iB.xyz,m);vec4 q0=dot(sQ,Q)<0.?-sQ:sQ;t.q=normalize(mix(q0,Q,m));t.c=mix(sC,iR.xyz,si(k*1.25));t.k=si((k-.82)/.18);t.a=max(t.p.y-S.y,0.);t.var=smoothstep(.5,.9,k);
#else
 float D=mix(uIni.x,uIni.y,h),x=clamp((uT-L+D)/D,0.,1.),k=si(pow(x,.92)),H=mix(.46,1.05,h);t.a=H*(1.-k);t.p=S+vec3(0.,t.a,0.);t.b=iB.xyz*smoothstep(0.,.25,x);t.q=Q;t.c=iR.xyz;t.k=k;t.var=smoothstep(.15,.5,x);
#endif
 return t;}
vec3 dond(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
`;
const VS_TAS=ORT+TAS_V+`varying vec3 vW,vN,vC;varying vec2 vK;void main(){Tas t=yerles();vec3 p=t.p+dond(t.q,position*t.b);vW=p;vN=dond(t.q,normal);vC=t.c;vK=vec2(t.k*otur(iB.w/15.),t.k);gl_Position=t.b.y<1e-4?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`;
const FS_TAS=PIS+`varying vec3 vW,vN,vC;varying vec2 vK;void main(){vec3 N=normalize(vN),V=cameraPosition-vW;float d=length(V);V/=d;vec2 g=pis(vW,N,vK.x);gl_FragColor=vec4(sisle(plana(isik(vC,N,g.x,g.y,V)),d),1.);}`;
/** ilk taş: yuvarlak kenarlı, yakın plana dayanan doku */
const VS_ILK=`varying vec3 vW,vN,vL;void main(){vec4 p=modelMatrix*vec4(position,1.);vW=p.xyz;vN=normalize(mat3(modelMatrix)*normal);vL=position;gl_Position=projectionMatrix*viewMatrix*p;}`;
export const DOKU_G=`float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float g3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}
/* taşın yüzü: iri leke, ince damar, tane */vec3 tasD(vec3 al,vec3 q){float a=g3(q*2.1),b=g3(q*6.3+a*2.),c=g3(q*31.),v=1.-smoothstep(0.,.05,abs(g3(q*vec3(1.1,3.4,1.1)+b*.4)-.5));return al*(.90+.11*a+.07*(b-.5)+.055*(c-.5)-.05*v);}
`;
const FS_ILK=PIS+DOKU_G+`uniform vec3 uRI;uniform float uAI,uOlc;varying vec3 vW,vN,vL;void main(){vec3 N=normalize(vN),V=cameraPosition-vW;float d=length(V);V/=d;vec2 g=pis(vW,N,uAI*otur(0.));g.x=mix(1.,g.x,uAI);/* kendi gölgesine takılmaz */g.y=mix(1.,g.y,uAI)*mix(.72,1.,smoothstep(0.,uIB.y*.35,vW.y-uE0Y));gl_FragColor=vec4(sisle(isik(tasD(uRI,vL*uOlc),N,g.x,g.y,V),d),1.);}`.replace('*kutuG(P.xz,P.y-uE0Y,uIK,uIB,uL)','');
const VS_ZEM=`varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
/** Zemin: stüdyonun kendi zemini; üstüne sokaklar, yeşil, su ve pişirilmiş ışık gelir */
const FS_ZEM=ZEMINLI+PIS+`uniform sampler2D tP,tQ;uniform vec3 uBlok,uYol,uYes,uSu;varying vec3 vW;
vec3 kes(sampler2D t,vec2 u,float n){vec3 v=texture2D(t,u).rgb;float w=length(fwidth(u))*n*.5;return mix(smoothstep(.5-clamp(w,.06,.5),.5+clamp(w,.06,.5),v),v,smoothstep(.6,1.4,w));}
void main(){vec3 R=vW-cameraPosition;float d=length(R);vec3 c=zemin(vec3(vW.x,0.,vW.z),R/d);vec2 e=vW.xz/vec2(GEX,GEZ);float ken=(1.-smoothstep(.74,.985,length(e)))*(1.-smoothstep(d*0.+.9,1.,max(abs(e.x),abs(e.y)))),k=halka(vW.xz);
 float ac=planA(k)*ken;vec2 m=abs(vW.xz-uE0);float w=1.-smoothstep(YAR-.16,YAR-.05,max(m.x,m.y));vec3 b=c;
 if(ac>0.){vec3 a=w<1.?kes(tP,e*.5+.5,2048.):vec3(0.),y=w>0.?kes(tQ,(vW.xz-uE0)/YAR*.5+.5,2048.):vec3(0.);a=mix(a,y,w);vec3 f=b*uBlok;f=mix(f,b*uYes,a.g);f=mix(f,b*uSu,a.b);f=mix(f,b*uYol,a.r);c=mix(c,f,ac);}
 vec2 g=pis(vW,vec3(0.,1.,0.),otur(k)*ken);c*=mix(uGol,vec3(1.),g.x)*mix(.50,1.,g.y)*kutuT(vW.xz,uIK,uIB);gl_FragColor=vec4(sisle(plana(c),d),1.);}`;
/** inmekte olan taşın gölgesi: alçaldıkça toplanır, oturunca yerini pişirilmiş gölgeye bırakır */
const VS_LEK=ORT+TAS_V+`uniform vec3 uL;varying vec2 vU;varying vec4 vB;void main(){Tas t=yerles();float al=t.var*(1.-t.k*uHaz);gl_Position=vec4(2.,2.,2.,1.);if(al<.004)return;vec2 v=-uL.xz/uL.y,n=normalize(v),y=vec2(-n.y,n.x);float a=t.a,l=length(v)*t.b.y*.5,r=(t.b.x+t.b.z)*.25,e=.004+a*.13;vec2 b=vec2(l+r,r),c=t.p.xz+v*(a+t.b.y*.5),q=position.xz*2.*(b+e*1.6);vec2 p=c+n*q.x+y*q.y;vU=q;vB=vec4(b,e,al*mix(1.,.35,smoothstep(0.,.9,a)));gl_Position=projectionMatrix*viewMatrix*vec4(p.x,yerT(p)+.0035,p.y,1.);}`;
const FS_LEK=KUTU_G+`uniform vec3 uGol;varying vec2 vU;varying vec4 vB;void main(){float d=kutuU(vU,vB.xy);gl_FragColor=vec4(mix(vec3(1.),uGol,vB.w*(1.-smoothstep(-vB.z,vB.z*1.4,d))),1.);}`;
/* ---- sınıf ---- */
const bos=(r=0,g=0,b=255)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};
const doku=(v:Uint8Array,W:number,H:number)=>{const t=new T.DataTexture(v as any,W,H,T.RGBAFormat,T.UnsignedByteType);t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
type U={value:any};
export class Kent{
  readonly grup=new T.Group();private U:Record<string,U>;private zemin:T.Mesh;private maket:T.Mesh;private tas:T.Mesh;private lek:T.Mesh;private tasD?:T.Mesh;private lekD?:T.Mesh;readonly ilk:T.Mesh;private iU:Record<string,U>;private RA=new Float32Array(KN*4);private RN=new Float32Array(KN*4);private iRA:T.InstancedBufferAttribute;private iRN:T.InstancedBufferAttribute;
  /** 0 başlamadı, 1 hesaplanıyor, 2 yükleniyor, 3 hazır */durum=0;private yuk:(()=>void)[]=[];/** son çizilen an ve kip */private sonT=-1;/** taşların saniyedeki ortalama yolu: müzik dinler */hiz=0;
  constructor(st:Studyo){const e0=E0;this.U={...st.ortak,uL:{value:new T.Vector3(...ISIN)},uGun:{value:new T.Vector3()},uGok2:{value:new T.Vector3()},uYer2:{value:new T.Vector3()},uKars:{value:new T.Vector3()},uGol:{value:new T.Vector3()},uSisR:{value:new T.Vector3()},uPar:{value:new T.Vector4()},uSis:{value:new T.Vector4(99,0,0,0)},tG:{value:bos()},tY:{value:bos()},tT:{value:null},tP:{value:bos(0,0,0)},tQ:{value:bos(0,0,0)},uE0:{value:new T.Vector2(e0.x,e0.z)},uE0Y:{value:e0.y},uV:{value:new T.Vector4(1,2,0,0)},uPl:{value:new T.Vector4(0,1,1,0)},uT:{value:0},uHaz:{value:0},uIK:{value:new T.Vector4(e0.x,e0.z,-e0.r,0)},uIB:{value:new T.Vector3(e0.w,boy(ILK),e0.d)},uSade:{value:0},uPlan:{value:0},uPlT:{value:0},uP0:{value:new T.Vector3()},uP1:{value:new T.Vector3()},uTasR:{value:new T.Vector3()},uRe:{value:[0,1,2,3].map(()=>new T.Vector3())},uBlok:{value:new T.Vector3()},uYol:{value:new T.Vector3()},uYes:{value:new T.Vector3()},uSu:{value:new T.Vector3()},uIni:{value:new T.Vector2(inis(0),inis(HALKA-1))},uKal:{value:new T.Vector2()},uKip:{value:0}};
    temada(()=>{const r=RENKLER[TEMA.ad],u=this.U;for(const k of ['uGun','uGok2','uYer2','uKars','uGol','uBlok','uYol','uYes','uSu'] as const)u[k].value.set(...r[k]);u.uPar.value.set(...r.uPar);u.uTasR.value.set(...r.tas);u.uP0.value.set(...r.plan[0]);u.uP1.value.set(...r.plan[1]);u.uPlT.value=r.plan[2];r.uRe.forEach((c,i)=>u.uRe.value[i].set(...c));u.uSisR.value.copy(st.ortak.uUfuk.value);this.renkle()});
    /* arazi dokusu: ağ ile aynı yükseklik */{const W=256,H=198,v=new Uint8Array(W*H*4);for(let r=0;r<H;r++)for(let c=0;c<W;c++)v[(r*W+c)*4]=Math.round(255*2*yerde(-GEX+(c+.5)*2*GEX/W,-GEZ+(r+.5)*2*GEZ/H));this.U.tT.value=doku(v,W,H)}
    const mk=(vs:string,fs:string,x:any={})=>new T.ShaderMaterial({uniforms:this.U,vertexShader:vs,fragmentShader:fs,...x}),ekle=(g:T.BufferGeometry,m:T.Material,sira:number)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=sira;this.grup.add(o);return o};
    this.zemin=ekle(zeminAg(),mk(VS_ZEM,FS_ZEM),-3);this.maket=ekle(new T.BufferGeometry(),mk(VS_MAK,FS_MAK),-5);this.maket.visible=false;
    const A=(n:number)=>new Float32Array(KN*n),Y=A(4),B=A(4);spots.forEach((p,i)=>{const h=boy(i),c=i===ILK?0:1;Y.set([p.x,p.y-.004,p.z,p.r],i*4);B.set([p.w*c,(h+.004)*c,p.d*c,halkaNo(izgara(p.x,p.z))],i*4)});const kg=kutu(),g=new T.InstancedBufferGeometry(),l=new T.InstancedBufferGeometry(),iY=new T.InstancedBufferAttribute(Y,4),iB=new T.InstancedBufferAttribute(B,4);this.iRA=new T.InstancedBufferAttribute(this.RA,4);this.iRN=new T.InstancedBufferAttribute(this.RN,4);
    g.setIndex(kg.index);g.setAttribute('position',kg.attributes.position);g.setAttribute('normal',kg.attributes.normal);l.setIndex([0,2,1,1,2,3]);l.setAttribute('position',new T.Float32BufferAttribute([-.5,0,-.5,.5,0,-.5,-.5,0,.5,.5,0,.5],3));for(const q of [g,l]){q.setAttribute('iY',iY);q.setAttribute('iB',iB);q.setAttribute('iR',this.iRA);q.instanceCount=KN}
    const LB={transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4};
    this.tas=ekle(g,mk(VS_TAS,FS_TAS),-4);this.lek=ekle(l,mk(VS_LEK,FS_LEK,LB),-2);this.LB=LB;
    const h=boy(ILK);this.iU={uRI:{value:new T.Vector3(1,1,1)},uAI:{value:1},uOlc:{value:14}};this.ilk=ekle(new RoundedBoxGeometry(e0.w,h,e0.d,4,.0026),new T.ShaderMaterial({uniforms:{...this.U,...this.iU},vertexShader:VS_ILK,fragmentShader:FS_ILK}),-6);this.renkle()}
  private LB:any;/** kentin taş renkleri: açılışta yüksek ağırlık renkli, dönüşte hepsi taş */
  private renkle(){if(!this.iRA)return;const V=params.values,n=RENKLER[TEMA.ad].tas;for(let i=0;i<KN;i++){const a=Math.abs(V[i]),p=spots[i],tn=p.g?0:clamp((a-.24)/.5),j=.94+.08*hash(i+31),c=ramp(tn,V[i]>=0),q=tn>.02?c:n,k=clamp(tn*3);for(let m=0;m<3;m++){this.RN[i*4+m]=n[m]*j;this.RA[i*4+m]=lerp(n[m],q[m],k)*j}this.RA[i*4+3]=this.RN[i*4+3]=hash(i+77)}this.iRA.needsUpdate=this.iRN.needsUpdate=true}
  /* ---- hazırlık ---- */
  private uret?:Generator<void,void>;
  /** hesabı başlatır; iş parçacığı açılamazsa aynı hesap boş anlarda burada yürür */
  basla(){if(this.durum)return;this.durum=1;try{const w=new Isci();w.onmessage=(e:MessageEvent)=>{w.terminate();if(this.durum!==1)return;if(e.data.hata||!e.data.P){if(e.data.K)this.al(e.data.K,undefined);else this.uret=this.elle();return}this.al(e.data.K,[e.data.P,e.data.Q])};w.onerror=()=>{w.terminate();if(this.durum===1)this.uret=this.elle()};w.postMessage(girdi())}catch{this.uret=this.elle()}}
  private *elle():Generator<void,void>{const K=yield* kur(girdi()) as any;this.al(K,undefined)}
  private al(K:Kurulu,P?:ImageBitmap[]){this.durum=2;const u=this.U,ck=(k:string,t:T.Texture)=>{this.yuk.push(()=>{this.R?.initTexture(t);u[k].value=t})},pl=(t:T.Texture)=>{t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=8;t.flipY=false;t.needsUpdate=true;return t};
    ck('tG',doku(K.genis.v,K.genis.W,K.genis.Y));ck('tY',doku(K.yakin.v,K.yakin.W,K.yakin.W));const pw=2048,ph=Math.round(pw*GEZ/GEX);
    if(P)for(const [i,k] of ['tP','tQ'].entries())ck(k,pl(new T.Texture(P[i] as any)));else for(const [k,W,H,x0,z0,s] of [['tP',pw,ph,-GEX,-GEZ,pw/2/GEX],['tQ',2048,2048,E0.x-YAR,E0.z-YAR,1024/YAR]] as [string,number,number,number,number,number][]){const c=document.createElement('canvas');c.width=W;c.height=H;const g=planla(c.getContext('2d')!,girdi(),W,H,x0,z0,s),adim=()=>{const b=performance.now();while(performance.now()-b<6)if(g.next().done){ck(k,pl(new T.CanvasTexture(c)));return}this.yuk.unshift(adim)};this.yuk.push(adim)}
    this.yuk.push(()=>{const g=this.maket.geometry;g.setAttribute('position',new T.BufferAttribute(K.maket.yer,3));g.setAttribute('ek',new T.BufferAttribute(K.maket.ek,4));g.setIndex(new T.BufferAttribute(K.maket.dizin,1));this.isit(this.maket)});this.yuk.push(()=>{this.isit(this.lek);this.durum=3;this.sonT=-1})}
  private R?:T.WebGLRenderer;private K?:T.Camera;private minik?:T.WebGLRenderTarget;
  /** bir parçayı görünmeden çizer: tamponu yüklenir, programı bağlanır */private isit(o:T.Object3D){if(!this.R||!this.K)return;const r=this.R,h=this.minik??=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),s=new T.Scene(),v=o.visible,a=r.shadowMap.autoUpdate,e=r.getRenderTarget(),P=o.parent;o.visible=true;s.add(o);r.shadowMap.autoUpdate=false;r.setRenderTarget(h);r.render(s,this.K);r.setRenderTarget(e);r.shadowMap.autoUpdate=a;P?.add(o);o.visible=v}
  /** her karede bir küçük iş. hepsi: şimdi bitir */
  adim(r:T.WebGLRenderer,cam:T.Camera,hepsi=false){this.R=r;this.K=cam;if(!this.durum&&!hepsi)return;if(hepsi&&this.durum<2){this.durum=1;const g=this.uret??=this.elle();while(!g.next().done);this.uret=undefined}if(this.uret){const b=performance.now();while(performance.now()-b<5)if(this.uret.next().done){this.uret=undefined;break}return}do this.yuk.shift()?.();while(hepsi&&this.yuk.length)}
  /** dönüşün programları ve tamponları müzik sırasında hazırlanır */
  donuseHazirla(){if(this.tasD)return;const g=(this.tas.geometry as T.InstancedBufferGeometry),mk=(o:T.Mesh,vs:string,fs:string,x:any,s:number)=>{const q=new T.InstancedBufferGeometry(),G=o.geometry as T.InstancedBufferGeometry;q.setIndex(G.index);for(const k in G.attributes)q.setAttribute(k,G.attributes[k]);q.setAttribute('iR',this.iRN);for(const [k,n] of [['sP',4],['sB',4],['sQ',4],['sC',3]] as const)q.setAttribute(k,this.bas[k]??=new T.InstancedBufferAttribute(new Float32Array(KN*n),n));q.instanceCount=KN;const m=new T.Mesh(q,new T.ShaderMaterial({uniforms:this.U,vertexShader:vs,fragmentShader:fs,defines:{DONUS:1},...x}));m.frustumCulled=false;m.renderOrder=s;m.visible=false;this.grup.add(m);return m};void g;this.tasD=mk(this.tas,VS_TAS,FS_TAS,{},-4);this.lekD=mk(this.lek,VS_LEK,FS_LEK,this.LB,-2);this.isit(this.tasD);this.isit(this.lekD)}
  private bas:Record<string,T.InstancedBufferAttribute>={};/** ilk taşın müzikteki yeri */private i0={p:new T.Vector3(0,1,0),b:new T.Vector3(.05,.05,.05),q:new T.Quaternion(),c:[1,1,1]};/** taşların kentteki sırası: soldan sağa */private SX=Uint32Array.from({length:KN},(_,i)=>i).sort((a,b)=>spots[a].x-spots[b].x);
  /** Müziğin o anki taşları başlangıç olur. cur: taş alanının durumu (13 sayı). Bir kez yüklenir */
  baslat(cur:Float32Array){this.donuseHazirla();const S=Uint32Array.from({length:KN},(_,i)=>i).sort((a,b)=>cur[a*13]-cur[b*13]),{sP,sB,sQ,sC}=this.bas;/* ilk taş, insanın çizgisinden gelir: ortadaki bakır taş */let en=-1,ed=1e9;for(let i=0;i<KN;i++){const o=i*13,d=cur[o+6]-cur[o+8];if(cur[o+3]<.01||d<.2)continue;const u=Math.abs(cur[o]-3.0);if(u<ed){ed=u;en=i}}
    for(let k=0;k<KN;k++){const a=S[k]*13,i=this.SX[k];sP.setXYZW(i,cur[a],cur[a+1],cur[a+2],0);sB.setXYZW(i,cur[a+3],cur[a+4],cur[a+5],0);sQ.setXYZW(i,cur[a+9],cur[a+10],cur[a+11],cur[a+12]);sC.setXYZ(i,cur[a+6],cur[a+7],cur[a+8])}for(const q of [sP,sB,sQ,sC])q.needsUpdate=true;
    if(en>=0){const o=en*13;this.i0.p.set(cur[o],cur[o+1],cur[o+2]);this.i0.b.set(cur[o+3],cur[o+4],cur[o+5]);this.i0.q.set(cur[o+9],cur[o+10],cur[o+11],cur[o+12]);this.i0.c=[cur[o+6],cur[o+7],cur[o+8]]}}
  /* ---- kare ---- */
  /** açılışın t. saniyesi */
  acilis(t:number,A:Anlar=ACILIS){const u=this.U;if(this.tasD)this.tasD.visible=this.lekD!.visible=false;const hz=this.durum===3?1:0;u.uT.value=t;u.uSade.value=0;u.uPlan.value=0;u.uHaz.value=hz;u.uV.value.set(vurus(0,A),vurus(HALKA-1,A),A.yayil,1.5);u.uPl.value.set(A.otur+OTURMA,A.tani-1.9,.85,0);
    const gel=t>A.gel-.3;this.tas.visible=gel;this.lek.visible=gel&&t<A.tani+.2;this.maket.visible=hz>0&&t>A.yayil-.05;
    const k=sm(clamp((t-A.otur)/OTURMA)),h=boy(ILK),y=.046*(1-k);this.ilk.position.set(E0.x,E0.y+h/2+y-.0012*k,E0.z);this.ilk.quaternion.setFromAxisAngle(Y1,E0.r);this.ilk.scale.setScalar(1);u.uIK.value.set(E0.x,E0.z,-E0.r,y);u.uIB.value.set(E0.w,h,E0.d);this.iU.uAI.value=0;this.iU.uRI.value.set(...RENKLER[TEMA.ad].tas);this.olc(t,A.gel,A.tani)}
  /** dönüşün t. saniyesi */
  donus(t:number,A:Donus=DONUS){const u=this.U;this.donuseHazirla();this.tas.visible=this.lek.visible=false;const hz=this.durum===3?1:0;u.uT.value=t;/* dönüşte tek renk ilk taştır */u.uSade.value=1;u.uPlan.value=planPay(t,A);u.uHaz.value=hz;u.uV.value.set(vurusD(0,A),vurusD(HALKA-1,A),0,0);u.uPl.value.set(A.son-1.4,A.coz+.5,1,0);u.uKal.value.set(kalkisD(0,A),kalkisD(HALKA-1,A));this.tasD!.visible=true;this.lekD!.visible=t>A.ilk-1.5&&t<A.otur;this.maket.visible=hz>0&&t>A.ilk-.4;
    const s=sm(clamp((t-A.coz)/(A.otur-1.9-A.coz))),d=sm(clamp((t-(A.otur-1.75))/1.75)),h=boy(ILK),H=.17,I=this.i0,o=1-s,B=this.ilk.position,S=Q1.set(E0.x,E0.y+h/2+H,E0.z);B.set(0,0,0).addScaledVector(I.p,o*o*o).addScaledVector(Q2.copy(I.p).setY(I.p.y+.8),3*o*o*s).addScaledVector(Q3.copy(S).setY(S.y+1.0),3*o*s*s).addScaledVector(S,s*s*s);B.y-=(H+.0012)*d;const m=sm(clamp(s*1.5));this.ilk.scale.set(lerp(I.b.x/E0.w,1,m),lerp(I.b.y/h,1,m),lerp(I.b.z/E0.d,1,m));this.ilk.quaternion.slerpQuaternions(I.q,QE.setFromAxisAngle(Y1,E0.r),m);
    const y=Math.max(0,B.y-h/2-E0.y);u.uIK.value.set(B.x,B.z,-E0.r,s>.9?y:9);u.uIB.value.set(E0.w,h,E0.d);this.iU.uAI.value=s>.99?d:0;this.iU.uRI.value.set(...ILK_R as any);if(m<1)this.iU.uRI.value.set(...[0,1,2].map(j=>lerp(I.c[j],ILK_R[j],m)) as [number,number,number]);this.olc(t,A.coz,A.otur)}
  private olc(t:number,a:number,b:number){this.hiz=t>a&&t<b&&this.sonT>=0&&t!==this.sonT?.9*Math.sin(Math.PI*clamp((t-a)/(b-a))):0;this.sonT=t}
  /** uzaklığa göre sis: yakın planda ufuk erir, kuş bakışında hava açıktır */sis(D:number,k=1){this.U.uSis.value.set(D*1.25+.2,k*.62/(D+.35),0,0)}
  /** Kent sahnesinden çıkarken taş alanı aynı yerlerden devam eder */
  birak(cur:Float32Array,donus:boolean){const R=donus?this.RN:this.RA;spots.forEach((p,i)=>{const h=boy(i),o=i*13,r=i===ILK?(donus?ILK_R:RENKLER[TEMA.ad].tas):R.subarray(i*4,i*4+3);cur[o]=p.x;cur[o+1]=p.y+h/2;cur[o+2]=p.z;cur[o+3]=p.w;cur[o+4]=h;cur[o+5]=p.d;cur[o+6]=r[0];cur[o+7]=r[1];cur[o+8]=r[2];cur[o+9]=0;cur[o+10]=Math.sin(p.r/2);cur[o+11]=0;cur[o+12]=Math.cos(p.r/2)})}
}
const Y1=new T.Vector3(0,1,0),Q1=new T.Vector3(),Q2=new T.Vector3(),Q3=new T.Vector3(),QE=new T.Quaternion();
/** ilk taşın rengi: dersin vurgusu */const ILK_R=canli(()=>[LIGHT.pos.r,LIGHT.pos.g,LIGHT.pos.b]);
/** altı olmayan kutu: on üçgen */
const kutu=()=>{const g=new T.BoxGeometry(1,1,1),x=Array.from(g.index!.array),L:number[]=[];for(let f=0;f<6;f++)if(f!==3)L.push(...x.slice(f*6,f*6+6));g.setIndex(L);return g};
/** zemin ağı: kentte sık, ufka doğru seyrek */
const zeminAg=()=>{const ek=(a:number)=>{const L:number[]=[];for(let i=-52;i<=52;i++)L.push(i/52*a);for(const d of [1.25,1.8,3.2,6,11])L.push(a*d),L.unshift(-a*d);return L},X=ek(GEX),Z=ek(GEZ),P:number[]=[],D:number[]=[];for(const z of Z)for(const x of X)P.push(x,Math.abs(x)>GEX||Math.abs(z)>GEZ?0:yerde(x,z),z);const n=X.length;for(let r=0;r<Z.length-1;r++)for(let c=0;c<n-1;c++){const a=r*n+c;D.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(D);return g};
let tek:Kent|undefined;/** açılış ve final aynı kenti paylaşır */export const kent=(st:Studyo)=>tek??=new Kent(st);

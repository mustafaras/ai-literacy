import * as T from 'three';import {TEMA,LIGHT,temada,hash,clamp} from './theme.ts';
/** Yaşayan zemin: mustafaras.github.io filmindeki döşeli kabartma. 96 × 56 karo; her sahnenin kendi matematik alanı vardır.
 *  Sahne değişince merkezden bir dalga yayılır: tepedeki karolar kendi ortalarındaki yüksekliği okuyan bloklara dönüşür, kalkar ve yeni alana oturur. */
const NX=96,NY=56;
const ALAN=`
float h2(vec2 p){return fract(sin(dot(p,vec2(41.37,289.13)))*15731.743);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+3.7)*.28+vn(p*4.3+9.1)*.17;}
/* p: x −1,7…1,7 · y −1…1; k.x tür, k.yzw parametre */
float alan(vec2 p,vec4 k,float t){float r=length(p),a=atan(p.y,p.x),q=k.x;const float P=3.14159265;
 if(q<.5)return .62*(cos(k.y*P*p.x*.5)*cos(k.z*P*p.y*.5)-cos(k.z*P*p.x*.5)*cos(k.y*P*p.y*.5))*(.75+.25*sin(t*.5));
 if(q<1.5)return .75-.42/(r*1.25+.26)+.05*sin(r*14.-t*1.2);
 if(q<2.5){float s=0.;for(int i=0;i<5;i++){float f=float(i);vec2 c=vec2(sin(f*2.4+k.y+t*.05)*1.15,cos(f*3.1+k.z)*.62);s+=(mod(f,2.)<.5?1.:-.75)*exp(-dot(p-c,p-c)*(5.+k.w));}return s*.8;}
 if(q<3.5){vec2 c=vec2(.55+.1*k.y,.12);return .34*(sin(length(p-c)*(9.+k.z)-t*1.3)+sin(length(p+c)*(9.+k.z)-t*1.3));}
 if(q<4.5)return .62*(p.x*p.x*.55-p.y*p.y*1.15)+.07*sin(p.x*7.+t*.6);
 if(q<5.5)return .5*sin(a*k.y+r*(5.+k.z)-t*.55)*smoothstep(0.,.35,r);
 if(q<6.5)return .55*tanh((p.x*cos(k.y)+p.y*sin(k.y)+.16*sin(p.y*4.+t*.4))*3.2);
 if(q<7.5)return (fbm(p*(1.7+k.y*.2)+k.zw+vec2(t*.03,0.))-.5)*2.;
 if(q<8.5)return .55*(r*r*.8-.55)+.16*cos(p.x*(6.+k.y))*cos(p.y*(6.+k.z)+t*.4);
 if(q<9.5)return .42*sin(p.x*(4.+k.y)+t*.35)*sin(p.y*(4.+k.z));
 if(q<10.5)return .75*exp(-pow((r-.72-.05*sin(a*k.y+t*.6))*3.4,2.))-.25;
 return (floor(fbm(p*(1.5+k.y*.15)+k.zw)*7.)/7.-.5)*1.9;}
`;
/** Sahne sırasından alan seçer: art arda iki sahne aynı türü almaz */
export const alanSec=(i:number,bolum:number):T.Vector4=>{const aile=[[0,7,9,3,2],[8,1,2,6,4],[5,3,0,10,9],[4,6,11,7,1],[11,9,10,5,0],[3,9,0,7,10],[0,11,9,6,10],[7,2,11,8,3],[10,4,8,1,9]][clamp(bolum,0,8)],q=aile[i%5],h=(k:number)=>hash(i*17+k);
  return q===0?new T.Vector4(0,1+Math.floor(h(1)*4),3+Math.floor(h(2)*4),0):q===5?new T.Vector4(5,2+Math.floor(h(1)*5),h(2)*4,0):q===6?new T.Vector4(6,h(1)*3.1,0,0):q===10?new T.Vector4(10,3+Math.floor(h(1)*5),0,0):new T.Vector4(q,h(1)*4,h(2)*4,h(3)*3)};
export class Kabartma{readonly rt=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:4});private s=new T.Scene();private c=new T.PerspectiveCamera(34,1.78,.1,30);private U:Record<string,{value:any}>;private mz=1;private im=[0,0];
  constructor(){const g=new T.InstancedBufferGeometry(),P:number[]=[],ix:number[]=[];/* üst yüz + dört yan: köşe (x,z) ve taban bayrağı */const q=(a:number[][])=>{const o=P.length/3;a.forEach(v=>P.push(...v));ix.push(o,o+1,o+2,o,o+2,o+3)};
    q([[-.5,1,-.5],[-.5,1,.5],[.5,1,.5],[.5,1,-.5]]);q([[-.5,1,.5],[-.5,0,.5],[.5,0,.5],[.5,1,.5]]);q([[-.5,1,-.5],[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5]]);q([[.5,1,.5],[.5,0,.5],[.5,0,-.5],[.5,1,-.5]]);
    g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);const C=new Float32Array(NX*NY*2);for(let i=0;i<NX*NY;i++){C[i*2]=((i%NX+.5)/NX*2-1)*1.75;C[i*2+1]=((Math.floor(i/NX)+.5)/NY*2-1)*1.02}g.setAttribute('iC',new T.InstancedBufferAttribute(C,2));g.instanceCount=NX*NY;
    this.U={kA:{value:new T.Vector4(0,3,5,0)},kB:{value:new T.Vector4(0,3,5,0)},t:{value:0},mz:{value:1},guc:{value:1},sz:{value:new T.Vector2(3.5/NX,2.04/NY)},bg:{value:new T.Color()},ink:{value:new T.Color()},ca:{value:new T.Color()},cb:{value:new T.Color()},kt:{value:0}};
    const m=new T.ShaderMaterial({uniforms:this.U,vertexShader:ALAN+`uniform vec4 kA,kB;uniform float t,mz;uniform vec2 sz;attribute vec2 iC;varying float vH,vC,vS,vD;varying vec2 vF;varying vec3 vN;
      float yuk(vec2 p,float m){return m>.5?alan(p,kB,t):alan(p,kA,t);}
      void main(){vec2 co=iC+position.xz*sz;float z=clamp((mz*2.55-length(iC)*.82-h2(iC*7.)*.07)/.55,0.,1.),cr=sin(3.14159265*z),m=step(.5,z);
       bool blok=cr>.03;vec2 o=blok?iC:co;float h=yuk(o,m)*.2;float e=.02;vec3 n=normalize(vec3(yuk(o-vec2(e,0.),m)-yuk(o+vec2(e,0.),m),.22,yuk(o-vec2(0.,e),m)-yuk(o+vec2(0.,e),m)));
       vH=h/.2;vC=blok?cr:0.;vS=position.y;vF=position.xz+.5;vN=blok?vec3(0.,1.,0.):n;h+=vC*(.10+.05*h2(iC+3.7));
       vec3 w=vec3(co.x,position.y>.5?h:h-.05-vC*.16,co.y);vec4 v=modelViewMatrix*vec4(w,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`,
     fragmentShader:`uniform vec3 bg,ink,ca,cb;uniform float guc,kt;varying float vH,vC,vS,vD;varying vec2 vF;varying vec3 vN;
      void main(){float s=clamp(vH,-1.,1.);vec3 c=mix(bg,s>0.?ca:cb,(.05+.24*abs(s)+.22*vC)*guc);float l=dot(normalize(vN),normalize(vec3(-.45,.72,.4)));c*=1.+(l-.72)*mix(.34,1.1,kt)*min(guc,1.4);
       vec2 g=min(vF,1.-vF)/fwidth(vF);float iz=1.-clamp(min(g.x,g.y),0.,1.);c=mix(c,mix(bg,ink,mix(.5,.42,kt)),iz*mix(.16,.26,kt)*guc*(1.+vC));
       if(vC>.03){float ed=min(min(vF.x,1.-vF.x),min(vF.y,1.-vF.y));c=mix(c,bg,(1.-smoothstep(.02,.07,ed))*vC);c=mix(c,ink,smoothstep(.06,.09,ed)*(1.-smoothstep(.09,.15,ed))*.22*vC);}
       if(vS<.99)c*=mix(.86,.55,kt);/* arkada ufka, önde yazıların durduğu yere doğru erir: ön kenar çizgi gibi kesilmez */float f=max(smoothstep(2.5,4.1,vD),1.-smoothstep(2.2,3.05,vD));gl_FragColor=vec4(mix(c,bg,f),1.);}`});
    const o=new T.Mesh(g,m);o.frustumCulled=false;this.s.add(o);temada(()=>{this.U.bg.value.copy(LIGHT.bg);this.U.ink.value.copy(LIGHT.ink);this.U.ca.value.set(TEMA.zp);this.U.cb.value.set(TEMA.zn);this.U.kt.value=TEMA.bloom>0?1:0;this.s.background=LIGHT.bg})}
  size(w:number,h:number){this.rt.setSize(Math.max(2,Math.round(w*.75)),Math.max(2,Math.round(h*.75)));this.c.aspect=w/h;this.c.updateProjectionMatrix()}
  /** ani: dalgasız, doğrudan yeni alan */
  gec(k:T.Vector4,ani:boolean){const U=this.U;if(U.kB.value.equals(k))return;U.kA.value.copy(U.kB.value);U.kB.value.copy(k);this.mz=ani?1:0}
  ciz(r:T.WebGLRenderer,dt:number,clock:number,imlec:number[],guc:number,ani:boolean){const U=this.U;this.mz=ani?1:Math.min(1,this.mz+dt/1.7);U.mz.value=this.mz;U.t.value=clock;U.guc.value+=(guc-U.guc.value)*(ani?1:1-Math.exp(-dt*2.4));const k=1-Math.exp(-dt*2);for(const i of [0,1])this.im[i]+=((ani?0:imlec[i])-this.im[i])*k;
    const a=.16*Math.sin(clock*.045)+this.im[0]*.05;this.c.position.set(Math.sin(a)*2.5,1.72+.1*Math.sin(clock*.06)-this.im[1]*.06,Math.cos(a)*2.5);this.c.lookAt(0,-.12,-.05);r.setRenderTarget(this.rt);r.render(this.s,this.c);r.setRenderTarget(null)}
}

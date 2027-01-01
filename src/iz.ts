import * as T from 'three';import {N} from './sabit.ts';import {TEMA,temada} from './theme.ts';
/** İz taneleri: her taşın ardından akan beş küçük tane. Boyları taşın gerçek hızına bağlıdır; taş durunca sıfıra iner.
 *  Bu yüzden duran sahnede sayılan taş yine tam 5.338'dir. Konum, hız ve renk küçük dokulardan ekran kartında okunur. */
export const KAT=5;const W=74,H=Math.ceil(N/W);
export class Iz{
  private P=new Float32Array(W*H*4);private V=new Float32Array(W*H*4);private C=new Uint8Array(W*H*4);private once=new Float32Array(N*3);private ilk=true;
  private tP=this.doku(this.P,T.FloatType);private tV=this.doku(this.V,T.FloatType);private tC=this.doku(this.C,T.UnsignedByteType);readonly mesh:T.Mesh;/** hareket eden taşların payı 0–1 */guc=0;
  private doku(a:Float32Array<ArrayBuffer>|Uint8Array<ArrayBuffer>,t:T.TextureDataType){const d=new T.DataTexture(a,W,H,T.RGBAFormat,t);d.needsUpdate=true;return d}
  constructor(){const b=new T.BoxGeometry(1,1,1),g=new T.InstancedBufferGeometry();g.index=b.index;for(const k of ['position','normal','uv'])g.setAttribute(k,b.getAttribute(k));g.instanceCount=N*KAT;const m=new T.MeshStandardMaterial({roughness:.9,envMapIntensity:.5});temada(()=>{m.roughness=TEMA.puruz});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tP:{value:this.tP},tV:{value:this.tV},tC:{value:this.tC}});
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
uniform highp sampler2D tP,tV,tC;varying vec3 vR;float hz(float n){return fract(sin(n*12.9898)*43758.5453);}mat3 izD;`).replace('#include <beginnormal_vertex>',`int t=gl_InstanceID/${KAT},k=gl_InstanceID-t*${KAT};ivec2 uvT=ivec2(t%${W},t/${W});vec4 izP=texelFetch(tP,uvT,0),izV=texelFetch(tV,uvT,0);float h1=hz(float(gl_InstanceID)+.5),h2=hz(float(gl_InstanceID)*1.7+3.1),h3=hz(float(gl_InstanceID)*2.3+7.7),hiz=izV.w,on=smoothstep(.7,2.6,hiz);
float a=6.2831*h1+hiz*.35;izD=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));vec3 objectNormal=izD*normal;vR=texelFetch(tC,uvT,0).rgb;`).replace('#include <begin_vertex>',`float gec=(float(k)+.6+h2*.7)*.042,boy=izP.w*(.42-.05*float(k))*(.6+.8*h3)*on;
vec3 transformed=izD*(position*boy)+izP.xyz-izV.xyz*gec+(vec3(h1,h2,h3)-.5)*(.05+.045*float(k))*min(hiz,3.);`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vR;')};
    this.mesh=new T.Mesh(g,m);this.mesh.frustumCulled=false;this.mesh.receiveShadow=true;this.mesh.visible=false}
  /** cur: taşların o anki hâli (ST=13) */
  kare(cur:Float32Array,dt:number,kapali:boolean,atla=false){const {P,V,C,once}=this;if(kapali||dt<=0||this.ilk){for(let i=0;i<N;i++){once[i*3]=cur[i*13];once[i*3+1]=cur[i*13+1];once[i*3+2]=cur[i*13+2]}V.fill(0);this.ilk=false;this.guc=0;this.mesh.visible=false;return}
    /* açık zeminde bakır taneler toz bulutu gibi okunur: orada iz neredeyse renksizdir */const sol=TEMA.ad==='Açık'?.75:0;let n=0;const y=1-Math.exp(-dt*14);for(let i=0;i<N;i++){const o=i*13,q=i*4,e=i*3;let vx=(cur[o]-once[e])/dt,vy=(cur[o+1]-once[e+1])/dt,vz=(cur[o+2]-once[e+2])/dt;once[e]=cur[o];once[e+1]=cur[o+1];once[e+2]=cur[o+2];
      /* taş yeniden numaralandığında sıçrar: hız sayılmaz */if(atla||vx*vx+vy*vy+vz*vz>900){vx=vy=vz=0}V[q]+=(vx-V[q])*y;V[q+1]+=(vy-V[q+1])*y;V[q+2]+=(vz-V[q+2])*y;const h=Math.hypot(V[q],V[q+1],V[q+2]);V[q+3]=h;if(h>.7)n++;P[q]=cur[o];P[q+1]=cur[o+1];P[q+2]=cur[o+2];P[q+3]=Math.min(.14,Math.max(cur[o+3],Math.min(cur[o+4],cur[o+5])));{const r=cur[o+6],g=cur[o+7],b=cur[o+8],m=(r+g+b)/3;C[q]=(r+(m-r)*sol)*255;C[q+1]=(g+(m-g)*sol)*255;C[q+2]=(b+(m-b)*sol)*255}}
    this.guc=n/N;this.mesh.visible=n>8;if(this.mesh.visible)this.tP.needsUpdate=this.tV.needsUpdate=this.tC.needsUpdate=true}
}

import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import {TEMA,LIGHT,temada,clamp,hash,sm} from './theme.ts';
/** Yüzey çakışmasına (titreşime) karşı: üst üste binen örneklerin her birine değişmez bir derinlik sırası verilir. Nokta göz doğrultusunda kaydığı için ekrandaki yeri değişmez. */
T.ShaderChunk.project_vertex=T.ShaderChunk.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;','#ifdef USE_INSTANCING\nmvPosition.xyz*=1.+.00045*(.08+fract(float(gl_InstanceID)*.61803399));\n#endif\ngl_Position = projectionMatrix * mvPosition;');
/** Koyu temalarda yalnız anlam rengi (doygun) taşan ışık verir; nötr taş vermez. */
const uP={value:0},uV={value:LIGHT.ink},uE={value:0};const ISI='#include <emissivemap_fragment>\n{float ds=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));totalEmissiveRadiance+=diffuseColor.rgb*smoothstep(.14,.6,ds)*uP;}';temada(()=>{uP.value=TEMA.parla;uE.value=TEMA.kenar});
import {N} from './sabit.ts';import {bicim,ONCEKI} from './yasa.ts';export {N};const ST=13; // x y z | sx sy sz | r g b | qx qy qz qw
/** 5.338 taş: sunum boyunca hiç yok edilmeyen tek alan. Her taş i, modelin i. parametresidir. */
export class TileField{
  readonly cur=new Float32Array(N*ST);readonly from=new Float32Array(N*ST);readonly to=new Float32Array(N*ST);
  readonly mesh:T.InstancedMesh;private delay=new Float32Array(N);private last=new Float32Array(N*3);private tmp=new Float32Array(ST);/** geçiş dili; bekle: hedef belli olunca taşlar eşlenir; renkAn: tema değişince renk anında oturur */tur:'ekran'|'mozaik'|'esle'|'akis'='esle';/** taş akışının yönü: 0 soldan, 1 sağdan, 2 ortadan dışa, 3 arkadan öne */dalgaYon=0;bekle=false;renkAn=false;/** her taşın izleme hızı aynı */birlik=false;/** geçiş yasası: bölüm, biçim sırası ve biçimin yaşı (sn) */yasa:null|{b:number;s:number;t:number}=null;/** kapaktan ya da bilim sayfasından gelirken taşlar zaten biçimdedir */bicimden=false;private B=new Float32Array(N*9);private yuva=new Uint16Array(N);
  constructor(){
    const m=new T.MeshStandardMaterial({roughness:.92,metalness:0,envMapIntensity:.5});
    /* yükseklikle açılan ton ve yüzeyde süzülen ışık bandı; veri rengine en çok birkaç yüzde dokunur */
    m.onBeforeCompile=s=>{s.uniforms.uV=uV;s.uniforms.uP=uP;s.uniforms.uE=uE;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uP,uE;uniform vec3 uV;float th(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}float tz(vec3 p){vec3 i=floor(p),f=fract(p),e=vec3(0.,1.,0.);f=f*f*(3.-2.*f);return mix(mix(mix(th(i),th(i+e.yxx),f.x),mix(th(i+e.xyx),th(i+e.yyx),f.x),f.y),mix(mix(th(i+e.xxy),th(i+e.yxy),f.x),mix(th(i+e.xyy),th(i+1.),f.x),f.y),f.z);}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n/* taş dokusu: iri leke tonu, mermer damarı ve parlaklığı değişen ince tane */float tl=tz(vW*2.3),ti=tz(vW*19.);{/* pembe ara ton yok: soluk bakır kuma, dolgun bakır bakıra gider */float d=diffuseColor.r-diffuseColor.b;if(d>.002){float dy=d/(diffuseColor.r+.0001),h=max((diffuseColor.g-diffuseColor.b)/d,mix(.52,.20,smoothstep(.40,.92,dy)));diffuseColor.g=diffuseColor.b+d*min(h,1.);}}float an=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));roughnessFactor=clamp(mix(roughnessFactor-.22*smoothstep(.55,.9,ti),.22,smoothstep(.10,.34,an)),.16,1.);float dm=abs(tz(vW*1.15+tl*.9)-.5);diffuseColor.rgb*=.95+.085*tl+.045*ti-.075*(1.-smoothstep(.0,.035,dm));').replace('#include <emissivemap_fragment>',ISI+'\n{/* kenar */float ke=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);diffuseColor.rgb*=1.+min(uE,0.)*ke;totalEmissiveRadiance+=max(uE,0.)*ke*mix(uV,diffuseColor.rgb,.55);}').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(.93,1.035,smoothstep(0.,3.,vW.y));')};
    temada(()=>{m.roughness=TEMA.puruz});this.mesh=new T.InstancedMesh(new RoundedBoxGeometry(1,1,1,1,.03),m,N);this.mesh.frustumCulled=false;this.mesh.castShadow=this.mesh.receiveShadow=true;
    this.mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);this.mesh.instanceColor.setUsage(T.DynamicDrawUsage);this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    for(let i=0;i<N;i++)this.cur[i*ST+12]=this.to[i*ST+12]=1;
  }
  set(i:number,x:number,y:number,z:number,sx:number,sy:number,sz:number,c:ArrayLike<number>,qx=0,qy=0,qz=0,qw=1){const a=this.to,o=i*ST;a[o]=x;a[o+1]=y;a[o+2]=z;a[o+3]=sx*1.035;a[o+4]=sy*1.035;a[o+5]=sz*1.035;a[o+6]=c[0];a[o+7]=c[1];a[o+8]=c[2];a[o+9]=qx;a[o+10]=qy;a[o+11]=qz;a[o+12]=qw}
  /** Yarım kalmış bir geçişin ortasında bile kesintisiz: o an görünen durum yeni başlangıçtır. */
  depart(){this.from.set(this.cur);let lo=1e9,hi=-1e9;for(let i=0;i<N;i++){const x=this.from[i*ST];lo=Math.min(lo,x);hi=Math.max(hi,x)}
    for(let i=0;i<N;i++)this.delay[i]=.75*(this.from[i*ST]-lo)/(hi-lo+1e-6)+.25*hash(i)}
  /** Taşlar birbirinin aynıdır: yeni sahnedeki her yere, renk ve konumca en yakın eski taş gönderilir. Taşın parametre numarası varışta yeniden verilir. */
  private esle(){this.bekle=false;const duz=this.tur==='akis';const sinif=(a:Float32Array,o:number)=>{if(a[o+3]<.004)return 3;const d=a[o+6]-a[o+8];return d>.13?0:d<-.05?1:2};const sira=(a:Float32Array)=>{const k=new Float64Array(N);for(let i=0;i<N;i++){const o=i*ST;k[i]=sinif(a,o)*1e3+a[o]+a[o+1]*(duz?.01:.2)+a[o+2]*(duz?.08:.05)}const L=Uint32Array.from({length:N},(_,i)=>i).sort((x,y)=>k[x]-k[y]);/* sütun sütun, her sütun aşağıdan yukarı: yollar kesişmez */if(duz)for(let i=0;i<N;i+=76)L.subarray(i,Math.min(N,i+76)).sort((x,y)=>a[x*ST+1]-a[y*ST+1]||a[x*ST+2]-a[y*ST+2]);return L};
    const s0=sira(this.from),s1=sira(this.to),f=this.from.slice(),c=this.cur.slice(),l=this.last.slice();
    for(let k=0;k<N;k++){const a=s0[k],b=s1[k];this.yuva[b]=k;this.from.set(f.subarray(a*ST,a*ST+ST),b*ST);this.cur.set(c.subarray(a*ST,a*ST+ST),b*ST);this.last.set(l.subarray(a*3,a*3+3),b*3)}
    /* biten sahnenin biçimi, bulutun x₀'ı: ortalanır, boyu en geniş yönde 1 olur */{const m=[0,0,0],v=[0,0,0];let n=0;for(let i=0;i<N;i++){const o=i*ST;if(f[o+3]<.004)continue;n++;for(let j=0;j<3;j++)m[j]+=f[o+j]}for(let i=0;i<N;i++){const o=i*ST;if(f[o+3]<.004)continue;for(let j=0;j<3;j++)v[j]+=(f[o+j]-m[j]/(n||1))**2}const L=2.1*Math.sqrt(Math.max(...v)/(n||1))+1e-4;for(let k=0;k<N;k++){const o=s0[k]*ST;/* görünmeyen taş merkezden çıkar */const gz=f[o+3]<.004;for(let j=0;j<3;j++)ONCEKI[k*3+j]=gz?0:clamp((f[o+j]-m[j]/(n||1))/L,-1.6,1.6)}}
    let R=0;for(let i=0;i<N;i++)R=Math.max(R,Math.min(9,Math.hypot(this.to[i*ST],this.to[i*ST+2])));for(let i=0;i<N;i++){const o=i*ST;this.delay[i]=duz?(this.to[o+3]<.004?.5:clamp([(this.to[o]+R)/(2*R+1e-6),(R-this.to[o])/(2*R+1e-6),Math.abs(this.to[o])/(R+1e-6),.5+this.to[o+2]/(R+1e-6)][this.dalgaYon]))*.96+.04*hash(i):this.tur==='mozaik'?.88*Math.min(1,Math.hypot(this.to[o],this.to[o+2])/(R+1e-6))+.12*hash(i):.3*hash(i)+.3*hash(i+3)}}
  /** Taşın o anki hedefi: eski yer → yasanın biçimi → yeni yer. m .42'de biçim tam kuruludur. */
  private ucus(i:number,m:number,g:Float32Array){const {from,to,B}=this,o=i*ST,q=this.yuva[i]*9,h=hash(i+3),a=sm(clamp(m/.42*1.55-.55*this.delay[i]/.75*.8-.11*h)),z=(m-.42)/.58,b=m<=.42?0:sm(clamp(z*1.6-.6*(.55*(this.yuva[i]/N)+.45*h)));
    for(let j=0;j<9;j++){const f=B[q+j];g[j]=b>0?f+(to[o+j]-f)*b:a<1?from[o+j]+(f-from[o+j])*a:f}
    const e=b>0?Math.sin(Math.PI*b):Math.sin(Math.PI*a);if(e>.001){const c=Math.cos(e*.5),s=Math.sin(e*.5),x=g[0],y=g[2];g[0]=x*c+y*s;g[2]=-x*s+y*c;g[1]+=e*.35*h}
    const k=b>0?b:1-a,S=b>0?to:from;for(let j=9;j<12;j++)g[j]=S[o+j]*k;g[12]=S[o+12]*k+(1-k)*(S[o+12]<0?-1:1)}
  /** m: sahne geçişi. Her taş hedefini kendi eylemsizliğiyle izler (yay); geçişte ortak bir akış alanında kıvrılır. */
  /** bu karede taşlar yeniden numaralandı */eslendi=false;
  commit(m:number,dt=0,ani=true){this.eslendi=this.bekle;if(this.bekle)this.esle();const Y=this.yasa;if(Y&&m<1)bicim(Y.b,Y.s,Y.t,this.B);const {cur,from,to,delay,last}=this,M=this.mesh.instanceMatrix.array as Float32Array,C=this.mesh.instanceColor!.array as Float32Array,S=.9,g=this.tmp;
    for(let i=0;i<N;i++){const o=i*ST;
      if(m>=1)for(let k=0;k<ST;k++)g[k]=to[o+k];
      else if(Y)this.ucus(i,m,g);
      else if(this.tur==='akis'){/* tek yönlü dalga: taş sırası gelince kalkar, alçak bir yayla yerine oturur */const k=sm(clamp(m*2-delay[i])),e=Math.sin(Math.PI*k),L=Math.hypot(to[o]-from[o],to[o+1]-from[o+1],to[o+2]-from[o+2]);for(let j=0;j<9;j++)g[j]=from[o+j]+(to[o+j]-from[o+j])*k;g[1]+=e*Math.min(.5,L*.10);const d=from[o+9]*to[o+9]+from[o+10]*to[o+10]+from[o+11]*to[o+11]+from[o+12]*to[o+12]<0?-1:1;for(let j=9;j<13;j++)g[j]=from[o+j]*(1-k)*d+to[o+j]*k}
      else{const k=sm(clamp(m*(1+S)-delay[i]*S)),dx=to[o]-from[o],dz=to[o+2]-from[o+2],L=Math.hypot(dx,dz)+1e-4,e=Math.sin(Math.PI*k);
        for(let j=0;j<9;j++)g[j]=from[o+j]+(to[o+j]-from[o+j])*k;
        const ak=.35*e*Math.min(1.5,L*.24)*Math.sin(from[o]*.5+from[o+2]*.42+to[o]*.3+1.1);g[0]-=dz/L*ak;g[2]+=dx/L*ak;g[1]+=(this.tur==='mozaik'?1.15:.5)*e*(.22+.12*Math.min(6,L))*(.82+.36*Math.sin(from[o]*.7-to[o+2]*.6))+e*.12*hash(i+7);
        const d=from[o+9]*to[o+9]+from[o+10]*to[o+10]+from[o+11]*to[o+11]+from[o+12]*to[o+12]<0?-1:1;for(let j=9;j<13;j++)g[j]=from[o+j]*(1-k)*d+to[o+j]*k}
      const sic=Math.abs(g[0]-last[i*3])+Math.abs(g[1]-last[i*3+1])+Math.abs(g[2]-last[i*3+2])>2.6&&m>=1;last[i*3]=g[0];last[i*3+1]=g[1];last[i*3+2]=g[2];
      const yv=ani||sic?1:this.tur==='akis'&&m<1?1-Math.exp(-dt*26):1-Math.exp(-dt*(this.birlik?24:9+15*hash(i+13)));const qs=cur[o+9]*g[9]+cur[o+10]*g[10]+cur[o+11]*g[11]+cur[o+12]*g[12]<0?-1:1;let l=0;
      for(let k=0;k<9;k++)cur[o+k]+=(g[k]-cur[o+k])*yv;if(this.renkAn){if(m<1)for(let k=6;k<9;k++)from[o+k]=to[o+k];for(let k=6;k<9;k++)cur[o+k]=Y&&m<1?g[k]:to[o+k]}for(let k=9;k<13;k++){cur[o+k]+=(g[k]*qs-cur[o+k])*yv;l+=cur[o+k]*cur[o+k]}l=Math.sqrt(l)||1;for(let k=9;k<13;k++)cur[o+k]/=l;
      const x=cur[o+9],y=cur[o+10],z=cur[o+11],w=cur[o+12],sx=cur[o+3],sy=cur[o+4],sz=cur[o+5],q=i*16;
      M[q]=(1-2*(y*y+z*z))*sx;M[q+1]=2*(x*y+z*w)*sx;M[q+2]=2*(x*z-y*w)*sx;M[q+3]=0;
      M[q+4]=2*(x*y-z*w)*sy;M[q+5]=(1-2*(x*x+z*z))*sy;M[q+6]=2*(y*z+x*w)*sy;M[q+7]=0;
      M[q+8]=2*(x*z+y*w)*sz;M[q+9]=2*(y*z-x*w)*sz;M[q+10]=(1-2*(x*x+y*y))*sz;M[q+11]=0;
      M[q+12]=cur[o];M[q+13]=cur[o+1];M[q+14]=cur[o+2];M[q+15]=1;
      C[i*3]=cur[o+6];C[i*3+1]=cur[o+7];C[i*3+2]=cur[o+8]}
    this.renkAn=false;this.mesh.instanceMatrix.needsUpdate=true;this.mesh.instanceColor!.needsUpdate=true}
}
/** Sahneye özgü çubuklar: aktivasyon, olasılık vb. (parametre değil) */
export class Bars{readonly mesh:T.InstancedMesh;
  constructor(n:number,glow=0,kure=false){const m=new T.MeshStandardMaterial({roughness:.8,envMapIntensity:.45});if(!glow)m.onBeforeCompile=s=>{s.uniforms.uP=uP;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uP;').replace('#include <emissivemap_fragment>',ISI)};if(glow){m.emissive=new T.Color('#fff');m.emissiveIntensity=glow*.3;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=diffuseColor.rgb;')}}
    this.mesh=new T.InstancedMesh(kure?new T.SphereGeometry(.5,28,20):new RoundedBoxGeometry(1,1,1,1,.04),m,n);this.mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3);this.mesh.frustumCulled=false;this.mesh.castShadow=true;this.mesh.receiveShadow=!kure}
  set(i:number,x:number,y:number,z:number,sx:number,sy:number,sz:number,c:ArrayLike<number>){const M=this.mesh.instanceMatrix.array as Float32Array,q=i*16;M.fill(0,q,q+16);M[q]=Math.max(sx,1e-5);M[q+5]=Math.max(sy,1e-5);M[q+10]=Math.max(sz,1e-5);M[q+12]=x;M[q+13]=y;M[q+14]=z;M[q+15]=1;(this.mesh.instanceColor!.array as Float32Array).set([c[0],c[1],c[2]],i*3)}
  done(){this.mesh.instanceMatrix.needsUpdate=true;this.mesh.instanceColor!.needsUpdate=true}
}

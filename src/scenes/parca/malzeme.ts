import * as T from 'three';import {TEMA,LIGHT,temada} from '../../theme.ts';
/** Eşya malzemesi. acil: eşyanın dünya yüksekliğinde beliriş sınırı; üstü çizilmez, kenarı ışır. */
export type Tur='metal'|'demir'|'tahta'|'kagit'|'cam'|'kor'|'buz'|'karar'|'koyu';
export type Acil={value:number};
const O:Record<Tur,{r:number;m:number;e?:number}>={metal:{r:.27,m:1},demir:{r:.52,m:.72},tahta:{r:.72,m:0},kagit:{r:.9,m:0},cam:{r:.05,m:0},kor:{r:.4,m:0,e:.35},buz:{r:.4,m:0,e:.3},karar:{r:.35,m:0,e:.55},koyu:{r:.5,m:.4}};
/** Yüzey dokusu: her malzeme ışığı kendi gibi kırar. Pirinç fırçalı ve parlak, demir dövme ve mat, ahşap damarlı, cam ortada saydam kenarda parlak. */
const GURULTU='float mh(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}float mz(vec3 p){vec3 i=floor(p),f=fract(p),e=vec3(0.,1.,0.);f=f*f*(3.-2.*f);return mix(mix(mix(mh(i),mh(i+e.yxx),f.x),mix(mh(i+e.xyx),mh(i+e.yyx),f.x),f.y),mix(mix(mh(i+e.xxy),mh(i+e.yxy),f.x),mix(mh(i+e.xyy),mh(i+1.),f.x),f.y),f.z);}';
const DOKU:Partial<Record<Tur,string>>={
 metal:'{float f=mz(vL*vec3(7.,150.,7.)),l=mz(vL*3.);roughnessFactor=clamp(roughnessFactor+.17*(f-.5)+.12*(l-.5),.1,1.);diffuseColor.rgb*=.93+.09*f+.07*l;}',
 demir:'{float d=mz(vL*16.),l=mz(vL*2.7);roughnessFactor=clamp(roughnessFactor+.34*(d-.5),.25,1.);diffuseColor.rgb*=.82+.2*d+.16*l;}',
 tahta:'{float y=vL.x*.35+vL.y+mz(vL*2.2)*.5,h=abs(fract(y*7.)-.5)*2.;diffuseColor.rgb*=.8+.22*smoothstep(.1,.8,h)+.08*mz(vL*vec3(60.,6.,60.));}',
 cam:'{float k=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),2.4);diffuseColor.a=clamp(diffuseColor.a*.75+.62*k,0.,.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.45*k);}'};
export function malzeme(tur:Tur,acil:Acil={value:99},vurus?:{value:T.Vector4}){const o=O[tur],m=new T.MeshStandardMaterial({roughness:o.r,metalness:o.m,envMapIntensity:tur==='metal'?2.1:tur==='cam'?1.8:tur==='demir'?1.3:1});
  if(tur==='cam'){m.transparent=true;m.depthWrite=false;m.side=T.DoubleSide}else m.side=T.DoubleSide;
  const uK={value:new T.Color()};temada(()=>{const c=m.color;tur==='kor'?c.copy(LIGHT.pos):tur==='buz'?c.copy(LIGHT.neg):tur==='karar'?c.copy(LIGHT.vio):tur==='koyu'?c.copy(LIGHT.ink).lerp(LIGHT.tile,.25):c.set(TEMA[tur]);m.opacity=tur==='cam'?TEMA.camO:1;m.emissive.copy(c);m.emissiveIntensity=(o.e??0)*(TEMA.parla?.7:.25);uK.value.copy(LIGHT.pos)});
  m.onBeforeCompile=s=>{s.uniforms.uH=acil;s.uniforms.uK=uK;if(vurus)s.uniforms.uV=vurus;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vE,vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vec4 eP=vec4(position,1.);\n#ifdef USE_INSTANCING\neP=instanceMatrix*eP;\n#endif\nvE=(modelMatrix*eP).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vE,vL;uniform float uH;uniform vec3 uK;${vurus?'uniform vec4 uV;':''}${GURULTU}`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n${DOKU[tur]??''}`).replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vE.y>uH)discard;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uK*.9*smoothstep(.16,0.,uH-vE.y);${vurus?'totalEmissiveRadiance+=uK*1.6*uV.w*exp(-dot(vE-uV.xyz,vE-uV.xyz)*3.2);':''}`)};
  m.customProgramCacheKey=()=>'esya'+(vurus?1:0)+(DOKU[tur]?tur:'');return m}
export const mesh=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0)=>{const o=new T.Mesh(g.index?g:dizinle(g),m);o.position.set(x,y,z);o.castShadow=!(m as any).transparent;o.receiveShadow=true;return o};
/** 2B yedek çizim dizinli geometri ister */
const dizinle=(g:T.BufferGeometry)=>{g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));return g};
export const torna=(p:number[][],n=72)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n);
export const boru=(p:T.Vector3[],r:number,n=40)=>new T.TubeGeometry(new T.CatmullRomCurve3(p),n,r,10);
/** Birbirinin eşi küçük parçalar */
export class Coklu{readonly mesh:T.InstancedMesh;private o=new T.Object3D();
  constructor(g:T.BufferGeometry,m:T.Material,n:number){this.mesh=new T.InstancedMesh(g,m,n);this.mesh.frustumCulled=false;this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)}
  koy(i:number,x:number,y:number,z:number,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const o=this.o;o.position.set(x,y,z);o.scale.set(Math.max(sx,1e-4),Math.max(sy,1e-4),Math.max(sz,1e-4));o.rotation.set(rx,ry,rz);o.updateMatrix();this.mesh.setMatrixAt(i,o.matrix)}
  bit(){this.mesh.instanceMatrix.needsUpdate=true}}

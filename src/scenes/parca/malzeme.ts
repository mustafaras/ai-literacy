import * as T from 'three';import {TEMA,LIGHT,temada} from '../../theme.ts';
/** Eşya malzemesi. acil: eşyanın dünya yüksekliğinde beliriş sınırı; üstü çizilmez, kenarı ışır. */
export type Tur='metal'|'demir'|'tahta'|'kagit'|'cam'|'kor'|'buz'|'karar'|'koyu';
export type Acil={value:number};
const O:Record<Tur,{r:number;m:number;e?:number}>={metal:{r:.34,m:.88},demir:{r:.45,m:.55},tahta:{r:.72,m:0},kagit:{r:.9,m:0},cam:{r:.12,m:0},kor:{r:.4,m:0,e:.35},buz:{r:.4,m:0,e:.3},karar:{r:.35,m:0,e:.55},koyu:{r:.5,m:.4}};
export function malzeme(tur:Tur,acil:Acil={value:99},vurus?:{value:T.Vector4}){const o=O[tur],m=new T.MeshStandardMaterial({roughness:o.r,metalness:o.m,envMapIntensity:tur==='metal'?1.7:1});
  if(tur==='cam'){m.transparent=true;m.depthWrite=false;m.side=T.DoubleSide}else m.side=T.DoubleSide;
  const uK={value:new T.Color()};temada(()=>{const c=m.color;tur==='kor'?c.copy(LIGHT.pos):tur==='buz'?c.copy(LIGHT.neg):tur==='karar'?c.copy(LIGHT.vio):tur==='koyu'?c.copy(LIGHT.ink).lerp(LIGHT.tile,.25):c.set(TEMA[tur]);m.opacity=tur==='cam'?TEMA.camO:1;m.emissive.copy(c);m.emissiveIntensity=(o.e??0)*(TEMA.parla?.7:.25);uK.value.copy(LIGHT.pos)});
  m.onBeforeCompile=s=>{s.uniforms.uH=acil;s.uniforms.uK=uK;if(vurus)s.uniforms.uV=vurus;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vE;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 eP=vec4(position,1.);\n#ifdef USE_INSTANCING\neP=instanceMatrix*eP;\n#endif\nvE=(modelMatrix*eP).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vE;uniform float uH;uniform vec3 uK;${vurus?'uniform vec4 uV;':''}`).replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vE.y>uH)discard;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uK*.9*smoothstep(.16,0.,uH-vE.y);${vurus?'totalEmissiveRadiance+=uK*1.6*uV.w*exp(-dot(vE-uV.xyz,vE-uV.xyz)*3.2);':''}`)};
  m.customProgramCacheKey=()=>'esya'+(vurus?1:0);return m}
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

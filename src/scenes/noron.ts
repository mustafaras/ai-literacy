import * as T from 'three';import A from '../data/anatomy.json';import {Scene,type Pose,type State,type V3} from '../engine.ts';import {N,type TileField} from '../tiles.ts';import {LIGHT,mix,hash,sm,clamp,lerp,DARK,temada} from '../theme.ts';import {lif,LIF} from '../calc.ts';
const bytes=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const cell=new Float32Array(bytes(A.cell)),bV=new Float32Array(bytes(A.brainV)),bF=new Uint16Array(bytes(A.brainF));
const S=1/165,OY=4.78;const at=(k:number):V3=>[cell[k*5]*S,cell[k*5+1]*S+OY,cell[k*5+2]*S*1.0];
type Br={from:number;n:number;type:number};const brs:Br[]=[];{let o=0;A.lens.forEach((n,i)=>{brs.push({from:o,n,type:A.types[i]});o+=n})}
/** Gerçek dal noktalarından tüp örgüsü. Kalınlık görünürlük için büyütülmüştür; konumlar ölçüm koordinatıdır. */
function tubes(filter:(t:number)=>boolean){const P:number[]=[],Nn:number[]=[],D:number[]=[],segs:{d:number;i:number[]}[]=[],R=8;
  for(const b of brs){if(!filter(b.type))continue;const pts=Array.from({length:b.n},(_,k)=>new T.Vector3(...at(b.from+k)));
    const curve=new T.CatmullRomCurve3(pts,false,'centripetal'),m=Math.max(2,Math.min(90,b.n*3)),ds=[cell[b.from*5+4],cell[(b.from+b.n-1)*5+4]],rs=[cell[b.from*5+3],cell[(b.from+b.n-1)*5+3]];
    let up=new T.Vector3(0,0,1);let prev=-1;
    for(let j=0;j<=m;j++){const u=j/m,p=curve.getPoint(u),t=curve.getTangent(u),d=lerp(ds[0],ds[1],u);const n=up.clone().addScaledVector(t,-up.dot(t)).normalize();if(!Number.isFinite(n.x)||n.lengthSq()<.5)n.set(t.y,-t.x,0).normalize();up=n;const bi=new T.Vector3().crossVectors(t,n);
      const base=b.type===2?.0125:.017,r=base+Math.min(1.2,lerp(rs[0],rs[1],u))*.016*(b.type===2?.6:1)+(b.type===2?.045:.13)*Math.exp(-d/(b.type===2?14:20));const o=P.length/3;
      for(let k=0;k<R;k++){const a=k/R*6.28318,c=Math.cos(a),s=Math.sin(a),v=new T.Vector3().addScaledVector(n,c).addScaledVector(bi,s);P.push(p.x+v.x*r,p.y+v.y*r,p.z+v.z*r);Nn.push(v.x,v.y,v.z);D.push(d)}
      if(prev>=0){const ix:number[]=[];for(let k=0;k<R;k++){const q=(k+1)%R;ix.push(prev+k,prev+q,o+k,prev+q,o+q,o+k)}segs.push({d,i:ix})}prev=o}}
  segs.sort((a,b)=>a.d-b.d);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('aD',new T.Float32BufferAttribute(D,1));g.setIndex(segs.flatMap(s=>s.i));
  const ds=segs.map(s=>s.d);return {g,grow:(d:number)=>{let lo=0,hi=ds.length;while(lo<hi){const m=lo+hi>>1;ds[m]<d?lo=m+1:hi=m}g.setDrawRange(0,lo*R*6)}}}
/** Uç dendritten gövdeye giden gerçek yol */
function route(leaf:number){const pts:V3[]=[];const key=(k:number)=>at(k).map(v=>v.toFixed(4)).join();let b=leaf;const ends=new Map(brs.map((q,i)=>[key(q.from+q.n-1),i]));for(let g=0;g<60;g++){const q=brs[b];for(let k=q.n-1;k>=0;k--)pts.push(at(q.from+k));const up=ends.get(key(q.from));if(up===undefined||up===b)break;b=up}return new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'centripetal')}
const V=lif();/** beynin ön arka genişliği */let bW=0;{let a=9,b=-9;for(let i=0;i<bV.length;i+=3){a=Math.min(a,bV[i]);b=Math.max(b,bV[i])}bW=2*Math.max(-a,b)}
export class Noron extends Scene{id='noron';beats=[5,7,7,9];wall=1;camTime=4;
  poses:Pose[]=[{p:[-1.8,3.5,14.5],t:[0,3.1,0],fov:27,shift:[.175,.13]},{p:[.8,4.1,22],t:[-.1,3.75,0],fov:27,shift:[.15,.09]},{p:[1.7,5.3,8.6],t:[-.2,5.3,0],fov:30,shift:[.1,.13]},{p:[-1.3,5.1,11.4],t:[-.1,4.6,0],fov:30,shift:[.085,.13]}];
  private U={uB:{value:Array.from({length:5},()=>new T.Vector4())},uA:{value:-99},uS:{value:0},uCol:{value:LIGHT.pos}};
  private den=tubes(t=>t!==2);private axo=tubes(t=>t===2);private brain:T.Mesh;private soma:T.Mesh;private cellG=new T.Group();private routes:T.CatmullRomCurve3[];private mc:number[];
  constructor(){super();const mat=(k:number)=>{const m=new T.MeshStandardMaterial({roughness:.5,envMapIntensity:.7});temada(()=>m.color.setRGB(...mix(LIGHT.ink,DARK.tile,k)));m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.U);
        s.vertexShader='attribute float aD;varying float vD;varying vec3 vW;uniform vec4 uB[5];\n'+s.vertexShader.replace('#include <begin_vertex>','vD=aD;vW=position;float sw=0.;for(int i=0;i<5;i++){vec3 q=position-uB[i].xyz;sw+=uB[i].w*exp(-dot(q,q)/.012);}vec3 transformed=position+normal*min(sw,1.)*.035;');
        s.fragmentShader='varying float vD;varying vec3 vW;uniform vec4 uB[5];uniform float uA,uS;uniform vec3 uCol;\n'+s.fragmentShader.replace('#include <color_fragment>','float hot=0.;for(int i=0;i<5;i++){vec3 q=vW-uB[i].xyz;hot+=uB[i].w*exp(-dot(q,q)/.05);}\n#ifdef AX\nhot+=exp(-pow((vD-uA)/70.,2.));\n#endif\nhot+=uS*exp(-vD/28.);hot=min(hot,1.);diffuseColor.rgb=mix(diffuseColor.rgb,uCol,hot);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=uCol*hot*.35;')};return m};
    const d=mat(.55),a=mat(.12);a.defines={...a.defines,AX:1};
    const dm=new T.Mesh(this.den.g,d),am=new T.Mesh(this.axo.g,a);
    const sg=new T.IcosahedronGeometry(1,12),sp=sg.attributes.position,vv=new T.Vector3();const ad=new Float32Array(sp.count);for(let i=0;i<sp.count;i++){vv.fromBufferAttribute(sp,i).normalize();const n=.05*Math.sin(vv.x*4+1)+.05*Math.sin(vv.y*5+vv.z*3);const r=1+n+.32*Math.max(0,vv.y)**3;sp.setXYZ(i,vv.x*.15*r,vv.y*.2*r,vv.z*.14*r)}sg.computeVertexNormals();sg.setAttribute('aD',new T.BufferAttribute(ad,1));sg.translate(0,OY,0);
    this.soma=new T.Mesh(sg,d);this.cellG.add(dm,am,this.soma);
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(bV,3));bg.setIndex(new T.BufferAttribute(bF,1));bg.computeVertexNormals();
    this.brain=new T.Mesh(bg,new T.MeshStandardMaterial({color:'#fff',roughness:.58,envMapIntensity:.5}));
    /* yüzey bir anda belirmez: taşların ardından soldan sağa örülür, çıkışta aynı yönde çözülür. Gölgesi de aynı eşikle kesilir */const ac=(m:T.Material)=>{m.onBeforeCompile=s=>{s.uniforms.uAc=this.ac;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vB;uniform vec2 uAc;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{vec3 q=vB*26.;float g=(sin(q.x+1.7*sin(q.y*.8))+sin(q.y*1.3+1.1*sin(q.z))+sin(q.z*1.1+1.3*sin(q.x*.7)))/6.+.5,e=(vB.x/uB0+.5)*.74+g*.26;if(e>uAc.x||e<uAc.y)discard;}').replace('uniform vec2 uAc;','uniform vec2 uAc;const float uB0='+bW.toFixed(4)+';')};return m};ac(this.brain.material as T.Material);this.brain.customDepthMaterial=ac(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}));
    temada(()=>(this.brain.material as T.MeshStandardMaterial).color.setRGB(...mix(DARK.tile,LIGHT.ink,.08)));
    for(const m of [dm,am,this.soma,this.brain]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false}this.group.add(this.cellG,this.brain);
    const leaves=brs.map((b,i)=>({i,t:b.type,p:at(b.from+b.n-1),d:cell[(b.from+b.n-1)*5+4]})).filter(l=>l.t!==2);
    const pick=(f:(l:typeof leaves[0])=>number)=>[...leaves].sort((x,y)=>f(y)-f(x))[0].i;
    this.routes=[pick(l=>-l.p[0]+l.p[1]*.8),pick(l=>l.p[0]*2+(l.p[1]>OY?1:0)),pick(l=>l.p[1]+l.p[0]*.6),pick(l=>-l.p[0]*2-Math.abs(l.p[1]-OY)),pick(l=>l.p[0]*2-l.p[1]*.6)].map(route);
    // Taşlar hücrenin üstüne dal uzunluğuyla orantılı yerleşir
    const w:number[]=[];const ref:number[]=[];for(const b of brs)for(let k=1;k<b.n;k++){const p=at(b.from+k-1),q=at(b.from+k),L=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);ref.push(b.from+k);w.push((w.at(-1)??0)+L)}
    this.mc=[];for(let i=0;i<N;i++){const u=(i+.5)/N*w.at(-1)!;let lo=0,hi=w.length-1;while(lo<hi){const m=lo+hi>>1;w[m]<u?lo=m+1:hi=m}const f=(u-(lo?w[lo-1]:0))/(w[lo]-(lo?w[lo-1]:0)),a=at(ref[lo]-1),b=at(ref[lo]);this.mc.push(lerp(a[0],b[0],f),lerp(a[1],b[1],f),lerp(a[2],b[2],f))}
    this.nrm=bg.attributes.normal.array as Float32Array;
    this.label('Sol beyin kabuğu<small>ortalama MR yüzeyi</small>','r',()=>[2.05,4.95,0],()=>this.K(0,.6,1)*(1-this.K(1,0,.2)));
    const c=()=>this.K(1,.75,1);
    this.label('<b>Dendritler</b><small>sinyali toplayan dallar</small>','l',()=>[-2.2,7.05,0],()=>c()*(1-this.K(2,0,.15)));
    this.label('<b>Gövde (soma)</b><small>gelenlerin biriktiği yer</small>','l',()=>[-1.25,OY+.5,.1],()=>c()*(1-this.K(2,0,.15)));
    this.label('<b>Akson</b><small>kararı ileten uzantı</small>','r',()=>[.75,2.75,0],()=>c()*(1-this.K(2,0,.3))+this.K(3,.6,.75));
  }
  /** yüzeyin açık aralığı: [örülen, çözülen] */private ac={value:new T.Vector2(1.01,-.01)};readonly belir:[number,number]=[.30,1];/** girişini kendi çizer */readonly kendi=true;private nrm!:Float32Array;private s!:State;private K=(b:number,a:number,c:number)=>this.s?.P(b,a,c)??0;
  tiles(f:TileField,s:State){const q=new T.Quaternion(),up=new T.Vector3(0,1,0),n=new T.Vector3(),k=s.b[1],fade=1-sm((k-.5)/.35);const BS=5.4,BY=3.1;
    for(let i=0;i<N;i++){const v=(i*1973)%10242;const d=.52*(bV[v*3]/bW+.5)+.10*hash(i),e=sm((k-d*.6)/.42);n.set(this.nrm[v*3],this.nrm[v*3+1],this.nrm[v*3+2]);q.setFromUnitVectors(up,n).slerp(ID,e);
      const x=bV[v*3]*BS+n.x*.02,y=bV[v*3+1]*BS+BY+n.y*.02,z=bV[v*3+2]*BS+n.z*.02,o=i*3,arc=Math.sin(Math.PI*e);
      const z0=lerp(.062,.03,e)*lerp(1,fade,e);f.set(i,lerp(x,this.mc[o],e)+arc*.5*(hash(i+3)-.5),lerp(y,this.mc[o+1],e)+arc*.4,lerp(z,this.mc[o+2],e)+arc*1.2,z0,lerp(.03,.03,e)*lerp(1,fade,e),z0,mix(LIGHT.tile,LIGHT.ink,.05+.5*e),q.x,q.y,q.z,q.w)}}
  update(s:State){this.s=s;const ex=s.vis;const k=s.b[1];
    this.brain.visible=k<.44&&ex>.004;this.ac.value.set(ex*1.02,k<=0?-.01:clamp(k/.43)*1.02);this.brain.scale.setScalar(5.4);this.brain.position.set(0,3.1,0);
    const g=clamp((k-.4)/.55);this.cellG.visible=g>0;const D=sm(g)*ex;this.den.grow(620*D);this.axo.grow(1050*D);this.soma.scale.setScalar(1);this.soma.visible=D>0;
    // LIF zaman ekseni: evre 2 → 0–75 ms, evre 3 → 75–130 ms
    const t=s.b[3]>0?75+55*s.b[3]:75*s.b[2],on=(s.b[2]>0?1:0);const TR=[9,9,9,9,9];
    LIF.events.forEach((e,i)=>{const u=(t-(e-TR[i]))/TR[i],b=this.U.uB.value[i];if(on&&u>0&&u<1){const p=this.routes[i].getPoint(sm(u)*.98);b.set(p.x,p.y,p.z,1)}else b.w=0});
    const j=Math.min(V.v.length-1,Math.round(t/V.dt)),v=on?V.v[j]:LIF.rest;const sp=V.spikes[0],since=t-sp;this.U.uS.value=on?(since>=0&&since<6?1-since/6:.8*clamp((v-LIF.rest)/(LIF.th-LIF.rest))):0;
    this.U.uA.value=since>0&&on?since/24*1150:-999;
    this.draw(on?t:0,on);this.text('t',tr0(on?t:0)+' ms');this.text('v',(since>=0&&since<1.2?'ATEŞLEDİ':'V = '+v.toFixed(1).replace('.',',').replace('-','−')+' mV'))}
  private draw(t:number,on:number){const p=this.root.querySelector('path.v'),c=this.root.querySelector('circle.now');if(!p||!c)return;const X=(q:number)=>q/130*560,Y=(q:number)=>170-(q+77)*6.5;let d='';const e=on?Math.min(V.v.length-1,Math.round(t/V.dt)):0;
    for(let i=0;i<=e;i+=6)d+=(i?'L':'M')+X(V.t[i]).toFixed(1)+' '+Y(V.v[i]).toFixed(1);const sp=V.spikes[0];if(t>sp)d=d.replace(new RegExp('$'),'');p.setAttribute('d',d||'M0 0');(this.root.querySelector('path.sp') as SVGElement).style.opacity=t>sp&&on?'1':'0';c.setAttribute('cx',String(X(V.t[e])));c.setAttribute('cy',String(Y(V.v[e])))}
}
const ID=new T.Quaternion();const tr0=(v:number)=>Math.round(v).toString();

import * as T from 'three';import {sm,clamp} from '../theme.ts';import ALT from '../data/kent.json' with {type:'json'};
import {Scene,type Pose,type State} from '../engine.ts';import type {TileField} from '../tiles.ts';import {params} from '../model.ts';import {ramp,span,lerp,hash} from '../theme.ts';
/** Barselona: Eixample, Gotik Mahalle ve Sagrada Família çevresinden 5.338 gerçek bina (Overture Maps, OpenStreetMap; ODbL). Yer, yön ve taban ölçüsü gerçektir; yükseklik = |ağırlık|.
 *  Hangi sayının hangi binaya düştüğü karışıktır; aradaki eşleme görseldir. */
const coz=(b:string)=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)),BN=new Int16Array(coz(ALT.bina).buffer),AR=coz(ALT.arazi),G=ALT.G;
/** metre → sahne */export const OL=5.6/ALT.EX;const YUK=150/255*OL*2.1;/* yükselti iki kat abartılı: tepe seçilsin */
/** arazi yüksekliği (sahne birimi); x doğu, y kuzey, metre */
export const arazi=(x:number,y:number)=>{const u=clamp((x/ALT.EX+1)/2)*(G-1.001),v=clamp((y/ALT.EY+1)/2)*(G-1.001),a=Math.floor(u),b=Math.floor(v),p=u-a,q=v-b,f=(r:number,c:number)=>AR[r*G+c];return YUK*lerp(lerp(f(b,a),f(b,a+1),p),lerp(f(b+1,a),f(b+1,a+1),p),q)};
const SAC=Array.from({length:BN.length/5},(_,i)=>i).sort((a,b)=>hash(a*7+2)-hash(b*7+2));
const KZ=new Set<number>();for(const n of ['b0.g1','b0.g2','b1.g1','b1.g2','gf']){const m=params.get(n);for(let i=0;i<m.rows*m.cols;i++)KZ.add(m.offset+i)}
export const spots=SAC.map((i,nn)=>{const [x,y,w,d,r]=BN.subarray(i*5,i*5+5),X=x/10,Y=y/10;return {x:X*OL,z:-Y*OL,w:w/10*OL*1.12,d:d/10*OL*1.12,r:r/1000,y:arazi(X,Y),g:KZ.has(nn)}});
import {sehir,planDoku} from './sehir.ts';import {kure} from './ortak.ts';
/** 5.338 taş dönen bir küreden ağırlık şehrine açılır; t=0 küre, t=1 şehir. */
export const KN=spots.length;const KQ=spots.map((_,i)=>kure(i,KN));
export function kureSehir(f:TileField,t:(i:number)=>number,yuk:(i:number)=>number,clock:number,o:{R:number;y:number;q:number;x?:number}){const V=params.values;for(let i=0;i<KN;i++){const p=spots[i],v=V[i],a=Math.abs(v),{d,q}=KQ[i],k=t(i),an=clock*.16,c=Math.cos(an),s=Math.sin(an),x=p.x*o.q,z=p.z*o.q,h=lerp(.012,.022+a*.38,yuk(i))*o.q,e=Math.sin(Math.PI*k);
    const kx=(d[0]*c+d[2]*s)*o.R,kz=(d[2]*c-d[0]*s)*o.R,ky=o.y+d[1]*o.R,ch=Math.cos(an/2),sh=Math.sin(an/2),Q=[ch*q[0]+sh*q[2],ch*q[1]+sh*q[3],ch*q[2]-sh*q[0],ch*q[3]-sh*q[1]];const w=1-k,X=Q[0]*w,Y=Q[1]*w+k*Math.sin(p.r/2),Z=Q[2]*w,W=Q[3]*w+k*Math.cos(p.r/2),l=Math.hypot(X,Y,Z,W)||1;
    const tn=p.g?0:Math.max(0,Math.min(1,(a-.24)/.5)),der=.5+.5*d[1];f.set(i,lerp(kx+(o.x??0),x,k)+e*.9*Math.sin(d[1]*3+x*.4),lerp(ky,p.y*o.q+h/2,k)+e*.5,lerp(kz,z,k)+e*.9*Math.cos(d[1]*3+z*.4),lerp(.082*o.R/2.1,p.w*o.q,k),lerp(.082*o.R/2.1,h,k),lerp(.03,p.d*o.q,k),ramp(lerp(tn*.9+(1-tn)*.05*der,tn*yuk(i),k),v>=0),X/l,Y/l,Z/l,W/l)}}
let DOKU:T.Texture|undefined;/** 1 metrenin sahnedeki dikey karşılığı (yükselti ve bina, 2,1 kat abartılı) */const DIK=OL*2.1;
/** Binaların üstünde durduğu sade arazi */
export const zeminYap=(grup:T.Group,q=1)=>{const g=new T.PlaneGeometry(2*ALT.EX*OL*q,2*ALT.EY*OL*q,G-1,G-1).rotateX(-Math.PI/2),P=g.attributes.position;for(let i=0;i<P.count;i++){const c=i%G,r=Math.floor(i/G),kn=Math.min(c,G-1-c,r,G-1-r)/7;P.setY(i,(YUK*AR[(G-1-r)*G+c]*sm(clamp(kn))-.012)*q)}g.computeVertexNormals();const R=new Float32Array(P.count*4);for(let i=0;i<P.count;i++){const c=i%G/(G-1)*2-1,r=Math.floor(i/G)/(G-1)*2-1;R.set([1,1,1,1-sm(clamp((Math.hypot(c,r)-.72)/.26))],i*4)}g.setAttribute('color',new T.BufferAttribute(R,4));const m=new T.MeshStandardMaterial({roughness:.96,transparent:true,depthWrite:false,vertexColors:true,map:DOKU??=planDoku()}),k=new T.Mesh(g,m);k.receiveShadow=true;k.renderOrder=-3;grup.add(k);m.color.setRGB(1,1,1);const g2=sehir(OL*q,(x,y)=>arazi(x,y)*q,DIK*q);grup.add(g2);return (a:number,b=a)=>{k.visible=a>.01;k.scale.y=Math.max(.001,a);g2.visible=b>.01;g2.scale.y=Math.max(.001,b);m.opacity=Math.min(1,a*1.4)}};
/** bilinen yerler [ad, doğu, kuzey] (m) */
export const YERLER:[string,number,number][]=[['Sagrada Família',238,1231],['Casa Milà',-802,311],['Barri Gòtic',400,-930],['Arc de Triomf',764,-161],['Eixample',-250,330]];
const SIR=Array.from({length:KN},(_,i)=>i).sort((a,b)=>hash(a*3+1)-hash(b*3+1)),RUT=new Uint16Array(KN);SIR.forEach((i,k)=>{RUT[i]=k});const LG=Math.log2(KN);
/** Tek taş; iki, dört … 5.338: küre; açılır, şehir olur. Kamera sokak hizasından havalanır. */
export class Kapak extends Scene{id='kapak';beats=[14];camTime=7;giris='esle' as const;
  poses:Pose[]=[{p:[-5.2,9.6,11.4],t:[0,.1,-.1],fov:27,shift:[.2,-.06]}];
  cekim=(b:number[]):Pose=>{const t=b[0]??1,/* tek taşın yakınından geri çekilir, küre açılırken alçalır, şehir yükselirken havalanır: evreler üst üste biner, kamera hiç durmaz */o=span(t,.02,.36),a=span(t,.28,.68),c=span(t,.48,1),l=(x:number[],y:number[],z:number[])=>x.map((v,i)=>lerp(lerp(v,y[i],a),z[i],c)) as any;return {p:l([lerp(.9,.4,o),lerp(2.55,2.7,o),lerp(6.2,11.5,o)],[-6.6,1.5,10.6],[-5.2,9.6,11.4]),t:l([0,2.45,0],[0,1.0,0],[0,.1,-.1]),fov:lerp(30,27,c),shift:l([.2,-.02],[.17,-.06],[.2,-.06])}};
  zem=zeminYap(this.group);constructor(){super();YERLER.forEach(([ad,x,y],i)=>this.label(`<b${i?'':' class="pos"'}>${ad}</b>`,'c up',()=>[x*OL,arazi(x,y)+(i?.42:1.12),-y*OL],()=>i>2&&innerWidth/innerHeight<1.05?0:span(this.B,.86+i*.02,.93+i*.015)))}
  private B=0;update(s:State){this.B=s.b[0];this.zem(span(s.b[0],.56,.76)*s.vis,span(s.b[0],.62,.86)*s.vis)}
  tiles(f:TileField,s:State){const b=s.b[0],u=span(b,.02,.36),say=2**(LG*u),buy=lerp(.13,1,u**1.5);kureSehir(f,i=>{const d=spots[i].x;return span(b,.38+(d+5)/10*.16+hash(i)*.05,.64+(d+5)/10*.16+hash(i)*.05)},i=>span(b,.66+hash(i)*.1,.88+hash(i)*.12),s.clock,{/* açılmadan önce bir soluk alır */R:2.05*(1-.085*span(b,.27,.38)*(1-span(b,.38,.47))),y:2.5,q:1,x:.35});
    /* çoğalma: her ikiye katlanışta küre büyür; taşlar az iken iridir */if(u<1){const a=f.to,iri=lerp(4.2,1,Math.min(1,u*1.35));for(let i=0;i<KN;i++){const o=i*13,g=span(say-RUT[i],0,Math.max(1,say*.35));for(const [k,m] of [[0,.35],[1,2.5],[2,0]] as const)a[o+k]=m+(a[o+k]-m)*(RUT[i]===0&&u<.12?lerp(0,buy,u/.12):buy);for(let k=3;k<6;k++)a[o+k]*=g*iri*(k===5?lerp(2.4,1,Math.min(1,u*1.6)):1)+1e-4}}}
}

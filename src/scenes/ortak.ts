import {Scene,type Pose,type State,type V3,type Giris} from '../engine.ts';import type {Group} from 'three';import type {Kent} from '../kent/kent.ts';import type {Studyo} from '../studyo/studyo.ts';import {N,type TileField} from '../tiles.ts';import {LIGHT,mix,canli,type RGB} from '../theme.ts';
export type KF=((b:number,a?:number,c?:number)=>number)&{/** adımın ham ilerlemesi */b:(k:number)=>number};
/** poz: [kamera x y z, hedef x y z, fov, kaydırma x y] */
export type Def={id:string;beats:number[];poses:number[][];dark?:boolean;wall?:number;camTime?:number;ozel?:boolean;giris?:Giris;hazir?:boolean;birlik?:boolean;/** kadraj elle: ekran sahneleri */sabit?:boolean;kur?:(S:Basit)=>void;tiles:(f:TileField,K:KF,s:State,S:Basit)=>void;update?:(K:KF,s:State,S:Basit)=>void;/** bkz. Scene.kentte */kentte?:(k:number)=>boolean;ozelPoz?:(S:Basit,b:number[],k:number)=>Pose|null;nesne?:(st:Studyo)=>Group;kare?:(K:KF,k:Kent,s:State,dt:number,ani:boolean,S:Basit)=>void;yazisiz?:(S:Basit)=>boolean;bosluk?:(k:number)=>boolean};
export class Basit extends Scene{id:string;beats:number[];poses;s!:State;hafif:boolean;K:KF=Object.assign((b:number,a=0,c=1)=>this.s?.P(b,a,c)??0,{b:(k:number)=>this.s?.b[k]??0});
  constructor(readonly d:Def){super();this.id=d.id;this.beats=d.beats;this.poses=d.poses.map(p=>({p:p.slice(0,3) as V3,t:p.slice(3,6) as V3,fov:p[6],shift:[p[7],p[8]] as [number,number]}));this.dark=!!d.dark;this.wall=d.wall??0;this.camTime=d.camTime??3.2;this.hafif=!d.ozel;this.giris=d.giris??'ekran';this.hazir=!!d.hazir;this.birlik=!!d.birlik;this.sabit=!!d.sabit;d.kur?.(this);if(d.kentte)this.kentte=d.kentte;if(d.ozelPoz)this.ozelPoz=(b,k)=>d.ozelPoz!(this,b,k);if(d.nesne)this.kendiNesne=st=>{this.group.add(d.nesne!(st))};if(d.kare)this.kareO=(k,s,dt,ani)=>{this.s=s;d.kare!(this.K,k,s,dt,ani,this)};if(d.bosluk)this.bosluk=d.bosluk;if(d.yazisiz)this.yazisiz=()=>d.yazisiz!(this)}
  tiles(f:TileField,s:State){this.s=s;this.d.tiles(f,this.K,s,this)}update(s:State){this.s=s;this.d.update?.(this.K,s,this)}
  attr(q:string,o:Record<string,string|number>){this.root.querySelectorAll(q).forEach(e=>{for(const k in o)e.setAttribute(k,String(o[k]))})}
  css(q:string,k:string,v:(i:number)=>string|number){this.root.querySelectorAll<HTMLElement>(q).forEach((e,i)=>e.style.setProperty(k,String(v(i))))}}
export const FL:RGB=canli(()=>mix(LIGHT.bg,LIGHT.tile,.35));export const TAS:RGB=canli(()=>mix(LIGHT.tile,LIGHT.ink,.12));
export const kar=(a:RGB,b:RGB,t:number):RGB=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/** Görev almayan taşlar: eski düz taş halının yerini ince kakma halka aldı. */
export function zemin(f:TileField,i0:number,o:{w?:number;p?:number;x?:number;y?:number;z?:number;c?:RGB;n?:number}={}){halka(f,i0,Math.max(4.6,(o.w??76)*(o.p??.13)*.5),.42,(o.y??0)+.004,o.x??0,o.z??0,o.n)}
/** k. tuğlanın w×d tabanlı yığındaki yeri */
export const tug=(k:number,w:number,d:number,s:number,h:number):V3=>[(k%w-(w-1)/2)*s,h*(.5+Math.floor(k/(w*d))),(Math.floor(k/w)%d-(d-1)/2)*s];
/** n noktalı Fibonacci küresinin i. noktası: birim yön ve taşı yüzeye yatıran dördey */
export const kure=(i:number,n:number):{d:V3;q:[number,number,number,number]}=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996323,x=Math.cos(a)*r,z=Math.sin(a)*r,w=1+z,l=Math.hypot(y,x,w)||1;return {d:[x,y,z],q:w<1e-4?[0,1,0,0]:[-y/l,x/l,0,w/l]}};
/** Metni taş ızgarasına döker (yalnız tarayıcıda). */
export function dok(text:string,cols:number,rows:number,font:string,x=0,y=rows*.78){const c=document.createElement('canvas');c.width=cols*4;c.height=rows*4;const g=c.getContext('2d',{willReadFrequently:true})!;g.fillStyle='#000';g.font=font;g.textBaseline='alphabetic';g.fillText(text,x*4,y*4);const d=g.getImageData(0,0,c.width,c.height).data,o=new Float32Array(cols*rows);for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){let s=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)s+=d[((r*4+a)*c.width+q*4+b)*4+3];o[r*cols+q]=s/4080}return {o,w:g.measureText(text).width/4}}

/** Görev almayan taşlar: sahnenin çevresinde ince, eş merkezli kakma halkalar. Yere serilip beklemezler. */
export function halka(f:TileField,i0:number,R=5,yas=1,y=.004,cx=0,cz=0,son=N){const n=son-i0;if(n<=0)return;/* tek kahraman: süs halkası yok. Görevsiz taş nesnenin altında, görünmeden bekler */for(let i=i0;i<son;i++){const a=i*2.39996,r=R*.5*Math.sqrt((i-i0+.5)/n);f.set(i,cx+Math.cos(a)*r,y-.05,cz+Math.sin(a)*r*yas,0,0,0,HAL)}}
const HAL:RGB=canli(()=>mix(LIGHT.bg,LIGHT.ink,.16));

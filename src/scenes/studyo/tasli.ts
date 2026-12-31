import type {Pose,State} from '../../engine.ts';import {StudyoSahne,taslariYaz,type Tas} from '../../studyo/sahne.ts';import type {Par,Studyo,V3,V4} from '../../studyo/studyo.ts';import {sm,clamp,type RGB} from '../../theme.ts';
export const P=(p:V3,t:V3,x=.17,y=.105):Pose=>({p,t,fov:28,shift:[x,y]}),BIR:V4=[0,0,0,1];
/** Taşlarını kendisi çizen stüdyo sahnesi. adet: en çok taş sayısı */
export abstract class Tasli extends StudyoSahne{protected moz!:ReturnType<Studyo['mozaik']>;abstract adet:number;kur(st:Studyo){this.moz=st.mozaik(this.adet)}ozel(s:State,v:number){this.s=s;taslariYaz(this.moz,this.taslar(s),v>.5)}update(s:State){this.s=s}}
/** Mozaik öbeğinin gölgesi ve 2B yedeği: gövdeyi taşlar çizer */
export const govde=(k:string,p:V3,h:V3,c:RGB,i=0):Par=>({k,t:'tas',p,h,c,yok:true,moz:i%3});
/** kat kat blok: her katta nx × nz taş, taş kenarı b. renk(k): renk ve tür (1 taş, 2 cam) */
export const blok=(o:Tas[],n:number,x:number,y:number,z:number,b:number,nx:number,nz:number,renk:(k:number)=>[RGB,number])=>{const M=nx*nz;for(let k=0;k<n-1e-6;k++){const c=k%M,e=Math.min(1,(n-k)/12+.02),[r,t]=renk(k);o.push({p:[x+(c%nx-(nx-1)/2)*b,y+(Math.floor(k/M)+.5)*b,z-(Math.floor(c/nx)-(nz-1)/2)*b],b:[b/2*e,b/2*e,b/2*e],q:BIR,c:r,t})}};
/** n taşlık bloğun gölge gövdesi */
export const blokG=(k:string,n:number,x:number,y:number,z:number,b:number,nx:number,nz:number,c:RGB,i=0):Par=>{const h=Math.max(n/(nx*nz)*b/2,.002);return govde(k,[x,y+h,z],[nx*b/2,h,nz*b/2],c,i)};
export const tek=(o:Tas[],p:V3,b:V3,c:RGB,t=1,q:V4=BIR)=>{if(b[0]>.0006)o.push({p,b,q,c,t})};
/** sıradaki taşın payı: p ilerledikçe d (0–1) sırasıyla */
export const sira=(p:number,d:number,y=.5)=>sm(clamp(p*(1+y)-d*y));
/** iki dönüşün çarpımı ve bir noktanın döndürülmesi */
export const carp=(a:V4,b:V4):V4=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
export const dondur=(q:V4,v:V3):V3=>{const [x,y,z,w]=q,a=2*(y*v[2]-z*v[1]),b=2*(z*v[0]-x*v[2]),c=2*(x*v[1]-y*v[0]);return [v[0]+w*a+y*c-z*b,v[1]+w*b+z*a-x*c,v[2]+w*c+x*b-y*a]};

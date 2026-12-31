import {Bars,N,type TileField} from '../tiles.ts';import {LIGHT,mix,ramp,hash,sm,lerp,clamp,type RGB} from '../theme.ts';import {FL,TAS,kar,halka,tug,kure,type Basit} from './ortak.ts';
/** Yeni sahnelerin ortak taş dili. Her işlev bir sonraki boş taşın numarasını döndürür. */
export type V=[number,number,number];
export const POS=(k=1)=>ramp(k),NEG=(k=1)=>ramp(k,false),GRI=(k=.3):RGB=>mix(LIGHT.tile,LIGHT.ink,k),VIO=():RGB=>[LIGHT.vio.r,LIGHT.vio.g,LIGHT.vio.b];
/** Yer ailesine göre başlangıç kamerası; uzaklığı ve kaymayı tools/kadraj.mjs düzeltir. */
export const cek=(yer:'sol'|'sag'|'ust'|'alt',n:number,h=1.3,yuk=3.6)=>{const s={sol:[.17,.1],sag:[-.17,.1],ust:[0,.05],alt:[0,.19]}[yer],X=[-3.4,2.2,-1.2,3.2];return Array.from({length:n},(_,i)=>[X[i%4],h+yuk*.62+(i%2)*.35,15,0,h,0,28,...s])};
/** i. taşın gelişi: d 0–1 sıralama */
export const gel=(p:number,d:number,yay=.6)=>sm(clamp((p*(1+yay)-d*yay)));
/** taban w×d, n taşlı kule; a(i) kurulma */
export function kule(f:TileField,n:number,adet:number,x:number,z:number,w:number,d:number,s:number,renk:(i:number)=>RGB,p:number,h=s,y0=0){for(let i=0;i<adet;i++,n++){const q=tug(i,w,d,s,h),a=gel(p,i/adet);f.set(n,x+q[0],y0+q[1]+(1-a)*.9,z+q[2],s*.93*a+.0004,h*.93*a+.0004,s*.93*a+.0004,renk(i))}return n}
/** m taşla örülen, yüksekliği serbest sütun */
export function sutun(f:TileField,n:number,x:number,z:number,w:number,d:number,kat:number,s:number,H:number,renk:(k:number)=>RGB,p:number,y0=0){const h=H/kat;for(let i=0;i<w*d*kat;i++,n++){const k=Math.floor(i/(w*d)),a=gel(p,k/kat);f.set(n,x+(i%w-(w-1)/2)*s,y0+(k+.5)*h*a+.002,z+(Math.floor(i/w)%d-(d-1)/2)*s,s*.94*Math.min(1,a*3)+.0004,h*.95*a+.0004,s*.94*Math.min(1,a*3)+.0004,renk(k))}return n}
export function kup(f:TileField,n:number,adet:number,c:V,R:number,renk:(i:number)=>RGB,a:number,b=3.1){const s=R*b/Math.sqrt(adet);for(let i=0;i<adet;i++,n++){const {d,q}=kure(i,adet);f.set(n,c[0]+d[0]*R*a,c[1]+d[1]*R*a,c[2]+d[2]*R*a,s*a+.0004,s*a+.0004,.02*a+.0004,renk(i),q[0],q[1],q[2],q[3])}return n}
/** iki nokta arasında ince taş çizgi */
export function cizgi(f:TileField,n:number,adet:number,a:V,b:V,k:number,renk:(u:number)=>RGB,p=1){const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L,uz=(b[2]-a[2])/L;/* x eksenini yöne çeviren dördey */const w=1+ux,l=Math.hypot(uz,uy,w)||1,q=w<1e-4?[0,1,0,0]:[0,-uz/l,uy/l,w/l];for(let i=0;i<adet;i++,n++){const u=(i+.5)/adet,g=clamp(p*1.15-u)*8>1?1:clamp(clamp(p*1.15-u)*8);f.set(n,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,L/adet*1.02*g+.0004,k*g+.0004,k*g+.0004,renk(u),q[0],q[1],q[2],q[3])}return n}
/** kart: w×h taşlı dik ya da yatık levha */
export function kart(f:TileField,n:number,w:number,h:number,s:number,c:V,renk:(x:number,y:number)=>RGB,a=1,yat=0){const sn=Math.sin(yat*1.5708),cs=Math.cos(yat*1.5708),q=-yat*.7854;for(let i=0;i<w*h;i++,n++){const x=i%w,y=Math.floor(i/w),v=((h-1)/2-y)*s;f.set(n,c[0]+(x-(w-1)/2)*s,c[1]+v*cs,c[2]-v*sn,s*.95*a+.0004,s*.95*a+.0004,s*.4*a+.0004,renk(x,y),Math.sin(q),0,0,Math.cos(q))}return n}
/** figür: gövde ve baş */
export function figur(f:TileField,n:number,adet:number,x:number,z:number,h:number,renk:RGB,a:number){const g=Math.round(adet*.62);for(let i=0;i<adet;i++,n++){if(i<g){const u=i/g,t=i*2.39996,R=h*lerp(.27,.11,Math.pow(u,.7));f.set(n,x+Math.cos(t)*R*a,h*.66*u*a+.02,z+Math.sin(t)*R*a,h*.085*a+.0004,h*.085*a+.0004,h*.085*a+.0004,renk)}else{const {d}=kure(i-g,adet-g),R=h*.17;f.set(n,x+d[0]*R*a,(h*.8+d[1]*R)*a+.02,z+d[2]*R*a,h*.075*a+.0004,h*.075*a+.0004,h*.075*a+.0004,renk)}}return n}
export const bit=(f:TileField,n:number,R=5.2,yas=.5)=>{if(n>N)throw Error('taş aşımı '+n);halka(f,n,R,yas)};
export const toplar=(S:Basit,n:number,g=.5)=>{const b=(S as any).b=new Bars(n,g,true);S.group.add(b.mesh);return b};export const TP=(S:Basit)=>(S as any).b as Bars;
export {FL,TAS,kar,hash,sm,lerp,clamp,N};
export function yigin(n:number,b:number,R:number,egim=.42){const o:[number,number,number][]=[];for(let k=0;o.length<n&&k<60;k++){const r=Math.max(b*1.2,R-k*b*egim),m=Math.ceil(r/b),a=k*.61,c=Math.cos(a),s=Math.sin(a),L:[number,number,number][]=[];for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++){const x=i*b,z=j*b;if(x*x+z*z<=r*r)L.push([x*c-z*s,b*(k+.5),x*s+z*c])}L.sort((p,q)=>p[0]**2+p[2]**2-q[0]**2-q[2]**2);o.push(...L)}return o.slice(0,n)}

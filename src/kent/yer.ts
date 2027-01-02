/** Kentin yerleşimi ve zaman çizgisi. Çizimden habersizdir: açılış, final ve sınamalar aynı sayıları kullanır.
 *  Barselona: Eixample, Gotik Mahalle ve Sagrada Família çevresinden 5.338 gerçek bina (Overture Maps, OpenStreetMap; ODbL). Yer, yön ve taban ölçüsü gerçektir; yükseklik = |ağırlık|.
 *  Hangi sayının hangi binaya düştüğü karışıktır; aradaki eşleme görseldir. */
import ALT from '../data/kent.json' with {type:'json'};import V from '../data/sehir.json' with {type:'json'};import {params} from '../model.ts';import {clamp,hash,lerp,sm} from '../mat.ts';import {uzak,type Girdi} from './maket.ts';
export const coz=(b:string)=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));const BN=new Int16Array(coz(ALT.bina).buffer);export const AR=coz(ALT.arazi),G=ALT.G,EX=ALT.EX,EY=ALT.EY;
/** metre → sahne */export const OL=5.6/EX;/** 1 metrenin dikey karşılığı: yükselti ve bina 2,1 kat abartılı */export const DIK=OL*2.1;export const YUK=150/255*DIK;
/** arazi yüksekliği (sahne birimi); x doğu, y kuzey, metre */
export const arazi=(x:number,y:number)=>{const u=clamp((x/EX+1)/2)*(G-1.001),v=clamp((y/EY+1)/2)*(G-1.001),a=Math.floor(u),b=Math.floor(v),p=u-a,q=v-b,f=(r:number,c:number)=>AR[r*G+c];return YUK*lerp(lerp(f(b,a),f(b,a+1),p),lerp(f(b+1,a),f(b+1,a+1),p),q)};
/** arazinin yüksekliği, sahne yerinden; kentin kenarında düze iner. Her şey bunun üstünde durur */
export const yerde=(x:number,z:number)=>{const X=x/OL,Y=-z/OL,u=(X/EX+1)/2*(G-1),v=(Y/EY+1)/2*(G-1),k=Math.min(u,G-1-u,v,G-1-v)/7;return k<=0?0:arazi(X,Y)*sm(clamp(k))};
const SAC=Array.from({length:BN.length/5},(_,i)=>i).sort((a,b)=>hash(a*7+2)-hash(b*7+2));
const KZ=new Set<number>();for(const n of ['b0.g1','b0.g2','b1.g1','b1.g2','gf']){const m=params.get(n);for(let i=0;i<m.rows*m.cols;i++)KZ.add(m.offset+i)}
export const spots=SAC.map((i,nn)=>{const [x,y,w,d,r]=BN.subarray(i*5,i*5+5),X=x/10,Y=y/10;return {x:X*OL,z:-Y*OL,w:w/10*OL*1.12,d:d/10*OL*1.12,r:r/1000,y:yerde(X*OL,-Y*OL),g:KZ.has(nn)}});
export const KN=spots.length;
/** bilinen yerler [ad, doğu, kuzey] (m) */
export const YERLER:[string,number,number][]=[['Sagrada Família',238,1231],['Casa Milà',-802,311],['Barri Gòtic',400,-930],['Arc de Triomf',764,-161],['Eixample',-250,330]];

/* ---- ilk taş ve halkalar ---- */
/** Dersi başlatan taş: Sagrada Família'nın bir sokak ötesinde, ağırlığı 0,23 */export const ILK=4583;
export const boy=(i:number)=>.022+Math.abs(params.values[i])*.38;
export const E0=spots[ILK];/** ilk taşa ızgara uzaklığı */export const izgara=(x:number,z:number)=>uzak(x-E0.x,z-E0.z);
/** maketi kuran hesabın girdisi */export const girdi=():Girdi=>{const tas=new Float32Array(KN*7);spots.forEach((p,i)=>tas.set([p.x,p.z,p.w,p.d,p.r,p.y,boy(i)],i*7));return {bina:V.bina,sur:V.sur,agac:V.agac,kule:V.kule,yol:V.yol,alan:V.alan,AR:AR.slice(),G,EX,EY,OL,DIK,YUK,tas,ILK}};
/** halka sayısı ve bir halkanın bir öncekine oranı */export const HALKA=16,ORAN=1.335;const C0=.105;
/** uzaklığın halkası (0–HALKA−1); kesirli hâli harita ve çevre bina için */export const halkaK=(c:number)=>clamp(Math.log(Math.max(c,1e-4)/C0)/Math.log(ORAN)+1,0,HALKA-1);export const halkaNo=(c:number)=>Math.ceil(halkaK(c)-1e-9);
/* ---- zaman ---- */
/** sözün anları (sn): tas “şu tek taşa”, otur “birazdan”, gel “işte geldiler”, yayil “yere yayılıp”, tani “tanıdınız mı” */
export type Anlar={tas:number;otur:number;gel:number;yayil:number;tani:number;son:number};
/** anlatıcısız açılış: 14 saniye */export const ACILIS:Anlar={tas:.5,otur:1.7,gel:3.6,yayil:6.6,tani:10.9,son:14};
/** anlatıcının işaretlerinden (kapak.1) açılışın anları */
export const sozdenAnlar=(n:number[][]):Anlar=>{const a=(v:number)=>n.find(q=>Math.abs(q[1]-v)<1e-6)?.[0],[tas,otur,gel,yayil,tani]=[.04,.12,.36,.42,.88].map(a);return [tas,otur,gel,yayil,tani].some(x=>x===undefined)?ACILIS:{tas:tas!,otur:otur!,gel:gel!,yayil:yayil!,tani:tani!,son:tani!+3.1}};
/** ilk taşın yerine oturması (sn) */export const OTURMA=1.25;
/** k. halkanın yere değdiği an: eşit aralıklı vuruşlar */
export const vurus=(k:number,A:Anlar)=>lerp(A.gel+1.0,A.tani-.45,k/(HALKA-1));
/** k. halkanın inişi ne sürer: yakındaki ağır, uzaktaki hafif */export const inis=(k:number)=>lerp(1.15,.62,k/(HALKA-1));
/* ---- final ---- */
/** soz: “başladığımız yere döndük”, siz: “ama siz aynı değilsiniz” */export type Donus={nefes:number;coz:number;ilk:number;son:number;son2:number;otur:number;/** anlatımın başlama payı */soz:number};
/** anlatım başlamadan geçen süre (sn): bir nefes sessizlik, sonra hareket, sonra söz */export const SOZ=3.0;
export const DONUS:Donus={nefes:1.0,coz:1.0,ilk:4.4,son:9.9,otur:11.6,son2:13.2,soz:SOZ};
export const sozdenDonus=(n:number[][]):Donus=>{const s=n.find(q=>Math.abs(q[1]-.9)<1e-6)?.[0];if(s===undefined)return DONUS;const otur=SOZ+s+.5;return {...DONUS,son:otur-1.7,otur,son2:otur+1.6}};
/** dönüşte halkalar dıştan içe kapanır */export const vurusD=(k:number,A:Donus)=>lerp(A.son,A.ilk,k/(HALKA-1));
/** dönüşte halkanın taşları yerinden ne zaman kalkar */export const kalkisD=(k:number,A:Donus)=>lerp(A.coz+1.5,A.coz,k/(HALKA-1));

/* ---- kamera ---- */
export type Poz={p:[number,number,number];t:[number,number,number];fov:number;shift:[number,number]};
const DER=Math.PI/180,kur=(t:number[],D:number,az:number,yk:number,fov:number,shift:[number,number]):Poz=>({t:t as any,p:[t[0]+D*Math.sin(az*DER)*Math.cos(yk*DER),t[1]+D*Math.sin(yk*DER),t[2]+D*Math.cos(az*DER)*Math.cos(yk*DER)],fov,shift});
/** ağır başlayan, sonuna dek eğilen tek süzülüş: duran kentte kamera çok yavaş kayar */const suz=(s:number)=>s<=0?0:s*s/(s+4);
const h1=()=>boy(ILK);
/** Açılış: tek taşın yanından bütün kente, tek eğri. Uzaklık katlanarak büyür: her an aynı oranda geri çekilir. dur: hareket bittikten sonra geçen süre */
export const kameraAcilis=(t:number,A:Anlar,dur=0):Poz=>{const u=sm(clamp((t-(A.otur+OTURMA*.72))/(A.tani-A.otur-OTURMA*.72))),D0=.62,D1=16.2,D=D0*(D1/D0)**u,w=(D-D0)/(D1-D0),q=suz(dur),T=[lerp(E0.x,0,w),lerp(E0.y+h1()*.42,.1,w),lerp(E0.z,-.15,w)];return kur(T,D*(1-.0022*q),lerp(12,-24.5,u)+.22*q,lerp(17,37,u),27,[lerp(0,.262,u),lerp(.02,-.078,u)])};
/** dönüşün yolu 0–1 */const donU=(t:number,A:Donus)=>sm(clamp((t-A.nefes*.6)/(A.son2-A.nefes*.6)));
/** kamera yüksekliği (derece): yolun ortasında tam tepededir, kent bir plan gibi görünür */const TEPE=.43,donYk=(u:number,y0:number)=>{const k=u<TEPE?sm(clamp(u/TEPE)):1-sm(clamp((u-TEPE)/(1-TEPE)));return lerp(u<TEPE?y0:SON.yk,86,k)};
/** plan görünüşünün payı: kamera tepedeyken 1 */export const planPay=(t:number,A:Donus)=>sm(clamp((donYk(donU(t,A),6)-58)/22));
/** Dönüş: müziğin kamerasından tepeye yükselir, kente iner, ilk taşın yanında durur */
export const kameraDonus=(t:number,A:Donus,dur=0,P0?:Poz):Poz=>{const u=donU(t,A),q=suz(dur),a=P0?[P0.p[0]-P0.t[0],P0.p[1]-P0.t[1],P0.p[2]-P0.t[2]]:[.4,1.4,14.2],Da=Math.hypot(...a),D1=SON.D,w=u**2.3,D=Math.exp(lerp(Math.log(Da),Math.log(D1),w))*(1+.10*Math.sin(Math.PI*u)),b=(D-D1)/(Da-D1),t0=P0?.t??[0,1.5,0],az0=Math.atan2(a[0],a[2])/DER,yk0=Math.asin(a[1]/Da)/DER,g=clamp(1-b),k=sm(clamp((u-.36)/.64)),T=[lerp(t0[0],E0.x,g),lerp(t0[1],E0.y+h1()*.9,sm(clamp(u*1.7))*.6+.4*g),lerp(t0[2],E0.z,g)];return kur(T,D*(1-.002*q),lerp(az0,SON.az,k)+.16*q,donYk(u,yk0),lerp(P0?.fov??28,SON.fov,u),[lerp(P0?.shift[0]??0,SON.s[0],u),lerp(P0?.shift[1]??.012,SON.s[1],u)])};
/** son karenin yönü, yüksekliği ve kadrajı */export const SON={az:-104,yk:18,D:1.56,fov:30,s:[.235,-.175] as [number,number]};

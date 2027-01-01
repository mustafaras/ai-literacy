import * as T from 'three';import {TEMA,temada,clamp,lerp,sm} from '../theme.ts';
/** Arka plan: oluklu camdan süzülen stüdyo ışığı. Geniş, yumuşak kuşaklar zemine ve arka duvara düşer, çok yavaş akar; kenarlarında ince bir renk ayrışması vardır.
 *  Yalnız fonun ve zeminin rengine dokunur: gölge, ışık haritası ve yansıyan ortam değişmez. Her değer ders saatinin ve adımın işlevidir: aynı an, aynı kare. */
export const AU={/** güç 0: kapalı */uIg:{value:0},/** kuşakların iki evresi, dalgası ve açıklık */uIf:{value:new T.Vector4(0,0,0,1)},/** aydınlanan ve sönen yer: doğrusal ışıma farkı */uIa:{value:new T.Vector3()},uIs:{value:new T.Vector3()},/** nesnede: aydınlık payı, gölge payı, kenar ışığı, cam yoğunluğu */uIn:{value:new T.Vector4(.1,.06,0,1.2)},/** gölge yüzün tonu */uSog:{value:new T.Vector3(1,1,1)},/** formülle birlikte parlayan renkler: bakır, petrol, menekşe (0–1) */uVur:{value:new T.Vector3()}};
/** Nesnenin ışığı temaya göre: [aydınlık, gölge, kenar, cam] ve gölge yüzün tonu */
const NESNE:Record<string,{n:[number,number,number,number];s:[number,number,number]}>={'Açık':{n:[.13,.11,0,1.30],s:[.68,.745,.83]},'Koyu':{n:[.38,.17,1.5,1.25],s:[1,1,1]},'Zümrüt':{n:[.36,.17,1.3,1.25],s:[1,1,1]}};
temada(()=>{const q=NESNE[TEMA.ad];AU.uIn.value.set(...q.n);AU.uSog.value.set(...q.s)});
/** [ışık, gölge]. Açık temada ikisi de nötr incidir: sıcak ton zemini toz bulutuna çevirir */
const RENK:Record<string,{a:[number,number,number][];s:[number,number,number]}>={
 'Açık':{a:[[.138,.150,.144],[.130,.149,.158]],s:[-.090,-.085,-.074]},
 'Koyu':{a:[[.0300,.0305,.0345],[.0225,.0300,.0410]],s:[-.0060,-.0062,-.0066]},
 'Zümrüt':{a:[[.0250,.0400,.0290],[.0150,.0385,.0335]],s:[-.0030,-.0080,-.0062]}};
/** Bölümün tonu: 0 ilk renk, 1 ikinci renk */const TON=[.2,.45,.8,.1,.5,.7,.9,.3,.62];
const P2=Math.PI*2;
export type Durum={t:number;guc:number;bolum:number;onceki:number;gecis:number;/** dersin açıklığı 0–1: ilk adımda dar, sonuçta geniş */ac:number;/** sahne geçişi sürüyor: ışık hafifçe kabarır */kab:number};
/** Adımın hedef açıklığı */
export const aciklik=(k:number,n:number,b:number)=>{const a=(i:number)=>i<0?.15:.25+.75*Math.pow((i+1)/n,1.2);return lerp(a(k-1),a(k),sm(clamp(b)))};
export function atmosfer(s:Durum){const g=s.guc;AU.uIg.value=g>.002?g:0;if(!AU.uIg.value)return;const C=RENK[TEMA.ad],w=lerp(TON[s.onceki]??.5,TON[s.bolum]??.5,sm(s.gecis)),p=g*(.62+.38*s.ac)*(1+.22*s.kab),k=(i:number)=>lerp(C.a[0][i],C.a[1][i],w)*p;
 AU.uIf.value.set(P2*(s.t/36%1),P2*(s.t/27%1),P2*(s.t/40%1),5.2+5.2*s.ac);AU.uIa.value.set(k(0),k(1),k(2));AU.uIs.value.set(C.s[0]*g,C.s[1]*g,C.s[2]*g)}

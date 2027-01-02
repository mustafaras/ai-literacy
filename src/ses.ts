/** Anlatıcı: ses ana saattir. Her adımın animasyonu, konuşmadaki sözcük noktalarına (n) göre ilerler; söz bitince sunum kendiliğinden geçer.
 *  Metin: anlati/*.txt · ses: src/ses/<erkek|kadin>/<bölüm>.json (zamanlar) ve .mp3 (parçalar art arda); üretimi tools/ses_uret.py, tools/ses_hizala.py. Yalnız Türkçe. */
export type Parca={/** süre (sn) */t:number;/** [ses anı, animasyon ilerlemesi] */n:number[][];/** mp3 dosyasındaki yeri: başlangıç, uzunluk (bayt) */y:[number,number]};
/** Anlatıcı sesleri; ilki varsayılandır. İkisi de yapay sestir. */
export type SesAd='erkek'|'kadin';export const SESLER:SesAd[]=['erkek','kadin'];
export const PARCA:Record<string,Parca>={};const VERI:Uint8Array[]=[],BOL:Record<string,number>={};
/** Bölüm dosyaları. Anlatıcılı tek dosyada <script id="ses-…"> içinde gömülüdür (tools/paketle.mjs); sitede istenince iner. */
export const DOSYA=['1-temeller','2-ogrenme','3-dil-modeli','4-riskler','5-model-secmek','kurulum','6-araclar','7-belediye','8-ileri'];
/** gömülüyse sayfadan, değilse yanındaki ses klasöründen okur */
export const kaynak=async<T,>(ad:string):Promise<T>=>{const g=document.getElementById('ses-'+ad);if(g)return JSON.parse(g.textContent!);const r=await fetch(`ses/${ad}.json`);if(!r.ok)throw Error('ses '+r.status);return r.json()};
const coz=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
/** Bölümün zamanları ve sesi: gömülü dosyada tek betik, sitede iki dosya */
const bolumSes=async(ses:SesAd,ad:string):Promise<{d:Record<string,Parca>;b:Uint8Array}>=>{const g=document.getElementById(`ses-${ses}-${ad}`);if(g){const x=JSON.parse(g.textContent!);return {d:x.d,b:coz(x.b)}}const [a,b]=await Promise.all(['json','mp3'].map(u=>fetch(`ses/${ses}/${ad}.${u}`)));if(!a.ok||!b.ok)throw Error('ses '+a.status+' '+b.status);return {d:await a.json(),b:new Uint8Array(await b.arrayBuffer())}};
let secili:SesAd='erkek',durum:(Promise<void>|undefined)[]=[],hazir:boolean[]=[];
const yukle=(b:number)=>{const ses=secili;return durum[b]??=bolumSes(ses,DOSYA[b]).then(x=>{if(ses!==secili)return;for(const k in x.d)BOL[k]=b;Object.assign(PARCA,x.d);VERI[b]=x.b;hazir[b]=true})};
const SESSIZ='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
/** Animasyon doğal hızının en çok bu katına çıkar */const TAVAN=1.9;/** sözden önceki en uzun nefes (sn) */const NEFES=1.4;
/** Söz işaretine yetişemeyecek adımda sahne önce başlar, anlatıcı bu kadar sonra girer (sn) */
export const nefes=(p:Parca,dogal:number)=>Math.min(NEFES,Math.max(0,...p.n.filter(b=>b[1]<1).map(b=>b[1]*dogal/TAVAN-b[0])));
/** [an, ilerleme] noktaları; an, nefes dahil adımın başından sayılır. dogal = adımın doğal süresi (sn). Sıkışık yerde hareket öne alınır, yine yetişmezse en kısa sürede yetişir. */
export const noktalar=(p:Parca,dogal:number):number[][]=>{const e=nefes(p,dogal),h=TAVAN/dogal,N=p.n.filter(b=>b[1]<1).map(b=>[b[0]+e,b[1]]),son=(p.n.find(b=>b[1]>=1)?.[0]??Math.max(p.t*.92,(N.at(-1)?.[0]??0)+.01-e))+e,H=[...N,[son,1]];for(let i=H.length-2;i>=0;i--)H[i][1]=Math.max(H[i][1],H[i+1][1]-(H[i+1][0]-H[i][0])*h);const Q=[[0,0]];for(const [t,v] of H){const [a,b]=Q.at(-1)!;Q.push([Math.max(t,a+(v-b)/h),v])}return Q};
/** Konuşmanın t anında animasyon nerede olmalı (0–1) */
export const ilerleme=(Q:number[][],t:number)=>{let a=Q[0];for(const b of Q.slice(1)){if(t<b[0])return a[1]+(b[1]-a[1])*Math.max(0,(t-a[0])/Math.max(.01,b[0]-a[0]));a=b}return 1};
/** Zamanı sözün işaretleriyle değil saniyeyle yürüyen adımlar: [sözden önceki süre, görüntünün bittiği an] */export const DUZ:Record<string,()=>[number,number]>={};
export class Anlatici{
  on=false;/** çalan parça */k='';private a=new Audio();private url='';private bos=0;private ara=0;private Q:number[][]=[[0,0]];private e=0;private once=0;
  /** Sesi değiştirir; konuşuyorsa bulunulan adımı yeni sesle baştan söyler. */
  get ses(){return secili}
  sec(a:SesAd){if(a===secili)return;secili=a;durum=[];hazir=[];for(const k in PARCA)delete PARCA[k];this.k='';this.a.pause()}
  private bitince:()=>void;private kapaninca:()=>void;
  constructor(bitince:()=>void,kapaninca:()=>void){this.bitince=bitince;this.kapaninca=kapaninca;this.a.preload='auto'}
  /** tıklama anında çağrılmalı: tarayıcı sesi yalnız kullanıcı isteğiyle açar */
  ac(){this.on=true;this.k='';this.bos=0;this.a.src=SESSIZ;void this.a.play().catch(()=>{})}
  private hata(){if(!this.on)return;this.eksik=true;this.kapat();this.eksik=false}/** ses dosyası bulunamadı */eksik=false;
  kapat(){if(!this.on)return;this.on=false;this.k='';this.a.pause();this.kapaninca()}
  /** 0–1 */duzey(v:number){this.a.volume=v}
  /** Durdurunca ses hemen susar: gizli sekmede çizim döngüsü çalışmaz, susturmayı ona bırakamayız. Sürdürünce kare() kaldığı yerden çalar */
  sus(){if(!this.a.paused)this.a.pause()}
  /** şu anda konuşuyor mu */get konusuyor(){return this.on&&!this.a.paused&&!this.a.ended&&this.k!=='…'}
  get an(){return this.a.currentTime}
  /** Her karede: k = ekrandaki adım. Dönen değer animasyonun olması gereken yer; null = ses yok. */
  kare(k:string,b:number,dt:number,durdu:boolean,oturdu:boolean,dogal:number):number|null{if(!this.on)return null;if(!hazir[b]){if(this.k!=='…'){this.k='…';this.a.pause()}yukle(b).catch(()=>{durum[b]=undefined;this.hata()});return 0}/* sonraki bölüm önceden iner */if(b<DOSYA.length-1&&!durum[b+1])yukle(b+1).catch(()=>{durum[b+1]=undefined});const p=PARCA[k];
    if(k!==this.k){this.k=k;this.ara=0;this.a.pause();if(!p){this.bos=0;return null}this.bos=0;if(this.url)URL.revokeObjectURL(this.url);this.url=URL.createObjectURL(new Blob([VERI[BOL[k]].slice(p.y[0],p.y[0]+p.y[1])],{type:'audio/mpeg'}));this.a.src=this.url;this.Q=noktalar(p,dogal);this.e=nefes(p,dogal);this.once=0}{const z=DUZ[k]?.();if(z&&p){this.e=z[0];this.Q=[[0,0],[z[1],1]]}}
    if(!p){/* bu adımın sesi yok: anlatım burada biter */this.bos+=dt;if(this.bos>.6)this.kapat();return null}
    if(durdu){if(!this.a.paused)this.a.pause();return null}
    if(this.a.ended){if(oturdu&&(this.ara+=dt)>(k.endsWith('.s')?.15:/* bilim sayfası: formüle bakacak kadar bekler */k.endsWith('.b')?1.8:.55)){this.ara=-1e9;this.bitince()}return 1}
    if(this.once<this.e){this.once+=dt;return ilerleme(this.Q,this.once)}if(this.a.paused)void this.a.play().catch(()=>this.kapat());return ilerleme(this.Q,this.e+this.a.currentTime)}
}

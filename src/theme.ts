import {Color} from 'three';
const c=(h:string)=>new Color(h);
/** Üç tema: renkler mustafaras.github.io (assets/css/main.css) ile aynıdır; malzeme ve ışık burada belirlenir. */
export type TemaAd='acik'|'koyu'|'forge';
type Tema={ad:string;bg:string;tile:string;tas2:string;pos:string;neg:string;ink:string;vio:string;ap:string;an:string;gunes:string;gunesI:number;gok:string;yer:string;gokI:number;dolgu:number;env:number;golge:number;golgeR:string;havuz:string;havuzO:number;parla:number;bloom:number;ao:string;gren:number;bulanik:number;puruz:number;metal:string;demir:string;tahta:string;kagit:string;cam:string;camO:number;/** kenar tanımı: taşın göze eğik yüzü koyulaşır (açık tema) ya da ışır (koyu temalar) */kenar:number;/** temas gölgesi: dar ve geniş halkanın gücü */temas:[number,number];zp:string;zn:string;cim:[string,string]};
export const TEMALAR:Record<TemaAd,Tema>={
 acik:{ad:'Açık',bg:'#d9d4c8',tile:'#fdfcf9',tas2:'#ccd1d6',pos:'#a04a2a',neg:'#1f5f79',ink:'#0f1419',vio:'#5b4fa8',ap:'#dbc3a2',an:'#a3c3d0',gunes:'#fff0dc',gunesI:2.7,gok:'#ffffff',yer:'#b5ada0',gokI:.55,dolgu:.35,env:.52,golge:.40,golgeR:'#1a222b',havuz:'#d9d4c8',havuzO:0,parla:0,bloom:0,ao:'#2a3743',gren:.0048,bulanik:.55,puruz:.86,metal:'#b9914f',demir:'#2a4a5a',tahta:'#b99a78',kagit:'#ffffff',cam:'#7fa9bd',camO:.2,kenar:-.42,temas:[1.45,1.5],zp:'#b7bfc6',zn:'#a8b7c1',cim:['#c0d0bd','#84a38c']},
 koyu:{ad:'Koyu',bg:'#07090d',tile:'#2a303a',tas2:'#3c4450',pos:'#d2835a',neg:'#69aec7',ink:'#eef1f4',vio:'#a79be0',ap:'#6a5036',an:'#30586a',gunes:'#ffe4c6',gunesI:2.7,gok:'#8d95b5',yer:'#15151e',gokI:.30,dolgu:1.75,env:.85,golge:.55,golgeR:'#000000',havuz:'#141820',havuzO:.62,parla:.05,bloom:.22,ao:'#000000',gren:.0048,bulanik:.8,puruz:.55,metal:'#cda566',demir:'#56707c',tahta:'#6d5140',kagit:'#475060',cam:'#9fd0e2',camO:.14,kenar:.58,temas:[1,0],zp:'#3d4654',zn:'#2c3a4a',cim:['#1d3a34','#4a8f78']},
 forge:{ad:'Zümrüt',bg:'#08201a',tile:'#3a4440',tas2:'#454f4a',pos:'#dfae58',neg:'#7fd0c4',ink:'#edf3ef',vio:'#b9bfe0',ap:'#766342',an:'#3e7261',gunes:'#ffd9a8',gunesI:2.35,gok:'#9fc0a8',yer:'#0a1a12',gokI:.34,dolgu:1.45,env:.8,golge:.55,golgeR:'#000000',havuz:'#14332a',havuzO:.62,parla:.04,bloom:.18,ao:'#020a06',gren:.0048,bulanik:.7,puruz:.8,metal:'#d6ab62',demir:'#5f8a72',tahta:'#7a5a3a',kagit:'#58705f',cam:'#a9dcc8',camO:.14,kenar:.46,temas:[1,0],zp:'#37655a',zn:'#2b5a4f',cim:['#3c6b45','#86b878']}};
export const TEMA_SIRA:TemaAd[]=['acik','koyu','forge'];
/** Etkin tema. LIGHT ve DARK nesneleri yerinde güncellenir; sahneler yeniden kurulmaz. */
export let TEMA:Tema=TEMALAR.acik;export let temaAd:TemaAd='acik';
const pal=()=>({bg:c('#fff'),tile:c('#fff'),pos:c('#fff'),neg:c('#fff'),ink:c('#fff'),vio:c('#fff')});
/** Anlam kodu: bakır = pozitif / etkin, petrol = negatif, kemik = nötr, menekşe = insan kararı. DARK, kara kutu ailesinin taş grisi tonudur. */
export const LIGHT=pal(),DARK=pal();const MID={p:c('#fff'),n:c('#fff')};
const dinler:(()=>void)[]=[];const boya=()=>{for(const [P,t] of [[LIGHT,TEMA.tile],[DARK,TEMA.tas2]] as const){P.bg.set(TEMA.bg);P.tile.set(t);P.pos.set(TEMA.pos);P.neg.set(TEMA.neg);P.ink.set(TEMA.ink);P.vio.set(TEMA.vio)}MID.p.set(TEMA.ap);MID.n.set(TEMA.an)};boya();
/** Tema değişince çağrılır; kaydolurken bir kez hemen çalışır. */
export const temada=(f:()=>void)=>{dinler.push(f);f()};
export const temaUygula=(a:TemaAd)=>{temaAd=a;TEMA=TEMALAR[a];boya();for(const f of dinler)f()};
/** Temayla birlikte yerinde yenilenen sabit renk. */
export const canli=(f:()=>RGB):RGB=>{const o:RGB=[0,0,0];temada(()=>{const v=f();o[0]=v[0];o[1]=v[1];o[2]=v[2]});return o};
/** Dolgu ışığı: bölümler arasında yalnız sezilecek kadar değişen soğuk beyaz */
export const IKLIM=['#d8e4f0','#d8e4f0','#d3e6ee','#e3e2ec','#dcdff2','#e6e2da','#d3e4f2','#d8eae6','#e2e4f0'].map(c);
export type RGB=[number,number,number];
export const mix=(a:Color,b:Color,t:number):RGB=>[a.r+(b.r-a.r)*t,a.g+(b.g-a.g)*t,a.b+(b.b-a.b)*t];
/** kemik → kum → bakır / kemik → adaçayı → petrol: ara tonlar pembeleşmez */
export const ramp=(t:number,pos=true,th=LIGHT):RGB=>{const m=pos?MID.p:MID.n,e=pos?th.pos:th.neg;return t<.45?mix(th.tile,m,t/.45):mix(m,e,(t-.45)/.55)};
export const signed=(v:number,max:number,th=LIGHT,floor=0):RGB=>ramp(Math.min(1,floor+(1-floor)*Math.pow(Math.min(1,Math.abs(v)/max),.85)),v>=0,th);
export const clamp=(x:number,a=0,b=1)=>x<a?a:x>b?b:x;
export const sm=(x:number)=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)};
export const span=(x:number,a:number,b:number)=>sm((x-a)/(b-a));
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/** tekrarlanabilir karma (0..1) */
export const hash=(i:number)=>{let x=Math.imul(i^0x9e3779b9,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);return ((x^x>>>16)>>>0)/4294967296};
export const tr=(v:number,d=2)=>(Math.abs(v)<.5*10**-d?0:v).toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
/** Kor: ışıldayan küçük parçalar */
export const EMBER:RGB=canli(()=>[LIGHT.pos.r,LIGHT.pos.g,LIGHT.pos.b]);
/** Kemanın doğal malzemeleri: ağaç, vernik, abanoz, kemik, çelik. Nesnenin kendi rengidir, temayla değişmez. */
export const KEMAN_RENK={arka:'#8a3b17',on:'#a9501d',arkaIsik:'#c0662c',onIsik:'#d98a3e',bal:'#bd6a2b',kenar:'#4a1708',golge:'#3a1005',fileto:'#1c0a05',filetoIsik:'#d9a566',delik:'#0b0504',yanlik:'#8a3a17',sap:'#a85a28',abanoz:'#15110f',kemik:'#e6d3ab',celik:'#d9d6cf',kil:'#f1eadb',cubuk:'#4b1c0d',duz:'#ffffff'};

/** Üç dil. Kaynak dil Türkçedir: hesap, içerik ve sahneler Türkçe üretir; metin ekrana yazılırken burada çevrilir.
 *  Sözlük: src/dil/ceviri.json → [Türkçe, İngilizce, Almanca]. Eksik metin `?eksik` ile toplanır (tools/dil.mjs). */
import SOZ from './dil/ceviri.json' with {type:'json'};
export type Dil='tr'|'en'|'de';export const DILLER:Dil[]=['tr','en','de'];
const tarayici=typeof location!=='undefined',qs=tarayici?new URLSearchParams(location.search):new URLSearchParams();
const sec=():Dil=>{let k:string|null=null;try{k=tarayici?localStorage.getItem('genesis-dil'):null}catch{/* depolama kapalı olabilir */}const a=qs.get('dil');return DILLER.includes(a as Dil)?a as Dil:DILLER.includes(k as Dil)?k as Dil:'tr'};
export const DIL:Dil=sec();const J=DIL==='en'?1:2,M=new Map<string,string>(DIL==='tr'?[]:(SOZ as string[][]).map(x=>[x[0],x[J]]));
const EKSIK:Set<string>|null=qs.has('eksik')?((window as any).eksik=new Set<string>()):null;
/** Sayı yazımı: %47,5 ve 1.250 → 47.5% ve 1,250 (İngilizce); 47,5 % (Almanca) */
export const sayi=(s:string,d:Dil=DIL)=>{if(d==='tr')return s;let o=s;if(d==='en')o=o.replace(/(?<![\d.,])\d{1,3}(?:\.\d{3})+(?![\d.])|(?<![\d.])\d+,\d+(?![,\d])/g,m=>/\./.test(m)?m.replaceAll('.',','):m.replace(',','.'));return o.replace(/%(\d+(?:[.,]\d+)*)/g,(_,n)=>n+(d==='de'?' %':'%'))};
const HARF=/[a-zçğıöşü]{2}/i;
/** Düz metin; baştaki ve sondaki boşluk korunur */
export const C=(s:string):string=>{if(DIL==='tr'||!s)return s;const t=s.trim();if(!t)return s;const v=M.get(t);if(v===undefined){if(HARF.test(t))EKSIK?.add(t);return sayi(s)}return s.replace(t,()=>v)};
/** HTML: yalnız etiketlerin arasındaki metin ile yazılan metin (data-m) ve okunur adlar */
export const H=(h:string):string=>DIL==='tr'?h:h.replace(/(<\/?[a-z](?:"[^"]*"|'[^']*'|[^'">])*>|<!--.*?-->)|((?:[^<]|<(?![\/a-z!]))+)/g,(_,e,t)=>e?e.replace(/(data-m|aria-label)=(["'])(.*?)\2/g,(_m:string,a:string,q:string,v:string)=>`${a}=${q}${C(v)}${q}`):C(t));
/** TeX: sözcükler sözlükten, sayılar dilin yazımıyla */
export const X=(t:string):string=>{if(DIL==='tr')return t;let o=t.replace(/\\(text|mathrm)\{([^{}]*)\}/g,(_,k,v)=>`\\${k}{${C(v)}}`);if(DIL==='en')o=o.replaceAll('{,}','.');return o.replace(/\\%(\d+(?:(?:\{,\}|\.)\d+)?)/g,(_,n)=>DIL==='de'?n+'\\,\\%':n+'\\%')};
/** İç içe nesnelerdeki bütün metinler; yol ve formül alanlarına dokunmaz */
const GEC=new Set(['id','yer','folyo','source','objective','concept']);
export const cev=<T,>(v:T,k=''):T=>{if(DIL==='tr'||GEC.has(k))return v;if(typeof v==='string')return (k==='tex'?X(v):/^https?:/.test(v)?v:C(v)) as T;if(Array.isArray(v))return v.map(x=>cev(x,k)) as T;if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([a,b])=>[a,cev(b,a)])) as T;return v};
/** Formül sembolü listesi [TeX, açıklama] */
export const sembol=(S:[string,string][]):[string,string][]=>S.map(([t,a])=>[X(t),C(a)]);

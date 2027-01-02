/** Deney katmanı: yeni sahnelerin kullandığı bütün sayılar burada hesaplanır; sahne, formül ve anlatım aynı değeri okur. */
import iz from './data/egitim-izi.json' with {type:'json'};import gen from './data/genelleme.json' with {type:'json'};import mud from './data/mudahale.json' with {type:'json'};
import {model} from './model.ts';import {hash} from './theme.ts';import {hopfield,corruption,memories,atlasForward} from './data/sinir.mjs';import {mseTrace,outputBiasTrace,mlpMetric} from './data/ogrenme.mjs';import {decisionData} from './data/karar.mjs';import {interventionData} from './data/mudahale.mjs';import {moe,cacheDemo,quantize,rag,multimodal,diffusion} from './data/modern.mjs';
const ac=(b:string,k:number)=>{const s=atob(b),n=s.length/2,o=new Float32Array(n);for(let i=0;i<n;i++){let v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(v>32767)v-=65536;o[i]=v/k}return o};
/* Kural / öğrenme: iki kümeyi ayıran lojistik sınıflandırıcı, 5.338 sentetik nokta, gerçek gradyan inişi */
const gauss=(i:number)=>Math.sqrt(-2*Math.log(hash(i*2+11)+1e-9))*Math.cos(6.28318*hash(i*2+12));
export const AYRIM=(()=>{const n=5338,x=new Float32Array(n),y=new Float32Array(n),c=new Uint8Array(n);for(let i=0;i<n;i++){c[i]=i%2;const s=c[i]?1:-1;x[i]=s*1.35+gauss(i)*1.0;y[i]=s*.75+gauss(i+9000)*.95}
  let a=-.9,b=1.3,d=0;const path=[[a,b,d]];for(let k=0;k<60;k++){let ga=0,gb=0,gd=0;for(let i=0;i<n;i++){const e=1/(1+Math.exp(-(a*x[i]+b*y[i]+d)))-c[i];ga+=e*x[i];gb+=e*y[i];gd+=e}a-=1.6*ga/n;b-=1.6*gb/n;d-=1.6*gd/n;path.push([a,b,d])}
  const ok=(w:number[])=>{let k=0;for(let i=0;i<n;i++)k+=+((w[0]*x[i]+w[1]*y[i]+w[2]>0)===!!c[i]);return k/n};const yanlis=Array.from({length:n},(_,i)=>(a*x[i]+b*y[i]+d>0)!==!!c[i]);return {x,y,c,path,ilk:ok(path[0]),son:ok(path.at(-1)!),yanlis}})();
export const AG=atlasForward() as {dims:number[];layers:number[][];weights:number[][][]};
export const HOP=hopfield() as any;export const BOZUK=corruption as number[],HATIRA=memories as number[][];
export const ADIM=mseTrace(8) as any[];
export const IZ={adim:iz.adim,kayip:iz.kayip,p:iz.p,egri:iz.egri as number[][],w:iz.agirlik.map(s=>ac(s,iz.olcekW)),g:ac(iz.gradyan,iz.olcekG),gMax:iz.gradyanMax,ornek:iz.ornekKaybi};
export const GERI=gen.back;export const GEN=gen as any;
export const mlp=(m:any,x:number,y:number)=>{const W=m.weights;let z=W.b2;for(let j=0;j<W.b1.length;j++)z+=W.w2[j]*Math.tanh(W.b1[j]+x*W.w1[0][j]+y*W.w1[1][j]);return z};
export const UYAR=outputBiasTrace(model,gen.good,gen.hot,gen.cold) as any;export const MLPOLC=mlpMetric;
export const KARAR=decisionData(model) as any;export const MUD=interventionData(model,{protocol:mud.protocol,pca:mud.pca}) as any;
export const UZMAN=moe() as any,ONBELLEK=cacheDemo(model) as any[],DAYANAK=rag() as any,DAYANAKSIZ=rag('otopark ücreti ne kadar') as any,COKKIP=multimodal() as any,DIFUZYON=diffusion() as any;
export const nicem=(v:Float32Array,bits:number)=>quantize([Array.from(v)],bits) as any;
/** Sözcük tablosunun ilk üç ana bileşeni (kuvvet yinelemesi) */
export const GOMME=(()=>{const E=model.weights.E as number[][],n=E.length,d=16,mu=Array.from({length:d},(_,j)=>E.reduce((a,r)=>a+r[j],0)/n),X=E.map(r=>r.map((v,j)=>v-mu[j]));const B:number[][]=[],lam:number[]=[];for(let k=0;k<3;k++){let v=Array.from({length:d},(_,j)=>Math.sin(j*1.7+k+1));for(let t=0;t<400;t++){for(const b of B){const c=b.reduce((a,x,i)=>a+x*v[i],0);v=v.map((x,i)=>x-c*b[i])}const p=X.map(r=>r.reduce((a,x,i)=>a+x*v[i],0));v=v.map((_,j)=>X.reduce((a,r,i)=>a+r[j]*p[i],0));const m=Math.hypot(...v);lam[k]=m;v=v.map(x=>x/m)}B.push(v)}
  const tot=X.flat().reduce((a,x)=>a+x*x,0);return {xyz:X.map(r=>B.map(b=>b.reduce((a,x,i)=>a+x*r[i],0))),oran:lam.reduce((a,x)=>a+x,0)/tot}})();
/* ---- Riskler: kurgu sayımlar. Önyargı sahnesinde modelin tahmini (k+1)/(n+2); dalkavuklukta ham pay k/n ---- */
export const kestir=(k:number,n:number)=>(k+1)/(n+2);
export const ONYARGI={n:20,egri:[16,4],denk:[10,10]};export const YAG={n:12,k:[2,10,1]};
/* ---- Modeller: 27.12.2026'da resmî fiyat sayfalarından okundu (USD / 1 milyon token, standart, kısa bağlam) ---- */
export const TARIH='27.12.2026';
export const FIYAT:[string,string,number,number][]=[['GPT-6 Luna','Haiku 5.5*',.1,.5],['Gemini 3.5','Flash-Lite',.3,2.5],['GPT-6.1','Terra',1,5],['Gemini','Helium, 4 Hydrogen',1.5,7.5],['GPT-6.2 Sol','Sonnet 5.6',2,10],['Gemini 4','Neon',3,15],['Gemini 4 Carbon','Opus 5.6',4,20],['GPT-6.3 Astra','Fable 5.2',8,40]];
export const GIRIS=10000,CIKIS=2000;export const bedel=(f:[string,string,number,number])=>(GIRIS*f[2]+CIKIS*f[3])/1e6;
/** Artificial Analysis Intelligence Index, yayımlanan en yüksek ayar; 27.12.2026 */
export const ENDEKS:[string,number,boolean][]=[['Claude Opus 5.6',65,false],['Claude Fable 5.2',62,false],['GPT-6.3 Astra',61,false],['Claude Sonnet 5.6',59,false],['Gemini 4 Neon',59,false],['Gemini Helium',55,false],['Gemini 4 Carbon',55,false],['GPT-6.2 Sol',54,false],['Gemini 4 Hydrogen',51,false],['GPT-6.1 Terra',47,false],['Kimi K3.1 Pro',43,true],['DeepSeek V4.1 Flash 1214',40,true],['GLM-5.4',37,true],['Mistral 5 Flash',37,true],['Amazon Ergo',35,true],['Claude Haiku 5.5',34,false],['Mistral 5 Nano',34,true],['Tencent Hy4',32,true],['Muse Glimmer 1.5',31,true],['GPT-6 Luna',24,false],['Qwen4 35B A3B',24,true]];
/** Ollama indirme boyutu (GB), 27.12.2026 */
export const BOYUT:[string,number][]=[['Muse Glimmer 1.5',19],['Qwen4 35B',37],['Mistral 5 Nano',54],['Mistral 5 Flash',234],['DeepSeek V4.1 Flash',511]];
/** Altındağ Belediyesi 2025 Faaliyet Raporu, PDF s. 59 (kuruş cinsinden tam sayı) */
export const BUTCE=(()=>{const x=[256182146364,24448412601],t=x[0]+x[1];return {x,t,pay:x.map(v=>v/t),tas:Math.round(24448412601/t*5338)}})();

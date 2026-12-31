/** Araç ve model seçimi sahnelerinin hesapları. */
import {FIYAT,ENDEKS} from './deney.ts';import {SURUM} from './yeni-hesap.ts';import {hash} from './theme.ts';
export const EKSENLER=['zorluk','uzunluk','hata bedeli','tekrar','gizlilik','hız'];
/* Kurgu puanlar, 1–5. Öneri: gizlilik 5 ise önce kural; hata bedeli ≥ 4 ise büyük model ve insan onayı; değilse tekrar ≥ 4 ise küçük model */
export const ISLER:{ad:string;p:number[]}[]=[{ad:'Duyuru etiketleme',p:[1,1,1,5,1,5]},{ad:'Sözleşme karşılaştırma',p:[5,4,5,1,2,1]},{ad:'Sağlık dosyası',p:[3,3,5,2,5,1]}];
export const oner=(p:number[])=>p[4]>=5?'önce kural: veri girilebilir mi?':p[2]>=4?'büyük model ve insan onayı':p[3]>=4?'küçük model':'orta model';
/* Ayrıştırma: 10.000 okunan, 2.000 yazılan parça. Ayıklama küçük modelde, hesap betikte, yorum büyük modelde */
export const AYIR=(()=>{const f=(k:number,g:number,c:number)=>(g*FIYAT[k][2]+c*FIYAT[k][3])/1e6,tek=f(7,10000,2000),ayik=f(0,10000,800),yorum=f(7,2000,1200);return {tek,ayik,yorum,top:ayik+yorum,kat:tek/(ayik+yorum)}})();
/* 9'dan 11'e: yalnız sonucu değişen sorulara bakan kesin sınama (McNemar) */
export const SANS=(()=>{const e=SURUM.eski,y=SURUM.yeni,duzelen=e.filter((v,i)=>!v&&y[i]).length,bozulan=e.filter((v,i)=>v&&!y[i]).length,n=duzelen+bozulan,C=(a:number,b:number):number=>b?C(a-1,b-1)*a/b:1,yol=Array.from({length:n+1},(_,k)=>Math.round(C(n,k))),top=2**n,uc=yol.filter((_,k)=>Math.min(k,n-k)<=Math.min(duzelen,bozulan)).reduce((a,b)=>a+b,0);return {duzelen,bozulan,n,yol,top,uc,p:uc/top}})();
/* Fiyat ve puan: iki tabloda da bulunan modeller; girdi 10.000, çıktı 2.000 parça */
export const PARETO=(()=>{const E=(a:string)=>ENDEKS.find(e=>e[0]===a)![1],M:[string,number,string][]=[['GPT-6 Luna',0,'GPT-6 Luna'],['Claude Haiku 5.5',0,'Haiku 5.5'],['GPT-6.1 Terra',2,'GPT-6.1 Terra'],['Gemini Helium',3,'Gemini Helium'],['Gemini 4 Hydrogen',3,'Hydrogen'],['GPT-6.2 Sol',4,'GPT-6.2 Sol'],['Claude Sonnet 5.6',4,'Sonnet 5.6'],['Gemini 4 Neon',5,'Gemini 4 Neon'],['Gemini 4 Carbon',6,'Gemini 4 Carbon'],['Claude Opus 5.6',6,'Opus 5.6'],['GPT-6.3 Astra',7,'GPT-6.3 Astra'],['Claude Fable 5.2',7,'Fable 5.2']];const L=M.map(([a,k,s])=>({ad:s,puan:E(a),bedel:(10000*FIYAT[k][2]+2000*FIYAT[k][3])/1e6}));return L.map(m=>({...m,on:!L.some(q=>q!==m&&q.bedel<=m.bedel&&q.puan>=m.puan&&(q.bedel<m.bedel||q.puan>m.puan))}))})();
/* Aykırı ödeme: 60 kurgu ödeme; ortanca ve ortanca sapma (MAD) */
export const AYKIRI=(()=>{const v=Array.from({length:60},(_,i)=>Math.round(900+(hash(i*5+3)+hash(i*5+4)+hash(i*5+5)-1.5)*420));v[17]=3150;v[41]=60;const med=(a:number[])=>{const s=[...a].sort((x,y)=>x-y);return (s[29]+s[30])/2},m=med(v),mad=med(v.map(x=>Math.abs(x-m))),z=v.map(x=>.6745*(x-m)/mad);return {v,m,mad,z,sec:z.map((q,i)=>Math.abs(q)>3.5?i:-1).filter(i=>i>=0)}})();

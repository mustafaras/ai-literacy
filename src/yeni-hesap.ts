/** 38 yeni sahnenin hesapları. Sahne, anlatım ve test aynı değeri okur. Kurgu olan her veri burada “kurgu” diye yazılıdır. */
import {hash} from './theme.ts';import {BUGUN} from './model.ts';import {FIYAT,bedel} from './deney.ts';import {TEMEL} from './content.ts';import {B1} from './icerik/1.ts';import {B2} from './icerik/2.ts';import {B3,B4} from './icerik/3.ts';import {B5} from './icerik/4.ts';
const gs=(i:number)=>Math.sqrt(-2*Math.log(hash(i*2+101)+1e-9))*Math.cos(6.2831853*hash(i*2+102));const top=(a:number[])=>a.reduce((x,y)=>x+y,0);
export const TARIHCE:[number,string,string][]=[[1943,'McCulloch ve Pitts','yapay nöron'],[1950,'Turing','makine düşünebilir mi?'],[1956,'Dartmouth','“yapay zekâ” adı'],[1966,'ELIZA','ilk sohbet programı'],[1986,'Geri yayılım','hatadan öğrenme'],[1997,'Deep Blue','satranç'],[2012,'AlexNet','görüntü tanıma'],[2017,'Transformer','dikkat'],[2022,'ChatGPT','herkesin eline']];
/* XOR: iki girdi farklıysa 1. Tek doğru en çok 3 noktayı ayırır; iki doğru dördünü */
export const XOR=(()=>{const P=[[0,0],[0,1],[1,0],[1,1]],y=[0,1,1,0];let en=0;for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++)for(let c=-20;c<=20;c++){const k=P.filter((p,i)=>+(a*p[0]+b*p[1]+c>0)===y[i]).length;if(k>en)en=k}const h=(u:number,v:number)=>[Math.max(0,u+v),Math.max(0,u+v-1)],f=(u:number,v:number)=>{const q=h(u,v);return q[0]-2*q[1]};return {P,y,en,f}})();
/* 16 × 16 kurgu el yazısı “4” ve dikey kenar süzgeci */
export const PIKSEL=(()=>{const n=16,A=new Float32Array(n*n);const cz=(x0:number,y0:number,x1:number,y1:number)=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++){const dx=x1-x0,dy=y1-y0,t=Math.max(0,Math.min(1,((c-x0)*dx+(r-y0)*dy)/(dx*dx+dy*dy))),d=Math.hypot(c-x0-t*dx,r-y0-t*dy);A[r*n+c]=Math.max(A[r*n+c],Math.max(0,Math.min(1,1.45-d)))}};cz(9.2,2,3.2,9);cz(3.2,9,12.6,9);cz(10,5.4,9.4,14);
  const a=Array.from(A,v=>Math.round(v*255)),K=[-1,0,1,-2,0,2,-1,0,1],m=n-2,C=Array.from({length:m*m},(_,i)=>{const r=Math.floor(i/m),c=i%m;let s=0;for(let q=0;q<9;q++)s+=K[q]*a[(r+Math.floor(q/3))*n+c+q%3];return s});return {n,a,K,m,C}})();
/* Ölçek: Hoffmann vd. 2022, Tablo 1 (milyar parametre, milyar parça) */
export const OLCEK=[{ad:'Gopher',p:280,t:300},{ad:'Chinchilla',p:70,t:1400}];
export const BOLME={egitim:4270,dogrulama:534,sinav:534};
/* k-ortalama: üç kurgu mahalle kümesi, 1.500 nokta */
export const KUME=(()=>{const n=1500,M=[[-1.5,.6],[1.3,.9],[.2,-1.0]],X=Array.from({length:n},(_,i)=>[M[i%3][0]+gs(i)*.42,M[i%3][1]+gs(i+5000)*.36]);let C=[[-.2,1.4],[.2,1.2],[.5,1.5]];const iz=[{C:C.map(c=>[...c]),A:[] as number[]}];for(let t=0;t<12;t++){const A=X.map(p=>{let b=0,d=1e9;C.forEach((c,k)=>{const q=(p[0]-c[0])**2+(p[1]-c[1])**2;if(q<d){d=q;b=k}});return b});iz.at(-1)!.A=A;const D=C.map((c,k)=>{const S=X.filter((_,i)=>A[i]===k);return S.length?[top(S.map(p=>p[0]))/S.length,top(S.map(p=>p[1]))/S.length]:c});const kay=Math.max(...D.map((d,k)=>Math.hypot(d[0]-C[k][0],d[1]-C[k][1])));C=D;iz.push({C:C.map(c=>[...c]),A});if(kay<1e-3)break}return {n,X,iz,say:[0,1,2].map(k=>iz.at(-1)!.A.filter(a=>a===k).length)}})();
/* Q-öğrenme: 10 × 7 kurgu depo; her adım −1, hedef +20 */
export const ODUL=(()=>{const W=10,H=7,duvar=new Set([[3,1],[3,2],[3,3],[3,4],[6,2],[6,3],[6,4],[6,5]].map(([x,y])=>y*W+x)),bas=5*W+1,son=1*W+8,Q=new Float64Array(W*H*4),D=[[1,0],[-1,0],[0,1],[0,-1]];let r=1;const rnd=()=>hash(r++*7+3);const git=(s:number,a:number)=>{const x=s%W+D[a][0],y=Math.floor(s/W)+D[a][1],q=y*W+x;return x<0||y<0||x>=W||y>=H||duvar.has(q)?s:q};const eniyi=(s:number)=>{let b=0;for(let a=1;a<4;a++)if(Q[s*4+a]>Q[s*4+b])b=a;return b};const adim:number[]=[],V:Float32Array[]=[];const cek=()=>Float32Array.from({length:W*H},(_,s)=>duvar.has(s)?0:s===son?20:Math.max(...[0,1,2,3].map(a=>Q[s*4+a])));V.push(new Float32Array(W*H));
  for(let e=0;e<400;e++){let s=bas,k=0;while(s!==son&&k<400){const a=rnd()<.12?Math.floor(rnd()*4):eniyi(s),q=git(s,a),R=q===son?20:-1;Q[s*4+a]+=.35*(R+(q===son?0:.97*Q[q*4+eniyi(q)])-Q[s*4+a]);s=q;k++}adim.push(k);if([9,49,399].includes(e))V.push(cek())}
  const yol=[bas];while(yol.at(-1)!==son&&yol.length<60)yol.push(git(yol.at(-1)!,eniyi(yol.at(-1)!)));return {W,H,duvar,bas,son,adim,V,yol}})();
/* Karar ağacı: kurgu 60 dosya; sayfa sayısı ve eksik belge → inceleme uzar mı? Gini ile iki düzey */
export const AGAC=(()=>{const X=Array.from({length:60},(_,i)=>{const s=Math.round(4+hash(i+900)*56),e=Math.floor(hash(i+1900)*5),g=e>=2||s>34?1:0;return {s,e,y:hash(i+2900)<.07?1-g:g}});const gini=(A:typeof X)=>{if(!A.length)return 0;const p=top(A.map(a=>a.y))/A.length;return 2*p*(1-p)};const bol=(A:typeof X)=>{let b={k:'s' as 's'|'e',t:0,g:1e9};for(const k of ['s','e'] as const)for(const t of [...new Set(A.map(a=>a[k]))].sort((x,y)=>x-y)){const L=A.filter(a=>a[k]<t),R=A.filter(a=>a[k]>=t);if(!L.length||!R.length)continue;const g=(L.length*gini(L)+R.length*gini(R))/A.length;if(g<b.g-1e-12)b={k,t,g}}return b};
  const k1=bol(X),L=X.filter(a=>a[k1.k]<k1.t),R=X.filter(a=>a[k1.k]>=k1.t),k2=bol(L);const f=(a:typeof X[0])=>a[k1.k]>=k1.t?1:a[k2.k]>=k2.t?1:0;return {X,k1,k2,yaprak:[L.filter(a=>a[k2.k]<k2.t),L.filter(a=>a[k2.k]>=k2.t),R],dogru:X.filter(a=>f(a)===a.y).length/60}})();
/* Anscombe 1973: dört gerçek veri kümesi */
export const ANSCOMBE=(()=>{const x=[10,8,13,9,11,14,6,4,12,7,5],V=[[x,[8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68]],[x,[9.14,8.14,8.74,8.77,9.26,8.1,6.13,3.1,9.13,7.26,4.74]],[x,[7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73]],[[8,8,8,8,8,8,8,19,8,8,8],[6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.5,5.56,7.91,6.89]]];return V.map(([a,b])=>{const n=11,mx=top(a)/n,my=top(b)/n,sxy=top(a.map((v,i)=>(v-mx)*(b[i]-my))),sx=top(a.map(v=>(v-mx)**2)),sy=top(b.map(v=>(v-my)**2));return {x:a,y:b,mx,my,r:sxy/Math.sqrt(sx*sy),egim:sxy/sx}})})();
/* Yanlış alarm: 2.000 işlem, %1 gerçek sorun, %90 yakalama, %5 yanlış alarm (kurgu) */
export const ALARM=(()=>{const N=2000,g=20,tp=18,fp=Math.round((N-g)*.05);return {N,g,tp,fn:g-tp,fp,tn:N-g-fp,ppv:tp/(tp+fp)}})();
/* Bayt: gerçek UTF-8 */
export const SOZCUK='çağrı';export const BAYT=(()=>{const e=new TextEncoder();return [...SOZCUK].map(c=>({c,b:[...e.encode(c)]}))})();
/* Zipf: bu dersin 62 sahnesinin (temel bölümlerin çekirdeği; numaraları ardışık değildir) anlatım, benzetme ve çıkarım metni */
export const ZIPF=(()=>{const m=new Map<string,number>();let n=0;for(const l of [...TEMEL,...B1,...B2,...B3,...B4,...B5])for(const w of [...l.say,l.life??'',l.limit??'',l.take].join(' ').toLocaleLowerCase('tr').match(/[a-zçğıöşüâîû]{2,}/g)??[]){m.set(w,(m.get(w)??0)+1);n++}const s=[...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'tr'));let t=0,k=0;while(t<n/2)t+=s[k++][1];return {s,n,tur:s.length,yari:k,tek:s.filter(q=>q[1]===1).length}})();
/* İkili sayım: Genesis eğitim kümesindeki 326 kurgu cümlenin sayımı (kaynak/training-audit.json) */
export const IKILI=(()=>{const a=['soğuk','sıcak','güzel','rüzgarlı'],b=[45,30,15,10],y=[20,44,26,10],t=a.map((_,i)=>b[i]+y[i]),T=top(t);return {a,b,y,t,T,tek:t.map(v=>v/T),bugun:b.map(v=>v/top(b)),model:a.map(k=>BUGUN.dist.find((d:any)=>d.token===k).p as number)}})();
export const KONUM=(p:number,i:number,d=64)=>{const w=1/10000**(2*Math.floor(i/2)/d);return i%2?Math.cos(p*w):Math.sin(p*w)};
export const BASLIK=[0,1].flatMap(b=>[0,1].map(h=>BUGUN.blocks[b].attention[h] as number[][]));
/* Çoğunluk oyu: her biri p olasılıkla doğru n bağımsız cevap */
export const coklu=(p:number,n:number)=>{const C=(a:number,b:number):number=>b?C(a-1,b-1)*a/b:1;let s=0;for(let k=Math.floor(n/2)+1;k<=n;k++)s+=C(n,k)*p**k*(1-p)**(n-k);return s};export const OY={p:.7,n:[1,3,5,9]};
export const zincir=(p:number,n:number)=>p**n;
/* Kalibrasyon: kurgu 500 cevap; söylenen güven ve gerçekleşen doğruluk */
export const KALIB=(()=>{const g=[.55,.65,.75,.85,.95],d=[.52,.56,.62,.68,.78],n=[60,80,100,120,140];return {g,d,n,ece:top(g.map((v,i)=>n[i]*Math.abs(v-d[i])))/top(n)}})();
export const EKSEN={a:730,b:750,kes:720};
/* Kopyanın kopyası: her kuşak yalnız önceki kuşağın 12 örneğinden normal dağılım öğrenir */
export const COKUS=(()=>{let m=0,s=1,k=40000;const o=[{m,s}];for(let g=0;g<20;g++){const X=Array.from({length:12},()=>m+s*gs(k++));m=top(X)/12;s=Math.sqrt(top(X.map(v=>(v-m)**2))/12);o.push({m,s})}return o})();
/* Üç bilgi bir kişi: 5.000 kurgu kişi */
export const KIMLIK=(()=>{const n=5000,P=Array.from({length:n},(_,i)=>({m:Math.floor(hash(i+1)*20),y:Math.floor(hash(i+70001)*60),c:Math.floor(hash(i+140001)*2),g:Math.floor(hash(i+210001)*365)})),h=P.find((p,i)=>i>300&&P.filter(q=>q.m===p.m&&q.y===p.y&&q.c===p.c).length===2)!;const a=P.filter(p=>p.m===h.m),b=a.filter(p=>p.y===h.y),c=b.filter(p=>p.c===h.c),d=c.filter(p=>p.g===h.g);return {n,h,k:[n,a.length,b.length,c.length,d.length],P}})();
export const ENERJI={y2025:485,y2030:950};
export const PARALEL={is:5338,en:64,tur:Math.ceil(5338/64)};
export const KADEME=(()=>{const u=bedel(FIYAT[0]),p=bedel(FIYAT[7]),oran=.2;return {u,p,oran,k:u+oran*p,kat:p/(u+oran*p)}})();
/* Yeni sürüm: 12 kurgu sınav sorusu, 1 doğru */
export const SURUM={eski:[1,1,1,0,1,1,0,1,1,1,0,1],yeni:[1,1,1,1,1,0,1,1,1,1,1,1]};
export const DONGU={p:.6,basari:(n:number)=>1-.4**n};
/* Dilekçe yönlendirme: 40 kurgu dilekçe */
export const DAGITIM=[['Destek',12],['Teslimat',9],['Fatura',8],['Satış',6],['Emin değil',5]] as [string,number][];
export const SADE=(()=>{const a='İlgi yazınızda belirtilen hususlara istinaden, birimimizce yapılan inceleme neticesinde, söz konusu talebinizin mevzuat çerçevesinde değerlendirilmesinin tamamlanmasını müteakip tarafınıza bilgi verileceği hususunda gereğini rica ederim.',b='Başvurunuzu aldık. Ekibimiz inceliyor. Sonucu size yazıyla bildireceğiz.';const s=(t:string)=>t.split(/[.!?]+/).filter(x=>x.trim()).map(x=>x.trim().split(/\s+/).length),h=(t:string)=>{const w=t.split(/\s+/);return top(w.map(x=>(x.match(/[aeıioöuüAEIİOÖUÜ]/g)??[]).length))/w.length};return {a,b,sa:s(a),sb:s(b),ha:h(a),hb:h(b)}})();
/* Aylık talep sayısı: 24 ay kurgu seri; tahmin = geçen yılın aynı ayı + yıllık artış */
export const TAHMIN=(()=>{const y=Array.from({length:24},(_,i)=>Math.round(320+i*4+70*Math.sin((i-3)/12*6.28318)+gs(i+800)*14)),art=(top(y.slice(12))-top(y.slice(0,12)))/12,f=y.slice(12).map(v=>Math.round(v+art)),e=y.slice(12).map((v,i)=>v-y[i]-art),sd=Math.sqrt(top(e.map(v=>v*v))/12);return {y,art,f,sd,bant:Math.round(2*sd)}})();
/* Kısa rota: 22 kurgu durak */
export const ROTA=(()=>{const n=22,P=Array.from({length:n},(_,i)=>[(hash(i*3+41)-.5)*7.4,(hash(i*3+942)-.5)*3.6]),d=(a:number,b:number)=>Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1]),L=(r:number[])=>top(r.map((v,i)=>d(v,r[(i+1)%n]))),sira=P.map((_,i)=>i);const nn=[0];while(nn.length<n){const s=nn.at(-1)!;nn.push(sira.filter(i=>!nn.includes(i)).sort((a,b)=>d(s,a)-d(s,b))[0])}let r=[...nn],iyi=true;while(iyi){iyi=false;for(let i=1;i<n-1;i++)for(let j=i+1;j<n;j++){const q=[...r.slice(0,i),...r.slice(i,j+1).reverse(),...r.slice(j+1)];if(L(q)<L(r)-1e-9){r=q;iyi=true}}}return {n,P,sira,nn,iyi:r,L:[L(sira),L(nn),L(r)]}})();
export const kuyruk=(r:number)=>r/(1-r);
export const KAZANC={eski:60,taslak:10,kontrol:15,duzelt:5,hata:.2,bedel:90};

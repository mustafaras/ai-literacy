/** İleri kullanım bölümünün sayıları. Ekrandaki, anlatımdaki ve formüldeki her değer buradan okunur ya da testte bununla karşılaştırılır (tests/ustalik.test.ts). */
const topla=(a:number[])=>a.reduce((x,y)=>x+y,0);
/** tekrarlanabilir sayı üreteci (mulberry32): benzetim her açılışta aynı sonucu verir */
export const uret=(t:number)=>()=>{t=(t+0x6D2B79F5)|0;let x=Math.imul(t^t>>>15,1|t);x=x+Math.imul(x^x>>>7,61|x)^x;return ((x^x>>>14)>>>0)/4294967296};

/** 180 · fayans aracı: karo 50 cm, fire %10, kutuda 10 karo */
export const KARO={kenar:.5,fire:10,kutu:10};
export const fayans=(en:number,boy:number)=>{const a=Math.ceil(en/KARO.kenar-1e-9),b=Math.ceil(boy/KARO.kenar-1e-9),n=a*b,gerek=Math.ceil(n*(100+KARO.fire)/100);return {a,b,n,gerek,kutu:Math.ceil(gerek/KARO.kutu)}};
export const ODA=[fayans(3,4),fayans(4,4)];

/** 181 · nöbet çizelgesinin beş ölçütü; her biri bir kapıdır. Gövde, ölçütü karşıladığı kapıdan geçer. */
export const MASTAR={olcut:['dosya açılıyor','30 günün hepsi dolu','her gün iki kişi','üst üste en çok 5 gün','toplam 60 nöbet'],kapi:[.92,.80,.69,.58,.47],govde:[.74,.52,.42]};
/** gövde kaç kapıdan geçer: ilk dar kapıda durur */
export const gecen=(g:number)=>{const i=MASTAR.kapi.findIndex(k=>k<=g);return i<0?MASTAR.kapi.length:i};
export const TUR=MASTAR.govde.map(gecen);export const NOBET=30*2;

/** 182 · gören döngü: 11 × 9 karoluk pano, üç kusur; her bakışta kalan kusur */
export const PANO={w:11,h:9,kusur:[[2,6],[7,3],[9,7]] as [number,number][],duzelen:[1,1,2]};
export const KALAN=[0,1,2].map(t=>PANO.duzelen.filter(d=>d>t).length);

/** 183 · kırmızı takım: altı itiraz, ikisi gerçek. Su, açığın hizasına kadar yükselir. */
export const ITIRAZ=[{ad:'salon o gün dolu',y:.34,gercek:true},{ad:'yedek konuşmacı yok',y:.66,gercek:true},{ad:'afiş soluk',y:0,gercek:false},{ad:'başlık uzun',y:0,gercek:false},{ad:'kahve az gelebilir',y:0,gercek:false},{ad:'yağmur yağabilir',y:0,gercek:false}];
export const ACIK=ITIRAZ.filter(q=>q.gercek);

/** 184 · turnuva: beş aday, üç ölçüt (10 üzerinden); ağırlıklar hakemden önce yazılır */
export const AGIRLIK=[.5,.3,.2],ADAY=[[6,7,8],[7,5,6],[9,8,7],[5,9,9],[8,6,4]];
export const PUAN=ADAY.map(a=>Math.round(topla(a.map((v,i)=>v*AGIRLIK[i]))*10)/10),BIRINCI=PUAN.indexOf(Math.max(...PUAN));
/** n bağımsız denemenin en iyisi: puanlar 0–1 arasında eşit dağılırsa beklenen değer n/(n+1) */export const enIyi=(n:number)=>n/(n+1);

/** 185 · ajan ekibi: on iki görev, sınayan ikisini geri çevirir. Belirteç katları Anthropic'in kendi ölçümüdür (sohbet = 1). */
export const EKIP={gorev:12,geri:[4,9],kat:{ajan:4,ekip:15}};export const YAPIM=EKIP.gorev+EKIP.geri.length;

/** 186 · gece mesaisi: 22.00–07.00, saatte bir parça; biri bozulur ve son kayıttan yeniden başlanır */
export const GECE={bas:22,parca:9,bozuk:5,bak:3};
const komb=(n:number,k:number)=>{let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r};
/** n parçanın birinde kusur varsa m parçaya bakınca onu görme olasılığı */export const yakala=(n:number,m:number)=>1-komb(n-1,m)/komb(n,m);
/** METR, Mart 2025: %50 başarıyla bitirilen işin insan süresi 50 dakika, iki katına çıkış 7 ay */export const ufuk=(ay:number)=>50*2**(ay/7);

/** 187 · uzaktan onay (kurgu): 160 dakikalık iş, üç onay; onay başına masada 60, telefonda 2 dakika bekler */
export const ONAY={is:160,n:3,masa:60,tel:2};export const SUREC={masa:ONAY.is+ONAY.n*ONAY.masa,tel:ONAY.is+ONAY.n*ONAY.tel};

/** 188 · bavul: 40 parçadan 8'i gerekli. Model her parçayı her parçayla karşılaştırır: n² */
export const BAVUL={hepsi:40,gerek:8};export const BAG2=[BAVUL.hepsi**2,BAVUL.gerek**2];

/** 189 · istem evrimi (benzetim): her kuşakta en iyi istemden beş yavru; puan 50 örnekte ölçülür. */
export const EVRIM=(()=>{const r=uret(164),K:{p:number[];iyi:number;ata:number}[]=[];let b=62;for(let k=0;k<4;k++){const p=Array.from({length:5},()=>Math.round((b-7+r()*(13-2*k))/2)*2),m=Math.max(...p),ata=b;b=Math.max(b,m);K.push({p,iyi:p.indexOf(m),ata})}return {ilk:62,K,son:b}})();

/** 190 · kendi aleti: 240 dosya; elle 1 dk, aleti yazmak ve sınamak 30 dk, aletle dosya başına 3 sn */
export const ELEK={n:240,kucuk:168,ornek:3,elle:1,yap:30,alet:.05};export const ELSURE=[ELEK.n*ELEK.elle,ELEK.yap+ELEK.n*ELEK.alet],BASABAS=Math.ceil(ELEK.yap/(ELEK.elle-ELEK.alet));

/** 191 · belge haritası (kurgu): on bin mesaj, altı ada. 1 taş 4 mesajdır. */
export const ADA:[string,number][]=[['adres',3100],['fatura',2460],['randevu',1900],['şikâyet',1340],['teşekkür',1060],['aynı asansör',140]];export const BELGE=topla(ADA.map(a=>a[1])),MESAJ=4;

/** 192 · dijital ikiz: üç gişe; 1,5 dakikada bir kişi gelir, iş ortalama 4 dakika sürer. Konuya göre ayrı sıra ile tek sıra aynı kişilerle oynatılır. */
export const GISE={gelis:1.5,is:4,g:3};
export type Kisi={t:number;s:number;k:number};
export const kalabalik=(n:number,tohum=7):Kisi[]=>{const r=uret(tohum),u=(m:number)=>-m*Math.log(1-r());let t=0;return Array.from({length:n},()=>{t+=u(GISE.gelis);return {t,s:u(GISE.is),k:Math.floor(r()*GISE.g)}})};
/** her kişinin [geliş, başlama, bitiş, gişe] dizisi */
export const oynat=(K:Kisi[],tek:boolean,g=GISE.g)=>{const bos=Array(g).fill(0) as number[];return K.map(q=>{let i=q.k%g;if(tek){i=0;for(let j=1;j<g;j++)if(bos[j]<bos[i])i=j}const b=Math.max(q.t,bos[i]);bos[i]=b+q.s;return [q.t,b,bos[i],i]})};
/** ortalama bekleme (dk); ilk %5 ısınmadır */export const bekle=(R:number[][])=>{const a=R.slice(Math.floor(R.length*.05));return topla(a.map(q=>q[1]-q[0]))/a.length};
/** kuyruk kuramının kapalı çözümü: ayrı sıralar M/M/1, tek sıra M/M/c (Erlang C) */
export const kuram=(tek:boolean)=>{const l=1/GISE.gelis,m=1/GISE.is,c=GISE.g,a=l/m,ro=a/c;if(!tek)return ro/(m-l/c);let s=0,f=1;for(let k=0;k<c;k++){s+=f;f*=a/(k+1)}const C=f/(1-ro)/(s+f/(1-ro));return C/(c*m-l)};
/** yüz bin kişilik benzetim; yalnız istenince hesaplanır */let IK:number[]|undefined;export const IKIZ=()=>IK??=(K=>[bekle(oynat(K,false)),bekle(oynat(K,true))])(kalabalik(100000,6));

/** 193 · yapay okurlar (kurgu): dört okur tipi, altışar okur; yedi satırda kaçının takıldığı */
export const OKUR={tip:['ilk kez başvuran','acele eden','Türkçesi yeni','işi bilen'],kisi:6,satir:7,takil:[[0,2,0,6,1,0,0],[1,1,0,5,0,0,1],[1,3,1,6,1,0,1],[0,0,0,0,0,0,0]],sonra:[1,1,1,0],gercek:6};
export const TAKILAN=Array.from({length:OKUR.satir},(_,i)=>topla(OKUR.takil.map(t=>t[i]))),ENZOR=TAKILAN.indexOf(Math.max(...TAKILAN)),OKURN=OKUR.tip.length*OKUR.kisi,SONRA=topla(OKUR.sonra);

/** 194 · sesten plana (kurgu): altı dakikalık not, dakikada 130 sözcük */
export const NOTSES={dk:6,hiz:130,gorev:4,tarih:2,taslak:1,belirsiz:1};export const SOZCUK=NOTSES.dk*NOTSES.hiz;

/** 195 · basılan parça: masaya takılan çanta askısı (mm) */
export const ASKI={masa:24,pay:.4,yeni:30,boy:18,kat:.2};export const KAT=Math.round(ASKI.boy/ASKI.kat),AGIZ=[ASKI.masa+ASKI.pay,ASKI.yeni+ASKI.pay];

/** 196 · 4 × 4 matris çarpımı: okul yolu 4³, Strassen'in yöntemi iki kez 7², AlphaEvolve (karmaşık sayılı matrisler) 48 */
export const CARPMA=[4**3,7**2,48],us=(r:number)=>Math.log(r)/Math.log(4);
/** Strassen'in yedi çarpmalı yöntemi, çarpmaları sayarak */
export const strassen=(A:number[][],B:number[][]):{C:number[][];n:number}=>{const N=A.length;if(N===1)return {C:[[A[0][0]*B[0][0]]],n:1};const h=N/2,d=(M:number[][],r:number,c:number)=>M.slice(r*h,r*h+h).map(x=>x.slice(c*h,c*h+h)),t=(X:number[][],Y:number[][],k=1)=>X.map((x,i)=>x.map((v,j)=>v+k*Y[i][j])),[a,b,c,e]=[d(A,0,0),d(A,0,1),d(A,1,0),d(A,1,1)],[p,q,r,s]=[d(B,0,0),d(B,0,1),d(B,1,0),d(B,1,1)],M=[strassen(t(a,e),t(p,s)),strassen(t(c,e),p),strassen(a,t(q,s,-1)),strassen(e,t(r,p,-1)),strassen(t(a,b),s),strassen(t(c,a,-1),t(p,q)),strassen(t(b,e,-1),t(r,s))],m=M.map(x=>x.C),U=[t(t(m[0],m[3]),t(m[6],m[4],-1)),t(m[2],m[4]),t(m[1],m[3]),t(t(m[0],m[1],-1),t(m[2],m[5]))];return {C:[...U[0].map((x,i)=>[...x,...U[1][i]]),...U[2].map((x,i)=>[...x,...U[3][i]])],n:topla(M.map(x=>x.n))}};

/** 197 · kanıt: Euler'in n² + n + 41 kalıbı kaç kez asal verir; tek sayıların toplamı */
export const asal=(n:number)=>{for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1};export const EULER=(()=>{let n=0;while(asal(n*n+n+41))n++;return {tutan:n,bozan:n*n+n+41}})();
export const KARE=8,tekTop=(n:number)=>topla(Array.from({length:n},(_,k)=>2*k+1));

/** 198 · bu dersin yapılışı. Kaynak: git geçmişi, 27.12.2026 – 01.01.2027. sahne: src/sira.ts'nin her uzunluğu; kayit: v2.6.0'a kadar git rev-list --count; sinama: tests/ içindeki sınama; denetim: yayin.yml'deki tarayıcı denetimi */
export const DERSIN={tas:5338,sahne:[7,62,100,125,150,164,181,200],kayit:124,gun:6,sinama:120,denetim:10};
/** her basamağın taşı: 5.338 taş 200 basamağa dağılır */export const BASAMAK=(i:number)=>Math.floor((i+1)*DERSIN.tas/200)-Math.floor(i*DERSIN.tas/200);

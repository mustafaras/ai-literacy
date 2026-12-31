import type {Def} from './ortak.ts';import * as A from '../arac-hesap.ts';import {oynat} from '../ekran.ts';import {malzeme,mesh,torna,boru} from './parca/malzeme.ts'
import {POS,NEG,GRI,VIO,cek,gel,kup,cizgi,bit,toplar,TP,FL,kar,hash,sm,lerp,clamp,N,type V} from './arac.ts';
/* ==== Ekran sahneleri: DOM penceresinin arkasında 5.335 karoluk duvar; dalga, her adımda pencerenin arkasından yayılır ==== */
const DW=97,DH=55,DG=8.95,DY=5.35;const duvar=(id:string,beats:number[],vurgu:('p'|'n'|'v')[]):Def=>({id,ozel:true,sabit:true,beats,camTime:3,poses:beats.map((_,i)=>[[-.5,.55,-.25,.4][i%4],2.2+[.12,-.1,.16,0][i%4],15,0,2.2,0,28,0,0]),
 /* taş duvar kaldırıldı: pencere sade zeminin üstünde durur */tiles(f){for(let n=0;n<N;n++)f.set(n,2.4,3,-3,.001,.001,.001,FL)},
 update(K,s,S){oynat(S.root,K,s.b,s.beat)}});
export const masaustu=duvar('masaustu',[7,8,9],['n','n','v']),yerelOturum=duvar('yerel-oturum',[6,6,8],['n','n','p']),kuralDosyasi=duvar('kural-dosyasi',[7,9,6],['p','n','n']),planKipi=duvar('plan-kipi',[9,10,8],['v','p','v']),satirGoster=duvar('satir-goster',[6,8,8],['p','p','n']),farkOku=duvar('fark-oku',[9,7,9],['n','n','p']),izinKipleri=duvar('izin-kipleri',[8,9,8],['p','n','v']),geriSar=duvar('geri-sar',[8,9,8],['n','v','p']),cliIlk=duvar('cli-ilk',[9,10,9],['n','v','n']),altiKomut=duvar('alti-komut',[7,7,7],['p','p','p']),baglamTemizle=duvar('baglam-temizle',[7,8,8],['p','n','n']),hangiKomut=duvar('hangi-komut',[6,6,9],['n','v','p']),tekKomut=duvar('tek-komut',[9,9,9],['n','v','n']),beceri=duvar('beceri',[8,9,9],['n','n','p']),ariza=duvar('ariza',[7,9,7],['p','p','n']),mutabakat=duvar('mutabakat',[8,8,9],['n','n','p']),yonetmelikFarki=duvar('yonetmelik-farki',[7,6,8],['n','p','p']);
export const yanYana=duvar('yan-yana',[8,8,9],['n','n','n']),zamanli=duvar('zamanli',[8,8,10],['n','n','n']),ekranKullanimi=duvar('ekran-kullanimi',[8,9,8],['n','n','n']),terminalEtiketi=duvar('terminal-etiketi',[7,9,9],['n','n','n']),mirasMakro=duvar('miras-makro',[9,9,9],['n','n','n']),satiraYorum=duvar('satira-yorum',[7,10,9],['n','n','n']),kisayollar=duvar('kisayollar',[8,8,8],['n','n','n']),resimden=duvar('resimden',[8,9,10],['n','n','n']),kanca=duvar('kanca',[8,10,9],['n','n','n']),topluIs=duvar('toplu-is',[8,8,10],['n','n','n']),ikiArac=duvar('iki-arac',[6,9,8],['n','n','n']),tarifMasaustu=duvar('tarif-masaustu',[10,10,10],['n','n','n']),tarifIde=duvar('tarif-ide',[10,10,10],['n','n','n']),tarifCli=duvar('tarif-cli',[10,10,10],['n','n','n']);
/* ==== görev röntgeni: üç altıgen ==== */
/* ==== üç düğme ==== */
/* ==== ayrıştırma ==== */
/* ==== fiyat ve puan ==== */
/* ==== şans mı ==== */
const ST=A.SANS,SXX=(k:number)=>(k-2)*1.35;
export const sansMi:Def={id:'sans-mi',beats:[7,8,8],poses:cek('sol',3,1.7,2.2),
 kur(S){for(let k=0;k<=ST.n;k++)S.label(`<b>${k}</b><small>${k===3?'bizimki':k===1?'ters denge':'düzelme'}</small>`,'c dn',()=>[SXX(k),-.02,.5],()=>S.K(1,.3+.08*k,.5+.08*k));S.label(`<b class="pos">${ST.uc} / ${ST.top}</b><small>en az bu kadar dengesiz</small>`,'c up fark',()=>[0,3.75,0],()=>S.K(2,.5,.75));S.label('8 soru değişmedi','c up sm',()=>[1.9,3.15,0],()=>S.K(0,.7,.95)*(1-S.K(1,0,.2)))},
 tiles(f,K,s){let n=0;/* 12 soru */const d=[3,6,10,5],g=1-K(1,0,.35);for(let q=0;q<12;q++){const k=d.indexOf(q),a=gel(K(0,0,.5),q/12),e=k>=0?K(0,.55,.9):0,so=k<0?K(0,.6,.9):0;n=kup(f,n,140,[(q%6-2.5)*.86,2.5-Math.floor(q/6)*.95+e*.2,e*.4],.27*(1+.25*e),()=>k<0?kar(GRI(.35),GRI(.12),so):kar(GRI(.35),k<3?NEG(.95):POS(1),e),a*g)}
  /* 16 yol: her biri dört atışlık küçük merdiven */let y=0;ST.yol.forEach((m,k)=>{for(let j=0;j<m;j++,y++){const a=gel(K(1,.25,.95),y/16),uc=Math.min(k,ST.n-k)<=1,p=uc?K(2,.1,.5):0,nb=.8+.2*Math.sin(s.clock*2+k);for(let i=0;i<210;i++,n++){const c=i%15,r=Math.floor(i/15);f.set(n,SXX(k)+(c-7)*.068,.06+j*.5+(Math.floor(r/7)+.5)*.2*a,(r%7-3)*.068,.063*a+.0003,.19*a+.0003,.063*a+.0003,kar(GRI(.22),POS(.9*nb),p))}}});bit(f,n,4.4,.42)}};
/* ==== dört kapı ==== */
/* ==== yardımcı ajanlar: nehir ==== */
const NK=[-1.75,0,1.75],nehir=(u:number,k:number):V=>{const a=sm((u-.2)/.16)*(1-sm((u-.64)/.16));return [lerp(-6.4,6.4,u),.12,NK[k]*a]};
export const altAjan:Def={id:'alt-ajan',beats:[6,8,8],camTime:4,poses:cek('ust',3,.4,10),
 kur(S){toplar(S,4,.5);S.label('<b>ana konuşma</b>','c up',()=>[-5.4,.65,0],()=>S.K(0,.2,.5));[1,2,3].forEach(k=>S.label(`${k}. belge`,'c up',()=>[.9,.55,NK[k-1]],()=>S.K(1,.1+.12*k,.3+.12*k)));S.label('<b class="pos">yalnız özetler</b>','c up',()=>[5.1,.65,0],()=>S.K(1,.75,.95));S.label('birbirini görmez','c sm',()=>[-1.55,.3,.88],()=>S.K(2,.3,.6))},
 tiles(f,K,s){let n=0;const M=3900,a0=K(0,.0,.8),e=K(1,.0,.8);for(let i=0;i<M;i++,n++){const k=i%3,h=hash(i),u=(h+s.clock*.035)%1,[x,y,z]=nehir(u,k),w=(hash(i+7)-.5)*lerp(1.0,.52,sm((u-.2)/.16)*(1-sm((u-.64)/.16))),son=sm((u-.66)/.14),gor=(u<.22?a0:e)*(son>0?1-son*(hash(i+11)<.78?1:0):1)*clamp(u*14)*clamp((1-u)*14),b=.085*gor;f.set(n,x,y+.05*Math.sin(u*40+h*9+s.clock*1.5),z+w,b*1.5+.0003,b*.5+.0003,b+.0003,u<.22?GRI(.35):son>.5?POS(1):[NEG(.8),NEG(.5),POS(.45)][k])}
  /* yatakların arasındaki duvar */for(const q of [-.88,.88])for(let i=0;i<120;i++,n++){const c=i%60,r=Math.floor(i/60),a=gel(K(1,.1,.6),c/60);f.set(n,(c-29.5)*.082,.05+(r+.5)*.11*a,q,.078*a+.0003,.1*a+.0003,.1*a+.0003,GRI(.24))}bit(f,n,7.4,.42)},
 update(K,s,S){const b=TP(S);for(let k=0;k<3;k++){const u=lerp(.22,.86,K(1,.2,.9)),[x,,z]=nehir(u,k),e=K(1,.05,.25)*(1-K(1,.9,1));b.set(k,x,.42,z,.36*e,.36*e,.36*e,GRI(.65))}const e=K(0,.1,.4);b.set(3,-5.4,.42+.03*Math.sin(s.clock*2),0,.5*e,.5*e,.5*e,POS(1));b.done()}};
/* ==== aykırı ödeme ==== */


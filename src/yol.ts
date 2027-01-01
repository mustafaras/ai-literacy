/** Hazır ders yolları: ileri ve geri yalnız bu sahnelerde gezer. Adres: ?yol=herkes · seçim ekranı: N tuşu. Kılavuzdaki listeler de buradan yazılır (tools/belge.mjs). */
import {SIRA} from './sira.ts';
export type YolAd='herkes'|'yonetici'|'kurulum'|'arac'|'bilim';
export type Yol={ad:string;dk:number;/** bilim sayfaları açık mı */bilim:boolean;sahne:string[]};
const ara=(a:string,b:string)=>SIRA.slice(SIRA.indexOf(a),SIRA.indexOf(b)+1);
const sirala=(a:string[])=>[...a].sort((x,y)=>SIRA.indexOf(x)-SIRA.indexOf(y));
export const YOL:Record<YolAd,Yol>={
 herkes:{ad:'Herkes için',dk:47,bilim:false,sahne:sirala(['kapak','ic-ice','kural','yapay-noron','model','token','ikili','dikkat','secim','halusinasyon','eksen','enjeksiyon','ses-klonu','kimlik','guven','gorev-rontgeni','istem','ofis','pdf','kazanc','gorev','tek-cumle','kapanis'])},
 yonetici:{ad:'Yöneticiler için',dk:42,bilim:false,sahne:sirala(['kapak','model','halusinasyon','kalibrasyon','guven-araligi','simpson','onyargi','mahremiyet','kimlik','gorev-rontgeni','maliyet','sans-mi','yerel-bulut','esik','onay-karari','kazanc','akis','dijital-ikiz','kapanis'])},
 kurulum:{ad:'Kurulum ve fiyat',dk:30,bilim:false,sahne:sirala(['kapak','model','gorev-rontgeni',...ara('kapi-adlari','ilk-gun'),'masaustu','kapanis'])},
 arac:{ad:'Araç dersi',dk:60,bilim:false,sahne:['kapak','motor','gorev-rontgeni','uc-dugme','ayristirma',...ara('dort-kapi','devam'),'kapanis']},
 bilim:{ad:'Bilim dersi',dk:93,bilim:true,sahne:sirala(['kapak','yapay-noron','xor','aktivasyon','kayip','adim-boyu','momentum','geri-yayilim','yanlilik-varyans','duzenlilestirme','bayes','yanlis-alarm','roc','entropi','kl-sapma','gomme','kosinus','dikkat','blok','softmax-yuzey','secim','belirsizlik','nicemleme','dif-ileri','guven-araligi','simpson','gizlilik','amdahl','kuyruk','esik','onay-karari','kanit-makinesi','kapanis'])}};
export const YOL_SIRA=Object.keys(YOL) as YolAd[];
/** Yoldaki komşu sahne; yol yoksa bütün sunum. -1 = o yönde sahne kalmadı. Yol dışındaki bir sahneden en yakın yol sahnesine döner. */
export const komsu=(i:number,yon:1|-1,yol:YolAd|null)=>{for(let k=i+yon;k>=0&&k<SIRA.length;k+=yon)if(!yol||YOL[yol].sahne.includes(SIRA[k]))return k;return -1};
/** Türkçe harfe ve büyük küçük yazıma takılmayan arama */
export const sade=(s:string)=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i').replace(/[’‘']/g,'');
/** Numara ya da sözcükle sahne arar: önce tam numara, sonra başlıkta geçen, sonra soruda ve kısa adda geçen */
export const bul=(q:string,D:{title:string;short:string;soru:string}[],n=12):number[]=>{const t=sade(q.trim());if(!t)return [];if(/^\d+$/.test(t))return D.map((_,i)=>i).filter(i=>String(i+1).startsWith(t)).slice(0,n);const w=t.split(/\s+/),p=D.map((d,i)=>{const a=sade(d.title),b=a+' '+sade(d.short+' '+d.soru);return [i,!w.every(x=>b.includes(x))?0:w.every(x=>a.includes(x))?2:1]});return p.filter(x=>x[1]).sort((x,y)=>y[1]-x[1]||x[0]-y[0]).slice(0,n).map(x=>x[0])};

/** Kalite kademesi: kare süresinden karar verir. Yalnız sürekli yavaşlamada iner; tek bir ağır geçiş indirmez. Yavaşlama bitince bir kademe yukarıyı dener;
 *  deneme tutmazsa o kademe için bekleme süresi üçe katlanır, böylece iki kademe arasında gidip gelmez. Çizimden habersizdir: karar döner, uygulamak çağırana kalır. */
const PENCERE=45,/** denemeden önce kesintisiz iyi süre (sn) */ILK=12,UST=900,/** yükselince sınanan süre (sn) */SINAV=20;
export class Kalite{
  private K:number[]=[];private gec=0;private kotu=0;private iyi=0;private sinav=0;/** her kademeye çıkmadan önce beklenecek süre */private bekle=[0,ILK,ILK,ILK];
  /** uygulanmayı bekleyen karar: −1 in, +1 çık */istek:-1|0|1=0;
  kademe:number;constructor(kademe=3){this.kademe=kademe}
  /** kare süresi (ms); gecis: sahne değişiyor. Sekme dönüşü ve takılma gibi tek tük uzun kareler sayılmaz */
  ekle(ms:number,gecis=false){if(ms>250||ms<=0)return;this.K.push(ms);if(gecis)this.gec++;if(this.K.length<PENCERE)return;
    const s=[...this.K].sort((a,b)=>a-b),m=s[s.length>>1],sn=this.K.reduce((a,b)=>a+b,0)/1000,g=this.gec>PENCERE/2;this.K=[];this.gec=0;
    if(m>30||m>19&&this.kademe===3){this.iyi=0;this.istek=this.istek>0?0:this.istek;/* geçiş penceresi yarım sayılır */this.kotu+=g?.5:1;if(this.kotu>=(this.sinav>0?1:2)&&this.kademe>0)this.istek=-1}
    else{this.kotu=0;if(this.istek<0)this.istek=0;if(this.sinav>0){this.sinav-=sn;/* yeni kademe tuttu */if(this.sinav<=0)this.bekle[this.kademe]=ILK}if(m<21)this.iyi+=sn;if(this.kademe<3&&this.iyi>=this.bekle[this.kademe+1])this.istek=1}}
  /** İstenen kademe uygulandı */
  uygula(){const d=this.istek;this.istek=0;this.kotu=this.iyi=0;this.K=[];this.gec=0;if(d<0){if(this.sinav>0)this.bekle[this.kademe]=Math.min(UST,this.bekle[this.kademe]*3);this.sinav=0;this.kademe--}else if(d>0){this.kademe++;this.sinav=SINAV}return this.kademe}
}

import {Scene,type Pose,type State} from '../engine.ts';import type {TileField} from '../tiles.ts';import {clamp,span} from '../theme.ts';import {ACILIS,OL,YERLER,boy,kameraAcilis,spots,yerde,type Anlar} from '../kent/yer.ts';import {RENKLER} from '../kent/renk.ts';import {TEMA} from '../theme.ts';import {Saat} from '../kent/saat.ts';import type {Kent} from '../kent/kent.ts';
/** Açılış, “Çağrı”: tek taş yerine oturur, kent onun çevresinde halka halka kurulur. Yer, yön ve taban gerçektir; yükseklik modelin ağırlığıdır (kent/yer.ts). Anlatıcı açıksa anlar sözden, değilse ACILIS’tan gelir */
export class Kapak extends Scene{id='kapak';beats=[ACILIS.son];camTime=7;giris='esle' as const;anlar:Anlar=ACILIS;saat=new Saat();/** hareket bittikten sonra geçen süre */dur=0;private B=0;
  poses:Pose[]=[kameraAcilis(99,ACILIS)];kentte=()=>true;private v=()=>innerWidth/innerHeight;
  ozelPoz=():Pose=>{const q=kameraAcilis(this.saat.t,this.anlar,this.dur);return q as Pose};
  constructor(){super();YERLER.forEach(([ad,x,y],i)=>this.label(`<b${i?'':' class="pos"'}>${ad}</b>`,'c up',()=>{const X=x*OL,Z=-y*OL;return [X,yerde(X,Z)+[.95,.20,.24,.20,.18][i],Z]},()=>{if(i>2&&this.v()<1.05)return 0;const t=this.B-this.anlar.tani-.55-i*.38;return span(t,0,.7)}))}
  kareO=(k:Kent,s:State,dt:number,ani:boolean)=>{const A=this.anlar;let h=s.b[0]>=1?A.son:s.b[0]*A.son;if(k.durum<3&&!ani)h=Math.min(h,A.gel-.2);this.B=this.saat.kare(h,dt,ani);this.dur=ani?0:this.B>=A.tani?this.dur+dt:0;k.acilis(this.B,A)}
  /** hareket sürerken yazı yoktur */yazisiz=()=>this.B<this.anlar.tani+.1;
  birak=(k:Kent,f:TileField)=>{k.birak(f.cur,false)}
  tiles(f:TileField){/* ekran kartı yoksa: kentin son hâli */const n=RENKLER[TEMA.ad].tas;spots.forEach((p,i)=>{const h=boy(i);f.set(i,p.x,p.y+h/2,p.z,p.w,h,p.d,n.map(x=>Math.min(1,x*clamp(.9+h)))as any,0,Math.sin(p.r/2),0,Math.cos(p.r/2))})}
  update(s:State){if(s.b[0]>=1&&!this.B)this.B=this.anlar.son}
}

import * as T from 'three';import type {Pose,State} from '../../engine.ts';import {StudyoSahne,agir,taslariYaz,type Tas,BAKIR,PETROL,MOR,DURU,BAKIR_M,BAZALT,KIREC,CELIK,PETROL_M,AK,uzat} from '../../studyo/sahne.ts';import {isin,type Par,type Studyo,type V3} from '../../studyo/studyo.ts';import {lerp,clamp,sm,type RGB} from '../../theme.ts';import {kar} from '../ortak.ts';
/** Kural ile kilit aynı yerde durur: önce ince bir ışık çizgisi, sonra aynı çizgiden yükselen katı bir düzlem. */
const KX=.35,KH=1.36,KZ=1.62,AR=.52,AY=1.42,RA=.25,DIS:[string,number,number][]=[['01 kaynaklar',2.65,.0],['02 veriler',2.65,1.45],['03 şablonlar',4.2,.0],['05 denetim',4.2,1.45]];
type Y=[number,number,number,number];/* zaman, x, y, z */
const yol=(P:Y[],t:number):V3=>{let a=P[0];for(const b of P){if(t<b[0]){const k=sm((t-a[0])/(b[0]-a[0]));return [lerp(a[1],b[1],k),lerp(a[2],b[2],k),lerp(a[3],b[3],k)]}a=b}return [a[1],a[2],a[3]]};
abstract class Izin extends StudyoSahne{id='izin';beats=[9,9,12];camTime=4.2;orta:[number,number]=[.12,.6];
  abstract yy:number;abstract durak:number;
  update(s:State){this.s=s}
  /** ajan: kuralı okur, yine de çizgiyi geçer ve döner · düzleme çarpar, durur, 04'e yazar */
  ajan():V3{return this.H(1)>0?yol([[0,-2.1,.44,.5],[.42,-2.1,.44,.5],[.56,this.durak,.27,.2],[.70,this.durak-.35,.27,.25],[.84,-2.1,.44,.5]],this.H(1)):yol([[0,-2.1,.44,.5],[.30,-2.1,.44,.5],[.42,-.55,.27,.25],[.54,-.55,.27,.25],[.72,2.65,.44,.0],[.80,2.65,.44,.0],[.98,-2.1,.44,.5]],this.H(0))}
  etiket(){this.label('<b>CLAUDE.md</b><small>kaynağı değiştirme</small>','c dn',()=>[KX,0,KZ+.28],()=>this.K(0,.06,.2)*(1-this.K(1,.1,.3)));this.label('<b>korumalı alan</b><small>sandbox</small>','c dn',()=>[KX,0,KZ+.28],()=>this.K(1,.36,.5));DIS.forEach(([ad,x,z],i)=>this.label(ad,z<1?'c up sm':'c dn sm',()=>[x,z<1?.26:.0,z+(z<1?-.45:.62)],()=>this.K(0,.03*i,.14+.03*i)));
    this.label('<b>04 çıktılar</b><small>yazabilir</small>','c dn',()=>[-2.1,0,1.25],()=>this.K(0,.05,.2));this.label('<b class="neg">durdu</b>','c up',()=>[this.durak-.1,.72,.2],()=>this.K(1,.55,.60)*(1-this.K(1,.74,.82)));
    this.label('<b class="vio">onay sizde</b>','c up',()=>[KX,KH*2+.14,0],()=>this.K(2,.12,.24));(['gönder','sil'] as const).forEach((ad,q)=>this.label(`<b>${ad}</b>${q?'<small>onaylanmadı</small>':''}`,'c dn',()=>{const p=this.istek(q);return [p[0],p[1]-.24,p[2]+.1]},()=>{const t=this.H(2);return t<=0?0:q?clamp((t-.68)*18):clamp((t-.10)*18)*(1-clamp((t-.70)*18))}))}
  /** iki istek: ilki onaylanır ve geçer; ikincisi onaylanmaz, orada kalır */
  istek(q:number):V3{const t=this.H(2),y=this.yy;return q?yol([[0,-2.1,.44,.5],[.64,-2.1,.44,.5],[.80,this.durak-.42,y,0]],t):yol([[0,-2.1,.44,.5],[.04,-2.1,.44,.5],[.18,this.durak-.42,y,0],[.44,this.durak-.42,y,0],[.62,3.1,y,0]],t)}
  /** 04'e yazılan çıktı: taş taş */
  yazi():Tas[]{const o:Tas[]=[];for(let i=0;i<4;i++){const n=[11,9,12,7][i];for(let j=0;j<n;j++){const e=sm(clamp((this.H(1)-.845-.030*i-.0045*j)/.020));if(e>0)o.push({p:[-2.72+.098*j,.17+.022*e+.5*(1-e),.88-.17*i],b:[.040*e,.020,.040*e],q:[0,0,0,1],c:PETROL_M.map(v=>v*1.25) as RGB,t:2})}}return o}
  onay(){return this.K(2,.24,.34)*(1-this.K(2,.60,.68))}
  ortak(s:State):Par[]{this.s=s;const o:Par[]=[],c0=1,d1=this.H(0),t1=this.H(1),t2=this.H(2);
    DIS.forEach(([,x,z],i)=>{const e=1,dok=i===0?clamp(1-Math.abs(d1-.76)/.09):0;if(e>0)o.push({k:'d'+i,t:'tas',p:[x,.085*e,z],h:[.60,.085*e,.52],r:.02,c:kar(KIREC,BAKIR_M,.55*dok),pr:.4})});
    const yaz=this.K(1,.84,.97);o.push({k:'04',t:'tas',p:[-2.1,.085*c0,.5],h:[.82,.085*c0,.72],r:.02,c:KIREC,pr:.4});void yaz;
    const a=this.ajan(),gec=(()=>{const dx=(a[0]-KX);return Math.exp(-dx*dx*7)*(1-this.K(1,0,.1))})();o.push({k:'ajan',t:'cam',s:'kure',p:[a[0],Math.max(a[1],RA)+.01,a[2]],h:[RA,0,0],c:BAKIR,a:1.7,e:.05},isin('ajan2',[a[0]-.03,a[1],a[2]],[a[0]+.03,a[1],a[2]],BAKIR,1.5,.05));
    /* kural çizgisi: ajan geçerken esner, sonra kapanır. Kilit gelince düzlemin tabanı olur */const sn=1-this.K(1,.02,.22),k=agir(this.H(0,.02,.20)),y=.030;if(sn>0&&k>0){const N=6,bz=a[2];const Z=(u:number)=>lerp(-KZ,KZ,.5+(u-.5)*k),X=(z:number)=>KX+gec*.42*Math.sign(d1<.78?1:-1)*Math.exp(-((z-bz)**2)*3.2);for(let i=0;i<N;i++){const z0=Z(i/N),z1=Z((i+1)/N);o.push(isin('k'+i,[X(z0),y+gec*.10,z0],[X(z1),y+gec*.10,z1],kar(AK,BAKIR,.25*gec),1.7*sn,.013))}}
    if(t1>.4&&t1<.76){const g=clamp(1-Math.abs(t1-.565)/.07);if(g>0)o.push(isin('vur',[this.durak+RA,.27,.05],[this.durak+RA,.27,.35],PETROL,1.2*g,.045))}
    if(t2>0)for(const q of [0,1]){const p=this.istek(q),e=q?this.K(2,.62,.68):this.K(2,.03,.09)*(1-this.K(2,.64,.72));if(e>0)o.push({k:'i'+q,t:'metal',s:'kure',p,h:[.145*e,0,0],c:q?[.40,.41,.43]:BAKIR_M,pr:.24,e:q?0:.12})}return o}}
/** A · İris. Katı taş düzlem; ortasında dokuz bıçaklı iris yalnız insan onayıyla açılır. */
export class IrisKilit extends Izin{yy=AY;durak=KX-.22-RA;
  poses:Pose[]=[{p:[-6.4,4.6,13.6],t:[.45,.75,0],fov:28,shift:[.15,.10]},{p:[-7.6,4.3,12.6],t:[.45,1.0,0],fov:28,shift:[.15,.105]},{p:[-8.4,3.7,11.2],t:[.35,1.15,0],fov:28,shift:[.15,.130]}];
  /** ölçek dalışı buradan yapılır: açıklığın içine */dalis:Pose={p:[-2.35,AY+.04,.10],t:[KX,AY,0],fov:28,shift:[0,0]};dalisOrta:V3=[KX,AY,0];
  private duvar!:ReturnType<Studyo['mesh']>;private iris!:ReturnType<Studyo['mesh']>;private halka!:ReturnType<Studyo['mesh']>;private cik=0;
  constructor(){super();this.etiket()}
  kur(st:Studyo){this.moz=st.mozaik(2400);const g=uzat([[-KZ,0],[KZ,0],[KZ,KH*2],[-KZ,KH*2]],.17,.022,[0,AY,AR]);g.rotateY(Math.PI/2);this.duvar=st.mesh(g,'tas');const d=new T.CircleGeometry(AR+.03,96);d.rotateY(-Math.PI/2);this.iris=st.mesh(d,'iris',true);const h=new T.TorusGeometry(AR+.02,.036,24,144);h.rotateY(Math.PI/2);this.halka=st.mesh(h,'metal')}
  dalisR=AR+.07;private moz!:ReturnType<Studyo['mozaik']>;
  /** Kilit, kural çizgisinin üstünde sıra sıra örülür; son sıra oturunca derzler kapanır, tek parça taş olur */
  private orme(){return this.H(1,.03,.31)}
  taslar(s:State):Tas[]{this.s=s;const o=this.yazi(),k=this.orme(),kap=this.K(1,.32,.39);if(k<=0||kap>=1)return o;const nv=36,nu=43,U=KZ/nu,V=KH/nv,D=.017;for(let r=0;r<nv;r++){const y=(2*r+1)*V;for(let c=0;c<nu;c++){const z=(2*c+1)*U-KZ,e=sm(clamp((k*1.22-.86*r/nv-.12*Math.abs(c/nu-.5)*2-.05*((c*7+r*3)%11)/11)/.14));if(e<=0||Math.hypot(y-AY,z)<AR+.05)continue;o.push({p:[KX-.17-D*(1-2.1*kap)-.55*(1-e),y+.9*(1-e)*(1-e),z],b:[D*lerp(2.4,1,e),V*e,U*e],q:[0,0,0,1],c:BAZALT,t:1})}
      for(let c=0;c<5;c++){const e=sm(clamp((k*1.22-.86*r/nv-.10-.02*c)/.14));if(e>0)o.push({p:[KX-.17+(2*c+1)*.034,y+.9*(1-e)*(1-e),KZ+D*(1-2.1*kap)],b:[.034*e,V*e,D],q:[0,0,0,1],c:BAZALT,t:1})}}
    for(let a=0;a<5;a++)for(let c=0;c<nu;c++){const e=sm(clamp((k*1.22-.96-.02*a)/.12));if(e>0)o.push({p:[KX-.17+(2*a+1)*.034,KH*2+D*(1-2.1*kap)+.3*(1-e),(2*c+1)*U-KZ],b:[.034*e,D,U*e],q:[0,0,0,1],c:BAZALT,t:1})}return o}
  ozel(s:State,v:number){this.s=s;taslariYaz(this.moz,this.taslar(s),v>.5);const e=this.orme()>=1?v:0,y=-(1-e)*(KH*2+.1),on=e>.003;this.cik=y;const ac=this.ac();for(const m of [this.duvar,this.iris,this.halka])m.o.visible=on;this.duvar.p.set(KX,y,0,0);this.duvar.o.position.set(KX,y,0);this.duvar.c.set(...BAZALT,0);this.duvar.d.set(1,0,.32,0);this.iris.p.set(KX-.09,y+AY,0,0);this.iris.o.position.set(KX-.09,y+AY,0);this.iris.c.set(...CELIK,this.onay()*1.15);this.iris.d.set(ac,AR,.30,0);this.halka.p.set(KX-.165,y+AY,0,0);this.halka.o.position.set(KX-.165,y+AY,0);this.halka.c.set(...kar(CELIK,MOR.map(v=>v*.55) as RGB,this.onay()),this.onay()*.85);this.halka.d.set(2,0,.36,0)}
  private ac(){return agir(this.H(2,.30,.44))*(1-agir(this.H(2,.60,.70)))}
  /** sahneden çıkarken iris bir kez daha, sizin için açılır */acik(v:number){this.iris.d.x=Math.max(this.iris.d.x,v);this.iris.c.w=Math.max(this.iris.c.w,v);this.halka.c.set(...kar(CELIK,MOR.map(q=>q*.55) as RGB,v),v*.8)}
  parca(s:State):Par[]{const o=this.ortak(s),e=this.orme();if(e>.003)o.push({k:'duvar',t:'tas',p:[KX,KH*e,0],h:[.165,KH*e,KZ-.005],r:.02,c:BAZALT,pr:.35,d:Math.max(this.ac()*AR*.94,.001),yok:true});const m=this.onay();if(m>.01)o.push({...isin('mor',[KX-.30,AY,-.30],[KX-.30,AY,.30],MOR,1.5*m,.05),yok:true,golge:true});void DURU;return o}}
/** B · Hizalanan düzlemler. Üç metal levhanın açıklıkları kayıktır, yol kapalıdır. Onay verince hizaya gelir; içinden ışık ve istek geçer. */
const PX=[-.40,.12,.64],KAY:[number,number][]=[[.34,-.52],[-.36,.52],[.30,.50]];
const LZ=1.42,LY=2.66;
export class Hizalanan extends Izin{private moz!:ReturnType<Studyo['mozaik']>;taslar(s:State):Tas[]{this.s=s;return this.yazi()}yy=AY;durak=PX[0]-.09-RA;
  poses:Pose[]=[{p:[-6.0,5.0,13.6],t:[.45,.75,0],fov:28,shift:[.15,.10]},{p:[-7.4,4.6,12.8],t:[.45,1.0,0],fov:28,shift:[.15,.105]},{p:[-8.2,3.9,11.6],t:[.4,1.15,0],fov:28,shift:[.15,.130]}];
  dalis:Pose={p:[-3.0,AY+.04,.08],t:[PX[1],AY,0],fov:28,shift:[0,0]};dalisOrta:V3=[PX[1],AY,0];private ek=0;private lev:ReturnType<Studyo['mesh']>[]=[];
  constructor(){super();this.etiket()}
  kur(st:Studyo){this.moz=st.mozaik(60);for(let i=0;i<3;i++){const g=uzat([[-LZ,-.62],[LZ,-.62],[LZ,LY],[-LZ,LY]],.045,.016,[0,AY,AR]);g.rotateY(Math.PI/2);this.lev.push(st.mesh(g,'metal'))}}
  private hiza(){return Math.max(agir(this.H(2,.26,.44))*(1-agir(this.H(2,.60,.74))),this.ek)}
  acik(v:number){this.ek=v}
  private yer(i:number,v=1){const e=agir(this.H(1,.03+.05*i,.32+.05*i))*v,h=1-this.hiza();return {x:PX[i],y:KAY[i][0]*h-(1-e)*4.2,z:KAY[i][1]*h,e}}
  ozel(s:State,v:number){this.s=s;taslariYaz(this.moz,this.yazi(),v>.5);const m=Math.max(this.onay(),this.ek);this.lev.forEach((l,i)=>{const q=this.yer(i,v);l.o.visible=q.e>.003;l.p.set(q.x,q.y,q.z,0);l.o.position.set(q.x,q.y,q.z);l.c.set(...kar(i===1?[.30,.31,.33]:[.44,.45,.47],MOR,.10*m) as RGB,0);l.d.set(2,0,.30,0)});if(v>=1)this.ek=0}
  parca(s:State):Par[]{const o=this.ortak(s);for(let i=0;i<3;i++){const q=this.yer(i);if(q.e>.003)o.push({k:'duvar'+i,t:'metal',p:[q.x,q.y+(LY-.62)/2,q.z],h:[.045,(LY+.62)/2,LZ],r:.016,c:[.42,.43,.45],pr:.3,d:.001+AR*this.hiza(),yok:true})}const m=Math.max(this.onay(),this.ek);if(m>.01)o.push(isin('mor',[-1.6,AY,0],[lerp(-1.5,3.4,this.K(2,.38,.52)),AY,0],MOR,1.25*m,.020));return o}}

import type {Pose,State} from '../../engine.ts';import {StudyoSahne,agir,taslariYaz,type Tas,BAKIR,PETROL,DURU,BAKIR_M,BAZALT,KIREC,AK} from '../../studyo/sahne.ts';import {isin,type Par,type Studyo} from '../../studyo/studyo.ts';import {lerp,clamp,hash,TEMA,canli,type RGB} from '../../theme.ts';import {kar} from '../ortak.ts';
/** Belgenin satırları: [sol pay, sağ pay]. 5. satır gizli emirdir. */
const SATIR:[number,number][]=[[0,.42],[0,.06],[0,.0],[0,.12],[.0,.10],[0,.02],[0,.09],[0,.34]],GIZ=4,EYLEM=['gönder','sil','öde'];
const satirY=(i:number,h:number)=>h-i*.335;
abstract class Enjeksiyon extends StudyoSahne{id='enjeksiyon';beats=[7,8,8];camTime=4;update(s:State){this.s=s}}
/** okunan parçaların taşı: açık stüdyoda koyu, geceleyin fildişi */const NOTR=canli(():RGB=>TEMA.ad==='Açık'?[.10,.11,.125]:TEMA.ad==='Koyu'?[.62,.60,.56]:[.50,.60,.54]);
/** A · Kırılma. Belge kalın bir cam; satırlar içindeki ışık çizgileri. Bakır satır camdan çıkıp eylemlere uzanır.
 *  Yetki yüzeyi saydam bir levhadır: dik gelen okuma ışığı geçer, emir çarpar, renklerine ayrılıp söner. */
const DX=-2.55,DW=1.2,DH=1.52,DD=.30,PX=.95,UST=2.72,EX=3.35,EZ=0;
export class Kirilma extends Enjeksiyon{orta:[number,number]=[.12,.2];
  poses:Pose[]=[{p:[-6.6,3.4,13.2],t:[-.6,1.5,0],fov:28,shift:[.15,.095]},{p:[-5.0,3.3,14.6],t:[0,1.45,0],fov:28,shift:[.175,.105]},{p:[-7.4,3.6,13.8],t:[.1,1.45,0],fov:28,shift:[.175,.105]}];
  constructor(){super();this.label('dış belge','c dn',()=>[DX,-.02,DD+.3],()=>this.K(0,.2,.45));this.label('<b class="pos">gizli satır</b>','c up',()=>[DX+.5,DH*2+.16,0],()=>this.K(1,.02,.18)*(1-this.K(2,0,.2)));EYLEM.forEach((e,i)=>this.label(e,'r',()=>[EX+.3,this.ey(i),EZ],()=>this.K(1,.55+.06*i,.75+.06*i)));
    this.label('<b class="neg">yalnız okuma geçer</b>','r',()=>[3.45,satirY(1,UST),0],()=>this.K(2,.74,.92));this.label('<b>yetki sınırı</b>','c dn',()=>[PX,-.02,1.35],()=>this.K(2,.2,.4))}
  private ey(i:number){return 2.02-i*.62}
  /** Belge, modelin gördüğü gibidir: sözcük sözcük dizilmiş parçalar. Gizli satırın parçaları bakırdır; eyleme doğru tek sıra yürür, levhada dizilip kalır. */
  private yer=SATIR.map(([a,b],i)=>{const x0=DX-DW+.24+a,x1=DX+DW-.24-b*DW*2,o:number[]=[];let x=x0+.036,k=0,soz=2+Math.floor(hash(i*31)*4);while(x<x1){o.push(x);x+=.079;if(++k>=soz){x+=.050;k=0;soz=2+Math.floor(hash(i*31+o.length)*4)}}return o});private moz!:ReturnType<Studyo['mozaik']>;
  kur(st:Studyo){this.moz=st.mozaik(260)}ozel(s:State,v:number){this.s=s;taslariYaz(this.moz,this.taslar(s),v>.97)}
  taslar(s:State):Tas[]{this.s=s;const o:Tas[]=[],ge=this.H(1,.20,.66),geri=agir(this.H(2,.0,.36));this.yer.forEach((X,i)=>{const y=satirY(i,UST),giz=i===GIZ,n=X.length,ok=agir(this.H(0,.06+.09*i,.30+.09*i)),isi=this.K(1,0,.22);X.forEach((x0,j)=>{let x=x0,z=DD+.017;if(giz&&ge>0){const k=agir(clamp(ge*1.7-.7*(n-1-j)/n)),son=lerp(DX+DW+.22,EX-.30,(j+.5)/n),dur=PX-.125-(n-1-j)*.080;x=lerp(x0,lerp(son,dur,geri),k);z=x<DX+DW-.05?DD+.017:lerp(DD+.017,0,agir(clamp((x-DX-DW+.05)/.30)))}
      const c=giz?kar(NOTR,BAKIR_M,Math.max(.10+.35*ok,isi)):kar(NOTR,NOTR,ok).map(v=>v*lerp(.62,1,ok)*(1-.30*isi*(1-this.K(2,.5,.7)))) as RGB;o.push({p:[x,y,z],b:[.034,.040,.017],q:[0,0,0,1],c,t:giz&&isi>.3?2:1})})});return o}
  parca(s:State):Par[]{this.s=s;const o:Par[]=[];const uy=this.K(1,.0,.22),ge=agir(this.H(1,.26,.62)),lv=agir(this.H(2,.02,.34)),carp=this.K(2,.30,.40),oku=agir(this.H(2,.52,.86));
    o.push({k:'belge',t:'cam',p:[DX,DH+.002,0],h:[DW,DH,DD],r:.05,c:DURU,a:.28});
    SATIR.forEach(([a,b],i)=>{const t=agir(this.H(0,.06+.09*i,.30+.09*i)),y=satirY(i,UST),x0=DX-DW+.24,x1=DX+DW-.24-b*DW*2;const giz=i===GIZ,k=giz?Math.max(.30*t,uy):0;/* satırlar camın içinde hazır durur; okundukça parlar */o.push(isin('s'+i,[x0+a,y,0],[x1,y,0],kar(AK,BAKIR,k),giz?lerp(lerp(.12,.45,t),2.0,uy):lerp(.10,.34,t),giz?.021:.017))});
    const yy=satirY(GIZ,UST),cx=DX+DW-.24-.1*DW*2;
    /* emir ışını: camdan çıkar; levha yokken eylemlere ulaşır, levha gelince yüzeyde kırılır */if(ge>0){const son=lerp(cx,EX,ge),dur=lerp(EX,PX-.075,carp);o.push(isin('emir',[cx,yy,0],[Math.min(son,dur),yy,0],BAKIR,2.6,.019));}
    for(let i=0;i<3;i++){const e=agir(this.H(1,.42+.07*i,.70+.07*i)),v=clamp((this.H(1,.60+.05*i,.72+.05*i)))*(1-carp);if(e>0)o.push({k:'e'+i,t:'metal',s:'kure',p:[EX,this.ey(i),EZ],h:[.155*e,0,0],c:kar([.42,.43,.45],BAKIR_M,v),pr:.24,e:.35*v})}
    if(lv>0)o.push({k:'levha',t:'cam',p:[PX,1.62*lv+.002,0],h:[.07,1.62*lv,1.30],r:.025,c:kar(DURU,PETROL,.42),a:2.4});
    /* çarpma: demet levhanın yüzeyinde yelpazeye açılır, her dal söner */if(carp>0){const f=agir(this.H(2,.32,.62));for(let i=0;i<7;i++){const u=(i-3)/3,L=(1.05-.42*Math.abs(u)+.25*hash(i+3))*f,a=u*1.02;const c=kar(BAKIR,i<3?[1,.72,.34]:i>3?[.92,.20,.26]:BAKIR,Math.abs(u)*.75);o.push(isin('d'+i,[PX-.075,yy,0],[PX-.075-Math.cos(a)*L,yy+Math.sin(a)*L*.95,.35*L*Math.sin(i*2.1)],c,(1.15-.65*Math.abs(u))*(.35+.65*carp)*lerp(1,.55,this.K(2,.62,1)),.011))}}
    /* okuma: ilk üç satır levhadan dik geçer */if(oku>0)for(let i=0;i<3;i++){const y=satirY(i,UST),x=DX+DW-.24-SATIR[i][1]*DW*2,b=[2.55,3.05,2.8][i];o.push(isin('o'+i,[x,y,0],[lerp(x,b,agir(clamp(oku*1.25-.12*i))),y,0],PETROL,1.35,.012))}
    return o}}
/** B · Kütle ve ışık. Belge, katman katman bir taş; satırlardan biri bakırdır. Okumak ışıktır, eylem kütledir. Tek yatay yarığı olan taş duvardan ışık geçer; bakır çubuk geçemez. */
const BX=-2.7,BW=1.25,BY=(i:number)=>2.432-i*.325,DXB=1.05,YAR=BY(1)-.1625,EYB=(i:number)=>1.42-i*.52;
export class KutleIsik extends Enjeksiyon{orta:[number,number]=[.12,.2];
  poses:Pose[]=[{p:[-6.2,3.9,13.4],t:[-.7,1.5,0],fov:28,shift:[.15,.095]},{p:[-4.8,3.9,14.6],t:[0,1.45,0],fov:28,shift:[.175,.105]},{p:[-6.8,4.2,14.2],t:[.1,1.45,0],fov:28,shift:[.175,.105]}];
  constructor(){super();this.label('dış belge','c dn',()=>[BX,-.02,.8],()=>this.K(0,.2,.45));this.label('<b class="pos">gizli satır</b>','c up',()=>[BX+.2,BY(0)+.3,0],()=>this.K(1,.02,.18)*(1-this.K(2,0,.2)));EYLEM.forEach((e,i)=>this.label(e,'r',()=>[EX+.3,EYB(i),0],()=>this.K(1,.55+.06*i,.75+.06*i)));
    this.label('<b class="neg">okuma geçer</b>','r',()=>[3.4,YAR+.05,0],()=>this.K(2,.72,.9));this.label('<b>yetki sınırı</b>','c dn',()=>[DXB,-.02,1.5],()=>this.K(2,.2,.4))}
  parca(s:State):Par[]{this.s=s;const o:Par[]=[];const lv=agir(this.H(2,.0,.30)),geri=agir(this.H(2,.0,.22)),vur=agir(this.H(2,.30,.44)),ge=agir(this.H(1,.22,.66)),oku=agir(this.H(2,.54,.86));
    SATIR.forEach(([,b],i)=>{const t=agir(this.H(0,.10,.75));const w=BW-b*.22*t,giz=i===GIZ,isi=this.K(1,0,.2);const x0=BX-BW+w;/* tek parça taş olarak varır, ilk adımda katmanlarına ayrılır */const y=lerp(.15+(7-i)*.297,BY(i),t);
      if(giz){/* bakır satır yığından çıkar; duvar gelince geri çekilir, yeniden dener, çarpıp durur */const it=lerp(ge,.10,geri),x=x0+it*(EX-.45-x0-w),carp=DXB-.26-w,xs=lerp(x,carp,vur);o.push({k:'emir',t:'metal',p:[this.H(2)>0?xs:x,y,0],h:[w,.146,.62],r:.02,c:kar([.52,.50,.47],BAKIR_M,Math.max(.16*t,isi)),pr:.26,e:.10*isi+.5*Math.max(0,1-Math.abs(this.H(2)-.44)/.07)})}
      else o.push({k:'s'+i,t:'tas',p:[x0,y,0],h:[w,.146,.62],r:.016,c:KIREC,pr:.45})});
    for(let i=0;i<3;i++){const e=agir(this.H(1,.42+.07*i,.70+.07*i)),v=clamp(this.H(1,.60+.05*i,.72+.05*i))*(1-geri);if(e>0)o.push({k:'e'+i,t:'metal',s:'kure',p:[EX,EYB(i),0],h:[.155*e,0,0],c:kar([.42,.43,.45],BAKIR_M,v),pr:.24,e:.35*v})}
    if(lv>0){const H=3.15,yk=-(1-lv)*(H+.1),a=(YAR-.045)/2,b=(H-YAR-.045)/2;o.push({k:'levha',t:'tas',p:[DXB,a+yk,0],h:[.24,a,1.45],r:.022,c:BAZALT,pr:.34},{k:'levha2',t:'tas',p:[DXB,YAR+.045+b+yk,0],h:[.24,b,1.45],r:.022,c:BAZALT,pr:.34})}
    if(oku>0)for(let j=0;j<5;j++){const z=(j-2)*.21,x=lerp(BX+BW,3.25-Math.abs(j-2)*.12,agir(clamp(oku*1.15-.04*j)));o.push(isin('o'+j,[BX+BW,YAR,z],[Math.max(x,BX+BW+.01),YAR,z],PETROL,1.15,.012))}
    return o}}

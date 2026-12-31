import * as T from 'three';import type {Studyo} from './studyo.ts';import {uzat,BAZALT,CELIK,MOR} from './sahne.ts';import type {RGB} from '../theme.ts';
const kar=(a:RGB,b:RGB,t:number):RGB=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/** Onay düzlemi: x yönüne bakan taş levha, ortasında yalnız insanın açtığı dokuz bıçaklı iris. Bütün onay sahneleri bunu paylaşır. */
export class OnayIrisi{private duvar;private iris;private halka;
  constructor(st:Studyo,readonly o:{kz:number;h:number;ay:number;ar:number;kal:number}){const {kz,h,ay,ar,kal}=o,g=uzat([[-kz,0],[kz,0],[kz,h],[-kz,h]],kal,.02,[0,ay,ar]);g.rotateY(Math.PI/2);this.duvar=st.mesh(g,'tas');const d=new T.CircleGeometry(ar+.03,96);d.rotateY(-Math.PI/2);this.iris=st.mesh(d,'iris',true);const t=new T.TorusGeometry(ar+.02,.032,24,144);t.rotateY(Math.PI/2);this.halka=st.mesh(t,'metal')}
  /** e: yerden çıkış · ac: açıklık · mor: onay ışığı */
  poz(x:number,e:number,ac:number,mor:number,z=0){const {h,ay,ar,kal}=this.o,y=-(1-e)*(h+.1),xi=x-kal*.55,xh=x-kal;for(const m of [this.duvar,this.iris,this.halka])m.o.visible=e>.003;const k=(m:typeof this.duvar,a:number,b:number)=>{m.p.set(a,b,z,0);m.o.position.set(a,b,z)};k(this.duvar,x,y);k(this.iris,xi,y+ay);k(this.halka,xh,y+ay);
    this.duvar.c.set(...BAZALT,0);this.duvar.d.set(1,0,.32,0);this.iris.c.set(...CELIK,mor*1.15);this.iris.d.set(ac,ar,.30,0);this.halka.c.set(...kar(CELIK,MOR.map(v=>v*.55) as RGB,mor),mor*.85);this.halka.d.set(2,0,.36,0)}}

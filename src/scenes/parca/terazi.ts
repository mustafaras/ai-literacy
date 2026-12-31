import * as T from 'three';import {malzeme,mesh,torna,boru,Coklu,type Acil} from './malzeme.ts';
/** Sönümlü salınım: p=0'da 0, p=1'de tam 1 ve hızı sıfır. Kol hesaplanan açıda durur. */
export const sal=(p:number)=>p<=0?0:p>=1?1:1-Math.cos(11*p)*Math.exp(-3.6*p)*(1-p)**2;
/** Fark 1 puan iken kolun açısı (rad) */
export const ACI=.42;
export type TerOlcu={yari:number;h:number;ip:number;kefe:number;kadran:number};
export const kefeUc=(o:TerOlcu,sg:number,aci:number):[number,number]=>[sg*o.yari*Math.cos(aci),o.h+sg*o.yari*Math.sin(aci)];
/** Kefe içindeki yerel noktayı dünyaya taşır (y kefe tabanından) */
export const kefeIci=(o:TerOlcu,sg:number,aci:number,sark:number,x:number,y:number,z:number):[number,number,number]=>{const u=kefeUc(o,sg,aci),Y=y-o.ip+.02+.07*Math.min(1,Math.hypot(x,z)/o.kefe)**3,c=Math.cos(sark),s=Math.sin(sark);return [u[0]+x*c-Y*s,u[1]+x*s+Y*c,z]};
export class TeraziModel{readonly g=new T.Group();readonly acil:Acil={value:0};private kol=new T.Group();private kefe:T.Group[]=[];private izler:T.Mesh[]=[];
  constructor(readonly o:TerOlcu){const {g,kol}=this,{yari:L,h:H,ip,kefe:R,kadran:D}=o,mt=malzeme('metal',this.acil),dm=malzeme('koyu',this.acil),k1=malzeme('kor',this.acil),k2=malzeme('buz',this.acil);
    g.add(mesh(torna([[0,0],[1.2,0],[1.2,.07],[1.12,.12],[.98,.13],[.98,.2],[.93,.25],[.7,.28],[.34,.36],[.2,.55],[.15,.8],[.19,.86],[.19,.92],[.13,.98],[.095,H*.62],[.085,H-.42],[.15,H-.36],[.17,H-.28],[.12,H-.2],[.07,H-.08],[0,H-.05]]),mt));
    const mf=mesh(new T.CylinderGeometry(.105,.105,.34,40),dm,0,H,0);mf.rotation.x=Math.PI/2;g.add(mf);
    /* kol: ortada kalın, uçlara incelen kiriş */const s=new T.Shape(),t=(x:number)=>.028+.105*(1-Math.abs(x)/L)**1.25,n=40;for(let i=0;i<=n;i++){const x=-L+2*L*i/n;i?s.lineTo(x,t(x)):s.moveTo(x,t(x))}for(let i=n;i>=0;i--){const x=-L+2*L*i/n;s.lineTo(x,-t(x)*.75)}
    const kg=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:4});kg.translate(0,0,-.035);kol.add(mesh(kg,mt));for(const q of [-1,1]){kol.add(mesh(new T.SphereGeometry(.062,24,16),mt,q*L,.02,0))}
    /* ibre */const ib=new T.CylinderGeometry(.008,.034,D-.06,14);ib.translate(0,(D-.06)/2,.13);kol.add(mesh(ib,dm));kol.position.y=H;g.add(kol);
    /* kadran: sol yarısı “soğuk” yönü, sağ yarısı “sıcak” yönü */const yay=(a:number,b:number,r:number)=>boru(Array.from({length:13},(_,i)=>{const q=a+(b-a)*i/12;return new T.Vector3(-r*Math.sin(q),H+r*Math.cos(q),.02)}),.017);
    g.add(mesh(yay(.012,ACI,D),k1),mesh(yay(-.012,-ACI,D),k2),mesh(yay(-ACI,ACI,D+.3),mt));for(const q of [-1,1])g.add(mesh(boru([new T.Vector3(0,H,-.06),new T.Vector3(-q*(D+.3)*Math.sin(ACI),H+(D+.3)*Math.cos(ACI),.0)],.012,2),mt));
    const cz=new Coklu(new T.BoxGeometry(1,1,1),dm,21);for(let i=0;i<21;i++){const v=(i-10)/10,q=v*ACI,b=i%10===0?.26:i%5===0?.19:.1,r=D+.03+b/2;cz.koy(i,-r*Math.sin(q),H+r*Math.cos(q),.02,.012,b,.012,0,0,q)}cz.bit();cz.mesh.castShadow=false;g.add(cz.mesh);
    for(let i=0;i<4;i++){const m=mesh(new T.CylinderGeometry(.011,.011,.24,8),i%2?k2:k1);m.visible=false;g.add(m);this.izler.push(m)}
    /* kefeler: zincir halkaları kefeyle birlikte asılıdır */const hg=new T.TorusGeometry(.03,.0085,8,16);hg.scale(1,1.45,1);
    for(let q=0;q<2;q++){const K=new T.Group();K.add(mesh(torna([[0,-.045],[R*.6,-.03],[R*.93,.05],[R*1.02,.15],[R*1.045,.165],[R*1.035,.185],[R*1.0,.175],[R*.91,.085],[R*.6,.012],[0,0]],80),mt,0,-ip,0));
      const n=Math.round(ip/.066),z=new Coklu(hg,mt,n*3);for(let a=0;a<3;a++){const an=a*2.0944+.5,ex=R*Math.cos(an),ez=R*Math.sin(an),ey=-ip+.17,dir=new T.Vector3(ex,ey,ez).normalize(),Q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),dir);for(let i=0;i<n;i++){const u=(i+.5)/n,E=new T.Euler().setFromQuaternion(Q.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),i%2?1.5708:0)));z.koy(a*n+i,ex*u,ey*u,ez*u,1,ip/n/.075,1,E.x,E.y,E.z)}}z.bit();K.add(z.mesh);g.add(K);this.kefe.push(K)}}
  /** aci>0: sol kefe aşağıda. sark: kefelerin sarkaç açısı */
  poz(aci:number,sark=0){this.kol.rotation.z=aci;for(const q of [0,1]){const u=kefeUc(this.o,q?1:-1,aci);this.kefe[q].position.set(u[0],u[1],0);this.kefe[q].rotation.z=sark}}
  iz(i:number,aci:number,on:number){const m=this.izler[i],r=this.o.kadran+.17;m.visible=on>.01;m.scale.setScalar(Math.max(on,.01));m.position.set(-r*Math.sin(aci),this.o.h+r*Math.cos(aci),.05);m.rotation.z=aci}
}
/** Kefeye yığılan n taşın yerleri: alttan üste, her katta içten dışa, tümsek biçimli */
export function yigin(n:number,b:number,R:number,egim=.42){const o:[number,number,number][]=[];for(let k=0;o.length<n&&k<60;k++){const r=Math.max(b*1.2,R-k*b*egim),m=Math.ceil(r/b),a=k*.61,c=Math.cos(a),s=Math.sin(a),L:[number,number,number][]=[];for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++){const x=i*b,z=j*b;if(x*x+z*z<=r*r)L.push([x*c-z*s,b*(k+.5),x*s+z*c])}L.sort((p,q)=>p[0]**2+p[2]**2-q[0]**2-q[2]**2);o.push(...L)}return o.slice(0,n)}

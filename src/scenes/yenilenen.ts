/** Eski sahnelerin yenilenen eşyası: hesap ve taş düzeni aynı kalır, kaba taş yığını yerine ortak modeller gelir. */
import * as T from 'three';import type {Def,Basit} from './ortak.ts';import type {} from '../tiles.ts';import * as b4 from './b4.ts';import {malzeme,mesh} from './parca/malzeme.ts';import {lerp} from '../theme.ts';
type Ek={kur?:(S:Basit)=>void;taslar?:NonNullable<Def['tiles']>;guncelle?:NonNullable<Def['update']>};
const yenile=(d:Def,e:Ek):Def=>({...d,kur(S){d.kur?.(S);e.kur?.(S)},tiles(f,K,s,S){d.tiles(f,K,s,S);e.taslar?.(f,K,s,S)},update(K,s,S){d.update?.(K,s,S);e.guncelle?.(K,s,S)}});
const kut=(g:T.Group,m:T.Material,w:number,h:number,d:number,x:number,y:number,z:number)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,x,y,z);g.add(o);return o};
/* sohbet ve proje: dört tepsi */
export const sohbet=yenile(b4.sohbet,{kur(S){const g=new T.Group(),d=malzeme('demir');for(let k=0;k<4;k++){const x=-4.8+k*3.2;kut(g,d,2.0,.05,1.6,x,-.0,0);for(const q of [-1,1]){kut(g,d,.05,.42,1.6,x+q*1.0,.2,0);kut(g,d,2.0,.42,.05,x,.2,-.8*q)}}S.group.add(g);(S as any).tep=g},guncelle(K,s,S){const e=K(2,.0,.35)*s.vis,g=(S as any).tep as T.Group;g.visible=e>.01;g.position.y=lerp(-.5,0,e)}});

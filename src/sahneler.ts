import type {Scene} from './engine.ts';import {SIRA} from './sira.ts';import {Basit,type Def} from './scenes/ortak.ts';
import {Kapak} from './scenes/kapak.ts';import {Noron} from './scenes/noron.ts';import {Terazi} from './scenes/terazi.ts';import {Model} from './scenes/model.ts';import {Kayip} from './scenes/kayip.ts';import {KaraKutu} from './scenes/karakutu.ts';import {Ofis} from './scenes/ofis.ts';
import * as b1 from './scenes/b1.ts';import * as b2 from './scenes/b2.ts';import * as b3 from './scenes/b3.ts';import * as b4 from './scenes/b4.ts';import * as b5 from './scenes/b5.ts';
import * as y1 from './scenes/y1.ts';import * as y2 from './scenes/y2.ts';import * as y3 from './scenes/y3.ts';import * as y4 from './scenes/y4.ts';import * as z1 from './scenes/z1.ts';import * as z2 from './scenes/z2.ts';import * as yn from './scenes/yenilenen.ts';import {temsil} from './scenes/temsil.ts';import {sinama} from './scenes/sinama.ts';import {terminal} from './scenes/terminal.ts';import {izin} from './scenes/izin.ts';
const D=new Map<string,Def>();for(const m of [b1,b2,b3,b4,b5,y1,y2,y3,y4,z1,{temsil,sinama,terminal,izin},yn,z2])for(const v of Object.values(m) as any[])if(v?.poses)D.set(v.id,v);
const OZEL:Record<string,()=>Scene>={kapak:()=>new Kapak(),noron:()=>new Noron(),'yapay-noron':()=>new Terazi(),model:()=>new Model(),kayip:()=>new Kayip(),'kara-kutu':()=>new KaraKutu(),ofis:()=>new Ofis()};
export const SAHNELER=()=>SIRA.map(i=>OZEL[i]?.()??new Basit(D.get(i)??(()=>{throw Error('Sahne yok: '+i)})()));
export {BOLUM} from './sira.ts';

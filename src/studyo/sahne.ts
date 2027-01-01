import * as T from 'three';import {Scene,type State} from '../engine.ts';import type {TileField} from '../tiles.ts';import {LIGHT,TEMA,canli,clamp,sm,type RGB} from '../theme.ts';import type {Par,Studyo} from './studyo.ts';import type {Tas} from './akis.ts';export type {Tas};export {agir} from './egri.ts';
/** Stüdyo sahnesi: taş alanı yerine parça listesi. parca() durumdan saf olarak hesaplanır; geçiş iki listeyi birbirine dönüştürür. */
export abstract class StudyoSahne extends Scene{readonly studyo=true;/** zeminde ışığın ortası: fon halesi x'i, zemin merkezi x'i */orta:[number,number]=[.12,.4];s!:State;
  abstract parca(s:State):Par[];/** nesnenin üstünde duran, anlam taşıyan taşlar */taslar(_s:State):Tas[]{return []}/** özel biçimleri kurar */kur(_st:Studyo){}/** özel biçimleri günceller; v: 0–1 görünürlük */ozel(_s:State,_v:number){}
  tiles(_f:TileField,s:State){this.s=s}
  /** yumuşak ve ham ilerleme */K=(k:number,a=0,c=1)=>this.s?sm(((this.s.b[k]??0)-a)/(c-a)):0;H=(k:number,a=0,c=1)=>this.s?clamp(((this.s.b[k]??0)-a)/(c-a)):0}
/** taş listesini mozaiğe yazar */
export const taslariYaz=(m:ReturnType<Studyo['mozaik']>,L:Tas[],gor:boolean)=>{m.o.visible=gor&&L.length>0;m.bas();L.forEach((t,i)=>t.b[0]>.001&&m.koy(t.p[0],t.p[1],t.p[2],t.c,1,t.t,3,i,t.b,t.q));m.bit()};
/** Anlam rengi, cam ve ışık için: en parlak kanalı 1'e yakın, ötekiler yumuşatılmış */
const cam=(f:()=>T.Color,g=.62)=>canli(():RGB=>{const c=f(),m=Math.max(c.r,c.g,c.b);return [c.r,c.g,c.b].map(v=>.97*Math.pow(v/m,g)) as RGB});
export const BAKIR=cam(()=>LIGHT.pos),PETROL=cam(()=>LIGHT.neg),MOR=cam(()=>LIGHT.vio),DURU:RGB=[.915,.972,.958];
export const BAKIR_M=cam(()=>LIGHT.pos,.56),PETROL_M=canli(():RGB=>{const m=Math.max(LIGHT.neg.r,LIGHT.neg.g,LIGHT.neg.b);return [LIGHT.neg.r,LIGHT.neg.g,LIGHT.neg.b].map(v=>.52*Math.pow(v/m,.7)) as RGB});
/** Taş ve koyu metal: temaya göre */
export const KIREC=canli(():RGB=>TEMA.ad==='Açık'?[.70,.655,.575]:TEMA.ad==='Koyu'?[.30,.30,.31]:[.275,.320,.290]),BAZALT=canli(():RGB=>TEMA.ad==='Açık'?[.135,.135,.14]:TEMA.ad==='Koyu'?[.135,.14,.155]:[.105,.150,.132]),CELIK:RGB=[.62,.63,.645];
/** Nötr ışık: açık stüdyoda mürekkep çizgi, koyuda beyaz ışık */
export const AK=canli(():RGB=>TEMA.ad==='Açık'?[.16,.17,.18]:[1,.96,.90]);
/** x–y düzleminde çizilen kapalı eğriyi z boyunca uzatır, kenarı pahlı */
export const uzat=(P:[number,number][],z:number,pah=.03,delik?:[number,number,number])=>{const S=new T.Shape(P.map(p=>new T.Vector2(...p)));if(delik){const h=new T.Path();h.absarc(delik[0],delik[1],delik[2]+pah,0,Math.PI*2,true);S.holes.push(h)}const g=new T.ExtrudeGeometry(S,{depth:z*2-pah*2,bevelEnabled:true,bevelSize:pah,bevelThickness:pah,bevelOffset:-pah,bevelSegments:3,curveSegments:64});g.translate(0,0,-z+pah);return g};
/** cam taşların bakırı: açık stüdyoda tuğlaya kaçmayan sarımsı bakır */export const BAKIR_C=canli(():RGB=>TEMA.ad==='Açık'?[.93,.445,.205]:[...BAKIR_M] as RGB);
/** cam taşların petrolü */export const PETROL_C=canli(():RGB=>TEMA.ad==='Açık'?[.075,.285,.375]:PETROL_M.map(v=>v*1.55) as RGB);

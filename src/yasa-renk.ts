import {ramp,temada,type RGB} from './theme.ts';
/** −1…1 ölçüsünü renge çeviren hazır tablo; tema değişince yenilenir */
const T:RGB[]=[];let kir=true;temada(()=>{kir=true});
export const renkKur=()=>{if(!kir)return;kir=false;for(let i=0;i<=80;i++){const v=i/40-1;T[i]=ramp(Math.abs(v)**.9*.92,v>=0)}};
export const GRI0=(v:number):RGB=>T[Math.max(0,Math.min(80,Math.round((v+1)*40)))];

import {clamp} from '../theme.ts';
/** Ağır, kontrollü eğri: yavaş kalkar, uzun yavaşlar */
export const agir=(x:number)=>{x=clamp(x);return x<.38?.5*Math.pow(x/.38,2.6):1-.5*Math.pow(1-(x-.38)/.62,2.6)};

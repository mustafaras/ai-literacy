import {yon,type Par,type V3} from './studyo.ts';
/** geçişte levhayı döndürür ya da kaydırır */
export const cevir=(L:Par[],aci:number,kay=0):Par[]=>L.map(x=>/^(levha|golge)/.test(x.k)?{...x,p:[x.p[0]+kay,x.p[1],x.p[2]] as V3,q:yon('y',2*Math.asin((x.q??[0,0,0,1])[1])+aci)}:kay?{...x,p:[x.p[0]+kay,x.p[1],x.p[2]] as V3}:x);

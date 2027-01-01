import {sm,clamp} from '../theme.ts';
/** Uzun taş yolda uçmaz: kalkarken tabanına iner, küçük bir taş olarak gider, varınca tabanından yükselir. Yarı boylar yerinde kısalır; merkezin ineceği payı döndürür */
export const kisal=(b:number[],k:number,en=.06)=>{const e=sm(clamp(k/.3))*(1-sm(clamp((k-.62)/.38)));if(e<=0)return 0;const y=b[1];for(let j=0;j<3;j++)if(b[j]>en)b[j]+=(en-b[j])*e;return y-b[1]};

/** Sayının okunuşuna göre ek: %61 → ’e, 1,41 → ’e, 0,67 → ’den. Ek elle yazılmaz; sayı değişince ek de değişir. */
const SON:Record<number,[string,string]>={0:['a','dan'],1:['e','den'],2:['ye','den'],3:['e','ten'],4:['e','ten'],5:['e','ten'],6:['ya','dan'],7:['ye','den'],8:['e','den'],9:['a','dan'],10:['a','dan'],20:['ye','den'],30:['a','dan'],40:['a','tan'],50:['ye','den'],60:['a','tan'],70:['e','ten'],80:['e','den'],90:['a','dan'],100:['e','den'],1000:['e','den'],1e6:['a','dan'],1e9:['a','dan']};
/** okunan son sözcüğün değeri: 61 → 1, 60 → 60, 1.200 → 100, 5,07 → 7 */
export const sonSoz=(s:string):number=>{const t=s.replace(/\./g,'').split(',').at(-1)!.replace(/\D/g,''),n=Number(t);if(!n)return 0;for(const b of [1e9,1e6,1000,100])if(n%b===0)return b;return n%10||n%100};
/** s: ekrandaki sayı; k: 'e' yönelme, 'den' ayrılma */
export const ek=(s:string,k:'e'|'den')=>s+'’'+SON[sonSoz(s)][k==='e'?0:1];

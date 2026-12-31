/** Uygulama ekranlarının ortak parçaları: beliren kutu, yazılan metin, imleç, pencere. */
export type Z=[number,number,number];const zz=(t:Z)=>t.join(',');
/** beliren parça; c: kaybolma zamanı */
export const z=(t:Z,h:string,cls='',c?:Z)=>`<div class="z ${cls}" data-z="${zz(t)}"${c?` data-c="${zz(c)}"`:''}>${h}</div>`;
export const zs=(t:Z,h:string,cls='',c?:Z)=>`<span class="z ${cls}" data-z="${zz(t)}"${c?` data-c="${zz(c)}"`:''}>${h}</span>`;
/** yazılan metin */
export const yaz=(t:Z,m:string,cls='')=>`<span class="yz ${cls}" data-y="${zz(t)}" data-m="${m.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"></span>`;
/** imleç: [evre+oran, x%, y%, tık?] */
export const imlec=(P:[number,number,number,number?][])=>`<i class="imlec" data-i='${JSON.stringify(P)}'><b></b></i>`;
export const ekr=(ad:string,g:string,o:{tip?:string;alt?:string}={})=>`<figure class="ekr ${o.tip??''}" data-from="0" data-to="99" aria-label="${ad.replace(/<[^>]+>/g,'')}"><div class="cam"><div class="bar"><i></i><i></i><i></i><span>${ad}</span></div><div class="ic">${g}</div></div>${o.alt?`<figcaption>${o.alt}</figcaption>`:''}</figure>`;
export const sat=(n:number,h:string,c='')=>`<p class="st ${c}"><u>${n}</u>${h}</p>`;

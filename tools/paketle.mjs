// Anlatıcılı tek dosya: dist/index.html + gömülü bölüm sesleri → dist/anlaticili.html. Ses yalnız gerekince ayrıştırılır.
// node tools/paketle.mjs [erkek kadin]  (sesler yazılmazsa ikisi de gömülür; tek ses dosyayı yarıya indirir)
import {readFileSync,writeFileSync} from 'node:fs';import {DOSYA,SESLER} from '../src/ses.ts';
const K=new URL('../',import.meta.url),S=process.argv.slice(2).length?process.argv.slice(2):SESLER,oku=(y,k)=>readFileSync(new URL('src/ses/'+y,K),k),h=readFileSync(new URL('dist/index.html',K),'utf8');
const B=S.flatMap(s=>DOSYA.map(d=>`<script type="application/json" id="ses-${s}-${d}">{"d":${oku(`${s}/${d}.json`,'utf8').trim()},"b":"${oku(`${s}/${d}.mp3`,'base64')}"}</script>`)).concat(`<script type="application/json" id="ses-calgi">${oku('calgi.json','utf8').trim()}</script>`),i=h.lastIndexOf('</body>');
if(i<0)throw Error('</body> yok');const o=h.slice(0,i)+B.join('')+h.slice(i);writeFileSync(new URL('dist/anlaticili.html',K),o);console.log(S.join(' + '),B.length,'ses dosyası',(o.length/1e6).toFixed(1),'MB');

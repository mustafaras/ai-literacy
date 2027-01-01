/** Çevrilmemiş metinleri toplar: node tools/dil.mjs [en|de] [çıktı.json]. Bütün sahneleri, adımları, bilim sayfalarını ve kapakları açar. */
import {ac} from './tarayici.mjs';import {pathToFileURL} from 'node:url';import {writeFileSync} from 'node:fs';
const [d='en',c]=process.argv.slice(2),b=await ac(),p=await b.newPage({viewport:{width:640,height:360}}),e=[];p.on('pageerror',x=>e.push(x.message));await p.goto(pathToFileURL('dist/index.html').href+`?hizli&kayit&2d&eksik&dil=${d}`);await p.waitForFunction(()=>window.genesis);
const r=await p.evaluate(()=>{const E=genesis.E;E.render=()=>{};for(let s=0;s<E.scenes.length;s++)for(let k=0;k<E.scenes[s].beats.length;k++)genesis.seek(s,k,1);for(let i=0;i<10;i++)genesis.kapak(i);genesis.yasa();return [...eksik]});
if(c)writeFileSync(c,JSON.stringify(r,null,0));console.log(d,'eksik',r.length,'harf',r.join('').length,e.length?e:'');if(!c&&r.length)console.log(r.slice(0,40).join('\n'));await b.close();process.exit(r.length&&!c||e.length?1:0);

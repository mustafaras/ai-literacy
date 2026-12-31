/** Dersi ekran kartında oynatır: kare hızını ve titremeyi ölçer (?hiz), üç temada kareler kaydeder. Duran görüntü titriyorsa hata verir.
 *  node tools/ekran_karti.mjs [çıktı klasörü] */
import {ac} from './tarayici.mjs';import {pathToFileURL} from 'node:url';import {mkdirSync,writeFileSync} from 'node:fs';
const D=process.argv[2]||'_ekran',[W,H]=(process.env.BOY||'1280x720').split('x').map(Number),U=pathToFileURL('dist/index.html').href,b=await ac(),e=[];mkdirSync(D,{recursive:true});
const ac1=async q=>{const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'||/shader|webgl/i.test(m.text()))e.push(m.text())});await p.goto(U+q);await p.waitForFunction(()=>window.genesis&&document.body.classList.contains('ready'));return p};
const p=await ac1('?hiz='+(process.env.SAHNE||'')+(process.env.TEMA?'&tema='+process.env.TEMA:''));await p.waitForFunction(()=>/görüntüsünü gönderin/.test(document.getElementById('hiz')?.textContent||''),null,{timeout:+(process.env.SURE||240000)});
const t=await p.evaluate(()=>document.getElementById('hiz').textContent);console.log(t);writeFileSync(D+'/sonuc.txt',t);await p.close();
for(const tema of ['acik','koyu','forge']){const p=await ac1('?hizli&tema='+tema);for(const n of (process.env.SAHNE||'15,23,33,47,94,171').split(',').map(Number)){await p.evaluate(n=>genesis.E.go(n-1,2,true),n);await p.waitForTimeout(4000);await p.screenshot({path:`${D}/${tema}-${n}.png`})}await p.close()}
await b.close();if(e.length)console.log('tarayıcı iletileri:\n'+[...new Set(e)].join('\n'));if(/TİTRİYOR/.test(t))process.exit(1);

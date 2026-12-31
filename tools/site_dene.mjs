// _site klasörünü alt klasörden sunar ve dener: açılış, diller, ses, indirmeler, çevrimdışı. node tools/site_dene.mjs
import {createServer} from 'node:http';import {existsSync,readFileSync,statSync} from 'node:fs';import {extname} from 'node:path';import {ac} from './tarayici.mjs';
const S=new URL('../_site/',import.meta.url).pathname,TUR={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const s=createServer((q,r)=>{let p=S+decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/^\/ai-literacy\//,'');if(existsSync(p)&&statSync(p).isDirectory())p+='/index.html';if(!existsSync(p)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TUR[extname(p)]??'application/octet-stream'});r.end(readFileSync(p))});
await new Promise(t=>s.listen(0,'127.0.0.1',t));const A=`http://localhost:${s.address().port}/ai-literacy/`;let hata=0;const bak=(ad,ok,ek='')=>{console.log(ok?'tamam':'HATA ',ad,ek);if(!ok)hata++};
const b=await ac(),c=await b.newContext({viewport:{width:1280,height:720}});
const ac1=async y=>{const p=await c.newPage();p.on('pageerror',e=>bak('sayfa hatası '+y,false,e.message));p.on('response',r=>{if(r.status()>=400)bak('istek',false,r.status()+' '+r.url())});await p.goto(A+y,{waitUntil:'commit',timeout:60000});await p.waitForFunction(()=>window.genesis&&document.body.classList.contains('ready'),null,{timeout:60000});await p.evaluate(()=>{genesis.E.render=()=>{}});return p};
let p=await ac1('?hizli&2d#1-1');bak('açılış (tr)',await p.evaluate(()=>document.documentElement.lang==='tr'));
await p.keyboard.press('s');const calan=await p.waitForFunction(()=>genesis.ses.a.currentTime>1,null,{timeout:30000}).then(()=>true,()=>false);bak('anlatıcı sesi',calan);
// sw.js yalnız https'te kendiliğinden kurulur; burada elle kurulur
await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(t=>navigator.serviceWorker.addEventListener('controllerchange',t,{once:true}));await(await fetch('ses/erkek/2-ogrenme.json')).text()});await p.waitForTimeout(500);await p.close();
for(const d of ['en','de']){p=await ac1(`${d}/?hizli&2d#5-1`);bak(`/${d}/ kapısı`,p.url().includes('dil='+d)&&p.url().endsWith('#5-1')&&await p.evaluate(()=>document.documentElement.lang)===d,p.url().replace(A,''));await p.close()}
for(const k of ['kart/','kart/en/','kart/de/']){p=await c.newPage();await p.goto(A+k);for(const l of await p.evaluate(()=>[...document.querySelectorAll('.i a')].map(a=>a.href))){const r=await p.request.get(l);bak(k,r.ok(),r.status()+' '+l.replace(A,''))}await p.close()}
const h=readFileSync(S+'index.html','utf8');for(const m of h.matchAll(/(?:og:image" content|rel="(?:icon|apple-touch-icon|manifest)" href)="([^"]+)"/g)){const y=m[1].replace(/^https?:\/\/[^/]+\/(?:[^/]+\/)?(?=gorsel|site\.)/,'');bak('dosya var',existsSync(S+y),y)}
await new Promise(t=>{s.close(t);s.closeAllConnections()});p=await c.newPage();
const acildi=await p.goto(A+'?hizli&2d&dil=en#3-1',{waitUntil:'commit'}).then(()=>p.waitForFunction(()=>window.genesis&&document.body.classList.contains('ready'),null,{timeout:60000})).then(()=>true,()=>false);bak('sunucu kapalıyken açılış',acildi);
bak('sunucu kapalıyken ses',acildi&&await p.evaluate(()=>fetch('ses/erkek/2-ogrenme.json').then(r=>r.ok,()=>false)));
await b.close();console.log(hata?hata+' hata':'hepsi tamam');process.exit(hata?1:0);

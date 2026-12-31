// Gerçek Chrome'da sahne evrelerini görüntüler: node tools/cek.mjs [genişlikxyükseklik] [sahne.evre[@p] ...]
import {ac,TEMA} from './tarayici.mjs';import {pathToFileURL} from 'node:url';import {mkdirSync} from 'node:fs';
const [size='1600x900',...want]=process.argv.slice(2),[w,h]=size.split('x').map(Number),extra=process.env.Q||'';mkdirSync('kayit',{recursive:true});
const b=await ac();const p=await b.newPage({viewport:{width:w,height:h}});const err=[];p.on('console',m=>['error','warning'].includes(m.type())&&err.push(m.text().slice(0,600)));p.on('pageerror',e=>err.push(String(e.stack).slice(0,600)));
await p.goto(pathToFileURL('dist/index.html').href+'?kayit'+TEMA+extra);await p.waitForFunction(()=>window.genesis&&document.body.classList.contains('ready'),null,{timeout:20000}).catch(()=>{});
await p.addStyleTag({content:'*{transition:none!important;animation-duration:.001s!important;animation-delay:0s!important}'});console.log(await p.evaluate(()=>{const g=document.createElement('canvas').getContext('webgl2');const x=g?.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'webgl yok'}));
const list=want.length?want:await p.evaluate(()=>genesis.E.scenes.map((s,i)=>`${i+1}.${s.beats.length}`));
for(const t of list){const [sb,q='1']=t.split('@'),[s,k]=sb.split('.').map(Number);await p.evaluate(([s,k,q])=>genesis.seek(s-1,k-1,+q),[s,k,q]);await p.screenshot({path:`kayit/${w}-${t.replace('@','_')}.jpg`,type:'jpeg',quality:88})}
console.log([...new Set(err)].join('\n')||'konsol temiz');await b.close();

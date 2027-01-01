// node tools/kareler.mjs çıktı tema ilk son [WxH] [kademe] [sorgu] [dosya]: her sahnenin son evresi
import {ac} from './tarayici.mjs';import {mkdirSync,appendFileSync} from 'node:fs';
const [D,tema,a,z,sz='960x540',kad='2',Q='',F=new URL('../dist/index.html',import.meta.url).pathname]=process.argv.slice(2),[w,h]=sz.split('x').map(Number);mkdirSync(D,{recursive:true});
const b=await ac(),p=await b.newPage({viewport:{width:w,height:h}});let an='';const log=x=>appendFileSync(D+'/ileti.txt',an+' '+x+'\n');p.on('pageerror',e=>log('HATA '+e.message));p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/ReadPixels/.test(m.text()))log(m.text().slice(0,300))});
await p.goto(new URL(F,'file://'+process.cwd()+'/').href+`?kayit&hizli&tema=${tema}${Q}`);await p.waitForFunction(()=>window.genesis&&document.body.classList.contains('ready'));await p.addStyleTag({content:'*{transition:none!important;animation-duration:.001s!important;animation-delay:0s!important}'});
await p.evaluate(k=>{const E=genesis.E;E.tier=k;E.size();const o=E.st.isikla.bind(E.st);E.st.isikla=(r,t)=>o(r,Math.min(t??1,3))},+kad);
for(let n=+a;n<=+z;n++){an=tema+' '+n;await p.evaluate(n=>genesis.seek(n-1,genesis.E.scenes[n-1].beats.length-1,1),n);await p.screenshot({path:`${D}/${tema}-${String(n).padStart(3,'0')}.jpg`,type:'jpeg',quality:92})}
await b.close();

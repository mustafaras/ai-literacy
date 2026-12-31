// Belirlenimci zamanla gerçek hareketli kayıt: node tools/kaydet.mjs ad ilkSahne sonSahne (24 kare/sn, gerçek hız)
import {ac,TEMA} from './tarayici.mjs';import {pathToFileURL} from 'node:url';import {spawn} from 'node:child_process';
const [ad,a,z]=process.argv.slice(2),F=24;const b=await ac();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.goto(pathToFileURL('dist/index.html').href+'?kayit'+TEMA);await p.waitForTimeout(800);await p.addStyleTag({content:'*{transition:none!important;animation-duration:.001s!important;animation-delay:0s!important}'});
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',String(F),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-movflags','+faststart',`kayit/${ad}.mp4`],{stdio:['pipe','inherit','inherit']});let n=0;
await p.evaluate(s=>{const E=genesis.E;E.go(s);E.m=s?0.3:.45},+a-1);
for(;;){const end=await p.evaluate(([dt,z])=>{const E=genesis.E;genesis.tick(dt);window.h=E.settled?(window.h||0)+dt:0;if(window.h>1.1){window.h=0;if(E.idx===z&&E.beat===E.cur.beats.length-1)return true;E.next()}return false},[1/F,+z-1]);const s=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r));n++;if(end)break}
ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(ad,n,'kare');await b.close();

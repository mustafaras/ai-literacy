// Yayın klasörü: dist/index.html → _site/ (paylaşım bilgisi, dil kapıları, kartlar, sesler, ZIP'ler, çevrimdışı çalışma).
// Kullanım: npm run build && node tools/site.mjs · adres: SITE=https://…/ (sonunda / olmalı)
import {cpSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import {join} from 'node:path';import {tmpdir} from 'node:os';
process.chdir(new URL('../',import.meta.url).pathname);
const SITE=(process.env.SITE||'https://mustafaras.github.io/ai-literacy/').replace(/\/*$/,'/'),S='_site/',yaz=(y,m)=>writeFileSync(S+y,m),oku=y=>readFileSync(y,'utf8');
const DIL={
 tr:{ad:'Yapay Zekâ Okuryazarlığı',t:'Yapay Zekâ Okuryazarlığı · Yeni başlayanlar için',a:'181 sahnelik, 3B ve etkileşimli ücretsiz ders: yapay zekâ nasıl öğrenir, nerede yanılır, işte nasıl güvenle kullanılır. Kurulum gerekmez.',ac:'Dersi aç',l:'tr_TR'},
 en:{ad:'AI Literacy',t:'AI Literacy · For beginners',a:'A free, interactive 3D course in 181 scenes: how AI learns, where it goes wrong and how to use it safely at work. Nothing to install.',ac:'Open the course',l:'en_US'},
 de:{ad:'KI-Kompetenz',t:'KI-Kompetenz · Für Einsteiger',a:'Ein kostenloser, interaktiver 3D-Kurs in 181 Szenen: wie KI lernt, wo sie irrt und wie man sie bei der Arbeit sicher nutzt. Ohne Installation.',ac:'Kurs öffnen',l:'de_DE'}};
const adres=d=>d==='tr'?SITE:`${SITE}?dil=${d}`;
const bas=(d,u)=>{const x=DIL[d],g=`${SITE}gorsel/paylasim-${d==="tr"?"tr":"en"}.jpg`;return `<meta name="description" content="${x.a}"><meta name="author" content="Dr. Mustafa Raşit Şahin"><link rel="canonical" href="${adres(d)}">${Object.keys(DIL).map(k=>`<link rel="alternate" hreflang="${k}" href="${adres(k)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}"><link rel="icon" href="${SITE}gorsel/simge.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${SITE}gorsel/simge-192.png"><link rel="manifest" href="${SITE}site.webmanifest"><meta property="og:type" content="website"><meta property="og:site_name" content="${x.ad}"><meta property="og:title" content="${x.t}"><meta property="og:description" content="${x.a}"><meta property="og:url" content="${u}"><meta property="og:locale" content="${x.l}"><meta property="og:image" content="${g}"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1260"><meta property="og:image:alt" content="${x.t}"><meta name="twitter:card" content="summary_large_image">`};
rmSync(S,{recursive:true,force:true});for(const k of ['ses','dosyalar','gorsel','lisans','en','de'])mkdirSync(S+k,{recursive:true});

// Ana sayfa
const ders={'@context':'https://schema.org','@type':'Course',name:DIL.tr.ad,alternateName:[DIL.en.ad,DIL.de.ad],description:DIL.tr.a,url:SITE,inLanguage:['tr','en','de'],isAccessibleForFree:true,license:'https://opensource.org/license/mit',educationalLevel:'Beginner',image:SITE+'gorsel/paylasim-tr.jpg',author:{'@type':'Person',name:'Mustafa Raşit Şahin',url:'https://mustafaras.github.io/'},provider:{'@type':'Person',name:'Mustafa Raşit Şahin',url:'https://mustafaras.github.io/'}};
const h=oku('dist/index.html'),i=h.indexOf('</title>')+8,j=h.lastIndexOf('</body>');if(i<8||j<0)throw Error('dist/index.html beklenen biçimde değil');
yaz('index.html',h.slice(0,i)+bas('tr',SITE)+`<script type="application/ld+json">${JSON.stringify(ders)}</script>`+h.slice(i,j)+`<script>if('serviceWorker'in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>`+h.slice(j));

// Dil kapıları: /en/ ve /de/ paylaşılınca kendi dilinde görünür, sonra derse geçer
for(const d of ['en','de'])yaz(d+'/index.html',`<!DOCTYPE html><html lang="${d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${DIL[d].t}</title>${bas(d,`${SITE}${d}/`)}<script>{const q=new URLSearchParams(location.search);q.set('dil','${d}');location.replace('../?'+q+location.hash)}</script><style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;background:#0b0c10;color:#f3f1ea;font:22px Georgia,serif}a{color:#e0a070}</style></head><body><h1>${DIL[d].ad}</h1><a href="../?dil=${d}">${DIL[d].ac}</a></body></html>`);

// Kartlar, sesler, görseller, lisanslar
cpSync('kart',S+'kart',{recursive:true});cpSync('src/ses',S+'ses',{recursive:true});for(const f of readdirSync('yayin/gorsel').filter(f=>/^(paylasim|simge)/.test(f)))cpSync('yayin/gorsel/'+f,S+'gorsel/'+f);cpSync('LICENSE',S+'lisans/LICENSE.txt');cpSync('kaynak/lisans',S+'lisans',{recursive:true});

// Ders dosyaları
for(const [ad,k,kil,kart,kartAd] of [['Kurs_dosyalari_TR','ornek-dosyalar','KILAVUZ.md','kart/kart.pdf','uc-aliskanlik-karti.pdf'],['Course_files_EN','sample-files','GUIDE.md','kart/en/kart.pdf','three-habits-card.pdf'],['Kursdateien_DE','beispieldateien','LEITFADEN.md','kart/de/kart.pdf','karte-drei-gewohnheiten.pdf']]){const g=join(tmpdir(),`site-${process.pid}-${ad}`);mkdirSync(g);cpSync(k,join(g,k),{recursive:true});cpSync(kil,join(g,kil));cpSync(kart,join(g,kartAd));execFileSync('zip',['-qrX',`${process.cwd()}/${S}dosyalar/${ad}.zip`,'.'],{cwd:g});rmSync(g,{recursive:true})}

// Arama motorları, uygulama olarak kurma, bulunamayan sayfa
const kartlar=['kart/','kart/en/','kart/de/'];
yaz('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
yaz('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...Object.keys(DIL).map(adres),...kartlar.map(k=>SITE+k)].map(u=>`<url><loc>${u}</loc></url>`).join('')}</urlset>\n`);
yaz('site.webmanifest',JSON.stringify({name:DIL.tr.ad+' · '+DIL.en.ad,short_name:'AI Literacy',description:DIL.tr.a,lang:'tr',id:'./',start_url:'./',scope:'./',display:'standalone',background_color:'#0b0c10',theme_color:'#0b0c10',icons:[{src:'gorsel/simge.svg',sizes:'any',type:'image/svg+xml'},{src:'gorsel/simge-192.png',sizes:'192x192',type:'image/png'},{src:'gorsel/simge-512.png',sizes:'512x512',type:'image/png'}]}));
yaz('404.html',`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 · ${DIL.tr.ad}</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;background:#0b0c10 url(${SITE}gorsel/paylasim-tr.jpg) center/cover;color:#f3f1ea;font:22px/1.5 Georgia,serif}main{background:#0b0c10e6;padding:40px 56px}h1{font-weight:400;font-size:84px;line-height:1;margin:0}a{color:#e0a070;margin:0 .6em}</style></head><body><main><h1>404</h1><p>Bu sayfa yok. · Page not found. · Seite nicht gefunden.</p>${Object.keys(DIL).map(d=>`<a lang="${d}" href="${adres(d)}">${DIL[d].ac}</a>`).join('')}</main></body></html>`);

// Çevrimdışı: sayfa önce ağdan (yeni sürüm hemen gelir), ses önce bellekten (içerik değişince bellek adı değişir)
const oz=createHash('sha256');for(const f of readdirSync(S+'ses',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).map(x=>join(x.parentPath,x.name)).sort())oz.update(f).update(readFileSync(f));
yaz('sw.js',`const ON='ai-literacy-',SAYFA=ON+'sayfa',SES=ON+'ses-${oz.digest('hex').slice(0,12)}',KOK=new URL('./',location).href;
addEventListener('install',e=>e.waitUntil(caches.open(SAYFA).then(c=>c.add(KOK)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(ON)&&x!==SAYFA&&x!==SES).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const sakla=(ad,k,r)=>{if(r.status===200){const y=r.clone();caches.open(ad).then(c=>c.put(k,y)).catch(()=>{})}return r};
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(KOK)||r.headers.has('range'))return;u.search='';u.hash='';const k=u.href;
if(k.startsWith(KOK+'ses/')){e.respondWith(caches.open(SES).then(c=>c.match(k)).then(m=>m||fetch(r).then(x=>sakla(SES,k,x))));return}
if(k.endsWith('.zip')||k.endsWith('.pdf'))return;
e.respondWith(fetch(r).then(x=>sakla(SAYFA,k,x)).catch(()=>caches.match(k).then(m=>m||Response.error())))});
`);
console.log('_site hazır:',SITE);

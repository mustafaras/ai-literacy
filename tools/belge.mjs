// İçerik manifestinden kaynak/hesap ve kapsam belgelerini üretir: node tools/belge.mjs
import {writeFileSync,readFileSync} from 'node:fs';import {LESSONS as L} from '../src/sira.ts';
const E=readFileSync('kaynak/kapsam-envanteri.md','utf8').split('\n').filter(r=>/^\| \d/.test(r)).map(r=>r.split('|').map(s=>s.trim()));
writeFileSync('kaynak/kapsam-envanteri.md',['# Kapsam envanteri','','Kaynak: yerel V8 A03 arşivindeki 84 folyo. V40’ın kaynak dosyası bulunamadığı için V40 ile folyo folyo karşılaştırma **yapılmamıştır**.','','| Folyo | Konu | Sahne |','|---|---|---|',...E.map(([,id,t])=>`| ${id} | ${t} | ${L.map((l,i)=>[l,i]).filter(([l])=>l.folyo?.includes(+id)).map(([l,i])=>`${i+1}. ${l.title}`).join('; ')} |`),''].join('\n'));
writeFileSync('kaynak/MANIFEST.md',['# Kaynak ve hesap manifesti','','`src/content.ts` ve `src/icerik/` içeriğinden üretilmiştir (`node tools/belge.mjs`).','',...L.flatMap((l,i)=>[`## ${i+1}. ${l.title}`,`- Öğrenme hedefi: ${l.objective}`,`- Ana kavram: ${l.concept}`,`- Görsel mekanizma: ${l.mechanism}`,...(l.formula??[]).map(f=>`- Formül: \`${f.tex.replace(/\s+/g,' ')}\` · semboller: ${f.symbols.map(([s,t])=>`\`${s}\` ${t}`).join('; ')}`),...(l.life?[`- Günlük örnek: ${l.life}`,`- Benzetmenin sınırı: ${l.limit}`]:[]),`- Bilimsel sınır: ${l.limitation}`,`- Çıkarım: ${l.take}`,`- Kaynak: ${[l.source,...l.links.map(([n,u])=>`[${n}](${u})`)].filter(Boolean).join(' · ')}`,''])].join('\n'));console.log(L.length,'sahne;',L.filter(l=>l.formula).length,'formüllü')
/* Sözlükten: 0 Türkçe, 1 İngilizce, 2 Almanca; karşılığı yoksa durur */
const SOZ=new Map(JSON.parse(readFileSync(new URL('../src/dil/ceviri.json',import.meta.url),'utf8')).map(x=>[x[0],x])),cevir=(t,d)=>{if(!d)return t;const v=SOZ.get(t.trim());if(!v)throw Error('Çevirisi yok: '+t);return v[d]};
/* Kılavuz: sahne numaraları ve hazır yollar sıradan okunur, elle yazılmaz */
{const {SIRA,LESSONS,BOLUM}=await import('../src/sira.ts'),{SORU}=await import('../src/anlatim.ts'),{readFileSync,writeFileSync}=await import('node:fs');
const no=i=>{const k=SIRA.indexOf(i);if(k<0)throw Error('Yol sahnesi yok: '+i);return k+1},liste=a=>a.map(no).sort((x,y)=>x-y).join(', '),ilk=BOLUM.map(b=>no(b.ilk)),son=BOLUM.map((_,i)=>(ilk[i+1]??SIRA.length+1)-1),ar=(a,b)=>`${no(a)}–${no(b)}`;
const {YOL}=await import('../src/yol.ts'),{KISALTMA}=await import('../src/kisaltma.ts'),GENEL=YOL.herkes.sahne,YONETICI=YOL.yonetici.sahne,BILIMYOL=YOL.bilim.sahne;
const G=[
 {f:'KILAVUZ.md',bol:'Bölümler',th:['Bölüm','Sahneler'],yol:'Hazır yollar',uz:n=>`${n} sahne tek oturum için uzundur.`,y:['Herkes için, 47 dakika** (bilim sayfaları kapalı):','Yöneticiler için, 42 dakika** (bilim sayfaları kapalı):','Kurulum ve fiyat, 30 dakika** (bilim sayfaları kapalı):','Araç dersi, 60 dakika:**','ve','Bilim dersi, 93 dakika** (bilim sayfaları açık):','Tam eğitim, 9 oturum:** her bölüm bir oturum.'],sure:'Süreler tahminidir; ilk dersten sonra kendi hızınıza göre düzeltin.',canli:'Araç ekranları canlı değildir: internet, hesap ya da kurulum istemez. Her tuşta bir adım oynar, geri tuşuyla geri sarılır.',hep:'Bütün sahneler',kis:'Kısaltmalar',kh:['Kısaltma','Uzun hâli','Anlamı'],sec:'Yolu sunumda seçmek için `N` tuşuna basın ya da adresin sonuna `?yol=herkes`, `?yol=yonetici`, `?yol=kurulum`, `?yol=arac`, `?yol=bilim` ekleyin; ileri ve geri tuşları yalnız o sahnelerde gezer.',sh:['No','Sahne','Cevapladığı soru']},
 {f:'GUIDE.md',bol:'Sections',th:['Section','Scenes'],yol:'Ready-made routes',uz:n=>`${n} scenes are too many for one session.`,y:['For everyone, 47 minutes** (science pages off):','For managers, 42 minutes** (science pages off):','Setup and prices, 30 minutes** (science pages off):','Tools class, 60 minutes:**','and','Science class, 93 minutes** (science pages on):','Full course, 9 sessions:** one section per session.'],sure:'The times are estimates; adjust them to your own pace after the first class.',canli:'The tool screens are not live: they need no internet, account or installation. Each key press plays one step, and the back key rewinds it.',hep:'All scenes',kis:'Abbreviations',kh:['Short','In full','Meaning'],sec:'To choose a route in the presentation, press `N` or add `?yol=herkes` (everyone), `?yol=yonetici` (managers), `?yol=arac` (tools) or `?yol=bilim` (science) to the address; the arrow keys then visit only those scenes.',sh:['No.','Scene','Question it answers']},
 {f:'LEITFADEN.md',bol:'Abschnitte',th:['Abschnitt','Szenen'],yol:'Fertige Wege',uz:n=>`${n} Szenen sind für eine Sitzung zu viel.`,y:['Für alle, 47 Minuten** (Hintergrundseiten aus):','Für Führungskräfte, 42 Minuten** (Hintergrundseiten aus):','Einrichtung und Preise, 30 Minuten** (Hintergrundseiten aus):','Werkzeugkurs, 60 Minuten:**','und','Wissenschaftskurs, 93 Minuten** (Hintergrundseiten an):','Ganzer Kurs, 9 Sitzungen:** ein Abschnitt je Sitzung.'],sure:'Die Zeiten sind Schätzungen; passen Sie sie nach dem ersten Kurs an Ihr Tempo an.',canli:'Die Werkzeugbildschirme sind nicht live: Sie brauchen weder Internet noch Konto noch Installation. Jeder Tastendruck spielt einen Schritt, die Zurück-Taste spult zurück.',hep:'Alle Szenen',kis:'Abkürzungen',kh:['Kurz','Ausgeschrieben','Bedeutung'],sec:'Einen Weg wählen Sie in der Präsentation mit `N` oder mit `?yol=herkes` (alle), `?yol=yonetici` (Führungskräfte), `?yol=arac` (Werkzeuge) oder `?yol=bilim` (Wissenschaft) am Ende der Adresse; die Pfeiltasten besuchen dann nur diese Szenen.',sh:['Nr.','Szene','Beantwortete Frage']}];
G.forEach((g,d)=>{const c=t=>cevir(t,d),y=g.y.map(t=>'- **'+t),m=`## ${g.bol}
| ${g.th.join(' | ')} |
|---|---|
${BOLUM.map((b,i)=>`| ${c(b.ad)} | ${ilk[i]}–${son[i]} |`).join('\n')}

## ${g.yol}
${g.uz(SIRA.length)}

${y[0]} ${liste(GENEL)}.
${y[1]} ${liste(YONETICI)}.
${y[2]} ${liste(YOL.kurulum.sahne)}.
${y[3]} ${liste(['kapak','motor','gorev-rontgeni','uc-dugme','ayristirma','kapanis'])} ${g.y[4]} ${ar('dort-kapi','devam')}.
${y[5]} ${liste(BILIMYOL)}.
${y[6]}

${g.sec}

${g.sure}

${g.canli}

## ${g.hep}
${BOLUM.map((b,i)=>`### ${c(b.ad)}\n| ${g.sh.join(' | ')} |\n|---|---|---|\n${LESSONS.slice(ilk[i]-1,son[i]).map((l,k)=>`| ${ilk[i]+k} | ${c(l.title).replaceAll('|','·')} | ${SORU[l.id]?c(SORU[l.id]):'—'} |`).join('\n')}`).join('\n\n')}

## ${g.kis}
| ${g.kh.join(' | ')} |
|---|---|---|
${KISALTMA.map(k=>`| ${k[0]} | ${k[1]} | ${k[2+d]} |`).join('\n')}
`,p=new URL('../'+g.f,import.meta.url),s=readFileSync(p,'utf8'),A='<!-- otomatik: node tools/belge.mjs yazar, elle değiştirmeyin -->',Z='<!-- /otomatik -->';writeFileSync(p,s.slice(0,s.indexOf(A)+A.length)+'\n'+m+'\n'+s.slice(s.indexOf(Z)));console.log(g.f,'güncel')})}

/* Hazır istekler: sahnedeki kartların kopyalanabilir metni, üç dilde */
{const {TARIF}=await import('../src/ekran.ts');
const I=[['ornek-dosyalar/hazir-istekler.md','On sekiz hazır iş','Dosya adlarını ve sınırları kendi işinize göre değiştirin. Önce kopya dosyada deneyin; kişisel veri girmeden önce kurum kuralına bakın.','Denetim','Masaüstü uygulaması','IDE (VS Code)','Komut satırı (PowerShell)'],
['sample-files/ready-requests.md','Eighteen ready jobs','Change the file names and limits to suit your own work. Try on a copy first; check your organisation’s rules before entering personal data.','Check','Desktop app','IDE (VS Code)','Command line (PowerShell)'],
['beispieldateien/fertige-anfragen.md','Achtzehn fertige Aufgaben','Passen Sie Dateinamen und Grenzen an Ihre Arbeit an. Probieren Sie zuerst an einer Kopie; prüfen Sie die Regeln Ihrer Einrichtung, bevor Sie personenbezogene Daten eingeben.','Kontrolle','Desktop-App','IDE (VS Code)','Kommandozeile (PowerShell)']];
I.forEach(([f,h,g,den,...A],d)=>{const c=t=>cevir(t,d);writeFileSync(new URL('../'+f,import.meta.url),`# ${h}\n\n${g}\n${['tarif-masaustu','tarif-ide','tarif-cli'].map((k,q)=>`\n## ${A[q]}\n${TARIF[k].map(([a,i,z],n)=>`\n### ${n+1}. ${c(a)}\n\n\`\`\`text\n${c(i)}\n\`\`\`\n\n**${den}:** ${c(z)}\n`).join('')}`).join('')}`);console.log(f,'güncel')})}

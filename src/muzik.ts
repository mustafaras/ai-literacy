/** Müzik ve efektler. Hazır parça çalmaz: piyano, yaylı, çello ve arp kayıtlarıyla canlı besteler; bu yüzden tekrara düşmez.
 *  Nota, süre ve suskunluk seçimleri küçük dil modelinin 5.338 sayısından sırayla okunur. Her bölümün kendi tonu, her sahnenin kendi motifi vardır.
 *  Efektler o an çalan akora akortludur; geçiş hışırtısının gücü taşların gerçek hızıdır. Kayıtlar: tools/calgi.py (CC-BY 3.0). */
import MODEL from './data/tiny-model.json' with {type:'json'};
export type Calgi=Record<'piyano'|'yayli'|'cello'|'arp',Record<string,string>>;
export type Mod='sahne'|'soru'|'kapak'|'bilim'|'ara';
export type Durum={b:number;i:number;k:number;mod:Mod;/** taşların ortalama hızı (birim/sn) */hiz:number;/** görünen etiket sayısı */etiket:number;/** anlatıcı konuşuyor */soz:boolean;sus:boolean;/** doruk an */doruk?:boolean};
/** modelin sayıları, büyüklük sırasına göre 0–1 */
export const SAYI=(()=>{const f=(Object.values((MODEL as any).weights) as any[]).flat(2) as number[],s=f.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]),o=new Float32Array(f.length);s.forEach(([,i],r)=>o[i]=(r+.5)/f.length);return o})();
/** Bölümlerin tonu: kök (MIDI), dizi, akorlar (dizi basamakları), hız: 1 = sakin, büyük = seyrek */
export const TON:{kok:number;dizi:number[];akor:number[][];seyrek:number}[]=[
 {kok:50,dizi:[0,2,4,6,7,9,11],akor:[[0,4,8,9],[1,4,7,10],[4,8,11,13],[5,7,9,11]],seyrek:1},/* Re lidyen: merak */
 {kok:53,dizi:[0,2,4,5,7,9,11],akor:[[0,4,6,9],[5,7,11,13],[3,7,9,11],[4,8,10,12]],seyrek:.92},/* Fa majör: ilerleme */
 {kok:57,dizi:[0,2,3,5,7,9,10],akor:[[0,4,6,9],[3,7,9,12],[6,8,11,13],[2,6,8,11]],seyrek:.95},/* La doryen: konuşma */
 {kok:47,dizi:[0,2,3,5,7,8,10],akor:[[0,4,7,9],[5,7,11,12],[3,7,10,11],[2,6,9,11]],seyrek:1.25},/* Si minör: dikkat */
 {kok:55,dizi:[0,2,4,5,7,9,10],akor:[[0,4,6,9],[6,8,10,13],[3,7,9,12],[1,5,7,10]],seyrek:1},/* Sol miksolidyen: seçim */
 {kok:48,dizi:[0,2,4,5,7,9,11],akor:[[0,4,8,9],[5,7,11,12],[2,6,9,11],[4,8,11,13]],seyrek:1.02},/* Do majör: açık, yalın */
 {kok:52,dizi:[0,2,3,5,7,9,10],akor:[[0,4,8,9],[3,7,9,13],[6,8,12,13],[4,7,10,11]],seyrek:1.05},/* Mi doryen: odak */
 {kok:50,dizi:[0,2,4,5,7,9,11],akor:[[0,4,8,9],[3,7,9,11],[5,7,11,12],[4,7,10,12]],seyrek:.95},/* Re majör: dönüş */
 {kok:53,dizi:[0,2,4,6,7,9,11],akor:[[0,4,8,9],[1,5,8,10],[4,6,8,13],[2,6,9,11]],seyrek:.98}];/* Fa lidyen: hayret */
const SURE=[.55,.8,1.1,1.1,1.6,2.2,3.1],kis=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
export type Isaret='dogru'|'yanlis'|'uyari'|'karar';
export type Olay={t:number;c:keyof Calgi;m:number;v:number};
export class Muzik{
  /** besteyi inceleyebilmek için son olaylar */olay:Olay[]=[];private B=new Map<string,AudioBuffer>();private ana:GainNode;private muz:GainNode;private efk:GainNode;private yank:GainNode;private soz:GainNode;/** konuşma aralığı: anlatıcı konuşurken yalnız bu frekanslar çekilir */private oyuk:BiquadFilterNode;private keci:BiquadFilterNode;
  private hava:GainNode;private tas:GainNode;private havaF:BiquadFilterNode;private hazir=false;private n=0;private tur=0;private akorN=0;private akor:number[]=[50,57,64,66];private tAkor=0;private tNota=0;private tCello=0;private kayit=.45;private son:Durum|null=null;private tPing=0;private tVur=0;
  readonly ctx:BaseAudioContext;private duz!:GainNode;/** kullanıcının seçtiği yükseklik; 1 = özgün denge */duzey(v:number){this.duz.gain.setTargetAtTime(.5*v,this.ctx.currentTime,.05)}
  constructor(ctx:BaseAudioContext){this.ctx=ctx;const g=(v:number,to:AudioNode)=>{const x=ctx.createGain();x.gain.value=v;x.connect(to);return x};
    const lim=ctx.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=6;lim.knee.value=10;lim.attack.value=.01;lim.release.value=.4;const raf=ctx.createBiquadFilter();raf.type='lowshelf';raf.frequency.value=230;raf.gain.value=-7;/* genel düzey: anlatıcının yaklaşık 18 dB altı */const duz=this.duz=ctx.createGain();duz.gain.value=.5;lim.connect(raf);raf.connect(duz);duz.connect(ctx.destination);
    this.ana=g(0,lim);this.oyuk=ctx.createBiquadFilter();this.oyuk.type='peaking';this.oyuk.frequency.value=1500;this.oyuk.Q.value=.45;this.oyuk.gain.value=0;this.oyuk.connect(this.ana);this.soz=g(1,this.oyuk);this.muz=g(.5,this.soz);this.efk=g(.5,this.ana);
    const kv=ctx.createConvolver();kv.buffer=this.salon();kv.connect(g(1,this.soz));this.yank=g(1,kv);
    this.keci=ctx.createBiquadFilter();this.keci.type='lowpass';this.keci.frequency.value=3200;this.keci.connect(this.muz);
    /* hışırtı: iki süzülmüş gürültü; alçak olan hava, tiz ve benekli olan taş */
    const bf=ctx.createBuffer(2,ctx.sampleRate*7,ctx.sampleRate),bt=ctx.createBuffer(2,ctx.sampleRate*5,ctx.sampleRate);for(let c=0;c<2;c++){const a=bf.getChannelData(c),t=bt.getChannelData(c);let q=0,y=0;for(let i=0;i<a.length;i++){q=.97*q+.03*(Math.random()*2-1);a[i]=q*6}for(let i=0;i<t.length;i++){if(Math.random()<.0035)y=.35+.65*Math.random();y*=.9965;t[i]=(Math.random()*2-1)*y}}
    const dongu=(b:AudioBuffer,to:AudioNode)=>{const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(to);s.start()};
    this.havaF=ctx.createBiquadFilter();this.havaF.type='bandpass';this.havaF.frequency.value=380;this.havaF.Q.value=.6;this.hava=g(0,this.efk);this.havaF.connect(this.hava);this.hava.connect(this.yank);dongu(bf,this.havaF);
    const tf=ctx.createBiquadFilter();tf.type='bandpass';tf.frequency.value=3600;tf.Q.value=.55;this.tas=g(0,this.efk);tf.connect(this.tas);dongu(bt,tf)}
  /** yapay salon: 4,6 saniyede sönen, zamanla matlaşan iki ayrı kulak */
  private salon(){const c=this.ctx,sr=c.sampleRate,n=Math.floor(sr*4.6),b=c.createBuffer(2,n,sr);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const t=i/sr,a=.55*Math.exp(-t*3.2)+.0;y+=(Math.random()*2-1-y)*(a+.08);d[i]=y*Math.exp(-t*1.35)*kis(t/.028)}}return b}
  async yukle(D:Calgi){await Promise.all(Object.entries(D).flatMap(([c,L])=>Object.entries(L).map(async([m,s])=>{const u=Uint8Array.from(atob(s),x=>x.charCodeAt(0));this.B.set(c+m,await this.ctx.decodeAudioData(u.buffer))})));this.hazir=true}
  ac(s=3.5){const t=this.ctx.currentTime,g=this.ana.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(1,t+s);if(this.tAkor<=t){this.tAkor=t+.15;this.tNota=t+4;this.tCello=t+38}}
  kapat(s=1.6){const t=this.ctx.currentTime,g=this.ana.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+s)}
  /** modelin sıradaki sayısı; liste bitince başka bir adımla yeniden okunur */
  private al(){const N=SAYI.length,v=SAYI[(this.n*(1+this.tur*7)+this.tur*1009)%N];if(++this.n>=N){this.n=0;this.tur++}return v}
  private cal(c:keyof Calgi,m:number,v:number,t:number,pan=0,yanki=.5,giris=0,hedef:AudioNode=this.keci){let en=1e9,ad='';for(const k of this.B.keys())if(k.startsWith(c)){const d=Math.abs(+k.slice(c.length)-m);if(d<en){en=d;ad=k}}const b=this.B.get(ad);if(!b)return;const x=this.ctx,s=x.createBufferSource(),g=x.createGain(),p=x.createStereoPanner();s.buffer=b;s.playbackRate.value=2**((m-+ad.slice(c.length))/12);if(giris){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+giris)}else g.gain.value=v;p.pan.value=kis(pan,-1,1);s.connect(g);g.connect(p);p.connect(hedef);const y=x.createGain();y.gain.value=yanki;p.connect(y);y.connect(this.yank);s.start(t);s.onended=()=>{p.disconnect();y.disconnect()};this.olay.push({t,c,m,v});if(this.olay.length>4000)this.olay.splice(0,1000)}
  private nota(T:typeof TON[0],d:number){const n=T.dizi.length;return T.kok+12*Math.floor(d/n)+T.dizi[((d%n)+n)%n]}
  /** en yakın akor sesine çek (efektler için) */
  private akorda(m:number){let e=m,f=99;for(const a of this.akor)for(let o=-3;o<5;o++){const q=a+12*o;if(Math.abs(q-m)<f){f=Math.abs(q-m);e=q}}return e}
  private yeniAkor(T:typeof TON[0],t:number,s:Durum){let k=Math.floor(this.al()*T.akor.length);if(k===this.akorN)k=(k+1+Math.floor(this.al()*(T.akor.length-1)))%T.akor.length;this.akorN=k;const d=T.akor[k],o=T.kok>54?-12:0;this.akor=d.map(x=>this.nota(T,x)+o);
    /* zemin: iki ya da üç yaylı sesi, ayrı anlarda nefes alır */const kac=this.al()<.4?3:2;[0,1,3].slice(0,kac).forEach((q,j)=>this.cal('yayli',this.akor[q]-(j===0?12:0),[.3,.2,.13][j]*(s.mod==='kapak'?1.25:1),t+j*(.6+this.al()*1.6),[-.15,.35,-.5][j],.55));
    /* sol el: tek alçak nota */if(this.al()<.72)this.cal('piyano',kis(this.akor[0]-12,33,52),.2+.08*this.al(),t+.5+this.al(),-.2,.6);return 11+this.al()*11}
  /** Piyano cümlesi: sahnenin motifi, akorun üstünde her seferinde başka yerden */
  private cumle(T:typeof TON[0],t:number,s:Durum){const bas=(s.i*37+s.k*5)%SAYI.length,uz=2+Math.floor(this.al()*(s.soz?2.6:4.6)),yon=this.al()<.5?-1:1;this.kayit=kis(this.kayit+(this.al()-.5)*.34,.12,.95);const D=T.akor[this.akorN];let d=D[Math.floor(this.al()*D.length)]+(this.kayit>.62?7:0),x=t;const kay=T.kok>54?-12:0;
    for(let j=0;j<uz;j++){const m=SAYI[(bas+j)%SAYI.length];if(j)d+=yon*(Math.round((m-.42)*5)||1)*(this.al()<.2?-1:1);d=kis(d,4,20);/* son nota akorda dinlenir */if(j===uz-1)d=D.reduce((a,b)=>[b,b+7,b+14].reduce((p,q)=>Math.abs(q-d)<Math.abs(p-d)?q:p,a),99);const nt=this.nota(T,d)+kay+12*(this.nota(T,d)+kay<58?1:0);this.cal('piyano',nt,(.2+.16*this.al())*(j===0?1:.86),x,(nt-69)/42,.55);if(j===uz-1&&this.al()<.28)this.cal('piyano',this.akorda(nt-8),.13,x+.05+this.al()*.1,-.1,.55);x+=SURE[Math.floor(m*SURE.length)]*(.94+.14*this.al())}
    return x-t+(3.2+this.al()*7.5)*T.seyrek*(s.soz?1.45:1)*(s.mod==='kapak'?.6:1)}
  /** t anına kadarki müziği yazar */
  planla(son:number,s:Durum){const T=TON[s.b]??TON[0];while(this.tAkor<son)this.tAkor+=this.yeniAkor(T,this.tAkor,s);while(this.tNota<son)this.tNota+=this.cumle(T,this.tNota,s);while(this.tCello<son){if(this.B.size&&this.al()<.75){const a=this.akorda(57+Math.round(this.al()*9)),b=this.akorda(a+(this.al()<.5?-4:4));this.cal('cello',a,.13,this.tCello,.3,.7,.7);if(this.al()<.6&&a!==b)this.cal('cello',b,.11,this.tCello+2.5,.3,.7,.8)}this.tCello+=30+this.al()*46}}
  /** Her karede: durum değişikliklerini efektlere çevirir, müziği yarım saniye önden yazar. */
  kare(s:Durum,dt:number){if(!this.hazir)return;const t=this.ctx.currentTime,o=this.son,E=this.efk;
    if(o){const bolum=s.b!==o.b,ah=(m:number,v:number,g=0)=>this.cal('arp',this.akorda(m),v,t+g,(m-76)/30,.75,0,E);
      if(bolum||s.mod==='kapak'&&o.mod!=='kapak'){/* bölüm: yeni ton, derin bir temel ses */if(bolum||this.tAkor-t>2){this.tAkor=t+.05;this.tNota=Math.max(this.tNota,t+3)}this.vur(t,1);}
      else if(s.mod==='soru'&&o.mod!=='soru'){/* soru: askıda iki nota */ah(74,.15);ah(81,.1,.34);this.vur(t,.45)}
      else if(o.mod==='soru'&&s.mod==='sahne'){/* cevap: alta çözülür */ah(69,.14);ah(62,.12,.16);this.vur(t+.1,.6)}
      else if(s.mod!==o.mod)ah(s.mod==='bilim'?67:71,.12);
      else if(s.i!==o.i){ah(69,.13);this.vur(t,.55)}
      else if(s.k!==o.k)ah(s.k>o.k?74+(s.k%3)*4:66,.1);
      if(s.doruk&&!o.doruk){/* doruk: yeni akor, geniş zemin, çellonun uzun cümlesi */this.tAkor=t+.05;this.vur(t,1.3);const c=this.akorda(57);this.cal('cello',c,.24,t+1,.25,.8,.8);this.cal('cello',this.akorda(c+4),.24,t+3.4,.25,.8,.8);[62,69,74,81].forEach((m,j)=>this.cal('piyano',this.akorda(m),.3-.04*j,t+.5+j*.62,(j-1.5)/4,.7));this.tCello=Math.max(this.tCello,t+25)}
      if(s.etiket>o.etiket&&t>this.tPing&&s.mod==='sahne'){/* etiket: çok uzaktan tek damla */this.tPing=t+1.1;this.cal('piyano',this.akorda(86+(s.etiket%4)*3),.05,t,((s.etiket*7)%10-5)/9,.9,0,E)}}
    const a=s.sus?0:kis((s.hiz-.12)/2.4)**.8,yum=(g:AudioParam,v:number,z:number)=>g.setTargetAtTime(v,t,z);yum(this.hava.gain,a*.2,a>.05?.12:.5);yum(this.tas.gain,a*.075,.07);yum(this.havaF.frequency,260+a*620,.25);
    yum(this.soz.gain,s.doruk?(s.soz?1.1:2.1):s.mod==='soru'&&!s.soz?.4:s.soz?.68:1,s.doruk?.8:s.mod==='soru'?.18:s.soz?.35:1.4);yum(this.oyuk.gain,s.soz&&!s.doruk?-11:0,s.soz?.3:1.2);yum(this.keci.frequency,s.mod==='bilim'?2100:3400,1.2);if(!s.sus)this.planla(t+.5,s);this.son={...s};void dt}
  /** Anlam taşıyan dört işaret; hepsi o anki akora akortludur. doğru: iki nota yukarı · yanlış: iki alçak nota aşağı · uyarı: aynı nota iki kez · karar: geniş, tek vuruş */
  isaret(tur:Isaret){if(!this.hazir)return;const t=this.ctx.currentTime,E=this.efk,c=(k:keyof Calgi,m:number,v:number,g:number)=>this.cal(k,this.akorda(m),v,t+g,0,.6,0,E);if(tur==='dogru'){c('arp',74,.16,0);c('arp',81,.16,.13)}else if(tur==='yanlis'){c('piyano',57,.2,0);c('piyano',50,.22,.2)}else if(tur==='uyari'){c('piyano',69,.17,0);c('piyano',69,.13,.24)}else{this.vur(t,1);c('cello',50,.16,.05);c('piyano',62,.18,.05);c('piyano',69,.14,.05)}}
  /** yumuşak temel vuruş: ses değil, ağırlık */
  private vur(t:number,g:number){if(t<this.tVur)return;this.tVur=t+.4;const x=this.ctx,o=x.createOscillator(),v=x.createGain(),f=440*2**((kis(this.akor[0]-12,31,43)-69)/12);o.frequency.setValueAtTime(f*1.25,t);o.frequency.exponentialRampToValueAtTime(f,t+.18);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.13*g,t+.05);v.gain.exponentialRampToValueAtTime(.0005,t+1.5);o.connect(v);v.connect(this.efk);const y=x.createGain();y.gain.value=.4;v.connect(y);y.connect(this.yank);o.start(t);o.stop(t+1.6)}
}

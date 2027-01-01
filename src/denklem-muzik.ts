/** Denklemle müzik: bir parçanın bütün sesi tek formülden hesaplanır, ekrandaki dalga hoparlöre giden sayının kendisidir.
 *  Parça: W. A. Mozart, Türk Marşı (K. 331, 1784 dolayları; telif süresi dolmuştur). Hazır kayıt yoktur. n: La4'ten yarım ses uzaklığı. */
export type Nota={/** başlangıç ve süre (sn) */t:number;d:number;n:number;/** 0 sağ el, 1 sol el */el:0|1;/** sol elde akorun öteki sesi */ek?:number};
/** onaltılık nota (sn) */export const BIR=.118;
const A0='3:2 r:2 5 3 2 3 7:2 r:2 8 7 6 7 14 12 11 12 14 12 11 12',ON='2 0 -1 0 ',A1=ON+A0+' 15:4 12:2 15:2 14:2 12:2 10:2 12:2 14:2 12:2 10:2 12:2 14:2 12:2 10:2 9:2 7:4',
 B1='7:2 8:2 10:2 10:2 12 10 8 7 5:4 7:2 8:2 10:2 10:2 12 10 8 7 5:4 3:2 5:2 7:2 7:2 8 7 5 3 2:4 3:2 5:2 7:2 7:2 8 7 5 3 2:4',
 A2=ON+A0+' 15:4 12:2 14:2 15:2 14:2 12:2 11:2 12:2 7:2 8:2 5:2 3:4 2:4 0:4';
const ak=(b:number,p:number,q:number)=>`${b}:2 ${p}/${q}:2 ${p}/${q}:2 ${p}/${q}:2`,LA=ak(-12,-9,-5),MI=ak(-17,-10,-5),DO=ak(-21,-14,-9),SOL=ak(-14,-10,-7),MIB=ak(-17,-13,-10),
 SA=['r:4',LA,LA,LA,LA,MI,MI,'-17:2 -10/-5:2 -22:2 -10/-6:2','-17:4'].join(' '),SB=['r:4',DO,SOL,DO,SOL,LA,MIB,LA,'-17:4'].join(' '),SC=['r:4',LA,LA,LA,LA,LA,ak(-19,-12,-7),'-17:4 -17:4','-12:4'].join(' ');
const oku=(s:string,el:0|1,o:number)=>{const L:Nota[]=[];let k=o;for(const x of s.split(' ')){const [a,d]=x.split(':'),u=+(d??1);if(a!=='r'){const [n,e]=a.split('/').map(Number);L.push({t:k*BIR,d:u*BIR,n,el,...(e===undefined?{}:{ek:e})})}k+=u}return [L,k] as const};
export const NOTA:Nota[]=(()=>{const o:Nota[]=[];for(const el of [0,1] as const){let k=0;for(const s of el?[SA,SA,SB,SC]:[A1,A1,B1,A2]){const [L,e]=oku(s,el,k);o.push(...L);k=e}}return o.sort((a,b)=>a.t-b.t)})();
/** parçanın süresi (sn), son notanın sönmesi dahil */export const SURE=Math.max(...NOTA.map(q=>q.t+q.d))+1.4;
/** f = 440 · 2^(n/12) */export const frekans=(n:number)=>440*2**(n/12);
/** sönüm (1/sn) ve ses gücü: sağ el, sol el */export const SON=[4.2,5.4],GUC=[.40,.15];const UZ=1.3,KALK=.003;
/** Formülün kendisi: y(t) = Σ g e^{−λτ} (1 − e^{−τ/κ}) Σ_{h=1}^{3} sin(2πh f τ) / h², τ = t − t_k */
export const y=(t:number)=>{let s=0;for(const q of NOTA){const a=t-q.t;if(a<=0||a>UZ)continue;for(const n of q.ek===undefined?[q.n]:[q.n,q.ek])for(let h=1;h<4;h++)s+=GUC[q.el]*Math.exp(-SON[q.el]*a)*(1-Math.exp(-a/KALK))*Math.sin(2*Math.PI*h*frekans(n)*a)/(h*h)}return s};
/** Bütün parçanın örnekleri. Sinüsler özyinelemeyle hesaplanır; sonuç y(t) ile aynıdır (test: tests/denklem.test.ts) */
export const ornekle=(sr:number)=>{const B=new Float32Array(Math.ceil(SURE*sr));for(const q of NOTA)for(const n of q.ek===undefined?[q.n]:[q.n,q.ek])for(let h=1;h<4;h++){const i0=Math.ceil(q.t*sr),e=i0/sr-q.t,w=2*Math.PI*h*frekans(n),c=2*Math.cos(w/sr);let a=Math.sin(w*(e-1/sr)),b=Math.sin(w*e),z=GUC[q.el]/(h*h)*Math.exp(-SON[q.el]*e),k=Math.exp(-e/KALK);const dz=Math.exp(-SON[q.el]/sr),dk=Math.exp(-1/sr/KALK),m=Math.min(B.length,i0+Math.floor(UZ*sr));for(let i=i0;i<m;i++){B[i]+=z*(1-k)*b;const s=c*b-a;a=b;b=s;z*=dz;k*=dk}}return B};
/** Çalar: saat, ses kartının saatidir. Ses açılamazsa aynı hızda sessiz yürür */
export class Denklem{private ctx?:AudioContext;private src?:AudioBufferSourceNode;private g?:GainNode;private buf?:AudioBuffer;private t0=0;private duv=0;private durdu=0;caliyor=false;/** hareketi azalt: tek an */sabit=false;ornek:Float32Array=new Float32Array(0);sr=22050;
  /** sn sonra başlar */
  cal(sn=1.5){this.dur(0);if(!this.ornek.length)this.ornek=ornekle(this.sr);this.caliyor=true;this.durdu=0;this.duv=performance.now()/1000+sn;try{const x=this.ctx??=new AudioContext({latencyHint:'playback'});void x.resume();if(!this.buf){this.buf=x.createBuffer(1,this.ornek.length,this.sr);this.buf.copyToChannel(this.ornek as Float32Array<ArrayBuffer>,0)}this.g=x.createGain();this.g.gain.value=.75;this.g.connect(x.destination);this.src=x.createBufferSource();this.src.buffer=this.buf;this.src.connect(this.g);this.t0=x.currentTime+sn;this.src.start(this.t0)}catch{this.ctx=undefined}}
  dur(sn=.35){if(!this.caliyor)return;this.caliyor=false;const x=this.ctx,g=this.g,s=this.src;if(x&&g&&s){g.gain.setTargetAtTime(0,x.currentTime,Math.max(.01,sn/3));s.stop(x.currentTime+sn+.05)}this.src=undefined}
  bekle(v:boolean){if(!this.caliyor)return;const n=performance.now()/1000;if(v){this.durdu=n;void this.ctx?.suspend()}else if(this.durdu){this.duv+=n-this.durdu;this.durdu=0;void this.ctx?.resume()}}
  /** parçanın o anki saniyesi; başlamadan önce eksi */
  get an(){if(this.sabit)return 2.62;if(!this.caliyor)return SURE;if(this.ctx?.state==='running'||this.ctx&&this.durdu)return this.ctx.currentTime-this.t0-(this.ctx.outputLatency||0);return (this.durdu||performance.now()/1000)-this.duv}
  /** o an hoparlöre giden sayı */deger(t:number){const x=t*this.sr,i=Math.floor(x),a=this.ornek[i]??0;return a+((this.ornek[i+1]??0)-a)*(x-i)}}

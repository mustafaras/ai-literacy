import * as T from 'three';import {Scene,type Pose,type State} from '../engine.ts';import {N,Bars,type TileField} from '../tiles.ts';import {LIGHT,signed,mix,hash,sm,clamp,lerp,span,type RGB} from '../theme.ts';import {params,BUGUN,YARIN} from '../model.ts';
/** Parametre katları: her levha gerçek ağırlık matrisleri; içinden geçen sütun gerçek aktivasyon. */
const p=.1,GAP=.98,Y0=.35;const slot=new Float32Array(N*3);const LV=['Sözcük tabloları','Dikkat · 1. blok','İleri besleme · 1. blok','Dikkat · 2. blok','İleri besleme · 2. blok','Sözcük skorları'];const width:number[]=[];
{const row=(lv:number,groups:string[][])=>{const mats=groups.map(g=>g.map(n=>params.get(n)));const w=(n:string)=>{const m=params.get(n);return m.rows===16&&m.name!=='U'?m.cols:m.cols===16?m.rows:m.cols};
    const total=groups.reduce((a,g)=>a+Math.max(...g.map(w))+1.5,-1.5);width[lv]=total*p;let x=-total/2;mats.forEach((g,gi)=>{const W=Math.max(...groups[gi].map(w));let zEdge=9;for(const m of g){const flip=m.cols===16&&m.rows!==16;const vec=m.rows===1;
        for(let r=0;r<m.rows;r++)for(let c=0;c<m.cols;c++){const i=m.offset+r*m.cols+c;let gx:number,gz:number;if(vec&&m.cols===16){gx=0;gz=c-7.5}else if(vec){gx=c;gz=zEdge}else if(flip){gx=r;gz=c-7.5}else{gx=c;gz=r-7.5}slot[i*3]=(x+gx+.5)*p;slot[i*3+1]=Y0+lv*GAP;slot[i*3+2]=gz*p}}x+=W+1.5})};
  row(0,[['E'],['P']]);for(const b of [0,1]){row(1+b*2,[[`b${b}.g1`],[`b${b}.n1`],[`b${b}.q`],[`b${b}.k`],[`b${b}.v`],[`b${b}.o`]]);row(2+b*2,[[`b${b}.g2`],[`b${b}.n2`],[`b${b}.w1`,`b${b}.c1`],[`b${b}.w2`],[`b${b}.c2`]])}row(5,[['gf'],['nf'],['U','bo']])}
const lvl=(i:number)=>Math.round((slot[i*3+1]-Y0)/GAP);
const states=(f:any):number[][][]=>[f.initial,f.blocks[0].residual,f.blocks[0].out,f.blocks[1].residual,f.blocks[1].out,f.final];const A=states(BUGUN),B=states(YARIN);
const col=(k:number):[number,number,number]=>[(k%16-7.5)*.12,.08+Math.floor(k/(16*16))*.12,(Math.floor(k/16)%16-7.5)*.12];
export class Model extends Scene{id='model';beats=[5,7,9,9];camTime=4;private act=new Bars(64,.25);private s!:State;private K=(b:number,a=0,c=1)=>this.s?.P(b,a,c)??0;
  poses:Pose[]=[{p:[-6,4.6,11.5],t:[0,1.2,0],fov:27,shift:[.175,.12]},{p:[-6.8,7,17.6],t:[0,2.7,0],fov:28,shift:[.15,.13]},{p:[-6.0,6.4,17.6],t:[0,2.7,0],fov:28,shift:[.15,.13]},{p:[-4.4,6.2,18],t:[0,2.7,0],fov:28,shift:[.15,.13]}];
  constructor(){super();this.group.add(this.act.mesh);this.label('<b>5.338 sayı</b><small>modelin tamamı, tek dosya</small>','r',()=>[1.45,1.3,.6],()=>this.K(0,.6,1)*(1-this.K(1,0,.2)));
    LV.forEach((n,i)=>this.label(`${n}`,'r sm',()=>[width[i]/2+.2,Y0+i*GAP+.05,.2],()=>this.K(1,.7+.04*i,.85+.02*i)))}
  private climb(s:State){return s.b[3]>0?s.b[3]:s.b[2]}
  tiles(f:TileField,s:State){this.s=s;const V=params.values,k=s.b[1],u=this.climb(s),lift=u>0&&u<1?u/.82*6-.6:-9;for(let i=0;i<N;i++){const v=V[i],l=lvl(i),a=col(i),e=sm(k*1.6-l*.1-hash(i)*.12),j=i*3;const near=Math.exp(-(((l-lift)/.42)**2));
      const h=lerp(.108,.022+Math.min(Math.abs(v),1.1)*.34,e),up=v>=0?1:-1,arc=Math.sin(Math.PI*e);let c:RGB=signed(v,.55);if(near>.02)c=c.map((q,n)=>lerp(q,[1,.93,.8][n],near*.25)) as RGB;
      const rise=sm(s.b[0]*1.6-a[1]/2.6*.6);f.set(i,lerp(a[0],slot[j],e),lerp(a[1]*rise+.05*(1-rise),slot[j+1]+up*h/2,e)+arc*.5,lerp(a[2],slot[j+2],e)+arc*(hash(i)-.5)*1.4,lerp(.108,p*.88,e),h,lerp(.108,p*.88,e),c)}}
  update(s:State){this.s=s;const u=this.climb(s),W=s.b[3]>0?B:A,st=u/.82*6-.6,L=clamp(Math.floor(st),0,4),fr=sm(clamp(st-L));const y=Y0+GAP*.5+clamp(st,-.6,5)*GAP;const on=span(u,0,.05)*(1-span(u,.86,.98));
    for(let t=0;t<4;t++)for(let d=0;d<16;d++){const v=lerp(W[L][t][d],W[L+1][t][d],fr),h=Math.min(.34,Math.abs(v)*.11)+.02;this.act.set(t*16+d,(t-1.5)*.42,y+(v>=0?h/2:-h/2),(d-7.5)*.112,.16*on,h*on,.085*on,signed(v,2.2,LIGHT,.25))}this.act.done();
    this.root.querySelectorAll<HTMLElement>('.out').forEach((e,i)=>e.style.setProperty('--k',String(i===0?s.P(2,.84,.98):s.P(3,.84,.98))))}
}

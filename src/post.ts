import * as T from 'three';import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';import {TEMA,LIGHT,temada} from './theme.ts';import {PERDE} from './studyo/glsl.ts';
/** Ortam örtmesi (Alchemy AO, McGuire vd. 2011) + derinlik duyarlı bulanıklık + parlama + alan derinliği + ton eşleme. */
const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}';
const common='varying vec2 vUv;uniform sampler2D tD;uniform mat4 Pi;uniform vec2 px;vec3 pos(vec2 u){vec4 p=Pi*vec4(u*2.-1.,textureLod(tD,u,0.).x*2.-1.,1.);return p.xyz/p.w;}\n';
const hedef=(h=true)=>new T.WebGLRenderTarget(4,4,{depthBuffer:false,...(h?{type:T.HalfFloatType}:{})});
const q=(uniforms:any,fragmentShader:string)=>new FullScreenQuad(new T.ShaderMaterial({uniforms,vertexShader:vs,depthTest:false,fragmentShader}));
export class Post{
  rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});a=hedef(false);b=hedef(false);
  /** parlama: yarım ve sekizde bir çözünürlükte iki halka */private p1=hedef();private p2=hedef();private q1=hedef();private q2=hedef();
  private U={tD:{value:this.rt.depthTexture},Pi:{value:new T.Matrix4()},px:{value:new T.Vector2()},f:{value:1},ts:{value:new T.Vector2(1,0)}};
  private ao=q(this.U,common+`uniform float f;uniform vec2 ts;
    void main(){float d=textureLod(tD,vUv,0.).x;if(d>=.99999||min(vUv.x,vUv.y)<.002||max(vUv.x,vUv.y)>.998){gl_FragColor=vec4(1.);return;}vec3 P=pos(vUv);
      vec3 r=pos(vUv+vec2(px.x,0.))-P,l=P-pos(vUv-vec2(px.x,0.)),u=pos(vUv+vec2(0.,px.y))-P,e=P-pos(vUv-vec2(0.,px.y));
      vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(e.z)?u:e));
      float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,R=.42,s=0.;vec2 asp=vec2(px.x/px.y,1.);
      for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,a=n+float(i)*2.39996;vec2 q=vUv+vec2(cos(a),sin(a))*asp*k*R*f/-P.z;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=pos(q)-P;float vv=dot(v,v);s+=max(0.,dot(v,N)+P.z*.0012)/(vv+.004)*smoothstep(R*R*1.6,0.,vv);}
      float g=0.;/* geniş halka: büyük kütlenin zemine oturduğu yerdeki yumuşak gölge */if(ts.y>0.){float G=1.5;for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,a=n+1.3+float(i)*2.39996;vec2 q=vUv+vec2(cos(a),sin(a))*asp*k*G*f/-P.z;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=pos(q)-P;float vv=dot(v,v);g+=max(0.,dot(v,N)+P.z*.004)/(vv+.05)*smoothstep(G*G*1.6,0.,vv);}}
      /* güven: iki yandaki eğim uyuşmuyorsa taş piksele sığmıyordur, yüz yönü kareden kareye değişir */float ince=-P.z*px.y/f,gv=1./(1.+pow(max(abs(r.z-l.z),abs(u.z-e.z))/(ince*3.),2.));
      gl_FragColor=vec4(vec3(clamp((1.-s*.17*2./14.*R*3.2*ts.x)*(1.-min(.6,g*.075*ts.y)),0.,1.)),gv);}`);
  private V={...this.U,tA:{value:null as T.Texture|null},dir:{value:new T.Vector2()}};
  private bl=q(this.V,common+`uniform sampler2D tA;uniform vec2 dir;void main(){float z=pos(vUv).z,s=0.,w=0.,g=0.,t=0.;for(int i=-3;i<=3;i++){vec2 u=vUv+dir*px*float(i)*1.4;float k=exp(-float(i*i)/6.-abs(pos(u).z-z)*9.);vec4 a=texture2D(tA,u);float q=k*(a.a+.02);s+=a.x*q;w+=q;g+=a.a*k;t+=k;}g/=t;gl_FragColor=vec4(vec3(mix(1.,s/w,dir.y>.5?smoothstep(.12,.7,g):1.)),g);}`);
  /** Örtme kareler arasında ortalanır: her nokta önceki karedeki yerinden okunur, orada başka bir yüzey varsa eskisi atılır. Piksele sığmayan taş araları böylece kıpırdamaz */
  private h1=hedef();private h2=hedef();/** önceki kare geçersiz: anlık atlama */kopuk=true;private oPV=new T.Matrix4();private oV=new T.Matrix4();
  private Z={...this.U,tA:{value:null as T.Texture|null},tH:{value:null as T.Texture|null},gPV:{value:new T.Matrix4()},gV:{value:new T.Matrix4()},yeni:{value:1}};
  private zm=q(this.Z,common+`uniform sampler2D tA,tH;uniform mat4 gPV,gV;uniform float yeni;void main(){vec4 a=texture2D(tA,vUv);float d=textureLod(tD,vUv,0.).x;if(d>=.99999){gl_FragColor=vec4(1.,0.,0.,1.);return;}vec4 P=vec4(pos(vUv),1.);float z=-P.z,ez=-(gV*P).z,k=1.;vec4 c=gPV*P;vec2 u=c.xy/c.w*.5+.5;
    if(yeni<.5&&u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 h=texture2D(tH,u);float t=abs(h.y-ez)/(ez*.012+.03);k=mix(.12,1.,smoothstep(1.,3.,t));a.x=mix(h.x,a.x,k);}gl_FragColor=vec4(a.x,z,0.,1.);}`);
  /** yalnız doygun ve parlak renk taşar; beyaz metal ve nötr taş taşmaz */
  private E={tC:{value:this.rt.texture},stu:{value:0}};private es=q(this.E,`varying vec2 vUv;uniform sampler2D tC;uniform float stu;void main(){vec3 c=min(texture2D(tC,vUv).rgb,vec3(4.));float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b));gl_FragColor=vec4(c*(stu>.5?smoothstep(1.1,3.,M):smoothstep(.7,1.5,M)*smoothstep(.3,.65,(M-m)/(M+.001))),1.);}`);
  private G={tA:{value:null as T.Texture|null},dir:{value:new T.Vector2()}};
  private gs=q(this.G,`varying vec2 vUv;uniform sampler2D tA;uniform vec2 dir;void main(){vec3 c=texture2D(tA,vUv).rgb*.227;c+=(texture2D(tA,vUv+dir*1.385).rgb+texture2D(tA,vUv-dir*1.385).rgb)*.316;c+=(texture2D(tA,vUv+dir*3.231).rgb+texture2D(tA,vUv-dir*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}`);
  /** Geçişte eski kare burada donar */private eski=hedef();private eski2=hedef();/** aynı anın nesnesiz stüdyosu: ikisinin farkı yalnız nesne ve gölgesidir */private eskiB=hedef();/** yeni kameradan nesnesiz stüdyo, her kare */private bosR=hedef();/** nesnesiz stüdyoyu çizen */bos:null|((rt:T.WebGLRenderTarget)=>void)=null;
  private C={...this.U,tC:{value:this.rt.texture},tA:{value:this.a.texture},t1:{value:this.p1.texture},t2:{value:this.q1.texture},tint:{value:new T.Color()},bloom:{value:0},odak:{value:15},bul:{value:0},gren:{value:0},zm:{value:0},tO:{value:this.eski.texture},tB:{value:this.eskiB.texture},tE:{value:this.bosR.texture},/** erit geçişinde yeni nesne de eriyerek mi gelsin */yk:{value:0},mz:{value:1},kip:{value:0},mer:{value:new T.Vector2(.5,.5)},stu:{value:0},ort:{value:1},poz:{value:1},dal:{value:.1},zem:{value:new T.Color()},asp:{value:1.78},/** açılışta stüdyonun ışığı 0–1; 1 = tam açık */isik:{value:1}};
  private out=q(this.C,common+PERDE+`uniform sampler2D tC,tA,t1,t2;uniform vec3 tint;uniform sampler2D tO,tB,tE;uniform float yk;uniform float bloom,odak,bul,gren,zm,mz,asp,kip;uniform vec2 mer;uniform vec3 zem;uniform float stu,poz,ort;uniform float dal,isik;float kar2(float x){return x*x;}float hs(vec2 p){return fract(sin(dot(p,vec2(41.37,289.13)))*15731.743);}
    float coc(vec2 u){if(textureLod(tD,u,0.).x>=.99999)return 0.;float z=-pos(u).z;return clamp((abs(z-odak)-odak*.3)/(odak*.75),0.,1.)*bul;}
    /* renk işlemi: parlama, köşe kararması, tavan. Net ve bulanık kare aynı işlemden geçer; yoksa geçiş biterken görüntü bir anda ton değiştirir */
    vec3 ton(vec3 c,vec2 w){if(bloom>0.)c+=(texture2D(t1,w).rgb*.55+texture2D(t2,w).rgb*.8)*bloom;
    if(stu>.5){vec2 v=w-.5;c*=poz*(1.-.30*dot(v,v));}
    float p=max(c.r,max(c.g,c.b)),q=stu>.5?.74:.93;if(p>q){float n=1.-(1.-q)*(1.-q)/(p+1.-2.*q);c=mix(c*n/p,vec3(n),.12*(1.-1./(.4*(p-n)+1.)));}
    return c;}
    vec3 yeni(vec2 w){vec3 c=texture2D(tC,w).rgb;float a=ort<.5?1.:mix(texture2D(tA,w).x,1.,perde(w)),k=bul>0.?coc(w):0.;
    if(k>.03){vec3 s=c;float t=1.;for(int i=0;i<12;i++){float an=float(i)*2.39996,r=sqrt((float(i)+.5)/12.);vec2 u=w+vec2(cos(an),sin(an))*r*k*7.*px;float q=max(coc(u),.02)/max(bul,.01);s+=texture2D(tC,u).rgb*q;t+=q;}c=s/t;}
    c*=ort<.5?vec3(1.):mix(tint,vec3(1.),a);return ton(c,w);}
    /* odak: eski görüntü netliğini yitirip geri çekilir, yenisi aynı merkezden netleşir */
    vec3 bula(sampler2D t,vec2 w,float r,float yn){float n=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 s=vec3(0.);for(int i=0;i<18;i++){float a=n+float(i)*2.39996,k=sqrt((float(i)+.5)/18.);vec2 u=clamp(w+vec2(cos(a)/asp,sin(a))*k*r,.001,.999);vec3 c=texture2D(t,u).rgb;s+=yn>.5&&ort>.5?c*mix(tint,vec3(1.),texture2D(tA,u).x):c;}return s/18.;}
    vec3 odakG(){float e=mz*mz*(3.-2.*mz),g=smoothstep(.22,.66,mz);vec3 c=vec3(0.);if(g<1.)c+=(1.-g)*bula(tO,mer+(vUv-mer)*(1.-.045*e),.0015+.030*smoothstep(0.,.62,mz),0.);if(g>0.){float r=.024*(1.-smoothstep(.3,.98,mz));vec2 w=mer+(vUv-mer)*(1.+.035*(1.-e));c+=g*(r>.0012?ton(bula(tC,w,r,1.),w):yeni(w));}return c;}
    /* mercek: kalın cam levha sağdan sola geçer; önünde eski, arkasında yeni sahne. İçinde görüntü bükülür ve renklerine ayrılır */
    vec3 mercekG(){float e=mz*mz*mz*(mz*(mz*6.-15.)+10.),g=.17,x0=mix(1.+g+.10,-g-.10,e)+(vUv.y-.5)*.055,u=(vUv.x-x0)/g;if(u<=-1.)return texture2D(tO,vUv).rgb;if(u>=1.)return yeni(vUv);
      float a=abs(u),bk=sign(u)*pow(a,3.)*.095+u*.022,ks=pow(a,8.);/* levha cam taşlardan örülüdür: her taş küçük bir mercektir, kendi açısıyla bakar */vec2 N=vec2(46.*asp,46.),h=floor(vUv*N),f=fract(vUv*N)-.5;float r1=hs(h),r2=hs(h+17.3),kn=smoothstep(.5,.455,max(abs(f.x),abs(f.y)));vec2 tas=-f/N*.42+(vec2(r1,r2)-.5)*vec2(.012,.018)/vec2(asp,1.)*(1.-.4*a);float gy=smoothstep(-.35,.35,u+(r1-.5)*.9);vec3 c;for(int i=0;i<3;i++){float k=1.+(float(i)-1.)*.085;vec2 w=clamp(vec2(vUv.x-bk*k,.5+(vUv.y-.5)*(1.-.05*(1.-a*a)))+tas*k,.001,.999);vec3 y=mix(texture2D(tO,w).rgb,yeni(w),gy);if(i==0)c.r=y.r;else if(i==1)c.g=y.g;else c.b=y.b;}
      c*=mix(vec3(1.),vec3(.86,.95,.96),.55+.45*ks)*mix(.80,1.,kn)*(.975+.05*r2);c+=(1.-kn)*.05*step(0.,f.x+f.y)*mix(.5,1.,step(.3,zem.r));float ust=exp(-kar2((a-.965)/.018)),ic=exp(-kar2((u+.70)/.022))*.16+exp(-kar2((u-.58)/.05))*.05;return c*(1.-.45*ks)+vec3(1.,.985,.96)*(ust*.42+ic*vUv.y)*mix(.35,.9,step(.3,zem.r));}
    /* dalış: açıklık göze doğru büyür, içinden yeni sahne çıkar */
    vec3 dalisG(){float e=1.-pow(1.-mz,2.6),Z=1.+e*7.,R=dal*Z;vec2 d=(vUv-mer)*vec2(asp,1.);float r=length(d);vec3 yn=vec3(0.),es=vec3(0.);float ic=1.-smoothstep(R-.012*Z*.35,R,r);
      if(ic>0.){float s=mix(1.10,1.,e);yn=yeni(clamp(.5+(vUv-.5)*s,.001,.999));yn*=1.-.75*smoothstep(R*.55,R,r)*(1.-smoothstep(.55,.95,mz));}
      if(ic<1.){for(int i=0;i<10;i++){float k=1.+float(i)*.012*e*(1.+e*2.);es+=texture2D(tO,clamp(mer+(vUv-mer)/(Z*k),.001,.999)).rgb;}es/=10.;}return mix(es,yn,ic);}
    /* düz geçiş: iki dünya aynı yerdeki taşlarda birleşir */
    vec3 duzG(){return mix(texture2D(tO,vUv).rgb,yeni(vUv),smoothstep(0.,1.,mz));}
    /* erit: stüdyo ve ışığı hiç kesilmez, kamerayla birlikte süzülür. Eski kareden yalnız nesne (nesneli kare ile boş stüdyonun farkı) kalır ve soldan sağa erir; yenisi aynı yönde belirir */
    vec3 eritG(){float u=vUv.x+.10*(vUv.y-.5),a=smoothstep(0.,1.,clamp(mz/.60*1.55-.55*u,0.,1.)),b=yk<.5?1.:smoothstep(0.,1.,clamp((mz-.20)/.80*1.55-.55*u,0.,1.));vec3 n=yeni(vUv);if(b<1.)n=mix(ton(texture2D(tE,vUv).rgb,vUv),n,b);
      if(a<1.){vec3 o=bula(tO,vUv,.0006+.010*a,0.),q=texture2D(tB,vUv).rgb;float k=1.-a;n=n*mix(vec3(1.),min(o/max(q,vec3(.0015)),vec3(1.)),k)+max(o-q,vec3(0.))*k;}return n;}
    /* mozaik: her karo kendi ekseninde döner; önü eski kare, arkası yeni sahne */
    void main(){vec3 c;if(mz>=1.)c=yeni(vUv);else if(kip<.5)c=odakG();else if(kip>5.5)c=eritG();else if(kip>4.5)c=duzG();else if(kip>2.5)c=dalisG();else if(kip>1.5)c=mercekG();else{vec2 N=vec2(floor(20.*asp+.5),20.),h=floor(vUv*N),o=(h+.5)/N,f=fract(vUv*N)-.5;float d=length((o-mer)*vec2(asp,1.)),z=clamp((mz*2.75-d*1.12-hs(h)*.16)/.52,0.,1.),q=3.14159265*z,cs=abs(cos(q)),cr=sin(q);
      float kalk=1.+.10*cr;vec2 g=f/kalk;g.x/=max(cs,.02);bool ic=abs(g.x)<.5&&abs(g.y)<.5;
      if(z<=0.)c=texture2D(tO,vUv).rgb;else if(z>=1.)c=yeni(vUv);else if(!ic)c=zem*(1.-.10*cr);
      else{vec2 w=o+g/N;c=z<.5?texture2D(tO,w).rgb:yeni(w);float e=min(.5-abs(g.x),.5-abs(g.y)),on=smoothstep(0.,.3,cr);c*=1.-.22*cr*step(z,.5)+.10*cr*step(.5,z);c=mix(c,mix(zem,vec3(1.)-zem,.35),on*.35*smoothstep(.0,.02,e)*(1.-smoothstep(.02,.055,e)));}}
    /* açılış: ışık sol üstten yayılarak yanar */if(isik<1.){float d=length((vUv-vec2(.24,.92))*vec2(asp,1.))*.62;c*=mix(.018,1.,smoothstep(0.,1.,isik*2.15-d));}gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    /* sabit gren: her kanal kendi yerinde yuvarlanınca geniş geçişlerde pembe ve yeşil halkalar doğuyordu. Üçgen dağılımlı, yaklaşık bir basamaklık gürültü halkayı dağıtır; kareden kareye değişmez */if(gren>0.){vec3 g=fract(vec3(gl_FragCoord.xyx)*vec3(.1031,.1030,.0973));g+=dot(g,g.yxz+33.33);vec3 a=fract((g.xxy+g.yzz)*g.zyx),h=fract(vec3(gl_FragCoord.yxy+71.7)*vec3(.0973,.1031,.1030));h+=dot(h,h.yxz+33.33);gl_FragColor.rgb+=(a+fract((h.xxy+h.yzz)*h.zyx)-1.)*gren;}
  }`);
  constructor(per:Record<string,{value:any}>){Object.assign((this.out.material as T.ShaderMaterial).uniforms,per);temada(()=>{this.C.zem.value.copy(LIGHT.bg);this.C.tint.value.set(TEMA.ao);this.U.ts.value.set(...TEMA.temas);this.C.gren.value=TEMA.gren})}
  size(w:number,h:number){/* derinlik dokusu boyla birlikte yenilenir: eski boyda kalırsa kalite düşünce sahne çizilmez */this.rt.depthTexture!.dispose();this.rt.dispose();this.rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);this.rt.setSize(w,h);for(const m of [this.U,this.V,this.Z,this.C] as {tD:{value:any}}[])m.tD.value=this.rt.depthTexture;this.a.setSize(w,h);for(const t of [this.eski,this.eski2,this.eskiB,this.bosR])t.setSize(w,h);this.C.asp.value=w/h;this.b.setSize(w,h);this.h1.setSize(w,h);this.h2.setSize(w,h);this.kopuk=true;for(const [t,d] of [[this.p1,2],[this.p2,2],[this.q1,8],[this.q2,8]] as const)t.setSize(Math.max(1,w/d|0),Math.max(1,h/d|0));this.U.px.value.set(1/w,1/h)}
  /** Ekrandaki son kareyi dondurur ve dalgayı başlatır. mer: dalganın merkezi (0–1) */
  yakala(r:T.WebGLRenderer,x:number,y:number,kip:boolean|number=false,dal=.1,yeniErir=false){const C=this.C,g=C.gren.value;C.gren.value=0;/* süren bir geçişin ortasında da o an görünen kare donar */[this.eski,this.eski2]=[this.eski2,this.eski];r.setRenderTarget(this.eski);this.out.render(r);if(+kip===6&&this.bos){this.bos(this.bosR);const t=C.tC.value,o=C.ort.value,s=C.stu.value,b=C.bloom.value;C.tC.value=this.bosR.texture;C.mz.value=1;C.ort.value=0;C.stu.value=1;C.bloom.value=0;(C.tB as any).value=null;/* hedef aynı anda okunamaz */r.setRenderTarget(this.eskiB);this.out.render(r);C.tB.value=this.eskiB.texture;C.tC.value=t;C.ort.value=o;C.stu.value=s;C.bloom.value=b}
    C.tO.value=this.eski.texture;C.kip.value=+kip;C.dal.value=dal;C.yk.value=yeniErir?1:0;C.gren.value=g;r.setRenderTarget(null);C.mer.value.set(x,y);C.mz.value=0}
  /** açılış ışığı 0–1 */set isik(v:number){this.C.isik.value=v}
  set dalga(v:number){this.C.mz.value=v}
  /** kademe 2: tamamı · 1: alan derinliği kapalı */
  render(r:T.WebGLRenderer,s:T.Scene,c:T.PerspectiveCamera,odak:number,kademe:number,stu=0){this.C.stu.value=this.E.stu.value=stu?1:0;/* 2: taş sahnesi. Stüdyo tonlaması, taşlar için ortam örtmesi açık */const oy=stu===1||kademe<1;this.C.ort.value=oy?0:1;this.U.Pi.value.copy(c.projectionMatrixInverse);this.U.f.value=c.projectionMatrix.elements[5]/2;r.setRenderTarget(this.rt);r.render(s,c);
    if(!oy){r.setRenderTarget(this.a);this.ao.render(r)}if(!oy)for(const [src,dst,x] of [[this.a,this.b,1],[this.b,this.a,0]] as const){this.V.tA.value=src.texture;this.V.dir.value.set(x,1-x);r.setRenderTarget(dst);this.bl.render(r)}
    if(!oy){const Z=this.Z;Z.tA.value=this.a.texture;Z.tH.value=this.h1.texture;Z.gPV.value.copy(this.oPV).multiply(c.matrixWorld);Z.gV.value.copy(this.oV).multiply(c.matrixWorld);Z.yeni.value=this.kopuk?1:0;r.setRenderTarget(this.h2);this.zm.render(r);[this.h1,this.h2]=[this.h2,this.h1];this.C.tA.value=this.h1.texture;this.oV.copy(c.matrixWorldInverse);this.oPV.multiplyMatrices(c.projectionMatrix,this.oV)}this.kopuk=oy;
    const B=kademe<1?0:stu?(TEMA.bloom?.30:.05):TEMA.bloom;if(B>0){r.setRenderTarget(this.p1);this.es.render(r);const g=(a:T.WebGLRenderTarget,b:T.WebGLRenderTarget,x:number,y:number)=>{this.G.tA.value=a.texture;this.G.dir.value.set(x/b.width,y/b.height);r.setRenderTarget(b);this.gs.render(r)};g(this.p1,this.q1,0,0);for(let i=0;i<3;i++){g(this.q1,this.q2,1,0);g(this.q2,this.q1,0,1)}for(let i=0;i<2;i++){g(this.p1,this.p2,1.6,0);g(this.p2,this.p1,0,1.6)}}
    if(this.C.mz.value<1&&this.C.kip.value===6&&this.C.yk.value&&this.bos)this.bos(this.bosR);this.C.bloom.value=B;this.C.odak.value=odak;this.C.bul.value=kademe>1?(stu?.32:TEMA.bulanik):0;this.C.zm.value=(this.C.zm.value+.37)%7;r.setRenderTarget(null);this.out.render(r)}
}

/** Stüdyonun ortak gölgelendirici dili. Bütün yüzeyler aynı ışıkları, aynı parça listesini ve aynı zemini görür:
 *  cam öteki parçaları kırarak, metal ve zemin yansıtarak gösterir. Doku yoktur; her şey hesaplanır. */
export const MP=26;
/** Arka plan ışığı (atmosfer.ts). kus: u boyunca üç rengin kuşağı; renkler birbirinden ince bir payla kayıktır */
/** Aynı ışığın nesneye düşen payı: taş (tiles.ts) ve stüdyo yüzeyleri paylaşır. Kuşak yükseldikçe geriye yatar; çarpan olduğu için renge dokunmaz. uIn: [aydınlık, gölge] payı · uSog: açık temada gölge yüzün soğuması · uKen: koyu temalarda kenar ışığı */
export const DEGEN=`uniform vec4 uIn;uniform vec3 uSog,uVur;/* formüldeki harfle aynı renkteki yüzeyin parlaması */float vurN(vec3 c){return uVur.x*smoothstep(.08,.30,c.r-c.b)+uVur.y*smoothstep(.03,.14,c.b-c.r)*(1.-uVur.z)+uVur.z*smoothstep(.02,.12,min(c.r,c.b)-c.g);}float kusN(vec3 p){float u=dot(p.xz-vec2(.3,-.6),vec2(.83,-.56))+p.y*.62,v=dot(p.xz,vec2(.56,.83));u+=.34*sin(v*.52+uIf.z);return smoothstep(.30,.92,.52+.26*sin(u*1.02+uIf.x)+.22*sin(u*2.17-uIf.y));}
float isikN(vec3 p){return uIg<=0.?1.:1.+uIg*mix(-uIn.y,uIn.x,kusN(p));}
/* gölge yüz: ana ışıktan uzak bakan yüz hafifçe koyulaşır ve soğur */vec3 golgeN(vec3 n,vec3 L){return mix(vec3(1.),uSog,(1.-smoothstep(-.15,.62,dot(n,L)))*(.55+.45*clamp(1.-n.y,0.,1.)));}
`;
const HAVA=`uniform float uIg;uniform vec4 uIf;uniform vec3 uIa,uIs;${DEGEN}
vec3 kus(float u){vec3 v=u+vec3(-.016,0.,.016);return smoothstep(.30,.92,.52+.26*sin(v*1.02+uIf.x)+.22*sin(v*2.17-uIf.y));}
/* zeminde: dünya yerine bağlıdır, kamera dönünce gerçek bir ışık gibi kalır; uzakta erir */
vec3 isikYer(vec3 p){if(uIg<=0.)return vec3(0.);vec2 q=p.xz-vec2(uOrta.y,-.6);float u=dot(q,vec2(.83,-.56)),v=dot(q,vec2(.56,.83)),m=exp(-dot(q,q)/(uIf.w*uIf.w));if(m<.004)return vec3(0.);u+=.34*sin(v*.52+uIf.z);return mix(uIs,uIa,kus(u))*m;}
/* duvarda: ufukta başlamaz, yukarı doğru belirip söner */
vec3 isikDuvar(vec3 rd){if(uIg<=0.||rd.y<=0.)return vec3(0.);float a=atan(rd.x,-rd.z),u=a*7.5+rd.y*1.6;u+=.30*sin(rd.y*5.+uIf.z);return mix(uIs,uIa,kus(u))*smoothstep(.0,.16,rd.y)*exp(-rd.y*2.2)*exp(-a*a*1.6)*.85;}
`;
export const ORTAK=`
#define MP ${MP}
const float PI=3.14159265;
uniform int uN;uniform vec4 uA[MP],uB[MP],uQ[MP],uC[MP],uD[MP];/* A: yer, biçim (0 kutu 1 küre 2 ışın) · B: yarı boy, pah · Q: yön · C: renk, ışıma · D: tür (0 cam 1 taş 2 metal 3 ışık), yoğunluk, pürüz, delik */
uniform vec4 uLp[5],uLu[5],uLv[5];uniform vec3 uLc[5];/* softbox: merkez, eksenler, ışıma */
uniform vec3 uUfuk,uTepe,uZem,uGok;uniform float uYans,uZpur,uArka,uAcik;uniform sampler2D uLm;uniform vec2 uOrta;
#define LMB 18.
${HAVA}float kar(float x){return x*x;}
/* camın içindeki çizgi ışığın hacme saçılması */float gSis=1.;
vec3 emi(vec3 c){return -log(max(c,vec3(.02)))*.62;}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float gur(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h13(i),h13(i+e.yxx),f.x),mix(h13(i+e.xyx),h13(i+e.yyx),f.x),f.y),mix(mix(h13(i+e.xxy),h13(i+e.yxy),f.x),mix(h13(i+e.xyy),h13(i+1.),f.x),f.y),f.z);}
vec3 dn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec3 ge(vec4 q,vec3 v){return v+2.*cross(-q.xyz,cross(-q.xyz,v)+q.w*v);}
float fr(float c,float f0){return f0+(1.-f0)*pow(clamp(1.-c,0.,1.),5.);}
/* arka plan: ufukta zemine karışan, dikişsiz fon */
vec3 fon(vec3 rd){return max(mix(uUfuk,uTepe,smoothstep(0.,.62,max(rd.y,0.)))+isikDuvar(rd),0.);}
/* gölgesiz zemin aydınlığı: ışık haritası buna oranlanır, böylece zemin fona dikişsiz karışır */
vec3 e0(vec3 p){vec3 E=uGok;for(int i=0;i<5;i++){vec3 q=uLp[i].xyz-p;float d=dot(q,q);q/=sqrt(d);E+=uLc[i]*4.*length(uLu[i].xyz)*length(uLv[i].xyz)*max(q.y,0.)*abs(dot(normalize(cross(uLu[i].xyz,uLv[i].xyz)),q))/d;}return E;}
/* stüdyo: fon ve softbox'lar. rg büyüdükçe ışığın kenarı erir */
vec3 ort(vec3 ro,vec3 rd,float rg){vec3 c=fon(rd);for(int i=0;i<5;i++){vec3 U=uLu[i].xyz,V=uLv[i].xyz,C=uLp[i].xyz,n=normalize(cross(U,V));float k=dot(rd,n);if(abs(k)<1e-3)continue;float t=dot(C-ro,n)/k;if(t<=0.)continue;
  vec3 q=ro+rd*t-C;float lu=length(U),lv=length(V);vec2 w=abs(vec2(dot(q,U)/(lu*lu),dot(q,V)/(lv*lv)));vec2 f=vec2(.10)+rg*rg*1.5*t/vec2(lu,lv);vec2 m=1.-smoothstep(max(1.-f,0.),1.+f,w);vec2 e=1./(1.+f*f*.6);c+=uLc[i]*m.x*m.y*e.x*e.y*(1.12-.34*dot(min(w,1.),min(w,1.))*.5);}return c;}
/* kutu: giriş, çıkış */
bool kutu(vec3 o,vec3 d,vec3 h,out float a,out float b){vec3 m=1./(abs(d)+1e-6)*sign(d+1e-9),n=m*o,k=abs(m)*h,p=-n-k,q=-n+k;a=max(max(p.x,p.y),p.z);b=min(min(q.x,q.y),q.z);return b>max(a,0.);}
bool kure(vec3 o,vec3 d,float r,out float a,out float b){float B=dot(o,d),C=dot(o,o)-r*r,D=B*B-C;if(D<0.)return false;D=sqrt(D);a=-B-D;b=-B+D;return b>0.;}
/* kutunun yüzey yönü, pahı ile */
vec3 kutuN(vec3 p,vec3 h,float r){vec3 d=max(abs(p)-(h-r),0.);return normalize(sign(p)*d+1e-7);}
/* i. parçaya çarpma */
bool vur(int i,vec3 ro,vec3 rd,out float a,out float b,out vec3 o,out vec3 d){/* ışın parçanın saran küresinden geçmiyorsa döndürmeye bile gerek yok */{vec3 m=uA[i].xyz-ro;float t=dot(m,rd),u=dot(m,m),R=uA[i].w<.5?dot(uB[i].xyz,uB[i].xyz):uB[i].x*uB[i].x;if(u-t*t>R||t<0.&&u>R){a=b=0.;o=d=vec3(0.);return false;}}o=ge(uQ[i],ro-uA[i].xyz);d=ge(uQ[i],rd);bool v=uA[i].w<.5?kutu(o,d,uB[i].xyz,a,b):kure(o,d,uB[i].x,a,b);
  if(v&&uD[i].w>0.&&uA[i].w<.5){/* levhadaki yuvarlak açıklık: x ekseni boyunca */vec3 p=o+d*max(a,0.);vec3 q=o+d*b;if(length(p.yz)<uD[i].w&&length(q.yz)<uD[i].w)return false;}return v;}
/* ışın çizgisinin parlaklığı: bakış doğrusu ile ışın ekseni arası uzaklık */
vec4 isin(int i,vec3 ro,vec3 rd,float tmax){vec3 o=ge(uQ[i],ro-uA[i].xyz),d=ge(uQ[i],rd);float L=uB[i].x,r=uB[i].y;float k=dot(d.yz,d.yz);float t=clamp(-dot(o.yz,d.yz)/max(k,1e-4),0.,tmax);vec3 p=o+d*t;p.x-=clamp(p.x,-L,L);float s=dot(p,p)/(r*r);float g=(exp(-s*.9)+.055*gSis/(1.+s*.10/max(gSis*.45,1.))*(1.-.7*uAcik))/sqrt(max(k,.05)),w=mix(uC[i].w,min(uC[i].w,1.)*.95,uAcik);return vec4(uC[i].rgb*w*min(g,mix(9.,1.,uAcik)),clamp(g*1.2,0.,1.)*uAcik*min(uC[i].w,1.));}
vec2 lmU(vec3 p){return p.xz/LMB+.5;}
/* zemin: ışık haritası × yüzey; uzakta fona karışır */
uniform float uBos;vec3 zem(vec3 p,vec3 rd){vec2 u=lmU(p);vec3 e=texture2D(uLm,clamp(u,.002,.998)).rgb;if(uBos>.5)e=vec3(1.);float r=length(p.xz-vec2(uOrta.y,0.));float g=exp(-r*r/22.)*(1.-smoothstep(1.4,5.0,p.z)*.8);e=mix(vec3(1.),e,1.-smoothstep(6.5,8.8,max(abs(p.x),abs(p.z))));return max(mix(uUfuk,uZem,g)+isikYer(p),0.)*e;}
vec4 isinlar(vec3 ro,vec3 rd,float tm){vec4 c=vec4(0.);for(int i=0;i<MP;i++){if(i>=uN)break;if(uA[i].w>1.5){vec4 k=isin(i,ro,rd,tm);c.rgb=c.rgb*(1.-k.a)+k.rgb;c.a=1.-(1.-c.a)*(1.-k.a);}}return c;}
/* bir parçanın uzaktan görünen kaba rengi (yansımada ve kırılmada) */
vec3 kaba(int i,vec3 p,vec3 n,vec3 rd){vec3 c=uC[i].rgb;vec3 L=normalize(uLp[0].xyz-p),R=normalize(uLp[1].xyz-p);float a=max(dot(n,L),0.),b=max(dot(n,R),0.);vec3 E=uGok*(.55+.45*n.y)+uLc[0]*.22*a+uLc[1]*.05*b;if(uD[i].x>1.5&&uD[i].x<2.5)return c*(ort(p,reflect(rd,n),.45)*.9+.03)+c*uC[i].w;return c*E/PI*1.4+c*uC[i].w;}
/* ikincil ışın: fon, zemin ve öteki parçalar. k: bulanıklık */
vec3 izle(vec3 ro,vec3 rd,float k,int ben){vec3 c=vec3(0.);float tz=1e4,yer=smoothstep(k*.35+.004,-k*.35-.004,rd.y);if(rd.y<-1e-3)tz=-ro.y/rd.y;if(yer>0.){float t=rd.y<-1e-3?tz:60.;vec3 f=ro+rd*min(t,60.);/* gözün arkasında kalan stüdyo karanlıktır: metalin yüzünde aşağıdan yukarı ton geçişi bundan doğar */c=zem(f,rd)*yer*(ben==-1?1.:mix(1.,uArka,smoothstep(1.2,8.5,f.z)));}if(yer<1.)c+=(1.-yer)*(ben==-1?fon(rd):ort(ro,rd,.10+k)*mix(1.,uArka+.25,smoothstep(-.1,.7,rd.z)*(1.-smoothstep(.25,.7,rd.y))));
  for(int i=0;i<MP;i++){if(i>=uN)break;if(i==ben)continue;if(uD[i].w<0.)continue;if(uA[i].w>1.5){vec4 k4=isin(i,ro,rd,tz);c=c*(1.-k4.a)+k4.rgb;continue;}float a,b;vec3 o,d;if(!vur(i,ro,rd,a,b,o,d)||a<=1e-3||a>tz)continue;float g=smoothstep(0.,.004+k*a*.5,b-a);if(ben==-1)g*=exp(-a*.55);vec3 q=o+d*a;vec3 n=dn(uQ[i],uA[i].w<.5?kutuN(q,uB[i].xyz,uB[i].w):q/uB[i].x);vec3 p=ro+rd*a;
    if(uD[i].x<.5){float f=fr(abs(dot(n,rd)),.04);vec3 T=exp(-emi(uC[i].rgb)*uD[i].y*(b-a));c=mix(c,c*T*(1.-f)+f*ort(p,reflect(rd,n),.12),g);}
    else c=mix(c,kaba(i,p,n,rd),g);}return c;}
`;
/** Alan ışığından gelen aydınlık ve yumuşak gölge (taş ve metal yüzeyler için) */
export const AYDINLIK=`
float golge(vec3 ro,vec3 L,float mx,int ben){float g=1.;for(int i=0;i<MP;i++){if(i>=uN)break;if(i==ben||uA[i].w>1.5)continue;if(uA[i].w<.5){/* yarı gölge konisi kutuya değmiyor */vec3 m=uA[i].xyz-ro;float t=dot(m,L),R=length(uB[i].xyz);if(t<-R||length(m-L*t)>R*1.3+.3*max(t,0.))continue;}vec3 o=ge(uQ[i],ro-uA[i].xyz),d=ge(uQ[i],L);float a,b;float s=1.;
   if(uA[i].w>.5){float B=dot(o,d),r=uB[i].x,C=dot(o,o)-r*r,H=B*B-C;if(-B>0.){float dd=sqrt(max(0.,r*r-H))-r;s=smoothstep(0.,1.,.5+3.2*dd/max(-B,.05));}}
   else{vec3 h=uB[i].xyz;vec3 m=1./(abs(d)+1e-5)*sign(d+1e-9),n=m*o,k=abs(m)*h,t1=-n-k,t2=-n+k;float tN=max(max(t1.x,t1.y),t1.z),tF=min(min(t2.x,t2.y),t2.z);if(tF>0.){float t=max(tN,.03);s=1.-smoothstep(-.20*t,.20*t,tF-max(tN,0.));}}
   g*=mix(1.,s,uD[i].x<.5?(uD[i].w<0.?.16:.55):1.);}return g;}
vec3 aydin(vec3 p,vec3 n,int ben){vec3 E=uGok*(.60+.40*n.y);for(int i=0;i<5;i++){vec3 l=uLp[i].xyz-p;float d2=dot(l,l);l/=sqrt(d2);vec3 ln=normalize(cross(uLu[i].xyz,uLv[i].xyz));float A=4.*length(uLu[i].xyz)*length(uLv[i].xyz),w=max((dot(n,l)+.10)/1.10,0.);vec3 e=uLc[i]*A*w*abs(dot(ln,l))/d2;if(i<2)e*=golge(p+n*.02,l,1.,ben);E+=e;}
  /* zeminden seken ışık ve değme yerindeki kararma */vec3 z=texture2D(uLm,clamp(lmU(p+n*.5),.002,.998)).rgb*uZem;E+=z*(.5-.5*n.y)*2.6;return E;}
/* çevredeki ışınların yüzeye düşen rengi */
vec3 isinE(vec3 p,vec3 n){vec3 c=vec3(0.);for(int i=0;i<MP;i++){if(i>=uN)break;if(uC[i].w<=0.||uA[i].w<.5)continue;vec3 o=ge(uQ[i],p-uA[i].xyz);float L=uA[i].w>1.5?uB[i].x:0.;float x=clamp(o.x,-L,L);vec3 d=dn(uQ[i],vec3(x-o.x,-o.yz));float r2=dot(d,d)+.02;c+=uC[i].rgb*uC[i].w*(uA[i].w>1.5?uB[i].y*min(L*2.,1.2):uB[i].x*uB[i].x*1.6)*max(dot(n,d)/sqrt(r2)+.15,0.)/r2;}return c;}
`;
export const KOSE=`varying vec3 vP,vL,vN,vM;`;
/** Pahlı kutu: köşe parçaları yarı boya göre itilir, pah her boyda aynı kalır */
export const VS=(kendi='')=>`uniform vec4 uKB,uKA,uKQ;uniform float uBic;${KOSE}${kendi}
vec3 dnv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vec3 l,n;if(uBic<.5){l=sign(position)*(uKB.xyz-uKB.w)+normal*uKB.w;n=normal;}else if(uBic<1.5){l=normal*uKB.x;n=normal;}else{l=position;n=normal;}
 vL=l;vM=n;vN=dnv(uKQ,n);vP=dnv(uKQ,l)+uKA.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
/** Cam: girişte kırılır, içeride en çok beş kez yansır, çıkışta renklerine ayrılır. Renk, camın kalınlığından doğar. */
export const FS_CAM=ORTAK+KOSE+`uniform int uI;uniform float uKal;
bool cikis(vec3 o,vec3 d,out float t,out vec3 n){vec3 h=uB[uI].xyz;if(uA[uI].w<.5){vec3 m=1./(abs(d)+1e-6);vec3 k=m*(h-o*sign(d+1e-9));t=min(min(k.x,k.y),k.z);n=kutuN(o+d*t,h,uB[uI].w);}else{float B=dot(o,d),C=dot(o,o)-h.x*h.x;t=-B+sqrt(max(B*B-C,0.));n=(o+d*t)/h.x;}return t>0.;}
vec3 cam(vec3 vPx,vec3 vNx,vec3 vLx){vec3 rd=normalize(vPx-cameraPosition),n=normalize(vNx);float c0=max(dot(-rd,n),0.),F=fr(c0,.043)*(uD[uI].w<0.?.10:1.);float k=uD[uI].z;
 /* yüzeyde gözle seçilmeyen dalga: elle cilalanmış cam */vec3 dl=vec3(gur(vLx*2.1+3.),gur(vLx*2.3+9.),gur(vLx*1.9+17.))-.5;n=normalize(n+dl*.006);
 vec3 ref=izle(vPx+n*.004,reflect(rd,n),.03+k,uI);
 float eta=1.52;vec3 o=vLx,d=ge(uQ[uI],refract(rd,n,1./eta));/* kalınlık rengi: ışının camda aldığı yol uzadıkça renk doyar; renksiz camda deniz yeşili */vec3 S=emi(uC[uI].rgb)*uD[uI].y*uIn.w+vec3(.20,.035,.075)*(uD[uI].w<0.?0.:1.)*(1.-smoothstep(.06,.30,max(uC[uI].r,max(uC[uI].g,uC[uI].b))-min(uC[uI].r,min(uC[uI].g,uC[uI].b)))),T=vec3(1.),c=vec3(0.);
 for(int b=0;b<5;b++){float t;vec3 m;if(!cikis(o,d,t,m))break;vec3 wo=dn(uQ[uI],o)+uA[uI].xyz,wd=dn(uQ[uI],d);gSis=3.4;vec4 il=isinlar(wo,wd,t);gSis=1.;c+=T*il.rgb*exp(-S*t*.4);T*=(1.-il.a)*exp(-S*t);o+=d*t;
  float ci=dot(d,m);vec3 r=refract(d,-m,eta);if(dot(r,r)>0.){float f=fr(sqrt(max(1.-eta*eta*(1.-ci*ci),0.)),.043);vec3 q=dn(uQ[uI],o)+uA[uI].xyz;vec3 y=vec3(0.);
    /* renk ayrışması: ilk iki çıkışta her renk kendi açısıyla çıkar */int nr=b<2&&uKal>1.5?3:1;for(int j=0;j<3;j++){if(j>=nr)break;vec3 rj=nr==1?r:refract(d,-m,eta+(float(j)-1.)*.017);if(dot(rj,rj)<.01)rj=r;vec3 yj=izle(q,dn(uQ[uI],rj),k,uI);if(nr==1)y=yj;else if(j==0)y.r=yj.r;else if(j==1)y.g=yj.g;else y.b=yj.b;}
    c+=T*(1.-f)*y;T*=f;}
  if(max(T.r,max(T.g,T.b))<.03)break;d=reflect(d,m);o-=m*1e-4;}
 c+=T*(uGok*.25+uUfuk*.35)*uC[uI].rgb;c+=uC[uI].rgb*uC[uI].w;
 /* ince kenar ışığı toplar */if(uD[uI].w>=0.)c+=uC[uI].rgb*(uGok*.10+uLc[0]*.006)*pow(1.-c0,2.5);return mix(c*mix(1.,isikN(vPx),.6)*(1.+.55*vurN(uC[uI].rgb)),ref,F);}
void main(){vec3 u=abs(vM);/* pahta ışık çok hızlı değişir: dört örnek */int ns=uKal>.5&&uA[uI].w<.5&&max(u.x,max(u.y,u.z))<.9995?4:1;vec3 c=vec3(0.),px=dFdx(vP),py=dFdy(vP),nx=dFdx(vN),ny=dFdy(vN),lx=dFdx(vL),ly=dFdy(vL);for(int i=0;i<4;i++){if(i>=ns)break;vec2 j=ns==1?vec2(0.):i==0?vec2(.125,.375):i==1?vec2(-.375,.125):i==2?vec2(-.125,-.375):vec2(.375,-.125);c+=min(cam(vP+px*j.x+py*j.y,vN+nx*j.x+ny*j.y,vL+lx*j.x+ly*j.y),vec3(6.));}gl_FragColor=vec4(c/float(ns),1.);}`;
/** Taş: ince gözenek, damar ve aşınmış kenar. Metal: tek yönde fırçalı, parlaması o yöne dik uzar. */
export const TAS=`
vec3 yuzey(vec3 vPx,vec3 n,vec3 vLx,vec3 nl,int ben,vec3 col,float tur,float pur,float isi){vec3 rd=normalize(vPx-cameraPosition);
 if(tur<1.5){vec3 q=vLx*1.0;float a=gur(q*1.3),b=gur(q*5.1+a*2.),d=gur(q*23.),e=gur(q*61.);float damar=1.-smoothstep(0.,.05,abs(gur(q*vec3(.8,2.6,.8)+b*.35)-.5));float goz=smoothstep(.74,.86,gur(q*vec3(30.,52.,30.)))*smoothstep(.42,.70,a)*.8;
  float sik=1.-smoothstep(.35,1.1,length(fwidth(q))*38.);goz*=mix(.35,1.,sik);float yuk=(goz*-.008+(d-.5)*.0022+(e-.5)*.0010)*sik;vec3 px=dFdx(vPx),py=dFdy(vPx);float hx=dFdx(yuk),hy=dFdy(yuk);vec3 r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 g=sign(dt)*(hx*r1+hy*r2);n=normalize(abs(dt)*n-clamp(g/max(abs(dt),1e-9),-.7,.7)*abs(dt));
  float pah=1.-smoothstep(.90,.999,max(abs(nl.x),max(abs(nl.y),abs(nl.z))));vec3 al=col*(.86+.16*a+.10*(b-.5)+.10*(d-.5)-.035*damar)*(1.-.34*goz)*(1.+.16*pah);
  vec3 E=aydin(vPx,n,ben)+isinE(vPx,n)*PI;float dg=smoothstep(-.02,.30,vPx.y)*.35+.65;float f=fr(max(dot(-rd,n),0.),.04);float rg=clamp(pur-.12*e+.25*goz,.12,1.);vec3 ny=al*E/PI*dg*golgeN(n,normalize(uLp[0].xyz-vPx))+f*(1.-.7*goz)*izle(vPx+n*.01,reflect(rd,n),rg,ben)*(1.-rg*.55);/* koyu stüdyoda gri nesnenin dış hattı: pah ve göze eğik yüz ince bir ışık alır */ny+=(uGok*.30+col*.22)*uIn.z*(pah*.55+pow(1.-max(dot(-rd,n),0.),4.)*.9)*smoothstep(-.35,.5,n.y+abs(n.x)*.6);return ny*isikN(vPx)*(1.+.55*vurN(col))+col*isi;}
 /* fırça izi: yatay ince çizgiler */float s=gur(vec3(vLx.x*2.5,vLx.y*210.,vLx.z*2.5+vLx.x)),s2=gur(vec3(vLx.x*1.2,vLx.y*640.,vLx.z*1.4));{float w=fwidth(vLx.y)+fwidth(vLx.x)*.02;s=mix(s,.5,smoothstep(.25,.9,w*210.));s2=mix(s2,.5,smoothstep(.25,.9,w*640.));}vec3 t=normalize(cross(n,abs(n.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.))),bt=cross(n,t);vec3 c=vec3(0.);float pah=1.-smoothstep(.90,.999,max(abs(nl.x),max(abs(nl.y),abs(nl.z))));
 for(int i=0;i<5;i++){float w=float(i-2)*.115+(s-.5)*.10+(s2-.5)*.07;vec3 m=normalize(n+bt*w*(1.-pah*.7));vec3 r=reflect(rd,m);c+=(i==2?izle(vPx+n*.01,r,pur*.55,ben):izle(vPx+n*.01,r,pur*.8+.05,-3))*exp(-w*w*16.);}c/=3.35;
 float f=pow(1.-max(dot(-rd,n),0.),5.);vec3 F0=col*(.90+.12*s);return c*mix(F0,vec3(1.),f)*1.02*isikN(vPx)+col*aydin(vPx,n,ben)/PI*.13+col*isinE(vPx,n)*.9+col*isi;}
`;
export const FS_KATI=ORTAK+AYDINLIK+KOSE+TAS+`uniform int uI;void main(){gl_FragColor=vec4(yuzey(vP,normalize(vN),vL,vM,uI,uC[uI].rgb,uD[uI].x,uD[uI].z,uC[uI].w),1.);}`;
/** Listede olmayan özel biçimler: rengi ve türü kendinden */
export const FS_OZEL=ORTAK+AYDINLIK+KOSE+TAS+`uniform int uI;uniform vec4 uOc,uOd;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;gl_FragColor=vec4(yuzey(vP,n,vL,vM,uI,uOc.rgb,uOd.x,uOd.z,uOc.w),1.);}`;
/** Zemin: ışık haritası ve pürüzlü yansıma */
const ZEMIN=`vec3 zemin(vec3 vP,vec3 rd){vec3 c=zem(vP,rd);float r=length(vP.xz-vec2(uOrta.y,0.));float ince=gur(vP*vec3(34.,1.,34.))-.5,iri=gur(vP*vec3(.9,1.,.9)+4.)-.5;c*=1.+(.012*ince+.030*iri)*(1.-smoothstep(5.,14.,r));
 float f=fr(-rd.y,.05)*uYans*(1.-smoothstep(5.,11.,r))*(1.-smoothstep(1.6,4.4,vP.z))*(1.+.35*iri);vec3 n=normalize(vec3((gur(vP*4.)-.5)*.007,1.,(gur(vP*4.+7.)-.5)*.007));if(f>.004){vec3 R=reflect(rd,n);R.y=abs(R.y);c=mix(c,izle(vP+vec3(0.,.002,0.),R,uZpur,-1),min(f,1.));}return c;}`;
/** nesnesiz stüdyo zemini; kent ve üç basamak kendi zeminlerini bunun üstüne kurar */export const ZEMINLI=(ORTAK+ZEMIN).replaceAll('if(i>=uN)break;','break;');
export const FS_ZEMIN=ORTAK+ZEMIN+`varying vec3 vP;void main(){gl_FragColor=vec4(zemin(vP,normalize(vP-cameraPosition)),1.);}`;
/** Perdenin yeri: yazının durduğu yanlar. uPer: sol, sağ, üst, alt yerleşiminin payı · uPa: alt şeridin payı, tam olduğu ve bittiği yükseklik · uPu: tasarım biriminin ekrandaki payı */
export const PERDE=`uniform vec4 uPer;uniform vec3 uPa;uniform float uPu;float perde(vec2 v){float m=(1.-uPer.x*(1.-smoothstep(.5-365.*uPu,.5-175.*uPu,v.x)))*(1.-uPer.y*smoothstep(.5+155.*uPu,.5+345.*uPu,v.x))*(1.-uPer.z*smoothstep(.73,.82,v.y))*(1.-uPer.w*(1.-smoothstep(.40,.50,v.y)))*(1.-uPa.x*(1.-smoothstep(uPa.y,uPa.z,v.y)));return 1.-m;}`;
/** Perde, nesnesiz stüdyodur: yazının arkasında nesne ve yansıma erir, zemin olduğu gibi kalır. Yansımada parça aranmaz */
export const VS_PERDE=`varying vec3 vW;varying vec2 vUv;void main(){vUv=position.xy*.5+.5;vec4 w=inverse(projectionMatrix*viewMatrix)*vec4(position.xy,.9,1.);vW=w.xyz/w.w;gl_Position=vec4(position.xy,0.,1.);}`;
export const FS_PERDE=(ORTAK+ZEMIN).replaceAll('if(i>=uN)break;','break;')+PERDE+`varying vec3 vW;varying vec2 vUv;void main(){float a=perde(vUv);if(a<.002)discard;vec3 rd=normalize(vW-cameraPosition),c=fon(rd);if(rd.y<-1e-4){vec3 p=cameraPosition+rd*(-cameraPosition.y/rd.y);if(length(p.xz)<60.)c=zemin(p,rd);}gl_FragColor=vec4(max(c,0.),a);}`;
/** Işık haritası: zeminin her noktası ana ışığın alanına ve gök kubbeye ışın yollar. Kareden kareye birikir. */
export const FS_LM=ORTAK+AYDINLIK+`varying vec2 vUv;uniform float uKare;uniform int uOrn;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float gorur(vec3 o,vec3 d,float m){for(int i=0;i<MP;i++){if(i>=uN)break;if(uA[i].w>1.5||uD[i].x<.5&&uD[i].w<0.)continue;float a,b;vec3 q,w;if(vur(i,o,d,a,b,q,w)&&a<m)return 0.;}return 1.;}
void main(){vec3 p=vec3((vUv.x-.5)*LMB,.003,(vUv.y-.5)*LMB);float n=ign(gl_FragCoord.xy+5.588*mod(uKare,64.)),v=0.,s=0.;vec3 C=uLp[0].xyz,U=uLu[0].xyz,V=uLv[0].xyz;
 for(int i=0;i<uOrn;i++){float k=(float(i)+fract(n*7.13+uKare*.618))/float(uOrn),a=(n+float(i)*.7548777)*1.;vec2 w=vec2(fract(a+uKare*.5698403)*2.-1.,k*2.-1.);vec3 l=C+U*w.x+V*w.y-p;v+=gorur(p,normalize(l),1e3);
  float g=6.2831*fract(n+float(i)*.618034+uKare*.3819),r=sqrt(k*.96);s+=gorur(p,vec3(cos(g)*r,sqrt(1.-r*r),sin(g)*r),4.2);}
 v/=float(uOrn);s/=float(uOrn);vec3 l=C-p;float d2=dot(l,l);l/=sqrt(d2);float A=4.*length(U)*length(V);vec3 E=uLc[0]*A*l.y*abs(dot(normalize(cross(U,V)),l))/d2*v+uGok*s;
 for(int i=1;i<5;i++){vec3 q=uLp[i].xyz-p;float dd=dot(q,q);q/=sqrt(dd);E+=uLc[i]*4.*length(uLu[i].xyz)*length(uLv[i].xyz)*max(q.y,0.)*abs(dot(normalize(cross(uLu[i].xyz,uLv[i].xyz)),q))/dd*mix(s,1.,.35);}
 gl_FragColor=vec4(E/e0(p),1.);}`;
/** Işınların zemine düşen aydınlığı gürültüsüzdür: birikime girmez, sonradan eklenir */
export const FS_LMI=ORTAK+AYDINLIK+`varying vec2 vUv;uniform sampler2D tA;void main(){vec3 p=vec3((vUv.x-.5)*LMB,.003,(vUv.y-.5)*LMB);gl_FragColor=vec4(texture2D(tA,vUv).rgb+isinE(p,vec3(0.,1.,0.))*PI/e0(p),1.);}`;
/** Kaustik: ana ışıktan camın üstüne düşen ışın demeti kırılır, iki yüzden geçer, zemine konur. Üç renk ayrı kırılır. */
export const VS_KAUS=ORTAK+`attribute vec3 uvc;uniform int uI;uniform float uKare,uAdet,uBoy;varying vec3 vR;
void main(){vR=vec3(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=uBoy;float g=floor(uvc.z+.5);vec2 j=fract(uvc.xy*vec2(91.7,57.3)+uKare*vec2(.7548777,.5698403));vec3 C=uLp[0].xyz+uLu[0].xyz*(j.x*2.-1.)+uLv[0].xyz*(j.y*2.-1.);
 vec3 B=uB[uI].xyz;float R=uA[uI].w<.5?length(B):B.x;vec3 c=uA[uI].xyz,z=normalize(c-C),x=normalize(cross(z,vec3(0.,1.,.01))),y=cross(z,x);vec2 u=fract(uvc.xy+(j.yx-.5)*2.4/uAdet)*2.-1.;vec3 hed=c+(x*u.x+y*u.y)*R;vec3 ro=C,rd=normalize(hed-C);float a,b;vec3 o,d;if(!vur(uI,ro,rd,a,b,o,d)||a<0.)return;
 float eta=1.52+(g-1.)*.022;vec3 q=o+d*a,n=uA[uI].w<.5?kutuN(q,B,uB[uI].w):q/B.x;float ci=max(dot(-d,n),0.);float guc=1.-fr(ci,.043);d=refract(d,n,1./eta);vec3 S=emi(uC[uI].rgb)*uD[uI].y,T=vec3(1.);bool cik=false;
 for(int k=0;k<4;k++){float t;vec3 m;if(uA[uI].w<.5){vec3 w=(B-q*sign(d+1e-9))/(abs(d)+1e-6);t=min(min(w.x,w.y),w.z);m=kutuN(q+d*t,B,uB[uI].w);}else{float bb=dot(q,d);t=-2.*bb;m=(q+d*t)/B.x;}T*=exp(-S*t);q+=d*t;vec3 r=refract(d,-m,eta);if(dot(r,r)>0.){d=r;cik=true;break;}d=reflect(d,m);q-=m*1e-4;}
 if(!cik)return;vec3 wp=dn(uQ[uI],q)+c,wd=dn(uQ[uI],d);if(wd.y>-.02||wp.y<0.)return;vec3 f=wp+wd*(-wp.y/wd.y);vec2 uv=lmU(f);if(abs(uv.x-.5)>.5||abs(uv.y-.5)>.5)return;
 float D2=dot(C-c,C-c),A=4.*length(uLu[0].xyz)*length(uLv[0].xyz);float E=A/D2*abs(dot(normalize(cross(uLu[0].xyz,uLv[0].xyz)),z));float px=LMB/512.;float w=E*guc*(4.*R*R)/(uAdet*uAdet)/(px*px*uBoy*uBoy*.72);vR=uLc[0]*T*w*mix(1.75,1.5,uAcik)/e0(f)*vec3(g<.5?1.:0.,abs(g-1.)<.5?1.:0.,g>1.5?1.:0.);gl_Position=vec4(uv*2.-1.,0.,1.);}`;
export const FS_KAUS=`varying vec3 vR;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;gl_FragColor=vec4(vR*(1.-d)*1.6,1.);}`;
/** Birikim ve hafif yumuşatma */
export const FS_BIR=`varying vec2 vUv;uniform sampler2D tY,tE;uniform float uA0,uYay;void main(){vec2 p=vec2(1./512.);vec3 c=vec3(0.);float w=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float k=exp(-float(i*i+j*j)*uYay);c+=min(texture2D(tY,vUv+vec2(i,j)*p*1.2).rgb,vec3(60.))*k;w+=k;}gl_FragColor=vec4(mix(texture2D(tE,vUv).rgb,c/w,uA0),1.);}`;
/** Havadaki ışın: göze dönük şerit */
export const VS_ISIN=`uniform vec4 uKA,uKB,uKQ;varying vec2 vS;varying float vR,vBoy,vY;vec3 dnv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vec3 x=dnv(uKQ,vec3(1.,0.,0.));float L=uKB.x,r=uKB.y*14.;vec3 c=uKA.xyz+x*position.x*(L+r);vec3 y=normalize(cross(x,cameraPosition-c));vS=vec2(position.x*(L+r),position.y*r);vBoy=L;vR=uKB.y;gl_Position=projectionMatrix*viewMatrix*vec4(c+y*position.y*r,1.);vY=c.y+y.y*position.y*r;}`;
export const FS_ISIN=`varying vec2 vS;varying float vR,vBoy,vY;uniform vec4 uKC;uniform float uAcik;void main(){float x=max(abs(vS.x)-vBoy,0.);float s=(x*x+vS.y*vS.y)/(vR*vR);float g=exp(-s*.9)+.055/(1.+s*.10)*smoothstep(196.,60.,s)*smoothstep(0.,.45,vY);
 /* açık stüdyoda ışık çizgisi beyaza karışıp kaybolmasın: çekirdek zemini boyar */float a=clamp(g*1.25,0.,1.)*uAcik*min(uKC.w,1.);gl_FragColor=vec4(uKC.rgb*mix(uKC.w,min(uKC.w,1.)*.95,uAcik)*mix(g,min(g,1.),uAcik),a);}`;
/** Fon */
export const VS_FON=`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
export const FS_FON=ORTAK+`varying vec3 vP;void main(){gl_FragColor=vec4(max(fon(normalize(vP-cameraPosition)),0.),1.);}`;
/** Dolu cam kütle; üst yüzü sigmoid. Işın içeride adım adım yürür, çıktığı yüzde kırılır. uOd: yarı genişlik, yarı derinlik, yükseklik, z başına boy */
export const FS_SIGMOID=ORTAK+KOSE+`uniform vec4 uOc,uOd;uniform float uKal;float sg(float x){return uOd.z/(1.+exp(-x/uOd.w));}
vec4 sinir(vec3 p){return vec4(uOd.x-abs(p.x),p.y,sg(p.x)-p.y,uOd.y-abs(p.z));}
vec3 ust(vec3 p){float s=sg(p.x)/uOd.z;return normalize(vec3(-uOd.z*s*(1.-s)/uOd.w,1.,0.));}
vec3 yuz(vec3 p,vec4 f){float m=min(min(f.x,f.y),min(f.z,f.w));return m==f.z?ust(p):m==f.w?vec3(0.,0.,sign(p.z)):m==f.x?vec3(sign(p.x),0.,0.):vec3(0.,-1.,0.);}
vec3 cam(vec3 o,vec3 n){vec3 rd=normalize(vP-cameraPosition);float F=fr(max(dot(-rd,n),0.),.043);vec3 A=vP-vL;vec3 ref=izle(vP+n*.004,reflect(rd,n),.03,-2);float eta=1.5;vec3 d=refract(rd,n,1./eta),S=emi(uOc.rgb)*uOc.w,T=vec3(1.),c=vec3(0.);o-=n*.004;
 for(int b=0;b<4;b++){float t=.012;vec4 f;for(int i=0;i<44;i++){f=sinir(o+d*t);float m=min(min(f.x,f.y),min(f.z,f.w));if(m<.0015)break;t+=max(m*.78,.004);}vec3 q=o+d*t,m=yuz(q,f);gSis=2.6;vec4 il=isinlar(o+A,d,t);gSis=1.;c+=T*il.rgb*exp(-S*t*.4);T*=(1.-il.a)*exp(-S*t);vec3 r=refract(d,-m,eta);
  if(dot(r,r)>0.){float ci=dot(d,m),k=fr(sqrt(max(1.-eta*eta*(1.-ci*ci),0.)),.043);c+=T*(1.-k)*izle(q+A+m*.004,r,0.,-2);T*=k;}if(max(T.r,max(T.g,T.b))<.04)break;d=reflect(d,m);o=q-m*.006;}
 c+=T*uUfuk*.6*uOc.rgb;return min(mix(c,ref,F),vec3(6.));}
void main(){vec3 n=abs(vM.z)>.5?vec3(0.,0.,sign(vM.z)):vM.y>.2?ust(vL):normalize(vM);/* keskin kenar ince bir pah gibi parlar */vec4 f=sinir(vL);float a1=min(f.w,f.z),a2=max(min(f.w,f.z),min(max(f.w,f.z),min(f.x,99.)));float ke=1.-smoothstep(.0,.020,min(a2,99.));vec3 e=normalize(ust(vL)+vec3(0.,0.,sign(vL.z)));vec3 c=cam(vL,normalize(mix(n,e,ke*.55)));gl_FragColor=vec4(c,1.);}`;
/** Aynı cam, yan yatmış: z ekseni yukarı, çıktı yatay. Kütle eğrinin sağındadır; sağ yüzden giren ışın eğri yüzden içeride döner ve tabana iner. */
export const FS_SIGMOID_DIK=FS_SIGMOID.replace('return vec4(uOd.x-abs(p.x),p.y,sg(p.x)-p.y,uOd.y-abs(p.z));','return vec4(uOd.x-abs(p.y),uOd.z+.42-p.x,p.x-sg(p.y),uOd.y-abs(p.z));').replace('float s=sg(p.x)/uOd.z;return normalize(vec3(-uOd.z*s*(1.-s)/uOd.w,1.,0.));','float s=sg(p.y)/uOd.z;return normalize(vec3(-1.,uOd.z*s*(1.-s)/uOd.w,0.));').replace('vec3(sign(p.x),0.,0.):vec3(0.,-1.,0.);','vec3(0.,sign(p.y),0.):vec3(1.,0.,0.);').replace('vM.y>.2?ust(vL)','vM.x<-.2?ust(vL)');
/** İris: dokuz eğri bıçak. Açıklık, dokuz dairenin kesişimidir; her bıçağın iç kenarı bir yaydır. */
export const FS_IRIS=ORTAK+AYDINLIK+KOSE+TAS+`uniform vec4 uOc,uOd;uniform vec3 uVio;void main(){vec2 p=vL.zy;float R=uOd.y,ac=uOd.x;const float K=9.;float Rb=R*1.02,sf=Rb*(1.-ac*.93),don=.4+ac*.9;float en=99.,ik=99.;vec2 N=vec2(1.,0.);
 for(int i=0;i<9;i++){float a=float(i)/K*2.*PI+don;vec2 q=vec2(cos(a),sin(a));vec2 m=p-q*sf;float l=length(m),d=l-Rb;if(d<0.)continue;/* yayın yalnız bir yanı üstte kalır: bıçaklar sarmal biner */vec2 t=vec2(-q.y,q.x);float yan=dot(m/l,t);float e=d+(yan>0.?R*3.:0.);if(e<en){ik=en;en=e;N=m/l;}else ik=min(ik,e);}
 if(en>90.)discard;float d=mod(en,R*3.);vec3 n=normalize(vN);float s=sign(n.x+1e-5);vec3 nn=normalize(vec3(s,N.y*.15,N.x*.15));vec3 c=yuzey(vP,nn,vec3(dot(p,vec2(-N.y,N.x)),length(p-N*.3)*.6,vL.x),vec3(1.,0.,0.),-2,uOc.rgb,2.,uOd.z,0.);
 float g=smoothstep(0.,.16,d);c*=mix(.52,1.,g)*(1.+.9*exp(-kar(d/.006)))*mix(.45,1.,smoothstep(R*1.02,R*.86,length(p)));c+=uVio*uOc.w*(exp(-kar(d/.02))*.9+.05);gl_FragColor=vec4(c,1.);}`;
/** Mozaik: her taş ayrı bir örnek, cetvelle dizilmiş cam küp (smalti). Biçim düzdür; yalnız cilalı yüzlerin açısı taştan taşa bir iki derece değişir. kapa: derz kapanır, yüzey düzleşir */
export const VS_MOZ=KOSE+`attribute vec3 iP;attribute vec4 iC;attribute vec3 iT,iB;attribute vec4 iQ;uniform float uKapa,uPik;vec3 dnm(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}varying vec3 vC,vT,vG;varying vec4 vQt;float hs(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){float s=iC.w,a=hs(iT.z+1.),b=hs(iT.z+37.),c=hs(iT.z+91.),pik=uPik*distance(iP,cameraPosition),/* aralık bir pikselden inceyse kapanır; derzi pah çizer */ac=(1.-uKapa)*(1.-smoothstep(.0016,.0050,pik));vec3 H=max(iB-min(vec3(.0022),iB*.10)*ac,0.)*s;float r=min(.0075,min(H.x,min(H.y,H.z))*.6);vec3 l=sign(position)*max(H-r,0.)+normal*r;
 vQt=iQ;vL=l+vec3(a,b,c)*7.;vM=normal;vN=dnm(iQ,normal);vG=cross((vec3(a,b,c)-.5)*vec3(.11,.13,.05)*(1.-uKapa),vN);vC=iC.rgb;vT=vec3(iT.xy,c);vP=dnm(iQ,l)+iP;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
export const FS_MOZ=ORTAK+AYDINLIK+KOSE+`varying vec3 vC,vT,vG;varying vec4 vQt;uniform vec3 uBlk;uniform float uKapa;void main(){/* pah bir pikselden inceyse yüz yönüne erir: kamera kayarken derz parlayıp sönmez */float ayak=length(fwidth(vP)),eri=smoothstep(.0022,.0085,ayak);vec3 am=abs(vM),yz=am.x>am.y&&am.x>am.z?vec3(sign(vM.x),0.,0.):am.y>am.z?vec3(0.,sign(vM.y),0.):vec3(0.,0.,sign(vM.z));vec3 vNe=normalize(mix(normalize(vN),dn(vQt,yz),eri*.92));int b=int(vT.y<.5?uBlk.x:vT.y<1.5?uBlk.y:vT.y<2.5?uBlk.z:-2.);vec3 n=vNe,nc=normalize(vNe+vG*length(vN)),rd=normalize(vP-cameraPosition);bool cam=vT.x>1.5;float h=vT.z;
 /* camın rengi taştan taşa ince ayrılır; yirmide biri daha açıktır */vec3 al=vC*(cam?mix(.54,.66,h):mix(.88,1.06,h));if(cam&&h>.95)al=mix(al,vC.r>vC.b?vec3(.98,.58,.32):min(vC*2.1+.06,vec3(1.)),.30);
 vec3 E=aydin(vP,n,b)+isinE(vP,n)*PI;float c0=max(dot(-rd,nc),0.),F=fr(c0,.055);vec3 r=reflect(rd,nc);float bulut=gur(vL*34.);
 vec3 c=al*E/PI*(cam?1.18:.98)*(.94+.12*bulut)*isikN(vP)*(1.+.55*vurN(vC));if(!cam){c*=golgeN(n,normalize(uLp[0].xyz-vP));c+=(uGok*.30+al*.22)*uIn.z*pow(1.-c0,3.)*.5;}/* camın içine giren ışık kenara doğru yoğunlaşır */if(cam)c+=al*al*(.16+.12*pow(1.-c0,2.))*(uGok+uLc[0]*.03);c+=F*mix(1.,smoothstep(.80,.985,max(am.x,max(am.y,am.z))),eri)*izle(vP+n*.004,r,cam?mix(.07,.85,uKapa):.35,b)*(cam?1.-.55*uKapa:.5);
 if(b>=0){vec3 q=abs(vP-uA[b].xyz)-uB[b].xyz;float ic=-max(q.x,max(q.y,q.z));vec3 u=abs(vM);float m=max(u.x,max(u.y,u.z));float yan=-max(q.x,q.z);float k=vM.y>.9?(yan<.013&&q.y<-.008?0.:1.):smoothstep(.014,.004,ic);c*=mix(max(k*mix(mix(.42,.66,uAcik),1.,smoothstep(.74,.97,m)),mix(.12,.40,uAcik)),1.,uKapa);}else{vec3 u=abs(vM);c*=mix(mix(mix(.42,.62,uAcik),1.,smoothstep(.74,.97,max(u.x,max(u.y,u.z)))),1.,eri*.35);}gl_FragColor=vec4(c,1.);}`;

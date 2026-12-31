import * as T from 'three';
/** WebGL yoksa: aynı geometri ve kamera, boyacı algoritmasıyla 2B canvas'a gerçek zamanlı izdüşüm. Gölge ve AO içermez. */
const F=[[0,1,3,2,.62],[4,6,7,5,.72],[2,3,7,6,1],[1,5,7,3,.84],[0,4,5,1,.5],[0,2,6,4,.62]];
export function paint2d(g:CanvasRenderingContext2D,scene:T.Scene,cam:T.PerspectiveCamera,w:number,h:number){
  const srgb=(r:number,gr:number,b:number,k:number)=>{const f=(x:number)=>Math.round(255*Math.min(1,Math.pow(Math.max(0,x),1/2.2)*k*(k<1?1.04:1)));return `rgb(${f(r)},${f(gr)},${f(b)})`};
  const bg=scene.background as T.Color;g.fillStyle=srgb(bg.r,bg.g,bg.b,1);g.fillRect(0,0,w,h);
  const PV=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),m=new T.Matrix4(),v=new T.Vector4(),items:{d:number;draw:()=>void}[]=[];
  scene.updateMatrixWorld();scene.traverseVisible(o=>{
    if(o instanceof T.InstancedMesh){const C=o.instanceColor?.array,ec=(o.material as any).color as T.Color;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox!;const top=o.geometry.type==='SphereGeometry';for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);if(m.elements[0]===0&&m.elements[5]<1e-4)continue;m.premultiply(o.matrixWorld).premultiply(PV);const p:number[][]=[];let d=0,ok=true;
        for(let c=0;c<8;c++){v.set(c&4?bb.max.x:bb.min.x,c&2?bb.max.y:bb.min.y,c&1?bb.max.z:bb.min.z,1).applyMatrix4(m);if(v.w<.1){ok=false;break}p.push([(v.x/v.w+1)/2*w,(1-v.y/v.w)/2*h]);d+=v.w}
        if(!ok)continue;const r=C?C[i*3]:ec.r,gr=C?C[i*3+1]:ec.g,b=C?C[i*3+2]:ec.b;
        items.push({d,draw:()=>{if(top){const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),R=Math.max(...Y)-Math.min(...Y),cx=X.reduce((a,v)=>a+v,0)/8,cy=Y.reduce((a,v)=>a+v,0)/8;g.fillStyle=srgb(r,gr,b,.92);g.beginPath();g.arc(cx,cy,R*.4,0,7);g.fill();return}for(const f of F){const [a,q,e,z]=[p[f[0]],p[f[1]],p[f[2]],p[f[3]]];if((q[0]-a[0])*(e[1]-a[1])-(q[1]-a[1])*(e[0]-a[0])>=0)continue;g.fillStyle=srgb(r,gr,b,f[4]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.lineTo(z[0],z[1]);g.fill()}}})}}
    else if(o instanceof T.Mesh&&!(o.material instanceof T.ShadowMaterial)&&!(o.material as any).transparent){const ps=o.geometry.attributes.position,ix=o.geometry.index,col=(o.material as any).color as T.Color;if(!ps||!ix||!col)return;const M=new T.Matrix4().multiplyMatrices(PV,o.matrixWorld),n=Math.min(ix.count,o.geometry.drawRange.count===Infinity?ix.count:o.geometry.drawRange.count);
      const st=Math.max(3,3*Math.ceil(n/3/9000));for(let i=0;i<n;i+=st){const q:number[][]=[];let d=0;for(let k=0;k<3;k++){v.set(ps.getX(ix.getX(i+k)),ps.getY(ix.getX(i+k)),ps.getZ(ix.getX(i+k)),1).applyMatrix4(M);if(v.w<.1)break;q.push([(v.x/v.w+1)/2*w,(1-v.y/v.w)/2*h]);d=Math.max(d,v.w*8)}
        if(q.length<3)continue;const cr=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);if(cr>=0)continue;items.push({d,draw:()=>{g.fillStyle=g.strokeStyle=srgb(col.r,col.g,col.b,.8);g.lineWidth=.8;g.beginPath();g.moveTo(q[0][0],q[0][1]);g.lineTo(q[1][0],q[1][1]);g.lineTo(q[2][0],q[2][1]);g.fill();g.stroke()}})}}
  });items.sort((a,b)=>b.d-a.d);for(const i of items)i.draw()}

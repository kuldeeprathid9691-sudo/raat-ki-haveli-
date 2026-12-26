/* physics.js — चुड़ैल के बाल: गुरुत्वाकर्षण, झूलना, सिर से टकराव */
const hairStep=(pts,root,head,dt,len=.14,rad=.2)=>{
 if(Math.hypot(pts[0].p[0]-root[0],pts[0].p[1]-root[1],pts[0].p[2]-root[2])>1.5)pts.forEach((o,i)=>{o.p=[root[0],root[1]-i*len,root[2]];o.q=[...o.p]});
 pts[0].p=[...root];
 for(let i=1;i<pts.length;i++){const o=pts[i],n=o.p.map((v,k)=>v+(v-o.q[k])*.9-(k==1?9.8*dt*dt:0));o.q=o.p;o.p=n}
 for(let i=1;i<pts.length;i++){const o=pts[i],a=pts[i-1].p;let d=o.p.map((v,k)=>v-head[k]),l=Math.hypot(...d);
  if(l<rad&&l>0)o.p=head.map((v,k)=>v+d[k]/l*rad);
  d=o.p.map((v,k)=>v-a[k]);l=Math.hypot(...d)||1;o.p=a.map((v,k)=>v+d[k]/l*len)}};
if(typeof module!="undefined")module.exports=hairStep;else{
const geo=new T.CylinderGeometry(.012,.012,1,4),m=new T.MeshLambertMaterial({color:0x070405}),Y=new T.Vector3(0,1,0),a=new T.Vector3(),b=new T.Vector3();
const set=()=>[...Array(9)].map((_,s)=>{const g=(s/8-.5)*4;return{off:[Math.sin(g)*.19,.08+(s%3)*.03,-Math.cos(g)*.17],pts:[...Array(6)].map(()=>({p:[0,0,0],q:[0,0,0]})),seg:[...Array(5)].map(()=>{const o=new T.Mesh(geo,m);o.frustumCulled=false;o.visible=false;scene.add(o);return o})}});
const groups=[{h:()=>window.spHead,o:[0,0,0],s:set()},{h:()=>ghost,o:[0,1.93,.03],s:set()}];
let last=0;const before=scene.onBeforeRender;
scene.onBeforeRender=function(...x){before.apply(this,x);const now=performance.now(),dt=Math.min(.033,(now-last)/1000);last=now;
 for(const G_ of groups){const h=G_.h();let on=!!h&&!window.lowQ;for(let p=h;p;p=p.parent)if(!p.visible)on=false;
  if(on)h.updateWorldMatrix(true,false);
  const c=on?h.localToWorld(a.set(...G_.o)).toArray():null;
  for(const s of G_.s){if(on){const r=h.localToWorld(b.set(G_.o[0]+s.off[0],G_.o[1]+s.off[1],G_.o[2]+s.off[2])).toArray();hairStep(s.pts,r,c,dt)}
   s.seg.forEach((o,i)=>{o.visible=on;if(!on)return;a.set(...s.pts[i].p);b.set(...s.pts[i+1].p).sub(a);o.position.copy(a).addScaledVector(b,.5);o.scale.set(1,b.length(),1);o.quaternion.setFromUnitVectors(Y,b.normalize());o.updateMatrixWorld()})}}};
}

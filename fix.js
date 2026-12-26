/* fix.js — घसीटना, कुर्सी, मकड़ी चाल, लाइट बार; trio.js के बाद */
{
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.85});
const skin=mat(0x9a9484),cloth=mat(0x4a0710),hair=mat(0x050304),eye=new T.MeshBasicMaterial({color:0xff1010});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const bone=(p,r,m)=>add(p,new T.CylinderGeometry(r*.6,r,1,8),m);
const span=(o,a,b)=>{const d=b.clone().sub(a),l=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(Y,d.normalize())};

/* मकड़ी चुड़ैल: +z आगे, +y सतह से बाहर */
const sp=new T.Group();sp.visible=false;scene.add(sp);
add(sp,new T.SphereGeometry(.3,16,12),cloth,0,0,.12).scale.set(1,.65,1.6);
add(sp,new T.SphereGeometry(.25,16,12),cloth,0,.02,-.35).scale.set(1,.7,1.2);
const head=new T.Group();head.position.set(0,.05,.68);sp.add(head);
add(head,new T.SphereGeometry(.19,18,14),skin);
add(head,new T.SphereGeometry(.21,18,12,0,7,0,1.5),hair,0,.02,-.03).rotation.x=-.5;
[-1,1].forEach(i=>{add(head,new T.SphereGeometry(.03,8,8),eye,i*.07,.03,.172);for(let k=0;k<3;k++)add(head,new T.CylinderGeometry(.025,.004,.7,5),hair,i*(.14+k*.035),-.27,-.02-k*.04)});
add(head,new T.BoxGeometry(.11,.035,.03),hair,0,-.08,.17);
const limbs=[[-1,1,0],[1,1,.5],[-1,-1,.5],[1,-1,0]].map(([s,f,o])=>({s,f,o,a:bone(sp,.085,skin),b:bone(sp,.065,skin),h:add(sp,new T.SphereGeometry(.075,8,6),skin)}));
/* पैर सतह पर जमे रहते हैं; तिरछी जोड़ी बारी-बारी से कदम रखती है */
limbs.forEach(l=>{for(let i=-1;i<2;i++)add(l.h,new T.ConeGeometry(.018,.16,5),hair,i*.05,-.02,.11).rotation.x=Math.PI/2});
const gait=(dt,fw,n,speed)=>limbs.forEach(l=>{const ideal=sp.localToWorld(V(l.s*.68,-.34,l.f*.55)).addScaledVector(fw,Math.min(.25,speed*.05));
 if(!l.at||l.at.distanceTo(ideal)>1.6){l.at=ideal.clone();l.t=1;l.from=ideal.clone()}
 if(l.t>=1&&l.at.distanceTo(ideal)>.4&&!limbs.some(k=>k.o!==l.o&&k.t<1)){l.from=l.at.clone();l.at=ideal.clone();l.t=0}
 l.t=Math.min(1,(l.t??1)+dt*(6+speed));
 const foot=sp.worldToLocal(l.from.clone().lerp(l.at,l.t).addScaledVector(n,Math.sin(l.t*Math.PI)*.22)),root=V(l.s*.2,0,l.f*.3),knee=root.clone().lerp(foot,.45).add(V(l.s*.18,.42,0));
 span(l.a,root,knee);span(l.b,knee,foot);l.h.position.copy(foot)});
window.spHead=head;
let up=0,fall=null;

/* दीवार किस तरफ़ है */
const wall=q=>{for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let d=.3;d<=1.6;d+=.1)if(!free(q.f,q.x+a*d,q.z+b*d,.05))return{a,b,d};return null};
let last=null,tPrev=0;
const crawlPose=(dt)=>{const w=P[S.w],y=w.f*H,cl=S.cl||0,n=V(0,1,0),p=V(w.x,y+.45,w.z),face=V(-Math.sin(w.yaw),0,-Math.cos(w.yaw));
 if(cl==2){n.set(0,-1,0);p.y=y+H-.45}
 if(cl==1){const k=wall(w);if(k){n.set(-k.a,0,-k.b);p.set(w.x+k.a*(k.d-.45),y+1.5,w.z+k.b*(k.d-.45))}}
 if(fall){fall.v-=9.8*dt;fall.y+=fall.v*dt;if(fall.y<=y+.45){fall.y=y+.45;if(fall.v<-1.5)fall.v*=-.25;else fall=null}if(fall)p.y=fall.y}
 const move=last?V(w.x-last.x,0,w.z-last.z):V(),speed=Math.min(8,move.length()/(dt||1)),far=sp.position.distanceTo(p)>4;last={x:w.x,z:w.z};
 let fw=(move.lengthSq()>1e-5?move.normalize():face.clone()).projectOnPlane(n);
 if(fw.lengthSq()<.05)fw=(Math.abs(n.y)>.5?V(0,0,1):V(0,1,0)).projectOnPlane(n);fw.normalize();
 const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(n.clone().cross(fw),n,fw)),k=far?1:1-Math.exp(-12*dt);
 sp.position.lerp(p,k);if(fall)sp.position.y=p.y;sp.quaternion.slerp(q,k);sp.updateMatrixWorld(true);gait(dt,fw,n,speed);
 /* मुंडी: पास के इंसान को, वरना जिधर नज़र; छत पर नीचे की ओर */
 const h=Object.values(P).find(o=>o!==w&&!o.dead&&o.f==w.f&&Math.hypot(o.x-w.x,o.z-w.z)<8),hp=head.getWorldPosition(V());
 const old=head.quaternion.clone();head.lookAt(h?V(h.x,y+1.3,h.z):hp.add(face).add(V(0,cl?-.9:-.1,0)));const aim=head.quaternion.clone();head.quaternion.copy(old).slerp(aim,1-Math.exp(-7*dt))};

/* घसीटने वाला हाथ और कुर्सी */
const arm=new T.Group();scene.add(arm);arm.visible=false;
const upper=bone(arm,.075,skin),fore=bone(arm,.06,skin),fist=add(arm,new T.SphereGeometry(.1,10,8),skin);
const lamp=new T.PointLight(0xffd040,0,5);scene.add(lamp);
let mine=null;
const self=()=>{if(!mine){mine=coHuman(Math.max(0,Object.keys(P).indexOf(me)),P[me].n);scene.add(mine.g);mine.g.children.forEach(c=>{if(c.isSprite)c.visible=false})}return mine};
/* कैमरा दीवार के आर-पार न जाए */
const camTo=(from,to,at,f)=>{let k=.15;for(let i=.2;i<=1;i+=.08){if(!free(f,from.x+(to.x-from.x)*i,from.z+(to.z-from.z)*i,.15))break;k=i}cam.position.copy(from).lerp(to,k);cam.lookAt(at)};

const prev=ren.render.bind(ren);
ren.render=(s,c)=>{
 const m=playing&&S&&P&&P[me];if(s!==scene||c!==cam||!m)return prev(s,c);
 const now=performance.now(),dt=Math.min(.05,(now-tPrev)/1000);tPrev=now;
 const cp=cam.position.clone(),cr=cam.rotation.clone(),gv=ghost.visible,hidden=[];
 const vid=S.drag?.id,v=vid&&P[vid],drag=v&&v.down&&!v.dead&&cine<4;
 sp.visible=arm.visible=false;lamp.intensity=0;if(mine)mine.g.visible=false;
 if(drag){const ry=G.ry||0,fw=V(Math.sin(ry),0,Math.cos(ry)),side=V(fw.z,0,-fw.x),gy=G.y??G.f*H,base=V(G.x,gy,G.z);
  const grab=base.clone().addScaledVector(fw,-.6).add(V(0,.75,0)),sh=base.clone().addScaledVector(side,.22).add(V(0,1.45,0));
  const o=vid==me?self():others[vid];
  if(o){const old=[o.g.position.clone(),o.g.quaternion.clone(),o.g.visible],ord=o.g.rotation.order;hidden.push(()=>{o.g.position.copy(old[0]);o.g.rotation.order=ord;o.g.quaternion.copy(old[1]);o.g.visible=old[2]});
   o.g.visible=v.f==L.f||vid==me;o.rope.visible=o.chair.visible=false;o.g.position.copy(grab);o.g.rotation.set(-1.95,ry,0,"YXZ");o.g.rotateY(Math.PI);
   o.legs[0].rotation.x=0;o.legs[1].rotation.x=.7+Math.sin(now/230)*.15;o.arms[0].rotation.x=2.6;o.arms[1].rotation.x=2.3;
   arm.visible=o.g.visible;const el=sh.clone().lerp(grab,.5).addScaledVector(side,.18);span(upper,sh,el);span(fore,el,grab);fist.position.copy(grab)}
  if(vid==me||S.w==me){L.f=vid==me?v.f:L.f;ghost.visible=true;ghost.position.copy(base);ghost.rotation.set(0,ry,0);
   camTo(base.clone().add(V(0,1.3,0)),base.clone().addScaledVector(side,2.6).addScaledVector(fw,.5).add(V(0,2.1,0)),grab,G.f)}
 }else if(m.tied&&!m.witch&&cine<4){const o=self(),y=m.f*H,fw=V(-Math.sin(L.yaw),0,-Math.cos(L.yaw)),at=V(L.x,y+.85,L.z);
  o.g.visible=true;o.g.position.set(L.x,y,L.z);o.g.rotation.set(0,L.yaw,0);coPose(o,{x:L.x,z:L.z,tied:1},"",dt);
  camTo(at,at.clone().addScaledVector(fw,2.2).add(V(0,.8,0)),at,m.f);lamp.position.copy(at).add(V(0,1.2,0));lamp.intensity=1.2}
 if(S.cl)up=1;else if(up){up=0;if(S.w&&P[S.w]&&sp.position.y-P[S.w].f*H>.8)fall={y:sp.position.y,v:0}}
 if(S.w&&P[S.w]&&!drag&&(S.cl||S.sb>0||fall)){
  if(S.w==me&&!ghost.visible){const k=wall(P[me]);if(S.cl==2){cam.position.y=m.f*H+H-.5;cam.rotation.x-=.55}
    else if(S.cl==1&&k){cam.position.x+=k.a*(k.d-.5);cam.position.z+=k.b*(k.d-.5);cam.position.y+=.5;cam.rotation.z+=((-k.a*Math.cos(L.yaw)+k.b*Math.sin(L.yaw))>0?-1:1)*.6}
    else cam.position.y-=.8}
  else if(P[S.w].f==L.f){ghost.visible=false;sp.visible=true;crawlPose(dt)}}
 try{prev(s,c)}finally{ghost.visible=gv;hidden.forEach(f=>f());cam.position.copy(cp);cam.rotation.copy(cr)}};

/* मकड़ी रफ़्तार: 3 सेकंड, फिर 8 सेकंड भराव (host तय करता है) */
const ap=apply;apply=(id,e)=>{if(e.k=="w"&&e.a=="spider"){if(id==S.w&&!S.banner&&!S.drag&&!(S.scd>0)){S.sb=3;S.scd=11}return}ap(id,e)};
const ai3=ai;ai=dt=>{if(S&&S.w){S.sb=Math.max(0,(S.sb||0)-dt);S.scd=Math.max(0,(S.scd||0)-dt);if(S.drag)S.sb=S.cl=0}ai3(dt)};

/* भरने वाली बार */
const fill=(id,v,col)=>{const b=$(id);if(b)b.style.background=`linear-gradient(90deg,${col} ${v*100}%,#200a ${v*100}%)`};
setInterval(()=>{if(!playing||!S||S.w!=me)return;
 fill("w_light",S.dk>0?S.dk/4:1-(S.lcd||0)/16,S.dk>0?"#b58900":"#6b5a10");
 fill("w_spider",S.sb>0?S.sb/3:1-(S.scd||0)/8,S.sb>0?"#a0101a":"#4a1014")},100);
}
/* फेंकी चीज़: गुरुत्वाकर्षण और टप्पे के साथ उड़ान */
{
const ball=new T.Mesh(new T.SphereGeometry(.13,10,8),new T.MeshStandardMaterial({color:0x9a4a22}));ball.visible=false;scene.add(ball);
const a0=act;act=e=>{if(e.k=="throw"){const y=e.f*H,T1=.55,p={x:L.x,y:y+1.3,z:L.z},v={x:(e.x-L.x)/T1,y:(.13-1.3+4.9*T1*T1)/T1,z:(e.z-L.z)/T1};let last=performance.now(),age=0;ball.visible=true;
 const step=now=>{const dt=Math.min(.033,(now-last)/1000);last=now;age+=dt;v.y-=9.8*dt;p.x+=v.x*dt;p.y+=v.y*dt;p.z+=v.z*dt;
  if(p.y<y+.13){p.y=y+.13;v.y=-v.y*.4;v.x*=.35;v.z*=.35}ball.position.set(p.x,p.y,p.z);ball.rotation.x+=8*dt;
  if(age<1.1)requestAnimationFrame(step);else ball.visible=false};requestAnimationFrame(step)}a0(e)};
}

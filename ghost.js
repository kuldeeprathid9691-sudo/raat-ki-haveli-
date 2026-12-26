/* ghost.js — चुड़ैल मॉडल और AI, छोटी चुड़ैल, scare, कटसीन */
const LINES=["तुम मेरे घर में क्यों आए हो... अब बाहर नहीं जा पाओगे!","आवाज़ मत करो... मैं तुम्हारी साँसें सुन सकती हूँ!","छुपने से कुछ नहीं होगा, मैंने तुम्हारी परछाई देख ली है...","ठाकुर रुद्र ने मुझे कैद किया था... अब मैं तुम्हें नहीं छोडूँगी!","मेरे पूजा घर का दीया मत छूना!","भागो... जितना भाग सकते हो, यह हवेली तुम्हें बाहर नहीं जाने देगी!","तुम्हारे पीछे ही खड़ी हूँ मैं... मुड़कर देखो!","अकेले आए हो? आज तुम्हारी आखिरी रात है!","ये सीढ़ियाँ तुम्हें बचा नहीं सकतीं...","दरवाज़ा बंद कर लो, मैं दीवार के पार से आ जाऊँगी!","तुमने वो डायरी क्यों पढ़ी? अब तुम्हारी बारी है!","यहाँ से सिर्फ़ मेरी मर्ज़ी से ही कोई निकल सकता है!"];
const PAT=["कोई है यहाँ...","तुम्हारी ख़ुशबू आ रही है...","भागो मत, मैं बस तुम्हारे पीछे हूँ...","बाहर जाने का कोई रास्ता नहीं है...","रात अँधेरी... घर सुनसान... आज नहीं बचेगी तेरी जान..."];
/* ---------- GHOST + PLAYERS ---------- */
const ghost=new T.Group(),body=new T.Group(),arms=[];
ghost.add(body);
const LEGS=[],ELB=[];
function faceTex(){return cv(256,256,g=>{g.fillStyle="#7c7e66";g.fillRect(0,0,256,256);for(let i=0;i<420;i++)blot(g,R()*256,R()*256,2+R()*11,2+R()*11,["#4a503a66","#8d8a7455","#3f344055"][i%3]);
[[18,120],[110,120],[34,160],[94,160],[64,206]].forEach(([x,y])=>blot(g,x,y,19,28,"#14160ecc"));
for(let i=0;i<40;i++)crackL(g,20+R()*90,50+R()*150,6,i%3?"#2c34327a":"#43283a66",.6);
[48,80].forEach(x=>{blot(g,x,117,18,16,"#000000ff");blot(g,x,117,13,11,"#000000ff");blot(g,x,132,16,9,"#22183cdd")});
blot(g,58,146,4,7,"#000000ee");blot(g,70,146,4,7,"#000000ee");blot(g,61,132,3,22,"#a4a08a66");
blot(g,64,170,20,11,"#2a060cff");blot(g,64,170,14,6,"#000000ff");
[[55,121,30],[73,121,24],[50,174,18],[76,174,26]].forEach(([x,y,n])=>{for(let i=0;i<n;i++){x+=Math.sin(i*.4+y)*1.1+R()-.5;blot(g,x,y+i*1.5,2.4-i/n*1.5,3,"#3c0306bb")}});
blot(g,66,77,5,5,"#6a0c10dd");blot(g,68,79,3,3,"#4a080caa");for(let y=20;y<66;y+=3)blot(g,64+Math.sin(y*.3)*3,y,3,4,"#56100e88")})}
function hairTex(){return cv(64,256,g=>{for(let i=0;i<46;i++){let x=4+R()*56;g.strokeStyle=["#050304","#120b0a","#1c1412"][i%3];g.lineWidth=1+R()*2.5;g.beginPath();g.moveTo(x,0);const e=120+R()*136;for(let y=20;y<e;y+=20)g.lineTo(x+=R()*8-4,y);g.stroke()}})}
function sareeTex(torn){const t=cv(256,256,g=>{g.fillStyle="#470a10";g.fillRect(0,0,256,256);for(let y=14;y<200;y+=30)for(let x=y%60/2;x<256;x+=30){g.fillStyle="#8a6a2a88";g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}
for(let i=0;i<70;i++)blot(g,R()*256,R()*256,6+R()*24,6+R()*30,i%2?"#12020488":"#6a121855");g.fillStyle="#8c7031";g.fillRect(0,206,256,20);g.fillStyle="#3a2a0e";for(let x=0;x<256;x+=12)g.fillRect(x,210,6,12);
const q=g.createLinearGradient(0,170,0,256);q.addColorStop(0,"#0000");q.addColorStop(1,"#000d");g.fillStyle=q;g.fillRect(0,170,256,86);if(torn)for(let x=0;x<256;x+=9)g.clearRect(x,256-R()*(R()<.15?70:24),9,80)});t.wrapS=T.RepeatWrapping;return t}
function mkChudail(body,A,E,K,mom){const rim=(c,e)=>{const m=new T.MeshPhongMaterial({color:c,emissive:e,shininess:14,side:T.DoubleSide});m.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <dithering_fragment>","gl_FragColor.rgb+=vec3(.05,.025,.025)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);\n#include <dithering_fragment>")};return m};
const sk=rim(0x787a64,0x080a06),red=mom?rim(0x50060f,0x260309):rim(0x7a2430,0x26070a),dk=new T.MeshBasicMaterial({color:0x060304}),eye=new T.MeshBasicMaterial({color:0xff3a08,fog:false}),lip=new T.MeshBasicMaterial({color:0x4a0d18}),gold=rim(0x9a7a30,0x2a1e06),silver=rim(0xc8ccd4,0x303238);
const put=(p,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o},grp=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g},ball=(p,r,m,x,y,z,a=1,b=1,c=1)=>{const o=put(p,new T.SphereGeometry(r,14,10),m,x,y,z);o.scale.set(a,b,c);return o},ring=(p,r,t,m,y,arc=6.29)=>{const o=put(p,new T.TorusGeometry(r,t,6,24,arc),m,0,y,0);o.rotation.x=1.57;return o};
const seg=(p,a,b,r1,r2,m)=>{const V0=new T.Vector3(...a),d=new T.Vector3(...b).sub(V0),o=put(p,new T.CylinderGeometry(r2,r1,d.length(),10,1,true),m);o.position.copy(V0).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());ball(p,r2,m,...b)};
const head=grp(body,0,1.93,.03);const geo=new T.SphereGeometry(.163,32,24),p=geo.attributes.position,v=new T.Vector3(),dent=[[-.37,.18,.3,.26],[.37,.18,.3,.26],[-.6,-.3,.4,.13],[.6,-.3,.4,.13]].map(([x,y,r,d])=>[new T.Vector3(x,y,1).normalize(),r,d]);
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();let k=1;dent.forEach(([c,r,d])=>k-=d*Math.max(0,1-n.distanceTo(c)/r));v.multiplyScalar(k);p.setXYZ(i,v.x*(n.y<-.3?.68:.88),v.y*1.28,v.z)}geo.computeVertexNormals();
const fm=rim(0xc8c8bc,0x040503);fm.map=faceTex();put(head,geo,fm);
[-1,1].forEach(i=>ball(head,.0065,eye,i*.056,.036,.127));
for(let i=-3;i<=3;i++){const t=put(head,new T.ConeGeometry(.005,.022+R()*.016,4),sk,i*.011+(R()-.5)*.004,-.09-(i%2)*.014,.146);t.rotation.set(i%2?0:Math.PI,0,(R()-.5)*.7)}
put(head,new T.SphereGeometry(.176,18,10,0,6.3,0,1.0),dk,0,.045,-.02).rotation.x=-.5;
[-1,1].forEach(i=>{const l=put(head,new T.TorusGeometry(.03,.006,5,12,Math.PI),rim(0x3a0a14,0x080102),0,-.092+i*.012,.138);if(i<0)l.rotation.z=Math.PI;l.scale.y=.45});
const nb=put(head,new T.ConeGeometry(.017,.085,5),sk,.003,-.012,.146);nb.rotation.set(-.12,0,.09);
const hm=new T.MeshLambertMaterial({map:hairTex(),alphaTest:.35,side:T.DoubleSide});
for(let n=0;n<(mom?30:18);n++){const an=.7+R()*4.9,len=(mom?.6:.35)+R()*(mom?.7:.3),w=.05+R()*.07,g=new T.PlaneGeometry(1,1,2,8),q=g.attributes.position,ph=R()*6;
for(let i=0;i<q.count;i++){const u=q.getX(i),t=.5-q.getY(i),rr=.17+t*.05+Math.sin(t*9+ph)*.02,side=u*w*(1-t*.5);let z=Math.cos(an)*rr-Math.sin(an)*side;if(t>.35)z=Math.min(z,.07-t*.2);q.setXYZ(i,Math.sin(an)*rr+Math.cos(an)*side,.19-t*len,z)}g.computeVertexNormals();put(head,g,hm)}
if(mom){[[.075,.05],[.105,.09]].forEach(([x,w])=>{const g=new T.PlaneGeometry(w,.62,1,8),q=g.attributes.position;for(let i=0;i<q.count;i++){const t=.5-q.getY(i)/.62;q.setXYZ(i,q.getX(i)*(1-t*.6)+x*(.4+t*.8),.19-t*.62,.15+Math.sin(Math.min(1,t*2.2)*1.57)*.04)}g.computeVertexNormals();put(head,g,hm)});
const pg=new T.PlaneGeometry(.24,1.25,4,14),q=pg.attributes.position;for(let i=0;i<q.count;i++){const t=.5-q.getY(i)/1.25,x=q.getX(i);q.setXYZ(i,x-.19-t*.07+Math.sin(x*60)*.008,1.64-Math.max(0,t-.15)*1.15,t<.15?.17-t*2.3:-.18-t*.14+Math.sin(x*45)*.02)}pg.computeVertexNormals();const pm=red.clone();pm.onBeforeCompile=red.onBeforeCompile;pm.map=sareeTex(true);pm.alphaTest=.5;put(body,pg,pm).name="pallu"}
if(red.map==null){red.map=sareeTex(false);red.color.set(0xffffff);red.emissive.set(0x100204)}
const hem=red.clone();hem.onBeforeCompile=red.onBeforeCompile;hem.map=sareeTex(true);hem.alphaTest=.5;
seg(body,[0,1.62,0],[0,1.76,.02],.058,.05,sk);seg(body,[0,1.03,0],[0,1.34,0],.165,.13,red);seg(body,[0,1.34,0],[0,1.6,0],.13,.18,red);ball(body,.18,red,0,1.59,0,1.3,.5,.75);
put(body,new T.CylinderGeometry(.17,mom?.34:.3,mom?.78:.55,20,1,true),hem,0,mom?.68:.8,0);{const c=body.children[body.children.length-1].geometry,q=c.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),a=Math.atan2(x,z),k=1+Math.sin(a*16)*(Math.cos(a)>.5?.09:.035);q.setX(i,x*k);q.setZ(i,z*k)}c.computeVertexNormals()}
if(mom){ring(body,.342,.016,gold,.3);ring(body,.325,.006,gold,.37);for(let i=-3;i<=3;i++)seg(body,[i*.022,1,.172],[i*.055,.31,.335-Math.abs(i)*.008],.012,.02,red);
[[[-.17,1.08,.15],[.02,1.34,.19]],[[.02,1.34,.19],[.2,1.64,.11]],[[.2,1.64,.11],[.24,1.62,-.12]],[[.24,1.62,-.12],[.3,.75,-.3]]].forEach(([a,b])=>{seg(body,a,b,.06,.065,red);seg(body,[a[0]-.05,a[1]+.02,a[2]+.012],[b[0]-.05,b[1]+.02,b[2]+.012],.009,.009,gold)});ring(body,.172,.014,gold,1.05)}
else for(let i=0;i<12;i++){const a=i*.52;put(body,new T.ConeGeometry(.065,.14+R()*.18,4,1,true),red,Math.sin(a)*.27,.48,Math.cos(a)*.27).rotation.x=Math.PI}
[-1,1].forEach((i,n)=>{const a=grp(body,i*.26,1.6,0);A.push(a);ball(a,.066,red,0,0,0);seg(a,[0,0,0],[i*.02,-.38,0],.05,.034,sk);const e=grp(a,i*.02,-.38,0);E.push(e);seg(e,[0,0,0],[0,-.36,0],.034,.02,sk);const w=grp(e,0,-.36,0);w.rotation.x=-.15;ball(w,.04,sk,0,-.05,0,.95,1.25,.5);
for(let f=0;f<4;f++){const x=(f-1.5)*.022;seg(w,[x,-.08,0],[x*1.6,-.19,.025],.011,.008,sk);put(w,new T.ConeGeometry(.01,.25,4),dk,x*2.3,-.3,.065).rotation.x=Math.PI-.35}seg(w,[-i*.03,-.02,.01],[-i*.075,-.1,.05],.013,.008,sk);
if(mom)for(let b=0;b<3;b++)ring(e,.033,.005,b==1?gold:red,-.27-b*.035,b==2?4.2:6.29);
const h=grp(body,i*.11,1.02,0);seg(h,[0,0,0],[0,-.48,.01],.08,.05,sk);const k=grp(h,0,-.48,.01);K.push([h,k]);seg(k,[0,0,0],[0,-.45,-.01],.05,.028,sk);const an=grp(k,0,-.45,-.01),ft=grp(an,0,0,0);ft.rotation.y=Math.PI;ball(an,.038,sk,0,0,0);ball(ft,.052,sk,0,-.05,.06,.9,.55,2);for(let t=0;t<5;t++)ball(ft,.015,sk,(t-2)*.022,-.07,.17-Math.abs(t-1)*.008,1,.8,1.5);
if(mom){ring(an,.038,.008,silver,.03);for(let b=0;b<8;b++)ball(an,.008,silver,Math.sin(b*.79)*.042,.015,Math.cos(b*.79)*.042)}})}
mkChudail(body,arms,ELB,LEGS,true);
const HEM=new T.Group();
body.add(HEM);
{const h=body.children[0],B=c=>new T.MeshBasicMaterial({color:c}),blood=B(0x3a0208),gold=new T.MeshPhongMaterial({color:0xb89030,emissive:0x3a2a06,shininess:80}),hair=B(0x050203),add2=(p,geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
[-1,1].forEach(i=>{add2(h,new T.TorusGeometry(.018,.005,6,12),gold,i*.165,-.06,.02);add2(h,new T.ConeGeometry(.034,.055,10,1,true),gold,i*.165,-.11,.02);add2(h,new T.SphereGeometry(.012,8,8),gold,i*.165,-.145,.02);
});
const gl=new T.PointLight(0xff3008,.3,.8);gl.position.set(0,.03,.3);h.add(gl);
[[.352,.27],[.336,.34]].forEach(([a,y])=>add2(body,new T.TorusGeometry(a,.007,6,28),gold,0,y,0).rotation.x=1.57);
const cloth=new T.MeshPhongMaterial({color:0x2a040a,emissive:0x160205,side:T.DoubleSide});for(let i=0;i<18;i++){const a=i*.349,o=add2(HEM,new T.ConeGeometry(.055,.12+R()*.16,3,1,true),cloth,Math.sin(a)*.33,.22,Math.cos(a)*.33);o.rotation.x=Math.PI}}
const sp=[];
for(let i=0;i<160;i++)sp.push((R()-.5)*1.2,R()*.7,(R()-.5)*1.2);
const sg=new T.BufferGeometry();
sg.setAttribute("position",new T.Float32BufferAttribute(sp,3));
const smoke=new T.Points(sg,new T.PointsMaterial({color:0x2a0c10,size:.12,transparent:true,opacity:.35,depthWrite:false}));
ghost.add(smoke);
ghost.scale.setScalar(1.28);
scene.add(ghost);
const redL=new T.PointLight(0xff0000,0,7);
scene.add(redL);
const cineL=new T.PointLight(0xffd9b0,0,14);
scene.add(cineL);
/* ---------- HOST: ghost AI, events ---------- */
function noiseAt(p){if(G.lure>0||!hears(p))return;if(G.st!="chase"){G.st="investigate";G.goal={f:p.f,x:p.x,z:p.z};G.path=[]}}
function catchP(p){if(!p||p.down||p.dead)return;catch0(p);if(mode=="solo")return;const o=Object.values(P).find(q=>q!==p&&!q.down&&!q.dead);}
function catch0(p){if(mode=="solo"){L.gx=G.x;L.gz=G.z;p.caught=1}else{drop(Object.keys(P).find(i=>P[i]==p));p.down=60;p.f=0;p.x=15*C;p.z=7*C;p.n2=(p.n2||0)+1;emit({t:"c",m:p.n+(S.w&&Object.values(P).filter(q=>!q.witch).length<2?" पकड़ा गया! रात ख़त्म… / Caught! The night ends…":" पकड़ा गया! स्टोर रूम में बचाओ!")})}G.grace=mode=="solo"?5:8;G.goal=null;G.st="patrol";G.path=[];if(mode=="solo"){G.f=1;G.x=9*C;G.z=6*C}else{G.lure=8;G.goal={f:1,x:9*C,z:6*C}}}
function alarm(p){if(G.lure>0)return;if(G.st!="chase")G.st="investigate";G.rush=9;G.hunt=null;G.goal={f:p.f,x:p.x,z:p.z};G.path=[]}
function chaseK(a){const d=Math.min(99,...a.filter(p=>p.f==G.f).map(p=>Math.hypot(p.x-G.x,p.z-G.z)));return d>14?.72:d<6?1.28:1}
const BAG=[[],[],[]];
function patrolQueue(){const q=[];for(let i=1;i<=3;i++){const f=(G.f+i)%3;for(let n=0;n<3;n++){if(!BAG[f].length)BAG[f]=shuffle(ROOMPTS.filter(([x,z])=>MAP[f][z]?.[x]!="#"));const[x,z]=BAG[f].pop();q.push({f,x:x*C,z:z*C})}}if(MAP[0][6]?.[15]!="#"&&R()<.6)q.splice(1,0,{f:0,x:15*C,z:6*C});return q}
function trapTick(){const T2=S.traps||={},now=performance.now();T2.cd||={};T2.n||=0;for(const p of Object.values(P)){if(p.down||p.dead||p.hid||p.tied||p.witch){p.tw=0;continue}const k=Object.keys(DOORS).find(k=>{const d=DOORS[k];return d.f==p.f&&Math.abs(p.x-d.x)<.6&&Math.abs(p.z-d.z)<1.4})||0;if(k&&k!==p.tw&&!p.cr&&!(G.grace>0)&&!(T2.cd[k]>now)){T2.cd[k]=now+20000;T2.n++;alarm(p);emit({t:"c",m:"छन-छन! पायल-तार... झुककर निकलो। / Trip-wire! Crouch at doors."})}p.tw=k}}
function ai(dt){if(!S||!P||!G||window.gated)return;trapTick();if(S.w&&P[S.w])return witchTick(dt);if(S.w){delete S.w;delete G.y;G.path=[];G.goal=null;G.st="patrol"}ai0(dt)}
function witchTick(dt){const w=P[S.w],hum=Object.values(P).filter(p=>p!==w),al=hum.filter(p=>!p.down&&!p.dead&&!p.tied);
Object.assign(G,{x:w.x,z:w.z,f:w.f,y:w.y??w.f*H,ry:w.yaw+Math.PI,bo:0,grace:Math.max(0,(G.grace||0)-dt),stun:Math.max(0,(G.stun||0)-dt),path:[]});delete G.climb;
G.st=al.some(p=>!p.hid&&p.f==w.f&&sameRoom(w,p)&&clear(w,p))?"chase":"patrol";
for(const p of al){const n=Object.keys(S.pb||{}).length;if(p._x!=null&&Math.hypot(p.x-p._x,p.z-p._z)>.02&&!p.hid)potStep(p);p._x=p.x;p._z=p.z;if(Object.keys(S.pb||{}).length>n)emit({t:"c",m:"🏺 मटका फूटा: "+room(p.f,p.x/C,p.z/C)+" · मंज़िल "+p.f});
if(!G.grace&&!G.stun&&!p.hid&&p.f==w.f&&Math.hypot(p.x-w.x,p.z-w.z)<1.5&&clear(w,p))catchP(p)}
for(const p of hum)if(p.down&&!p.dead&&(p.down-=dt)<=0){p.down=0;p.dead=1}
const wipe=hum.some(p=>p.dead)||hum.every(p=>p.down||p.tied)&&hum.some(p=>p.down);if(!wipe)delete S.endT;else if(!S.end&&(S.endT=(S.endT??5)-dt)<=0){delete S.endT;dayRule(Object.values(P))}}
function ai0(dt){G.bc=Math.max(0,(G.bc||0)-dt);G.lure=Math.max(0,(G.lure||0)-dt);G.bo=Math.max(0,(G.bo||0)-dt);G.bkc=Math.max(0,(G.bkc||0)-dt);if(G.stun>0){G.stun-=dt;G.drag=G.hunt=null;return}const alive=Object.values(P).filter(p=>!p.down&&!p.dead&&!p.tied);
 if(G.climb){const c=G.climb;if(Math.abs(G.x-c.sx)>.5){delete G.climb;delete G.y}else{G.hunt=G.drag=null;const end=c.up?c.z1:c.z0,dir=Math.sign(end-G.z),v=(G.st=="chase"?DF().c*.8:DF().p*1.4)*dt;G.z+=dir*Math.min(v,Math.abs(end-G.z));G.ry=dir>0?0:Math.PI;const k=Math.max(0,Math.min(1,(G.z-c.z0)/(c.z1-c.z0)));G.y=(c.lo+k)*H;G.f=k<.5?c.lo:c.lo+1;
if(Math.abs(end-G.z)<.05){G.f=c.lo+(c.up?1:0);G.path=[];delete G.climb;delete G.y}
if(G.grace>0)G.grace-=dt;else for(const p of alive)if(!p.hid&&p.f==G.f&&Math.hypot(p.x-G.x,p.z-G.z)<2.4&&clear(G,p))catchP(p);return}}
 if(!G.at||G.at.f!=G.f||G.bash>0||G.drag||Math.hypot(G.x-G.at.x,G.z-G.at.z)>1.5)G.at={x:G.x,z:G.z,f:G.f,t:0};
 else if((G.at.t+=dt)>15){G.goal=G.hunt=null;G.path=[];G.st="patrol";G.at.t=0}
 if(G.drag){if((G.drag.t-=dt)<=0){const p=P[G.drag.id];G.drag=null;if(p&&!p.dead)catchP(p)}return}
 G.rush=Math.max(0,(G.rush||0)-dt);
 const h=G.hunt;if(h){const p=P[h.id];h.t+=dt;if(!p||p.down||p.dead||(!p.hid&&h.t>.5)){G.hunt=null}else{if((G.t-=dt)<0){G.path=path(G.f,G,h);G.t=.5}const n=G.path[0]||h,dx=n.x-G.x,dz=n.z-G.z,d=Math.hypot(dx,dz);G.st="chase";if(doorStop(dt,n))return;if(d>.15){const v=Math.min(DF().c*dt,d);G.x+=dx/d*v;G.z+=dz/d*v;G.ry=Math.atan2(dx,dz)}else G.path.shift();if(Math.hypot(h.x-G.x,h.z-G.z)<1.6){p.pull=(p.pull||0)+1;G.hunt=null;G.drag={id:h.id,t:1.5}}return}}
const front=p=>S.diff!="e"||G.st=="chase"||(p.x-G.x)*Math.sin(G.ry||0)+(p.z-G.z)*Math.cos(G.ry||0)>0;
 const seen=!(G.lure>0)&&alive.find(p=>!p.hid&&p.f==G.f&&front(p)&&sameRoom(G,p)&&Math.hypot(p.x-G.x,p.z-G.z)<(p.cr?DF().cv:DF().v)&&clear(G,p));
if(!seen&&G.st=="chase"&&alive.some(p=>p.hid&&p.f==G.f))G.st="investigate";
if(seen){if(G.st!="chase")G.path=[];G.st="chase";G.goal={f:seen.f,x:seen.x,z:seen.z}}
if(!G.bkc&&!(G.lure>0)&&!(G.grace>0)&&alive.some(p=>!p.hid&&p.f==G.f&&(sameRoom(G,p)||G.st=="chase"&&Math.hypot(p.x-G.x,p.z-G.z)<7)&&los(G,p))){G.bo=3.5;G.bkc=14}
const rm=G.f+room(G.f,G.x/C,G.z/C);if(rm!==G.rm){G.rm=rm;G.dw=0;(G.hist||=[]).push(rm);if(G.hist.length>5)G.hist.shift()}
 if(!seen&&(G.dw=(G.dw||0)+dt)>14){G.dw=0;G.goal=null;G.st="patrol";G.path=[];G.lure=6}
 alive.forEach(p=>{const mv=p._x!=null&&Math.hypot(p.x-p._x,p.z-p._z)>.02;p._x=p.x;p._z=p.z;if(mv&&!p.hid)potStep(p);if(p.hid||!mv||G.lure>0)return;if(p.sp){if(p.f==G.f&&(sameRoom(G,p)||Math.hypot(p.x-G.x,p.z-G.z)<6))rush(p)}else if(!p.cr&&hears(p,3.5)&&sameRoom(G,p)&&los(G,p))noiseAt(p)});
if(G.st=="patrol"&&G.goal&&(G.wt=(G.wt||0)+dt)>(G.goal.f==G.f?30:60))G.goal=null;
if(!G.goal){if(!G.sq?.length)G.sq=patrolQueue();G.goal=G.sq.shift();G.wt=0;G.wd=18;G.path=[]}
const up=G.goal.f>G.f,lo=up?G.f:G.f-1,{x:sx,a:z0,b:z1}=SHAFT[lo]||SHAFT[0],tgt=G.goal.f==G.f?G.goal:{x:sx,z:up?z0:z1};
 if((G.t-=dt)<0||!G.path.length){G.path=path(G.f,G,tgt);G.t=.6}
if(!G.path.length&&Math.hypot(tgt.x-G.x,tgt.z-G.z)>2.2){G.goal=null;G.st="patrol";return}
const n=G.path[0]||tgt,dx=n.x-G.x,dz=n.z-G.z,d=Math.hypot(dx,dz),v=(G.st=="chase"?DF().c*chaseK(alive):(G.st=="investigate"?3*DF().c/4.55:DF().p)*(S.power?1:.75))*dt;
if(G.look>0&&G.st=="patrol"){G.look-=dt;G.ry=(G.ry||0)+Math.cos(G.look*3.5)*dt*3}else{if(doorStop(dt,n))return;if(d>.15&&!(d<1.2&&propHit(G.f,n.x,n.z,.3))){const sp=G.rush>0&&G.st!="chase"?Math.max(v,(DF().c+.65)*dt):v;G.x+=dx/d*Math.min(sp,d);G.z+=dz/d*Math.min(sp,d);G.ry=Math.atan2(dx,dz)}else G.path.shift();
if(Math.hypot(tgt.x-G.x,tgt.z-G.z)<(G.goal.f!=G.f?.15:.6)||(!G.path.length&&d<.2)||G.goal.f==G.f&&Math.hypot(tgt.x-G.x,tgt.z-G.z)<1.6&&propHit(G.f,tgt.x,tgt.z,.3)){if(G.goal.f!=G.f){G.x=sx;G.z=up?z0:z1;G.climb={up,lo,sx,z0,z1};G.path=[]}else{G.goal=null;G.st="patrol";G.look=1.8}}}
if(G.grace>0)G.grace-=dt;else for(const p of alive)if(!p.hid&&p.f==G.f&&front(p)&&Math.hypot(p.x-G.x,p.z-G.z)<(G.st=="chase"?2.4:2)&&(sameRoom(G,p)||Math.hypot(p.x-G.x,p.z-G.z)<1.2)&&clear(G,p))catchP(p)
for(const p of alive.length?Object.values(P):[])if(p.down&&!p.dead&&(p.down-=dt)<=0){p.down=0;p.dead=1}
const all=Object.values(P);if(!S.end&&(all.some(p=>p.dead)||all.every(p=>p.down||p.tied)&&all.some(p=>p.down)))dayRule(all)}
function apply(id,e){const p=P[id];if(!p||p.dead||p.tied||p.witch&&e.k!="door"&&e.k!="pull")return;
 if(e.k=="pull"){const q=P[e.id];if(p.witch&&q?.hid&&!q.down&&q.f==p.f&&!(G.grace>0)&&!(G.stun>0)&&Math.hypot(q.x-p.x,q.z-p.z)<3){catchP(q);q.hid=0}return}
 if(e.k=="snap"){if(G.bo>0&&G.bo<2.9&&p.f==G.f&&!p.down&&!p.hid){G.bo=0;catchP(p)}return}
 if(e.k=="hide"){if(S.sp&&e.i>=0)S.sp[e.i]=0;
if(!(!p.down&&G.st=="chase"&&G.f==p.f&&Math.hypot(p.x-G.x,p.z-G.z)<=2&&los(G,p))){if(G.st=="chase"&&G.goal&&G.goal.f==p.f&&Math.hypot(G.goal.x-p.x,G.goal.z-p.z)<2){G.st="patrol";G.goal=null;G.path=[]}}
else{G.hunt=null;G.st="investigate";G.goal={f:p.f,x:e.x,z:e.z};G.path=[]}return}
if(e.k=="free"){const q=P[e.id];if(q?.tied&&!p.down&&q.f==p.f&&Math.hypot(q.x-p.x,q.z-p.z)<3){q.tied=0;G.grace=Math.max(G.grace||0,8);emit({t:"c",m:p.n+" ➜ "+q.n+": ✔"})}return}
 if(e.k=="rev"){const q=P[e.id];if(q?.down){q.down=0;G.grace=8}return}
if(p.down)return;
 if(P[capId()]?.tied&&["use","br","P","gate"].includes(e.k)){emit({t:"c",m:RESCUER});return}
if(e.k=="cont"){if(CONT[e.i])S.contOpen[e.i]=S.contOpen[e.i]?0:1;return}
 if(e.k=="cup"){if(SPOTH[e.i])(S.sp||(S.sp={}))[e.i]=S.sp[e.i]?0:1;return}
 if(e.k=="hget"){if(S.holy===undefined&&task()[0]>4){S.holy=3;S.hb=id}return}
if(e.k=="holy"){if(S.holy>0&&S.hb==id){S.holy--;if(G.f==p.f&&Math.hypot(p.x-G.x,p.z-G.z)<7){G.stun=10;G.st="patrol";G.goal=null;G.path=[];G.drag=G.hunt=null}}return}
if(e.k=="bell"){const b=BELLS[e.i];if(b&&p.f==b.f&&(b.f?S.A:S.P)&&!(G.bc>0)&&!(G.stun>0)){G.bc=25;G.bn=(G.bn||0)+1;G.lure=G.rush=14;G.st="investigate";G.goal={f:1-b.f,x:9*C,z:6*C};G.path=[];G.drag=G.hunt=null}return}
if(e.k=="get"&&!S.got[e.i]){S.got[e.i]=id;if(mode!="solo"&&/^d\d/.test(e.i))emit({t:"c",m:"📖 "+p.n+": डायरी मिली। Menu → डायरी"})}
if(e.k=="pick"&&!S.got[e.i]&&!Object.values(S.hand).includes(e.i)){drop(id);S.hand[id]=e.i}
if(e.k=="drop")drop(id);
 if(e.k=="pick"&&e.i=="doll"&&S.hand[id]=="doll"&&!S.kd){S.kd=1;kidSpawn({...kidNear(p),t:14,v:3,chase:1,line:"मेरी गुड़िया वापस दो!"})}
 if(e.k=="use"&&S.hand[id]=="doll"){S.kid=null;if(mode!="solo")emit({t:"c",m:"🪆 ➜ "+task()[1]})}
if(e.k=="R"&&S.hand[id]=="rkey"){S.R=1;S.got.rkey=1;delete S.hand[id]}
if(e.k=="use"&&S.hand[id]){S.got[S.hand[id]]=1;delete S.hand[id]}
if(e.k=="take"&&S.th[e.i])S.th[e.i]=0;
if(e.k=="throw"){S.th[e.i]=[e.f,e.x/C,e.z/C];rush(e,22)}
if((e.k=="br"||e.k=="P")&&tool(id)){const w=e.k=="P"?"P":e.w,H0=S.hits||={};H0[w]=(H0[w]||0)+1;if(e.c)crack({...e.c,k:w});if(H0[w]>=3){if(w=="P")S.P=1;else S.br[w]=1}rush(p)}
 if(e.k=="wall"&&tool(id)){crack(e.c);rush(p)}
 if(e.k=="door"&&DOORS[e.d]){const d=DOORS[e.d],O=S.doorOpen||={};if(!O[e.d])O[e.d]=1;else if(![...Object.values(P),G].some(q=>q.f==d.f&&Math.abs(q.x-d.x)<1.7&&Math.abs(q.z-d.z)<.7)){O[e.d]=0;rush(p)}}
if(e.k=="power"&&S.got.fuse&&S.got.oil){S.power=1;noiseAt(p)}
if(e.k=="code"&&e.v==S.codes[e.d])S[e.d]=1;

if(e.k=="B"&&S.hand[id]=="old"){S.B=1;S.got.old=1;delete S.hand[id]}
if(e.k=="noise")e.loud?rush(p):noiseAt(p);
if(e.k=="ritual"){if(e.ok){S.ritual=1;emit({t:"c",m:"⚡ आख़िरी मुहर टूट गई! मुख्य गेट की ओर भागो!"})}alarm({f:2,x:27,z:25})}
 if(e.k=="gate"&&ready()){S.G=1;S.end="win"}}
let sw=0,cine=0,cineT=0;
const skin=new T.MeshPhongMaterial({color:0xa96f4f,emissive:0x1c0d07,shininess:12}),nail=new T.MeshPhongMaterial({color:0xc48b7a,shininess:60}),hemp=new T.MeshLambertMaterial({color:0xb89458,emissive:0x1d1406}),V=(x,y,z)=>new T.Vector3(x,y,z);
const HND=[],ROPE=[],LOOSE=[];
let struggle=0,knot;
function limb(g,a,b,r1,r2,m=skin){const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(r2,r1,d.length(),14,1,true),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());g.add(o);[[a,r1],[b,r2]].forEach(([p,r])=>{const q=new T.Mesh(new T.SphereGeometry(r,14,10),m);q.position.copy(p);g.add(q)})}
function makeHands(){[-1,1].forEach(i=>{const h=new T.Group();ropes.add(h);HND.push([h,i]);
limb(h,V(i*.2,-.17,.34),V(i*.06,-.04,.15),.075,.058);limb(h,V(i*.06,-.04,.15),V(0,0,.03),.058,.036);limb(h,V(0,0,.03),V(0,.004,-.02),.036,.04);
const palm=new T.Mesh(new T.SphereGeometry(.052,18,14),skin);palm.scale.set(.95,.52,1.15);palm.position.set(0,.006,-.055);h.add(palm);
[-1.5,-.5,.5,1.5].forEach((n,j)=>{const x=n*.024,l=[.9,1.06,1,.8][i<0?j:3-j],p0=V(x*.8,.01,-.075),p1=V(x,.012,-.075-.042*l),p2=V(x*1.05-i*.006,-.012,-.075-.07*l),p3=V(x*1.05-i*.012,-.038,-.075-.072*l);limb(h,p0,p1,.0135,.012);limb(h,p1,p2,.012,.011);limb(h,p2,p3,.011,.0095);const q=new T.Mesh(new T.SphereGeometry(.007,8,6),nail);q.scale.set(1,.5,1.4);q.position.copy(p3).add(V(0,.004,-.006));h.add(q)});
limb(h,V(-i*.025,0,-.02),V(-i*.058,-.006,-.065),.022,.015);limb(h,V(-i*.058,-.006,-.065),V(-i*.052,-.022,-.1),.015,.011);
for(let t=0;t<4;t++){const c=new T.Group();[0,Math.PI].forEach(ph=>{const pts=[];for(let k=0;k<40;k++){const a=k/40*6.283,w=a*11+ph,R0=.043+t*.003+Math.cos(w)*.0035;pts.push(V(Math.cos(a)*R0,Math.sin(a)*R0*.85,Math.sin(w)*.0045))}c.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),90,.0045,5,true),hemp))});c.position.set(i*t*.004,-t*.003,.005+t*.018);c.rotation.set(-.2,i*.3,0);h.add(c);ROPE.push(c)}});
[-1,0,1].forEach(n=>{const c=new T.Group();limb(c,V(-.06,n*.014,.03+n*.012),V(.06,-n*.014,.03+n*.012),.006,.006,hemp);ropes.add(c);ROPE.splice(2+n*3,0,c);c.userData.br=1});
knot=new T.Mesh(new T.TorusKnotGeometry(.017,.0065,48,6),hemp);knot.position.set(0,.022,.035);ropes.add(knot);cam.add(ropes);ropes.position.set(0,-.23,-.56)}
function fling(o){if(!o||!o.parent)return;cam.attach(o);LOOSE.push({o,v:V((R()-.5)*1.2,.3+R()*.5,-R()*.3),t:.7})}
function hands(dt,s){if(L.stage||!HND.length&&!L.tied){ropes.visible=false;for(let j=LOOSE.length;j--;){const q=LOOSE[j];q.v.y-=2.5*dt;q.o.position.addScaledVector(q.v,dt);if((q.t-=dt)<0){trash(q.o);LOOSE.splice(j,1)}}return}if(!HND.length){if(!L.tied)return;makeHands()}
struggle=Math.max(0,struggle-dt);const free=!L.tied,u=1-struggle/(free?1:.45),k=struggle?Math.sin(Math.min(1,u)*Math.PI):0,gap=.055+(10-L.tied)*.0035+k*.04+(free?u*.3:0);
ropes.visible=!!L.tied||struggle>0;
HND.forEach(([h,i])=>{h.position.set(i*gap+(R()-.5)*k*.008,k*.02+Math.sin(s*2.2)*.004-(free?u*u*.25:0),(R()-.5)*k*.008);h.rotation.set(k*.18,i*k*.22,-i*k*.55)});
ROPE.forEach(c=>{if(c.userData.br&&c.parent==ropes)c.scale.x=gap/.06});
if(L.tied){cam.rotation.x+=Math.sin(s*2.2)*.008+(R()-.5)*k*.02;cam.rotation.z=(R()-.5)*k*.02}
for(let j=LOOSE.length;j--;){const q=LOOSE[j];q.v.y-=2.5*dt;q.o.position.addScaledVector(q.v,dt);q.o.rotation.x+=dt*9;q.o.rotation.z+=dt*6;if((q.t-=dt)<0){trash(q.o);LOOSE.splice(j,1)}}}
function untie(){if(!L.tied)return;if(L.stage)return special();if(!HND.length)makeHands();L.tied--;shk=.9;struggle=.45;tone(110,.22,.18,"sawtooth",290);noise(.2,600,.35);
later(()=>{noise(.07,3200,.9);tone(950,.07,.25,"square",180);fling(ROPE.pop())},180);
if(!L.tied){struggle=1;setTimeout(()=>{ROPE.splice(0).forEach(fling);fling(knot);smash()},200);freed()}}
{/* ---------- LAPTOP / PC ---------- */
const DEF={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",run:"ShiftLeft",crouch:"KeyC",act:"KeyE",act2:"KeyR",throw:"KeyG",holy:"KeyQ",diary:"KeyJ",cam:"KeyV",menu:"KeyM"},NAMEK={up:["आगे","Forward"],down:["पीछे","Back"],left:["बाएँ","Left"],right:["दाएँ","Right"],run:["दौड़ो","Run"],crouch:["झुको","Crouch"],act:["इस्तेमाल / छुपो","Use / hide"],act2:["दूसरा एक्शन","Second action"],throw:["फेंको","Throw"],holy:["गंगाजल","Holy water"],diary:["डायरी","Diary"],cam:["कैमरा","Camera"],menu:["मेनू","Menu"]};
const load=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(k))}}catch(e){return{...d}}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let BIND=load("rkh_keys_pc",DEF),PC=load("rkh_pc",{sens:1,inv:0,touch:matchMedia("(pointer: coarse)").matches?1:0,compact:0}),waiting=null,warn="",tab=0;
const panel=document.createElement("div");panel.id="pcSettings";panel.hidden=true;
const shown=id=>{const e=document.getElementById(id);return!!e&&getComputedStyle(e).display!="none"},isMenuOpen=()=>!panel.hidden||shown("menu")||shown("pad")||!!document.querySelector("#mn.on,.mn.on,#cz.on,.cz.on"),canLock=()=>playing&&!cine&&!over&&!isMenuOpen();
const barBtn=re=>[...document.querySelectorAll("#mn button,.mn button")].find(b=>re.test(b.textContent))?.click();
const applyPC=()=>{document.body.classList.toggle("pc",!PC.touch);document.body.classList.toggle("compact",!!PC.compact);keep("rkh_pc",PC)};
function drawPC(){panel.textContent="";const add=(tag,text,f,p=panel)=>{const n=document.createElement(tag);n.textContent=text;if(f)n.onclick=f;p.append(n);return n},again=()=>{applyPC();drawPC()},onoff=(h,e,k)=>add("button",coT(h,e)+": "+(PC[k]?"ON":"OFF"),()=>{PC[k]^=1;again()});
add("button","Laptop / PC",()=>{tab=0;drawPC()});add("button","Mobile / Touch",()=>{tab=1;drawPC()});add("button","✕",()=>{panel.hidden=true;waiting=null});
if(tab){onoff("टच बटन दिखाओ","Show Touch Buttons","touch");add("button",coT("बटन की जगह / आकार बदलो","Move / resize buttons"),()=>{panel.hidden=true;PC.touch=1;applyPC();window.rkhEdit?.(true)});return}
for(const k in DEF){const row=add("div","");add("span",coT(...NAMEK[k])+": "+BIND[k].replace("Key",""),0,row);add("button",waiting==k?coT("की दबाओ...","Press a key..."):coT("बदलो","Change"),()=>{waiting=k;warn="";drawPC()},row)}
if(warn)add("b",warn);add("button",coT("की रीसेट","Reset Keys"),()=>{BIND={...DEF};keep("rkh_keys_pc",BIND);again()});
const l=add("label",coT("माउस सेंसिटिविटी","Mouse sensitivity")),r=document.createElement("input");r.type="range";r.min=.3;r.max=2.5;r.step=.1;r.value=PC.sens;r.oninput=()=>{PC.sens=+r.value;applyPC()};l.append(r);
onoff("Y उल्टा","Invert Y","inv");onoff("टच बटन दिखाओ","Show Touch Buttons","touch");onoff("छोटा HUD","Compact HUD","compact");
add("button",coT("कैमरा: ","Camera: ")+L.camMode.toUpperCase(),()=>{barBtn(/कैमरा|Camera/);drawPC()});add("button",coT("फ़ुलस्क्रीन","Fullscreen"),()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}))}
const openPC=()=>{clearInputState();document.exitPointerLock?.();panel.hidden=false;drawPC()};
const pressed=new Map,clearInputState=()=>{for(const k in keys)keys[k]=0;pressed.clear();joy=[0,0];ih=false;hold=0;waiting=null;bar_=null;C3.hold=null;lp=null;release()};
window.clearInputState=clearInputState;addEventListener("blur",clearInputState);document.addEventListener("visibilitychange",()=>{if(document.hidden)clearInputState()});
document.addEventListener("pointerlockchange",()=>{if(!document.pointerLockElement)clearInputState()});document.addEventListener("pointerlockerror",clearInputState);
const codeOf=e=>e.code||(e.key.length==1?"Key"+e.key.toUpperCase():e.key);
const actionOf=c=>c=="ShiftRight"?"run":c=="ControlLeft"?"crouch":c=="Tab"?"diary":Object.keys(BIND).find(k=>BIND[k]==c);
addEventListener("keydown",e=>{const c=codeOf(e);
if(waiting){e.preventDefault();if(c!="Escape"){const used=Object.keys(BIND).find(k=>k!=waiting&&BIND[k]==c);if(used)warn=coT("यह की पहले से लगी है: ","Key already used: ")+coT(...NAMEK[used]);else{BIND[waiting]=c;keep("rkh_keys_pc",BIND)}}waiting=null;drawPC();return}
if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
const a=actionOf(c);if(c=="Escape"||a=="menu"){if(!panel.hidden)panel.hidden=true;else if(playing)document.querySelector("#tr button,.tr button")?.click();return}
if(!playing||isMenuOpen())return;if(c=="Tab"||c=="Space")e.preventDefault();if(e.repeat)return;
if(c=="Space"){if(L.tied>0)untie();return}
const slot=DEF[a]||(Object.values(DEF).includes(c)?"":c);pressed.set(c,slot);keys[slot]=1;
if(a=="act")press();if(a=="act2")press2();if(a=="throw")throwIt();if(a=="crouch")L.cr^=1;if(a=="holy")document.getElementById("holy").onpointerdown?.();if(a=="diary")barBtn(/डायरी|Diary/);if(a=="cam")barBtn(/कैमरा|Camera/)});
addEventListener("keyup",e=>{const c=codeOf(e),slot=pressed.get(c);if(slot==null)return;pressed.delete(c);keys[slot]=0;if(slot==DEF.act)release()});
addEventListener("mousedown",e=>{if(!document.pointerLockElement||!canLock())return;if(e.button==0)press();if(e.button==2)press2()});
addEventListener("mouseup",e=>{if(e.button==0&&document.pointerLockElement)release()});
addEventListener("contextmenu",e=>{if(playing&&!isMenuOpen())e.preventDefault()});
setTimeout(()=>{const css=document.createElement("style");css.textContent="body.pc:not(.ed) #hud :is(#joy,#bi,#b2,#bt,#bc){display:none!important}body.pc #hud #map{left:8px;top:8px;right:auto;width:150px;height:auto}body.pc #hud #obj{left:168px;top:8px;right:auto}body.pc #hud #holy{font-size:12px;height:32px}body.compact #hud :is(#obj,#tip,#msg){font-size:11px}#pcSettings{position:fixed;inset:5% 10%;overflow:auto;z-index:50;background:#120406f2;border:2px solid #8f0d12;color:#f1d9c0;padding:12px}#pcSettings button{margin:4px;padding:6px 10px}#pcSettings div{display:flex;justify-content:space-between;align-items:center}#pcSettings label,#pcSettings b{display:block;margin:6px}";document.head.append(css);document.body.append(panel);redraw.push(()=>{if(!panel.hidden)drawPC()});applyPC();
const m=document.querySelector("#mn,.mn");if(m){const b=document.createElement("button"),name=()=>b.textContent=coT("⚙ PC / टच सेटिंग्स","⚙ PC / Touch settings");name();b.onclick=()=>{m.classList.remove("on");openPC()};m.append(b);document.addEventListener("click",()=>setTimeout(name,0))}
every(()=>{if((!playing||isMenuOpen())&&document.pointerLockElement)document.exitPointerLock()},200)},0);
window.canLock=canLock;window.PCF=PC;}
/* ---------- CLAWS + CRAWL ---------- */
const clawM=new T.MeshBasicMaterial({color:0x120606});
const headG=body.children.find(o=>o.type=="Group"&&!arms.includes(o));
let cr=0,crT=3,wall=null;
function limbsRest(){LEGS.forEach(([h,k])=>{h.rotation.set(0,0,0);k.rotation.set(0,0,0)});ELB.forEach(e=>e.rotation.set(0,0,0));arms.forEach(a=>a.rotation.set(0,0,0))}
function gait(A,E,K,ph,move,run){K.forEach(([h,k],n)=>{const w=Math.sin(ph+n*Math.PI)*move;h.rotation.set(w*(run?.75:.45),0,0);k.rotation.x=Math.max(0,w)*.95});
A.forEach((a,n)=>{const w=Math.sin(ph+(1-n)*Math.PI)*move;a.rotation.set(run?-1.25+w*.35:w*.5,0,(n?1:-1)*.08);E[n].rotation.x=run?-1.1+w*.15:-.5+w*.15})}
function crawlLimbs(ph,b){[-1,1].forEach((i,n)=>{const w=Math.sin(ph+n*Math.PI),g=Math.sin(ph+(1-n)*Math.PI),mix=(o,v)=>o+(v-o)*b,a=arms[n],e=ELB[n],[h,k]=LEGS[n];a.rotation.set(mix(a.rotation.x,-1.3+g*.45),0,mix(a.rotation.z,i*.95));e.rotation.x=mix(e.rotation.x,-.55-Math.max(0,g)*.4);h.rotation.set(mix(h.rotation.x,-1.05-w*.4),0,i*.65*b);k.rotation.x=mix(k.rotation.x,1.25+w*.35)})}
function spider(s,a){crawlLimbs(s*a,1)}
const CL={st:0,t:4,b:0,d:null,ceil:0},GP=new T.Vector3(),PW=new T.Vector3(),PC=new T.Vector3(),QW=new T.Quaternion(),QC=new T.Quaternion(),EU=new T.Euler();
let gph=0,last2=new T.Vector3();
const wallBy=d=>d&&cell(G.f,G.x+d[0]*C,G.z+d[1]*C)=="#";
function pose(dt,s){ghost.scale.setScalar(1.28);if(cine){CL.st=0;CL.b=0;body.position.x=body.rotation.z=0;limbsRest();GP.copy(ghost.position);return}
const moved=Math.hypot(G.x-last2.x,G.z-last2.z),y=G.f*H,h=G.ry||0,run=G.st=="chase";if(last2.y!=G.f){CL.st=0;CL.b=0}last2.set(G.x,G.f,G.z);
gph+=Math.min(moved,.5)*(run?2.6:3.6);const move=Math.min(1,moved/(dt*1.2+1e-4)),near=playing&&G.f==L.f&&Math.hypot(G.x-L.x,G.z-L.z)<2.8;CL.t-=dt;
if(S?.w){CL.st=CL.b=0;CL.t=1}
 if(CL.st==0&&CL.t<0){const w=[[1,0],[-1,0],[0,1],[0,-1]].find(wallBy);if(!near){CL.d=w||[0,1];CL.st=1;CL.t=.6;CL.ceil=!w||R()<.5}else CL.t=1}
else if(CL.st==1&&CL.t<0)CL.st=2;
else if(CL.st==2){CL.b=Math.min(1,CL.b+dt/1.2);if(CL.b==1){CL.st=3;CL.t=4+R()*4}}
else if(CL.st==3&&(near||CL.t<0||(!CL.ceil&&!wallBy(CL.d))))CL.st=4;
else if(CL.st==4){CL.b=Math.max(0,CL.b-dt);if(!CL.b){CL.st=0;CL.t=1.5+R()*2}}
if((CL.st==1||CL.st==2)&&(near||(!CL.ceil&&!wallBy(CL.d))))CL.st=4;
gait(arms,ELB,LEGS,gph,move,run);const sway=Math.sin(gph)*move;HEM.rotation.y=sway*.12;HEM.position.x=sway*.025;body.position.x=sway*.05;body.rotation.z=sway*.05;body.rotation.x=run?.8:.24;body.position.y=run?-.28:-Math.max(0,Math.sin(gph))*.09*move;body.rotation.z+=Math.max(0,Math.sin(gph))*.09*move;
const tw=Math.sin(s*2.3)>.8?Math.sin(s*37)*.45:0;headG.rotation.set(run?-.6:-.15,tw+Math.sin(s*.9)*.25,.22+sway*.12+tw*.4);
const tx=G.x,tz=G.z,[i,j]=CL.d||[0,0],wx=Math.round(tx/C)*C,wz=Math.round(tz/C)*C;
GP.set(tx,y,tz);ghost.rotation.set(0,h,0,"YXZ");
if(CL.st){const ax=i?wx+i*1.05:tx,az=j?wz+j*1.05:tz,k=CL.st==1?1-CL.t/.8:1;GP.x+=(ax-tx)*k;GP.z+=(az-tz)*k;if(CL.st==1)ghost.rotation.y=Math.atan2(i,j)}
ghost.position.lerp(GP,1);
if(CL.b){const e=CL.b*CL.b*(3-2*CL.b),q0=ghost.quaternion.clone();PW.set(i?wx+i*1.05:tx,y+.55,j?wz+j*1.08:tz);QW.setFromEuler(EU.set(0,Math.atan2(i,j),0,"YXZ"));PC.set(tx-Math.sin(h)*1.25,y+3.2,tz-Math.cos(h)*1.25);QC.setFromEuler(EU.set(-Math.PI/2,h+Math.PI,0,"YXZ"));
if(CL.ceil&&e>.5){const u=e*2-1;ghost.position.copy(PW).lerp(PC,u);ghost.quaternion.copy(QW).slerp(QC,u);headG.rotation.set(.3*u,Math.PI,0)}else{const u=CL.ceil?e*2:e;ghost.position.lerp(PW,u);ghost.quaternion.copy(q0).slerp(QW,u);headG.rotation.set(0,Math.PI*u,.25)}
body.position.x=body.position.y=body.rotation.x=body.rotation.z=0;crawlLimbs(CL.st==3?gph*1.4:s*7,e)}}
/* ---------- CHHOTI CHUDAIL ---------- */
const kid=new T.Group(),kb=new T.Group(),KA=[],KE=[],KK=[];
kid.add(kb);
mkChudail(kb,KA,KE,KK,false);
kid.scale.setScalar(.72);
kid.visible=false;
scene.add(kid);
let kph=0,kseen=0,kcool=8;
const kp=new T.Vector3();
const KID_LINES=["मेरे साथ खेलोगे?", "अम्मा तुम्हें ढूँढ रही है...", "मेरी गुड़िया देखी है क्या?", "तुम यहाँ से नहीं जा सकते...", "छुपकर कहाँ जाओगे? मैंने तुम्हें देख लिया!", "नीचे मत देखना... मैं ऊपर से देख रही हूँ!", "अंधेरा मुझे बहुत पसंद है...", "आवाज़ मत करो... अम्मा जाग जाएगी!", "तुम्हारे पीछे कोई खड़ा है!", "एक और दोस्त मिल गया... अब यहीं रहो!"];
const DECK=new Map,deal=a=>{let d=DECK.get(a);if(!d||!d.q.length){const q=a.map((_,i)=>i).sort(()=>R()-.5);if(d&&q[q.length-1]==d.l&&q.length>1)q.unshift(q.pop());DECK.set(a,d={q,l:d?.l})}d.l=d.q.pop();return a[d.l]};
function giggle(line){if(line!="मेरी गुड़िया वापस दो!")line=deal(KID_LINES);[900,1150,1000,1300,1100].forEach((f,i)=>later(()=>tone(f,.14,.16,"triangle",f*1.25),i*120));if(line){$("dlg").textContent=line;dlgOff(3500);try{const u=new SpeechSynthesisUtterance(line);u.lang="hi-IN";u.pitch=2;u.rate=1.1;speechSynthesis.speak(u)}catch(e){}}}
function kidSpawn(o){S.kg=(S.kg||0)+1;S.kid={path:[],pt:0,...o,g:S.kg}}
function kidNear(p){for(const[a,b]of[[4,0],[-4,0],[0,4],[0,-4],[3,0],[0,3]])if(free(p.f,p.x+a,p.z+b))return{f:p.f,x:p.x+a,z:p.z+b};return{f:p.f,x:p.x,z:p.z}}
function kidAI(dt){const al=Object.values(P).filter(p=>!p.witch&&!p.down&&!p.dead&&!p.tied),p0=al[0];if(!p0)return;kcool-=dt;let k=S.kid;
if(mode=="solo"){if(!S.k5&&task()[0]==5){S.k5=1;kidSpawn({...kidNear(p0),t:7,v:1.6,line:"मेरे साथ खेलोगे?"});k=S.kid}
else if(!k&&kcool<0&&p0.f==1&&p0.z>28&&p0.x>13&&p0.x<39){kcool=45;kidSpawn({f:1,x:15,z:24,goal:{x:27,z:24},t:3,v:4.5,run:1});k=S.kid}else if(!k&&kcool<0&&!L.tied){kcool=35;kidSpawn({...kidNear(p0),t:4,v:1.2});k=S.kid}}
else if(!k&&kcool<0){kidSpawn({f:1,x:21,z:33,t:1e9,v:2.3,roam:1});k=S.kid}
if(!k)return;const lone=k.roam&&al.find(p=>p.f==k.f&&al.every(q=>q==p||q.f!=p.f||Math.hypot(q.x-p.x,q.z-p.z)>8)&&Math.hypot(p.x-k.x,p.z-k.z)<14);
const prey=k.chase?p0:lone;let goal=prey&&prey.f==k.f?prey:k.goal;
if(!goal&&k.roam){const x=(1+(R()*15|0))*C,z=(5+(R()*8|0))*C;if(!solid(1,x,z))k.goal={x,z}}
if(goal){if((k.pt-=dt)<0){k.path=path(k.f,k,goal);k.pt=.6}const n=k.path[0]||goal,dx=n.x-k.x,dz=n.z-k.z,d=Math.hypot(dx,dz);if(d>.2){const v=Math.min(d,k.v*dt);k.x+=dx/d*v;k.z+=dz/d*v;k.ry=Math.atan2(dx,dz)}else if(!k.path.shift())k.goal=null}
if(mode=="solo"){if(!k.boo&&!p0.hid&&p0.f==k.f&&Math.hypot(p0.x-k.x,p0.z-k.z)<2.8){k.boo=1;k.t=Math.min(k.t,1.2);k.line="ही ही ही...";k.g=S.kg=S.kg+1;shk=.6}}else if((k.chase||k.roam)&&!(k.touch>0)){const p=al.find(p=>!p.hid&&p.f==k.f&&Math.hypot(p.x-k.x,p.z-k.z)<1.1);if(p){rush(p,1e4);k.scream=(k.scream||0)+1;k.t=0;kcool=20}}
if((k.t-=dt)<=0){if(k.scream)S.ks=(S.ks||0)+1;S.kid=null;kcool=Math.max(kcool,12)}}
let ksc=0;
const BELLS=PROP_ANCHORS.bells;
BELLS.forEach(b=>{const g=new T.Group();g.position.set(b.x*C,0,b.z*C);floors[b.f].add(g);lathe(BELLP,g,0,1.65,0,BR2);loop_(g,0,2.24,0,.09,BR2);lathe([[.015,0],[.015,1.7]],g,0,2.3,0,BR2);const c=new T.Mesh(new T.SphereGeometry(.07,10,8),BR2);c.position.y=1.55;g.add(c)});
const flask=new T.Group();
const puff=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0x9a94a8,size:.22,transparent:true,depthWrite:false}));
puff.geometry.setAttribute("position",new T.Float32BufferAttribute(Array.from({length:150},()=>(Math.random()-.5)*1.4),3));
puff.visible=false;
scene.add(puff);
let pt=0,sc2=null,scT=20,scN=0;
const smokeAt=v=>{puff.position.set(v.x,v.y+1,v.z);pt=.8;noise(.5,900,.35)};
function scare(dt){if(pt>0){pt-=dt;puff.scale.setScalar(1.6-pt);puff.material.opacity=Math.max(0,pt);puff.visible=pt>0}
if(!playing||cine||L.tied||L.hid){if(sc2&&sc2.k==2)flash("",0);sc2=null;return false}const fx=-Math.sin(L.yaw),fz=-Math.cos(L.yaw),y=L.f*H,at=d=>({x:L.x+fx*d,z:L.z+fz*d}),ok=d=>{for(let i=.5;i<=d;i+=.5){const q=at(i);if(!free(L.f,q.x,q.z,.2))return false}return true};
if(!sc2){if((scT-=dt)>0)return false;scT=3;let k=scN%4,o=null;
if(k==0){for(let d=2;d<8;d+=.25){const q=at(d);if(solid(L.f,q.x,q.z)){o={a:at(d+.2),b:at(d-1.2),t:1.6};break}}}
if(k==1&&ok(3))o={a:at(2.8),t:1.5};if(k==2&&ok(1.6))o={a:at(1.4),t:1.2};
if(k==3){const d=Object.values(DOORS).find(d=>{const m=Math.hypot(d.x-L.x,d.z-L.z);return d.f==L.f&&m>3&&m<10});if(d)o={a:{x:d.x+1.1,z:d.z},t:6}}
scN++;if(!o)return false;sc2={...o,k,T:o.t,y};scT=25+R()*25;const v={x:o.a.x,y,z:o.a.z};if(k!=3){smokeAt(v);[110,117,233,466].forEach(f=>tone(f,.9,.2,"sawtooth",f*.8))}if(k!=3)giggle();if(k==2)shk=.8}
const c=sc2;c.t-=dt;if(c.y!=y){sc2=null;return false}let x=c.a.x,z=c.a.z;const u=Math.min(1,(c.T-c.t)/.7);if(c.b){x+=(c.b.x-x)*u;z+=(c.b.z-z)*u}
if(c.k==3){const dx=x-L.x,dz=z-L.z;if(!c.go&&(dx*fx+dz*fz)/Math.hypot(dx,dz)>.93){c.go=1;c.t=.4;giggle()}if(c.go)c.a.x+=dt*5}
kid.visible=true;kid.scale.setScalar(.72);kid.position.set(x,y+(c.k==1?3.3:0),z);kid.rotation.set(0,Math.atan2(L.x-x,L.z-z),c.k==1?Math.PI+Math.sin(c.t*5)*.15:c.k==3?.4:0,"YXZ");limbs();
if(c.k==2)flash("radial-gradient(circle,#0000 25%,#000)",.9);if(c.t<=0){if(c.k==2)flash("",0);smokeAt(kid.position);sc2=null}return true}
function limbs(){KA.forEach((a,i)=>a.rotation.set(-1.1+Math.sin(performance.now()/90+i*2)*.3,0,0))}
function kidDraw(dt,s){if(scare(dt))return;kid.rotation.set(0,kid.rotation.y,0);const k=playing&&S?.kid;kid.visible=!!k&&k.f==L.f&&!cine;if(playing&&(S.ks||0)>ksc){ksc=S.ks;SFX.shriek();shk=1;say("छोटी चुड़ैल ने माँ को बुला लिया!")}if(!k)return;kid.scale.setScalar(.72*Math.max(.01,Math.min(1,k.t*1.5)));
if(k.g>kseen){kseen=k.g;kp.set(k.x,k.f*H,k.z);if(k.f==L.f||k.line)giggle(k.line)}
const d=Math.hypot(k.x-kp.x,k.z-kp.z);kph+=Math.min(d,.5)*4.5;kp.set(k.x,k.f*H,k.z);kid.position.copy(kp);kid.rotation.y=d>.005?k.ry||0:Math.atan2(L.x-k.x,L.z-k.z);gait(KA,KE,KK,kph,d>.005?1:0,k.run||k.chase)}
ghost.rotation.order="YXZ";
function intro(dt,s){const u=$("untie");u.textContent=L.stage=="hang"?"पैर की रस्सी छुड़ाओ (Tap Feet)":L.stage&&L.tied?(mode!="solo"&&!S.got.patal?"सांकल तोड़ो (बार-बार दबाओ)":"सांकल पर चाबी लगाओ (Unlock)"):"रस्सी छुड़ाने के लिए बार-बार दबाओ (Untie)";u.classList.toggle("low",!!L.stage);
if(L.stage=="hang"){if(L.tied){cam.position.set(L.x,L.f*H+2,L.z);cam.rotation.set(1+L.pitch*.4,L.yaw,Math.PI+Math.sin(s*1.4)*.04)}if(feet){feet.rotation.z=struggle?Math.sin(s*45)*.035:0}}
if(L.stage=="hang"&&L.tied<=0&&!(L.drop>0))freed();
if(L.drop>0){L.drop-=dt;const k=Math.max(0,L.drop/.7);cam.position.y=L.f*H+1.7+.3*k;cam.rotation.z=Math.PI*k;cam.rotation.x=k;if(L.drop<=0){smash();shk=1;L.stage="";L.pitch=0;cam.rotation.set(0,L.yaw,0)}}
if(L.stage=="cot"||L.stage=="unlock"){cam.position.set(L.x,L.f*H+1.85,L.z-.88);cam.rotation.set(-.58+L.pitch*.4,L.yaw,0)}
if(L.tied){const v=new T.Vector3();cam.getWorldDirection(v);cineL.position.copy(cam.position);cineL.intensity=1.2}
if(L.stage=="unlock"&&(L.doom-=dt)<=0){L.tied=0;L.stage="";L.yaw=0;clearProp()}
if(mode=="solo"&&S.day==4){const a=Math.ceil(L.clock);if((L.clock-=dt)<=0)startCatch(P[me]);else if(a%30==0&&a!=Math.ceil(L.clock))say("बचा समय: "+a+" सेकंड")}}
function dragStart(){release0();L.clock=1e9;clearProp();syncHide();cine=7.5;cineT=999;SFX.shriek();const T3=[[15,5],[2.5,11],[15,11],[2,2],[8,7]];if(S.day<3)[T3[0],T3[1]]=[T3[1],T3[0]];let pts=[],best=-1;for(const[x,z]of T3){const q=[{x:L.x,z:L.z},...path(L.f,L,{x:x*C,z:z*C})],n=q.reduce((n,p,i)=>i?n+Math.hypot(p.x-q[i-1].x,p.z-q[i-1].z):0,0);if(n>best){best=n;pts=q}if(n>=10)break}if(pts.length<2)pts.push({x:L.x,z:L.z+4});sc={t:0,n:0,d:0,pts,beat:0}}
function along(pts,d){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b.x-a.x,b.z-a.z);if(d<=l||i==pts.length-1){const k=l?d/l:0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}d-=l}}
function dragScene(dt,m){const t=sc.t,y=L.f*H,dark=$("dark"),len=sc.pts.reduce((n,p,i,a)=>i?n+Math.hypot(p.x-a[i-1].x,p.z-a[i-1].z):0,0),end=Math.min(14,Math.max(0,len-1.8));
if(t<2.4){dark.style.opacity=t<.7&&Math.sin(t*50)>0?.3:1;ghost.visible=false;if(t>sc.beat){sc.beat=t+.6;tone(46,.3,.7,"sine",28);if(t>1)noise(.7,1700,.08)}cam.position.set(L.x,y+1.6,L.z);cam.rotation.set(0,L.yaw,0);return}
if(t<4){dark.style.opacity=0;ghost.visible=false;cam.position.set(L.x,y+1.6,L.z);cam.rotation.set(0,L.yaw+Math.sin((t-2.4)*2.4)*.7,0);return}
if(!sc.n){sc.n=1;SFX.crash();SFX.shriek();sc.beat=t}
sc.d=Math.min(end,sc.d+dt*(2.4+Math.max(0,Math.sin(t*5))*1.6));const a=along(sc.pts,sc.d),b=along(sc.pts,sc.d+1.8),k=Math.min(1,(t-4)/.35);
const dk=doorAt(L.f,b.x,b.z,1.2);if(dk){(S.doorOpen||={})[dk]=1;SFX.creak()}
ghost.visible=true;ghost.scale.setScalar(1.2);ghost.position.set(b.x,y,b.z);ghost.rotation.set(0,Math.atan2(a.x-b.x,a.z-b.z),0);arms.forEach((q,i)=>q.rotation.x=-1.05+Math.sin(t*5+i)*.12);body.rotation.x=.4;
cam.position.set(a.x+Math.sin(t*13)*.03,y+1.6-1.15*k+Math.abs(Math.sin(t*9))*.05,a.z);cam.lookAt(b.x,y+1.15,b.z);cam.rotation.z+=Math.sin(t*3.3)*.09;
dark.style.opacity=R()<.04?.55:0;$("vig").style.opacity=.75+Math.sin(t*5)*.2;
if(t>sc.beat){sc.beat=t+.45;noise(.4,320,.55,"lowpass");tone([98,92,110,87][sc.t*2&3],.6,.14,"sawtooth");tone(49,.7,.2,"triangle")}
if((sc.d>=end&&t>6)||t>12){resetCutsceneState();if(L.endMsg||S.day>=4)m.dead=1;else{L.gx=L.gz=null;nextDay(m)}}}
var cineLocked=false;
function resetCutsceneState(){ghost.scale.setScalar(1);ghost.rotation.set(0,0,0);body.position.x=0;body.rotation.set(0,0,0);limbsRest();if(typeof headG!="undefined")headG.rotation.set(0,0,0);cam.fov=72;cam.updateProjectionMatrix();$("dark").style.opacity=0;$("vig").style.opacity=0;L.dragged=0;cineLocked=false;cine=0;flash("",0)}
function startCatch(m){if(cineLocked||over||!playing||cine==1||cine==2||cine>=4)return;if(cine==3){cine=0;release0()}cineLocked=true;const d=S.day,last=L.endMsg||d>=4,pick=R()*3|0;if(!last&&pick==0)return dragStart();L.dragged=0;const type=L.endMsg?4:d>=4?6:pick==1?4:5;cine=type;cineT=type==6?999:type==5?3.6:3;release0();L.clock=1e9;clearProp();syncHide();SFX.shriek();
const gx=L.gx??L.x-Math.sin(L.yaw),gz=L.gz??L.z-Math.cos(L.yaw),yt=Math.atan2(L.x-gx,L.z-gz);sc={t:0,y0:L.yaw,dy:Math.atan2(Math.sin(yt-L.yaw),Math.cos(yt-L.yaw)),n:0};
if(type==5){sc.path=path(L.f,L,{x:2.5*C,z:11*C})}
if(type==6){L.f=2;L.x=25.5;L.z=34;Q=null}}
function scenes(dt,s,m){if(cine>=8)return story(dt,s);
sc.t+=dt;cineT-=dt;if(cine==7.5){floors.forEach((g,i)=>g.visible=i==L.f);kid.visible=false;$("hud").style.display="none";return dragScene(dt,m)}ghost.scale.setScalar(.9);kid.visible=false;const t=sc.t,y=L.f*H,j=()=>(R()-.5);floors.forEach((g,i)=>g.visible=i==L.f);ghost.visible=true;ghost.rotation.x=0;cineL.intensity=1.6;$("vig").style.opacity=.6+R()*.4;
if(cine==4){const k=Math.min(1,t/.45),up=Math.max(0,Math.min(1,(t-.6)/1.4));L.yaw=sc.y0+sc.dy*k;const fx=-Math.sin(L.yaw),fz=-Math.cos(L.yaw);ghost.position.set(L.x+fx*1.25,y+up*.35,L.z+fz*1.25);ghost.rotation.y=L.yaw;arms.forEach(a=>a.rotation.set(-1.9,0,0));headG.rotation.set(-.2,0,.45);cam.position.set(L.x+j()*.05,y+1.6+up*1.1,L.z+j()*.05);cam.rotation.set(-up*.4,L.yaw,j()*.1*up);if(t>.6&&sc.n<t*4){sc.n++;tone(90,.2,.4,"sawtooth",60)}}
if(cine==5){const p=sc.path[0];if(p){const dx=p.x-L.x,dz=p.z-L.z,d=Math.hypot(dx,dz);if(d<.3)sc.path.shift();else{L.x+=dx/d*Math.min(d,5*dt);L.z+=dz/d*Math.min(d,5*dt);const yw=Math.atan2(-dx,-dz);L.yaw+=Math.atan2(Math.sin(yw-L.yaw),Math.cos(yw-L.yaw))*Math.min(1,dt*6)}}
ghost.position.set(L.x-Math.sin(L.yaw)*1.7,y,L.z-Math.cos(L.yaw)*1.7);ghost.rotation.y=L.yaw;arms.forEach(a=>a.rotation.set(-.5,0,0));cam.position.set(L.x+j()*.07,y+.28+j()*.04,L.z);cam.rotation.set(.45,L.yaw,j()*.08);if(sc.n<t*7){sc.n++;noise(.2,500+R()*400,.5)}}
if(cine==7){const k=Math.max(0,Math.min(1,(t-1.3)/.22)),cz=L.z-.88,cy0=y+1.85;ghost.scale.set(.85,.85,.85);ghost.rotation.set(Math.PI/2,0,0);ghost.position.set(L.x,y+3.5-k*(3.5-1.85-.42),cz-1.64);limbsRest();headG.rotation.set(0,0,k?Math.sin(s*40)*.15:.3);arms.forEach((a,i)=>a.rotation.set(-.7-k,0,(i?1:-1)*.6));cam.position.set(L.x+j()*.2*k,cy0+j()*.15*k,cz);cam.rotation.set(1.5,Math.PI,j()*.3*k);cineL.position.copy(cam.position);cineL.intensity=1.4;scene.fog.density=.008;amb.color.set(k?0xc01010:0x707080);$("vig").style.opacity=k?1:.1;if(k&&!sc.n){sc.n=1;SFX.shriek();smash();speakX("अब तुम कहीं नहीं जा सकते!")}}
if(cine==6){const t=sc.t,cl=v=>Math.max(0,Math.min(1,v)),j=()=>R()-.5;
if(t>2&&!sc.a){sc.a=1;const x="तेरा वक़्त ख़त्म हो गया... अब इस हवेली से कोई नहीं जाएगा... आज तेरी बलि पूरी होगी!";sub(x);tell(x);SFX.shriek()}
if(sc.a&&!sc.L&&told(dt)){sc.L=t;SFX.shriek();smash();subE.style.display="none"}
const l=sc.L?t-sc.L:-1,lunge=cl(l/.35),near=cl((t-.5)/6),sw=Math.sin(t*1.3),Y=2*H+9,cx=25.5+sw*.3,cz=34,gz=28+near*2+lunge*1.8,sh=.01+(lunge&&l<1.4?.2:0),bolt=t%2.6<.12;
floors.forEach((g,i)=>g.visible=i==2);ALT.visible=false;ROOF.visible=true;ROOF.position.set(25.5,Y,cz);
ghost.visible=true;ghost.scale.setScalar(1.9);ghost.rotation.set(0,0,0);ghost.position.set(25.5,Y-4.2+Math.sin(t*2)*.12,gz);limbsRest();
arms.forEach((a,n)=>{const i=n?1:-1;a.rotation.set(-.6-near*.6-lunge*.4,0,i*near*(1-lunge*.6))});headG.rotation.set(.2,0,Math.sin(t*9)*.25*near);
cam.position.set(cx+j()*sh,Y+j()*sh,cz);cam.rotation.set(-.3,sw*.05,Math.PI+sw*.07+j()*sh);cam.fov=78-lunge*24;cam.updateProjectionMatrix();
redL.position.set(25.5,Y-1,gz+1.5);redL.distance=14;redL.intensity=2.5+R();amb.color.set(bolt?0xc8d4ff:0x803038);amb.intensity=bolt?2.4:1;scene.background.set(bolt?0x8090d0:0x0a1230);scene.fog.density=.006;cineL.position.copy(cam.position);cineL.intensity=.8;
flash(l>.8?"#160000":"",cl((l-.8)/1.4));if(sc.n<t*1.3){sc.n++;SFX.beat();if(sc.n%3==0)thunder()}
if(l>2.6)cineT=0}
if(cineT<=0){const c=cine;cine=0;resetCutsceneState();$("dlg").textContent="";if(c==6){flash("",0);ALT.visible=false;ROOF.visible=false;subE.style.display="none";$("menu").style.background="#140000";cam.fov=72;cam.updateProjectionMatrix()}if(c==6||L.endMsg||S.day>=4){m.dead=1}else{L.gx=L.gz=null;nextDay(m)}}}
const fxOut=(dt,s)=>{FOG.forEach((f,i)=>{f.position.x+=dt*(.25+i%3*.15);if(f.position.x>42)f.position.x=0});LAMP.forEach(l=>l.intensity=.9+R()*.6)};
/* walking players */
function crew(){while(CREW.children.length)CREW.remove(CREW.children[0]);const n=mode=="solo"?1:mode=="duo"?2:3,X={1:[0],2:[-.6,.6],3:[-.9,0,.9]}[n];
X.forEach((x,i)=>{const g=new T.Group(),c=[0x8a3b2e,0x2e5a8a,0x3e7a4a,0x8a7a2e][i],limb=(px,py,h,w,col)=>{const q=new T.Group();q.position.set(px,py,0);bx(q,w,h,w,col,0,-h/2,0);g.add(q);return q};
bx(g,.46,.68,.27,c,0,1.16,0);add(g,new T.SphereGeometry(.19,12,10),0xc99a74,0,1.71,0);add(g,new T.SphereGeometry(.2,12,8,0,7,0,1.7),0x120c08,0,1.74,.02);
g.userData={x,o:i%2*.6,leg:[limb(-.13,.83,.83,.18,0x232733),limb(.13,.83,.83,.18,0x232733)],arm:[limb(-.31,1.45,.66,.13,c),limb(.31,1.45,.66,.13,c)]};
if(!i){const k=new T.Mesh(new T.ConeGeometry(.9,4,16,1,true),new T.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide}));k.rotation.x=Math.PI/2;k.position.set(.31,1.05,-2.3);g.add(k)}
CREW.add(g)})}
/* dialogue queue: next line only after onend + pause */
let Q=null;
function tell(text){const q=Q={t:0,end:null,min:Math.max(3.5,text.length*.06)};try{speechSynthesis.cancel();const u=window._u=new SpeechSynthesisUtterance(text);u.lang="hi-IN";u.pitch=.6;u.rate=.95;u.onend=u.onerror=()=>q.end=q.t;speechSynthesis.speak(u)}catch(e){}}
function told(dt){Q.t+=dt;if(Q.t<Q.min)return false;if(Q.end!=null)return Q.t-Q.end>=.9;let busy=false;try{busy=speechSynthesis.speaking}catch(e){}return Q.t>(busy?16:6.5)}
const STORY=["साल 1873... एक तूफ़ानी रात में ठाकुर रुद्र ने अपनी नई दुल्हन को इसी हवेली के तहखाने में क़ैद कर दिया था।","तब से जो भी इस दरवाज़े के अंदर गया... वह कभी ज़िंदा वापस नहीं लौटा।","आज रात तुम लोग रास्ता भटककर इस वीरान हवेली के सामने पहुँच गए हो...","दरवाज़ा खुलते ही पीछे से बंद हो जाता है... अब बचना है, तो सुबह से पहले बाहर निकल जाओ!"];
const sub=t=>{subE.textContent=t;subE.style.display="block";subE.style.opacity=0;setTimeout(()=>subE.style.opacity=1,60)};
const thunder=()=>{noise(2,110,1,"lowpass");noise(.3,1800,.3);tone(48,1.8,.6,"sine",28)};
function startIntro(){cine=8;sc={t:0,n:-1};cineT=999;Q=null;crew();CREW.visible=true;$("hud").style.display="none";skipE.style.display="block";ext(true);WARD.visible=false;noise(12,420,.16,"lowpass");thunder();if(!host&&mode!="solo"){skipE.style.display="none";const q=sc;later(()=>{if(sc===q)endIntro(true)},90000)}}
function endIntro(force){if(cine!=8||!host&&mode!="solo"&&!force)return;cine=0;if(host&&mode!="solo"){S.live=1;send({t:"skip"});if(G)G.grace=Math.max(G.grace||0,15)}Q=null;CREW.visible=false;ext(false);subE.style.display=skipE.style.display="none";$("hud").style.display="block";$("dlg").textContent="";try{speechSynthesis.cancel()}catch(e){}smash();flash("#000",1);setTimeout(()=>flash("",0),450);coStory();say(S.w==me?"आप चुड़ैल हैं! दोनों को पकड़ो।":mode!="solo"&&capId()?(P[me]?.tied?CAPTIVE:RESCUER):"रस्सी छुड़ाओ... आवाज़ मत करना।")}
skipE.onclick=()=>endIntro();
function startOutro(){if(host)send(netSnap("s"));cine=9;sc={t:0,n:0};cineT=10;L.hid=null;syncHide();clearProp();$("hud").style.display="none";$("pad").style.display="none";ext(true);WARD.visible=true;noise(.8,300,.8,"lowpass");tone(70,2.5,.25,"sawtooth",150)}
function story(dt,s){sc.t+=dt;cineT-=dt;const t=sc.t,cl=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=cl(v);return v*v*(3-2*v)},j=()=>R()-.5;
redL.intensity=0;$("vig").style.opacity=.35;amb.color.set(0x8090c0);amb.intensity=.75;ghost.scale.setScalar(1.28);limbsRest();headG.rotation.set(0,0,.3);kid.visible=false;
fxOut(dt,s);if(cine==8){DOORS["0,6,11"].p.rotation.y=1.65;
if(!Q||told(dt)){if(sc.n>=3&&!host&&mode!="solo"){if(!sc.w){sc.w=1;sub(coT("दोस्त का इंतज़ार…","Waiting for your friend…"))}}else if(++sc.n>3){endIntro();return ren.render(scene,cam)}sub(STORY[sc.n]);tell(STORY[sc.n]);if(sc.n)thunder()}
const n=sc.n,k=Q.t;floors.forEach(g=>g.visible=true);ghost.visible=true;ghost.position.set(21,4.45+Math.sin(s*2)*.03,41.4);ghost.rotation.set(0,0,0);
redL.position.set(21,6.5,41.2);redL.distance=7;redL.intensity=1.6+Math.sin(s*7)*.4;
let gate=0,wz=57,cx=21,cy_=4.5,cz=66-t*.8,pitch=.04;
if(n<2){cz=Math.max(54,cz);CREW.visible=false;cineL.intensity=0}
else{CREW.visible=true;if(n==2){wz=57-Math.min(k,7)*1.85;walk(wz,t,k<7)}
else{gate=ease((k-.3)/1.5)*(1-ease((k-5.2)/.25));wz=44-ease((k-1.4)/3.6)*5.5;walk(wz,t,k>1.4&&k<5);
if(k>5.3&&!sc.a){sc.a=1;thunder();smash();SFX.shriek()}
const sp=ease((k-1)/1.5);arms.forEach((a,i)=>a.rotation.set(-.3,0,(i?1:-1)*sp*1.1));
if(k>5.6)flash("#000",cl(k-5.6))}
cx=23.2;cy_=2.8;cz=Math.max(wz+6.5,47);pitch=n==3?.2:.1;cineL.intensity=1.4;cineL.position.set(21,1.5,wz-.3);cineL.target.position.set(21,1.2,wz-8)}
if(n!=3)flash(R()<.008?"#cfe0ff":"",.35);
LV.forEach(([p,i])=>p.rotation.y=i*gate*1.7);cam.position.set(cx,cy_,cz);cam.rotation.set(pitch,Math.atan2(cx-21,cz-41),0)}
else{LV.forEach(([p,i])=>p.rotation.y=i*ease(t/2.6)*1.7);floors.forEach(g=>g.visible=true);
const z=t<3.2?35+9*ease((t-1.4)/1.8):t<6.6?44:44+17*ease((t-6.6)/3.4),yaw=Math.PI*(1-ease((t-3.2)/.8)+ease((t-6)/.8));
const bob=(t>.8&&t<3.2)||t>6.6?Math.abs(Math.sin(t*9))*.08:0;cam.position.set(21+j()*(t>4&&t<6?.08:0),1.7+bob,z);cam.rotation.set(t>7?.08:0,yaw,0);
const rush=ease((t-3.6)/1.2),hit=t>4.8?Math.abs(Math.sin(t*9)):0;ghost.visible=kid.visible=t>3.2&&t<7;ghost.position.set(20.6,0,31+7.4*rush+hit*.35);ghost.rotation.set(0,0,0);arms.forEach((q,n)=>{q.rotation.set(-1.5-hit*.3,0,(n?1:-1)*.35);ELB[n].rotation.x=-.3});
kid.position.set(22.3,0,31+6.6*rush);kid.rotation.y=0;KA.forEach(q=>q.rotation.x=-1.4);cineL.position.copy(cam.position);cineL.intensity=.9;
if(t>4.6&&!sc.a){sc.a=1;SFX.shriek();smash();say("")}flash(t>4.8&&t<5.05?"#ffd070":"",.45);
if(t>6.8&&!sc.b){sc.b=1;noise(1.8,600,.35,"lowpass");tone(260,1.4,.12,"sine",150);[0,1,2,3].forEach(n=>later(()=>tone(2200+n*180,.12,.05,"sine",2800),900+n*380))}
if(cineT<=0){cine=0;flash("",0);$("vig").style.opacity=0}}
return ren.render(scene,cam)}

/* modes.js — Solo / Duo / Group / VS के नियम */
function dayRule(all){if(!S.mode4||S.day>=4){S.end="lose";return}S.day++;delete S.endT;(S.traps||={}).cd={};for(const p of all){p.dead=p.down=p.tied=p.pull=0;p.hid=null;p.n2=(p.n2||0)+1;if(mode!="duo"){p.f=0;p.x=2.5*C;p.z=11*C}if(p.witch){p.f=1;p.x=27;p.z=18}}coCaptive();S.kid=null;G={f:1,x:27,z:18,st:"patrol",path:[],t:0,grace:S.w?30:20};emit({t:"c",m:"दिन "+S.day+"/4 / Day "+S.day+"/4"})}
let feet=null,bits=[];
function setupDay(){release0();clearProp();ropes.clear();HND.length=ROPE.length=LOOSE.length=0;struggle=0;bits=[];const d=S.day;L.stage=d==2?"hang":d==3?"cot":"";L.drop=0;L.doom=0;L.tied=d==2||d==1?10:d==3?1:0;L.pitch=d==1?-.5:0;L.clock=300;shk=0;
S.kid=null;prop=new T.Group();prop.position.set(L.x,0,L.z);scene.add(prop);const lamp=new T.PointLight(0xffd8b0,.8,6);lamp.position.set(.6,2.4,.3);prop.add(lamp);
const piece3=(o)=>{prop.add(o);bits.push(o);return o},ring=(rad,t,c,x,y,z,sx=1)=>{const o=to(prop,rad,t,c,x,y,z);o.rotation.x=1.57;o.scale.x=sx;return piece3(o)},chain=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/.07);for(let i=0;i<=n;i++){const o=to(prop,.045,.012,0x9aa0a8,...a.map((v,j)=>v+(b[j]-v)*i/n));o.lookAt(prop.position.x+b[0],b[1],prop.position.z+b[2]);o.rotateY(1.57);if(i%2)o.rotateX(1.57);piece3(o)}};
if(d==1){const g=new T.Group();g.position.z=.15;prop.add(g);chair(g)}
if(d==2){L.yaw=0;feet=new T.Group();prop.add(feet);[-1,1].forEach(i=>{const a=V(i*.18,2.15,-.3),k=V(i*.12,2.66,-.52),n=V(i*.07,3.12,-.74),b=V(i*.085,3.36,-.66);limb(feet,a,k,.13,.085);limb(feet,k,n,.085,.048);limb(feet,n,b,.055,.05);const heel=new T.Mesh(new T.SphereGeometry(.062,14,10),skin);heel.position.copy(n).add(V(0,.02,-.05));feet.add(heel);for(let t=0;t<5;t++){const x=b.x+i*(t-2)*.022;limb(feet,V(x,3.37,-.65),V(x,3.45-t*.008,-.62),.016-t*.0015,.013-t*.001)}});
for(let t=0;t<5;t++)ring(.115,.022,0xc2a366,0,2.98+t*.04,-.69,1.25);for(let t=0;t<5;t++){const o=cy(prop,.012,.012,.85,0xb89458,(t-2)*.018,3.52,-.71+(t%2)*.02);piece3(o)}bx(prop,2,.16,.16,0x3a2410,0,3.9,-.73);say("पाताल चाबी के बिना तीसरी रात भारी पड़ेगी...")}
if(d==3){L.yaw=Math.PI;cot(prop);limb(prop,V(0,1.26,-.55),V(0,1.24,.02),.17,.15,ml(0x8a7a60));[-1,1].forEach(i=>{const w=V(i*.6,1.24,-.12),f=V(i*.45,1.24,.82);limb(prop,V(i*.19,1.27,-.5),V(i*.42,1.23,-.34),.06,.045);limb(prop,V(i*.42,1.23,-.34),w,.045,.028);limb(prop,w,V(i*.68,1.24,-.06),.04,.02);limb(prop,V(i*.1,1.25,.02),V(i*.28,1.23,.42),.09,.06,ml(0x2a3448));limb(prop,V(i*.28,1.23,.42),f,.06,.036);limb(prop,f,V(i*.47,1.38,.9),.042,.03);
[[w,i*.8,-.6],[f,i*.8,1]].forEach(([p,x,z])=>{ring(.06,.022,0x70747a,p.x,p.y+.01,p.z);chain([p.x,p.y+.03,p.z],[x,1.2,z])})});chain([-.8,1.3,.05],[.8,1.3,.05]);piece3(bx(prop,.16,.14,.08,0xc9962a,0,1.42,.05));piece3(to(prop,.055,.015,0xaab0b8,0,1.51,.05))}
if(d==4){clearProp();say("आख़िरी दिन! इस बार पकड़े गए तो बचना मुश्किल है।")}}
function freed(){if(L.stage=="hang"){L.tied=0;L.drop=.7;L.pitch=0;struggle=0;feet=null;clearProp()}else{clearProp();say("रस्सी टूट गई! अब भागो।")}}
function special(){if(L.stage=="unlock"||L.stage=="fail")return;
if(L.stage=="hang"){L.tied=Math.max(0,L.tied-1);struggle=.45;shk=.9;noise(.2,600,.4);tone(110,.22,.2,"sawtooth",290);if(bits.length)fling(bits.pop());if(L.tied<=0){bits.splice(0).forEach(fling);freed()}return}
if(mode!="solo"&&!S.got.patal){L.tied--;shk=.9;noise(.2,600,.4);if(L.tied<=0){L.tied=0;L.stage="";freed()}return}
if(S.got.patal){L.stage="unlock";L.doom=1.2;[1400,900,1900].forEach((f,i)=>later(()=>{tone(f,.3,.3,"square",200);noise(.2,4000,.6)},i*150));bits.splice(0).forEach(fling);say("ताला खुल गया! सांकल टूट गई!")}
else{L.stage="fail";L.endMsg="तीसरे दिन चाबी न होने से चुड़ैल ने आपको मार डाला!";say("चाबी नहीं है! सांकल नहीं खुल रही...");noise(.4,900,.6);cine=7;cineT=3;sc={t:0,n:0};$("untie").style.display="none"}}
function nextDay(m){release0();L.pass=!!S.got.patal||task()[0]>=5;const done=task()[0];drop(me);L.held=L.hid=null;L.x=2.5*C;L.z=11*C;L.f=0;L.yaw=0;L.pitch=0;Object.assign(m,{f:0,x:L.x,z:L.z});
$("fade").textContent=`दिन ${S.day} समाप्त... अगली रात शुरू हो रही है\n✔ ${done}/12 टास्क सुरक्षित`;$("fade").style.display="flex";S.day++;cine=1;cineT=3.5;G={f:1,x:27,z:18,st:"patrol",path:[],t:0,grace:20};setupDay();$("hud").style.display="block";$("dark").style.opacity=0;$("vig").style.opacity=0;flash("",0)}
function coHuman(i,name){const g=new T.Group(),b=new T.Group();g.add(b);
const mt=(c,r=.8,mtl=0)=>{const m=new T.MeshStandardMaterial({color:c,roughness:r,metalness:mtl,emissive:new T.Color(c).multiplyScalar(.05),vertexColors:true});
m.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.032,.027,.022)*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);")};return m};
const col=[0x3d4759,0x75463a,0x55593f][i%3],C_=coHuman.c||(coHuman.c={}),tex=(key,base,fn,w=256,h=256)=>C_[key]||(C_[key]=cv(w,h,g=>{g.fillStyle=base;g.fillRect(0,0,w,h);fn(g,w,h)}),C_[key].anisotropy=4,C_[key]),
grain=(g,w,h,a)=>{for(let n=0;n<2600;n++){g.fillStyle=n%2?`rgba(255,240,215,${a})`:`rgba(10,10,35,${a})`;g.fillRect(n*97%w,n*57%h,2,2)}},
line=(g,c,lw,pts)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();pts.forEach(([x,y],n)=>n?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},
skinned=(m,t)=>(m.map=t,m),jk=skinned(mt(0xffffff,.74),tex("jk"+col,"#"+new T.Color(col).getHexString(),(g,w,h)=>{grain(g,w,h,.09);[.2,.3,.7,.8].forEach(u=>line(g,"#0005",3,[[u*w,0],[u*w,h]]));g.setLineDash([5,5]);[14,242].forEach(y=>line(g,"#f3dca877",2,[[0,y],[w,y]]))})),jd=mt(new T.Color(col).lerp(new T.Color(0x17130f),.45).getHex(),.6),sh=mt(0xb9ae9a),sk=mt(0xb98566,.66),jn=skinned(mt(0xffffff,.92),tex("jn"+i%3,["#343a44","#2c3548","#38382f"][i%3],(g,w,h)=>{grain(g,w,h,.12);for(let x=-h;x<w;x+=7)line(g,"#8fa6c822",1,[[x,0],[x+h,h]]);[.25,.75].forEach(u=>{line(g,"#0007",4,[[u*w,0],[u*w,h]]);line(g,"#c89b5a88",1,[[u*w+5,0],[u*w+5,h]])})})),lt=mt(0x3a2416,.45),hr=skinned(mt(0xffffff,.5),tex("hr2","#21150e",(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(.2,"#0000");q.addColorStop(.4,"#8a634055");q.addColorStop(.62,"#0000");g.fillStyle=q;g.fillRect(0,0,w,h);for(let n=0;n<220;n++){const x=n*71%w;line(g,n%4?"#0e070499":"#7a523377",1.5,[[x,n%23],[x+9-n%18,h]])}})),wh=mt(0xbdb6a6,.7),dk=mt(0x0c0a09,.3),bk=mt(0xc9a24a,.35,.6);
const add_=(p,geo,m,x,y,z,sx=1,sy=1,sz=1)=>{const n=geo.attributes.normal,cl=[];for(let v=0;v<n.count;v++){const u=n.getY(v),l=.8+.2*u;cl.push(l*1.02,l,l*.96)}geo.setAttribute("color",new T.Float32BufferAttribute(cl,3));const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
const ball=(p,r,m,x,y,z,sx,sy,sz)=>add_(p,new T.SphereGeometry(r,18,14),m,x,y,z,sx,sy,sz),tube=(p,a,c,h,m,x,y,z,sz=1)=>add_(p,new T.CylinderGeometry(a,c,h,16),m,x,y,z,1,1,sz);
const up=new T.Group(),hips=new T.Group(),head=new T.Group(),chest=new T.Group();b.add(up,hips);up.add(chest,head);head.position.y=1.54;
tube(chest,.262,.19,.3,jk,0,1.31,0,.62);tube(chest,.19,.168,.2,jk,0,1.06,0,.66);ball(chest,.262,jk,0,1.45,0,1.05,.34,.62);tube(chest,.072,.17,.09,jk,0,1.52,0,.7);add_(chest,new T.TorusGeometry(.068,.016,8,20),jd,0,1.56,0).rotation.x=Math.PI/2;
tube(chest,.075,.045,.3,sh,0,1.3,-.118,.45);[-1,1].forEach(n=>{const c=tube(chest,.018,.018,.2,jd,n*.075,1.4,-.155);c.rotation.z=n*.55;add_(chest,new T.BoxGeometry(.1,.012,.02),jd,n*.11,1.13,-.142)});
tube(hips,.185,.185,.07,lt,0,.95,0,.68);add_(hips,new T.BoxGeometry(.07,.05,.02),bk,0,.95,-.128);ball(hips,.18,jn,0,.89,0,1,.6,.68);
tube(head,.056,.068,.14,sk,0,0.005,0);
ball(head,.155,skinned(mt(0xffffff,.62),tex("face2","#b98566",(g,w,h)=>{const F=384,blob=(x,y,R_,c)=>{const q=g.createRadialGradient(x,y,0,x,y,R_);q.addColorStop(0,c);q.addColorStop(1,"rgba(185,133,102,0)");g.fillStyle=q;g.beginPath();g.arc(x,y,R_,0,7);g.fill()},oval=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
[-1,1].forEach(n=>{blob(F+n*40,143,24,"rgba(190,80,60,.38)");blob(F+n*29,115,20,"rgba(90,45,30,.4)");blob(F+n*9,137,9,"rgba(95,52,35,.34)");oval(F+n*29,119,10,4.8,"#d8cdbf");oval(F+n*29,119,5,5,"#4a2a14");oval(F+n*29,119,2.3,2.3,"#080403");oval(F+n*29+2,117,1.4,1.4,"#fff");line(g,"#2a160e",2.5,[[F+n*29-12,117],[F+n*29,112],[F+n*29+12,117]]);line(g,"#24140c",5,[[F+n*14,103],[F+n*29,99],[F+n*46,104]])});
blob(F,134,8,"rgba(232,184,146,.55)");blob(F,149,9,"rgba(225,160,125,.4)");blob(F,192,34,"rgba(80,45,35,.35)");oval(F,163,15,4,"#8a453d");oval(F,167,11,3,"#b0655a");line(g,"#4d241f",1.5,[[F-15,163],[F,165],[F+15,163]])},512,256)),0,0.180,0,.95,1.13,1);[-1,1].forEach(n=>{ball(head,.035,sk,n*.148,0.170,0,.5,1,.8);});
ball(head,.024,sk,0,0.160,-.155,.8,1.2,1);
add_(head,new T.SphereGeometry(.166,18,12,0,Math.PI*2,0,Math.PI*.42),hr,0,.205,.012,1,1.12,1.04).rotation.x=.25;ball(head,.14,hr,0,0.190,.05,1.05,1.05,.85);ball(head,.075,hr,.035,0.335,-.075,1.5,.55,1);
const elbows=[],knees=[],ankles=[],hands=[];
const arms=[-1,1].map(n=>{const a=new T.Group();a.position.set(n*.305,1.43,0);up.add(a);ball(a,.085,jk,0,0,0);tube(a,.072,.058,.32,jk,0,-.16,0);const e=new T.Group();e.position.y=-.32;a.add(e);elbows.push(e);ball(e,.058,jk,0,0,0);tube(e,.056,.043,.27,jk,0,-.135,0);tube(e,.048,.048,.04,jd,0,-.27,0);tube(e,.05,.05,.014,sh,0,-.292,0);ball(e,.038,sk,0,-.325,0,.6,1.05,1.05);const js=[];
const finger=(x,y,z,len,rx)=>{const a1=new T.Group();a1.position.set(x,y,z);a1.rotation.x=rx;e.add(a1);tube(a1,.0105,.0095,len,sk,0,-len/2,0);const a2=new T.Group();a2.position.y=-len;a1.add(a2);tube(a2,.0095,.008,len*.85,sk,0,-len*.42,0);ball(a2,.008,sk,0,-len*.85,0);js.push(a1,a2)};
[-.027,-.009,.009,.027].forEach((z,f)=>finger(0,-.357,z,f==0||f==3?.028:.034,0));finger(-n*.012,-.31,-.038,.03,.6);hands.push(js);return a});
const legs=[-1,1].map(n=>{const a=new T.Group();a.position.set(n*.105,.86,0);hips.add(a);ball(a,.092,jn,0,0,0);tube(a,.098,.062,.4,jn,0,-.2,0);const k=new T.Group();k.position.y=-.4;a.add(k);knees.push(k);const f=new T.Group();f.position.y=-.38;k.add(f);ankles.push(f);ball(k,.063,jn,0,0,0);ball(k,.062,jn,0,-.1,.008,1,1.7,1.05);tube(k,.061,.046,.37,jn,0,-.185,0);
tube(f,.058,.064,.08,wh,0,0,0);ball(f,.075,jk,0,-.025,-.04,.95,.68,1.65);tube(f,.078,.08,.035,wh,0,-.063,-.055,1.75);ball(f,.072,wh,0,-.043,-.14,1,.5,.75);ball(f,.076,jd,0,.0,.02,.93,.7,.9);[-.045,-.075,-.105].forEach((z,q)=>add_(f,new T.BoxGeometry(.075,.008,.012),wh,0,.024-q*.007,z));return a});
const sd=new T.Mesh(new T.PlaneGeometry(.85,.85),new T.MeshBasicMaterial({map:C_.sd||(C_.sd=cv(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,"rgba(0,0,0,.6)");q.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=q;x.fillRect(0,0,64,64)})),transparent:true,depthWrite:false}));sd.rotation.x=-Math.PI/2;sd.position.y=.012;g.add(sd);
const grip=new T.Group();grip.position.set(-.02,-.37,0);elbows[1].add(grip);

const c=document.createElement("canvas");c.width=256;c.height=64;const x=c.getContext("2d");x.fillStyle="#000a";x.fillRect(0,0,256,64);x.fillStyle="#ffd36b";x.font="32px serif";x.textAlign="center";x.fillText(name,128,42);
const tag=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));tag.scale.set(1.1,.28,1);tag.position.y=2.3;g.add(tag);

const rope=new T.Group();[.95,1.1,1.25].forEach(y=>{const r=new T.Mesh(new T.TorusGeometry(.36,.03,6,16),coM(0xb99a62));r.rotation.x=Math.PI/2;r.position.y=y;rope.add(r)});g.add(rope);
const chair=new T.Group(),wd=coM(0x5a3418);box(chair,.6,.08,.5,wd,0,.45,.1);box(chair,.6,1,.08,wd,0,.95,.36);g.add(chair);
return{g,b,sd,arms,legs,elbows,knees,ankles,hands,up,hips,head,chest,grip,rope,chair,walk:0,ph:0,key:"",at:null}}
function coPose(o,p,key,dt){const a=o.at||(o.at={x:p.x,z:p.z}),d=Math.hypot(p.x-a.x,p.z-a.z);a.x=p.x;a.z=p.z;
const sit=!!p.tied,q=1-Math.exp(-18*dt),raw=d<1.5&&dt>0?Math.min(6,d/dt):0;o.spd=(o.spd||0)+(raw-(o.spd||0))*(1-Math.exp(-8*dt));
const mv=sit?0:Math.min(1,o.spd/2),run=p.cr?0:Math.max(0,Math.min(1,(o.spd-3.3)/1.6));o.ph+=o.spd*dt*6.283/(1.6+run-.5*(o.cr||0));o.br=(o.br||0)+dt*2;o.cr=(o.cr||0)+((p.cr&&!sit?1:0)-(o.cr||0))*(1-Math.exp(-10*dt));
const br=Math.sin(o.br),sn=Math.sin(o.ph),cs=Math.cos(o.ph),sw=sn*(.5+.3*run-.2*o.cr)*mv,tw=sn*(.08+.06*run)*mv;
const to=(obj,v,ax="x")=>obj.rotation[ax]+=(v-obj.rotation[ax])*q;
const lean=sit?0:-.5*o.cr-.27*run*mv-.05*mv;to(o.up,lean);o.up.position.set(0,.86*(1-Math.cos(o.up.rotation.x)),-.86*Math.sin(o.up.rotation.x));
to(o.hips,tw,"y");o.hips.position.x=o.up.position.x=-cs*.018*mv*(1-run*.7);to(o.up,-tw*1.2,"y");to(o.head,-lean*.75+br*.012);to(o.head,tw*1.1,"y");o.chest.scale.set(1+br*.008,1,1+br*.03);
const busy=!!key;let h=0;
[0,1].forEach(n=>{const d_=n?-1:1,hold=n?busy:false,swing=Math.max(0,cs*d_),lg=sit?1.45:o.cr+sw*d_,kn=sit?-1.45:-1.65*o.cr-swing*(1+.6*run)*mv-.04;
to(o.legs[n],lg);to(o.knees[n],kn);const L_=o.legs[n].rotation.x,K=o.knees[n].rotation.x;const roll=sit?0:sn*d_*mv*(.2-.08*o.cr);o.ankles[n].rotation.x=sit?0:-(L_+K)+roll;h=Math.max(h,.4*Math.cos(L_)+.38*Math.cos(L_+K)+.08*Math.cos(roll)+Math.abs(Math.sin(roll))*(roll>0?.085:.195));
to(o.arms[n],sit?-.4:hold?.55-lean*.6:-sw*d_*(.85+.55*run)+br*.025);to(o.elbows[n],sit?.3:hold?1:.16+run*1.35*mv+Math.max(0,-sn*d_)*(.35+.2*run)*mv);
const c=hold?1.05:.25+.3*run;o.hands[n].forEach(j=>to(j,(n?-1:1)*c,"z"))});
o.b.position.y=sit?-.3:h-.86+run*.03*Math.abs(cs);
o.grip.rotation.x=-(o.arms[1].rotation.x+o.elbows[1].rotation.x+o.up.rotation.x);

to(o.arms[0],-.07-br*.012,"z");to(o.arms[1],.07+br*.012,"z");
o.sd.visible=!p.down&&!sit;o.rope.visible=o.chair.visible=sit;
if(key!=o.key){o.key=key;while(o.grip.children.length)o.grip.remove(o.grip.children[0]);if(key){const m=model(key);m.scale.setScalar(.5);o.grip.add(m)}}}
function avatar(id){const o=coHuman(Object.keys(P).indexOf(id),P[id].n);scene.add(o.g);return others[id]=o}
/* flow */
const coNick=()=>{let v=coName;try{v=v||localStorage.getItem("rkh_nick")}catch(e){}return v||"खिलाड़ी"};
const coRes=coEl("button","rescue",document.getElementById("hud"));
let coWho=null;
coRes.onclick=()=>coWho&&act({k:"free",id:coWho});
function coCaptive(){const h=Object.keys(P).filter(i=>!P[i].witch);if(h.length>1)Object.assign(P[h[(S.day||1)%h.length]],{tied:1,f:1,x:27,z:18})}
function coDay(){const m=P[me];if(mode=="solo"||!m||m.witch)return;if(m.tied){clearProp();L.tied=0;L.stage="";return}setupDay();if(S.day==3&&!S.got.patal)L.tied=6}
function coStory(){if(mode=="solo")return;if(S.w==me){speakX(coT("तुम चुड़ैल हो। चार रातें हैं, उसे बाहर मत निकलने दो।","You are the witch. You have four nights. Do not let them escape."));dlgOff(9000);return}const id=Object.keys(P).find(i=>P[i].tied),n=id?P[id].n:"",d=S.day||1;const hi=["पहली रात: अपनी रस्सी खोलो।","दूसरी रात: तुम उल्टे लटके हो, पैर की रस्सी छुड़ाओ।","तीसरी रात: सांकल तोड़ो।","आख़िरी रात: साथ मिलकर बाहर निकलो, वरना सब ख़त्म।"][d-1],en=["Night one: untie yourself.","Night two: you hang upside down. Free your feet.","Night three: break the chain.","Last night: escape together or it is over."][d-1];speakX(coT(hi+(n?" "+n+" ऊपर कुर्सी से बँधा है, उसे बचाओ!":""),en+(n?" "+n+" is tied to a chair upstairs. Rescue them!":"")));dlgOff(9000)}
function coTick(dt){if(!S||!P[me]||mode=="solo"||window.gated)return;const m=P[me];
if(m.tied){if(!coPlaced){coPlaced=true;L.f=1;L.x=27;L.z=18;say(coT("आप ऊपर कुर्सी से बँधे हैं! दोस्त को बुलाओ।","You're tied to a chair upstairs! Call your friend."))}L.tied=0;L.stage=""}
coWho=Object.keys(P).find(i=>i!=me&&P[i].tied&&!m.witch&&!m.tied&&!m.down&&P[i].f==L.f&&Math.hypot(P[i].x-L.x,P[i].z-L.z)<2.4)||null;coRes.style.display=coWho?"block":"none";coRes.textContent=coT("दोस्त की रस्सी खोलो","Untie your friend");
if(!host)return;const all=Object.values(P);all.forEach(p=>p.hold>0&&(p.hold-=dt));
if((coKid-=dt)<0){coKid=35;const up=all.filter(p=>!p.witch&&!p.down&&!p.dead&&!p.tied),lone=up.length>1&&up.find(p=>all.every(q=>q==p||q.f!=p.f||Math.hypot(q.x-p.x,q.z-p.z)>12));
if(lone){lone.hold=3;kidSpawn({...kidNear(lone),t:5,v:1.2});emit({t:"c",m:"👧 "+lone.n+coT(" अकेला है, छोटी चुड़ैल ने पकड़ लिया! मदद करो!"," is alone and the child ghost has grabbed them! Go help!")})}
else if(up.length>1)emit({t:"c",m:coT("👧 ही-ही-ही… (साथ हो, इसलिए वह गायब हो गई)","👧 Hee-hee… (you're together, so she vanished)")})}}

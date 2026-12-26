/* world.js — Three.js सीन, TX, कमरे, दरवाज़े, सीढ़ियाँ, प्रॉप्स, जनरेटर, कोलिजन, path/los */
/* ---------- RENDER + PROCEDURAL TEXTURES ---------- */
const scene=new T.Scene();
scene.background=new T.Color(0x0b0d14);
scene.fog=new T.FogExp2(0x0b0d14,.03);
const cam=new T.PerspectiveCamera(72,1,.1,60);
cam.rotation.order="YXZ";
scene.add(cam);
const ren=new T.WebGLRenderer({antialias:true});
ren.toneMapping=T.ACESFilmicToneMapping;
ren.toneMappingExposure=.95;
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
document.body.prepend(ren.domElement);
ren.domElement.addEventListener("webglcontextlost",e=>e.preventDefault());
ren.domElement.addEventListener("webglcontextrestored",()=>resize());
let wide=false,rot=false;
function resize(){let w=innerWidth,h=innerHeight;rot=wide&&h>w;if(rot)[w,h]=[h,w];const st=document.body.style;st.width=w+"px";st.height=h+"px";st.transform=rot?`translateX(${innerWidth}px) rotate(90deg)`:"";ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener("resize",resize);
document.addEventListener("fullscreenchange",resize);
resize();
$("size").onclick=async()=>{wide=!wide;try{if(wide){await document.documentElement.requestFullscreen();await screen.orientation.lock("landscape")}else{screen.orientation?.unlock?.();if(document.fullscreenElement)await document.exitFullscreen()}}catch(e){}setTimeout(resize,300);resize()};
const local=(x,y)=>rot?[y,-x]:[x,y];
const cv=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"));return new T.CanvasTexture(c)};
const blot=(g,x,y,rx,ry,col)=>{g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,col);q.addColorStop(1,col.slice(0,7)+"00");g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
const crackL=(g,x,y,n,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);for(let i=0;i<n;i++)g.lineTo(x+=R()*12-6,y+=R()*12-5);g.stroke()};
const TXC={};
function TX(k){if(TXC[k])return TXC[k];const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");g.scale(2,2);const f=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};f("#d6d0c6",0,0,128,128);for(let i=0;i<40;i++)blot(g,R()*128,R()*128,4+R()*18,6+R()*28,i%3?"#3a2c1c3a":"#1f2a1c45");for(let i=0;i<900;i++)f(R()<.5?"#0002":"#fff2",R()*128,R()*128,1,1);
if(k=="wall"){for(let i=0;i<7;i++){const x=R()*128,y=R()*128;g.fillStyle="#7a5a48aa";g.strokeStyle="#f4ecdc";g.beginPath();for(let a=0;a<6.3;a+=.7){const q=5+R()*11;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill();g.stroke()}const q=g.createLinearGradient(0,70,0,128);q.addColorStop(0,"#0000");q.addColorStop(1,"#1a1206bb");g.fillStyle=q;g.fillRect(0,70,128,58)}
if(k=="wood")for(let i=0;i<34;i++)crackL(g,R()*128,R()*100,8,"#1c0a0277",.7);if(k=="tile")for(let i=0;i<128;i+=42){f("#000a",i,0,3,128);f("#000a",0,i,128,3)}
if(k=="wood")for(let i=0;i<90;i++)f(`rgba(40,20,0,${R()*.35})`,R()*128,0,R()*3,128);
if(k=="fab")for(let i=0;i<128;i+=4){f("#0003",i,0,1,128);f("#fff5",0,i,128,1)}
if(k=="metal")for(let i=0;i<300;i++)f(R()<.5?"#fff6":"#0002",R()*128,R()*128,40,1);
if(k=="tile")for(let i=0;i<128;i+=42){f("#0006",i,0,2,128);f("#0006",0,i,128,2)}
if(k=="wall"){for(let y=0;y<128;y+=16)for(let x=-(y%32);x<128;x+=32)if(R()<.18)f("#8a3a2a66",x+1,y+1,30,14);g.strokeStyle="#0007";for(let i=0;i<5;i++){let x=R()*128,y=R()*128;g.beginPath();g.moveTo(x,y);for(let j=0;j<6;j++)g.lineTo(x+=R()*16-8,y+=R()*14);g.stroke()}}
for(let i=0;i<700;i++)f(`rgba(0,0,0,${R()*.15})`,R()*128,R()*128,2,2);
const t=TXC[k]=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
const mat=(c,k="wall")=>new T.MeshLambertMaterial({color:c,map:TX(k)});
const M={black:new T.MeshBasicMaterial({color:0x110a05}),brass:new T.MeshLambertMaterial({color:0x8c6c22,emissive:0x100a00}),clay:new T.MeshLambertMaterial({color:0xb5522b,emissive:0x2a0e05}),wall:mat("#8f7a66"),w2:mat("#a09277"),red:mat("#4c1d17"),floor:mat("#5d6269","tile"),wood:mat("#553019","wood"),metal:mat("#555a60")};
const box=(p,w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
const amb=new T.AmbientLight(0x929ab8,.6);
scene.add(amb);
const floors=[],walls={},doors={},bulbs=[];
const IR=new T.MeshPhongMaterial({color:0x3a3a40,specular:0x999999,shininess:60});
const lam=(c,tx)=>new T.MeshLambertMaterial({color:c,map:tx||null,emissive:new T.Color(c).multiplyScalar(.015)});
const damask=cv(128,128,g=>{g.fillStyle="#bbb";g.fillRect(0,0,128,128);g.strokeStyle="#cfc09a";g.lineWidth=3;for(let x=0;x<=128;x+=64)for(let y=0;y<=128;y+=64){g.beginPath();g.moveTo(x,y-26);g.quadraticCurveTo(x+26,y,x,y+26);g.quadraticCurveTo(x-26,y,x,y-26);g.stroke();g.beginPath();g.arc(x+32,y+32,7,0,7);g.stroke()}});
const peel=cv(128,128,g=>{g.fillStyle="#ccc";g.fillRect(0,0,128,128);for(let i=0;i<34;i++){g.fillStyle=["#8d8577","#aa9670","#6f6a60","#e0d6bd"][i%4];g.beginPath();g.ellipse(R()*128,R()*128,3+R()*16,2+R()*9,R()*3,0,7);g.fill()}});
const marble=cv(128,128,g=>{g.fillStyle="#bbb";g.fillRect(0,0,128,128);g.strokeStyle="#fff";for(let i=0;i<9;i++){g.beginPath();g.moveTo(R()*128,0);g.bezierCurveTo(R()*128,40,R()*128,80,R()*128,128);g.stroke()}g.strokeStyle="#666";g.lineWidth=3;g.strokeRect(0,0,128,128)});
const ROY=[lam(0x6e1426,damask),lam(0x0f5a41,damask),lam(0x182c66,damask),lam(0x6e1426,damask)],OLD=[lam(0x8a7a58,peel),lam(0x77736a,peel)],TEAK=lam(0x5a2e16,marble),STONE=lam(0x26202a,marble);
const SHAFT=[{lo:0,x:48,a:30,b:35},{lo:1,x:45,a:35,b:30}],onFlight=(s,x,z)=>Math.abs(x-s.x)<1.5&&z>30&&z<35,flightAt=(f,x,z)=>SHAFT.find(s=>(f==s.lo||f==s.lo+1)&&onFlight(s,x,z));
MAP.forEach((map,f)=>{const g=new T.Group();g.position.y=f*H;scene.add(g);floors.push(g);
[[-.1,f],[H-.05,f+1]].forEach(([y,k])=>{if(k>2)return;(k==1||k==2?((x0,x1)=>[[-1.5,x0,-1.5,40.5],[x1,52.5,-1.5,40.5],[x0,x1,-1.5,30],[x0,x1,35,40.5]])(SHAFT[k-1].x-1.5,SHAFT[k-1].x+1.5):[[-1.5,52.5,-1.5,40.5]]).forEach(([a,b,c,d])=>box(g,b-a,.2,d-c,f==2?M.metal:M.floor,(a+b)/2,y,(c+d)/2))});
map.forEach((r,z)=>[...r].forEach((c,x)=>{if(c=="#"&&f==2){if(!x||x==17||!z||z==13)box(g,C,1.2,C,M.wall,x*C,.6,z*C)}else if(c=="#"){box(g,C,H,C,f==0?OLD[(col(x)+(z>9))%2]:f==1?OLD[(col(x)+(z>9))%2]:M.wall,x*C,H/2,z*C);[.2,2.9].forEach(y=>box(g,C+.04,f==1?.14:.3,C+.04,f==1?M.brass:f?M.red:M.wood,x*C,y,z*C))}
if(c=="W"){const w=walls[f+","+x+","+z]=new T.Group();w.position.set(x*C,0,z*C);g.add(w);box(w,C,H,C,M.floor,0,H/2,0);[-1.52,1.52].forEach(o=>[0,1,2,3].forEach(i=>{box(w,.1,.9,.04,M.black,(i%2)*.4-.2,.5+i*.7,o).rotation.z=i%2?.6:-.6;box(w,.04,.9,.1,M.black,o,.5+i*.7,(i%2)*.4-.2)}))}if(LOCK.includes(c)){const d=doors[c]=new T.Group();d.position.set(x*C,0,z*C);if([4,6,11,13].includes(x))d.rotation.y=Math.PI/2;g.add(d);
if(c=="P")for(let i=0;i<4;i++)box(d,3,.35,.2,M.wood,0,.5+i*.8,0).rotation.z=(R()-.5)*.3;
else{box(d,3,H,.3,c=="G"?M.metal:M.wood,0,H/2,0)}}
}));
[[3,2],[11,2],[9,6],[7,11]].forEach(([x,z])=>{const l=new T.PointLight(0xffa040,0,13,1.5);l.position.set(x*C,3.2,z*C);g.add(l);box(l,.2,.25,.2,new T.MeshBasicMaterial({color:0xffcc88}),0,0,0);bulbs.push(l)})});
function label(txt,f,x,y,z){const c=document.createElement("canvas");c.width=256;c.height=128;const g=c.getContext("2d");const paint=()=>{g.fillStyle="#cbb98f";g.fillRect(0,0,256,128);g.fillStyle="#600";g.font="bold 30px serif";g.textAlign="center";txt.split("|").forEach((s,i)=>g.fillText(s,128,48+i*44));
};paint();redraw.push(()=>{paint();o.material.map.needsUpdate=true});const o=new T.Mesh(new T.PlaneGeometry(1.6,.8),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}));o.position.set(x,y,z);floors[f].add(o);return o}
label("डीज़ल जनरेटर",0,4*C,2.8,4.72*C);
let items={};
const thr={},debris=[],broke={};
let dcd=4,dlast=-1;
const beacon=new T.Group();
{const bm=new T.MeshBasicMaterial({color:0xffdd55,transparent:true,opacity:.25,depthWrite:false});beacon.add(new T.Mesh(new T.TorusGeometry(.4,.035,8,32),bm));beacon.children[0].rotation.x=Math.PI/2}
scene.add(beacon);
function trash(o){if(!o)return;o.parent?.remove(o);o.traverse?.(c=>c.geometry?.dispose())}
function capFx(){while(debris.length>120)trash(debris.shift().d)}
function burst(f,x,z){smash();for(let i=0;i<24;i++){const d=box(scene,.25,.25,.25,M.wall,x*C+(R()-.5)*2,f*H+R()*3,z*C+(R()-.5)*2);debris.push({d,v:[(R()-.5)*5,R()*3,(R()-.5)*5],t:1.5,y:f*H+.1})}capFx()}
const MC={},GC={},ml=c=>{if(MC[c])return MC[c];const metal=[0xaab0b8,0xd4a017,0xc87533,0x8d8f96,0xdde4ea,0x666a70,0x555555].includes(c),k=metal?"metal":[0x553019,0x6b4526,0x5a3a1a,0x5a3a22].includes(c)?"wood":[0x8a2b4a,0x7a1f2b,0xc89b4a,0x23456a,0xe8e0d0,0x2f5d8a,0xffffff].includes(c)?"fab":null,o={color:c,emissive:(c>>3)&0x1f1f1f};if(k)o.map=TX(k);return MC[c]=metal?new T.MeshPhongMaterial({...o,shininess:90,specular:0x999999}):new T.MeshLambertMaterial(o)};
function rgeo(w,h,d){const key=[w,h,d]+"";if(GC[key])return GC[key];if(Math.min(w,h,d)<.1)return GC[key]=new T.BoxGeometry(w,h,d);const b=Math.min(w,h,d)*.22,x=w/2-b,y=h/2-b,q=new T.Shape();q.moveTo(-x,-y);q.lineTo(x,-y);q.lineTo(x,y);q.lineTo(-x,y);const e=new T.ExtrudeGeometry(q,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:2});e.center();return GC[key]=e}
const add=(g,geo,c,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,ml(c));o.position.set(x,y,z);g.add(o);return o},bx=(g,w,h,d,c,x,y,z)=>add(g,rgeo(w,h,d),c,x,y,z),cy=(g,a,b,h,c,x,y,z)=>add(g,new T.CylinderGeometry(a,b,h,20),c,x,y,z),to=(g,a,t,c,x,y,z)=>add(g,new T.TorusGeometry(a,t,6,14),c,x,y,z);
const WD=0x553019,ST=0xaab0b8,BR=0xd4a017,RD=0xaa2222;
const SH={},shiny=m=>SH[m.uuid]||=new T.MeshPhongMaterial({color:m.color,map:m.map||null,emissive:m.emissive,shininess:55,specular:0x777777});
function finish(g,k){const metal=/fuse|crowbar|axe|old|master|rkey|cutter|amulet|hammer/.test(k),map=TX(metal?"metal":k=="doll"?"fab":"wood");
g.traverse(o=>{const m=o.material;if(o.isMesh&&m.isMeshPhongMaterial){const n=m.clone();n.map=map;n.specular.set(metal?0xbbbbbb:0x664422);n.shininess=metal?80:30;o.material=n}});
const y=new T.Box3().setFromObject(g).min.y;if(isFinite(y)&&!g.rotation.z)g.children.forEach(c=>c.position.y-=y);return g}
function model(k){if(/^(fuse|oil|lamp|gangajal)$/.test(k))return finish(heavyProp(k),k);const g=baseModel(k),b=(r,c,x,y,z)=>add(g,new T.SphereGeometry(r,14,10),c,x,y,z);
if(k=="fuse")[-.07,.07].forEach(y=>cy(g,.094,.094,.02,0xaa2222,0,y));
if(k=="gangajal"){b(.075,0x6b4526,0,.33);for(let i=0;i<5;i++){const l=b(.05,0x2e7a34,Math.sin(i*1.26)*.1,.28,Math.cos(i*1.26)*.1);l.scale.set(.7,.25,1.5);l.rotation.y=i*1.26}to(g,.17,.012,BR,0,.02).rotation.x=1.57}
if(k=="sindoor"){const p=b(.09,0xd01800,0,.1);p.scale.y=.5;bx(g,.27,.03,.27,BR,0,-.06)}
if(k=="amulet"){cy(g,.02,.05,.14,0xaa2222,0,-.28)}
if(k=="lamp")cy(g,.008,.008,.05,0x221100,.1,.08);
if(k=="old"||k=="master"||k=="rkey")to(g,.06,.012,BR,-.17);
g.traverse(o=>{if(o.isMesh&&o.material.isMeshLambertMaterial)o.material=shiny(o.material)});return finish(g,k)}
function baseModel(k){const g=new T.Group();
if(k=="doll"){const b=(r,c,x,y,z)=>add(g,new T.SphereGeometry(r,14,10),c,x,y,z);cy(g,.06,.15,.26,0x9a2a4a);b(.1,0xe0c0a0,0,.22);b(.108,0x140a08,0,.25,-.025);[-.038,.038].forEach(x=>b(.016,0x050505,x,.23,.095));bx(g,.06,.008,.01,0xaa1111,0,.18,.098);[-1,1].forEach(i=>{cy(g,.022,.018,.2,0xe0c0a0,i*.12,.04).rotation.z=i*.7;cy(g,.028,.022,.14,0xe0c0a0,i*.06,-.19)});return g}
if(k=="fuse"){cy(g,.09,.09,.3,0xeeeadd);[-.18,.18].forEach(y=>cy(g,.1,.1,.08,ST,0,y));g.rotation.z=1.3}
else if(k=="oil"){cy(g,.13,.13,.32,0xc8a000);cy(g,.05,.12,.1,0xc8a000,0,.21);cy(g,.06,.06,.07,0xffee00,0,.29)}
else if(k=="crowbar"){cy(g,.035,.035,.6,WD);bx(g,.3,.14,.14,0x666a70,0,.33)}
else if(k=="axe"){cy(g,.03,.035,.75,WD);bx(g,.28,.22,.04,0xdde4ea,.14,.3);bx(g,.06,.3,.03,0xdde4ea,.29,.3)}
else if(k=="lamp"){cy(g,.2,.09,.11,0xb5522b);const q=add(g,new T.ConeGeometry(.05,.16,8),0xff9a20,.1,.15);q.material=new T.MeshBasicMaterial({color:0xffaa22});q.name="flame"}
else if(k=="old"||k=="master"||k=="rkey"){const c=k=="master"?0xc87533:0x8d8f96;to(g,.1,.025,c,-.17);bx(g,.3,.04,.04,c,.08);[.14,.22].forEach(x=>bx(g,.04,.11,.04,c,x,-.06))}
else if(k=="cutter"){[-1,1].forEach(i=>{bx(g,.05,.34,.05,RD,i*.07,-.15).rotation.z=i*.25;bx(g,.05,.2,.05,ST,i*.04,.12).rotation.z=-i*.3})}
else if(k=="patal"){to(g,.11,.035,0x6a4a9a,-.18);bx(g,.36,.06,.06,0x6a4a9a,.08);[.16,.25].forEach(x=>bx(g,.05,.15,.05,0x6a4a9a,x,-.08))}
else if(k=="amulet")for(let i=0;i<18;i++){const a=i*.35;add(g,new T.SphereGeometry(.043,6,6),0x6b3416,Math.sin(a)*.2,Math.cos(a)*.2)}
else if(k=="gangajal"){add(g,new T.SphereGeometry(.17,10,8),0xc87533);cy(g,.07,.09,.1,0xc87533,0,.18);cy(g,.11,.07,.04,BR,0,.25)}
else if(k=="sindoor"){bx(g,.25,.14,.25,RD);bx(g,.27,.05,.27,BR,0,.09)}
else if(k[0]=="d"){bx(g,.28,.08,.36,0x6a1f1f);bx(g,.25,.05,.33,0xe8dcb0,.03,.02)}
else if(k[0]=="t"){add(g,new T.SphereGeometry(+k[1]%2?.2:.15,10,8),+k[1]%2?0xb5522b:BR);cy(g,.09,.07,.1,+k[1]%2?0xb5522b:BR,0,.2)}
else{cy(g,.07,.07,.28,0x2e9e44);cy(g,.03,.03,.05,ST,0,.17)}
return g}
const PROPS=[],PIECES={};
function piece(f,x,z,fn,rot=0){const g=new T.Group();g.position.set(x*C,0,z*C);g.rotation.y=rot;floors[f].add(g);PROPS.push([f,g,x+","+z]);PIECES[f+","+x+","+z]=g;fn(g);if(fn!=art&&fn!=rug)shadow(g,.75)}
const legs=(g,w,d,h,c=WD)=>{[-w,w].forEach(x=>[-d,d].forEach(z=>bx(g,.09,h,.09,c,x/2,h/2,z/2)));bx(g,w+.15,.1,d+.15,c,0,h,0)};
const ball=(g,r,c,x,y,z)=>add(g,new T.SphereGeometry(r,10,8),c,x,y,z),shadow=(g,r)=>{const o=new T.Mesh(new T.CircleGeometry(r,16),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));o.rotation.x=-1.57;o.position.y=.055;g.add(o)};
const sofa=g=>{bx(g,2.4,.35,.85,WD,0,.3,0);bx(g,2.4,.9,.2,WD,0,.85,.42);[-.75,0,.75].forEach(x=>{bx(g,.72,.24,.75,0x8a2b4a,x,.6,-.03);bx(g,.72,.6,.2,0x8a2b4a,x,1,.27).rotation.x=.12});[-1.25,1.25].forEach(x=>{bx(g,.2,.5,.85,WD,x,.5,0);cy(g,.15,.15,.85,0x8a2b4a,x,.8,0).rotation.x=1.57});[-.8,.8].forEach(x=>bx(g,.42,.4,.16,0xc89b4a,x,.92,.08).rotation.z=x*.3)};
const table=g=>{legs(g,1.2,.7,.45);const t=bx(g,1.45,.04,.9,0x9fd0d8,0,.52,0);t.material=new T.MeshPhongMaterial({color:0x9fd0d8,transparent:true,opacity:.45,shininess:120})};
const rug=g=>{bx(g,3.6,.02,2.6,0x7a1f2b,0,.02,0);bx(g,3,.02,2,0xc89b4a,0,.03,0);bx(g,2.6,.02,1.6,0x23456a,0,.04,0)};
const art=g=>{bx(g,1.1,.8,.06,BR,0,2,0);bx(g,.9,.6,.08,0x35505a,0,2,0);add(g,new T.SphereGeometry(.14,8,8),0xc9a27a,0,2.05,.04)};
const tv=g=>{legs(g,1.3,.4,.6);bx(g,1,.75,.45,0x5a3a22,0,1.05,0);bx(g,.72,.56,.02,0x9ab8b0,-.08,1.07,.24);[-.2,.2].forEach(x=>bx(g,.02,.6,.02,ST,x,1.7,0).rotation.z=-x*2.5)};
const chair=g=>{legs(g,.5,.5,.5);bx(g,.6,.7,.08,WD,0,.9,.28)};
const bed=g=>{[-.8,.8].forEach(x=>[-1.17,1.17].forEach(z=>{cy(g,.07,.1,1.3,WD,x,.65,z);ball(g,.11,WD,x,1.36,z)}));bx(g,1.6,.25,2.3,WD,0,.45,0);bx(g,1.55,.28,2.25,0xb5aa95,0,.68,0);bx(g,1.62,.12,1.3,0x2f5d8a,0,.84,.4);bx(g,1.62,.16,.3,0x7a1f2b,0,.88,.95);[-.38,.38].forEach(x=>bx(g,.65,.22,.45,0xffffff,x,.9,-.8));bx(g,1.6,.7,.1,WD,0,.9,-1.17);bx(g,1.6,.3,.1,WD,0,.7,1.17);bx(g,.55,.6,.55,WD,1.25,.3,-.85);cy(g,.03,.08,.25,BR,1.25,.73,-.85);const q=cy(g,.1,.18,.2,0xffcc77,1.25,.93,-.85);q.material=new T.MeshBasicMaterial({color:0xffcc77})};
const cot=g=>{[-.8,.8].forEach(x=>[-1,1].forEach(z=>{cy(g,.07,.07,1.15,WD,x,.57,z);ball(g,.1,WD,x,1.18,z)}));bx(g,1.7,.16,2.1,0x6b4526,0,.95,0);bx(g,1.55,.14,1.9,0x7a1f2b,0,1.08,0);bx(g,.8,.16,.4,0xffffff,0,1.2,-.65)};
const almirah=g=>{bx(g,1.3,2.5,.6,WD,0,1.25,0);bx(g,.04,2.2,.02,0x221100,0,1.3,.32);[-.12,.12].forEach(x=>bx(g,.06,.2,.06,BR,x,1.3,.33))};
const books=g=>{bx(g,2.2,2.6,.2,WD,0,1.3,-.2);[.2,.8,1.4,2].forEach(y=>{bx(g,2.2,.08,.5,WD,0,y,0);for(let i=0;i<11;i++)bx(g,.14,.34+(i*7%3)*.06,.3,[RD,0x2a6b3f,0x24508a,BR,0x6a3a7a][(i+y*5|0)%5],-.9+i*.18,y+.24,0)})};
const kitchen=g=>{bx(g,4,.9,.7,0x8d8880,0,.45,0);bx(g,4.1,.1,.8,0x4a4a4e,0,.95,0);bx(g,.9,.12,.5,ST,-1,1.06,0);[-1.2,-.8].forEach(x=>to(g,.12,.025,0x222222,x,1.14,0).rotation.x=1.57);[.2,.6,1,1.5].forEach((x,i)=>{cy(g,.15,.15,.4,[ST,BR,0xc87533,ST][i],x,1.2,0);cy(g,.16,.16,.05,0x333333,x,1.43,0)});bx(g,3,.08,.3,WD,0,2,-.2);[-1,-.4,.3,.9].forEach(x=>cy(g,.14,.18,.25,BR,x,2.17,-.2))};
const dining=g=>{legs(g,2.2,1.1,.65);cy(g,.12,.15,.35,ST,.7,.9,0);[-.6,.6].forEach(x=>[-1,1].forEach(z=>{const c=new T.Group();c.position.set(x,0,z*.95);c.rotation.y=z>0?0:Math.PI;g.add(c);chair(c)}))};
const mandir=g=>{bx(g,1.5,.8,.6,WD,0,.4,0);[-.65,.65].forEach(x=>cy(g,.06,.06,1.1,BR,x,1.35,0));add(g,new T.ConeGeometry(.9,.6,4),0xc0452a,0,2.2,0).rotation.y=.785;bx(g,.35,.5,.1,0xff8c1a,0,1.15,-.1);cy(g,.18,.1,.1,BR,.45,.86,.1);[-.45,-.38].forEach(x=>cy(g,.01,.01,.5,0x553322,x,1.05,.1))};
const crates=g=>{[[0,.45,0],[.95,.45,0],[.45,1.3,0]].forEach(v=>{bx(g,.85,.85,.85,0x6b4526,...v);bx(g,.88,.1,.88,0x5a3a1a,...v)})};
function furnish(){HIDES.forEach(([f,x,z,b,a])=>piece(f,x,z,b?cot:almirah,a||0))}
furnish();
const ML={teak:new T.MeshLambertMaterial({color:0x4a2410,emissive:0x120804}),shawl:new T.MeshLambertMaterial({color:0x1d4a6a})};
const CGS=[];
const CM=CONT.map(([f,x,z,t,rot])=>{const g=new T.Group();g.position.set(x*C,0,z*C);g.rotation.y=rot;floors[f].add(g);CGS.push([f,g]);const wd=f?ML.teak:M.wood,tr=f?M.brass:IR,m=new T.Group();g.add(m);let anim;
if(t==0){box(g,1.1,.08,.8,wd,0,.9,0);box(g,1.1,.5,.8,wd,0,.25,0);[-.52,.52].forEach(a=>box(g,.06,.4,.8,wd,a,.68,0));box(m,.94,.06,.7,wd,0,.6,0);box(m,.98,.34,.06,wd,0,.7,.4);box(m,.25,.05,.08,tr,0,.72,.46);anim=v=>m.position.z=v*.5}
else if(t==1){box(g,1.2,1.8,.08,wd,0,.9,-.3);[-.6,.6].forEach(a=>box(g,.08,1.8,.6,wd,a,.9,0));[.1,.9,1.8].forEach(y=>box(g,1.2,.08,.6,wd,0,y,0));const d=[-1,1].map(i=>{const h=new T.Group();h.position.set(i*.6,0,.32);g.add(h);box(h,.6,1.7,.05,wd,-i*.3,.93,0);box(h,.05,.25,.08,tr,-i*.52,.95,.03);return[h,i]});anim=()=>{}}
else{const tm=f?M.brass:wd;box(g,1.3,.06,.75,tm,0,.03,0);[-.345,.345].forEach(z=>{box(g,1.3,.45,.06,tm,0,.23,z);[-.45,.45].forEach(a=>box(g,.1,.47,.04,IR,a,.23,z*1.1))});[-.62,.62].forEach(x=>box(g,.06,.45,.63,tm,x,.23,0));m.position.set(0,.47,-.37);box(m,1.32,.2,.77,f?M.brass:wd,0,.1,.37);box(m,.18,.18,.06,IR,0,.05,.77);anim=v=>m.rotation.x=-v*1.9}return{v:0,anim}});
const secret=(x,z,f)=>CONT.some((c,i)=>!S.contOpen[i]&&c[0]==f&&c[1]==x&&c[2]==z);
/* royal first floor */
{const F=floors[1],gold=M.brass,glow=(g,c,x,y,z,r)=>{const o=add(g,new T.SphereGeometry(r,8,6),c,x,y,z);o.material=new T.MeshBasicMaterial({color:c})};
const red=lam(0x560a12),runner=(x,z,w,d)=>{box(F,w,.012,d,gold,x*C,.064,z*C);box(F,w>d?w:w-.3,.014,w>d?d-.3:d,red,x*C,.068,z*C)};runner(9,6.5,42,2.2);[4,6,12,14].forEach(x=>runner(x,4.4,1.5,8));[4,6,10,14].forEach(x=>runner(x,8.6,1.5,8));
[[5,6.5],[9,6.5],[13,6.5],[3,2],[11,2],[7,11]].forEach(([x,z])=>{const g=new T.Group();g.position.set(x*C,0,z*C);F.add(g);box(g,.04,.7,.04,gold,0,3.6,0);[[.6,3.25],[.32,3.5]].forEach(([r,y])=>{const o=new T.Mesh(new T.TorusGeometry(r,.035,6,20),gold);o.rotation.x=1.57;o.position.y=y;g.add(o);for(let i=0;i<6;i++)glow(g,0xb88840,Math.cos(i*1.047)*r,y+.1,Math.sin(i*1.047)*r,.06)})});
[].forEach(([x,z,r],i)=>{const g=new T.Group();g.position.set(x*C,0,z*C+(r?-.02:.02));g.rotation.y=r;F.add(g);box(g,1.3,1.6,.08,gold,0,2,0);box(g,1.05,1.35,.1,ROY[i%3],0,2,0);box(g,.5,.45,.12,ML.shawl,0,1.6,0);glow(g,0xc9966e,0,2.1,.07,.16)});
HIDES.filter(h=>h[0]==1&&h[3]).concat([[1,3,1.3],[1,6.2,11.6]]).forEach(([f,x,z])=>{const g=new T.Group();g.position.set(x*C,0,z*C);F.add(g);[-.85,.85].forEach(a=>[-1.15,1.15].forEach(b=>{box(g,.1,2.3,.1,ML.teak,a,1.15,b);glow(g,0xc9a040,a,2.36,b,.09)}));[-1.15,1.15].forEach(b=>box(g,1.8,.18,.08,ROY[0],0,2.2,b));box(g,1.7,.8,.12,gold,0,1.2,-1.2)})}
const lathe=(pts,p,x,y,z,m)=>{const o=new T.Mesh(new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),28),m);o.position.set(x,y,z);p.add(o);return o},loop_=(p,x,y,z,rad,m)=>{const o=new T.Mesh(new T.TorusGeometry(rad,rad*.18,8,24),m);o.position.set(x,y,z);p.add(o);return o},BR2=new T.MeshPhongMaterial({color:0x9c7426,emissive:0x2a1a04,specular:0xffd98a,shininess:70,side:T.DoubleSide}),BELLP=[[.02,.5],[.14,.48],[.22,.4],[.25,.2],[.29,.05],[.38,-.04],[.34,-.07]];
const RF=floors[2],sky=new T.Group(),clouds=[];
RF.add(sky);
[[22.5,16.5],[28.5,16.5],[22.5,22.5],[28.5,22.5]].forEach(([x,z])=>box(RF,.6,3,.6,M.red,x,1.5,z));
const dome=new T.Mesh(new T.SphereGeometry(4.6,16,8,0,6.29,0,1.57),M.red);
dome.position.set(25.5,3,19.5);
RF.add(dome);
box(RF,7,.3,7,M.wall,25.5,3,19.5);
const rbell=lathe(BELLP,RF,27,1.75,23.2,BR2);
rbell.scale.setScalar(1.5);
loop_(RF,27,2.6,23.2,.14,BR2);
lathe([[0,0],[.75,0],[.75,.12],[.55,.2],[.3,.3],[.26,.6],[.42,.75],[.65,.82],[.65,.95],[0,.95]],RF,27,0,23,BR2);
const tank=new T.Mesh(new T.CylinderGeometry(2.6,2.6,2.6,14),M.metal);
tank.position.set(40.5,1.5,7.5);
RF.add(tank);
[[12,30],[39,30]].forEach(([x,z])=>box(RF,3,3,3,M.wall,x,1.5,z));
const rglow=c=>new T.MeshBasicMaterial({color:c,fog:false}),moon=new T.Mesh(new T.SphereGeometry(2,12,12),rglow(0xe8ecff));
moon.position.set(50,22,-10);
sky.add(moon);
const rsp=[];
for(let i=0;i<350;i++)rsp.push(R()*90-20,12+R()*20,R()*80-20);
const rsg=new T.BufferGeometry();
rsg.setAttribute("position",new T.Float32BufferAttribute(rsp,3));
sky.add(new T.Points(rsg,new T.PointsMaterial({color:0xffffff,size:.18,fog:false})));
for(let i=0;i<7;i++){const c=new T.Mesh(new T.SphereGeometry(3,8,6),new T.MeshBasicMaterial({color:0x4a5478,transparent:true,opacity:.22,fog:false,depthWrite:false}));c.scale.set(2.5,.25,1);c.position.set(R()*60,14+R()*5,R()*40);sky.add(c);clouds.push(c)}
for(let i=0;i<110;i++){const a=i/110*6.283,d=34+R()*14,t=new T.Mesh(new T.ConeGeometry(2,5+R()*3,6),rglow(0x0d2218));t.position.set(25+Math.cos(a)*d,-2*H+2,19+Math.sin(a)*d);if(Math.abs(t.position.x-21)>7||t.position.z<40)RF.add(t)}
[[25.5,-1.6,54,.2],[25.5,40.6,54,.2],[-1.6,19.5,.2,42],[52.6,19.5,.2,42]].forEach(([x,z,w,d])=>box(RF,w,2*H,d,M.wall,x,-H-.2,z));
function ritual(){const sym=["🪔","🔱","🌙","ॐ"],seq=[...Array(5)].map(()=>R()*4|0);modal("सूर-ताँबा मिलान","क्रम देखो, फिर उसी क्रम में दबाओ");const p=$("pad"),close=p.querySelector("button"),g=document.createElement("div");g.style.cssText="display:grid;grid-template-columns:repeat(4,64px);gap:8px";close.before(g);let n=0,ok=0,end=0;
const stop=()=>{clearInterval(tm);closePad()},fail=()=>{stop();smash();act({k:"ritual",ok:0});say("टन्न! वह छत पर आ रही है, छुपो!")};
const lit=(b,i)=>{b.style.background="#ffb300";tone(300+i*110,.3,.3,"triangle",300+i*110);setTimeout(()=>b.style.background="",350)};
const bs=sym.map((t,i)=>{const b=document.createElement("button");b.textContent=t;b.style.fontSize="28px";b.onclick=()=>{if(!ok)return;lit(b,i);if(i!=seq[n])return fail();if(++n==5){stop();act({k:"ritual",ok:1})}};g.append(b);return b});
let t=0;const tm=padT=setInterval(()=>{if(!g.isConnected)return clearInterval(tm);if(p.style.display=="none"||P[me]?.down)return stop();if(t<5){const i=seq[t];lit(bs[i],i)}else if(t==5){ok=1;end=Date.now()+8000;p.querySelector("h2").textContent="अब दोहराओ (8 सेकंड)"}else if(Date.now()>end)fail();t++},600);close.onclick=stop}
/* [floor,x,z,under?,rotation] */
const SPOTH=HIDES.map(h=>[h[0],h[1],h[2],h[3]?1:0,h[4]||0]).concat(ROOM_PROPS.flatMap((rooms,f)=>Object.values(rooms).flat().filter(p=>/^(bed|cot|dtable|desk|rtable)$/.test(p[0])).map(([k,x,z,a])=>[f,x+Math.sin(a)*.3,k=="dtable"||k=="rtable"?z:z+Math.cos(a)*.3,1,a])));
let hbox=null,hcur=null,hideAt=0,exitAt=-1e4,pulled=0;
const doorsIn=[];
function syncHide(){if(hcur===L.hid)return;if(hcur){const o=PIECES[hcur.slice(0,3)];if(o)o.visible=true;trash(hbox);hbox=null}hcur=L.hid;doorsIn.length=0;if(!hcur)return;
const[f,x,z,u,rot]=hcur;const pc=PIECES[f+","+x+","+z];if(pc)pc.visible=false;hbox=new T.Group();hbox.position.set(x*C,f*H,z*C);hbox.rotation.y=rot;scene.add(hbox);
const A=new T.MeshBasicMaterial({color:0x2a170b,map:TX("wood")}),B=new T.MeshBasicMaterial({color:0x140a05,map:TX("wood")}),p=(w,h,d,x,y,z,m=A,g=hbox)=>box(g,w,h,d,m,x,y,z);
if(u){p(1.8,.1,1.6,0,.5,0,B);p(1.8,.55,.06,0,.25,-.55);[-.9,.9].forEach(x=>p(.06,.55,1.6,x,.25,0));p(2.4,1.8,.06,0,1.37,.8,B);[-.84,.84].forEach(x=>p(.14,.5,.14,x,.25,.74))}
else buildCupboard(hbox,[])}
function buildCupboard(root,doors){const A=new T.MeshBasicMaterial({color:0x2a170b,map:TX("wood")}),B=new T.MeshBasicMaterial({color:0x140a05,map:TX("wood")}),p=(w,h,d,x,y,z,m=A,g=root)=>box(g,w,h,d,m,x,y,z);
p(1.36,2.7,.08,0,1.35,-.5,B);[-.68,.68].forEach(x=>p(.08,2.7,.96,x,1.35,-.05));p(1.36,.1,.96,0,2.55,-.05,B);p(1.36,.1,.96,0,.05,-.05,B);
[-1,1].forEach(i=>{const d=new T.Group();d.position.set(i*.66,0,.42);root.add(d);doors.push([d,i]);for(let n=0;n<4;n++)p(.128,2.5,.05,-i*(.07+n*.15),1.3,0,A,d);[.25,1.05,2.3].forEach(y=>p(.6,.1,.07,-i*.31,y,0,B,d))})}
const cups={};
function syncCups(dt){if(!S)return;SPOTH.forEach((h,i)=>{if(h[3])return;const want=S.sp?.[i]?1:0;let c=cups[i];if(!c){if(!want)return;const g=new T.Group(),d=[];g.position.set(h[1]*C,0,h[2]*C);g.rotation.y=h[4];floors[h[0]].add(g);buildCupboard(g,d);c=cups[i]={g,d,v:0}}
c.v+=(want-c.v)*Math.min(1,dt*5);c.d.forEach(([d,n])=>d.rotation.y=n*c.v*1.9);const show=hcur!==h&&(want||c.v>.03),piece=PIECES[h.slice(0,3)];c.g.visible=show;if(piece&&hcur!==h)piece.visible=!show})}
const gen=new T.Group(),puffs=[],gb=new T.Group(),GN={};
gen.position.set(PROP_ANCHORS.gen[0]*C,0,PROP_ANCHORS.gen[1]*C);
floors[0].add(gen);
gen.add(gb);
{const P=(c,sh=30,o)=>new T.MeshPhongMaterial({color:c,shininess:sh,specular:0x555555,...o}),steel=P(0x35373a,50),paint=P(0x46564a,18),rust=P(0x6e3b1e,5),rub=P(0x0c0c0c,4),cu=P(0xb87333,90),brass=P(0xb59440,90),glass=P(0xcfe8e0,100,{transparent:true,opacity:.35}),red=P(0xa01810,60);
const m=(geo,mt,x,y,z,p=gb)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,z);p.add(o);return o},B=(w,h,d,mt,x,y,z,p)=>m(new T.BoxGeometry(w,h,d),mt,x,y,z,p),Cy=(rad,h,mt,x,y,z,ax,p)=>{const o=m(new T.CylinderGeometry(rad,rad,h,14),mt,x,y,z,p);if(ax)o.rotation[ax]=Math.PI/2;return o};
[-.42,.42].forEach(z=>B(2.3,.12,.12,steel,0,.06,z,gen));[-1.05,0,1.05].forEach(x=>B(.12,.08,.96,steel,x,.1,0,gen));[-.8,.45].forEach(x=>[-.3,.3].forEach(z=>Cy(.09,.1,rub,x,.19,z,0,gen)));
B(1.45,.72,.74,paint,-.2,.6,0);[-.55,.1].forEach(x=>B(.02,.7,.76,steel,x,.6,0));for(let x=-.86;x<.5;x+=.22)[.3,.9].forEach(y=>m(new T.SphereGeometry(.022,6,4),steel,x,y,.375));
[[-.75,.34,.2],[.25,.8,.11],[-.3,.29,.3]].forEach(([x,y,w])=>B(w,.06,.01,rust,x,y,.377));for(let i=0;i<5;i++)B(.4,.025,.02,rub,-.3,.48+i*.07,.38);
Cy(.24,1.25,paint,-.2,1.24,0,'z');[-.65,.25].forEach(x=>Cy(.252,.06,steel,x,1.24,0,'z'));Cy(.07,.09,brass,.05,1.52,0);Cy(.07,.03,glass,-.42,1.47,.08,'x');
[[.5,1.08,.2,.035,.5,'z'],[.68,.9,.2,.03,.34,0],[.55,.74,.3,.022,.3,'z']].forEach(([x,y,z,q,h,ax])=>Cy(q,h,q>.025?cu:brass,x,y,z,ax));
Cy(.14,.62,rust,-1.08,.82,0,'x');Cy(.065,1.35,steel,-1.08,1.6,0);Cy(.1,.05,steel,-1.08,2.29,0);
B(.52,.86,.56,paint,.82,.68,0);B(.44,.3,.02,rub,.82,.42,.29);[.7,.94].forEach(x=>{Cy(.045,.2,glass,x,.42,.33,'z');[-.1,.1].forEach(d=>Cy(.052,.05,brass,x,.42,.33+d,'x'))});
GN.fuse=new T.Group();gb.add(GN.fuse);Cy(.03,.22,P(0xf1ead8,70),.7,.42,.34,'z',GN.fuse);[-.11,.11].forEach(d=>Cy(.058,.04,brass,.7,.42,.34+d,'x',GN.fuse));
GN.oil=new T.Group();GN.oil.position.set(.3,.98,.27);gb.add(GN.oil);Cy(.09,.24,P(0xb06a10,90,{transparent:true,opacity:.85}),0,0,0,0,GN.oil);Cy(.035,.1,P(0xb06a10,90),0,.17,0,0,GN.oil);Cy(.042,.05,P(0x6b4a2a),0,.24,0,0,GN.oil);Cy(.093,.09,P(0xe6d7a8),0,0,0,0,GN.oil);B(.3,.03,.24,steel,.3,.84,.27);
const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");g.fillStyle="#d8cfae";g.fillRect(0,0,128,128);g.strokeStyle="#222";g.lineWidth=3;for(let i=0;i<=10;i++){const a=Math.PI*(.8+i*.14);g.beginPath();g.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44);g.lineTo(64+Math.cos(a)*56,64+Math.sin(a)*56);g.stroke()}g.fillStyle="#222";g.font="bold 18px serif";g.textAlign="center";g.fillText("VOLT",64,96);
GN.dial=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color:0x333333});m(new T.CircleGeometry(.13,24),GN.dial,.82,.89,.288);m(new T.TorusGeometry(.135,.018,8,24),brass,.82,.89,.29);
GN.needle=new T.Group();GN.needle.position.set(.82,.89,.296);gb.add(GN.needle);B(.012,.1,.006,red,0,.045,0,GN.needle);
m(new T.TorusGeometry(.07,.018,8,16),red,.72,.64,.29);Cy(.045,.06,red,.72,.64,.3,'x');GN.sw=B(.03,.11,.03,steel,.94,.64,.31);
GN.dust=P(0x9a8f7a,2,{transparent:true,opacity:.35});[[-.55,1.485,.5,.22],[.82,1.115,.46,.5]].forEach(([x,y,w,d])=>{const o=m(new T.PlaneGeometry(w,d),GN.dust,x,y,0);o.rotation.x=-Math.PI/2;(GN.d||=[]).push(o)})}
let POTS=null;
function pots(){if(POTS)return POTS;POTS=[];const clay=new T.MeshPhongMaterial({color:0xa4502c,shininess:6,side:T.DoubleSide}),geo=new T.LatheGeometry([[0,0],[.14,.02],[.24,.16],[.22,.32],[.11,.42],[.15,.48]].map(([x,y])=>new T.Vector2(x,y)),16);
for(let f=0;f<3;f++){const c=Object.values(DOORS).filter(d=>d.f==f).flatMap(d=>[[d.x-C,d.z],[d.x+C,d.z]]);if(f==2)c.push([18,18],[33,18],[24,30]);let n=0;for(let i=0;i<c.length&&n<3;i++){const[x,z]=c[(i*5+2)%c.length];if(!free(f,x,z)||propHit(f,x,z,.5)||onStair(f,x,z)||Math.hypot(x-7.5,z-33)<4&&!f||POTS.some(p=>p.f==f&&Math.hypot(p.x-x,p.z-z)<6))continue;const m=new T.Mesh(geo,clay);m.position.set(x,f*H,z);floors[f].add(m);
const sh=new T.Group();sh.position.copy(m.position);for(let k=0;k<14;k++){const q=new T.Mesh(new T.TetrahedronGeometry(.06+(k%3)*.03),clay),a=k*2.4,d=.15+(k%5)*.13;q.position.set(Math.cos(a)*d,.04,Math.sin(a)*d);q.rotation.set(a,a*.7,0);q.scale.y=.35;sh.add(q)}sh.visible=false;floors[f].add(sh);POTS.push({f,x,z,m,sh});n++}}return POTS}
function potStep(p){pots().forEach((o,i)=>{if(!(S.pb||={})[i]&&o.f==p.f&&Math.hypot(p.x-o.x,p.z-o.z)<.75){S.pb[i]=1;alarm({f:o.f,x:o.x,z:o.z})}})}
function potFx(){pots().forEach((o,i)=>{const br=!!S.pb?.[i];if(br&&o.m.visible&&L.f==o.f&&Math.hypot(L.x-o.x,L.z-o.z)<24){noise(.35,3400,.8);noise(.5,900,.6);[1900,1350,880].forEach((h,k)=>later(()=>tone(h,.12,.2,"square",h/2),k*45))}o.m.visible=!br;o.sh.visible=br})}
function genUp(s){potFx();const on=!!S.power,fu=!!(S.got.fuse||on),oi=!!(S.got.oil||on),here=L.f==0&&Math.hypot(L.x-gen.position.x,L.z-gen.position.z)<14;
if(GN.was){if(on&&!GN.was.on){GN.t=s;[0,260,480,640,770,880].forEach((d,i)=>later(()=>{noise(.16,160+i*40,.5,"lowpass");tone(34+i*5,.2,.25,"sawtooth")},d))}if(fu&&!GN.was.fu)noise(.15,3200,.4);if(oi&&!GN.was.oi)[0,140,290,450].forEach(d=>later(()=>noise(.16,700-d,.25,"lowpass"),d))}GN.was={on,fu,oi};
GN.fuse.visible=fu;GN.oil.visible=oi;GN.d.forEach(o=>o.visible=!on);GN.sw.rotation.z=on?-.6:.6;
const warm=on?Math.min(1,(s-(GN.t??-9))/1.5):0;GN.dial.color.setScalar(.2+warm*(.7+Math.sin(s*23)*.06));GN.needle.rotation.z=1.9-warm*(2.6+Math.sin(s*31)*.08);
gb.position.set(on?Math.sin(s*83)*.007:0,on?Math.sin(s*97)*.005:0,0);
puffs.forEach((q,i)=>{const u=(s*.55+i/6)%1;q.visible=on;q.position.set(gen.position.x-1.08-u*.35,2.35+u*1.1,gen.position.z+Math.sin(i*2+s)*u*.2);q.scale.setScalar(.45+u*1.9);q.material.opacity=.4*(1-u)});
if(on){bulbs.forEach(b=>b.intensity*=1+Math.sin(s*38)*.04);if(here&&s-(GN.hum||0)>.4){GN.hum=s;tone(48,.45,.09,"sawtooth");noise(.45,110,.12,"lowpass")}}
const fl=items.lamp?.getObjectByName("flame");if(fl)fl.scale.set(1+Math.sin(s*19)*.08,1+Math.sin(s*13)*.18,1);
for(const[k,x]of[["lamp",19.95],["gangajal",22.05]])if(S.got[k]){if(!GN[k]){const o=GN[k]=model(k);o.position.set(x,o.userData.off||-new T.Box3().setFromObject(o).min.y,36.8);floors[0].add(o)}}else if(GN[k]){floors[0].remove(GN[k]);GN[k]=null}
if(GN.lamp){const f=GN.lamp.getObjectByName("flame");if(f)f.scale.y=1+Math.sin(s*13)*.18}}
function heavyProp(k){const g=new T.Group(),P=(c,sh=40,o)=>new T.MeshPhongMaterial({color:c,shininess:sh,specular:0x666666,...o}),m=(geo,mt,y=0,x=0)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,0);g.add(o);return o},Cy=(a,b,h,mt,y)=>m(new T.CylinderGeometry(a,b,h,18),mt,y),lat=(a,mt)=>m(new T.LatheGeometry(a.map(([x,y])=>new T.Vector2(x,y)),22),mt),ring=(rad,t,mt,y)=>{m(new T.TorusGeometry(rad,t,8,24),mt,y).rotation.x=Math.PI/2};
if(k=="fuse"){const br=P(0xb59440,90);Cy(.07,.07,.2,P(0xe9e2d0,80),0);[-.12,.12].forEach(y=>Cy(.085,.085,.06,br,y));ring(.072,.008,br,.04)}
else if(k=="oil"){const am=P(0xb06a10,100,{transparent:true,opacity:.85});lat([[0,-.17],[.1,-.16],[.105,.07],[.04,.13],[.035,.2],[.045,.21]],am);Cy(.04,.035,.06,P(0x7a5530,5),.23);Cy(.109,.109,.1,P(0xe6d7a8,5),-.05)}
else if(k=="lamp"){const clay=P(0xa4502c,6,{side:T.DoubleSide});lat([[0,-.06],[.09,-.055],[.17,0],[.2,.05],[.17,.06],[.13,.02],[0,0]],clay);Cy(.008,.01,.07,P(0xe8e0c8,2),.06).position.x=.14;const f=m(new T.SphereGeometry(.035,10,8),new T.MeshBasicMaterial({color:0xffaa22}),.14,.14);f.geometry.scale(1,1.9,1);f.geometry.translate(0,.03,0);f.name="flame"}
else{const br=P(0xb8742e,100);lat([[0,-.17],[.08,-.16],[.16,-.08],[.165,0],[.12,.07],[.065,.11],[.07,.15],[.1,.17]],br);ring(.1,.012,br,.17);ring(.162,.008,br,-.03);for(let i=0;i<5;i++){const a=i*1.257,l=m(new T.SphereGeometry(.05,8,6),P(0x2f6b24,20),.2,Math.cos(a)*.08);l.position.z=Math.sin(a)*.08;l.scale.set(1.3,.18,.55);l.rotation.y=-a}m(new T.SphereGeometry(.065,12,10),P(0x6b4a2a,8),.24)}
return g}
for(let i=0;i<6;i++){const q=add(floors[0],new T.SphereGeometry(.14,6,6),0x777777);q.material=new T.MeshBasicMaterial({color:0x888888,transparent:true,opacity:.35,depthWrite:false});puffs.push(q)}
let hand,handKey;
const moved=k=>S.moved[k];
const isCarry=k=>!/^([bd]\d|patal)/.test(k),held=id=>Object.values(S.hand).includes(id),tool=id=>["crowbar","axe"].includes(S.hand[id]);
function drop(id){const k=S?.hand?.[id],p=P[id];if(k&&p){S.pos[k]=[p.f,p.x/C,p.z/C];S.moved[k]=1;delete S.hand[id]}}
function settle(){const keep=new Set(HIDES.map(h=>h[0]+":"+h[1]+","+h[2]));for(const[f,g,k]of PROPS)if(f<3&&!keep.has(f+":"+k))g.visible=false}
function build(){if(build.done)return;build.done=1;settle();for(const k in S.pos){const[f,x,z]=S.pos[k],m=items[k]=model(k);scene.add(m);if(/axe|crowbar|cutter/.test(k))m.rotation.x=-1.57;m.userData.off=-new T.Box3().setFromObject(m).min.y;
if(k=="crowbar"){const[i,j]=[[1,0],[-1,0],[0,1],[0,-1]].find(([i,j])=>MAP[f][z+j]?.[x+i]=="#")||[1,0];m.rotation.set(j*.35,0,-i*.35);m.userData.off=-new T.Box3().setFromObject(m).min.y;m.userData.lean=[i*1.1,j*1.1]}
if(!(k=="lamp"||k=="crowbar"||S.box[k]!==undefined)){const a=(x*7+z*13+f)%6.28;m.rotation.y=a;if(!/^[bd]\d/.test(k))piece(f,x,z,g=>{legs(g,.6+(a%3)*.12,.6,.65);g.rotation.y=a});else piece(f,x,z,g=>legs(g,.6,.6,.65))}}
for(const k in S.th){const g=thr[k]=model(k);g.userData.off=-new T.Box3().setFromObject(g).min.y;scene.add(g)}

const bell=new T.Mesh(new T.ConeGeometry(.3,.5,8,1,true),M.brass);bell.position.set(6*C,2.8,1*C);floors[0].add(bell)
label("अटारी कोड:|"+S.codes.A,1,7*C,1.8,.52*C)}
/* ---------- COLLISION + PATHFINDING ---------- */
const cell=(f,x,z)=>MAP[f][Math.round(z/C)]?.[Math.round(x/C)]||"#";
const solid=(f,x,z)=>{const c=cell(f,x,z);if(c=="W")return!S.br?.[f+","+Math.round(x/C)+","+Math.round(z/C)];return c=="#"||(LOCK.includes(c)&&!S[c])};
const free=(f,x,z,r=.4)=>!doorAt(f,x,z)&&![[r,r],[r,-r],[-r,r],[-r,-r]].some(([a,b])=>solid(f,x+a,z+b));
const midFlight=(f,x,z)=>SHAFT.some(s=>(f==s.lo||f==s.lo+1)&&x==Math.round(s.x/C)&&z==Math.round((s.a+s.b)/2/C));
function stair(o,nx,nz){for(const s of SHAFT){if(o.f!=s.lo&&o.f!=s.lo+1)continue;const a=onFlight(s,o.x,o.z),b=onFlight(s,nx,nz);if(a==b)continue;const pz=a?nz:o.z;if(pz>30&&pz<35)return false;const lvl=(pz<=30?30:35)==s.a?s.lo:s.lo+1;if(a)o.f=lvl;else if(o.f!=lvl)return false}return true}
let BOXES=null;
function solidBoxes(){if(BOXES)return BOXES;if(!S||floors.length<3)return[[],[],[]];BOXES=[[],[],[]];const add1=(fl,o)=>o.traverse(q=>{if(!q.isMesh||!q.visible)return;const b=new T.Box3().setFromObject(q),lo=b.min.y-fl*H,hi=b.max.y-fl*H;if(hi>.3&&lo<1.8&&b.max.x-b.min.x<8&&b.max.z-b.min.z<8)BOXES[fl].push([b.min.x,b.max.x,b.min.z,b.max.z])});
floors.forEach(g=>g.updateWorldMatrix(true,true));PROPS.forEach(([fl,g])=>g.children.forEach(o=>add1(fl,o)));(window.COLL||[]).forEach(([fl,g])=>add1(fl,g));CGS.forEach(([fl,g])=>g.children.slice(1).forEach(o=>add1(fl,o)));add1(0,gen);return BOXES}
const onStair=(f,x,z)=>SHAFT.some(q=>(f==q.lo||f==q.lo+1)&&Math.abs(x-q.x)<1.5&&z>Math.min(q.a,q.b)-1&&z<Math.max(q.a,q.b)+1);
const propHit=(f,x,z,r)=>!onStair(f,x,z)&&solidBoxes()[f]?.some(([a,b,c,d])=>Math.hypot(x-Math.max(a,Math.min(b,x)),z-Math.max(c,Math.min(d,z)))<r);
function unclip(o,r){const x=o.x,z=o.z;unclip0(o,r);if(solid(o.f,o.x,o.z)&&!solid(o.f,x,z)){o.x=x;o.z=z}}
function unclip0(o,r){if(onStair(o.f,o.x,o.z))return;const x0=o.x,z0=o.z;for(let n=0;n<2;n++)for(const[a,b,c,d]of solidBoxes()[o.f]||[]){const px=Math.max(a,Math.min(b,o.x)),pz=Math.max(c,Math.min(d,o.z)),dx=o.x-px,dz=o.z-pz,q=Math.hypot(dx,dz);if(q>=r)continue;if(q>1e-4){o.x+=dx/q*(r-q);o.z+=dz/q*(r-q)}else{const e=[o.x-a+r,b-o.x+r,o.z-c+r,d-o.z+r],i=e.indexOf(Math.min(...e));if(i<2)o.x+=i?e[i]:-e[i];else o.z+=i==3?e[i]:-e[i]}}if(solid(o.f,o.x,o.z)){o.x=x0;o.z=z0}}
function move(o,dx,dz){const n=Math.ceil(Math.hypot(dx,dz)/.2)||1;for(let i=0;i<n;i++)step1(o,dx/n,dz/n)}
function step1(o,dx,dz){const x=o.x,z=o.z,f=o.f;moveRaw(o,dx,dz);unclip(o,.35);if(o.f==f&&propHit(f,o.x,o.z,.3)&&!propHit(f,x,z,.3)){o.x=x;o.z=z}}
function moveRaw(o,dx,dz){if(!free(o.f,o.x,o.z)){const x=o.x+dx,z=o.z+dz,w=(x,z)=>[[.4,.4],[.4,-.4],[-.4,.4],[-.4,-.4]].some(([a,b])=>solid(o.f,x+a,z+b));if((!w(x,z)||w(o.x,o.z)&&!solid(o.f,x,z))&&stair(o,x,z)){o.x=x;o.z=z}return}if(dz&&!free(o.f,o.x,o.z+dz)){const d=Object.values(DOORS).find(d=>d.f==o.f&&Math.abs(o.x-d.x)<1.5&&Math.abs(o.z-d.z)<1.5);if(d){const s=Math.sign(d.x-o.x)*Math.min(Math.abs(dz),Math.abs(d.x-o.x));if(s&&free(o.f,o.x+s,o.z))o.x+=s}}if(free(o.f,o.x+dx,o.z)&&stair(o,o.x+dx,o.z))o.x+=dx;if(free(o.f,o.x,o.z+dz)&&stair(o,o.x,o.z+dz))o.z+=dz}
function path(f,a,b){const k=p=>p[0]+","+p[1],s=[Math.round(a.x/C),Math.round(a.z/C)],e=[Math.round(b.x/C),Math.round(b.z/C)],q=[s],from={[k(s)]:0};
while(q.length){const c=q.shift();if(k(c)==k(e)){const r=[];for(let n=c;n!=s;n=from[k(n)])r.unshift({x:n[0]*C,z:n[1]*C});return r}
for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+i,c[1]+j];if(!(k(n)in from)&&!solid(f,n[0]*C,n[1]*C)&&(k(n)==k(e)||!midFlight(f,n[0],n[1]))){from[k(n)]=c;q.push(n)}}}return[]}
function los(a,b){for(const k in DOORS){const d=DOORS[k];if(d.f==a.f&&shut(k)&&(a.x-d.x)*(b.x-d.x)<0&&Math.abs(a.z+(b.z-a.z)*(d.x-a.x)/(b.x-a.x)-d.z)<1.5)return false}const d=Math.hypot(b.x-a.x,b.z-a.z);for(let t=.5;t<d;t+=.5)if(solid(a.f,a.x+(b.x-a.x)*t/d,a.z+(b.z-a.z)*t/d))return false;return true}
function clear(a,b){const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.4);for(let i=1;i<n;i++)if(solid(a.f,a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false;return los(a,b)}
function sameRoom(a,b){return a.f==b.f&&room(a.f,a.x/C,a.z/C)===room(b.f,b.x/C,b.z/C)}
const ROOMPTS=[2,8,15].flatMap(x=>[2,7,11].map(z=>[x==15&&z==11?14:x,z])),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* jingle for everyone, and a silent breath behind you */
{const edge=document.createElement("div");edge.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:3;box-shadow:inset 0 0 90px 30px #7a0000;opacity:0;transition:opacity .8s";document.body.append(edge);let seen=0,next=0;
every(()=>{if(!playing||over||cine){edge.style.opacity=0;return}const n=S.traps?.n||0;if(n>seen)[0,90,180].forEach(t=>later(()=>tone(1900+t*4,.09,.07,"triangle"),t));seen=n;const t=performance.now();if(!next)next=t+45000;if(t>next){next=t+40000+Math.random()*40000;const me2=P[me];if(me2&&!me2.down&&!me2.witch&&(G.f!=L.f||Math.hypot(G.x-L.x,G.z-L.z)>12)){noise(1.6,420,.14,"lowpass");edge.style.opacity=1;later(()=>edge.style.opacity=0,1600)}}},300)}
/* ---------- DOORS + WALL HITS ---------- */
const DOORS={};
MAP.forEach((m,f)=>f<2&&m.forEach((row,z)=>[4,6,11,13].forEach(x=>{const c=row[x];if(c=="#"||c=="W")return;const g=new T.Group();g.position.set(x*C,0,z*C);g.rotation.y=Math.PI/2;floors[f].add(g);
[-1.35,1.35].forEach(o=>box(g,.3,3.1,.5,f?M.brass:M.wood,o,1.55,0));box(g,3,.2,.5,f?M.brass:M.wood,0,3.1,0);box(g,3,.8,.34,M.wall,0,3.6,0);
if(c!=".")return;const p=new T.Group();p.position.x=-1.2;g.add(p);box(p,2.4,3,.14,M.wood,1.2,1.5,0);[-.085,.085].forEach(o=>{[.75,2.15].forEach(y=>box(p,1.8,1,.04,f?ROY[0]:M.wood,1.2,y,o));box(p,.1,.34,.06,f?M.brass:IR,2.12,1.45,o*1.6)});DOORS[f+","+x+","+z]={f,x:x*C,z:z*C,p}})));
{const F=floors[2],W3=(w,h,d,x,y,z)=>box(F,w,h,d,M.wall,x,y,z);
MUMTY.forEach(([x,z])=>W3(C,3.2,C,x*C,1.6,z*C));for(let z=8;z<14;z++)W3(C,3.2,C,17*C,1.6,z*C);for(let x=14;x<17;x++)W3(C,3.2,C,x*C,1.6,13*C);
box(F,12.6,.22,18.4,M.red,46.4,3.32,31);box(F,13,.1,18.8,M.wood,46.4,3.48,31);box(F,1.4,.12,3.8,M.red,40,3.05,27).rotation.z=.25;
const lit=new T.MeshBasicMaterial({color:0xffb04a});box(F,.28,.36,.28,lit,46.5,2.75,26);box(F,.04,.3,.04,M.brass,46.5,3.06,26);
for(let i=0;i<5;i++)box(F,1.2,.07,.08,M.black,46.5,2.35+i*.14,25.53);
const g=new T.Group();g.position.set(14*C,0,9*C);g.rotation.y=Math.PI/2;F.add(g);[-1.35,1.35].forEach(o=>box(g,.3,3.1,.5,M.wood,o,1.55,0));box(g,3,.2,.5,M.wood,0,3.1,0);
const d=new T.Group();d.position.x=-1.2;g.add(d);box(d,2.4,3,.14,M.wood,1.2,1.5,0);[.7,1.5,2.3].forEach(y=>box(d,2.2,.1,.18,M.metal,1.2,y,0));DOORS["2,14,9"]={f:2,x:14*C,z:9*C,p:d}}
const shut=(k)=>!S?.doorOpen?.[k],doorAt=(f,x,z,m=.45)=>Object.keys(DOORS).find(k=>{const d=DOORS[k];return d.f==f&&shut(k)&&Math.abs(x-d.x)<m&&Math.abs(z-d.z)<1.5});
function doorStop(dt,n){const k=doorAt(G.f,G.x,G.z,1.3);if(!k||(DOORS[k].x-G.x)*(n.x-G.x)<=0){G.bash=0;return false}const hard=G.st=="chase"||G.rush>0;if((G.bash=(G.bash||0)+dt)<(hard?.9:1.8))return true;(S.doorOpen||={})[k]=1;S.creak=(S.creak||0)+1;G.bash=0;if(hard)S.slam=(S.slam||0)+1;return false}
function hears(p,d){return p.f===G.f&&Math.hypot(p.x-G.x,p.z-G.z)<(d||DF().hr)}
function rush(p,d){if(G.lure>0||!hears(p,d))return;if(G.st!="chase")G.st="investigate";G.rush=9;G.goal={f:p.f,x:p.x,z:p.z};G.path=[]}
function crack(c){(S.cracks||=[]).push({...c,id:S.cid=(S.cid||0)+1});if(S.cracks.length>30)S.cracks.shift()}
function wallFace(x,z){const dx=L.x-x,dz=L.z-z;return Math.abs(dx)>Math.abs(dz)?{x:x+Math.sign(dx)*1.57,z:z+(R()-.5),ry:Math.sign(dx)*Math.PI/2}:{x:x+(R()-.5),z:z+Math.sign(dz)*1.57,ry:dz>0?0:Math.PI}}
function ray(){let px=L.x,pz=L.z;for(let d=.1;d<2.8;d+=.05){const x=L.x-Math.sin(L.yaw)*d,z=L.z-Math.cos(L.yaw)*d;if(doorAt(L.f,x,z,.1))return{door:1};if(solid(L.f,x,z)){if(cell(L.f,x,z)!="#")return;const cx=Math.round(x/C),cz=Math.round(z/C);if(Math.round(px/C)!=cx){const n=Math.sign(px-x);return{x:cx*C+n*1.55,z,ry:n*Math.PI/2}}const n=Math.sign(pz-z);return{x,z:cz*C+n*1.55,ry:n>0?0:Math.PI}}px=x;pz=z}}
const crackMat=(()=>{const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");g.strokeStyle="#050302";for(let i=0;i<9;i++){let x=128,y=128,a=i*.7+R();for(let j=0;j<6;j++){g.lineWidth=7-j;g.beginPath();g.moveTo(x,y);a+=R()-.5;x+=Math.cos(a)*19;y+=Math.sin(a)*19;g.lineTo(x,y);g.stroke()}}g.fillStyle="#0a0604";g.beginPath();g.arc(128,128,13,0,7);g.fill();return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})})();
let seenCrack=0,seenSlam=0;
const decals=[],dust=[];
function wallFx(dt){for(const c of S.cracks||[]){if(c.id<=seenCrack)continue;seenCrack=c.id;const y=c.f*H+c.y;
if(c.k!="P"){const d=new T.Mesh(new T.PlaneGeometry(1.5,1.5),crackMat);d.position.set(c.x,y,c.z);d.rotation.set(0,c.ry,R()*6);d.userData=c;scene.add(d);decals.push(d);if(decals.length>30)trash(decals.shift())}
const nx=Math.sin(c.ry),nz=Math.cos(c.ry),a=[];for(let i=0;i<70;i++)a.push((R()-.5)*.8,(R()-.5)*.8,(R()-.5)*.8);const ge=new T.BufferGeometry();ge.setAttribute("position",new T.Float32BufferAttribute(a,3));const p=new T.Points(ge,new T.PointsMaterial({color:0x9a8a76,size:.12,transparent:true,depthWrite:false}));p.position.set(c.x+nx*.2,y,c.z+nz*.2);scene.add(p);dust.push({p,t:1.3});
for(let i=0;i<10;i++){const q=box(scene,.09,.07,.08,M.wall,c.x+nx*.1,y,c.z+nz*.1);debris.push({d:q,v:[nx*2+(R()-.5)*3,R()*3,nz*2+(R()-.5)*3],t:1.4,y:c.f*H+.05})}capFx();while(dust.length>12){const q=dust.shift();trash(q.p);q.p.material.dispose()}
if(c.f==L.f&&Math.hypot(c.x-L.x,c.z-L.z)<20){smash();noise(.35,140,1,"lowpass");shk=1}}
for(let i=dust.length;i--;){const q=dust[i];q.t-=dt;q.p.scale.multiplyScalar(1+dt*.9);q.p.position.y-=dt*.25;q.p.material.opacity=Math.max(0,q.t/1.3);if(q.t<0){trash(q.p);q.p.material.dispose();dust.splice(i,1)}}
for(let i=decals.length;i--;)if(S.br[decals[i].userData.k]){trash(decals[i]);decals.splice(i,1)}
for(const k in DOORS){const p=DOORS[k].p;p.rotation.y+=((shut(k)?0:1.65)-p.rotation.y)*Math.min(1,dt*(S.slam>seenSlam?30:5))}
if((S.slam||0)>seenSlam){seenSlam=S.slam;smash();shk=.8}
const n=S.hits?.P||0;doors.P.children.forEach((o,i)=>o.position.x=(i%2?1:-1)*n*.07);if(S.P&&n&&!broke.P){broke.P=1;burst(0,6,2)}}
function swing(){if(!["crowbar","axe"].includes(S.hand[me])||sw>0)return;sw=.35;noise(.2,900,.3);const h=ray();if(!h)return;if(h.door){smash();act({k:"noise",loud:1});return}act({k:"wall",c:{f:L.f,x:h.x,z:h.z,ry:h.ry,y:1.2+R()*.6}})}
/* ---------- ROOM THEMES: wall, floor, light, texture ---------- */
const TH=[[[0x8d8570,0x7d776a,0xbfe8c8,"tile"],[0x8c2f14,0x7a3b18,0xff9430],[0x6f6f6c,0x55534f,0x9aa0a8],[0xa8542f,0x6e3a24,0xffb060],[0x3c4658,0x30363f,0x5a78c8],[0x8a7a32,0x5c5230,0xc8b060],[0x8a3b2c,0x55433c,0xff8050],[0x34444a,0x222c30,0x40c8a0]],
[[0x8c4a3a,0x6e4630,0xe09060,"wood"],[0x7c7460,0x66503a,0xd8b878,"wood"],[0x86542c,0x5c3818,0xffa030,"wood"],[0x8c2f14,0x7a3b18,0xff9430],[0x83705c,0x5e4c3c,0xd0a880],[0x6f6a62,0x5c5850,0x90a0c8],[0x9a7468,0x7a5a4c,0xf0b0a0],[0x7a5a36,0x503a22,0xc08850,"wood"]],[[0x3f4a6b,0x2b3147,0x8fb0ff],[0x7a3b22,0x5c2c18,0x8fb0ff],[0x5a5468,0x3c3040,0x8fb0ff,"wood"],[0x3d5560,0x2a3a42,0x8fb0ff],[0x46506a,0x333a50,0x8fb0ff],[0x55485e,0x3a3044,0x8fb0ff],[0x35566a,0x243c4a,0x8fb0ff],[0x4a5a4e,0x303c34,0x8fb0ff],[0x444458,0x2e2e3c,0x8fb0ff]]];
const PG=new T.PlaneGeometry(3,4),FG=new T.PlaneGeometry(3,3),TM={};
const tm=(c,k)=>TM[c+k]||=new T.MeshLambertMaterial({color:c,map:TX(k),emissive:new T.Color(c).multiplyScalar(.08)});
MAP.forEach((map,f)=>map.forEach((row,z)=>[...row].forEach((c,x)=>{if(c=="#"||c=="W"||x==5||x==12||z==4||z==9||(x>13&&z>9))return;if(f>1)return;const th=TH[f]&&TH[f][rid(x,z)%TH[f].length];if(!th)return;
const q=new T.Mesh(FG,tm(th[1],f||rid(x,z)?"wood":"tile"));if(f&&rid(x,z)!=7)q.material=tm(th[1],"tile");q.rotation.x=-Math.PI/2;q.position.set(x*C,.012,z*C);floors[f].add(q);
[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>{if(map[z+j]?.[x+i]!="#")return;const w=new T.Mesh(PG,tm(th[0],"wall"));w.position.set(x*C+i*1.47,2,z*C+j*1.47);w.rotation.y=Math.atan2(-i,-j);floors[f].add(w)})})));
{const F=floors[2];
const glass=new T.MeshPhongMaterial({color:0x14202e,specular:0x8899bb,shininess:90,transparent:true,opacity:.22,depthWrite:false});
function windowAt(f,x,z,ry){const F=floors[f],g=new T.Group(),nx=Math.round(Math.sin(ry)),nz=Math.round(Math.cos(ry)),fx=x*C+nx*1.5,fz=z*C+nz*1.5;let wallM=M.wall,skin=null;
for(const o of [...F.children]){const q=o.position;if(!o.isMesh)continue;if(o.geometry===PG&&Math.hypot(q.x-fx,q.z-fz)<.2){skin=o.material;F.remove(o)}else if(o.geometry.type=="BoxGeometry"&&q.y>0&&Math.abs(q.x-x*C)<.1&&Math.abs(q.z-z*C)<.1){if(o.geometry.parameters.height==H)wallM=o.material;F.remove(o)}}
g.position.set(fx,0,fz);g.rotation.y=ry;F.add(g);
for(const[x0,x1,y0,y1]of[[-1.5,-.85,0,H],[.85,1.5,0,H],[-.85,.85,0,.95],[-.85,.85,3.45,H]]){const w=x1-x0,h=y1-y0;box(g,w,h,1,wallM,(x0+x1)/2,(y0+y1)/2,-.5);if(skin){const P2=new T.PlaneGeometry(w,h),uv=P2.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(x0+1.5+uv.getX(i)*w)/C,(y0+uv.getY(i)*h)/H);const s=new T.Mesh(P2,skin);s.position.set((x0+x1)/2,(y0+y1)/2,.01);g.add(s)}}
const tr=f==1?M.brass:M.wood;box(g,2.05,.14,.4,tr,0,.93,.05);box(g,2,.18,.2,tr,0,3.52,0);
[-.83,.83].forEach(v=>box(g,.09,2.5,.16,tr,v,2.2,-.05));[-.28,.28].forEach(v=>box(g,.06,2.5,.08,M.wood,v,2.2,-.45));box(g,1.7,.06,.08,M.wood,0,2.5,-.45);
const q=new T.Mesh(new T.PlaneGeometry(1.7,2.5),glass);q.position.set(0,2.2,-.55);g.add(q)}
const done=new Set;[0,1].forEach(f=>{const occ=Object.values(ROOM_PROPS[f]).flat().map(p=>[p[1],p[2]]).concat([CONT,HIDES,SPOTH].flatMap(a=>a.filter(v=>v[0]==f).map(v=>[v[1],v[2]])));
const put=(cands,n,edge,ry)=>{const gap=t=>Math.min(9,...occ.filter(q=>Math.abs(q[1-n]-edge)<1.3).map(q=>Math.abs(q[n]-t))),t=cands.reduce((a,c)=>gap(c)>gap(a)?c:a);if(gap(t)<.85)return;
const k=Math.round(t),e=edge<1?0:Math.round(edge+.5),x=n?e:k,z=n?k:e;if(MAP[f][z]?.[x]=="#"&&!done.has(f+","+x+","+z)){done.add(f+","+x+","+z);windowAt(f,x,z,ry)}};
[[1.3,2,2.7],[5],[7.3,8.5,9.7],[12],[14.3,15,15.7]].forEach((a,i)=>{put(a,0,.5,0);if(!(f==0&&i==2)&&!(i==4))put(a,0,12.5,Math.PI)});
[[1.3,2,2.7],[5.3,6.5,7.7],[10,11,11.7]].forEach((a,i)=>{if(!(f&&i==1))put(a,1,.5,Math.PI/2);if(i<2)put(a,1,16.5,-Math.PI/2)})})
}
const EXT=new T.Group();
EXT.visible=false;
scene.add(EXT);
{const stone=new T.MeshLambertMaterial({color:0x2b3148,emissive:0x080b16}),dark=new T.MeshLambertMaterial({color:0x0c1712,emissive:0x040a08}),amber=new T.MeshBasicMaterial({color:0xc07a2c});
box(EXT,100,.1,90,dark,25.5,-.3,19.5).renderOrder=-1;
for(const[x,z,ry,len]of[[25.5,-13,0,54],[25.5,52,Math.PI,54],[-14,19.5,Math.PI/2,42],[65,19.5,-Math.PI/2,42]]){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;EXT.add(g);
for(let i=0,u=-len/2+4;u<len/2;i++,u+=9){const h=7+(i%3)*1.5,d=(i%2)*2;box(g,8,h,3,stone,u,h/2,-d);box(g,8.6,.4,3.6,dark,u,h,-d);for(const y of[2,5.6])for(const v of[-2,2])if((i+y+v)%3>.5){box(g,1,1.5,.05,amber,u+v,y,1.53-d);box(g,.08,1.5,.06,dark,u+v,y,1.56-d)}}
for(let u=-len/2;u<len/2;u+=7){box(g,.35,3,.35,dark,u,1.5,6);const c=new T.Mesh(new T.ConeGeometry(1.4,3.2,7),dark);c.position.set(u,4,6);g.add(c)}}
const moon=new T.Mesh(new T.SphereGeometry(1.2,16,12),new T.MeshBasicMaterial({color:0xdfe6ff,fog:false}));moon.position.set(5,20,-24);EXT.add(moon)}
const stepLit=new T.MeshBasicMaterial({color:0x9a6a28});
for(const s of SHAFT){const F=floors[s.lo],d=Math.sign(s.b-s.a),len=Math.hypot(5,H),tilt=-Math.atan(H/(s.b-s.a));
for(let i=0;i<12;i++){const z=s.a+(s.b-s.a)*(i+.5)/12,top=H*(i+1)/12;box(F,2.8,.12,.46,M.wood,s.x,top-.06,z);box(F,2.8,H/12,.05,M.wood,s.x,top-H/24,z-d*.2);box(F,2.6,.025,.03,stepLit,s.x,top+.005,z-d*.22)}
for(const x of[s.x-1.42,s.x+1.42]){box(F,.12,.3,len,M.wood,x,H/2-.1,32.5).rotation.x=tilt;box(F,.1,.1,len,M.brass,x,H/2+1,32.5).rotation.x=tilt;for(let i=0;i<=4;i++)box(F,.08,1,.08,M.wood,x,H*i/4+.5,s.a+(s.b-s.a)*i/4)}}
for(const[f,x,z]of[[1,48,30],[2,45,35]]){box(floors[f],3,.1,.1,M.brass,x,1,z);[-1.45,0,1.45].forEach(v=>box(floors[f],.08,1,.08,M.wood,x+v,.5,z))}
for(const x of[43.5,46.5])box(floors[2],.1,.1,5,M.brass,x,1,32.5),[30,32.5,35].forEach(z=>box(floors[2],.08,1,.08,M.wood,x,.5,z));
const GL=[],GCH=[],GS=[],SEAL=["master","cutter","amulet","lamp","gangajal","sindoor","doll"],seals=()=>[S.power,...SEAL.map(k=>S.got[k]),S.ritual].filter(Boolean).length;
function gateUp(){const n=seals(),k=S.G?Math.min(1,(L.gw||0)/1.6):0,e=k*k*(3-2*k);GS.forEach((o,i)=>o.material.color.set(i<n?0xffc23a:0x2a1208));GCH.forEach((c,i)=>c.visible=!S.G&&n<(i+1)*3);GL.forEach((l,i)=>l.rotation.y=(i?1:-1)*e*1.5)}
{const gx=7*C,gz=13*C-1.6,F=floors[0];[-1.55,1.55].forEach(o=>box(F,.4,3.7,.6,M.brass,gx+o,1.85,gz));box(F,3.5,.4,.6,M.brass,gx,3.7,gz);
doors.G.clear();const Z=-1.65;[-1,1].forEach(q=>{const l=new T.Group();l.position.set(q*1.4,0,Z);doors.G.add(l);GL.push(l);box(l,1.38,3,.12,M.wood,-q*.7,1.5,.05);for(let i=0;i<4;i++)box(l,.08,3,.08,IR,-q*(.18+i*.34),1.5,-.06);[.45,1.5,2.55].forEach(y=>box(l,1.38,.12,.06,M.brass,-q*.7,y,-.1))});
[[2.3,.32],[1.55,-.32],[.9,0]].forEach(([y,a],i)=>{const c=new T.Group();c.position.set(0,y,Z-.17);c.rotation.z=a;for(let j=-9;j<=9;j++)box(c,.15,j&1?.05:.11,.04,IR,j*.14,0,0);if(i==2)box(c,.34,.4,.1,M.brass,0,-.12,-.05);doors.G.add(c);GCH.push(c)});
for(let i=0;i<9;i++){const o=new T.Mesh(new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:0x2a1208}));o.position.set((i-4)*.3,3.2,-2);doors.G.add(o);GS.push(o)}}
{const mc={},m=c=>mc[c]||(mc[c]=new T.MeshLambertMaterial({color:c})),hot=new T.MeshBasicMaterial({color:0xffb040}),W=0x553019,G=0xc89b4a,I=0x3a3a40,Rd=0x7a1f2b,Cl=0xb5522b,Wh=0xe8e0d0;
let g;const b=(w,h,d,c,x,y,z)=>box(g,w,h,d,c===hot?c:m(c),x,y,z),c=(t,u,h,col,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(t,u,h,12),m(col));o.position.set(x,y,z);g.add(o);return o},
tbl=(w,d,h,z)=>{b(w,.1,d,W,0,h,z);[-1,1].forEach(i=>[-1,1].forEach(j=>b(.1,h,.1,W,i*(w/2-.1),h/2,z+j*(d/2-.1))))},flame=(x,y,z)=>b(.07,.16,.07,hot,x,y,z),
K={stove:()=>{b(2.2,.9,.8,0x8a8278,0,.45,.4);[-.5,.5].forEach(x=>c(.25,.25,.08,I,x,.94,.4))},pots:()=>[-.6,0,.6].forEach((x,i)=>c(.2,.3,.45+i*.1,Cl,x,.25+i*.05,.35)),
spice:()=>[1.3,1.9].forEach(y=>{b(1.8,.08,.35,W,0,y,.18);for(let i=0;i<6;i++)c(.1,.1,.25,i%2?Rd:G,i*.3-.75,y+.17,.18)}),
mandir:()=>{b(1.8,.6,.8,Wh,0,.3,.4);[-.75,.75].forEach(x=>c(.07,.07,1.6,G,x,1.4,.3));b(1.9,.18,.7,Rd,0,2.25,.35);c(0,.5,.6,G,0,2.65,.35);c(.12,.2,.6,0xff8c1a,0,.9,.3)},
diya:()=>[-.5,0,.5].forEach(x=>{c(.14,.08,.1,Cl,x,.06,.4);flame(x,.19,.4)}),kalash:()=>{c(.15,.28,.45,G,0,.25,.35);c(.14,.14,.15,0x2e7a3a,0,.55,.35)},
thali:()=>{tbl(.8,.6,.6,.35);c(.3,.3,.05,G,0,.68,.35);flame(0,.8,.35)},chain:()=>[-.6,.6].forEach(x=>{for(let i=0;i<9;i++)b(i%2?.14:.04,.2,i%2?.04:.14,I,x,2.6-i*.17,.1)}),
vault:()=>{b(1.4,1.6,.18,I,0,1.4,.09);c(.3,.3,.1,G,0,1.4,.22).rotation.x=1.57},crate:()=>{b(1,.9,.9,0x6b4526,-.4,.45,.5);b(.7,.6,.7,W,.55,.3,.4)},
barrel:()=>[-.45,.45].forEach(x=>{c(.38,.38,1.1,0x6b4526,x,.55,.45);c(.4,.4,.08,I,x,.85,.45)}),dtable:()=>tbl(4.6,1.3,.85,0),
chair:()=>{tbl(.6,.6,.5,0);b(.6,.7,.08,W,0,.9,.28)},chandelier:()=>{b(.05,.8,.05,I,0,3.6,0);c(.7,.5,.12,G,0,3.2,0);for(let i=0;i<6;i++)flame(Math.cos(i)*.6,3.35,Math.sin(i)*.6)},
pillar:()=>[-3.6,3.6].forEach(x=>c(.28,.34,4,Wh,x,2,0)),sofa:()=>{b(2.6,.45,.9,Rd,0,.3,.5);b(2.6,.8,.25,Rd,0,.9,.14);[-1.35,1.35].forEach(x=>b(.2,.7,.9,W,x,.45,.5))},
rug:()=>{b(3.4,.02,2.6,G,0,.02,0);b(3,.03,2.2,Rd,0,.03,0)},ctable:()=>tbl(1.3,.8,.5,0),cot:()=>{tbl(1.3,2.2,.5,1.15);b(1.2,.14,2.1,Wh,0,.6,1.15)},
stool:()=>{tbl(.7,.7,.55,.4);c(.1,.1,.2,Cl,0,.72,.4)},bed:()=>{b(2.4,.55,2.6,W,0,.3,1.3);b(2.2,.25,2.4,Rd,0,.68,1.35);b(2.5,1.7,.2,W,0,.85,.1)},
pillow:()=>[-.55,.55].forEach(x=>b(.8,.2,.45,Wh,x,.9,.55)),sidelamp:()=>{b(.6,.6,.5,W,0,.3,.3);c(.04,.04,.4,G,0,.8,.3);c(.15,.28,.3,0xffd9a0,0,1.1,.3)},
desk:()=>{tbl(2,.9,.85,.5);b(.6,.04,.4,Wh,-.3,.92,.5);c(.07,.09,.16,I,.5,.98,.5)},board:()=>{b(1.6,1.1,.08,W,0,2,.05);b(1.4,.9,.09,0x17352a,0,2,.07);for(let i=0;i<3;i++)b(.8,.05,.1,Wh,0,2.25-i*.25,.08)},
shelf:()=>{b(2.4,2.9,.4,W,0,1.45,.2);[.5,1.15,1.8,2.45].forEach(y=>{for(let i=0;i<10;i++)b(.15,.45,.1,[Rd,0x23456a,G,0x2e5a3a][i%4],i*.21-.95,y,.43)})},rtable:()=>tbl(2.6,1.2,.8,0),
stand:()=>{c(.06,.2,1.1,W,0,.55,.4);b(.7,.06,.5,W,0,1.12,.4);b(.5,.08,.35,Rd,0,1.19,.4)},lamp:()=>{c(.25,.25,.08,I,0,.04,.35);c(.04,.04,1.6,I,0,.85,.35);c(.18,.32,.4,0xffd9a0,0,1.8,.35)},
mat:()=>b(1.8,.02,1.2,0x6a3a7a,0,.02,0),trunk:()=>{b(1.6,.7,.8,0x4a2f18,0,.35,.42);[-.5,.5].forEach(x=>b(.1,.74,.84,I,x,.36,.42))},
wheel:()=>{const o=new T.Mesh(new T.TorusGeometry(.6,.07,8,24),m(W));o.position.set(0,.75,.3);g.add(o);b(1.2,.06,.06,W,0,.75,.3);b(.06,1.2,.06,W,0,.75,.3)},
parapet:()=>{b(2.4,.12,.3,Wh,0,1,.15);for(let i=0;i<7;i++)c(.08,.11,.95,Wh,i*.37-1.1,.48,.15)},crib:()=>{b(1.5,.2,.9,0x8ab0c8,0,.55,.5);for(let i=0;i<7;i++)b(.06,.7,.06,Wh,i*.23-.7,.7,.95);[-.7,.7].forEach(x=>b(.08,1,.9,Wh,x,.5,.5))},
toy:()=>{c(.12,.25,.45,Rd,0,.25,.4);c(.14,.14,.25,Wh,0,.6,.4);[-.6,.55].forEach((x,i)=>b(.3,.3,.3,i?0x23456a:G,x,.15,.4))},
portrait:()=>{b(1.2,1.5,.08,G,0,2,.04);b(.95,1.25,.09,0x2a1c2c,0,2,.06);c(.22,.22,.05,0xc8a080,0,2.2,.11).rotation.x=1.57},
scroll:()=>{b(2,1.8,.4,W,0,.9,.2);for(let i=0;i<12;i++)c(.11,.11,.5,Wh,(i%4)*.45-.67,.45+(i/4|0)*.55,.3).rotation.x=1.57},
swing:()=>{b(2,.15,.8,W,0,.7,0);[-.9,.9].forEach(x=>b(.05,3,.05,G,x,2.2,0))},mirror:()=>{b(1.1,2.2,.1,G,0,1.3,.05);b(.9,2,.11,0x9ab0c0,0,1.3,.07)},
sitar:()=>{c(.35,.35,.2,Cl,0,.4,.25).rotation.x=1.57;b(.12,1.6,.08,W,0,1.4,.25)},telescope:()=>{tbl(.6,.6,1,.5);c(.12,.18,1.3,G,0,1.3,.5).rotation.x=1.1},
carpet:()=>{b(8.4,.02,7.4,G,0,.02,0);b(7.9,.025,6.9,Rd,0,.025,0);b(5,.03,4,0x23456a,0,.03,0);b(2,.035,2,G,0,.035,0)},
runner:()=>{b(11.4,.02,2.6,G,0,.02,0);b(11.4,.025,2.1,Rd,0,.025,0)},post:()=>{c(.22,.28,4,Wh,0,2,0);[.15,3.7].forEach(y=>b(.75,.3,.75,G,0,y,0))},
diyastand:()=>{c(.06,.2,1.1,G,0,.55,0);c(.22,.1,.1,G,0,1.15,0);flame(0,1.28,0)},bench:()=>{tbl(2.8,.7,.55,.5);b(2.8,.6,.1,W,0,1,.2)},
lantern:()=>{b(.05,1,.05,I,0,3.5,0);c(.35,.45,.7,G,0,2.7,0);flame(0,3.15,0)},
urn:()=>{c(.25,.18,.3,0x2f5d8a,0,.15,.4);c(.42,.25,.6,0x2f5d8a,0,.6,.4);c(.18,.3,.3,G,0,1.05,.4)}};
ROOM_PROPS.forEach((rooms,f)=>Object.values(rooms).flat().forEach(([k,x,z,a])=>{g=new T.Group();g.position.set(x*C,0,z*C);g.rotation.y=a;floors[f].add(g);(window.COLL||=[]).push([f,g]);K[k]()}))}
let moodC=new T.Color(),lastRoom="";
function mood(dt){const n=room(L.f,L.x/C,L.z/C),t=TH[L.f]?.[rid(L.x/C,L.z/C)];moodC.set(t?t[2]:0x929ab8).lerp(new T.Color(0x999999),.35);amb.color.lerp(moodC,Math.min(1,dt*3));if(n!=lastRoom){if(lastRoom)say("📍 "+n);lastRoom=n}}
const glow=(g,c,x,y,z,r=.08)=>{const o=add(g,new T.SphereGeometry(r,8,6),c,x,y,z);o.material=new T.MeshBasicMaterial({color:c});return o},line=(g,p,c)=>g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(p.map(a=>new T.Vector3(...a))),new T.LineBasicMaterial({color:c,transparent:true,opacity:.5})));
const web=g=>{const p=[];for(let i=0;i<6;i++){const a=i*.31;p.push([0,3.9,0],[Math.cos(a)*1.3,3.9-Math.sin(a)*1.3,0])}for(let r=.3;r<1.3;r+=.25)for(let i=0;i<5;i++)[i,i+1].forEach(k=>p.push([Math.cos(k*.31)*r,3.9-Math.sin(k*.31)*r,0]));line(g,p,0xcccccc)};
const lantern=g=>{cy(g,.01,.01,.8,0x222222,0,3.5,0);cy(g,.2,.2,.06,BR,0,3.1,0);cy(g,.2,.2,.06,BR,0,2.68,0);glow(g,0xffaa44,0,2.89,0,.14)};
const pot=g=>{cy(g,.3,.2,.5,0xa04a28,0,.25,0);[-.2,0,.2].forEach(x=>glow(g,0x1f5a2a,x,.75+Math.abs(x),x,.22))};
const barrel=g=>{cy(g,.4,.4,1,0x553019,0,.5,0);[.2,.8].forEach(y=>cy(g,.42,.42,.07,0x555555,0,y,0))};
const P2=(f,x,z,fn,rot)=>{const k=f+","+x+","+z,o=PIECES[k];piece(f,x,z,fn,rot);PIECES[k]=o};
[[0,1,3,g=>{[0,.6].forEach(x=>{add(g,new T.SphereGeometry(.3,10,8),0xb5522b,x,.3,0);cy(g,.12,.14,.15,0xb5522b,x,.6,0)})}],
[0,7,2,g=>[[1,0xc0222a],[.75,0xffcc22],[.5,0x228844],[.25,0xffffff]].forEach(([a,c],i)=>cy(g,a,a,.01,c,0,.02+i*.008,0))],
[0,7,1.6,g=>[-.8,0,.8].forEach(x=>{cy(g,.008,.008,1,BR,x,3.4,0);cy(g,.06,.16,.22,BR,x,2.85,0);glow(g,0xff7720,x,1,-.6,.05)})],
[0,10,.2,web],[0,12,1,barrel],[0,12,1.8,barrel],[0,10,2.5,g=>{bx(g,.8,.05,.08,0x666a70,0,.05,0).rotation.y=.6;bx(g,.6,.05,.08,0x553019,.3,.05,.4)}],
[0,15,2,g=>{cy(g,.02,.02,.8,BR,0,3.4,0);to(g,.6,.04,BR,0,3,0).rotation.x=1.57;for(let i=0;i<6;i++)glow(g,0xffcc66,Math.cos(i)*.6,3.1,Math.sin(i)*.6);[-.6,0].forEach(x=>cy(g,.2,.14,.05,0xe8e0d0,x,.73,.2))}],
[0,3,12,g=>{bx(g,1.1,.6,.6,0x4a2a18,0,.3,0);bx(g,1.14,.08,.64,BR,0,.62,0)}],[0,2,11,g=>to(g,.35,.06,0xb89458,0,.07,0).rotation.x=1.57],
[0,7,11,lantern],
[0,11,12,g=>{bx(g,1.6,.7,.7,0x555a5c,0,.35,0);bx(g,1.8,.12,.85,0x3a3e40,0,.76,0);glow(g,0x33ffaa,-.5,.95,0,.12);glow(g,0x3388ff,.5,.95,0,.12)}],
[0,10,10,g=>[0,.5,1].forEach(x=>{for(let i=0;i<9;i++)to(g,.09,.022,0x70747a,x,3.9-i*.15,0).rotation.y=i%2*1.57})],
[1,3,2,g=>{bx(g,2.2,.02,1.6,0x6a1040,0,.03,0)}],[1,6,2,g=>[[-.3,.1],[.2,-.1],[.45,.2]].forEach(([x,z])=>bx(g,.25,.01,.34,0xe8dcb0,x,.87,z).rotation.y=x*3)],
[1,11,1.6,g=>{cy(g,.2,.25,.05,BR,0,.05,0);cy(g,.02,.02,1.4,BR,0,.7,0);cy(g,.12,.28,.25,0xc89b4a,0,1.45,0);glow(g,0xffaa33,0,1.36,0,.1)}],
[1,15,.6,art],[1,5,6.8,lantern],[1,12,6.8,lantern],[1,8.5,6.8,g=>bx(g,12,.02,1.1,0x8a1518,0,.05,0)],
[1,8.5,6.8,g=>{const a=[];for(let i=0;i<220;i++)a.push((R()-.5)*30,R()*.7,(R()-.5)*9);const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(a,3));g.add(new T.Points(q,new T.PointsMaterial({color:0x8890a0,size:.7,transparent:true,opacity:.12,depthWrite:false})))}],
[1,1,10,pot],[1,4,12,pot],[1,1,12.3,pot],[1,2.5,12.4,g=>{for(let x=-4;x<=4;x++)bx(g,.6,1,.3,0x77736c,x*.9,.5,0);glow(g,0xdde8ff,-2,3.5,0,.35)}],
[1,8,10.5,g=>{bx(g,.7,.4,1.1,0x8a5a3a,0,.6,0).rotation.z=.12;[-.45,.45].forEach(z=>bx(g,.9,.08,.08,0x553019,0,.3,z))}],
[1,6,12,g=>{cy(g,.09,.18,.4,0xc0506a,0,.2,0);glow(g,0xe8c8a8,0,.52,0,.14);[-.05,.05].forEach(x=>glow(g,0x111111,x,.55,.13,.025))}],
[1,10.5,10.5,g=>{bx(g,.8,.8,.8,0x6b4526,0,.4,0);bx(g,.6,.6,.6,0x553019,.1,1.1,0)}],[1,11,9.7,web],
[1,11,11,g=>[-1.2,0,1.2].forEach(z=>bx(g,4.4,.22,.22,0x3a2410,0,3.75,z))]].forEach(a=>P2(...a));
const lampL=new T.PointLight(0xff9a33,0,5);
scene.add(lampL);
{const deco=(f,x,z,r,fn)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;floors[f].add(g);PROPS.push([f,g]);fn(g)},
diya=(g,x,y,z)=>{cy(g,.1,.06,.07,0xb5522b,x,y,z);glow(g,0xffb030,x,y+.09,z,.04)},kalash=(g,x,y,z)=>{ball(g,.17,BR,x,y+.17,z);cy(g,.07,.1,.14,BR,x,y+.37,z);ball(g,.07,0x2a6b3f,x,y+.48,z)},
tray=(g,x,z)=>{cy(g,.3,.3,.04,BR,x,.04,z);[0xff8c1a,RD,0xffd36b].forEach((c,i)=>ball(g,.06,c,x-.14+i*.14,.1,z));cy(g,.008,.008,.4,0x553019,x,.26,z+.12);glow(g,0xff5020,x,.47,z+.12,.02)},
rugA=(f,x,z,c)=>deco(f,x,z,0,g=>{bx(g,2,.012,1.4,0xc89b4a,0,.02,0);bx(g,1.8,.016,1.2,c,0,.025,0)}),
shelf=(g,w,y)=>{bx(g,w,.08,.35,WD,0,y,0);for(let i=0;i<4;i++)cy(g,.13,.1,.26,i%2?BR:0xb5522b,-w/2+.35+i*(w-.7)/3,y+.17,0)},
chain=g=>{for(let i=0;i<9;i++){const o=add(g,new T.TorusGeometry(.09,.022,6,10),0x555555,0,2.7-i*.15,0);o.rotation.y=i%2*1.57}};
deco(0,21,2.1,0,g=>{diya(g,-2.4,.04,0);tray(g,-1.6,0);kalash(g,2.3,0,0);diya(g,2.8,.04,0)});
deco(1,40.9,5,1.57,g=>{mandir(g);diya(g,-.45,.83,.1);diya(g,.45,.83,.1);kalash(g,-1.1,0,0);kalash(g,1.1,0,0)});
deco(1,42.2,5,0,g=>{tray(g,0,0);cy(g,.015,.015,1.4,BR,0,3.3,.9);cy(g,.09,.22,.32,BR,0,2.45,.9)});rugA(1,43.6,5,0x7a1f2b);
deco(0,9,1.66,0,g=>shelf(g,3.4,2.2));
deco(0,37.25,5,-1.57,g=>[.6,1.4,2.2].forEach(y=>shelf(g,2,y)));
[5,6.1].forEach(z=>deco(0,29.2,z,0,g=>{cy(g,.45,.45,1.1,0x6b4526,0,.55,0);[.2,.9].forEach(y=>cy(g,.47,.47,.06,0x555555,0,y,0))}));
deco(0,45,6,0,g=>{cy(g,.02,.02,.7,BR,0,3.6,0);cy(g,.7,.7,.06,BR,0,3.2,0);for(let i=0;i<6;i++)diya(g,Math.cos(i*1.047)*.65,3.27,Math.sin(i*1.047)*.65)});
[30.5,32].forEach(z=>deco(0,28.68,z,1.57,chain));deco(0,36.7,30,0,g=>bx(g,1,1,1,0x6b4526,0,.5,0));
deco(1,28.8,5.5,1.57,books);deco(1,30,7.7,3.14,chair);deco(1,33,8.6,0,g=>{cy(g,.06,.2,1,WD,0,.5,0);const b=bx(g,.6,.04,.42,0xe8e0d0,0,1.05,0);b.rotation.x=.35});
deco(1,30.5,9,0,g=>{cy(g,.1,.12,.04,BR,0,.56,0);cy(g,.015,.015,.4,BR,0,.76,0);glow(g,0xffd080,0,1,0,.1)});rugA(1,33,6,0x23456a);
deco(1,10.25,3.1,0,g=>{cy(g,.02,.02,.25,BR,0,.72,0);glow(g,0xffd9a0,0,.92,0,.11)});
deco(1,25.15,30.6,-1.57,g=>{bx(g,1.4,.8,.5,0x6b4526,0,.4,0);[0x24508a,RD,0x2a6b3f].forEach((c,i)=>bx(g,.22,.22,.22,c,-.4+i*.4,.92,0))});rugA(1,21,31,0x6a3a7a)}
const glitPts=(n,x,z,w,d,y,hh,size)=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([x+(R()-.5)*w,y+R()*hh,z+(R()-.5)*d],i*3);const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:0xffd66b,size,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));floors[1].add(p);return p};
const GLIT=[glitPts(110,7.5,6,11,8,.4,2.8,.045),glitPts(35,9,3.6,2.4,2,.9,1.3,.07),glitPts(20,12,6,.7,1.6,.6,2,.06)];
const twinkle=()=>{if(!floors[1].visible)return;const s=performance.now()/1000;GLIT.forEach((p,i)=>p.material.opacity=.45+.4*Math.sin(s*(2+i*1.7)+i*2));GLIT[0].position.y=Math.sin(s*.4)*.12};
function lampFx(s){const o=items.lamp;if(!o)return;const inHand=S.hand[me]=="lamp";if(inHand)lampL.position.copy(cam.position);else lampL.position.copy(o.position).y+=.3;lampL.intensity=inHand||o.visible?.9+Math.sin(s*17)*.15+R()*.15:0;if(S.got.lamp&&L.f==0){lampL.position.set(21,1.2,36.4);lampL.intensity=.9+R()*.15}}
const ALT=new T.Group();
ALT.visible=false;
scene.add(ALT);
{const room=new T.Mesh(new T.BoxGeometry(7,3.9,9),new T.MeshLambertMaterial({color:0x4a0c0c,side:T.BackSide}));room.position.set(21,1.95,5.5);ALT.add(room);
bx(ALT,2.6,.7,.8,0x2a0a08,21,.35,1.7);add(ALT,new T.ConeGeometry(.5,1.3,8),0x120808,21,1.35,1.5);
for(let i=0;i<22;i++){const x=21+(i%2?1:-1)*(1.5+R()*.4),z=2+i*.3;cy(ALT,.11,.07,.08,0x9a4a20,x,.06,z);const f=new T.Mesh(new T.ConeGeometry(.05,.18,8),new T.MeshBasicMaterial({color:0xffa020}));f.position.set(x,.2,z);ALT.add(f)}}
const SMK=[];
{const m=new T.MeshBasicMaterial({color:0x803028,transparent:true,opacity:.07,depthWrite:false});for(let i=0;i<14;i++){const p=new T.Mesh(new T.SphereGeometry(.45,8,6),m);p.position.set(19+R()*4,R()*3,2+R()*4);ALT.add(p);SMK.push(p)}}
const ROOF=new T.Group();
ROOF.visible=false;
scene.add(ROOF);
{const m=(w,h,d,x,y,z,c)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));o.position.set(x,y,z);ROOF.add(o)};m(4,.22,.22,0,1.5,-1,0x3a2010);[-2,2].forEach(x=>m(.22,11,.22,x,-4,-1,0x3a2010));[-.18,.18].forEach(x=>{m(.04,1.3,.04,x,.85,-1,0xc9a86a);m(.13,.5,.13,x,.15,-.95,0xc68a62);m(.19,.09,.19,x,.3,-.95,0xc9a86a)})}
/* ---------- STORY: intro + escape ---------- */
const mk=(id,css,tag="div")=>{const e=document.createElement(tag);e.id=id;e.style.cssText="position:fixed;display:none;"+css;document.body.append(e);return e},
flashE=mk("flash","inset:0;pointer-events:none;z-index:3"),subE=mk("sub","left:8%;right:8%;bottom:64px;text-align:center;font-size:19px;line-height:1.6;color:#f3e3c3;text-shadow:0 0 8px #000,0 0 3px #000;z-index:7;transition:opacity 1s;pointer-events:none"),skipE=mk("skip","right:14px;bottom:14px;z-index:8","button");
skipE.textContent="छोड़ें (Skip)";
function flash(c,o){flashE.style.display=c?"block":"none";flashE.style.background=c;flashE.style.opacity=o}
const out=new T.Group(),LV=[],WARD=new T.Group();
out.visible=false;
scene.add(out);
{const G0=box(out,90,.2,70,new T.MeshLambertMaterial({color:0x17201a}),21,-.15,75.5);box(out,6,.05,70,new T.MeshLambertMaterial({color:0x3a342c}),21,0,75.5);
for(let i=0;i<34;i++){const x=21+(i%2?1:-1)*(7.5+R()*18),z=43+i*1.6+R()*3;cy(out,.15,.25,2.5,0x2a1a10,x,1.2,z);add(out,new T.ConeGeometry(1.2+R(),3+R()*2,7),0x0e2418,x,4,z)}
const moon=new T.Mesh(new T.SphereGeometry(2.2,20,14),new T.MeshBasicMaterial({color:0xe8efff,fog:false}));moon.position.set(4,18,18);out.add(moon);
[19,23].forEach(x=>{box(out,.6,4.4,.9,M.wall,x,2.2,41.2);add(out,new T.SphereGeometry(.3,10,8),0xd4a017,x,4.6,41.2)});
[-1,1].forEach(i=>{const p=new T.Group();p.position.set(21+i*1.6,0,41.2);out.add(p);LV.push([p,i]);for(let n=0;n<8;n++){cy(p,.035,.035,3.6,0x555a60,-i*(.1+n*.2),1.8,0);add(p,new T.ConeGeometry(.07,.2,6),0x555a60,-i*(.1+n*.2),3.7,0)}[.3,1.8,3.2].forEach(y=>bx(p,1.6,.09,.07,0x555a60,-i*.8,y,0))});
out.add(WARD);for(let n=0;n<7;n++){const x=19.8+n*.4;cy(WARD,.09,.05,.06,0xb5522b,x,.08,39.3);const f=new T.Mesh(new T.ConeGeometry(.04,.14,8),new T.MeshBasicMaterial({color:0xffaa22}));f.position.set(x,.19,39.3);WARD.add(f)}
const wl=new T.PointLight(0xffaa33,1.2,6);wl.position.set(21,.8,39.5);WARD.add(wl);const ml2=new T.PointLight(0x8aa8ff,.9,40);ml2.position.set(16,9,47);out.add(ml2)}
/* grand facade */
const FOG=[],LAMP=[],CREW=new T.Group();
out.add(CREW);
CREW.visible=false;
{const S1=0x5d4d44,S2=0x857060,DK=0x100c10,Z=40.7,mb=c=>new T.MeshBasicMaterial({color:c});
const b=(w,h,d,c,x,y,z=Z)=>bx(out,w,h,d,c,x,y,z);
b(21.2,8.4,.3,S1,8.6,4.2);b(21.2,8.4,.3,S1,33.4,4.2);b(3.6,4.3,.3,S1,21,6.25);
[.2,4.15,8.35].forEach(y=>b(46.4,.3,.6,S2,21,y));
for(let x=-2;x<45;x+=1.2)b(.6,.6,.5,S2,x,8.8);
const win=(x,y,lit)=>{const m=mb(lit?(R()<.5?0xb8651c:0x8c1f14):0x0b0910);box(out,1.3,1.5,.05,m,x,y,Z+.18);const a=new T.Mesh(new T.CircleGeometry(.65,16,0,Math.PI),m);a.position.set(x,y+.75,Z+.21);out.add(a);
to(out,.72,.09,S2,x,y+.75,Z+.2).scale.y=1.1;[-.72,0,.72].forEach(d=>b(.09,1.6,.1,S2,x+d,y,Z+.24));b(1.8,.18,.5,S2,x,y-.85,Z+.25)};
[1,5.5,10,14.5,27.5,32,36.5,41].forEach((x,i)=>{win(x,1.9,i%3==1);win(x,6,i%3!=2)});
[-2,3.2,7.7,12.2,17,25,29.8,34.2,38.7,44].forEach(x=>{cy(out,.22,.3,8.4,S2,x,4.2,Z+.3);b(.8,.25,.7,S2,x,8.1,Z+.3)});
b(10,.3,1.5,S2,21,4.3,41.5);for(let x=16.2;x<=25.9;x+=.6)cy(out,.05,.07,.8,S2,x,4.85,42.15);b(10,.12,.18,S2,21,5.3,42.15);
box(out,3,3.4,.05,mb(0x4a0808),21,6.1,Z+.17);
const dome=(x,y,r)=>{[-1,1].forEach(a=>[-1,1].forEach(c=>cy(out,.1,.1,1.4,S2,x+a*r*.75,y+.7,Z+c*.4)));b(r*2.2,.2,1.4,S2,x,y+1.45);add(out,new T.SphereGeometry(r,20,10,0,Math.PI*2,0,Math.PI/2),DK,x,y+1.5,Z);cy(out,.03,.08,.9,0xb08a30,x,y+1.9+r,Z)};
dome(0,9,1.5);dome(10,9,1.1);dome(21,9,2.6);dome(32,9,1.1);dome(42,9,1.5);
for(let v=0;v<14;v++){let x=-1+R()*44,y=0;if(Math.abs(x-21)<5)continue;for(let i=0;i<4+R()*14;i++){add(out,new T.SphereGeometry(.13+R()*.12,5,4),0x17351c,x,y,Z+.22);x+=(R()-.5)*.5;y+=.38}}
[18.6,23.4].forEach(x=>{const f=new T.Mesh(new T.SphereGeometry(.17,8,6),mb(0xffb040));f.position.set(x,3,41.75);out.add(f);const l=new T.PointLight(0xff9020,1.2,7);l.position.copy(f.position);out.add(l);LAMP.push(l)});
const fm=new T.MeshBasicMaterial({color:0x8d9ab8,transparent:true,opacity:.06,depthWrite:false});
for(let i=0;i<36;i++){const f=new T.Mesh(new T.SphereGeometry(1.6+R()*1.5,10,6),fm);f.scale.y=.22;f.position.set(3+R()*36,.25,42+R()*22);out.add(f);FOG.push(f)}}
function ext(on){out.visible=on;scene.background.set(on?0x141e34:0x0b0d14);scene.fog.color.copy(scene.background);scene.fog.density=on?.022:.036;doors.G.visible=!on}
/* extra haveli atmosphere */
const FL=[];
for(const k in DOORS){const d=DOORS[k],p=[];for(let i=0;i<5;i++){const a=i*.39;p.push([-1.2,3,0],[-1.2+Math.cos(a)*.8,3-Math.sin(a)*.8,0])}for(let q=.25;q<.8;q+=.2)for(let i=0;i<4;i++)[i,i+1].forEach(n=>p.push([-1.2+Math.cos(n*.39)*q,3-Math.sin(n*.39)*q,0]));const g=new T.Group();g.position.set(d.x+.27,0,d.z);g.rotation.y=Math.PI/2;floors[d.f].add(g);line(g,p,0xbbbbbb)}
MAP.forEach((m,f)=>[4,9].forEach(z=>[...m[z]].forEach((c,x)=>{if(f==2||c!="#"||x%4!=2)return;[-1,1].forEach(n=>{const g=new T.Group();g.position.set(x*C,0,z*C+n*1.56);floors[f].add(g);bx(g,.3,.05,.18,BR,0,2.2,0);const fm=new T.Mesh(new T.ConeGeometry(.05,.18,8),new T.MeshBasicMaterial({color:0xffaa33}));fm.position.y=2.34;const halo=new T.Mesh(new T.SphereGeometry(.2,8,6),new T.MeshBasicMaterial({color:0xff7a18,transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending}));halo.position.y=2.34;g.add(fm,halo);FL.push(fm)})})));
const motes=(()=>{const a=[];for(let i=0;i<220;i++){const d=.8+R()*4;a.push((R()-.5)*d*.8,(R()-.5)*d*.6,-d)}const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(a,3));const p=new T.Points(q,new T.PointsMaterial({color:0xffe8c0,size:.012,transparent:true,opacity:.45,depthWrite:false}));cam.add(p);return p})();
function ambient(s){motes.visible=!L.hid&&!cine;bulbs.forEach((b,i)=>{b.color.set(0xffa658);b.intensity*=.88+Math.sin(s*11+i*3)*.08+R()*.08});motes.rotation.z=Math.sin(s*.15)*.15;motes.position.y=Math.sin(s*.4)*.05;FL.forEach((f,i)=>f.scale.y=.8+Math.sin(s*13+i*2)*.15+R()*.2)}

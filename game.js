/* game.js — game loop, मूवमेंट, टास्क, target/apply, ready */
addEventListener("visibilitychange",()=>{if(document.hidden){for(const k in keys)keys[k]=0;ih=false;hold=0;joy=[0,0];A?.suspend().catch(()=>{});window.speechSynthesis?.cancel()}else A?.resume().catch(()=>{})});
addEventListener("blur",()=>{for(const k in keys)keys[k]=0;ih=false;hold=0;joy=[0,0]});
function task(){const g=S.got,h=S.hand[me],held=k=>Object.keys(S.hand).find(i=>i!=me&&S.hand[i]==k),at=k=>{const q=P[held(k)];return q?[q.f,q.x/C,q.z/C]:S.pos[k]};if(!S.R)return[0,"कमरे से बाहर निकलो","कमरे की चाबी ढूँढो और बंद दरवाज़ा खोलो",h=="rkey"?[0,4,11]:at("rkey")];const tl=h=="crowbar"||h=="axe",gate=[0,7,12],dl=k=>h==k?gate:at(k),need=a=>a.find(k=>!g[k]&&!held(k))||a.find(k=>!g[k]);
if(!S.power)return[1,"जनरेटर चालू करो (हवेली में रोशनी आएगी)","ग्राउंड फ्लोर से फ्यूज़ और तेल लाकर जनरेटर चालू करो",h=="fuse"||h=="oil"?[0,15,5]:need(["fuse","oil"])?at(need(["fuse","oil"])):[0,15,5]];
if(!Object.keys(S.br).length)return[2,"कमज़ोर दीवार तोड़ो","पहली मंज़िल से हथौड़ा या कुल्हाड़ी लाओ और दरार वाली दीवार तोड़ो",tl?[0,2,4]:at("crowbar")];
if(!S.P)return[3,"पूजा घर के तख्ते तोड़ो","तख्ते तोड़कर पहला मंदिर खोलो",tl?[0,6,2]:at("crowbar")];
let k=need(["lamp","gangajal"]);if(k)return[4,"दीया और गंगाजल",g.lamp?"दीया लग चुका है, अब गंगाजल मुख्य गेट पर लगाओ":g.gangajal?"गंगाजल लग चुका है, अब दीया मुख्य गेट पर लगाओ":"मंदिर से दीया और गंगाजल एक-एक करके मुख्य गेट पर लगाओ",dl(k)];
if(!S.L||!g.d4)return[5,"लाइब्रेरी खोलो","नौकर कमरे की डायरी से कोड पढ़ो, सीढ़ी से ऊपर जाकर डायरी 5 लो",S.L?at("d4"):g.d2?[1,4,7]:at("d2")];
if(!S.A||!g.master)return[6,"अटारी का मंदिर खोलो","स्टडी रूम का कोड अटारी पर डालो, तांबे की चाबी गेट पर लगाओ",S.A?dl("master"):[1,13,7]];
if(!g.doll)return[7,"नर्सरी की शापित गुड़िया","गुड़िया को किसी भी मंदिर की वेदी पर रखो",h=="doll"?[0,7,1]:at("doll")];
if(!S.V||!g.amulet)return[8,"तहखाना वोल्ट खोलो","कोड जोड़ो, रुद्राक्ष माला लेकर गेट पर लगाओ",S.V?dl("amulet"):g.d5?[0,13,2]:at("d5")];
k=need(["cutter","sindoor"]);if(!S.B||k)return[9,"कटर और सिंदूर लाओ",g.cutter?"कटर लग चुका है, अब सिंदूर मुख्य गेट पर लगाओ":g.sindoor?"सिंदूर लग चुका है, अब कटर मुख्य गेट पर लगाओ":"पुरानी चाबी से बड़ी छत खोलो, कटर और सिंदूर गेट पर लगाओ",!S.B?(h=="old"?[1,4,11]:at("old")):dl(k)];
if(!S.ritual)return[10,"खुली छत का अनुष्ठान","कोने वाले ज़ीने से खुली छत पर जाओ और घंटे का अनुष्ठान करो",[2,9,8]];
return[11,"मुख्य गेट से बचकर निकलो","गेट पर 'इस्तेमाल / छुपो' 5 सेकंड दबाए रखो",gate]}
const CAPTIVE="अपने फ्रेंड को बुलाओ — जब तक वह न छुड़ाए, बाहर नहीं जा सकते!",RESCUER="अपने फ्रेंड को बचाओ!";
const capId=()=>mode!="solo"&&Object.keys(P||{}).find(i=>!P[i].dead&&(P[i].tied||P[i].down));
const aim=()=>{const c=S.R&&capId(),t=c&&c!=me?[P[c].f,P[c].x/C,P[c].z/C]:task()[3];if(t[0]==L.f)return t;return t[0]>L.f?[L.f,L.f?15:16,L.f?12:9.5]:L.f==1?[1,16,12]:[2,15,9.5]};
function throwIt(){if(!S||!P?.[me])return;if(playing&&!L.held&&S.hand[me]&&!P[me].down)return act({k:"drop"});const k=L.held;if(!k||!playing||P[me].down||P[me].dead)return say("पहले लोटा या मटका उठाओ");let x=L.x,z=L.z;for(let i=0;i<30;i++){const nx=x-Math.sin(L.yaw)*.5,nz=z-Math.cos(L.yaw)*.5;if(!free(L.f,nx,nz,.3))break;x=nx;z=nz}act({k:"throw",i:k,f:L.f,x,z});L.held=null;SFX.crash()}
let diff="m";
document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{diff=b.dataset.d;document.querySelectorAll("[data-d]").forEach(x=>x.classList.toggle("on",x==b))});
function newState(){const s=SPOTS.slice().sort(()=>R()-.5),n=()=>""+(1000+R()*9000|0),diff0=diff,hp=s[6],pos={...structuredClone(PROP_ANCHORS.items)};
[[0,10,6],[0,3,2],[0,2,11],[1,2,2],[1,2,6],[1,15,6],[0,15,3]].forEach((v,i)=>pos["d"+i]=v);
const seen={},rooms={},q=[[0,2,11]];while(q.length){const[f,x,z]=q.pop(),k=f+","+x+","+z,c=MAP[f]?.[z]?.[x];if(seen[k]||!c||"#WPBAGLV".includes(c))continue;seen[k]=1;
if(x==16&&z>=10)q.push([1-f,x,z]);else if(z!=4&&z!=9&&x!=5&&x!=12&&!((x==15||x==16)&&(z==10||z==11))&&!HIDES.concat(SPOTS).some(h=>h[0]==f&&h[1]==x&&h[2]==z)&&[MAP[f][z][x-1],MAP[f][z][x+1],MAP[f][z-1]?.[x],MAP[f][z+1]?.[x]].includes("#")&&room(f,x,z)!=NAMES[0][6])(rooms[room(f,x,z)+f]||=[]).push([f,x,z]);
for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])q.push([f,x+i,z+j])}
const list=Object.values(rooms).sort(()=>R()-.5);Object.entries({crowbar:1,axe:1,fuse:0,oil:0,sindoor:1,old:1,cutter:1,doll:1,patal:0}).forEach(([k,f])=>{const a=list.filter(a=>a.length&&a[0][0]==f).sort(()=>R()-.5)[0];if(a)pos[k]=a.splice(R()*a.length|0,1)[0]});
const bin={},used={},hide=(k,f,tag)=>{const a=CONT.map((c,i)=>i).filter(i=>!used[i]&&CONT[i][0]==f&&CONT[i][5]==tag&&CONT[i][3]!=1),i=a[R()*a.length|0];used[i]=1;bin[k]=i;pos[k]=CONT[i].slice(0,3)};
hide("rkey",0,"s");hide("gangajal",0,"p");hide("amulet",0,"v");hide("master",1,"a");["fuse","oil","patal"].forEach(k=>hide(k,0,""));["axe","old","sindoor","cutter","doll"].forEach(k=>hide(k,1,""));
return{box:bin,contOpen:{},doorOpen:{},diff:diff0,hp,ritual:0,codes:{A:n(),L:n(),V:n()},got:{},pos,power:0,P:0,B:0,A:0,G:0,L:0,V:0,R:0,day:1,br:{},hand:{},moved:{},th:{t0:[0,3,3],t1:[0,15,6],t2:[0,8,11],t3:[1,8,6],t4:[1,14,2]},end:""}}
const release0=()=>{closePad();L.hid=null;syncHide();if(lp)try{$("look").releasePointerCapture(lp[2])}catch(e){}lp=null;joy=[0,0];$("knob").style.transform="";ih=false;hold=0;document.exitPointerLock?.()};
const unhide=()=>{release0();L.pitch=0;ih=false;hold=0;hideAt=exitAt=performance.now();SFX.creak()};
function enter(h){if(performance.now()-hideAt<500)return;act({k:"hide",i:SPOTH.indexOf(h),x:h[1]*C,z:h[2]*C});L.hid=h;L.yaw=h[4]+Math.PI;L.pitch=0;ih=false;hold=0;hideAt=performance.now();SFX.creak()}
const ready=()=>S.power&&S.ritual&&["master","cutter","amulet","lamp","gangajal","sindoor","doll"].every(k=>S.got[k]);
function rigWires(){if(rigWires.done)return;rigWires.done=1;const m=new T.MeshBasicMaterial({color:0x8a6a2a});for(const d of Object.values(DOORS)){const w=new T.Mesh(new T.BoxGeometry(.03,.03,2.6),m);w.position.set(d.x,.16,d.z);floors[d.f].add(w)}}
function act(e){host?apply(me,e):send({t:"e",e})}
addEventListener("pointerdown",e=>{if(playing&&loop.dim&&G.bo>0&&G.bo<2.9&&e.target.closest("#hud button,#joy,canvas:not(#map)"))act({k:"snap"})},true);
/* ---------- GAME FLOW ---------- */
const ropes=new T.Group();
function begin(){document.getElementById("lang").style.display="none";L.tied=mode=="solo"?10:0;if(S.w==me){L.f=1;L.x=27;L.z=18;unclip(L,.35)}L.pitch=mode=="solo"?-.5:0;G={f:1,x:18,z:12,st:"patrol",path:[],t:0,grace:15};build();BOXES=null;rigWires();startLoops();playing=true;setTimeout(gateStart,0);if(mode=="solo")setTimeout(setupDay,0);$("menu").style.display="none";$("hud").style.display="block";$("map").style.display="block";mapOn=1;if(mode=="solo")$("chat").style.display="none";say("कमरे की चाबी ढूँढो। आवाज़ मत करना।")}
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{audio();nick=coNick();if(peer)peer.destroy();conns=[];for(const k in vcCalls)delete vcCalls[k];const m=b.dataset.m;
if(m=="solo"){mode="solo";host=true;me="solo";P={solo:player(nick)};S=newState();begin()}else{mode=m;net(m!="join")}});
$("start").onclick=()=>{if(playing||mode=="group"&&Object.keys(P).length!=3)return;readyS.clear();S=newState();S.mode4=1;window.rescue=0;{const vs=mode=="duo"&&duoPick=="vs",w=vs?Object.keys(P).find(i=>i!=me):Object.keys(P)[window.witchPick??2];if(mode=="group")window.witchLog?.(P[w]?.n);if((vs||mode=="group")&&w){S.w=w;Object.assign(P[w],{witch:1,f:1,x:27,z:18})}window.witch=0}S.duoSubMode=S.w?"vs":"coop";coCaptive();G=spawnG();window.duoStart?.();send(netSnap("go"));begin()};
/* ---------- INTERACTION ---------- */
const spawnG=()=>({f:1,x:S.w?27:18,z:S.w?18:12,st:"patrol",path:[],t:0,grace:15});
const snapL=p=>{L.f=p.f;L.x=p.x;L.z=p.z;L.y=p.f*H;L.hid=null;unclip(L,.35)};
const doorKey=()=>Object.keys(DOORS).find(k=>{const d=DOORS[k],dx=d.x-L.x,dz=d.z-L.z,n=Math.hypot(dx,dz);return d.f==L.f&&n<3&&(n<.8||(-Math.sin(L.yaw)*dx-Math.cos(L.yaw)*dz)/n>.5)});
const face=(x,z)=>{const dx=x*C-L.x,dz=z*C-L.z,n=Math.hypot(dx,dz);return n<.5||(-Math.sin(L.yaw)*dx-Math.cos(L.yaw)*dz)/n>.6};
function target(){if(!S||!P[me]||P[me].tied)return null;if(P[me].witch){const h=Object.keys(P).find(i=>i!=me&&P[i].hid&&!P[i].down&&P[i].f==L.f&&Math.hypot(P[i].x-L.x,P[i].z-L.z)<2.5);if(h)return["अलमारी से खींचो",()=>act({k:"pull",id:h})];const dk=doorKey();return dk?[shut(dk)?"दरवाज़ा तोड़ो":"दरवाज़ा बंद करो",()=>{const b=shut(dk);act({k:"door",d:dk});b?smash():SFX.creak()}]:null}const t=target0();if(L.hid)return t;
const i=CONT.findIndex((c,i)=>S.contOpen[i]&&L.f==c[0]&&Math.hypot(L.x-c[1]*C,L.z-c[2]*C)<2.4&&face(c[1],c[2]));
if(i<0)return t;const x=[["दराज","अलमारी","संदूक"][CONT[i][3]]+" बंद करो",()=>{act({k:"cont",i});SFX.creak()}];
if(!t)return x;if(!t.alt)t.alt=x;return t}
function target0(){const near=(f,x,z,r=3.5)=>L.f==f&&Math.hypot(L.x-x*C,L.z-z*C)<r,h=S.hand[me],nm=h&&INFO[h][0];
if(L.hid)return["बाहर निकलो (Exit)",unhide];
 if(!S.ritual&&near(2,9,7.7,3.5))return task()[0]==10?["घंटे का अनुष्ठान शुरू करो",ritual]:["घंटा सोया है",()=>say("पहले टास्क 10 तक पूरे करो")];
if(S.holy===undefined&&task()[0]>4&&near(...S.hp,2.5))return["पवित्र गंगाजल उठाओ",()=>{act({k:"hget"});SFX.chime();say("पवित्र गंगाजल जेब में रख लिया")}];
for(let i=0;i<2;i++){const b=BELLS[i];if(near(b.f,b.x,b.z,2.4)&&!Object.keys(S.pos).some(k=>!shutIn(k)&&!S.got[k]&&!Object.values(S.hand).includes(k)&&near(...S.pos[k],2.5)))return["घंटी बजाओ",()=>{if(!(b.f?S.A:S.P))say("पहले मंदिर खोलो");else if(G.bc>0)say("घंटी अभी शांत है");else act({k:"bell",i})}]}
if(!S.R&&h=="rkey"&&near(0,4,11))return["कमरे का ताला खोलो",()=>{act({k:"R"});SFX.creak()}];
for(const id in P)if(id!=me&&P[id].tied&&near(P[id].f,P[id].x/C,P[id].z/C,2.4))return["दोस्त की रस्सी खोलो",()=>act({k:"free",id})];
 for(const id in P)if(id!=me&&P[id].down&&near(P[id].f,P[id].x/C,P[id].z/C))return["दबाए रखो, बचाओ: "+P[id].n,()=>act({k:"rev",id}),3];
if(h=="doll"&&(near(0,7,1,3.5)||(S.A&&near(1,16,2,3.5))))return["गुड़िया मंदिर पर रखो",()=>{act({k:"use"});SFX.chime();say("छोटी चुड़ैल शांत हो गई...")}];
 if((h=="fuse"||h=="oil")&&near(0,15,5,4.5))return[nm+" जनरेटर में लगाओ",()=>{act({k:"use"});SFX.spark()}];
if(["cutter","master","amulet","lamp","gangajal","sindoor","doll"].includes(h)&&near(0,7,13,4))return["गेट पर लगाओ: "+nm,()=>{act({k:"use"});SFX.chime()}];
const ci=CONT.findIndex((c,i)=>c[3]!=1&&!S.contOpen[i]&&near(c[0],c[1],c[2],2.4)&&face(c[1],c[2]));if(ci>=0)return[["दराज","अलमारी","संदूक"][CONT[ci][3]]+" खोलो",()=>{act({k:"cont",i:ci});SFX.creak();say(Object.keys(S.box).some(k=>boxOf(k)==ci&&!S.got[k])?"अंदर कुछ रखा है!":"खाली है... बस धूल और जाले")}];
 for(const k in S.pos){const[f,x,z]=S.pos[k];if(shutIn(k)||S.got[k]||Object.values(S.hand).includes(k)||!near(f,x,z,2.5))continue;
if(!isCarry(k))return[INFO[k][0]+" उठाओ",()=>{act({k:"get",i:k});SFX.chime();if(k=="patal")say("पाताल चाबी मिल गई! इससे सांकल खुलेगी।");else modal(INFO[k][0],DIARY[k.slice(1)](S.codes))}];
return[L.held?"पहले हाथ वाली चीज़ रखो या इस्तेमाल करो!":(k=="master"?"संदूक से तांबे की चाबी निकालो":INFO[k][0]+" उठाओ")+(h?" (अभी वाली नीचे रहेगी)":""),()=>{if(L.held)return say("पहले हाथ वाली चीज़ रखो या इस्तेमाल करो!");act({k:"pick",i:k});SFX.chime()}]}
if(!S.power&&near(0,15,5,4.5))return S.got.fuse&&S.got.oil?["जनरेटर चालू करो",()=>{act({k:"power"});SFX.spark()}]:["जनरेटर को चाहिए: "+(S.got.fuse?"":"फ्यूज़ ")+(S.got.oil?"":"तेल"),()=>say("जनरेटर को चाहिए: "+(S.got.fuse?"":"फ्यूज़ ")+(S.got.oil?"":"तेल"))];
const tl=h=="crowbar"||h=="axe";
for(const[f,x,z]of WEAK){const w=f+","+x+","+z;if(!S.br[w]&&near(f,x,z)&&face(x,z))return[tl?"कमज़ोर दीवार तोड़ो ("+(S.hits?.[w]||0)+"/3)":"हाथ में हथौड़ा या कुल्हाड़ी लाओ",()=>{if(tl&&sw<=0){sw=.35;act({k:"br",w,c:{f,y:1.2+R()*.6,...wallFace(x*C,z*C)}})}else if(!tl)say("हाथ में हथौड़ा या कुल्हाड़ी लाओ")}]}
if(!L.held)for(const i in S.th){const q=S.th[i];if(q&&near(...q,2))return[+i[1]%2?"मिट्टी का मटका उठाओ":"पीतल का लोटा उठाओ",()=>{if(h)return say("पहले हाथ वाली चीज़ रखो या इस्तेमाल करो!");L.held=i;act({k:"take",i});SFX.chime()}]}
if(!S.P&&near(0,6,2))return[tl?"तख्ते तोड़ो ("+(S.hits?.P||0)+"/3)":"हाथ में हथौड़ा या कुल्हाड़ी लाओ",()=>{if(tl&&sw<=0){sw=.35;smash();act({k:"P",c:{f:0,x:21,z:12+(L.z>12?.3:-.3),ry:L.z>12?0:Math.PI,y:1.5}})}else if(!tl)say("हाथ में हथौड़ा या कुल्हाड़ी लाओ")}];
if(!S.B&&near(1,4,11))return[h=="old"?"छत खोलो":"हाथ में पुरानी चाबी लाओ",()=>{if(h=="old"){act({k:"B"});SFX.creak()}else say("हाथ में पुरानी चाबी लाओ")}];
for(const[d,f,x,z,n]of[["L",1,4,7,"लाइब्रेरी"],["A",1,10,9,"अटारी"],["V",0,13,2,"वोल्ट"]])if(!S[d]&&near(f,x,z))return[n+" का कोड डालो",()=>keypad(d)];
if(near(1,7,1))return["दीवार पढ़ो",()=>say("अटारी कोड: "+S.codes.A)];
const dk=doorKey();if(dk)return[shut(dk)?"दरवाज़ा खोलो":"दरवाज़ा बंद करो",()=>{act({k:"door",d:dk});SFX.creak()}];
 const hd=SPOTH.filter(q=>near(q[0],q[1],q[2],2)).sort((a,b)=>Math.hypot(L.x-a[1]*C,L.z-a[2]*C)-Math.hypot(L.x-b[1]*C,L.z-b[2]*C))[0];if(hd){if(hd[3])return["नीचे छुपो",()=>enter(hd)];
const i=SPOTH.indexOf(hd),cup=()=>{act({k:"cup",i});SFX.creak()},hide=["छुपो (Hide)",()=>enter(hd)],o=S.sp?.[i],t=o?hide:["अलमारी खोलो",cup];
t.alt=o?["अलमारी बंद करो",cup]:hide;return t}
 if(near(0,7,13))return ready()?["गेट धीरे खोलने को दबाए रखो",()=>act({k:"gate"}),5]:["गेट बंद है · मुहर "+seals()+"/9",()=>say("गेट: पहले सारे टास्क पूरे करो")];
}
function press(){if(!playing)return;if(L.hid&&!cine)return unhide();const m=P?.[me];if(cine||!m||m.down||m.dead||performance.now()-exitAt<400)return;if(L.tied)return untie();const t=target();if(!t)swing();ih=true;hold=0;if(t&&!t[2])t[1]()}
function press2(){const m=P?.[me];if(!playing||cine||L.hid||L.tied||!m||m.down||m.dead||performance.now()-exitAt<400)return;target()?.alt?.[1]()}
function release(){const t=playing&&target();if(ih&&t&&t[2]==5&&hold>.3&&!S.end){act({k:"noise"});SFX.creak();say("गेट खड़का! चुड़ैल ने सुन लिया।")}ih=false;hold=0}
/* ---------- CONTROLS ---------- */
const tap=(id,d,u)=>{$(id).onpointerdown=e=>{e.preventDefault();try{$(id).setPointerCapture(e.pointerId)}catch(x){}d()};$(id).onpointerup=$(id).onpointercancel=u||null};
tap("bi",press,release);
tap("b2",press2);
{const u=document.getElementById("untie");let last=0,pd=-1e4;const go=()=>{const n=performance.now();if(n-last<80)return;last=n;if(playing&&L.tied>0)untie()};u.onpointerdown=e=>{e.preventDefault();pd=performance.now();go()};u.onpointerup=u.onpointercancel=()=>{pd=performance.now()};u.onclick=()=>{if(performance.now()-pd>600)go()}}
tap("bt",throwIt);
tap("bc",()=>{L.cr^=1;$("bc").classList.toggle("on",!!L.cr)});
function stick(e){const r=$("joy").getBoundingClientRect();let[x,y]=local(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);const k=45*(CTL.joy?.s||1);x/=k;y/=k;const d=Math.max(1,Math.hypot(x,y));joy=[x/d,y/d];$("knob").style.transform=`translate(${joy[0]*35}px,${joy[1]*35}px)`}
const unstick=()=>{joy=[0,0];$("knob").style.transform=""};
$("joy").onpointerdown=e=>{$("joy").setPointerCapture(e.pointerId);stick(e)};
$("joy").onpointermove=e=>{if($("joy").hasPointerCapture(e.pointerId))stick(e)};
$("joy").onpointerup=$("joy").onpointercancel=unstick;
const look=(dx,dy,s)=>{L.yaw-=dx*s;L.pitch=Math.max(-1.2,Math.min(1.2,L.pitch-dy*s))};
let lp;
$("look").onpointerdown=e=>{lp=[e.clientX,e.clientY,e.pointerId];try{$("look").setPointerCapture(e.pointerId)}catch(x){}if(e.pointerType=="mouse"&&canLock())ren.domElement.requestPointerLock?.()};
$("look").onpointermove=e=>{if(lp&&lp[2]==e.pointerId&&!document.pointerLockElement){look(...local(e.clientX-lp[0],e.clientY-lp[1]),.006);lp=[e.clientX,e.clientY,e.pointerId]}};
$("look").onpointerup=$("look").onpointercancel=e=>{if(lp&&lp[2]==e.pointerId)lp=null};
window.PCF={sens:1,inv:0,touch:0,compact:0};
addEventListener("mousemove",e=>{if(document.pointerLockElement)look(e.movementX,e.movementY*(PCF.inv?-1:1),.0025*PCF.sens)});
ren.domElement.onclick=()=>canLock()&&ren.domElement.requestPointerLock?.();
{lathe([[0,0],[.12,0],[.1,.04],[.2,.14],[.19,.24],[.08,.34],[.055,.44],[.09,.48],[0,.53]],flask,0,.7,0,BR2);[-1,1].forEach(i=>loop_(flask,i*.14,1.02,0,.07,BR2));const h=new T.Mesh(new T.SphereGeometry(.34,12,10),new T.MeshBasicMaterial({color:0xffcc55,transparent:true,opacity:.25,depthWrite:false}));h.position.y=.95;flask.add(h)}
scene.add(flask);
const gold=new T.PointLight(0xffc030,0,7);
scene.add(gold);
const drops=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0x9fe8ff,size:.09,transparent:true}));
drops.frustumCulled=false;
drops.visible=false;
scene.add(drops);
let dv=[],dtm=0,wasS=0,bn=0,hint=null;
const HB=document.getElementById("holy");
HB.onpointerdown=()=>{if(!playing||!(S.holy>0)||P[me].down||P[me].dead||L.hid)return;act({k:"holy"});noise(.5,3500,.5);const y=L.f*H+1.3,a=new Float32Array(240);dv=[];for(let i=0;i<80;i++){a.set([L.x,y,L.z],i*3);const q=L.yaw+(R()-.5)*.7,v=4+R()*4;dv.push([-Math.sin(q)*v,R()*2,-Math.cos(q)*v])}drops.geometry.setAttribute("position",new T.BufferAttribute(a,3));dtm=.9;drops.visible=true};
let hb=0,lit=0;
function powerFx(){if(!S.power)lit=0;else if(!lit){lit=1;SFX.chime();say("⚡ बिजली आ गई! हवेली रोशन हो गई।")}}
const altar=new T.Group();
altar.position.set(PROP_ANCHORS.altar[0]*C,0,PROP_ANCHORS.altar[1]*C);
floors[1].add(altar);
{const o=new T.Mesh(new T.CylinderGeometry(.35,.5,.6,16),M.brass);o.position.y=.3;altar.add(o)}
function xtra(dt){powerFx();twinkle();if(G.st=="chase"&&!P[me]?.witch&&G.f==L.f&&!cine&&Math.hypot(G.x-L.x,G.z-L.z)<6&&(hb-=dt)<0){hb=.4;SFX.beat();SFX.beat()}if((hb-=dt)<0&&L.sp&&!L.hid&&!cine&&!P[me]?.witch&&G.f==L.f&&Math.hypot(G.x-L.x,G.z-L.z)<DF().hr){hb=.45;SFX.beat();SFX.step()}const open=S.holy===undefined&&task()[0]>4;flask.visible=open&&S.hp[0]==L.f;if(open){flask.position.set(S.hp[1]*C,S.hp[0]*H,S.hp[2]*C);if(hint!=S){hint=S;say("पवित्र गंगाजल प्रकट हुआ: "+(S.hp[0]?"पहली मंज़िल":"ग्राउंड फ्लोर"))}}
const show=S.holy>0&&(S.hb==me||!P[S.hb]);HB.style.display=show?"block":"none";if(show){const t="गंगाजल छिड़को ("+S.holy+")";if(HB._k!=t+LANG){HB._k=t+LANG;HB.textContent=t}}
const st=G.stun>0?1:0;gold.intensity=st*3;gold.position.set(G.x,G.f*H+1.8,G.z+.5);if(st&&!wasS){SFX.shriek();noise(1.2,5000,.5);say("चुड़ैल 10 सेकंड के लिए जम गई! भागो!")}wasS=st;
if((G.bn||0)>bn){[130,196,262,392].forEach(f=>tone(f,3,.2));say("घंटी गूँजी! चुड़ैल दूसरी मंज़िल की ओर भागी")}bn=G.bn||0;
if(dtm>0){dtm-=dt;const p=drops.geometry.attributes.position;dv.forEach((v,i)=>{v[1]-=6*dt;p.setXYZ(i,p.getX(i)+v[0]*dt,p.getY(i)+v[1]*dt,p.getZ(i)+v[2]*dt)});p.needsUpdate=true;drops.visible=dtm>0}}
/* ---------- 4-DAY STORY ---------- */
let prop=null,sc={};
const clearProp=()=>{if(prop)scene.remove(prop);prop=null};
function walk(z,t,moving){CREW.children.forEach((g,i)=>{const u=g.userData,w=moving?Math.sin(t*6+i*1.7)*.55:0;g.position.set(21+u.x,Math.abs(w)*.08,z+u.o);u.leg[0].rotation.x=w;u.leg[1].rotation.x=-w;u.arm[0].rotation.x=-w*.8;u.arm[1].rotation.x=i?w*.8:1.3})}
let SELF=null;
const C3={t:0,y:0,p:0,k:0,h:.45,oy:0,op:0,hold:null};
function draw3(m,dt){if(L.camMode!="tpp"||cine||L.tied||m.tied||L.hid||L.stage||m.down||m.dead){C3.t=0;return ren.render(scene,cam)}
if(!SELF){SELF=coHuman(Math.max(0,Object.keys(P).indexOf(me)),m.n);scene.add(SELF.g);SELF.g.children.forEach(c=>{if(c.isSprite)c.visible=false})}
const damp=(a,b,r)=>a+(b-a)*(1-Math.exp(-r*dt)),turn=(a,b,r)=>damp(a,a+Math.atan2(Math.sin(b-a),Math.cos(b-a)),r);
const fresh=performance.now()-C3.t>250;C3.t=performance.now();
if(!C3.hold){C3.oy=turn(C3.oy,0,8);C3.op=damp(C3.op,0,8)}
const yaw=L.yaw+C3.oy,pitch=Math.max(-1,Math.min(1,L.pitch+C3.op));
if(fresh){C3.y=yaw;C3.p=pitch;C3.k=0}
C3.y=turn(C3.y,yaw,16);C3.p=damp(C3.p,pitch,16);C3.h=damp(C3.h,Math.max(-.6,Math.min(1.2,.45-C3.p*1.6)),10);
const p0=cam.position.clone(),r0=cam.rotation.clone(),ox=Math.sin(C3.y)*2.5,oz=Math.cos(C3.y)*2.5;
const reach=r=>{let k=0;for(let i=1;i<=40;i++){const q=i/40;if(!free(L.f,p0.x+ox*q,p0.z+oz*q,r))break;k=q}return k};
const soft=reach(.32),hard=reach(.14);C3.k=Math.min(hard,damp(C3.k,soft,soft<C3.k?14:4));const k=C3.k;
cam.position.set(p0.x+ox*k,Math.min(p0.y+C3.h*k+(1-k)*.55*Math.min(1,Math.abs(C3.oy)),(L.y??L.f*H)+H-.25),p0.z+oz*k);cam.rotation.set(C3.p-.12*k-(1-k)*.5*Math.min(1,Math.abs(C3.oy)),C3.y,0);
SELF.g.position.set(L.x,L.y??L.f*H,L.z);SELF.g.rotation.set(0,L.yaw,0);coPose(SELF,{x:L.x,z:L.z,sp:L.sp,cr:L.cr},S.hand[me]||"",dt);SELF.g.visible=k>.18&&!m.witch;const gh=m.witch&&k>.18;if(gh){ghost.visible=true;ghost.position.set(L.x,L.y??L.f*H,L.z);ghost.rotation.set(0,L.yaw+Math.PI,0);ghost.scale.setScalar(.95)}
const hide=cam.children.filter(c=>c.visible&&!c.isLight);hide.forEach(c=>c.visible=false);ren.render(scene,cam);if(gh)ghost.visible=false;
hide.forEach(c=>c.visible=true);cam.position.copy(p0);cam.rotation.copy(r0)}
const gT=new T.Vector3,gV=new T.Vector3,camDir=new T.Vector3;
function loop(t){requestAnimationFrame(loop);try{tick(t)}catch(e){if(!loop.err){loop.err=1;console.error(e)}try{ren.render(scene,cam)}catch(x){}}}
function tick(t){EXT.visible=false;if(SELF)SELF.g.visible=false;if(hand)hand.visible=false;{const e=document.getElementById("eye");if(e){e.hidden=!(playing&&L.camMode=="tpp"&&!cine&&!L.tied&&!L.hid&&!L.stage);if(e.hidden)C3.hold=null}}const dt=Math.min(.05,(t-last)/1000);last=t;const s=t/1000;
{gT.set(G.x,G.y??G.f*H,G.z);if(!playing||gV.distanceTo(gT)>8)gV.copy(gT);else gV.lerp(gT,1-Math.exp(-(host?30:12)*dt))}ghost.position.set(gV.x,gV.y+Math.sin(s*3)*.15,gV.z);ghost.rotation.x=0;{const a=(G.ry||0)-(loop.ry||0);loop.ry=(loop.ry||0)+Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*9)}ghost.rotation.y=loop.ry;
const lunge=loop.lg=(loop.lg||0)+((G.st=="chase"?1:0)-(loop.lg||0))*Math.min(1,dt*5);body.rotation.x=lunge*(.35+Math.sin(gph*2)*.08);body.position.z=lunge*Math.max(0,Math.sin(gph*1.5))*.3;body.rotation.z=Math.sin(gph)*.06;arms.forEach((a,i)=>a.rotation.x=lunge*(-1.5+Math.sin(gph*2+i*3)*.25)+(1-lunge)*Math.sin(gph+i*3.14)*.4);smoke.rotation.y=s*.8;const hd=body.children.find(o=>o.type=="Group"&&!arms.includes(o));if(hd)hd.rotation.set(R()<.05?R()-.5:0,R()<.05?R()-.5:0,.22+(R()<.08?R()-.5:0));smoke.position.y=Math.sin(s*2)*.2;pose(dt,s);if(G.st=="chase"&&!CL.st&&!cine&&G.f==L.f){const a=Math.atan2(L.x-G.x,L.z-G.z)-loop.ry;headG.rotation.y=Math.max(-1,Math.min(1,Math.atan2(Math.sin(a),Math.cos(a))))}body.scale.z=1+Math.sin(s*2.1)*.025;{const p=body.getObjectByName("pallu");if(p)p.rotation.z=Math.sin(s*2.4)*.035}if(!cine)kidDraw(dt,s);
if(!playing&&LB.on)return LB.draw(s);if(playing&&(!S||!P[me]))return;if(!playing){floors.forEach((g,i)=>g.visible=!i);bulbs.forEach(b=>b.intensity=R()<.93?.9:.1);G.f=0;G.x=25+Math.sin(s*.4)*9;G.z=19.5;G.ry=Math.cos(s*.4)>0?1.57:-1.57;
cam.position.set(25+Math.sin(s*.15)*8,3,23);cam.lookAt(ghost.position.x,1.8+ghost.position.y*.25,ghost.position.z);cineL.intensity=0;return ren.render(scene,cam)}
const m=P[me];if(!m)return;
if(m.caught){m.caught=0;if(cine<4)startCatch(m)}
if(loop.hid&&!L.hid)unclip(L,.35);loop.hid=L.hid;syncHide();if((m.pull||0)!=pulled){pulled=m.pull||0;if(L.hid&&!cine){cine=3;cineT=1.6;smash();SFX.shriek()}}
if(S.end=="win"&&!L.won){if((L.gw=(L.gw||0)+dt)<2){if(!L.gs){L.gs=1;SFX.creak()}gateUp();floors.forEach((g,i)=>g.visible=!i);cineL.intensity=1;cam.position.set(21,1.9,32);cineL.position.copy(cam.position);cam.lookAt(21,1.6,39);if(hand)hand.visible=false;$("hud").style.display="none";$("dark").style.opacity=0;return ren.render(scene,cam)}L.won=1;startOutro()}
if(cine>=4){scenes(dt,s,m);cineL.intensity=0;ren.toneMappingExposure=1.45;return ren.render(scene,cam)}
if(cine==3){ghost.scale.setScalar(.9);cineT-=dt;const u=L.hid;if(u){const k=Math.min(1,(1.6-cineT)/.25),pull=Math.max(0,.9-cineT)*.7,yw=u[4],fx=Math.sin(yw),fz=Math.cos(yw),x=u[1]*C,z=u[2]*C;doorsIn.forEach(([d,i])=>d.rotation.y=i*k*2);if(u[3])hbox.children[hbox.children.length-3].visible=false;
ghost.visible=true;ghost.position.set(x+fx*1.5,L.f*H-(u[3]?1.35:.1),z+fz*1.5);ghost.rotation.y=yw+Math.PI;cam.position.set(x+fx*pull+(R()-.5)*.08,L.f*H+(u[3]?.3:1.55)+(R()-.5)*.08,z+fz*pull);cam.rotation.set(0,yw+Math.PI,(R()-.5)*.15);$("vig").style.opacity=.8}
if(cineT<=0){cine=0;release0();L.pitch=0;exitAt=hideAt=performance.now();$("vig").style.opacity=0}else if(host&&mode!="solo"){ai(dt);if((sync+=dt)>.1){sync=0;send({t:"s",S,P,G})}}return ren.render(scene,cam)}
if(cine){cineT-=dt;if(cine==2){const d=.9+Math.max(0,cineT-1.5);cam.rotation.set(0,L.yaw,0);cam.position.set(L.x+(R()-.5)*.2,L.f*H+1.7+(R()-.5)*.2,L.z);ghost.visible=true;ghost.position.set(L.x-Math.sin(L.yaw)*d,L.f*H-1.7,L.z-Math.cos(L.yaw)*d);ghost.rotation.y=L.yaw;$("vig").style.opacity=R()<.5?1:.4}
if(cineT<=0){if(cine==2)m.dead=1;$("fade").style.display="none";cine=0}else return ren.render(scene,cam)}
if(m.down&&!wasDown){closePad();SFX.shriek();L.f=m.f;L.x=m.x;L.z=m.z;L.hid=null;lp=null;seenN=m.n2}if(m.down&&!wasDown&&mode!="solo"){flash("#500",1);later(()=>flash("",0),700)}wasDown=m.down;if(mode!="solo"){const n2=m.n2||0,nd=S.day!==loop.day;
if(nd&&loop.day&&S.day>loop.day){closePad();release0();clearProp();ropes.clear();HND.length=ROPE.length=LOOSE.length=0;resetCutsceneState();wasDown=0;pulled=0;coPlaced=false;Object.assign(L,{tied:0,stage:"",drop:0,doom:0,cr:0,held:null,pitch:0,v:0,yaw:0});snapL(m);$("bc").classList.remove("on");$("fade").textContent="";$("hud").style.display="block";flash("#000",1);later(()=>flash("",0),900);say("🌙 दिन "+S.day+"/4 शुरू");coDay();coStory()}
else if(loop.n2!==undefined&&n2!==loop.n2)snapL(m);
loop.n2=n2;loop.day=S.day}
if(S.end||(m.dead&&mode=="solo")){if(!over){over=true;closePad();window.speechSynthesis?.cancel();if(S.end!="win")SFX.shriek();document.exitPointerLock?.();$("menu").style.display="flex";$("menu").innerHTML=`<h1>${m.witch?(S.end=="win"?(S.duoSubMode=="vs"?"सर्वाइवर बच निकला!":"दोनों बच निकले!"):"चुड़ैल जीत गई!"):S.end=="win"?"आप रात की हवेली से बच निकले!<small>लेवल 1 पूरा हुआ | लेवल 2 जल्द आ रहा है...</small>":mode=="solo"?L.endMsg||"चौथे दिन चुड़ैल ने आपकी बलि दे दी!":"हवेली ने आपको रख लिया"}</h1><button onclick="location.reload()">फिर से खेलें</button>`;$("hud").style.display="none"}
if(mode=="solo"||!host)return ren.render(scene,cam)}
let mx=joy[0]+(keys.KeyD||0)-(keys.KeyA||0),mz=joy[1]+(keys.KeyS||0)-(keys.KeyW||0);const len=Math.max(1,Math.hypot(mx,mz));mx/=len;mz/=len;
const moving=!L.tied&&!m.tied&&!(m.hold>0)&&!m.down&&!m.dead&&!L.hid&&!(m.witch&&G.stun>0)&&!S.banner&&Math.hypot(mx,mz)>.1;L.sp=moving&&!L.cr&&(joy[1]<-.78||keys.ShiftLeft)?1:0;$("joy").classList.toggle("run",!!L.sp);
if(!moving){L.v=0;const k=Math.exp(-14*dt);L.vx=(L.vx||0)*k;L.vz=(L.vz||0)*k;if(!L.hid&&!L.tied&&!m.tied&&!m.down&&!m.dead&&!S.banner&&Math.hypot(L.vx,L.vz)>.05)move(L,L.vx*dt,L.vz*dt);else L.vx=L.vz=0}if(moving){const base=L.cr?1.7:3.2,goal=L.sp?5.2:base;L.v=Math.max(base,(L.v||base)+(goal-(L.v||base))*(1-Math.exp(-7*dt)));const v=L.v*dt*(m.witch?(S.lg>0?2.2:S.sb>0?1.8:1):1),c=Math.cos(L.yaw),n=Math.sin(L.yaw);const q=1-Math.exp(-14*dt),d=dt||.001;L.vx=(L.vx||0)+((mx*c+mz*n)*v/d-(L.vx||0))*q;L.vz=(L.vz||0)+((mz*c-mx*n)*v/d-(L.vz||0))*q;move(L,L.vx*dt,L.vz*dt);
if((step+=v)>(L.cr?2.5:1.8)){step=0;SFX.step()}}
{const s=flightAt(L.f,L.x,L.z);if(s){const k=Math.max(0,Math.min(1,(L.z-s.a)/(s.b-s.a)));L.y=(s.lo+k)*H;if(k>.55)L.f=s.lo+1;else if(k<.45)L.f=s.lo}else L.y=L.f*H}

syncHide();const hu=L.hid&&L.hid[3];
if(L.hid){const base=L.hid[4]+Math.PI,d=Math.atan2(Math.sin(L.yaw-base),Math.cos(L.yaw-base)),lim=hu?.55:.8;L.yaw=base+Math.max(-lim,Math.min(lim,d));L.pitch=Math.max(-.3,Math.min(hu?.15:.4,L.pitch))}
const hy=L.hid?(hu?.28:1.55):m.down?.4:L.cr?1:m.witch?1.95:1.7,cx=L.hid?L.hid[1]*C:L.x,cz=L.hid?L.hid[2]*C:L.z;
cam.position.set(cx,(L.hid?L.f*H:L.y)+hy+(!L.hid&&flightAt(L.f,L.x,L.z)?.025*Math.sin((L.z-30)*Math.PI*12/5)**2:0),cz);cam.rotation.set(L.pitch,L.yaw,0);
$("bi").classList.toggle("exit",!!L.hid);$("bt").style.display=S.hand[me]||L.held?"":"none";
$("untie").style.display=L.tied?"block":"none";if(L.tied||m.tied)cam.position.y=L.f*H+1.25;

hands(dt,s);intro(dt,s);
const dir=cam.getWorldDirection(camDir);cineL.position.copy(cam.position);cineL.position.copy(cam.position);cineL.intensity=L.tied?1:0;
if(!m.down){Object.assign(m,{y:L.y,f:L.f,x:L.x,z:L.z,yaw:L.yaw,hid:L.hid?1:0,cr:L.cr,sp:L.sp})}
if(host&&!S.end&&!(mode=="solo"&&L.tied)){ai(dt);if(!G.climb)unclip(G,.3);kidAI(dt);if(S.kid&&S.kid.f>=0&&S.kid.x!=null)unclip(S.kid,.25)}
if((sync+=dt)>.1){sync=0;if(host)send(netSnap("s"));else if(!m.down)send({t:"p",n2:m.n2||0,v:{y:m.y,f:m.f,x:m.x,z:m.z,yaw:m.yaw,fl:0,hid:m.hid,cr:m.cr,sp:m.sp}})}
for(const id in others)if(!P[id]){const o=others[id];trash(o.g);scene.remove(o.l,o.l.target);o.l.dispose?.();delete others[id];const a=vcAud[id];if(a){a.pause();a.srcObject=null;delete vcAud[id]}}
for(const id in P){if(id==me)continue;const p=P[id],o=others[id]||avatar(id),y=p.y??p.f*H;o.g.visible=!p.witch&&!p.dead&&!p.hid&&p.f==L.f;{const q=o.g.position;if(q.y!==y||Math.hypot(p.x-q.x,p.z-q.z)>5)q.set(p.x,y,p.z);else{const k=1-Math.exp(-18*dt);q.x+=(p.x-q.x)*k;q.z+=(p.z-q.z)*k}}o.g.rotation.set(p.down?-1.4:0,p.yaw,0);coPose(o,p,S.hand[id]||"",dt);}
mood(dt);ren.toneMappingExposure=(.95+.1*Math.max(0,Math.min(1,L.y/H-1)))*(L.tied||m.tied?1.35:1);L.nearShaft=L.nearShaft?L.x>30&&L.z>15:L.x>33&&L.z>18;floors.forEach((g,i)=>g.visible=i==L.f||(L.nearShaft&&Math.abs(i-L.f)<2));EXT.visible=L.f<2||L.nearShaft;redL.position.set(G.x,G.f*H+3.4,G.z+.3);redL.intensity=G.f==L.f?1.6:0;
wallFx(dt);lampFx(s);ambient(s);for(const k in walls){walls[k].visible=!S.br[k];if(S.br[k]&&!broke[k]){broke[k]=1;burst(...k.split(",").map(Number))}}
for(let i=debris.length;i--;){const q=debris[i];q.v[1]-=12*dt;["x","y","z"].forEach((a,j)=>q.d.position[a]+=q.v[j]*dt);if(q.d.position.y<q.y){q.d.position.y=q.y;q.v=[0,0,0]}if((q.t-=dt)<0){trash(q.d);debris.splice(i,1)}}
for(const k in thr){const q=S.th[k];thr[k].visible=!!q&&q[0]==L.f;if(q)thr[k].position.set(q[1]*C,q[0]*H+thr[k].userData.off,q[2]*C)}
const[af,ax,az]=aim();const[bx0,bz0]=secret(ax,az,af)?hintAt(af,ax,az).mark:[ax,az];beacon.visible=af==L.f;beacon.position.set(bx0*C,af*H+.09,bz0*C);beacon.rotation.y=s;ghost.visible=!m.witch&&(G.f==L.f||!!G.climb&&Math.hypot(L.x-G.x,L.z-G.z)<18);if(G.climb)CL.st=CL.b=0;
const dim=G.bo>0&&G.f==L.f&&!L.tied&&!cine;if(dim&&!loop.dim){noise(.3,200,.12);say("अँधेरा... कुछ मत छुओ।")}loop.dim=dim;bulbs.forEach(b=>b.intensity=dim?(R()<.05?.4:0):S.power?(R()<.96?1.15:.1):0);amb.intensity=dim?.24:S.power?.8:.72;
for(const k in items){const m=items[k],q=S.pos[k];m.visible=!S.got[k]&&!Object.values(S.hand).includes(k)&&q[0]==L.f&&!shutIn(k);const b=boxOf(k),c=CONT[b],l=!moved(k)&&m.userData.lean;
if(b>=0){const fw=[.4,.15,0][c[3]];m.position.set(q[1]*C+Math.sin(c[4])*fw,q[0]*H+m.userData.off+[.66,.95,.07][c[3]],q[2]*C+Math.cos(c[4])*fw)}else m.position.set(q[1]*C+(l?l[0]:0),q[0]*H+m.userData.off+(moved(k)||l?0:.7),q[2]*C+(l?l[1]:0))}
coTick(dt);syncCups(dt);CM.forEach((o,i)=>{o.v+=((S.contOpen[i]?1:0)-o.v)*Math.min(1,dt*5);o.anim(o.v)})
const hk=S.hand[me]||L.held||"";if(hk!==handKey){handKey=hk;trash(hand);hand=null;{
const skin=new T.MeshLambertMaterial({color:0xc08b6a}),dark=new T.MeshLambertMaterial({color:0x1c1a18}),slv=new T.MeshLambertMaterial({color:0x2a2630});
const put=(p,geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const fist=(p,x)=>{const f=new T.Group();f.position.x=x;p.add(f);[0,1,2,3].forEach(n=>put(f,new T.TorusGeometry(.036,.012,8,14,4.4),skin,0,-.02-n*.024,0).rotation.set(Math.PI/2,0,-1.2));
put(f,new T.SphereGeometry(.042,12,10),skin,.028,-.055,.025).scale.set(.8,1.25,1);put(f,new T.CylinderGeometry(.012,.015,.07,8),skin,-.012,-.008,.035).rotation.set(0,0,1);
put(f,new T.CylinderGeometry(.035,.045,.16,10),skin,.04,-.11,.1).rotation.x=-1;put(f,new T.CylinderGeometry(.048,.06,.22,10),slv,.055,-.2,.24).rotation.x=-1;return f};
const torchIn=f=>{const t=new T.Group();t.rotation.x=-1.35;f.add(t);put(t,new T.CylinderGeometry(.024,.022,.17,12),dark,0,.01,0);put(t,new T.CylinderGeometry(.04,.027,.045,12),dark,0,.115,0)};
if(hk){hand=new T.Group();const o=model(hk);o.scale.setScalar(.6);hand.add(o);fist(hand,0);cam.add(hand)}}}
sw=Math.max(0,sw-dt);(items.lamp?.children||[]).concat(hk=="lamp"&&hand?hand.children[0]?.children||[]:[]).forEach(o=>{if(o.name=="flame")o.scale.set(1,.8+R()*.45,1)});
if(hand){hand.rotation.set(-Math.sin(sw/.35*3.14)*1.3,0,Math.sin(sw/.35*3.14)*.5);hand.visible=!L.hid&&!m.down;hand.position.set(.26+(moving?Math.sin(s*5)*.012:0),-.24+(moving?Math.abs(Math.sin(s*9))*.025:0),-.6)}
genUp(s);
xtra(dt);for(const k of LOCK)if(k!="G")doors[k].visible=!S[k];gateUp();if((S.creak||0)!=(loop.ck||0)){if(S.creak>(loop.ck||0)&&G.f==L.f&&Math.hypot(G.x-L.x,G.z-L.z)<20)SFX.creak();loop.ck=S.creak||0}
for(const k in S.got)if(!done[k]){done[k]=1;if(k[0]!="b")say(INFO[k][0]+" ✔")}
const d=!m.witch&&G.f==L.f?Math.hypot(G.x-L.x,G.z-L.z):99;const far=m.witch?99:Math.hypot(G.x-L.x,G.z-L.z)+(G.f==L.f?0:6),ch=G.st=="chase"&&G.f==L.f;if(ch&&!loop.ch)dcd=0;loop.ch=ch;if((dcd-=dt)<0&&far<8){speak(ch,far);dcd=ch?5:9+R()*4}$("vig").style.opacity=L.tied?0:m.witch?.35:Math.max(0,1-d/12);scene.fog.density=L.tied?.008:.03-.018*Math.max(0,Math.min(1,L.y/H-1));const bolt=R()<.004||(S.ritual&&!loop.rit);if(S.ritual&&!loop.rit){loop.rit=1;loop.fl=.8;for(let i=0;i<5;i++)later(()=>tone(520,1.2,.5,"triangle",500),i*400);smash()}if(!S.ritual)loop.rit=0;if(bolt&&L.f==2)loop.fl=Math.max(loop.fl||0,.15);loop.fl=Math.max(0,(loop.fl||0)-dt);scene.background.set(L.f==2?(loop.fl?0x9aa8e0:0x0a1230):0x0b0d14);if(L.f==2){amb.intensity=loop.fl?2:dim?.35:1;clouds.forEach(c=>{c.position.x=(c.position.x+dt)%70})}if(L.tied)amb.intensity=1.15;if(d<12&&(beat-=dt)<0){SFX.beat();beat=.35+d/14}
if(d<5&&!near0){shk=1;SFX.shriek()}near0=d<7&&(near0||d<5)?1:0;
if(d<16&&(wh-=dt)<0){wh=3+R()*5;for(let i=0;i<6;i++)later(()=>noise(.18,1400+R()*2200,.09),i*(110+R()*60))}
$("dark").style.opacity=dim&&G.bo>2.9?(R()<.5?.7:0):!L.tied&&d<14&&R()<.02?.5:0;if(dim){if(s-(loop.hb||0)>.75){loop.hb=s;tone(46,.28,.6,"sine",30);later(()=>tone(40,.22,.4,"sine",28),180);if(R()<.4)noise(1.1,1500+R()*900,.07)}$("vig").style.opacity=.85}else if(loop.vd)$("vig").style.opacity="";loop.vd=dim;shk=Math.max(0,shk-dt*1.2);const q=L.tied?shk*.04:shk*.3+(d<5?.035:0);cam.position.x+=(R()-.5)*q;cam.position.y+=(R()-.5)*q;
const tg=!m.down&&!m.dead&&target();if(ih&&tg&&tg[2]){if((hold+=dt)>=tg[2]){tg[1]();ih=false;hold=0}}
const k=x=>S.got[x]?"✔":"✘";
const[no,head,info]=task();
{const t=tg?tg[0]:"",w=["बाहर निकलो","छुपो","दरवाज़ा खोलो","खोलो","बंद करो","उठाओ","तोड़ो","चालू करो","लगाओ"].find(x=>t.includes(x)),n=t.includes("दरवाज़ा बंद")?"बंद करो":w||"इस्तेमाल",b=$("bi");if(b._k!==n){b._k=n;b.textContent=n}b.style.opacity=tg?1:.45;const q=$("b2"),x=!L.hid&&tg?.alt;q.style.display=x?"block":"none";if(x&&q._k!==x[0]){q._k=x[0];q.textContent=x[0]}}
 $("tip").textContent=tg?tg[0]:L.held?"फेंको दबाकर ध्यान भटकाओ":"";
if(m.down)$("tip").textContent=(mode=="duo"&&!S.w||mode=="group")?"पकड़े गए! दोस्त भस्म लेकर आएगा":"पकड़े गए: "+Math.ceil(m.down)+"s";else if(m.dead)$("tip").textContent="आप बाहर हो गए, अब देखिए";else if(tg&&hold)$("tip").textContent=tg[0]+" "+(hold/tg[2]*100|0)+"%";
const rc=capId(),rq=rc&&rc!=me?P[rc]:null,H2=rq?coT("🚨 अपने दोस्तों को जाकर बचाओ!","🚨 Go and rescue your friends!"):head,I2=rq?rq.n+" · "+room(rq.f,rq.x/C,rq.z/C)+coT(" · मंज़िल "," · Floor ")+rq.f:info;loop.hint=H2+" — "+I2;if(capId()&&!cine&&!m.witch){const t=capId()==me?CAPTIVE:RESCUER;$("tip").textContent=$("tip").textContent||t;if(s-(loop.cm||0)>7){loop.cm=s;say(t)}}{const t=(mode=="solo"||S.mode4?"दिन "+S.day+"/4 · ":"")+"टास्क "+(no+1)+"/12 · ✔ "+no+"/12",k=t+H2+I2;if(!m.witch&&k!=loop.o){loop.o=k;const o=$("obj");o.textContent="";for(const[tag,x]of[["u",t],["b",H2],["span",I2]]){const e=document.createElement(tag);e.textContent=x;o.append(e)}}}

if(m.witch){beacon.visible=false;const w=window.witchHud?.(no)||"👹 "+coT("आप चुड़ैल हैं · दिन ","You are the Witch · Day ")+S.day+"/4"+(G.grace>0?coT(" · रुको "," · wait ")+Math.ceil(G.grace)+"s":coT(" · पकड़ो!"," · catch!"));loop.hint=w;if($("obj").textContent!==w)$("obj").textContent=w}
if(mapOn&&(mapT+=dt)>.2){mapT=0;drawMap()}
draw3(m,dt)}
const coBegin=begin;
begin=function(){L.hid=null;lp=null;LB.on=false;coPlaced=false;document.getElementById("menu").classList.remove("lb");coBegin();const ch=$("chat");ch.textContent="";if(mode=="solo")return;
snapL(P[me]);Object.assign(L,{yaw:P[me].yaw||0,pitch:0,tied:0,stage:""});unclip(L,.35);G=spawnG();ch.style.display=mode=="group"?"":"none";
if(mode=="group")["मदद करो!","इधर आओ","छुप जाओ!","चाबी मिल गई"].forEach(t=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{const m={t:"c",m:nick+": "+t};host?emit(m):send(m)};ch.append(b)});vcJoin()};
let coPlaced=false,coKid=30;
requestAnimationFrame(loop);
initControlsUI();

/* सातों डायरी पढ़ने पर सच */
let truthSeen=false;
setInterval(()=>{if(truthSeen||!playing||!S||cine||$("pad").style.display=="flex"||![0,1,2,3,4,5,6].every(i=>S.got["d"+i]))return;truthSeen=true;
modal(coT("हवेली का सच","The truth"),coT("दुल्हन का नाम इस हवेली से मिटा दिया गया था। रुद्र ने उसे और उसकी बच्ची को दीवारों के पीछे क़ैद किया और गाँव से कहा कि वह भाग गई।\n\nवह शिकार नहीं, अपनी बच्ची को ढूँढती है। हर आने वाले में उसे रुद्र दिखता है।","The bride's name was erased from this house. Rudra walled her in with her child and told the village she had fled.\n\nShe is not hunting; she is searching for her child. In every visitor she sees Rudra."))},1000);

/* duo.js — Duo (Co-op / VS) के नियम; game.js के बाद लोड होता है। Solo/Group पर असर नहीं */
{
const pair=()=>mode=="duo"||mode=="group", duo=()=>pair()&&S&&P, vals=()=>Object.values(P), hum=()=>vals().filter(p=>!p.witch);
const downId=()=>Object.keys(P).find(i=>P[i].down&&!P[i].dead);
const msg=(hi,en)=>emit({t:"c",m:hi+" / "+en});

/* tied सिर्फ़ Co-op दिन 1 */
const cap0=coCaptive; coCaptive=function(){if(mode=="duo"&&(S.w||(S.day||1)!=1))return;cap0()};
const cd0=coDay; coDay=function(){if(!(mode=="duo"||mode=="group"))return cd0();clearProp();L.tied=0;L.stage="";L.drop=L.doom=0;L.clock=1e9};

/* शुरुआत: game.js का start इसे snapshot भेजने से पहले बुलाता है */
window.duoStart=()=>{if(!pair())return;Object.keys(P).filter(i=>i!=S.w).forEach((i,n)=>P[i].slot=n);Object.assign(S,{catches:0,bhasmaUsedDay:0,drag:null,bo:0});S.locked=!S.w&&vals().some(p=>p.tied)?1:0;S.wc=0;S.banner={k:"day",d:1,t:3.5}};

/* दिन 2-4: हर दिन अलग कमरे [floor,x,z] */
const SP={2:[[0,2,2],[1,15,11]],3:[[2,2,2],[0,15,5]],4:[[1,2,2],[2,15,11]]};
/* host के teleport पर n2 बढ़ाओ: client का L नई जगह पर आता है, पुराने पैकेट रद्द होते हैं */
const warp=(p,o)=>{Object.assign(p,o);p.n2=(p.n2||0)+1};
/* चुनी हुई cell दीवार/दरवाज़े में हो तो पास की खाली जगह */
const safe=(f,x,z)=>{for(let r=0;r<=4;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const X=(x+a*.5)*C,Z=(z+b*.5)*C;if(free(f,X,Z,.45))return{f,x:X,z:Z}}return{f,x:x*C,z:z*C}};
const dr0=dayRule; dayRule=function(all,force){if(!(mode=="duo"||mode=="group"))return dr0(all);if(!host||S.end||S.banner)return;
 if(!force&&!hum().every(p=>p.dead||p.down))return;
 S.drag=null;if(S.day<4){S.banner={k:"end",d:S.day,t:4};return}dr0(all)};
const nextDay_=()=>{const all=vals();dr0(all);if(S.end)return;
 S.catches=0;S.drag=null;S.kid=null;delete G.inactive;
 hum().forEach((p,i)=>{const[f,x,z]=SP[S.day][i%2];Object.assign(p,safe(f,x,z),{tied:0,down:0,hid:null});unclip(p,.35)});
 S.bq=0;S.gone=0};

/* पकड़: घसीटना + गिनती + साथ में पकड़ */
const c0=catch0; catch0=function(p){if(!(mode=="duo"||mode=="group"))return c0(p);if(!host||p.down||p.dead)return;
 const at={f:p.f,x:p.x,z:p.z},near=hum().find(q=>q!==p&&!q.down&&!q.dead&&q.f==p.f&&Math.hypot(q.x-p.x,q.z-p.z)<4);
 c0(p);Object.assign(p,at);if(S.w)S.wc=(S.wc||0)+1;delete G.climb;delete G.y;S.catches=(S.catches||0)+1;
 S.drag={id:Object.keys(P).find(i=>P[i]===p),t:6};
 if(near){c0(near);S.catches=2;msg("दोनों साथ पकड़े गए!","Caught together!");return}
 if(S.w&&S.catches==1&&S.bhasmaUsedDay!=S.day)S.endT=12};

/* 2.5s एक ही जगह अटकी: दरवाज़ा तोड़ो, अगला लक्ष्य चुनो */
const unstuck=dt=>{if(!G.climb)delete G.y;
 if(G.climb||G.bash>0||G.stun>0||G.look>0||G.drag){G._s=null;return}
 const a=G._s;if(!a||a.f!=G.f||Math.hypot(G.x-a.x,G.z-a.z)>1.2){G._s={x:G.x,z:G.z,f:G.f,t:0};return}
 if((a.t+=dt)>2.5){const k=doorAt(G.f,G.x,G.z,1.6);if(k)(S.doorOpen||={})[k]=1;G.goal=G.hunt=null;G.path=[];G.st="patrol";G._s=null}};
const ai1=ai; ai=function(dt){if(!(mode=="duo"||mode=="group")||!S||!G||window.gated)return ai1(dt);
 const b=S.banner;
 if(S.locked){Object.assign(G,{inactive:1,f:0,x:15*C,z:5*C,grace:6,path:[],goal:null,drag:null,hunt:null});delete G.climb;delete G.y}
 if(b){if((b.t-=dt)>0)return;delete S.banner;
  if(b.k=="end")nextDay_();
  if(b.k=="free"){delete G.inactive;Object.assign(G,{grace:6,st:"patrol",path:[],goal:null})}
  return}
 if(S.locked){if(vals().some(p=>p.tied))return;S.locked=0;S.banner={k:"free",t:3};S.bo=(S.bo||0)+1;msg("चुड़ैल आज़ाद हो गई!","The witch is free!");return}
 const d=S.drag,p=d&&P[d.id];
 const roam=()=>{ai1(dt);if(!S.w&&!S.banner)unstuck(dt)};
 if(S.gone>0){S.gone-=dt;G.grace=6;G.path=[];G.goal=null;return}
 if(!d)return roam();
 if(!S.w){if(!p||!p.down||p.dead){S.drag=null;return roam()}
  p.down=60;S.cy=((S.cy||0)+dt)%7;
  if(S.cy<4.5){roam();if(S.drag!==d)return}
  Object.assign(p,{f:G.f,y:G.y??G.f*H,x:G.x-Math.sin(G.ry||0)*1.1,z:G.z-Math.cos(G.ry||0)*1.1});return}
 if(!p||!p.down||p.dead){S.drag=null;return roam()}
 if(S.w){if(Object.keys(P).length==3){p.down=60;d.t=9;S.cy=((S.cy||0)+dt)%7}ai1(dt);if(S.drag!==d)return;const w=P[S.w];if(w)Object.assign(p,{f:w.f,x:w.x+Math.sin(w.yaw)*1.1,z:w.z+Math.cos(w.yaw)*1.1})}
 else{if(!d.path)d.path=path(p.f,p,{x:15*C,z:7*C}).map(q=>({x:q.x,z:q.z}));
  G.f=p.f;G.drag=G.hunt=null;const n=d.path[0];
  if(n){const dx=n.x-G.x,dz=n.z-G.z,l=Math.hypot(dx,dz),s=Math.min(l,1.4*dt);if(l<.2)d.path.shift();else{G.x+=dx/l*s;G.z+=dz/l*s;G.ry=Math.atan2(dx,dz)}
   const k=Math.hypot(G.x-p.x,G.z-p.z);if(k>1.1){p.x+=(G.x-p.x)*(1-1.1/k);p.z+=(G.z-p.z)*(1-1.1/k)}}}
 if((d.t-=dt)<=0){S.drag=null;warp(p,safe(0,15,7));G.grace=8}};

/* भस्म: दिन के 3 रखे हुए टास्क जल जाते हैं */
function burn(){if(!host)return 0;const home=PROP_ANCHORS.items,ks=Object.keys(S.got).filter(k=>S.got[k]&&home[k]&&!["fuse","oil","rkey","patal"].includes(k)).slice(-3);
 for(const k of ks){delete S.got[k];delete S.moved[k];S.pos[k]=structuredClone(home[k])}return ks.length}
const ap0=apply; apply=function(id,e){if(!(mode=="duo"||mode=="group"))return ap0(id,e);if(!host||S.banner)return;const p=P[id],v=downId();
 if(e.k=="rev"&&S.catches>=2)return;
 if(e.k=="bhasma"){if(!p||!v||p.down||p.dead||S.w==id||S.catches!=1||S.bhasmaUsedDay==S.day)return;
  const q=P[v];S.bhasmaUsedDay=S.day;warp(q,{down:0});if(S.w&&P[S.w])warp(P[S.w],safe((q.f+1)%3,15,5));S.drag=null;delete S.endT;const n=burn();
  Object.assign(G,{stun:10,grace:10,goal:null,path:[],st:"patrol",drag:null,hunt:null});if(!S.w)Object.assign(G,{f:(q.f+1)%3,x:15*C,z:5*C});
  S.bo=(S.bo||0)+1;msg("🔥 भस्म! चुड़ैल भागी। "+n+" टास्क भस्म।","Bhasma! "+n+" tasks burned.");return}
 if(e.k=="sur"){if(p&&S.w!=id&&v&&S.catches>=2&&(!p.down||hum().every(h=>h.down))){S.drag=null;dayRule(vals(),1)}return}
 return ap0(id,e)};
const ct0=coTick; coTick=function(dt){if(duo()&&(S.locked||S.banner))coKid=35;ct0(dt)};
const st0=coStory; coStory=function(){if(!(mode=="duo"||mode=="group")||S.w==me)return st0();say(coT("दिन "+S.day+": अलग-अलग कमरे। एक-दूसरे को ढूँढो, टास्क पूरे करो।","Day "+S.day+": separate rooms. Find each other and finish the tasks."))};

/* UI: भस्म, सरेंडर, लाइव मॉनिटर, चुड़ैल का ऊपरी नज़ारा */
const hud=$("hud"),mk=(tag,css)=>{const e=document.createElement(tag);e.style.cssText="position:absolute;z-index:8;display:none;pointer-events:auto;color:#fff;border-radius:12px;"+css;hud.append(e);return e};
const bh=mk("button","left:30%;bottom:110px;padding:12px 18px;background:#8a4b12;border:2px solid #ffd36b"),
 su=mk("button","left:30%;bottom:110px;padding:12px 18px;background:#6b0d12;border:2px solid #fff"),
 tv=mk("button","right:12px;top:200px;padding:8px 12px;background:#200a;border:2px solid #ffd36b"),
 mon=mk("div","left:8px;top:35%;padding:6px 10px;background:#000b;font-size:13px;white-space:pre-line;pointer-events:none");
let top=false,seenBo=0,body=null;
bh.onpointerdown=e=>{e.preventDefault();act({k:"bhasma"})};su.onpointerdown=e=>{e.preventDefault();act({k:"sur"})};tv.onpointerdown=e=>{e.preventDefault();top=!top};
const show=(e,on,t)=>{e.style.display=on?"block":"none";if(on&&e.textContent!=t)e.textContent=t};
setInterval(()=>{const on=playing&&duo()&&P[me],w=on&&S.w==me,v=on&&downId(),help=v&&v!=me&&!w&&!P[me].down;
 if(!on){top=false;seenBo=0;[bh,su,tv,mon].forEach(e=>show(e,false));return}
 show(bh,S.w&&hum().length<2&&help&&S.catches==1&&S.bhasmaUsedDay!=S.day,coT("🔥 भस्म फेंको","🔥 Use bhasma"));
 show(su,S.w&&hum().length<2&&v&&!w&&S.catches>=2&&(help||hum().every(h=>h.down)),coT("🏳 सरेंडर","🏳 Surrender"));
 show(tv,w,top?coT("👁 सामने से देखो","👁 First person"):coT("🗺 ऊपर से देखो","🗺 Top view"));
 const q=v&&P[v],t4="";
 show(mon,S.w&&hum().length<2&&(help||t4),t4+(help?"📡 "+q.n+"\n"+coT("मंज़िल ","Floor ")+q.f+" · "+room(q.f,q.x/C,q.z/C)+"\n"+(S.drag?coT("घसीटा जा रहा है","Being dragged"):coT("पकड़ा हुआ","Held"))+" · "+Math.ceil(q.down)+"s":""));
 if((S.bo||0)>seenBo){seenBo=S.bo;navigator.vibrate?.([300,100,300]);SFX.shriek();[0,250,450,800].forEach((t,i)=>later(()=>flash("#000",i%2?0:1),t));later(()=>flash("",0),1100)}
},150);

/* पूरी स्क्रीन बैनर (S.banner दोनों स्क्रीन पर sync होता है) */
const bn=document.createElement("div");bn.style.cssText="position:fixed;inset:0;z-index:55;display:none;align-items:center;justify-content:center;text-align:center;padding:24px;background:#050102ee;color:#f1d9c0;font-size:28px;white-space:pre-line";document.body.append(bn);
setInterval(()=>{const b=playing&&duo()&&!window.gated&&!S.end&&cine<4&&S.banner;bn.style.display=b?"flex":"none";if(!b)return;
 const t=b.k=="free"?coT("चुड़ैल आज़ाद हो गई!","The witch is free!"):b.k=="end"?coT("दिन "+b.d+" समाप्त...\nदिन "+(b.d+1)+" शुरू","Day "+b.d+" is over...\nDay "+(b.d+1)+" begins"):coT("दिन "+b.d,"Day "+b.d);if(bn.textContent!=t)bn.textContent=t},100);
window.witchHud=no=>{if(!duo())return;$("obj").style.whiteSpace="pre-line";const c=S.wc||0;
 return["👹 "+coT("चुड़ैल के मिशन · दिन ","Witch missions · Day ")+S.day+"/4",
 (c?"✔ ":"• ")+coT("दोस्त को पकड़ो: ","Catch your friend: ")+c,
 "• "+coT("मटकों पर पहरा दो, टूटे: ","Guard the pots, broken: ")+Object.keys(S.pb||{}).length,
 (S.ritual?"✘ ":"• ")+coT("अनुष्ठान रोको","Stop the ritual"),
 "• "+coT("भागने मत दो, उसके टास्क: ","Prevent the escape, their tasks: ")+no+"/12",
 G.grace>0?coT("रुको ","Wait ")+Math.ceil(G.grace)+"s":""].join("\n")};

/* कैमरा: शिकार को चुड़ैल का POV; VS चुड़ैल को ऊपरी नज़ारा */
const duoAmb=new T.AmbientLight(0xaab0d0,0);scene.add(duoAmb);
const r0=ren.render.bind(ren);
ren.render=function(sc_,c){const m=duo()&&P[me],drag=false;
 if(body)body.g.visible=!!drag;
 if(sc_===scene&&m&&playing&&S.locked&&cine<4)ghost.visible=false;
 if(sc_!==scene||c!==cam||!m||!playing||!(drag||top&&S.w==me))return r0(sc_,c);
 const gv=ghost.visible,near=cam.near,fog=scene.fog,far=fog?.far,den=fog?.density,expo=ren.toneMappingExposure,y=m.f*H;
 try{
 if(drag){L.f=m.f;L.x=m.x;L.z=m.z;if(!body){body=coHuman(0," ");body.rope.visible=body.chair.visible=false;scene.add(body.g)}
  body.g.visible=true;body.g.position.set(m.x,y+.2,m.z);body.g.rotation.set(-Math.PI/2,0,Math.atan2(G.x-m.x,G.z-m.z),"ZXY");
  ghost.visible=false;cam.position.set(G.x,y+1.65,G.z);cam.lookAt(m.x,y+.3,m.z)}
 else{cam.position.set(L.x,y+12,L.z+.01);cam.lookAt(L.x,y,L.z);cam.near=12-2.4;duoAmb.intensity=.7;if(fog){if(far)fog.far=60;if(den!=null)fog.density=0}}
 cam.updateProjectionMatrix();r0(sc_,c)
 }finally{ghost.visible=gv;cam.near=near;duoAmb.intensity=0;ren.toneMappingExposure=expo;if(body)body.g.visible=false;if(fog){if(far!=null)fog.far=far;if(den!=null)fog.density=den}cam.updateProjectionMatrix()}};
}

/* Duo Co-op: अलग मिशन + भस्म की खोज */
{
const coop=()=>(mode=="duo"||mode=="group")&&S&&P&&Object.keys(P).filter(i=>i!=S.w).length==2;
const OWN=[["fuse","oil","power","P","d2","L","d4","doll","old","B","cutter","sindoor"],["br","lamp","gangajal","A","master","d5","V","amulet","ritual"]];
const slot=id=>P[id]?.slot??0;
const mine=(id,k)=>!OWN[1-slot(id)]?.includes(k);
const keyOf=(id,e)=>["get","pick","take"].includes(e.k)?e.i:e.k=="use"?S.hand[id]:e.k=="code"?e.d:e.k;
const STEP=[["हवन की राख",0,8,1],["कपूर",0,2,2],["लोबान",1,14,7],["भस्म तैयार करो",0,8,3]];
const spot=i=>{const n=STEP[i][0],[f,x,z]=S.bs?.[i]||STEP[i].slice(1);for(let r=0;r<6;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const X=(x+a*.5)*C,Z=(z+b*.5)*C;if(free(f,X,Z,.45))return{n,f,x:X,z:Z}}return{n,f,x:x*C,z:z*C}};
const victim=()=>S.drag&&P[S.drag.id]?.down?S.drag.id:null;
const near=(a,b,r)=>a.f==b.f&&Math.hypot(a.x-b.x,a.z-b.z)<r;
const c1=catch0;catch0=function(p){const had=S.drag;c1(p);if(coop()&&!had){S.bq=0;S.cy=0;S.bs=Object.values(PROP_ANCHORS.items).sort(()=>R()-.5).slice(0,STEP.length)}};
const a1=apply;apply=function(id,e){if(!coop()||id==S.w)return a1(id,e);const p=P[id],v=victim();
 if(e.k=="rev"||e.k=="bhasma"||e.k=="sur")return;
 if(e.k=="bq"){if(v&&v!=id&&!p.down&&S.bq==e.i&&near(p,spot(e.i),3))S.bq++;return}
 if(e.k=="bt"){if(!v||v==id||p.down||S.bq<STEP.length||!near(p,G,6))return;
  if(S.cy<4.5){emit({t:"c",m:"ग़लत समय! चुड़ैल ने हमला किया!"});catch0(p);return}
  const q=P[v];Object.assign(q,safeAt(q),{down:0});q.n2=(q.n2||0)+1;S.drag=null;S.catches=0;S.bq=0;S.gone=15;delete S.endT;S.bo=(S.bo||0)+1;
  if(S.w){const w=P[S.w];Object.assign(w,safeAt({f:(q.f+1)%3,x:15*C,z:5*C}));w.n2=(w.n2||0)+1;S.gone=0;G.stun=8}
  Object.assign(G,{f:(q.f+1)%3,x:15*C,z:5*C,path:[],goal:null,st:"patrol",drag:null,hunt:null});delete G.climb;delete G.y;
  emit({t:"c",m:"🔥 भस्म लगी! चुड़ैल गायब हो गई, दोस्त आज़ाद!"});return}
 const k=keyOf(id,e);if(k&&!mine(id,k)){emit({t:"c",m:p.n+": यह दोस्त का मिशन है, वही पूरा करेगा"});return}
 return a1(id,e)};
const safeAt=q=>{for(let r=0;r<8;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const x=q.x+a*.5,z=q.z+b*.5;if(free(q.f,x,z,.45))return{f:q.f,x,z,y:q.f*H}}return{f:0,x:2.5*C,z:11*C,y:0}};
const t1=target;target=function(){if(!coop()||!P[me]||me==S.w)return t1();const m=P[me],v=victim();
 if(v&&v!=me&&!m.down&&!L.hid){const i=S.bq||0;
  if(i>=STEP.length&&near(L,G,6))return["🔥 भस्म फेंको"+(S.cy>=4.5?" (अभी!)":" (रुको)"),()=>act({k:"bt"})];
  if(i<STEP.length&&near(L,spot(i),3))return["उठाओ: "+STEP[i][0],()=>act({k:"bq",i}),3]}
 const t=t1();if(t&&t[0].startsWith("दबाए रखो, बचाओ"))return null;
 if(t&&t[0].includes("अनुष्ठान")&&!mine(me,"ritual"))return["यह दोस्त का मिशन है",()=>{}];return t};
/* हर खिलाड़ी को अपना अगला मिशन */
const LIST=[[0,()=>S.power,"जनरेटर चालू करो",[0,15,5]],[1,()=>Object.keys(S.br).length,"कमज़ोर दीवार तोड़ो",[0,2,4]],[0,()=>S.P,"पूजा घर के तख्ते तोड़ो",[0,6,2]],[1,()=>S.got.lamp&&S.got.gangajal,"दीया और गंगाजल गेट पर लगाओ",[0,7,12]],[0,()=>S.L&&S.got.d4,"लाइब्रेरी खोलो, डायरी 5 लो",[1,4,7]],[1,()=>S.A&&S.got.master,"अटारी खोलो, तांबे की चाबी लगाओ",[1,10,9]],[0,()=>S.got.doll,"गुड़िया मंदिर पर रखो",[0,7,1]],[1,()=>S.V&&S.got.amulet,"डायरी 6 लो, वोल्ट खोलकर माला लगाओ",[0,13,2]],[0,()=>S.B&&S.got.cutter&&S.got.sindoor,"छत खोलो, कटर और सिंदूर लगाओ",[1,4,11]],[1,()=>S.ritual,"छत पर अनुष्ठान करो",[2,9,8]]];
const k1=task;task=function(){const r=k1(),v=coop()&&me!=S.w&&victim();
 if(v&&v!=me){const i=S.bq||0;if(i>=STEP.length)return[r[0],"अपने दोस्त को छुड़ाओ!","चुड़ैल के पास जाकर भस्म फेंको",[G.f,G.x/C,G.z/C]];const s=spot(i);return[r[0],"अपने दोस्त को छुड़ाओ!","भस्म "+i+"/"+STEP.length+": "+s.n+" लाओ",[s.f,s.x/C,s.z/C]]}if(!coop()||!S.R||r[0]>=11)return r;if(me==S.w)return r;const x=LIST.find(a=>a[0]==slot(me)&&!a[1]());
 return x?[r[0],"आपका मिशन: "+x[2],"यह सिर्फ़ आप पूरा कर सकते हैं",x[3]]:[r[0],"आपके मिशन पूरे","दोस्त का साथ दो",r[3]]};
const dm=drawMap;drawMap=()=>{dm();const on=playing&&coop()&&me!=S.w&&victim()&&victim()!=me;$("obj").style.boxShadow=on&&Date.now()%700<350?"0 0 16px 4px #ffd400":"";if(!on||Date.now()%700>350||(S.bq||0)>=STEP.length)return;const s=spot(S.bq||0),g=$("map").getContext("2d");g.setTransform(1.2,0,0,1.2,2,1);g.fillStyle="#ffe100";g.beginPath();g.arc(s.x/C*10+5,s.z/C*10+5,6,0,7);g.fill();if(s.f!=L.f)g.fillText("F"+s.f,s.x/C*10+18,s.z/C*10+5)};
const orb=new T.Mesh(new T.SphereGeometry(.22,12,10),new T.MeshBasicMaterial({color:0xffe100,fog:false}));scene.add(orb);
const info=document.createElement("div");info.style.cssText="position:absolute;left:8px;top:46%;z-index:8;padding:6px 10px;background:#000c;color:#ffd36b;border-radius:10px;font-size:13px;white-space:pre-line;pointer-events:none;display:none";$("hud").append(info);
setInterval(()=>{const on=playing&&coop()&&P[me],v=on&&victim(),help=v&&v!=me&&!P[me].down,i=on?S.bq||0:0;
 orb.visible=!!(help&&i<STEP.length);info.style.display=help?"block":"none";
 if(on&&S.gone>0)ghost.visible=false;if(!help)return;
 if(i<STEP.length){const s=spot(i);orb.position.set(s.x,s.f*H+1,s.z);orb.scale.setScalar(Date.now()%700<350?1.5:.6);info.textContent="भस्म "+i+"/"+STEP.length+"\nअगला: "+s.n+"\nमंज़िल "+s.f+" · "+room(s.f,s.x/C,s.z/C)}
 else info.textContent="भस्म तैयार! चुड़ैल के पास जाओ\n"+(S.cy>=4.5?"⚡ अभी फेंको!":"रुको, वह रुके तब फेंकना")},100);
const r1=ren.render.bind(ren);ren.render=(s,c)=>{const hide=playing&&coop()&&S.gone>0&&s===scene&&c===cam;if(hide)ghost.visible=false;r1(s,c)};
}

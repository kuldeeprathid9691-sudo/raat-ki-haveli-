/* duo.js — Duo (Co-op / VS) के नियम; game.js के बाद लोड होता है। Solo/Group पर असर नहीं */
{
const duo=()=>mode=="duo"&&S&&P, vals=()=>Object.values(P), hum=()=>vals().filter(p=>!p.witch);
const downId=()=>Object.keys(P).find(i=>P[i].down&&!P[i].dead);
const msg=(hi,en)=>emit({t:"c",m:hi+" / "+en});

/* tied सिर्फ़ Co-op दिन 1 */
const cap0=coCaptive; coCaptive=function(){if(mode=="duo"&&(S.w||(S.day||1)!=1))return;cap0()};
const cd0=coDay; coDay=function(){if(mode!="duo")return cd0();clearProp();L.tied=0;L.stage="";L.drop=L.doom=0;L.clock=1e9};

/* शुरुआत: game.js का start इसे snapshot भेजने से पहले बुलाता है */
window.duoStart=()=>{if(mode!="duo")return;Object.assign(S,{catches:0,bhasmaUsedDay:0,drag:null,t4:300,bo:0});if(!S.w)Object.assign(G,{inactive:1,f:0,x:15*C,z:5*C})};

/* दिन 2-4: हर दिन अलग कमरे [floor,x,z] */
const SP={2:[[0,2,2],[1,15,11]],3:[[2,2,2],[0,15,5]],4:[[1,2,2],[2,15,11]]};
/* host के teleport पर n2 बढ़ाओ: client का L नई जगह पर आता है, पुराने पैकेट रद्द होते हैं */
const warp=(p,o)=>{Object.assign(p,o);p.n2=(p.n2||0)+1};
/* चुनी हुई cell दीवार/दरवाज़े में हो तो पास की खाली जगह */
const safe=(f,x,z)=>{for(let r=0;r<=4;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const X=(x+a*.5)*C,Z=(z+b*.5)*C;if(free(f,X,Z,.45))return{f,x:X,z:Z}}return{f,x:x*C,z:z*C}};
const dr0=dayRule; dayRule=function(all){if(mode!="duo")return dr0(all);if(!host)return;dr0(all);if(S.end)return;
 S.catches=0;S.drag=null;S.kid=null;delete G.inactive;
 hum().forEach((p,i)=>{const[f,x,z]=SP[S.day][i%2];Object.assign(p,safe(f,x,z),{tied:0,down:0,hid:null});unclip(p,.35)});
 if(S.day==4)S.t4=300};

/* पकड़: घसीटना + गिनती + साथ में पकड़ */
const c0=catch0; catch0=function(p){if(mode!="duo")return c0(p);if(!host||p.down||p.dead)return;
 const at={f:p.f,x:p.x,z:p.z},near=hum().find(q=>q!==p&&!q.down&&!q.dead&&q.f==p.f&&Math.hypot(q.x-p.x,q.z-p.z)<4);
 c0(p);Object.assign(p,at);S.catches=(S.catches||0)+1;
 S.drag={id:Object.keys(P).find(i=>P[i]===p),t:6};
 if(near){c0(near);S.catches=2;msg("दोनों साथ पकड़े गए!","Caught together!");return}
 if(S.w&&S.catches==1&&S.bhasmaUsedDay!=S.day)S.endT=12};

const ai1=ai; ai=function(dt){if(mode!="duo"||!S||!G||window.gated)return ai1(dt);
 if(G.inactive){if(vals().some(p=>p.tied)){G.grace=5;return}
  delete G.inactive;Object.assign(G,{f:0,x:15*C,z:5*C,grace:6,st:"patrol",path:[],goal:null});S.bo=(S.bo||0)+1;msg("चुड़ैल अब छूट गई है!","The witch is free!")}
 if(S.day==4&&!S.end&&(S.t4=(S.t4??300)-dt)<=0){S.end="lose";return}
 const d=S.drag,p=d&&P[d.id];
 if(!d)return ai1(dt);
 if(!p||!p.down||p.dead){S.drag=null;return ai1(dt)}
 if(S.w){ai1(dt);if(S.drag!==d)return;const w=P[S.w];if(w)Object.assign(p,{f:w.f,x:w.x+Math.sin(w.yaw)*1.1,z:w.z+Math.cos(w.yaw)*1.1})}
 else{if(!d.path)d.path=path(p.f,p,{x:15*C,z:7*C}).map(q=>({x:q.x,z:q.z}));
  G.f=p.f;G.drag=G.hunt=null;const n=d.path[0];
  if(n){const dx=n.x-G.x,dz=n.z-G.z,l=Math.hypot(dx,dz),s=Math.min(l,1.4*dt);if(l<.2)d.path.shift();else{G.x+=dx/l*s;G.z+=dz/l*s;G.ry=Math.atan2(dx,dz)}
   const k=Math.hypot(G.x-p.x,G.z-p.z);if(k>1.1){p.x+=(G.x-p.x)*(1-1.1/k);p.z+=(G.z-p.z)*(1-1.1/k)}}}
 if((d.t-=dt)<=0){S.drag=null;warp(p,safe(0,15,7));G.grace=8}};

/* भस्म: दिन के 3 रखे हुए टास्क जल जाते हैं */
function burn(){if(!host)return 0;const home=PROP_ANCHORS.items,ks=Object.keys(S.got).filter(k=>S.got[k]&&home[k]&&!["fuse","oil","rkey","patal"].includes(k)).slice(-3);
 for(const k of ks){delete S.got[k];delete S.moved[k];S.pos[k]=structuredClone(home[k])}return ks.length}
const ap0=apply; apply=function(id,e){if(mode!="duo")return ap0(id,e);if(!host)return;const p=P[id],v=downId();
 if(e.k=="rev"&&S.catches>=2)return;
 if(e.k=="bhasma"){if(!p||!v||p.down||p.dead||S.w==id||S.catches!=1||S.bhasmaUsedDay==S.day)return;
  const q=P[v];S.bhasmaUsedDay=S.day;warp(q,{down:0});if(S.w&&P[S.w])warp(P[S.w],safe((q.f+1)%3,15,5));S.drag=null;delete S.endT;const n=burn();
  Object.assign(G,{stun:10,grace:10,goal:null,path:[],st:"patrol",drag:null,hunt:null});if(!S.w)Object.assign(G,{f:(q.f+1)%3,x:15*C,z:5*C});
  S.bo=(S.bo||0)+1;msg("🔥 भस्म! चुड़ैल भागी। "+n+" टास्क भस्म।","Bhasma! "+n+" tasks burned.");return}
 if(e.k=="sur"){if(p&&S.w!=id&&v&&S.catches>=2&&(!p.down||hum().every(h=>h.down))){S.drag=null;dayRule(vals())}return}
 return ap0(id,e)};
const ct0=coTick; coTick=function(dt){if(duo()&&G?.inactive)coKid=35;ct0(dt)};
const st0=coStory; coStory=function(){if(mode!="duo"||S.w==me)return st0();say(coT("दिन "+S.day+": अलग-अलग कमरे। एक-दूसरे को ढूँढो, टास्क पूरे करो।","Day "+S.day+": separate rooms. Find each other and finish the tasks."))};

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
 show(bh,help&&S.catches==1&&S.bhasmaUsedDay!=S.day,coT("🔥 भस्म फेंको","🔥 Use bhasma"));
 show(su,v&&!w&&S.catches>=2&&(help||hum().every(h=>h.down)),coT("🏳 सरेंडर","🏳 Surrender"));
 show(tv,w,top?coT("👁 सामने से देखो","👁 First person"):coT("🗺 ऊपर से देखो","🗺 Top view"));
 const q=v&&P[v],t4=S.day==4&&S.t4>0?"⏳ "+Math.ceil(S.t4)+"s\n":"";
 show(mon,help||t4,t4+(help?"📡 "+q.n+"\n"+coT("मंज़िल ","Floor ")+q.f+" · "+room(q.f,q.x/C,q.z/C)+"\n"+(S.drag?coT("घसीटा जा रहा है","Being dragged"):coT("पकड़ा हुआ","Held"))+" · "+Math.ceil(q.down)+"s":""));
 if((S.bo||0)>seenBo){seenBo=S.bo;navigator.vibrate?.([300,100,300]);SFX.shriek();[0,250,450,800].forEach((t,i)=>later(()=>flash("#000",i%2?0:1),t));later(()=>flash("",0),1100)}
},150);

/* कैमरा: शिकार को चुड़ैल का POV; VS चुड़ैल को ऊपरी नज़ारा */
const duoAmb=new T.AmbientLight(0xaab0d0,0);scene.add(duoAmb);
const r0=ren.render.bind(ren);
ren.render=function(sc_,c){const m=duo()&&P[me],drag=m&&playing&&S.drag?.id==me&&m.down;
 if(body)body.g.visible=!!drag;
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

/* extra.js — सेटिंग, दिशा वाली आवाज़, सीखने वाली चुड़ैल, जाल, इशारा, दो-ताले, ट्यूटोरियल, रिज़ल्ट */
{
const el=(tag,css,p=document.body)=>{const e=document.createElement(tag);e.style.cssText=css;p.append(e);return e};
const box="position:fixed;z-index:97;color:#fff;background:#160508f2;border:2px solid #ffd36b;border-radius:12px;padding:8px 12px;pointer-events:auto;";
const near=(a,f,x,z,r)=>a.f==f&&Math.hypot(a.x-x,a.z-z)<r;
const multi=()=>mode=="duo"||mode=="group";

/* सेटिंग */
const quality=q=>{window.lowQ=q=="low";try{localStorage.setItem("rkh_q",q)}catch(e){}ren.setPixelRatio(q=="low"?.75:Math.min(devicePixelRatio,1.5));dispatchEvent(new Event("resize"));draw()};
const gear=el("button",box+"top:6px;left:45%"),pan=el("div",box+"top:54px;left:30%;right:30%;display:none;text-align:center;max-height:70%;overflow:auto");
gear.textContent="⚙";gear.onclick=()=>{pan.style.display=pan.style.display=="none"?"block":"none";draw()};
function draw(){pan.textContent="";const b=(t,f)=>{const x=el("button","display:block;width:100%;margin:5px 0;padding:9px",pan);x.textContent=t;x.onclick=f};
 b((window.lowQ?"✔ ":"")+"Low graphics",()=>quality("low"));b((window.lowQ?"":"✔ ")+"High graphics",()=>quality("high"));
 if(playing){b("🕹 कंट्रोल खिसकाओ / आकार बदलो",()=>{pan.style.display="none";window.rkhEdit?.(true)})}
 b("📘 ट्यूटोरियल दोबारा",()=>{tut=0;try{localStorage.removeItem("rkh_tut")}catch(e){}pan.style.display="none"});
 b("✕",()=>pan.style.display="none")}
let tut=0;try{tut=localStorage.getItem("rkh_tut")?99:0;quality(localStorage.getItem("rkh_q")||"high")}catch(e){quality("high")}
const TUT=["बाएँ जॉयस्टिक से चलो, पूरा ऊपर धकेलो तो दौड़ोगे","स्क्रीन घसीटकर चारों तरफ़ देखो","अलमारी के पास 'इस्तेमाल / छुपो' दबाकर छुपो","ऊपर का मिशन बॉक्स और नक्शे का निशान देखो"];

/* दिशा वाली आवाज़: चुड़ैल के कदम */
const stepSound=()=>{if(!A||!nb||!A.createStereoPanner||document.hidden)return;const dx=G.x-L.x,dz=G.z-L.z,d=Math.hypot(dx,dz);if(d>14)return;
 const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),p=A.createStereoPanner(),n=A.currentTime;
 s.buffer=nb;f.type="lowpass";f.frequency.value=G.f==L.f?420:160;p.pan.value=d>.1?(dx*Math.cos(L.yaw)-dz*Math.sin(L.yaw))/d:0;
 g.gain.setValueAtTime((G.f==L.f?.7:.25)*(1-d/14),n);g.gain.exponentialRampToValueAtTime(.001,n+.18);s.connect(f).connect(g).connect(p).connect(A.destination);s.start();s.stop(n+.2)};
let gl=null;setInterval(()=>{if(!playing||!S||!G||S.w==me||cine)return;if(gl&&Math.hypot(G.x-gl.x,G.z-gl.z)>.3)stepSound();gl={x:G.x,z:G.z}},480);

/* सीखने वाली चुड़ैल (सिर्फ़ AI) */
const ai4=ai;ai=dt=>{ai4(dt);if(!S||!G||!P||window.gated)return;
 for(const k of["ping","seen"])if(S[k]&&(S[k].t-=dt)<=0)S[k]=null;
 if(multi())levers();if(S.lv)S.lv=S.lv.map(t=>Math.max(0,t-dt));
 for(const i in P){const p=P[i];if(p.witch||p.down||p.dead)continue;
  if(S.tr){const k=S.tr.findIndex(t=>near(p,t[0],t[1],t[2],1));if(k>=0){S.tr.splice(k,1);S.seen={f:p.f,x:p.x,z:p.z,t:6};emit({t:"c",m:"🕸 "+p.n+" जाल में फँसा!"})}}
  const h=p.hid;if(h&&!p._h){const m=S.hm||={},key=h[0]+","+h[1]+","+h[2];(m[key]||={n:0,f:h[0],x:h[1]*C,z:h[2]*C}).n++}p._h=!!h}
 if(S.w)return;G.learn=Math.max(0,(G.learn??20)-dt);
 const top=Object.values(S.hm||{}).sort((a,b)=>b.n-a.n)[0];if(!top||top.n<2)return;
 if(!G.learn&&G.st=="patrol"&&!G.hunt&&!G.drag){G.goal={f:top.f,x:top.x,z:top.z};G.path=[];G.wt=0;G.learn=30;G.check=15}
 if((G.check=Math.max(0,(G.check||0)-dt))&&top.n>=3&&!(G.grace>0)&&!(G.stun>0)&&near(G,top.f,top.x,top.z,1.8))
  for(const[i,p]of Object.entries(P))if(p.hid&&!p.down&&!G.drag&&near(p,top.f,top.x,top.z,2.5)){G.check=0;emit({t:"c",m:"👁 चुड़ैल को तुम्हारी छुपने की जगह याद है!"});p.pull=(p.pull||0)+1;G.drag={id:i,t:1.5}}};
const c9=catch0;catch0=p=>{if(S&&!p.down)S.nc=(S.nc||0)+1;c9(p)};

/* इशारा, जाल, दो ताले (host तय करता है) */
const levers=()=>S.lvp||=Object.values(PROP_ANCHORS.items).sort(()=>R()-.5).slice(0,2);
const ap=apply;apply=(id,e)=>{if(e.k!="x")return ap(id,e);const p=P[id];if(!p||S.banner)return;
 if(e.a=="ping"){const t=p.down?G:p;S.ping={f:t.f,x:t.x,z:t.z,t:8};emit({t:"c",m:(p.down?"⚠ "+p.n+" की चेतावनी: चुड़ैल ":"📍 "+p.n+" का इशारा: ")+"मंज़िल "+t.f})}
 if(e.a=="trap"&&id==S.w){S.tr=[...(S.tr||[]),[p.f,p.x,p.z]].slice(-2)}
 if(e.a=="lev"&&!p.down&&!S.lvd){const[f,x,z]=levers()[e.i];if(!near(p,f,x*C,z*C,3))return;S.lv||=[0,0];S.lv[e.i]=8;S.lvb||=[];S.lvb[e.i]=id;
  if(S.lv[0]&&S.lv[1]&&S.lvb[0]!=S.lvb[1]){S.lvd=1;G.stun=15;emit({t:"c",m:"🔓 दोनों ताले खुले! चुड़ैल 15 सेकंड जड़ हो गई"})}else emit({t:"c",m:"🔒 8 सेकंड में दूसरा दोस्त दूसरा ताला दबाए"})}};
const hud=$("hud"),mk=(id,top)=>{const b=el("button","position:absolute;right:8px;top:"+top+"%;z-index:9;display:none;width:auto;padding:8px 12px;border-radius:12px;border:2px solid #ffd36b;background:#200a;color:#fff;pointer-events:auto",hud);b.id=id;return b};
const bp=mk("x_ping",44),bt=mk("x_trap",74),bl=mk("x_lev",54);let li=0;
const tap=(b,f)=>b.onpointerdown=e=>{e.preventDefault();act(f())};
tap(bp,()=>({k:"x",a:"ping"}));tap(bt,()=>({k:"x",a:"trap"}));tap(bl,()=>({k:"x",a:"lev",i:li}));
const show=(b,on,t)=>{b.style.display=on?"block":"none";if(on&&b.textContent!=t)b.textContent=t};

/* नक्शा */
const dm=drawMap;drawMap=()=>{dm();if(!S||!P?.[me])return;const g=$("map").getContext("2d"),w=S.w==me,m=P[me];g.setTransform(1.2,0,0,1.2,2,1);
 const dot=(f,x,z,c,t)=>{g.fillStyle=c;g.beginPath();g.arc(x/C*10+5,z/C*10+5,4,0,7);g.fill();g.fillText(t+(f!=L.f?" F"+f:""),x/C*10+12,z/C*10+5)};
 if(S.ping&&!w)dot(S.ping.f,S.ping.x,S.ping.z,"#3df","📍");
 if(w){for(const[f,x,z]of S.tr||[])dot(f,x,z,"#fa0","🕸");if(S.seen)dot(S.seen.f,S.seen.x,S.seen.z,"#4f4","👁")}
 if(m.down&&!w)dot(G.f,G.x,G.z,"#f22","👹");
 if(multi()&&!w&&!S.lvd&&Object.values(P).filter(p=>!p.witch).length==2)(S.lvp||[]).forEach(([f,x,z])=>dot(f,x*C,z*C,"#c8f","🔒"))};

/* बटन, ट्यूटोरियल, रिज़ल्ट */
let t0=0,done=0,tt=0;
setInterval(()=>{gear.style.display="block";
 if(!playing||!S||!P?.[me]){t0=done=0;[bp,bt,bl].forEach(b=>show(b,false));return}
 t0||=Date.now();const m=P[me],w=S.w==me,two=multi()&&Object.values(P).filter(p=>!p.witch).length==2;
 show(bp,multi()&&!w,m.down?"⚠ चेतावनी दो":"📍 इशारा");show(bt,w,"🕸 जाल "+(S.tr?.length||0)+"/2");
 li=two&&!w&&!m.down&&!S.lvd&&S.lvp?S.lvp.findIndex(([f,x,z])=>near(L,f,x*C,z*C,2.5)):-1;show(bl,li>=0,"🔒 ताला दबाओ");
 if(tut<TUT.length&&!window.gated&&!cine&&Date.now()>tt){say(TUT[tut++]);tt=Date.now()+9000;if(tut==TUT.length)try{localStorage.setItem("rkh_tut",1)}catch(e){}}
 if(S.end&&!done){done=1;const win=S.end=="win",sec=Math.round((Date.now()-t0)/1000),n=Math.min(12,Math.max(0,task()[0]-1));
  setTimeout(()=>{const r=el("div",box+"left:20%;right:20%;top:15%;text-align:center;white-space:pre-line;font-size:18px");r.textContent=(win?"🏆 इंसान बच निकले":"💀 रात ख़त्म")+"\nसमय: "+Math.floor(sec/60)+" मिनट "+sec%60+" सेकंड\nमिशन: "+(win?12:n)+"/12\nपकड़े गए: "+(S?.nc||0)+" बार\n";const x=el("button","padding:8px 20px",r);x.textContent="बंद करो";x.onclick=()=>r.remove()},9000)}},200);
}

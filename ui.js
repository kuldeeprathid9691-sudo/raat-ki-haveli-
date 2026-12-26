/* ui.js — मेनू, कंट्रोल एडिटर, PC सेटिंग्स, डायरी, मिनिमैप */
let turn=0;
function dlgOff(ms){clearTimeout(dlgOff.t);dlgOff.t=later(()=>$("dlg").textContent="",ms)}
function say(t){$("msg").textContent=t;clearTimeout(say.t);say.t=later(()=>$("msg").textContent="",3000)}
$("play").onclick=()=>{$("s1").hidden=true;$("s2").hidden=false;try{speechSynthesis.speak(new SpeechSynthesisUtterance(""))}catch(e){}};
$("l1").onclick=()=>{$("s2").hidden=true;$("s3").hidden=false};
let padT=0;
function closePad(){clearInterval(padT);const p=$("pad");p.style.display="none";p.innerHTML=""}
function modal(title,text){clearInterval(padT);document.exitPointerLock?.();const p=$("pad");p.style.display="flex";p.innerHTML=`<h2>${title}</h2><p style="max-width:420px;padding:0 16px;white-space:pre-line">${text}</p><button>बंद करो</button>`;p.querySelector("button").onclick=closePad}
function keypad(d){modal("––––","");const p=$("pad");let v="";const g=document.createElement("div");g.style.cssText="display:grid;grid-template-columns:repeat(3,64px);gap:6px";p.querySelector("button").before(g);
[1,2,3,4,5,6,7,8,9,0].forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>{v+=n;p.querySelector("h2").textContent=v.padEnd(4,"–");if(v.length<4)return;if(v==S.codes[d]){act({k:"code",d,v});SFX.creak();p.style.display="none"}else{say("गलत कोड");act({k:"noise"});v=""}};g.append(b)})}
/* ---------- LOOP ---------- */
let last=0,step=0,beat=0,sync=0,wasDown=0,done={};
let mapOn=1,mapT=0;
function drawMap(){drawMap0();if(mode=="solo"||!S||!P)return;const g=$("map").getContext("2d"),k=(performance.now()/700)%1;g.setTransform(1.2,0,0,1.2,2,1);if(P[me]?.witch&&performance.now()%8000<2000)for(const i in P){const p=P[i];if(i==me||p.hid||p.down||p.dead)continue;const x=p.x/C*10+5,z=p.z/C*10+5;g.strokeStyle="#4cff7a";g.lineWidth=2;g.beginPath();g.arc(x,z,3+k*8,0,7);g.stroke();g.fillStyle="#4cff7a";g.font="9px sans-serif";g.fillText("F"+p.f,x+5,z-4)}for(const i in P){const p=P[i];if(i==me||p.dead||!(p.tied||p.down))continue;const x=p.x/C*10+5,z=p.z/C*10+5;g.strokeStyle=p.f==L.f?"#ff2a2a":"#ffb020";g.lineWidth=2;g.beginPath();g.arc(x,z,4+k*10,0,7);g.stroke();g.fillStyle="#fff";g.font="9px sans-serif";g.fillText("F"+p.f,x+5,z-4)}}
function drawMap0(){const cv=$("map");if(cv.width!=220){cv.width=220;cv.height=170}const g=cv.getContext("2d"),f=L.f,dot=(x,z,c,r=3.5)=>{g.fillStyle=c;g.strokeStyle="#000";g.lineWidth=1;g.beginPath();g.arc(x*10+5,z*10+5,r,0,7);g.fill();g.stroke()};
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,220,170);g.setTransform(1.2,0,0,1.2,2,1);
MAP[f].forEach((row,z)=>[...row].forEach((c,x)=>{const door=DOORS[f+","+x+","+z];g.fillStyle=c=="#"?"#7a5a48":c=="G"?"#ffd24a":LOCK.includes(c)&&!S[c]?"#f80":c=="W"&&!S.br[f+","+x+","+z]?"#c96":c=="S"?"#59f":door?"#5a4030":x==5||x==12?"#34405a":"#222a3a";g.fillRect(x*10,z*10,10,10)}));
[[16,0,"▲"],[16,1,"▼"],[15,1,"▲"],[15,2,"▼"]].forEach(([x,n,t])=>{if(n!=f)return;g.fillStyle="#59f";g.fillRect(x*10,100,10,20);g.fillStyle="#fff";g.font="9px sans-serif";g.fillText(t,x*10+5,113)});
g.textAlign="center";g.textBaseline="middle";g.font="7px sans-serif";g.fillStyle="#fff";
if(f<2){[2,8.5,15].forEach((x,c)=>[2,6.5,11].forEach((z,w)=>g.fillText(NAMES[f][w*3+c],x*10+5,z*10+5,c==1?40:30)));[[5,"बायाँ गलियारा"],[12,"दायाँ गलियारा"]].forEach(([x,t])=>{g.save();g.translate(x*10+5,65);g.rotate(-Math.PI/2);g.fillText(t,0,0,80);g.restore()})}else g.fillText("खुली छत",90,30);
g.fillStyle="#000";g.fillText("S",165,125);if(!f){g.fillText("G",75,135);g.fillStyle="#ffd24a";g.fillText("मुख्य गेट",75,125,40)}
const q=aim(),m=[q[1],q[2]];if(!P?.[me]?.witch)dot(m[0],m[1],"#ff0",4+Math.sin(performance.now()/150));dot(L.x/C,L.z/C,"#0f0",4);if(!P?.[me]?.witch&&G.f==f&&Math.hypot(G.x-L.x,G.z-L.z)<12&&performance.now()%600<300)dot(G.x/C,G.z/C,"#f22",3)}
{const s1=document.getElementById("s1"),pl=document.getElementById("play"),inp=document.getElementById("nick"),box_=coEl("div","prof",null||document.getElementById("menu")),h=coEl("b","ph",box_),sv=coEl("button","psave",box_),info=coEl("div","pinfo",box_);
const bd_=coEl("button","pbadge",box_);let editing=!coName;bd_.onclick=()=>{editing=true;show();inp.focus()};box_.parentNode.prepend(box_);s1.style.textAlign="center";box_.insertBefore(inp,sv);inp.value=coName;
const show=()=>{box_.classList.toggle("mini",!editing);bd_.textContent="👤 "+coName;h.textContent=coT("प्रोफ़ाइल","Profile");sv.textContent=coT("सेव","Save");info.textContent=coName?coT("सेव किया नाम: ","Saved name: ")+coName:coT("अपना नाम लिखकर सेव करो","Type your name and save")};show();redraw.push(show);
const keep=()=>{const v=inp.value.trim();if(!v){inp.focus();return 0}coName=v;try{localStorage.setItem("rkh_nick",v)}catch(x){}editing=false;show();return 1};sv.onclick=keep;
const old=pl.onclick;pl.onclick=e=>{if(keep()&&old)old.call(pl,e)};
document.querySelectorAll("[data-m]").forEach(b=>{const o=b.onclick;b.onclick=e=>{if(inp.value.trim())keep();o.call(b,e)}})}

/* ---------- CONTROL CUSTOMIZER, MENU, QUICK SOLO ---------- */
var CTL={};
/* कंट्रोल एडिटर और PC सेटिंग्स: game.js के अंत में चालू होता है */
function initControlsUI(){
if(window.THREE){
try{CTL=JSON.parse(localStorage.getItem("rkh_ctl"))||{}}catch(e){}
const NM={x_ping:["इशारा","Ping"],x_trap:["जाल","Trap"],x_lev:["ताला","Lock"],w_light:["लाइट","Light"],w_climb:["चढ़ो","Climb"],w_lunge:["झपट्टा","Lunge"],w_spider:["मकड़ी","Spider"],joy:["जॉयस्टिक","Joystick"],bi:["एक्शन","Action"],b2:["दूसरा एक्शन","Secondary"],bt:["रखो/फेंको","Throw/Drop"],bc:["झुको","Crouch"],map:["नक्शा","Map"],holy:["पवित्र जल","Holy Water"],eye:["फ्री लुक","Free look"],obj:["काम का बॉक्स","Objective"],msg:["संदेश","Message"],tip:["संकेत","Tip"]};
const TXT=["obj","msg","tip"];
const el=(t,p,id)=>{const o=document.createElement(t);if(id)o.id=id;p.append(o);return o},st=el("style",document.head);
const applyCtl=()=>{st.textContent=Object.keys(NM).map(id=>{const c=CTL[id];if(!c)return"";const m=c.x!=null;return`#hud #${id}{${m&&TXT.includes(id)?"width:max-content!important;max-width:min(460px,70%)!important;":""}${m?`left:${c.x*100}%!important;top:${c.y*100}%!important;right:auto!important;bottom:auto!important;`:""}transform:${m?"translate(-50%,-50%) ":""}scale(${+c.s||1})!important}`}).join("")};
const bar=el("div",$("hud"),"tr"),mb=el("button",bar),mn=el("div",$("hud"),"mn"),cz=el("div",$("hud"),"cz");
try{L.camMode=localStorage.getItem("rkh_cam")=="tpp"?"tpp":"fpp"}catch(e){L.camMode="fpp"}
let sel="joy",drag=null,note="";
const btn=(p,h,e,f)=>{const b=el("button",p);b.textContent=coT(h,e);b.onclick=f;return b};
const setS=v=>{(CTL[sel]||={}).s=+v;note="";applyCtl()};
const save=()=>{try{localStorage.setItem("rkh_ctl",JSON.stringify(CTL));note=coT("सेव हो गया ✔","Saved ✔")}catch(e){note=coT("सेव नहीं हो पाया","Could not save")}drawBar()};
const letGo=()=>{unstick();keys.sp=0;release()};
const edit=on=>{letGo();drag=null;cz.classList.toggle("on",on);document.body.classList.toggle("ed",on);document.body.classList.toggle("cz",on);cz.style.left=cz.style.top="";if(on){note="";drawBar()}};
const close=()=>edit(false);window.rkhEdit=edit;
const camText=()=>coT("कैमरा एंगल: ","Camera: ")+L.camMode.toUpperCase();
const flip=()=>{L.camMode=L.camMode=="fpp"?"tpp":"fpp";try{localStorage.setItem("rkh_cam",L.camMode)}catch(e){}menuText();if(cz.classList.contains("on"))drawBar()};
function drawBar(){const s=CTL[sel]?.s||1;cz.textContent="";
const nm=el("b",cz,"czn"),show=v=>nm.textContent="⠿ "+coT(...NM[sel])+" "+(+v).toFixed(2)+"x"+(note?" · "+note:"");show(s);
const r=el("input",cz);r.type="range";r.min=.6;r.max=1.6;r.step=.05;r.value=s;r.setAttribute("aria-label","Size");r.oninput=()=>{setS(r.value);show(r.value)};
btn(cz,"सेव","Save",save);btn(cz,"रीसेट","Reset Default",()=>{CTL={};try{localStorage.removeItem("rkh_ctl")}catch(e){}note="";applyCtl();drawBar()});btn(cz,"✕","✕",close)}
const diary=()=>{mn.classList.remove("on");modal(coT("डायरी","Diary"),DIARY.map((d,i)=>S.got["d"+i]?i+1+". "+d(S.codes):"").filter(Boolean).join("\n\n")||coT("अभी कोई पन्ना नहीं मिला।","No pages yet."))};
/* free-look: drag the eye to orbit, release to return behind */
const eye=el("button",$("hud"),"eye");eye.textContent="👁";eye.hidden=true;eye.setAttribute("aria-label","Free look");
eye.onpointerdown=e=>{e.preventDefault();e.stopPropagation();C3.hold=[e.clientX,e.clientY,e.pointerId]};
addEventListener("pointermove",e=>{const h=C3.hold;if(!h||h[2]!=e.pointerId)return;e.preventDefault();const[dx,dy]=local(e.clientX-h[0],e.clientY-h[1]);C3.oy-=dx*.012;C3.op=Math.max(-.9,Math.min(.9,C3.op-dy*.006));C3.hold=[e.clientX,e.clientY,h[2]]},{passive:false});
for(const n of["pointerup","pointercancel"])addEventListener(n,e=>{if(C3.hold&&C3.hold[2]==e.pointerId)C3.hold=null});
const leave=()=>{playing=false;stopTimers();window.speechSynthesis?.cancel();try{vcMic?.getTracks().forEach(t=>t.stop());for(const k in vcCalls)vcCalls[k].close();try{Object.values(vcAud).forEach(a=>a.remove?.())}catch(e){}conns.forEach(c=>c.close());peer?.destroy();speechSynthesis.cancel();
sessionStorage.setItem("rkh_keep",JSON.stringify({l:LANG,w:wide}))}catch(e){}location.reload()};
function menuText(){mb.textContent="⚙";mb.setAttribute("aria-label",coT("सेटिंग","Settings"));mn.textContent="";btn(mn,"बाहर जाओ","Exit to Menu",leave);
btn(mn,"🕹 कंट्रोल बदलो","🕹 Edit controls",()=>{mn.classList.remove("on");edit(true)});btn(mn,"","",flip).textContent=camText();btn(mn,"📖 डायरी पन्ने","📖 Diary pages",diary);btn(mn,"","",()=>{window.setQ?.(window.lowQ?"high":"low");menuText()}).textContent=coT("ग्राफ़िक्स: ","Graphics: ")+(window.lowQ?"Low":"High")}
menuText();redraw.push(menuText);$("obj").onclick=()=>{if(loop.hint)say(loop.hint)};
{const s2=$("s2"),l1=$("l1"),back=document.createElement("button");back.id="sback";let view=0;
function mkPartPoster(){const c=document.createElement("canvas");c.width=270;c.height=480;const g=c.getContext("2d"),P=(col,pts)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},O=(col,x,y,r,glow=0)=>{g.fillStyle=col;g.shadowColor=col;g.shadowBlur=glow;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.shadowBlur=0};
const sky=g.createLinearGradient(0,0,0,480);sky.addColorStop(0,"#2a0509");sky.addColorStop(.55,"#140a18");sky.addColorStop(1,"#000");g.fillStyle=sky;g.fillRect(0,0,270,480);O("#d8c7a0",198,88,38,30);O("#2a0b10",214,78,32);
P("#07040a",[[0,330],[0,210],[30,210],[30,170],[52,140],[74,170],[74,215],[100,215],[100,165],[135,115],[170,165],[170,215],[196,215],[196,170],[218,140],[240,170],[240,210],[270,210],[270,330]]);
[[42,190],[128,180],[208,190],[60,250],[200,255]].forEach(([x,y])=>{g.fillStyle="#c96a12";g.fillRect(x,y,12,18);g.fillStyle="#07040a";g.fillRect(x+5,y,2,18)});
P("#000",[[135,225],[104,250],[88,340],[52,480],[222,480],[186,345],[168,250]]);O("#000",135,238,27);for(let i=0;i<26;i++){g.strokeStyle="#000";g.lineWidth=2;g.beginPath();g.moveTo(135,218);g.quadraticCurveTo(80+i*4.4,240,84+i*4,300+(i*37)%90);g.stroke()}
P("#b9a892",[[135,222],[121,236],[125,258],[138,266],[150,252],[147,232]]);O("#ff2a10",130,241,3,12);O("#ff2a10",143,243,3,12);
const fog=g.createLinearGradient(0,340,0,480);fog.addColorStop(0,"#0000");fog.addColorStop(1,"#3a0206cc");g.fillStyle=fog;g.fillRect(0,340,270,140);
const line=(col,w,pts)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
for(let i=0;i<14;i++){const x=(i*71)%300-15,y=15+(i*37)%110,r=g.createRadialGradient(x,y,2,x,y,55);r.addColorStop(0,"#05030866");r.addColorStop(1,"#0500");g.fillStyle=r;g.fillRect(x-55,y-55,110,110)}
g.shadowColor="#ff3a20";g.shadowBlur=18;g.strokeStyle="#ff5a3a";g.lineWidth=2;g.beginPath();g.arc(198,88,38,1.9,5.2);g.stroke();
g.shadowColor="#bcd4ff";line("#dfe8ff",1.5,[[62,0],[48,42],[66,55],[40,104],[52,112],[36,150]]);g.shadowBlur=0;
for(const[x,l]of[[22,120],[248,145]]){line("#6b5334",2,[[x,0],[x,l]]);g.fillStyle="#000d";g.beginPath();g.ellipse(x,l+8,7,9,0,0,7);g.ellipse(x,l+36,10,24,0,0,7);g.fill();line("#000d",4,[[x-4,l+52],[x-6,l+80]]);line("#000d",4,[[x+4,l+52],[x+5,l+78]])}
for(let i=0;i<110;i++){const x=(i*97)%290,y=(i*53)%470;line("#aab8d022",1,[[x,y],[x-5,y+16]])}
const v=g.createRadialGradient(135,230,90,135,240,290);v.addColorStop(0,"#0000");v.addColorStop(1,"#000e");g.fillStyle=v;g.fillRect(0,0,270,480);
for(const p of[[[0,0],[34,28],[30,52],[55,70]],[[270,480],[232,446],[240,420],[212,398]],[[270,0],[244,18],[250,44]]])line("#d8cfc066",.8,p);
for(const[x,y]of[[70,42],[150,28]]){O("#ff1a0a",x,y,4,18);O("#ff1a0a",x+18,y,4,18)}
return c}
function mkChapterPoster(){const c=document.createElement("canvas");c.width=270;c.height=480;const g=c.getContext("2d"),P=(col,p)=>{g.fillStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},L2=(col,w,p)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},glow=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,col);q.addColorStop(1,"#0000");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
P("#0b0d0c",[[0,0],[270,0],[270,480],[0,480]]);P("#1b201d",[[0,0],[85,150],[85,300],[0,480]]);P("#161a18",[[270,0],[185,150],[185,300],[270,480]]);P("#1a100a",[[0,480],[85,300],[185,300],[270,480]]);
for(let i=0;i<8;i++)L2("#000a",2,[[i*38,480],[88+i*13.5,300]]);for(const k of[.3,.6])L2("#000c",3,[[85*k,150*k],[85*k,480-180*k],[270-85*k,480-180*k],[270-85*k,150*k],[85*k,150*k]]);
P("#2b170c",[[100,160],[170,160],[170,300],[100,300]]);for(let x=114;x<170;x+=14)L2("#0e0602",2,[[x,160],[x,300]]);for(const y of[185,270])L2("#4a4a48",5,[[100,y],[170,y]]);
L2("#000",2,[[150,162],[141,195],[149,214],[138,240]]);for(const[x,y,h]of[[118,205,40],[126,210,22],[132,204,55]])L2("#7a0b0b",3,[[x,y],[x,y+h]]);g.fillStyle="#7a0b0b";g.beginPath();g.ellipse(124,208,13,9,0,0,7);g.fill();
P("#000d",[[232,410],[214,250],[196,205],[205,170],[190,135],[212,148],[222,108],[232,150],[250,125],[238,175],[252,215],[262,390]]);for(const p of[[[205,215],[176,180],[158,184]],[[176,180],[166,160]],[[176,180],[160,170]]])L2("#000d",5,p);
glow(55,395,120,"#ff9a2a55");P("#8a3d17",[[36,398],[74,398],[66,414],[44,414]]);P("#ffb327",[[55,366],[63,388],[55,398],[48,388]]);P("#fff2b0",[[55,380],[59,392],[55,397],[51,392]]);
glow(135,240,300,"#0000");const v=g.createRadialGradient(100,300,80,135,240,300);v.addColorStop(0,"#0000");v.addColorStop(1,"#000e");g.fillStyle=v;g.fillRect(0,0,270,480);return c}
function card(title,sub,open,id,poster){const w=document.createElement("div");w.className="sh";const b=document.createElement("button");b.className="cd";if(id)b.id=id;b.disabled=!open;if(poster)b.append(mkPartPoster());const t=document.createElement("span");t.textContent=sub;b.append(t);if(poster)t.style.marginTop="auto",b.style.cssText="display:flex;flex-direction:column";const h=document.createElement("b");h.textContent=title;w.append(b,h);s2.append(w);return b}
function draw(){s2.textContent="";s2.append(back);back.textContent=coT("↩ वापस","↩ Back");const soon=coT("🔒 कमिंग सून","🔒 Coming Soon");
if(!view){card(coT("पार्ट 1","Part 1"),coT("▶ अभिशापित हवेली की पहली रात","▶ First night in the cursed haveli"),true,"p1",true).onclick=()=>{view=1;draw()};for(let i=2;i<=10;i++)card(coT("पार्ट ","Part ")+i,soon,false)}
else{l1.disabled=false;const w=document.createElement("div");w.className="sh";l1.className="cd chap";l1.textContent="";l1.append(mkChapterPoster());const t=document.createElement("span");t.textContent=coT("▶ खेलें","▶ Play");t.style.marginTop="auto";l1.style.cssText="display:flex;flex-direction:column";l1.append(t);const h=document.createElement("b");h.textContent=coT("चैप्टर 1","Chapter 1");w.append(l1,h);s2.append(w);for(let i=2;i<=3;i++)card(coT("चैप्टर ","Chapter ")+i,soon,false)}
s2.scrollTop=0}
back.onclick=()=>{if(view){view=0;draw()}else{s2.hidden=true;$("s1").hidden=false}};draw();redraw.push(draw)}
{const s3=$("s3"),bk=el("button",s3,"back");s3.prepend(bk);const tx=()=>bk.textContent=coT("↩ वापस","↩ Back");tx();redraw.push(tx);
const dropConn=c=>{try{c.removeAllListeners?.();c.close()}catch(e){}};
bk.onclick=()=>{conns.forEach(dropConn);conns=[];for(const k in vcCalls){dropConn(vcCalls[k]);delete vcCalls[k]}
if(peer){try{peer.removeAllListeners?.();peer.destroy()}catch(e){}peer=null}
for(const k in vcAud){vcAud[k].pause();vcAud[k].srcObject=null;delete vcAud[k]}
vcMic?.getTracks().forEach(t=>t.stop());vcMic=null;vcOn=false;vcLabel();vcBar.style.display="none";try{speechSynthesis.cancel()}catch(e){}
LB.list.forEach(o=>LB.sc.remove(o.g));LB.list=[];LB.on=false;window.gone=[];readyS.clear();duoPick="coop";paintPick();$("menu").classList.remove("lb");$("start").hidden=true;$("start4").hidden=true;$("lobby").textContent="";P={};host=true;playing=false;
$("s3").hidden=true;$("s2").hidden=false}}
mb.onclick=()=>{letGo();document.exitPointerLock?.();menuText();mn.classList.toggle("on")};
/* in move mode, controls are dragged and never fire their game action */
const hit=e=>document.body.classList.contains("ed")&&e.target.closest?.(Object.keys(NM).map(i=>"#"+i).join());
const eat=e=>{e.stopPropagation();e.preventDefault()};
let bar_=null;
addEventListener("pointerdown",e=>{if(e.target.id=="czn"){eat(e);bar_=[e.clientX,e.clientY,e.pointerId,cz.offsetLeft,cz.offsetTop];return}const t=hit(e);if(!t)return;eat(e);sel=t.id;const c=CTL[sel]||={},W=document.body.clientWidth,VH=document.body.clientHeight;
drag={p:e.pointerId,c,W,H:VH,sx:e.clientX,sy:e.clientY,x:c.x??(t.offsetLeft+t.offsetWidth/2)/W,y:c.y??(t.offsetTop+t.offsetHeight/2)/VH};drawBar()},true);
addEventListener("pointermove",e=>{if(bar_&&e.pointerId==bar_[2]){eat(e);const[dx,dy]=local(e.clientX-bar_[0],e.clientY-bar_[1]),W=document.body.clientWidth,H_=document.body.clientHeight;cz.style.left=Math.max(100,Math.min(W-100,bar_[3]+dx))+"px";cz.style.top=Math.max(0,Math.min(H_-60,bar_[4]+dy))+"px";return}if(!drag||e.pointerId!=drag.p)return;eat(e);const[dx,dy]=local(e.clientX-drag.sx,e.clientY-drag.sy),lim=v=>Math.max(.04,Math.min(.96,v));
drag.c.x=lim(drag.x+dx/drag.W);drag.c.y=lim(drag.y+dy/drag.H);applyCtl()},true);
for(const n of["pointerup","pointercancel"])addEventListener(n,e=>{if(bar_&&e.pointerId==bar_[2])bar_=null;if(drag&&e.pointerId==drag.p){eat(e);drag=null;drawBar()}},true);
addEventListener("click",e=>{if(hit(e))eat(e)},true);
const tips={bi:["इस्तेमाल / छुपो","Use / Hide"],bc:["झुको","Crouch"],bt:["रखो / फेंको","Drop / Throw"],eye:["फ्री लुक","Free look"]};
const tip=()=>{for(const k in tips){$(k).title=coT(...tips[k]);$(k).setAttribute("aria-label",coT(...tips[k]))}};tip();redraw.push(tip);
redraw.push(()=>{if(cz.classList.contains("on"))drawBar()});applyCtl();
try{const k=JSON.parse(sessionStorage.getItem("rkh_keep"));sessionStorage.removeItem("rkh_keep");if(k){if(k.l!=LANG)$("lang").click();if(k.w){wide=true;resize()}}}catch(e){}
}
;{let last;setInterval(()=>{if(!playing){last=null;return}if(!S||mode=="solo"||window.gated||S.end||S.w==me)return;const t=task();if(t[0]!==last){const a=last;last=t[0];if(a!=null)say("✔ मिशन पूरा!")}},800)}
}

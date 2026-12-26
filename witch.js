/* witch.js — duo.js के बाद लोड करें */
{
const DARK=4,DARK_CD=20,LUNGE_CD=8;
const isW=()=>playing&&S&&S.w==me&&P[me];
/* VS: चुड़ैल को बेटी परेशान नहीं करेगी, इंसान वाला Co-op संदेश भी बंद */
const ks=kidSpawn;kidSpawn=o=>{if(!S.w)ks(o)};
const kd=kidAI;kidAI=dt=>{if(S.w){S.kid=null;return}kd(dt)};
const cs=coStory;coStory=()=>{if(S.w&&S.w!=me)return;cs()};

/* पावर और टास्क (host तय करता है) */
const spots=()=>Object.values(PROP_ANCHORS.items).sort(()=>R()-.5).slice(0,3);
const ap=apply;apply=(id,e)=>{if(e.k!="w")return ap(id,e);if(id!=S.w||S.banner)return;
 if(e.a=="light"&&!(S.lcd>0)){S.dk=DARK;S.lcd=DARK_CD}
 if(e.a=="climb")S.cl=((S.cl||0)+1)%3;
 if(e.a=="lunge"&&!(S.gcd>0)&&!S.cl){S.lg=1.2;S.gcd=LUNGE_CD}};
const ai2=ai;ai=dt=>{if(S&&S.w&&P[S.w]&&G&&!window.gated){
 for(const k of["dk","lcd","lg","gcd"])S[k]=Math.max(0,(S[k]||0)-dt);
 if(S.tkDay!=(S.day||1)){S.tkDay=S.day||1;S.tk=spots();S.cl=0}
 const w=P[S.w],i=S.tk.findIndex(([f,x,z])=>f==w.f&&Math.hypot(w.x-x*C,w.z-z*C)<2.5);
 if(i>=0){S.tk.splice(i,1);S.lcd=S.gcd=0}
 if(S.cl==2)G.grace=Math.max(G.grace||0,dt+.1)}
 ai2(dt)};

/* बटन */
const mk=(txt,top,a,key)=>{const b=document.createElement("button");b.style.cssText="position:absolute;left:8px;top:"+top+"%;z-index:9;display:none;pointer-events:auto;width:auto;padding:10px 14px;border-radius:14px;border:2px solid #ff2a2a;background:#200a;color:#fff";
 b.id="w_"+a;b.onpointerdown=e=>{e.preventDefault();act({k:"w",a})};$("hud").append(b);addEventListener("keydown",e=>{if(e.code==key&&!e.repeat&&isW())act({k:"w",a})});return[b,txt,a]};
const btns=[mk("💡 लाइट",38,"light","KeyX"),mk("🧗 चढ़ो",47,"climb","KeyZ"),mk("🐾 झपट्टा",56,"lunge","KeyF"),mk("🕷 मकड़ी",65,"spider","KeyV")];
const css=document.createElement("style");css.textContent="#tip,#obj span{display:none!important}";document.head.append(css);
setInterval(()=>{const w=isW();for(const[b,t,a]of btns){b.style.display=w?"block":"none";if(!w)continue;const cd=a=="light"?S.lcd:a=="lunge"?S.gcd:0;
  b.textContent=a=="climb"?["🧗 दीवार","🧗 छत","⬇ ज़मीन"][S.cl||0]:t+(cd>0?" "+Math.ceil(cd):"");b.style.opacity=cd>0?.4:1}
 ren.domElement.style.filter=!playing||!S||!S.w?"":w?"brightness(1.5) sepia(.4) hue-rotate(60deg)":S.dk>0?"brightness(0)":""},100);

window.witchHud=()=>"👹 दिन "+S.day+"/4 · निशान "+(3-(S.tk||[]).length)+"/3"+(G.grace>0&&S.cl!=2?" · रुको "+Math.ceil(G.grace):"");
const dm=drawMap;drawMap=()=>{dm();if(!isW())return;const g=$("map").getContext("2d");g.setTransform(1.2,0,0,1.2,2,1);g.fillStyle="#c04cff";
 for(const[f,x,z]of S.tk||[]){g.beginPath();g.arc(x*10+5,z*10+5,4,0,7);g.fill();if(f!=L.f)g.fillText("F"+f,x*10+10,z*10+5)}};

/* नया लुक: लाल चुनरी, दहकती आँखें, माँग-टीका, झुमके */
const look=new T.Group();look.position.set(0,1.93,.03);body.add(look);
const red=new T.MeshLambertMaterial({color:0x8a0610,emissive:0x2a0004,side:T.DoubleSide,transparent:true,opacity:.92}),
 glow=new T.MeshBasicMaterial({color:0xff1010,fog:false}),gold=new T.MeshLambertMaterial({color:0xb9b0a0,emissive:0x222018});
const put=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);look.add(o);return o};
put(new T.SphereGeometry(.215,24,14,Math.PI*.85,Math.PI*1.3,0,Math.PI*.62),red,0,.035,-.02);
put(new T.CylinderGeometry(.2,.46,1,20,4,true,Math.PI*.6,Math.PI*.8),red,0,-.5,-.04);
[-1,1].forEach(i=>{put(new T.SphereGeometry(.017,10,8),glow,i*.056,.036,.135);put(new T.ConeGeometry(.04,.07,10),gold,i*.17,-.09,.03)});
put(new T.SphereGeometry(.018,8,6),glow,0,.1,.155);put(new T.BoxGeometry(.008,.09,.008),gold,0,.15,.145);

/* दीवार/छत पर दिखना + चुड़ैल का नाइट विज़न */
const nv=new T.AmbientLight(0x99bbaa,0);scene.add(nv);
const rr=ren.render.bind(ren);
ren.render=(s,c)=>{if(s!==scene||c!==cam||!playing||!S||!S.w)return rr(s,c);
 const w=S.w==me,cl=0,p=ghost.position.clone(),r=ghost.rotation.clone(),cy=cam.position.y;
 if(cl==2){ghost.position.y+=H-.3;ghost.rotation.z=Math.PI;if(w)cam.position.y+=1.6}
 if(cl==1){const q=P[S.w],d=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>!free(q.f,q.x+a*1.5,q.z+b*1.5,.2))||[1,0];
  ghost.position.x+=d[0]*.7;ghost.position.z+=d[1]*.7;ghost.position.y+=1.2;ghost.rotation.z=d[0]?d[0]*1.2:1.2;if(w)cam.position.y+=.9}
 nv.intensity=w?(S.dk>0?1.1:.6):0;
 rr(s,c);nv.intensity=0;ghost.position.copy(p);ghost.rotation.copy(r);cam.position.y=cy};
}

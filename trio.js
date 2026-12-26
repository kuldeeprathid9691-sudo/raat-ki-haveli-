/* trio.js — सिर्फ़ 3 खिलाड़ी मोड; witch.js के बाद लोड होता है */
/* 3 खिलाड़ी: रोल चुनना, बारी, पास की आवाज़, घंटी, चीख */
{
const trio=()=>mode=="group"&&S&&P&&S.w&&P[me];
const hist=()=>{try{return JSON.parse(localStorage.getItem("rkh_wlog"))||[]}catch(e){return[]}};
window.witchLog=n=>{window.witchPick=undefined;try{localStorage.setItem("rkh_wlog",JSON.stringify([...hist(),n].slice(-12)))}catch(e){}};
/* जो सबसे पहले (या कभी नहीं) चुड़ैल बना, उसकी बारी */
const turn=()=>{const h=hist(),n=Object.values(P).map(p=>h.lastIndexOf(p.n));return n[2]==Math.min(...n)?2:n.indexOf(Math.min(...n))};
const pick=document.createElement("button");pick.hidden=true;pick.id="startW";addEventListener("click",e=>{if(e.target.id=="back")pick.hidden=true});$("start").before(pick);
const l0=lobby;lobby=function(){l0();const ids=Object.keys(P);pick.hidden=!(host&&mode=="group"&&ids.length==3);if(pick.hidden)return;
 window.witchPick??=turn();const n=P[ids[window.witchPick]].n;
 pick.textContent=coT("👹 चुड़ैल कौन? ","👹 Who is the Witch? ")+n;$("lobby").textContent+="\n👹 "+n;
 send({t:"l",x:$("lobby").textContent,P,mode,sub:duoPick})};
pick.onclick=()=>{window.witchPick=(window.witchPick+1)%3;lobby()};
const a0=apply;apply=function(id,e){if(!trio())return a0(id,e);const p=P[id];
 if(e.k=="cry"){if(p?.down&&!p.dead&&!(p.cry>Date.now())){p.cry=Date.now()+6000;emit({t:"c",m:"😱 "+p.n+": "+room(p.f,p.x/C,p.z/C)+" · मंज़िल "+p.f})}return}
 if(e.k=="bell"){const b=BELLS[e.i];if(id!=S.w&&b&&p.f==b.f&&(b.f?S.A:S.P)&&!(S.bcd>0)){S.bcd=25;S.blur=5;G.bn=(G.bn||0)+1;emit({t:"c",m:"🔔 घंटी! चुड़ैल की आँखें धुंधला गईं"})}return}
 return a0(id,e)};
const i0=ai;ai=function(dt){if(trio()&&!window.gated){S.bcd=Math.max(0,(S.bcd||0)-dt);S.blur=Math.max(0,(S.blur||0)-dt)}i0(dt)};
const veil=document.createElement("div");veil.style.cssText="position:fixed;inset:0;z-index:2;display:none;pointer-events:none;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);background:#3008";document.body.append(veil);
const cry=document.createElement("button");cry.style.cssText="position:fixed;left:35%;right:35%;bottom:130px;z-index:56;display:none;padding:14px;border-radius:14px;border:2px solid #ff2a2a;background:#600;color:#fff";document.body.append(cry);
cry.onpointerdown=e=>{e.preventDefault();act({k:"cry"})};
setInterval(()=>{const on=playing&&!over&&trio(),w=on&&S.w==me;
 veil.style.display=w&&S.blur>0?"block":"none";
 cry.style.display=on&&!w&&P[me].down&&!P[me].dead?"block":"none";cry.textContent=coT("😱 चीखो","😱 Scream");
 /* चुड़ैल को इंसानों की आवाज़ सिर्फ़ पास से */
 for(const id in vcAud){const a=vcAud[id],q=on&&P[id];a.volume=w&&q?(q.f==P[me].f?Math.max(0,Math.min(1,(12-Math.hypot(q.x-P[me].x,q.z-P[me].z))/8)):0):1}},200);
}

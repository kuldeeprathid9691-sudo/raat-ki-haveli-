/* voice.js — डायलॉग की आवाज़: कतार, Android के अटकने का इलाज */
if(window.speechSynthesis){
const ss=speechSynthesis,sp=ss.speak.bind(ss),cx=ss.cancel.bind(ss);let q=[],cur=null,timer=0,cut=0,warned=0;
const hi=()=>ss.getVoices().find(v=>/^hi/i.test(v.lang));ss.getVoices();
const pump=()=>{if(cur||!q.length)return;const wait=150-(Date.now()-cut);if(wait>0)return setTimeout(pump,wait);
 const u=cur=q.shift(),done=()=>{if(cur!==u)return;clearTimeout(timer);cur=null;pump()},v=hi();
 if(v)u.voice=v;else if(!warned&&ss.getVoices().length){warned=1;window.say?.("Hindi आवाज़ के लिए फ़ोन में Hindi Text-to-speech डाउनलोड करें")}
 u.pitch=Math.max(.6,u.pitch);u.rate=Math.max(.8,u.rate);u.addEventListener("end",done);u.addEventListener("error",done);
 timer=setTimeout(()=>{if(cur===u){cx();cut=Date.now();done()}},4000+u.text.length*170);
 try{ss.resume();sp(u)}catch(e){done()}};
ss.speak=u=>{if(!u.text)return sp(u);if([cur,...q].some(o=>o&&o.text===u.text))return;q.push(u);if(q.length>3)q.shift().onend?.();pump()};
ss.cancel=()=>{q=[];cur=null;clearTimeout(timer);cut=Date.now();cx()};
}

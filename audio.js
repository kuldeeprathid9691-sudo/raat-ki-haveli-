/* audio.js — AudioContext, tone, noise, SFX, speak, hum, voice helpers */
function hum(v){[220,207,175,165,175,147].forEach((f,i)=>later(()=>{tone(f,1.1,v,"sine",f*.97);tone(f*1.01,1.3,v*.5,"triangle")},i*650))}
function speak(chase,d){if(!window.speechSynthesis)return;const v=Math.max(.3,1-d/26);if(window.speechSynthesis?.speaking&&performance.now()-(speak.at||0)<9000)return;speak.at=performance.now();if(!chase&&++turn%5==0){hum(v*.14);$("dlg").textContent="♪ ...हूँ... हूँ... हूँ... ♪";dlgOff(4000);return}
const list=chase?LINES:PAT;const line=deal(list);$("dlg").textContent=line;dlgOff(4500);
try{const u=new SpeechSynthesisUtterance(line);u.lang="hi-IN";u.pitch=chase?.4:.15;u.rate=chase?1.05:.68;u.volume=chase?1:v;speechSynthesis.speak(u)}catch(e){}}
const smash=()=>{noise(.5,500,1,"lowpass");noise(.25,2500,.5);tone(110,.3,.5,"square",40)};
/* ---------- AUDIO (all synthesized) ---------- */
let A,nb;
function audio(){try{if(A){A.resume()?.catch(()=>{});return}A=new(window.AudioContext||window.webkitAudioContext)();nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
}catch(e){A=nb=null}}
function tone(f,t,v,type="sine",to){if(!A||document.hidden)return;const o=A.createOscillator(),g=A.createGain(),n=A.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(v,n);if(t<1e8)g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(A.destination);o.start();o.stop(n+t)}
function noise(t,f,v,type="bandpass"){if(!A||document.hidden)return;const s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain(),n=A.currentTime;s.buffer=nb;s.loop=true;q.type=type;q.frequency.value=f;g.gain.setValueAtTime(v,n);if(t<1e8)g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(q).connect(g).connect(A.destination);s.start();s.stop(n+t)}
const SFX={crash:()=>{noise(.5,2600,1);noise(.7,500,.9);[1250,830,410].forEach((f,i)=>later(()=>tone(f,.35,.45,"square",f/3),i*60))},step:()=>noise(.12,180,.5,"lowpass"),creak:()=>tone(90,1.1,.12,"sawtooth",240),spark:()=>noise(.6,5000,.6),chime:()=>[660,880,1320].forEach((f,i)=>later(()=>tone(f,.5,.1),i*90)),beat:()=>{tone(60,.18,.8);later(()=>tone(50,.18,.6),160)},shriek:()=>{tone(500,1.4,.4,"sawtooth",1900);tone(530,1.4,.3,"square",1500);noise(1.4,2500,.6)}};
function speakX(t){$("dlg").textContent=t;try{speechSynthesis.cancel();[.2,.05].forEach((p,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang="hi-IN";u.pitch=p;u.rate=.75-i*.1;speechSynthesis.speak(u)})}catch(e){}}
function voice(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="hi-IN";u.pitch=.5;u.rate=1;speechSynthesis.speak(u)}catch(e){}}

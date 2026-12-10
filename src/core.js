(()=>{'use strict';
const W=480,H=270,RS=3,WW=1600;
const cv=document.getElementById('c'),g=cv.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
const FONT="'Permanent Marker','Marker Felt','Comic Sans MS',system-ui,sans-serif";
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+.999)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sgn=v=>v<0?-1:1;
const PI=Math.PI,TAU=PI*2,lerp=(a,b,k)=>a+(b-a)*k,$=id=>document.getElementById(id);
try{document.fonts&&document.fonts.load("20px 'Lilita One'")}catch(e){}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mkCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=true;return[c,x]}
/* ---------- audio ---------- */
let AC=null,muted=false,NB=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(type,f0,f1,dur,vol,delay,vib){if(muted)return;const a=ac();if(!a)return;try{const t=a.currentTime+(delay||0),o=a.createOscillator(),gn=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=vib;lg.gain.value=f0*.1;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur)}gn.gain.setValueAtTime(vol||.1,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(gn);gn.connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
function noise(dur,vol,delay){if(muted)return;const a=ac();if(!a)return;try{if(!NB){NB=a.createBuffer(1,a.sampleRate*.4,a.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const t=a.currentTime+(delay||0),s=a.createBufferSource(),gn=a.createGain();s.buffer=NB;gn.gain.setValueAtTime(vol||.1,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(gn);gn.connect(a.destination);s.start(t);s.stop(t+dur)}catch(e){}}
function sfx(n){switch(n){
case'swing':noise(.05,.05);tone('square',500,900,.06,.03);break;
case'punch':noise(.06,.16);tone('square',320,90,.09,.1);break;
case'kick':noise(.08,.2);tone('square',220,60,.12,.12);break;
case'head':tone('sine',170,38,.28,.3);noise(.14,.22);break;
case'jump':tone('square',260,640,.12,.06);break;
case'land':tone('sine',100,50,.07,.1);break;
case'ko':tone('sawtooth',520,40,.8,.14);noise(.3,.15);break;
case'boing':tone('sine',200,700,.14,.1);tone('sine',700,200,.14,.1,.14);break;
case'slap':noise(.04,.2);tone('square',900,500,.05,.06);break;
case'round':tone('square',330,330,.12,.07);break;
case'fight':tone('square',523,1046,.25,.09);tone('square',784,1568,.2,.06,.1);break;
case'win':[523,659,784,1046].forEach((f,i)=>tone('square',f,f,.14,.07,i*.12));break;
case'grab':tone('square',200,420,.08,.08);noise(.04,.1);break;
case'boom':tone('sawtooth',150,28,.6,.22);tone('sine',90,24,.7,.3);noise(.5,.3);break;
case'pick':tone('triangle',600,1200,.1,.09);tone('triangle',900,1500,.1,.07,.08);break;
case'ready':tone('square',700,1400,.1,.06);tone('square',1000,1800,.12,.06,.1);break;
case'abil':tone('sawtooth',200,900,.3,.14);noise(.2,.12);break;
case'tele':tone('sine',1200,200,.25,.1);tone('sine',200,1200,.2,.08,.2);break;
case'click':tone('square',700,900,.04,.05);break}}
function voice(sp){const v=sp.voice;if(v)tone(v[0],v[1],v[2],v[3],.09,.02,v[4])}

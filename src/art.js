
/* ---------- glow, hen head, species ---------- */
function glow(x,cx,cy,r,col0,col1){const gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,col0);gr.addColorStop(1,col1||'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
function dHen(c,F,hx,hy,e,S){[6.4,9.6,12.8].forEach((o,i)=>ci(c,'#ff4d5e',hx+o,hy+(i===1?-.3:.6),2.5,OL*.8));
 eyesV(c,hx,hy,e,F,{x1:10.6,x2:15.6});blush(c,hx+13,hy+12.6);
 if(e==='hurt'||e==='ko'){pth(c,'#ffa62b',()=>{c.moveTo(hx+18.6,hy+8.2);c.lineTo(hx+24.4,hy+9.2);c.lineTo(hx+18.6,hy+10.6)},OL*.8);pth(c,'#e8891a',()=>{c.moveTo(hx+18.6,hy+11.4);c.lineTo(hx+23.6,hy+12.8);c.lineTo(hx+18.6,hy+13.6)},OL*.8)}
 else pth(c,'#ffa62b',()=>{c.moveTo(hx+18.2,hy+9.2);c.lineTo(hx+24.6,hy+11.2);c.lineTo(hx+18.2,hy+13.2);c.closePath()},OL*.8);
 el(c,'#ff4d5e',hx+17.6,hy+14.6,1.7,2.2,0,OL*.6)}
const EARS={
 mouse:[{ax:2,ay:1,rest:-.6,len:4,th:9,len2:0,th2:1,k:.15,c:.08,sg:-1,col:'#b9bccb',inn:'#ffb3c7'},{ax:13,ay:1,rest:.5,len:4,th:9,len2:0,th2:1,k:.15,c:.08,sg:-1,col:'#b9bccb',inn:'#ffb3c7'}],
 dog:[{ax:5,ay:2,rest:3.5,len:6,th:5,len2:5,th2:4,k:.07,c:.045,sg:1,col:'#8a4e22',slap:[-.3,-1]}],
 fox:[{ax:3,ay:1,rest:-.25,len:5,th:5,len2:4,th2:3,k:.13,c:.07,sg:-1,col:'#f2762e',col2:'#3a2418',inn:'#3a2418'},{ax:11,ay:1,rest:.1,len:5,th:5,len2:4,th2:3,k:.13,c:.07,sg:-1,col:'#f2762e',col2:'#3a2418',inn:'#3a2418'}],
 hen:[]};
const TAILS={
 mouse:{rest:-1.9,len:7,th:2,len2:7,th2:2,bend:-.9,k:.08,c:.05,sg:-1,col:'#ff9fb5'},
 dog:{rest:-1.1,len:5,th:3,len2:4,th2:3,bend:.4,k:.1,c:.06,sg:-1,col:'#d9a066',wag:.4},
 fox:{rest:-1.2,len:7,th:6,len2:6,th2:5,bend:.3,k:.07,c:.05,sg:-1,col:'#f2762e',col2:'#fff1de'},
 hen:{rest:-1.7,len:6,th:5,len2:5,th2:4,bend:.5,k:.1,c:.06,sg:-1,col:'#fff',col2:'#ffc2d6'}};
const BM={
 punch:{su:4,ac:4,rc:9,x0:4,x1:24,y0:17,y1:31,dmg:4,kb:2.3,lift:0,stun:14,hs:3,shk:2,spin:0,force:1.2,lunge:0,w:['POW!','BIFF!','BOP!','PFFT!']},
 kick:{su:7,ac:5,rc:12,x0:4,x1:30,y0:2,y1:20,dmg:5,kb:3.6,lift:1.6,stun:20,hs:5,shk:4,spin:.12,force:2,lunge:.6,w:['WHAM!','THWACK!','YEET!']},
 head:{su:10,ac:7,rc:18,x0:6,x1:26,y0:20,y1:38,dmg:6,kb:5,lift:2.4,stun:30,hs:8,shk:6,spin:.2,force:3,lunge:2.3,w:['BONK!','DONK!','KABOOM!']}};
const AN={
 mouse:{kind:'animal',id:'mouse',name:'MOUSE',body:'#b9bccb',belly:'#fff0f4',dark:'#7c7f96',eye:'#2a1f45',spd:.9,jump:.95,pow:.75,hp:100,wt:.8,cry:'SQUEAK!',quip:'Small. Goofy. Furious.',voice:['sine',1500,1900,.08,0],head:dMouse,ek:'disc',tk:'line',
  ab:{name:'TAIL WHIP',desc:'Charged tail spin hits everyone near.',col:'#ff9fb5'},mv:{punch:{su:3,rc:8,dmg:3.6,w:['PIP!','TAP!','SQEAK!']},head:{x1:20,kb:3.4,lunge:1.4,w:['BONK!','TINY BONK!']}}},
 dog:{kind:'animal',id:'dog',name:'DOGGO',body:'#d9a066',belly:'#f6dfb8',dark:'#8a4e22',eye:'#2a1f45',spd:1,jump:1,pow:1,hp:110,wt:1.1,cry:'ARF!',quip:'Who is a good boy? Not him.',voice:['square',220,90,.14,0],head:dDog,ek:'leaf',tk:'line',
  ab:{name:'THROW AWAY',desc:'Grabs the nearest enemy and hurls them far.',col:'#ffd23f'},mv:{punch:{su:6,rc:11,dmg:4.6,kb:3,x1:26,w:['SMACK!','PAW!']},head:{su:13,ac:8,rc:22,dmg:7.5,kb:7,lunge:3,shk:8,w:['DONK!','HEADBUTT!','BORK!']}}},
 hen:{kind:'animal',id:'hen',name:'CLUCKY',body:'#fff8ee',belly:'#ffe9d0',dark:'#d9a080',eye:'#2a1f45',leg:'#ffb03a',foot:'#ffb03a',spd:1.05,jump:1.1,pow:.9,hp:92,wt:.85,cry:'BAWK!',quip:'Chicken out? Never.',voice:['triangle',500,860,.2,40],head:dHen,ek:'leaf',tk:'leaf',peck:true,
  ab:{name:'EGG BLAST',desc:'Fires three explosive eggs.',col:'#fff4a8'},mv:{punch:{su:3,ac:3,rc:7,dmg:3.2,x1:26,w:['PECK!','PECK PECK!','BAWK!']},head:{su:8,ac:6,rc:15,dmg:6,y0:24,y1:40,kb:4,lunge:3,w:['BEAK BONK!','PECKER!']}}},
 fox:{kind:'animal',id:'fox',name:'FOXY',body:'#f2762e',belly:'#fff1de',dark:'#3a2418',eye:'#2a1f45',spd:1.2,jump:1.1,pow:.95,hp:92,wt:.85,cry:'YIP!',quip:'Outfoxed. By nobody.',voice:['triangle',1000,1500,.12,0],head:dFox,ek:'tri',tk:'leaf',
  ab:{name:'BITE',desc:'Lunges and chomps. Holds the target.',col:'#ff4d5e'},mv:{punch:{su:3,rc:8,dmg:4.2,w:['SCRATCH!','SWIPE!']},head:{su:9,dmg:6,kb:5,w:['SNOUT!','BOOP!']}}}};
for(const k in AN){const s=AN[k];s.ears=EARS[k].map(d=>Object.assign({},d));s.tail=Object.assign({},TAILS[k]);s.nm=s.name}
function antiOf(S){const o=Object.assign({},S);Object.assign(o,{anti:true,name:'ANTI-'+S.name,body:'#2a1f45',belly:'#8b4dff',dark:'#120a2a',limb:'#2a1f45',foot:'#120a2a',leg:'#2a1f45',eye:'#c6ff3d',hp:240,spd:S.spd*1.35,pow:1.15,wt:1.2,boss:true});
 o.ears=S.ears.map(d=>Object.assign({},d,{col:'#2a1f45',col2:'#120a2a',inn:'#ff4d9a'}));o.tail=Object.assign({},S.tail,{col:'#8b4dff',col2:'#ff4d9a'});
 o.mv={punch:{su:4,dmg:6,kb:3.4,w:['POW!','CRUNCH!']},kick:{su:6,dmg:8,kb:5,w:['WHAM!','KRAK!']},head:{su:9,dmg:8,w:['BONK!']}};return o}
/* ---------- enemies ---------- */
const GOO={kind:'goo',id:'goo',name:'ANTI-MAN',body:'#4a1fa8',belly:'#7a4cff',dark:'#2a0f66',foot:'#2a0f66',spd:1.55,jump:1,pow:1,hp:26,wt:.9,cry:'BLORP',voice:['sawtooth',150,60,.15,25],ears:[],tail:null,out:'#7dff6a',
 mv:{punch:{su:5,dmg:4,kb:2.4},kick:{su:8,dmg:5,kb:3.6}}};
const MAGMA={kind:'magma',id:'magma',name:'ANTI-GIRL',body:'#3a2433',belly:'#ff7a2e',dark:'#1d1019',foot:'#ff7a2e',spd:1.05,jump:1,pow:1,hp:38,wt:1,cry:'HISSS',voice:['sawtooth',320,120,.18,30],ears:[],tail:null,out:'#ff9a3c',
 mv:{kick:{su:11,ac:6,rc:16,x0:4,x1:38,y0:6,y1:24,dmg:6,kb:4.4,lift:2,stun:24,hs:6,shk:5,w:['KICK!','SIZZLE!']},punch:{su:8,dmg:4,kb:2.6}}};
const ROCK={kind:'rock',id:'rock',name:'ANTI-ROCK',body:'#4a4560',belly:'#ff4d6e',dark:'#25213a',foot:'#25213a',spd:.8,jump:.8,pow:1,hp:34,wt:2,cry:'GRRR',voice:['square',90,50,.2,0],ears:[],tail:null,out:'#ff4d6e',
 mv:{punch:{su:9,dmg:5,kb:3.2,w:['THUD!']}}};
/* ---------- weapon icons ---------- */
function wIcon(c,t,k){k=k||1;c.save();c.scale(k,k);
 if(t==='rock'){pth(c,'#a7a7b8',()=>{c.moveTo(-6,1);c.lineTo(-3,-5);c.lineTo(3,-6);c.lineTo(6,-1);c.lineTo(5,4);c.lineTo(-2,5);c.closePath()},1.8);el(c,'rgba(255,255,255,.45)',-1.5,-2.5,2.4,1.3,-.4,0);el(c,'rgba(60,60,80,.35)',2,2,2.2,1.2,0,0)}
 else if(t==='pan'){rr(c,'#8a5a2b',-11,-1.6,9,3.2,1.6,1.6);ci(c,'#4d5266',3,0,7,1.8);ci(c,'#7b839e',3,0,4.6,0);el(c,'rgba(255,255,255,.5)',1,-2,2,1,-.5,0)}
 else if(t==='feather'){pth(c,'#ffc2e8',()=>{c.moveTo(-8,5);c.quadraticCurveTo(-4,-9,9,-6);c.quadraticCurveTo(6,6,-8,5)},1.8);line(c,'#fff',-8,5,6,-4.5,1.2);line(c,'#ff8ad0',-1,0,2,3.5,1)}
 else if(t==='slime'){pth(c,'#6dff5a',()=>{c.moveTo(-6,4);c.quadraticCurveTo(-8,-4,0,-6);c.quadraticCurveTo(8,-4,6,4);c.quadraticCurveTo(0,6,-6,4)},1.8);ci(c,'#fff',-2,-1,1.8,0);ci(c,'#fff',3,-1,1.8,0);ci(c,'#12330c',-1.6,-.8,.8,0);ci(c,'#12330c',3.4,-.8,.8,0);el(c,'rgba(255,255,255,.55)',-3,-4,1.6,.9,-.4,0)}
 else if(t==='pillow'){rr(c,'#fff4dc',-8,-5.5,16,11,4.5,1.8);c.strokeStyle='#ff9ac0';c.lineWidth=1;c.setLineDash([2,2]);c.beginPath();c.moveTo(-5.5,-3);c.lineTo(5.5,-3);c.stroke();c.setLineDash([]);ci(c,'#ff9ac0',0,0,1.2,0)}
 else if(t==='egg'){el(c,'#fffdf0',0,0,3.6,4.6,0,1.6);el(c,'rgba(255,255,255,.7)',-1,-1.6,1,1.6,-.3,0)}
 else{rr(c,'#6c9a4c',-11,-3,22,6,3,1.8);rr(c,'#4d7a34',-5,2,4,5,1.5,1.4);ci(c,'#ff8a3c',11,0,3.6,1.6);rr(c,'#3a5a28',-3,-5,6,2.4,1,1.2);el(c,'rgba(255,255,255,.35)',-2,-1.4,6,.8,0,0)}
 c.restore()}
function sparkle(x,y,r,col){g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill()}

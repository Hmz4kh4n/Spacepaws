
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
/* ---------- characters ---------- */
function stick(c,col,a){return col}
function drawActor(c,F){c.setTransform(RS,0,0,RS,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,64,64);const k=F.sp.kind;
 if(k==='animal')drawAnimal(c,F);else if(k==='goo')drawGoo(c,F);else if(k==='magma')drawMagma(c,F);else drawRock(c,F)}
function drawAnimal(c,F){const S=F.sp,P=pose(F),cx=32,lean=P.lean,limbC=S.limb||S.body,foot=S.foot||S.dark,legC=S.leg||(S.id==='panda'?S.dark:S.body);
 if(F.tail){const d=F.tail.d,wag=(S.id==='dog'&&(F.st==='idle'||F.st==='walk'))?Math.sin(F.anim*.3)*d.wag:0;drawApp(c,S.tk,cx-5.5+lean*.5,50.5,d.rest,d.len,d.th,d.len2,d.th2,d.col,d.col2,F.tail.a+wag,F.tail.a2,d.bend,null);if(F.glowTail)glow(c,cx-12,48,12,'rgba(255,159,181,.7)')}
 const arm=(ang,sx,col)=>{const sy=45.6,L=P.aL,hx=sx+Math.sin(ang)*L,hy=sy+Math.cos(ang)*L;chain(c,[sx,sy,hx,hy],3.6,col);ci(c,col,hx,hy,2.1,OL*.85)};
 arm(P.aB,cx-3+lean,limbC);
 const leg=(f,hxo,col)=>{chain(c,[cx+hxo+lean*.3,52,cx+f[0]+.4,57.2+f[1]],S.leg?2.6:4.4,col);el(c,foot,cx+f[0]+1.4,58.3+f[1],3.2,1.9,0,OL*.85)};
 leg(P.fB,-3,legC);leg(P.fF,3,legC);
 rr(c,S.body,cx-6.2+lean,41.4,12.4,12.4,5.4,OL);el(c,S.belly,cx+1.1+lean,48.4,3.6,4.8,0,0);
 const hx=cx-10.5+lean+P.hdx,hy=27.5+P.hdy;
 c.save();c.translate(hx+10.5,hy+17.5);c.scale(1.3,1.3);c.translate(-(hx+10.5),-(hy+17.5));
 rr(c,S.body,hx,hy,21,17,7.8,OL);S.head(c,F,hx,hy,P.e,S);
 for(const e of F.ears){const d=e.d;drawApp(c,S.ek,hx+d.ax+.5,hy+d.ay+.5,d.rest,d.len,d.th,d.len2,d.th2,d.col,d.col2,e.a,e.a2,0,d.inn)}
 c.restore();arm(P.aF,cx+4+lean,limbC)}
function arms(c,P,cx,col,w,sy){const a=(ang,sx)=>{const L=P.aL,hx=sx+Math.sin(ang)*L,hy=sy+Math.cos(ang)*L;chain(c,[sx,sy,hx,hy],w,col);return[hx,hy]};return[a(P.aB,cx-3+P.lean),a(P.aF,cx+4+P.lean)]}
function drawGoo(c,F){const S=F.sp,P=pose(F),cx=32,l=P.lean,A=F.anim,wb=Math.sin(A*.18)*.5;
 const[hb]=[0];const ar=(ang,sx)=>{const L=P.aL+1,hx=sx+Math.sin(ang)*L,hy=45.6+Math.cos(ang)*L;chain(c,[sx,45.6,hx,hy],4,S.body);ci(c,S.belly,hx,hy,2.6,OL*.85)};
 ar(P.aB,cx-3+l);
 [[P.fB,-3],[P.fF,3]].forEach(([f,o])=>{chain(c,[cx+o+l*.3,52,cx+f[0],57.4+f[1]],4.6,S.dark);el(c,S.body,cx+f[0]+1.4,58.4+f[1],3.4,2,0,OL*.85)});
 pth(c,S.body,()=>{c.moveTo(cx-7+l,53);c.quadraticCurveTo(cx-9+l,41+wb,cx+l,40+wb);c.quadraticCurveTo(cx+9+l,41+wb,cx+7+l,53);c.quadraticCurveTo(cx+l,55,cx-7+l,53)},OL);
 el(c,S.belly,cx+1+l,47,3.2,4.4,0,0);
 const hx=cx+l+P.hdx,hy=36+P.hdy;c.save();c.translate(hx,hy+10);c.scale(1.25,1.25*(1+wb*.03));c.translate(-hx,-hy-10);
 pth(c,S.body,()=>{c.moveTo(hx-10,hy+8);c.quadraticCurveTo(hx-12,hy-6,hx-3,hy-8);c.quadraticCurveTo(hx+1,hy-11,hx+5,hy-7);c.quadraticCurveTo(hx+12,hy-5,hx+10,hy+7);c.quadraticCurveTo(hx,hy+11,hx-10,hy+8)},OL);
 el(c,'rgba(255,255,255,.3)',hx-5,hy-3,2.6,1.3,-.5,0);
 const e=P.e;
 if(e==='hurt'||e==='ko'||e==='win'){[-3.6,3.6].forEach(o=>{line(c,'#c6ff3d',hx+o-1.4,hy-1.4,hx+o+1.4,hy+1.4,1.1);line(c,'#c6ff3d',hx+o+1.4,hy-1.4,hx+o-1.4,hy+1.4,1.1)})}
 else[-3.8,3.8].forEach((o,i)=>{glow(c,hx+o,hy,5,'rgba(198,255,61,.45)');el(c,'#c6ff3d',hx+o,hy,1.9,1.6,i?-.3:.3,0);ci(c,'#12330c',hx+o+.5,hy,.6,0);line(c,S.dark,hx+o-2.8,hy-2.6+(i?0:1.2),hx+o+2.6,hy-2.6+(i?1.2:0),1.5)});
 rr(c,S.dark,hx-4.6,hy+3.4,9.4,3.6,1.6,0);for(let i=0;i<4;i++){c.fillStyle='#fff';c.beginPath();c.moveTo(hx-4.2+i*2.2,hy+3.4);c.lineTo(hx-3.1+i*2.2,hy+5.1);c.lineTo(hx-2+i*2.2,hy+3.4);c.fill()}
 c.restore();
 for(let i=0;i<3;i++)ci(c,S.belly,cx-5+i*5+l,54+((A*.12+i*1.7)%4),.95,0);
 ar(P.aF,cx+4+l)}
function drawMagma(c,F){const S=F.sp,P=pose(F),cx=32,l=P.lean,A=F.anim;
 const ar=(ang,sx)=>{const L=P.aL,hx=sx+Math.sin(ang)*L,hy=45+Math.cos(ang)*L;chain(c,[sx,45,hx,hy],3,S.body);ci(c,S.belly,hx,hy,2,OL*.8)};
 ar(P.aB,cx-3+l);
 [[P.fB,-2.5],[P.fF,2.5]].forEach(([f,o])=>{chain(c,[cx+o+l*.3,50,cx+f[0]+.3,57.5+f[1]],3.2,S.belly);ci(c,S.dark,cx+f[0]+.8,58.2+f[1],2.4,OL*.8)});
 rr(c,S.body,cx-5+l,39.5,10,12,4.5,OL);
 c.strokeStyle='#ffb04a';c.lineWidth=.9;c.lineCap='round';c.beginPath();c.moveTo(cx-2+l,42);c.lineTo(cx-.5+l,46);c.lineTo(cx-3+l,50);c.moveTo(cx+3+l,43);c.lineTo(cx+1.5+l,47);c.stroke();glow(c,cx+l,46,8,'rgba(255,122,46,.35)');
 const hx=cx+l+P.hdx,hy=31+P.hdy;c.save();c.translate(hx,hy+9);c.scale(1.22,1.22);c.translate(-hx,-hy-9);
 for(let i=0;i<5;i++){const x=hx-7.5+i*3.7,h=8+Math.sin(A*.22+i*1.3)*3+(i===2?3:0);pth(c,i%2?'#ffd23f':'#ff7a2e',()=>{c.moveTo(x-2.4,hy-4);c.quadraticCurveTo(x-1+Math.sin(A*.2+i)*1.5,hy-4-h*.6,x+Math.sin(A*.25+i)*2,hy-4-h);c.quadraticCurveTo(x+1.6,hy-4-h*.5,x+2.4,hy-4)},OL*.7)}
 pth(c,'#3a2433',()=>{c.arc(hx,hy+2,8.4,0,TAU)},OL);
 c.strokeStyle='#ff9a3c';c.lineWidth=.8;c.beginPath();c.moveTo(hx+3,hy-5);c.lineTo(hx+5,hy-1);c.lineTo(hx+3.4,hy+2);c.moveTo(hx-6,hy+3);c.lineTo(hx-4,hy+6);c.stroke();
 const e=P.e;
 if(e==='hurt'||e==='ko'||e==='win'){[-3,3].forEach(o=>{line(c,'#ffd23f',hx+o-1.4,hy-.4,hx+o+1.4,hy+2.4,1);line(c,'#ffd23f',hx+o+1.4,hy-.4,hx+o-1.4,hy+2.4,1)})}
 else[-3.2,3.2].forEach((o,i)=>{el(c,'#ffd23f',hx+o,hy+1,2,1.3,i?-.4:.4,0);ci(c,'#7a1a00',hx+o+.4,hy+1.2,.7,0);line(c,'#120a10',hx+o-2.4,hy-1.6+(i?0:1.3),hx+o+2.4,hy-1.6+(i?1.3:0),1.3)});
 rr(c,'#120a10',hx-3.2,hy+4.4,6.4,2.4,1.2,0);c.fillStyle='#ffb04a';c.fillRect(hx-2.4,hy+4.4,1,1.2);c.fillRect(hx+1.4,hy+4.4,1,1.2);
 c.restore();ar(P.aF,cx+4+l);if(R()<.04)part(F.x+rnd(-5,5),F.y-rnd(10,40),rnd(-.3,.3),rnd(-.8,-.2),ri(16,28),'#ffb04a','sq',-.01,1.4)}
function drawRock(c,F){const S=F.sp,P=pose(F),cx=32,A=F.anim,ball=F.st==='curl'||F.st==='roll';
 if(ball){c.save();c.translate(cx,46);c.rotate(F.rollAng||0);if(F.st==='curl'){const s=1-Math.min(1,F.t/28)*.12;c.scale(s,s)}
  pth(c,S.body,()=>{c.arc(0,0,13,0,TAU)},OL);for(let i=0;i<5;i++){const a=i*1.26;el(c,S.dark,Math.cos(a)*8,Math.sin(a)*8,3.4,2.2,a,0)}
  c.strokeStyle=S.belly;c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(-9,-3);c.lineTo(-4,0);c.lineTo(-6,6);c.moveTo(8,-6);c.lineTo(3,-2);c.lineTo(7,4);c.stroke();glow(c,0,0,15,'rgba(255,77,110,.3)');
  [-4,4].forEach(o=>{el(c,'#ffd23f',o,-1,1.8,1.2,o>0?-.4:.4,0)});c.restore();return}
 const ar=(ang,sx)=>{const L=P.aL,hx=sx+Math.sin(ang)*L,hy=45.6+Math.cos(ang)*L;chain(c,[sx,45.6,hx,hy],5,S.body);ci(c,S.dark,hx,hy,3,OL*.85)};
 ar(P.aB,cx-5+P.lean);
 [[P.fB,-3.6],[P.fF,3.6]].forEach(([f,o])=>{chain(c,[cx+o,53,cx+f[0],57.6+f[1]],5.4,S.dark);el(c,S.body,cx+f[0]+1.4,58.5+f[1],3.8,2,0,OL*.85)});
 pth(c,S.body,()=>{c.moveTo(cx-10+P.lean,54);c.lineTo(cx-11+P.lean,44);c.quadraticCurveTo(cx-10+P.lean,32,cx-3+P.lean,32);c.lineTo(cx+4+P.lean,31);c.quadraticCurveTo(cx+12+P.lean,33,cx+11+P.lean,45);c.lineTo(cx+9+P.lean,54);c.closePath()},OL);
 c.strokeStyle=S.belly;c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.moveTo(cx-6+P.lean,36);c.lineTo(cx-3+P.lean,41);c.lineTo(cx-7+P.lean,47);c.moveTo(cx+6+P.lean,40);c.lineTo(cx+3+P.lean,45);c.stroke();glow(c,cx+P.lean,43,12,'rgba(255,77,110,.22)');
 const e=P.e,ex=cx+P.lean+P.hdx;
 if(e==='hurt'||e==='ko'||e==='win'){[-3.6,3.6].forEach(o=>{line(c,'#ffd23f',ex+o-1.3,35.2,ex+o+1.3,37.8,1);line(c,'#ffd23f',ex+o+1.3,35.2,ex+o-1.3,37.8,1)})}
 else[-3.6,3.6].forEach((o,i)=>{el(c,'#ffd23f',ex+o,36.5,1.8,1.3,i?-.4:.4,0);line(c,S.dark,ex+o-2.4,34+(i?0:1.2),ex+o+2.4,34+(i?1.2:0),1.4)});
 rr(c,S.dark,ex-3.4,40,6.8,2.4,1,0);ar(P.aF,cx+5+P.lean)}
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

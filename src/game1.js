
/* ================= STATE ================= */
const G={mode:'menu',phase:'intro',pt:0,frame:0,hitstop:0,slow:0,shake:0,actors:[],hero:null,parts:[],texts:[],items:[],proj:[],rings:[],fbs:[],camX:0,paused:false,kills:0,toSpawn:0,maxAlive:3,spawnT:0,drop:300,boss:null,scene:null,carry:null,
 cfg:{name:'MOUSEY',animal:'mouse',level:1,fight:1,cleared:[],unlocked:['mouse','dog','hen']}};
const FIGHTS=10;
function part(x,y,vx,vy,life,col,type,gr,sz){G.parts.push({x,y,vx,vy,life,max:life,col,type,gr:gr==null?.12:gr,sz:sz||1})}
function burst(x,y,n,cols,sp){for(let i=0;i<n;i++){const a=R()*TAU,s=rnd(.5,sp||2);part(x,y,Math.cos(a)*s,Math.sin(a)*s-.5,ri(14,26),cols[ri(0,cols.length-1)],'star',.05)}}
function dust(x,y,n){for(let i=0;i<n;i++)part(x+rnd(-4,4),y-1,rnd(-1.2,1.2),rnd(-.8,-.1),ri(12,24),'#f0e6ff','sq',.02,rnd(1.6,3))}
function debris(x,y,n,cols,sp){for(let i=0;i<n;i++){const a=-R()*PI,s=rnd(1,sp||4);part(x,y,Math.cos(a)*s,Math.sin(a)*s,ri(24,46),cols[ri(0,cols.length-1)],'sq',.16,rnd(1.6,3.6))}}
function smoke(x,y,n){for(let i=0;i<n;i++)part(x+rnd(-5,5),y+rnd(-5,5),rnd(-.6,.6),rnd(-1,-.2),ri(30,52),['#6b6478','#8a8398','#4f4a5e'][ri(0,2)],'smoke',-.01,rnd(3,6))}
function ring(x,y,r,col,life){G.rings.push({x,y,r,col:col||'#fff',t:0,life:life||14})}
function pop(x,y,s,col,sz){G.texts.push({x,y,s,col:col||'#fff',sz:sz||8,t:0,life:44})}
function txt(s,x,y,col,al,sz,ink){sz=sz||8;g.font=(sz*1.45)+'px '+FONT;g.textAlign=al||'left';g.textBaseline='top';g.lineJoin='round';if(!ink){g.lineWidth=Math.max(2.2,sz*.34);g.strokeStyle='#2a1f45';g.strokeText(s,x,y)}g.fillStyle=col||'#fff';g.fillText(s,x,y)}
/* ================= ACTORS ================= */
function mvOf(A,k){const b=BM[k],o=A.sp.mv&&A.sp.mv[k];return o?Object.assign({},b,o):b}
const ATK={punch:1,kick:1,head:1};
function mkA(sp,team){const[c,sc]=mkCv(192,192),[oc,ox]=mkCv(192,192);
 return{sp,team,cvs:c,sc,ocv:oc,octx:ox,name:'',x:60,y:232,vx:0,vy:0,face:1,hp:sp.hp,maxhp:sp.hp,shown:sp.hp,st:'idle',t:0,anim:ri(0,200),grounded:false,plat:null,walkPh:0,hitDone:false,stun:0,inv:0,flash:0,slapCd:0,rot:0,vr:0,bounces:0,buf:null,bt:0,win:false,dead:false,held:null,heldBy:null,thr:false,slam:false,thrower:null,bowl:null,ign:0,cool:0,blink:0,safe:{x:60,y:232},c:{l:0,r:0,d:0,act:null,face:0},ai:{hold:0,tcd:rnd(120,260),rcd:rnd(80,160)},
  ears:(sp.ears||[]).map(d=>({d,a:0,v:0,a2:0})),tail:sp.tail?{d:sp.tail,a:0,v:0,a2:0}:null,wob:{a:0,v:0,a2:0},puff:{a:0,v:0,a2:0},ab:0,abLvl:1,wpn:null,wmel:null,laugh:0,stuck:0,rollAng:0,alpha:1,scale:sp.boss?1.25:1,glowTail:false,hitSet:null,thrDmg:0,rollDir:1}}
function pose(F){const sp=F.sp,m=ATK[F.st]?mvOf(F,F.st):null,t=F.t,a=F.anim,P={lean:0,hdx:0,hdy:0,aF:.3,aB:-.3,aL:7,fF:[3,0],fB:[-3,0],e:'n'};
 if(F.st==='idle'||F.st==='walk'){
  if(!F.grounded){P.fF=[6,-4];P.fB=[-4,-2];P.aF=1.3;P.aB=-1.1;P.hdy=F.vy<0?-1:0}
  else if(Math.abs(F.vx)>.3){const s=Math.sin(F.walkPh),c=Math.cos(F.walkPh);P.fF=[3+s*4,-Math.max(0,c)*2.5];P.fB=[-3-s*4,-Math.max(0,-c)*2.5];P.aF=.3+s*.7;P.aB=-.3-s*.7;P.hdy=Math.abs(s)>.8?1:0;P.lean=1}
  else P.hdy=Math.sin(a*.09)>0?0:1;
 }else if(m){let ph,u;const su=m.su,ac=m.ac,rc=m.rc;
  if(t<=su){ph=0;u=t/su}else if(t<=su+ac){ph=1;u=(t-su)/ac}else{ph=2;u=Math.min(1,(t-su-ac)/rc)}
  P.e='atk';
  if(F.st==='punch'){
   if(sp.peck){if(ph===0){P.hdx=-lerp(0,2,u);P.lean=-1;P.aF=-.6;P.aB=.6}else if(ph===1){P.hdx=6;P.hdy=2;P.lean=3;P.aF=-.4;P.aB=.4}else{P.hdx=lerp(6,0,u);P.hdy=lerp(2,0,u);P.lean=lerp(3,0,u);P.aF=-.4;P.aB=.4}}
   else if(ph===0){P.aF=lerp(.3,-.9,u);P.lean=-1;P.aB=.8}
   else if(ph===1){P.aF=1.55;P.aL=11;P.lean=2;P.aB=.9;P.hdx=1}
   else{P.aF=lerp(1.55,.3,u);P.aL=lerp(11,7,u);P.lean=lerp(2,0,u);P.aB=.9}
  }else if(F.st==='kick'){P.aF=-.9;P.aB=1.2;
   if(ph===0){P.fF=[lerp(3,7,u),lerp(0,-7,u)];P.lean=-lerp(0,2,u)}
   else if(ph===1){P.fF=[15,-7];P.lean=-3;P.hdx=-1}
   else{P.fF=[lerp(15,3,u),lerp(-7,0,u)];P.lean=-lerp(3,0,u)}
  }else{P.aF=-.3;P.aB=.3;
   if(ph===0){P.lean=-lerp(0,3,u);P.hdx=-lerp(0,3,u);P.hdy=lerp(0,1,u)}
   else if(ph===1){P.lean=4;P.hdx=6;P.hdy=3;P.fF=[6,0];P.fB=[-5,0]}
   else{P.lean=lerp(4,0,u);P.hdx=lerp(6,0,u);P.hdy=lerp(3,0,u)}}
 }else if(F.st==='carry'){P.aF=2.9;P.aB=-2.9;P.hdy=1;P.e='atk'}
 else if(F.st==='rec'){P.aF=1.5;P.aB=.8;P.lean=1}
 else if(F.st==='throw'){P.aF=lerp(2.6,.6,Math.min(1,F.t/24));P.aB=-.6;P.e='atk';P.lean=F.t<14?-2:2}
 else if(F.st==='abil'){P.e='atk';const k=sp.id;
  if(k==='fox'){P.lean=F.t<8?-3:4;P.aF=1.4;P.aB=-1;P.fF=[8,-3]}else if(k==='hen'){P.aF=2.4;P.aB=-2.4;P.hdy=F.t%8<4?0:2;P.lean=-1}else if(k==='dog'){P.aF=1.5;P.aB=1.5;P.lean=F.t<10?-3:3}else{P.aF=2.6;P.aB=-2.6;P.lean=F.t<20?-2:0}}
 else if(F.st==='dizzy'){P.e='hurt';P.hdy=Math.sin(a*.3)>0?1:0;P.lean=-1}
 else if(F.st==='hurt'||F.st==='ko'||F.st==='held'){P.e=F.st==='ko'?'ko':'hurt';P.lean=-3;P.hdx=-2;const fl=Math.sin(a*.7);P.aF=2.4+fl*.5;P.aB=-2.3-fl*.5;P.fF=[6,-3];P.fB=[-6,-2]}
 if(F.laugh>0){P.e='win';P.hdy=(a>>2)&1}
 if(F.win){P.e='win';P.aF=2.7;P.aB=-2.7;P.hdy=(a>>3)&1}
 if(P.e==='n'&&(F.anim%200)<6)P.e='blink';
 return P}
/* springs */
function stepSp(s,k,c){s.v-=k*s.a;s.v*=1-c;s.a+=s.v;if(s.a>2.8){s.a=2.8;s.v*=-.3}if(s.a<-2.8){s.a=-2.8;s.v*=-.3}s.a2+=(-s.v*1.7-s.a2)*.35}
function stepFx(F){for(const e of F.ears){const pa=e.a;stepSp(e,e.d.k,e.d.c);if(R()<.004)e.v+=(R()-.5)*.14;const sl=e.d.slap;
  if(sl&&F.slapCd<=0&&Math.abs(e.v)>.1&&(sl[1]>0?(pa<sl[0]&&e.a>=sl[0]):(pa>sl[0]&&e.a<=sl[0]))){F.slapCd=20;slapFx(F)}}
 if(F.tail)stepSp(F.tail,F.tail.d.k,F.tail.d.c);stepSp(F.wob,.16,.07);stepSp(F.puff,.14,.06)}
function react(F,force,d){for(const e of F.ears)e.v+=e.d.sg*force*d*(.17+R()*.07);if(F.tail)F.tail.v+=F.tail.d.sg*force*d*(.14+R()*.05);F.wob.v+=force*.1*(F.sp.wt>1.15?1.6:F.sp.id==='goo'?2.2:1);F.puff.v+=force*.14}
function slapFx(F){G.texts.push({x:F.x+F.face*4,y:F.y-40,s:'FLAP!',col:'#fff',sz:8,t:0,life:30});sfx('slap');burst(F.x+F.face*6,F.y-24,4,['#fff','#ffd23f'],1.4);F.wob.v+=.12;if(G.mode==='fight')G.hitstop=Math.max(G.hitstop,2)}
/* ================= INPUT ================= */
const ctl={l:0,r:0,d:0,act:null};
const KM={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyS:'d',ArrowDown:'d',KeyW:'jump',ArrowUp:'jump',Space:'jump',KeyF:'punch',KeyJ:'punch',KeyG:'kick',KeyK:'kick',KeyH:'head',KeyL:'head',KeyR:'grab',KeyE:'grab',KeyQ:'abil',KeyU:'abil'};
addEventListener('keydown',e=>{if(G.mode!=='fight')return;if(e.code==='KeyP'||e.code==='Escape'){togglePause();e.preventDefault();return}const m=KM[e.code];if(!m)return;e.preventDefault();ac();
 if(m==='l'||m==='r'||m==='d')ctl[m]=1;else if(!e.repeat)ctl.act=m});
addEventListener('keyup',e=>{const m=KM[e.code];if(m==='l'||m==='r'||m==='d')ctl[m]=0});
addEventListener('blur',()=>{ctl.l=ctl.r=ctl.d=0;if(G.mode==='fight'&&!G.paused)togglePause()});
function bind(id,down,up){const el=$(id);const dn=e=>{e.preventDefault();ac();el.classList.add('on');try{el.setPointerCapture(e.pointerId)}catch(_){}down()},upf=e=>{e.preventDefault();el.classList.remove('on');up&&up()};
 el.addEventListener('pointerdown',dn);el.addEventListener('pointerup',upf);el.addEventListener('pointercancel',upf);el.addEventListener('lostpointercapture',upf)}
bind('tL',()=>ctl.l=1,()=>ctl.l=0);bind('tR',()=>ctl.r=1,()=>ctl.r=0);
[['tJ','jump'],['tP','punch'],['tK','kick'],['tG','grab'],['tH','head'],['tA','abil']].forEach(([id,a])=>bind(id,()=>ctl.act=a));
if('ontouchstart' in window||(window.matchMedia&&matchMedia('(pointer:coarse)').matches))document.body.classList.add('touch');
/* ================= AI ================= */
function nearestEnemy(A,maxd){let b=null,bd=maxd||1e9;for(const O of G.actors){if(O.team===A.team||O.dead||O.st==='ko'||O.st==='held'||O.alpha<.5)continue;const d=Math.abs(O.x-A.x);if(d<bd&&Math.abs(O.y-A.y)<30){bd=d;b=O}}return b}
function groundAhead(A,dir){const p=A.plat;if(!p)return true;const x=A.x+dir*10;return x>=p.x&&x<=p.x+p.w}
function aiBase(A,c){c.l=c.r=c.d=0;c.face=0;if(A.laugh>0||A.stuck>0)return null;const h=G.hero;if(!h||h.st==='ko'||h.dead||G.phase!=='fight')return null;
 const dx=h.x-A.x,dy=h.y-A.y;c.face=sgn(dx);return{h,dx,dy,d:Math.abs(dx),dir:sgn(dx),go:dx>0?'r':'l',back:dx>0?'l':'r'}}
function chase(A,c,s,rng_){if(s.d>rng_+A.ai.hold){if(groundAhead(A,s.dir))c[s.go]=1;else if(s.dy<=8&&s.d>26&&A.grounded){c.act='jump';c[s.go]=1}}
 if(s.dy<-22&&s.d<110&&A.grounded&&R()<.05){c.act='jump';c[s.go]=1}}
function gooAI(A,c){const s=aiBase(A,c);if(!s||(A.st!=='idle'&&A.st!=='walk'))return;
 if(s.d>22+A.ai.hold)chase(A,c,s,22);
 else{const atk=G.actors.filter(e=>e.team==='a'&&ATK[e.st]).length;
  if(A.cool<=0&&atk<2&&Math.abs(s.dy)<24){c.act=R()<.6?'punch':'kick';A.cool=ri(45,85);A.ai.hold=rnd(0,10)}else if(R()<.02)A.ai.hold=rnd(0,12);
  if(A.cool>0&&s.d<14&&groundAhead(A,-s.dir))c[s.back]=1}}
function magmaAI(A,c){const s=aiBase(A,c);if(!s||(A.st!=='idle'&&A.st!=='walk'))return;
 if(s.d>36+A.ai.hold)chase(A,c,s,36);
 else if(Math.abs(s.dy)<26){if(A.cool<=0){c.act=R()<.8?'kick':'punch';A.cool=ri(70,110);A.ai.hold=rnd(0,14)}else if(s.d<26&&groundAhead(A,-s.dir))c[s.back]=1}}
function rockAI(A,c){const s=aiBase(A,c);if(!s||(A.st!=='idle'&&A.st!=='walk'))return;
 if(s.d>26)chase(A,c,s,26);
 if(A.cool<=0&&s.d<120&&s.d>34&&Math.abs(s.dy)<22&&A.grounded){A.st='curl';A.t=0;A.face=s.dir;A.rollDir=s.dir;A.cool=ri(120,190);sfx('grab');pop(A.x,A.y-40,'!','#ff4d6e',14)}
 else if(A.cool<=0&&s.d<22&&Math.abs(s.dy)<24){c.act='punch';A.cool=ri(60,90)}}
function bossAI(A,c){const s=aiBase(A,c);if(!s||(A.st!=='idle'&&A.st!=='walk'))return;A.ai.tcd--;A.ai.rcd--;
 if(A.ai.tcd<=0){A.st='tele';A.t=0;A.ai.tcd=ri(230,340);sfx('tele');ring(A.x,A.y-20,26,'#c6ff3d',16);smoke(A.x,A.y-18,5);return}
 if(A.ai.rcd<=0&&s.d>70&&Math.abs(s.dy)<34){A.st='throw';A.t=0;A.face=s.dir;A.ai.rcd=ri(140,220);return}
 if(s.d>24+A.ai.hold)chase(A,c,s,24);
 else if(Math.abs(s.dy)<26){if(A.cool<=0){const r=R();c.act=r<.45?'punch':r<.85?'kick':'head';A.cool=ri(28,55);A.ai.hold=rnd(0,8)}}}
/* ================= COMBAT ================= */
function chargeAb(A,n){if(!A||A.team!=='h'||A.dead||A.ab>=100)return;A.ab=Math.min(100,A.ab+n);if(A.ab>=100){sfx('ready');pop(A.x,A.y-56,'ABILITY READY!','#ffd23f',9);ring(A.x,A.y-20,26,'#ffd23f',16)}}
function startAtk(A,k,w){A.st=k;A.t=0;A.hitDone=false;A.wmel=w||null;sfx('swing')}
function tryHit(F,k){const m=mvOf(F,k);if(F.hitDone)return;
 const a=F.x+F.face*m.x0*F.scale,b=F.x+F.face*m.x1*F.scale,x0=Math.min(a,b),x1=Math.max(a,b),y0=F.y-m.y1*F.scale,y1=F.y-m.y0*F.scale;
 if(F.wmel==='pan'){for(const p of G.proj){if(p.team===F.team)continue;if(p.x>x0-6&&p.x<x1+6&&p.y>y0-8&&p.y<y1+8){p.team=F.team;p.vx=-p.vx*1.3;p.vy=-1.5;p.own=F;p.life=Math.max(p.life,80);pop(p.x,p.y-8,'PING!','#fff',14);ring(p.x,p.y,16,'#fff',10);sfx('slap');F.hitDone=true;G.hitstop=Math.max(G.hitstop,4)}}if(F.hitDone)return}
 for(const O of G.actors){if(O.team===F.team||O.dead||O.st==='ko'||O.st==='held'||O.inv>0||O.alpha<.6)continue;
  if(x1>O.x-7&&x0<O.x+7&&y1>O.y-32&&y0<O.y){applyHit(F,O,m,k);break}}}
function applyHit(F,O,m,k){F.hitDone=true;const dir=sgn(O.x-F.x),wm=F.wmel;
 let dmg=Math.max(.5,m.dmg*F.sp.pow*(O.st==='hurt'?.85:1));if(wm==='pan')dmg*=2.4;if(wm==='feather')dmg=.5;if(wm==='pillow')dmg=1.5;
 if(O.st==='carry')release(O,0);
 if(O.st==='roll'||O.st==='curl'){O.hp=Math.max(0,O.hp-dmg*.3);O.flash=3;sfx('slap');pop(O.x,O.y-40,'CLANK!','#aaa',9);F.vx-=F.face*1.5;if(O.hp<=0)kill(O,F,dir);return}
 O.hp=Math.max(0,O.hp-dmg);chargeAb(F,k==='head'?12:9);
 O.face=-dir;O.t=0;O.stun=wm==='pillow'?34:m.stun;O.vx=dir*m.kb*(wm==='pan'?1.9:wm==='feather'?.15:wm==='pillow'?2.4:1)/O.sp.wt;O.vr=-O.face*m.spin;O.st='hurt';O.inv=O.stun+8;O.flash=4;O.thr=false;
 const lift=wm==='pan'?2.8:wm==='feather'?0:wm==='pillow'?3.2:m.lift;if(lift>0){O.vy=-lift;O.grounded=false;O.y-=1}else if(!O.grounded)O.vy=-.5;
 react(O,m.force,1);burst((F.x+O.x)/2+dir*3,O.y-20,k==='head'?10:6,['#fff','#ffd23f','#ff9fd0'],m.kb*.4+1);
 ring((F.x+O.x)/2+dir*3,O.y-18,k==='head'?26:16,'#fff',k==='head'?16:11);if(k!=='punch')debris(O.x,O.y-14,k==='head'?7:4,['#fff','#ffd23f','#ff9fd0'],3);
 const wd=m.w||BM[k].w;pop(O.x,O.y-38,wd[ri(0,wd.length-1)],k==='head'?'#ffd23f':k==='kick'?'#ff9fd0':'#fff',k==='head'?16:8);
 if(wm==='pan'){pop(O.x,O.y-50,'CLANG!','#ffd23f',16);G.shake=Math.max(G.shake,8);sfx('head');ring(O.x,O.y-18,30,'#ffd23f',16)}
 if(wm==='pillow'){pop(O.x,O.y-50,'FLUMP!','#fff4dc',14);burst(O.x,O.y-20,10,['#fff','#ffc2e8'],2.4)}
 if(wm==='feather'){O.laugh=170;O.stun=14;pop(O.x,O.y-50,'HAHAHA!','#ffc2e8',14);sfx('boing')}
 if(O.team==='h'&&R()<.5)pop(O.x-O.face*8,O.y-52,O.sp.cry,'#9ff',8);
 G.hitstop=m.hs+(wm==='pan'?4:0);G.shake=Math.max(G.shake,m.shk);sfx(k);voice(O.sp);
 if(O.hp<=0)kill(O,F,dir)}
function hurtDirect(O,src,dmg,o){if(O.dead||O.st==='ko')return;if(O.st==='carry')release(O,0);
 if(O.st==='roll'||O.st==='curl'){O.hp=Math.max(0,O.hp-dmg*.3);O.flash=3;pop(O.x,O.y-40,'CLANK!','#aaa',9);if(O.hp<=0)kill(O,src,1);return}
 O.hp=Math.max(0,O.hp-dmg);chargeAb(src,6);const kb=o.kb||0,dir=sgn(kb||1);O.face=-dir;O.t=0;O.stun=o.stun||20;O.vx=kb;O.vr=-O.face*(o.spin||0);O.st='hurt';O.inv=O.stun+6;O.flash=4;O.thr=false;
 if(o.lift){O.vy=-o.lift;O.grounded=false;O.y-=1}
 react(O,2,1);burst(O.x,O.y-18,7,['#fff','#ffd23f'],2);if(o.words)pop(O.x,O.y-38,o.words[ri(0,o.words.length-1)],'#ffd23f',9);
 G.hitstop=Math.max(G.hitstop,6);G.shake=Math.max(G.shake,3);sfx('head');voice(O.sp);
 if(O.hp<=0)kill(O,src,dir)}
function kill(O,F,dir){
 if(O.team==='h'){O.st='ko';O.t=0;O.vx=dir*7;O.vy=-5.5;O.grounded=false;O.vr=-O.face*.28;O.bounces=0;O.y-=1;O.thr=false;O.wpn=null;
  G.phase='dead';G.pt=0;G.slow=70;G.shake=8;G.hitstop=14;sfx('ko')}
 else{O.st='ko';O.t=0;O.vx=dir*4.5;O.vy=-4.2;O.grounded=false;O.vr=-O.face*.3;O.bounces=0;O.thr=false;O.y-=1;G.kills++;G.hitstop=Math.max(G.hitstop,8);G.shake=Math.max(G.shake,O.sp.boss?10:4);sfx('boing');
  burst(O.x,O.y-16,10,['#b57bff','#7dff6a','#fff'],3);debris(O.x,O.y-14,9,['#b57bff','#7dff6a','#ffb04a'],4.2);ring(O.x,O.y-16,O.sp.boss?44:26,'#d9b8ff',14);
  const h=G.hero;if(h&&!h.dead&&h.st!=='ko'){chargeAb(h,O.sp.boss?0:20);h.hp=Math.min(h.maxhp,h.hp+(O.sp.boss?0:2.5))}}}
function tryGrab(A){if(A.st!=='idle'&&A.st!=='walk')return;let best=null,bd=999;
 for(const O of G.actors){if(O.team===A.team||O.dead||O.st==='ko'||O.st==='held'||O.st==='carry'||O.sp.boss||O.st==='roll'||O.st==='curl')continue;const dx=O.x-A.x;if(Math.abs(O.y-A.y)>22||Math.abs(dx)>22)continue;if(sgn(dx)!==A.face&&Math.abs(dx)>8)continue;if(Math.abs(dx)<bd){bd=Math.abs(dx);best=O}}
 if(!best){A.st='rec';A.t=6;pop(A.x,A.y-40,'MISS','#aaa',8);return}
 A.st='carry';A.held=best;best.st='held';best.heldBy=A;best.thr=false;best.t=0;sfx('grab');pop(A.x,A.y-46,'GOT YA!','#ffd23f',8);burst(A.x+A.face*10,A.y-20,5,['#fff','#ffd23f'],1.2)}
function release(A,mode){const T=A.held;if(!T)return;A.held=null;T.heldBy=null;T.st='hurt';T.t=0;T.stun=36;T.inv=8;T.bowl=new Set();T.thrower=A;
 if(mode===1){T.thr=true;T.slam=false;T.vx=A.face*4.8;T.vy=-4.8;T.vr=A.face*.3;T.grounded=false;T.y-=1;sfx('swing');pop(A.x,A.y-46,'YEET!','#9ff',8)}
 else if(mode===2){T.thr=true;T.slam=true;T.vx=A.face*1.4;T.vy=6.4;T.vr=A.face*.1;T.ign=14;T.grounded=false;T.y-=1;sfx('swing');pop(A.x,A.y-46,'DOWN!','#ff9fd0',8)}
 else{T.thr=false;T.vx=-A.face*1.5;T.vy=-2;T.grounded=false;T.y-=1}
 A.st='rec';A.t=0}
function thrownImpact(A){const slam=A.slam,dm=A.thrDmg||(slam?8:6);A.thr=false;A.slam=false;A.thrDmg=0;hurtDirect(A,A.thrower,dm,{kb:A.vx*.3,lift:1.8,stun:26,words:slam?['SPLAT!','SLAM!']:['THUD!','OOF!'],spin:0});dust(A.x,A.y,6);ring(A.x,A.y-6,slam?30:22,'#fff',14);debris(A.x,A.y-4,slam?12:7,['#f0e6ff','#fff','#b57bff'],4);G.shake=Math.max(G.shake,slam?8:5)}
function fallVoid(A){
 if(A.team==='a'){A.dead=true;if(A.st!=='ko')G.kills++;const sx=clamp(A.x,24,WW-24);pop(sx,H-34,'YEET!','#ffd23f',16);sfx('boing');burst(sx,H-10,10,['#b57bff','#7dff6a','#fff'],2.5);G.hitstop=Math.max(G.hitstop,5);if(A===G.boss){A.dead=false;A.x=G.hero.x+40;A.y=G.hero.y-30;A.vy=0;A.vx=0}}
 else{A.hp=Math.max(0,A.hp-25);const s=A.safe;A.x=s.x;A.y=s.y-70;A.vx=0;A.vy=0;A.rot=0;A.vr=0;A.st='idle';A.t=0;A.thr=false;A.inv=100;A.blink=100;A.ign=0;
  pop(A.x,A.y-30,'FELL! -25%','#ff4d5e',8);sfx('boing');G.shake=Math.max(G.shake,5);if(A.hp<=0)kill(A,A,1)}}
/* ---------- abilities ---------- */
function tryAbility(A){if(A.ab<100||A.st==='abil'||A.st==='carry')return;A.ab=0;A.st='abil';A.t=0;A.hitSet=new Set();A.vx=0;sfx('abil');pop(A.x,A.y-56,A.sp.ab.name+'!',A.sp.ab.col,12);G.shake=Math.max(G.shake,3)}
function updAbil(A){const k=A.sp.id,t=++A.t,lm=1+.14*(A.abLvl-1),dir=A.face;
 const end=()=>{A.st='idle';A.t=0;A.glowTail=false;A.rot=0;A.abLvl++};
 if(k==='mouse'){A.glowTail=t<24;A.vx*=.6;
  if(t<22){if(t%4===0)burst(A.x-dir*10,A.y-16,2,['#ff9fb5','#fff'],1);A.wob.v+=.03}
  else if(t<=40){if(t===22){ring(A.x,A.y-16,40,'#ff9fb5',14);G.shake=Math.max(G.shake,6)}A.rot=(t-22)*.7*dir;
   for(const O of G.actors){if(O.team===A.team||O.dead||O.st==='ko'||A.hitSet.has(O)||O.alpha<.6)continue;if(Math.abs(O.x-A.x)<44&&Math.abs(O.y-A.y)<30){A.hitSet.add(O);hurtDirect(O,A,12*lm,{kb:sgn(O.x-A.x)*6.5,lift:3.4,stun:30,words:['WHIP!','TAIL SPIN!'],spin:.3});debris(O.x,O.y-16,6,['#ff9fb5','#fff'],3)}}}
  if(t>=54)end()}
 else if(k==='dog'){A.vx*=.6;
  if(t===10){let T=null,bd=999;for(const O of G.actors){if(O.team===A.team||O.dead||O.st==='ko'||O.st==='held'||O.sp.boss||O.alpha<.6)continue;const d=Math.abs(O.x-A.x);if(d<80&&Math.abs(O.y-A.y)<30&&d<bd){bd=d;T=O}}
   if(!T){pop(A.x,A.y-48,'WHIFF!','#aaa',9);A.ab=70;A.st='idle';A.t=0;return}
   T.st='hurt';T.t=0;T.stun=60;T.inv=10;T.thr=true;T.slam=false;T.vx=dir*9.5;T.vy=-4.2;T.vr=dir*.45;T.grounded=false;T.y-=1;T.bowl=new Set();T.thrower=A;T.thrDmg=12*lm;T.face=-dir;
   ring(A.x+dir*14,A.y-20,34,'#ffd23f',14);G.shake=Math.max(G.shake,7);sfx('boing');pop(T.x,T.y-44,'GO FETCH!','#ffd23f',12)}
  if(t>=26)end()}
 else if(k==='hen'){A.vx*=.6;if(t===8||t===17||t===26){shoot(A,'egg',lm);A.vx-=A.face*.8}if(t>=40)end()}
 else{A.glowTail=false;
  if(t<8){A.vx*=.5}else if(t<24&&t!==99){A.vx=dir*5.4;
   for(const O of G.actors){if(O.team===A.team||O.dead||O.st==='ko'||O.st==='held'||O.sp.boss&&false||A.hitSet.has(O))continue;if(Math.abs(O.x-A.x)<18&&Math.abs(O.y-A.y)<26){A.hitSet.add(O);hurtDirect(O,A,12*lm,{kb:dir*2,lift:1.5,stun:46,words:['CHOMP!','NOM NOM!'],spin:0});O.stuck=50;A.vx=0;A.t=24;ring(O.x,O.y-18,22,'#ff4d5e',12);debris(O.x,O.y-16,8,['#ff4d5e','#fff'],3);break}}}
  if(t>=36)end()}}
/* ---------- weapons ---------- */
const WP={rock:{name:'ROCK',uses:1},pan:{name:'PAN',uses:6},feather:{name:'FEATHER',uses:8},slime:{name:'SLIME',uses:2},bazooka:{name:'BAZOOKA',uses:3},pillow:{name:'PILLOW',uses:6}};
const WK=['rock','pan','feather','slime','bazooka','pillow','rock','pan'];
function spawnItem(){const t=WK[ri(0,WK.length-1)];G.items.push({t,x:clamp(G.camX+rnd(50,W-50),20,WW-20),y:-16,vy:0,g:false,life:1000,ph:rnd(0,6)});sfx('boing')}
function stepItems(){const h=G.hero;
 for(const it of G.items){if(!it.g){it.vy=Math.min(5,it.vy+.2);const py=it.y;it.y+=it.vy;
   for(const p of PL){if(it.x>=p.x&&it.x<=p.x+p.w&&py<=p.y+1&&it.y>=p.y){it.y=p.y;it.g=true;it.vy=0;dust(it.x,it.y,4);G.shake=Math.max(G.shake,1.5);break}}
   if(it.y>H+30)it.life=0}else it.life--;
  if(h&&h.st!=='ko'&&!h.dead&&it.life>0&&Math.abs(h.x-it.x)<13&&it.y>h.y-34&&it.y<h.y+8){h.wpn={type:it.t,uses:WP[it.t].uses,t:900};it.life=0;sfx('pick');pop(h.x,h.y-52,WP[it.t].name+'!','#ffd23f',12);burst(it.x,it.y-8,8,['#fff','#ffd23f'],2.4);ring(it.x,it.y-8,16,'#ffd23f',12)}}
 G.items=G.items.filter(i=>i.life>0)}
function shoot(A,t,lm){const o={t,x:A.x+A.face*12*A.scale,y:A.y-26*A.scale,vx:0,vy:0,gr:0,team:A.team,own:A,life:150,rot:0,dmg:(t==='rock'?(A.team==='a'?9:12):t==='egg'?6*(lm||1):18)};
 if(t==='rock'){o.vx=A.face*(A.team==='a'?3.4:4.4);o.vy=-2.6;o.gr=.19}else if(t==='slime'){o.vx=A.face*3.8;o.vy=-2.8;o.gr=.17}else if(t==='egg'){o.vx=A.face*4.6+rnd(-.4,.4);o.vy=-1.6+rnd(-.8,.4);o.gr=.1;o.life=120}else{o.vx=A.face*5.4;o.life=110;G.shake=Math.max(G.shake,3);smoke(o.x-A.face*8,o.y,3)}
 G.proj.push(o);sfx(t==='egg'?'boing':'swing');if(t==='bazooka'){A.vx-=A.face*1.4;pop(A.x,A.y-48,'FWOOSH!','#ff9f4a',10)}}
function useWpn(A){const w=A.wpn;if(!w)return;
 if(w.type==='pan'||w.type==='feather'||w.type==='pillow')startAtk(A,'punch',w.type);else{shoot(A,w.type);A.st='rec';A.t=2}
 w.uses--;if(w.uses<=0)A.wpn=null}
function explode(x,y,r,src,dmg){G.fbs.push({x,y,r,t:0,life:26});ring(x,y,r*1.3,'#fff4a8',18);ring(x,y,r*.8,'#ff8a3c',14);
 debris(x,y,22,['#ffd23f','#ff8a3c','#ff4d5e','#4f4a5e'],6);burst(x,y,14,['#fff','#ffd23f','#ff8a3c'],4.2);smoke(x,y,9);
 sfx('boom');G.shake=Math.max(G.shake,11);G.hitstop=Math.max(G.hitstop,7);pop(x,y-r*.7,'BOOM!','#ffd23f',20);
 for(const O of G.actors){if(O.team===src.team||O.dead||O.st==='ko'||O.st==='held')continue;
  const d=Math.hypot(O.x-x,(O.y-14)-y);if(d<r)hurtDirect(O,src,Math.max(2,dmg*(1-d/r*.5)),{kb:sgn(O.x-x||1)*(5+(1-d/r)*3),lift:4.4,stun:38,words:['KABLAM!','BOOM!','BWOOOM!'],spin:.35})}}
function stepProj(){for(const p of G.proj){p.x+=p.vx;p.y+=p.vy;p.vy+=p.gr;p.life--;p.rot+=p.vx*.12;
  if(p.t==='bazooka'&&G.frame%2===0)part(p.x-sgn(p.vx)*7,p.y,rnd(-.3,.3),rnd(-.4,.4),ri(14,22),['#ffd23f','#ff8a3c','#8a8398'][ri(0,2)],'smoke',-.01,rnd(2,3.4));
  let hit=null;for(const O of G.actors){if(O.team===p.team||O.dead||O.st==='ko'||O.st==='held'||O.alpha<.6)continue;if(Math.abs(p.x-O.x)<9&&p.y>O.y-34*O.scale&&p.y<O.y+2){hit=O;break}}
  if(hit){p.life=0;
   if(p.t==='rock'){hurtDirect(hit,p.own,p.dmg,{kb:sgn(p.vx)*4.2,lift:2.4,stun:30,words:['BONK!','OW!','ROCK ON!'],spin:.22});ring(hit.x,hit.y-18,18,'#fff',12);debris(hit.x,hit.y-18,8,['#a7a7b8','#fff'],3)}
   else if(p.t==='egg'){hurtDirect(hit,p.own,p.dmg,{kb:sgn(p.vx)*3,lift:2,stun:24,words:['SPLAT!','EGGED!'],spin:.15});burst(hit.x,hit.y-18,8,['#fffdf0','#ffd23f'],2.4);debris(hit.x,hit.y-16,6,['#fffdf0','#ffd23f'],3)}
   else if(p.t==='slime'){hit.hp=Math.max(0,hit.hp-2);hit.stuck=210;hit.vx=0;hit.flash=4;sfx('boing');pop(hit.x,hit.y-40,'STUCK!','#7dff6a',12);burst(hit.x,hit.y-16,10,['#7dff6a','#c8ffb8'],2.6);ring(hit.x,hit.y-16,16,'#7dff6a',12);chargeAb(p.own,6);if(hit.hp<=0)kill(hit,p.own,sgn(p.vx))}
   else explode(p.x,p.y,42,p.own,18)}
  else if(p.t!=='bazooka'&&p.vy>0){for(const pl of PL){if(p.x>=pl.x&&p.x<=pl.x+pl.w&&p.y>=pl.y&&p.y-p.vy<=pl.y+1){p.life=0;dust(p.x,pl.y,4);if(p.t==='slime'){burst(p.x,pl.y-3,6,['#7dff6a'],2);sfx('land')}else if(p.t==='egg'){burst(p.x,pl.y-3,6,['#fffdf0','#ffd23f'],2);sfx('land')}else{sfx('land');G.shake=Math.max(G.shake,1.5)}break}}}
  if(p.t==='bazooka'&&p.life>0&&(p.x<0||p.x>WW||p.life<=1)){explode(p.x,p.y,42,p.own,18);p.life=0}
  if(p.y>H+30)p.life=0}
 G.proj=G.proj.filter(p=>p.life>0)}
function stepFxLists(){for(const r of G.rings)r.t++;G.rings=G.rings.filter(r=>r.t<r.life);for(const f of G.fbs)f.t++;G.fbs=G.fbs.filter(f=>f.t<f.life)}

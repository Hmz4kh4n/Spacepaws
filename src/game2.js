
/* ================= UPDATE ================= */
function updA(A,c){
 const sp=A.sp,fight=G.phase==='fight';
 A.anim++;if(A.inv>0)A.inv--;if(A.flash>0)A.flash--;if(A.slapCd>0)A.slapCd--;if(A.cool>0)A.cool--;if(A.blink>0)A.blink--;
 if(A.laugh>0){A.laugh--;if(A.laugh%7===0)A.wob.v+=.14;if(A.laugh%45===20)pop(A.x,A.y-48,'HA HA!','#ffc2e8',9);A.vx*=.8}
 if(A.stuck>0){A.stuck--;A.vx=0;if(A.stuck%30===0)burst(A.x,A.y-3,2,['#7dff6a'],1)}
 if(A.st==='held'){const h=A.heldBy;if(h){A.x=h.x+h.face*2;A.y=h.y-34;A.vx=0;A.vy=0;A.rot=-h.face*PI/2;A.face=h.face}stepFx(A);return}
 const free=fight&&!A.dead&&A.stuck<=0&&A.laugh<=0&&(A.st==='idle'||A.st==='walk'),carry=A.st==='carry';
 if(c.act&&fight){A.buf=c.act;A.bt=10}c.act=null;if(A.bt>0)A.bt--;else A.buf=null;
 if(free||carry){
  const mv=(c.r?1:0)-(c.l?1:0),spd=1.35*sp.spd*(carry?.65:1);
  if(A.grounded){A.vx=mv*spd;if(!carry)A.st=mv?'walk':'idle';A.walkPh+=Math.abs(A.vx)*.45;if(c.d&&A.plat&&!A.plat.g){A.ign=10;A.grounded=false;A.y+=2}}
  else A.vx=clamp(A.vx+mv*.1*sp.spd,-1.8*sp.spd,1.8*sp.spd);
  if(mv)A.face=mv;else if(A.team==='h'&&free){const n=nearestEnemy(A,110);if(n)A.face=sgn(n.x-A.x)}
  if(c.face)A.face=c.face;
  if(A.buf){const b=A.buf;
   if(b==='jump'){if(A.grounded){A.vy=-5.4*sp.jump;A.grounded=false;A.plat=null;A.buf=null;sfx('jump');dust(A.x,A.y,3)}}
   else if(b==='abil'){if(A.team==='h'&&!carry)tryAbility(A);A.buf=null}
   else if(carry){if(b==='grab'){release(A,1);A.buf=null}else if(b==='punch'){release(A,2);A.buf=null}else A.buf=null}
   else if(b==='grab'){if(A.team==='h')tryGrab(A);A.buf=null}
   else if(b==='punch'&&A.wpn){useWpn(A);A.buf=null}
   else{startAtk(A,b);A.buf=null}}}
 const m=ATK[A.st]?mvOf(A,A.st):null;
 if(m){A.t++;const act=A.t>m.su&&A.t<=m.su+m.ac;
  if(A.grounded){if(act&&m.lunge)A.vx=A.face*m.lunge*sp.spd;else A.vx*=.8}
  if(act&&!A.hitDone&&fight)tryHit(A,A.st);
  if(A.t>=m.su+m.ac+m.rc){A.st='idle';A.t=0;A.wmel=null}}
 else if(A.st==='abil'){updAbil(A)}
 else if(A.st==='carry'){}
 else if(A.st==='rec'){A.t++;if(A.grounded)A.vx*=.8;if(A.t>=12){A.st='idle';A.t=0}}
 else if(A.st==='throw'){A.t++;A.vx*=.8;if(A.t===14)shoot(A,'rock');if(A.t>=30){A.st='idle';A.t=0}}
 else if(A.st==='tele'){A.t++;A.vx=0;A.inv=Math.max(A.inv,3);const h=G.hero;if(A.t<=14)A.alpha=1-A.t/14;
  if(A.t===14&&h){const sd=R()<.5?-1:1;A.x=clamp(h.x+sd*34,14,WW-14);A.y=h.y-2;A.vy=0;A.grounded=false;A.face=-sd;ring(A.x,A.y-20,26,'#c6ff3d',14);smoke(A.x,A.y-18,5)}
  if(A.t>14)A.alpha=Math.min(1,(A.t-14)/14);if(A.t>=28){A.alpha=1;A.st='idle';A.t=0;A.cool=0}}
 else if(A.st==='curl'){A.t++;A.vx=0;A.wob.v+=.01;if(A.t>=28){A.st='roll';A.t=0;A.hitDone=false;sfx('boing')}}
 else if(A.st==='roll'){A.t++;A.vx=A.rollDir*3.9;A.rollAng+=A.rollDir*.4;const h=G.hero;
  if(!A.hitDone&&h&&!h.dead&&h.st!=='ko'&&h.inv<=0&&Math.abs(h.x-A.x)<13&&Math.abs(h.y-A.y)<26){A.hitDone=true;hurtDirect(h,A,7,{kb:A.rollDir*5,lift:2.6,stun:28,words:['SMASH!','ROLLED!'],spin:.25})}
  if(A.t%6===0)dust(A.x,A.y,1);
  if(A.t>=75||A.x<14||A.x>WW-14||(A.grounded&&A.t>10&&!groundAhead(A,A.rollDir))){A.st='dizzy';A.t=0;A.vx=0;pop(A.x,A.y-40,'*dizzy*','#ffd23f',8)}}
 else if(A.st==='dizzy'){A.t++;A.vx*=.8;if(A.t>=80){A.st='idle';A.t=0}}
 else if(A.st==='hurt'){A.t++;if(A.grounded)A.vx*=.86;
  if(A.thr&&A.thrower&&A.bowl&&Math.hypot(A.vx,A.vy)>2.2){for(const B of G.actors){if(B===A||B===A.thrower||B.dead||B.team!==A.team||B.st==='ko'||B.st==='held'||A.bowl.has(B))continue;
    if(Math.abs(B.x-A.x)<12&&Math.abs(B.y-A.y)<26){A.bowl.add(B);hurtDirect(B,A.thrower,6,{kb:3.2*sgn(A.vx),lift:1.6,stun:22,words:['BONK!','STRIKE!'],spin:.15})}}}
  if(A.t>=A.stun&&A.grounded){A.st='idle';A.t=0;A.vr=0;A.thr=false}}
 else if(A.st==='ko'){A.t++;if(A.grounded)A.vx*=.9;
  if(A.team==='a'&&A.t>55&&A.grounded&&!A.sp.boss){burst(A.x,A.y-12,10,['#b57bff','#7dff6a','#ffb04a'],2.2);sfx('boing');A.dead=true;return}}
 else if(!free&&A.grounded)A.vx*=.7;
 A.x+=A.vx;A.vy=Math.min(9,A.vy+.32);const py=A.y;A.y+=A.vy;const was=A.grounded;A.grounded=false;A.plat=null;
 if(A.vy>=0&&A.ign<=0){for(const p of PL){if(A.x>=p.x-3&&A.x<=p.x+p.w+3&&py<=p.y+1&&A.y>=p.y){const imp=A.vy;A.y=p.y;A.plat=p;
   if(A.st==='ko'&&imp>2.5&&A.bounces<2){A.vy=-imp*.38;A.vx*=.7;A.bounces++;A.vr*=.5;sfx('land');dust(A.x,A.y,4);A.wob.v+=.4;A.plat=null}
   else{A.vy=0;A.grounded=true;if(!was&&imp>2.2){sfx('land');dust(A.x,A.y,3);A.wob.v+=imp*.05;if(A.thr&&imp>2.4)thrownImpact(A)}}
   break}}}
 if(A.ign>0)A.ign--;
 if(A.x<8||A.x>WW-8){const wl=A.x<8;A.x=wl?8:WW-8;if(A.st==='hurt'||A.st==='ko'){if(Math.abs(A.vx)>1.2){A.wob.v+=.5;sfx('boing');pop(A.x,A.y-44,'BOING!','#9ff',8);burst(A.x,A.y-18,5,['#fff','#ffd23f'],1.5)}A.vx=(wl?1:-1)*Math.abs(A.vx)*.6}else A.vx=0}
 if(A.y>H+50){fallVoid(A);if(A.dead)return}
 if(A.team==='h'&&A.grounded&&A.plat&&A.plat.w>=60&&A.x>A.plat.x+12&&A.x<A.plat.x+A.plat.w-12)A.safe={x:A.x,y:A.plat.y};
 if(A.st==='ko'){if(!A.grounded)A.rot+=A.vr;else{A.vr*=.8;const base=Math.round((A.rot+A.face*PI/2)/TAU)*TAU-A.face*PI/2;A.rot+=(base-A.rot)*.2}}
 else if(A.st==='hurt'){if(!A.grounded)A.rot+=A.vr;else{const tg=Math.round(A.rot/TAU)*TAU;A.rot+=(tg-A.rot)*.25}}
 else if(A.st==='abil'&&A.sp.id==='mouse'&&A.t>=22&&A.t<=40){}
 else{A.rot+=(Math.round(A.rot/TAU)*TAU-A.rot)*.35}
 if(A.win&&A.grounded&&A.anim%44===0){A.vy=-3.2;A.grounded=false}
 if(sp.id==='goo'&&R()<.02)A.wob.v+=.07;
 A.shown=A.hp>A.shown?A.hp:A.shown+(A.hp-A.shown)*.06;
 stepFx(A)}
/* ================= FLOW ================= */
function aliveMin(){return G.actors.filter(a=>a.team==='a'&&!a.dead&&a.st!=='ko'&&!a.sp.boss).length}
function pickType(){const f=G.cfg.fight,L=G.cfg.level,r=R(),wr=(f>=5||L>1)?.22:0,wm=(f>=3||L>1)?.3:0;if(r<wr)return ROCK;if(r<wr+wm)return MAGMA;return GOO}
function spawnEnemy(def){const L=G.cfg.level,f=Math.min(G.cfg.fight,FIGHTS),o=mkA(def,'a');o.maxhp=o.hp=o.shown=def.hp*(1+.16*(L-1)+.025*(f-1));
 const cx=G.camX,vis=PL.filter(p=>p.x+p.w>cx+20&&p.x<cx+W-20),pl=(vis.length?vis:PL)[ri(0,(vis.length?vis:PL).length-1)];
 o.x=clamp(pl.x+10+R()*(pl.w-20),20,WW-20);o.y=-30;o.vy=0;o.grounded=false;o.inv=25;o.face=R()<.5?1:-1;G.actors.push(o);burst(o.x,6,8,['#b57bff','#6a2bb8','#7dff6a'],2);sfx('boing');return o}
function startFight(){const f=G.cfg.fight,L=G.cfg.level,boss=f>FIGHTS;
 if(!G.scene||G.sceneL!==L){mkLevel(L);G.scene=mkScene(L-1);G.sceneL=L}
 const def=AN[G.cfg.animal]||AN.mouse,h=mkA(def,'h');h.name=G.cfg.name;h.x=60;h.y=232;h.grounded=true;h.plat=PL[0];
 if(G.carry&&G.carry.L===L){h.hp=Math.min(h.maxhp,G.carry.hp+(h.maxhp-G.carry.hp)*.6);h.ab=G.carry.ab;h.abLvl=G.carry.lvl}else h.ab=25;
 h.shown=h.hp;G.hero=h;G.actors=[h];G.boss=null;
 if(boss){const b=mkA(antiOf(def),'a');b.maxhp=b.hp=b.shown=240*(1+.12*(L-1));b.x=330;b.y=-40;b.grounded=false;b.face=-1;b.inv=30;G.actors.push(b);G.boss=b}
 G.toSpawn=boss?10:4+f+(L-1);G.maxAlive=boss?3:Math.min(6,2+(f/2|0));G.spawnT=boss?200:50;G.kills=0;G.phase='intro';G.pt=0;G.camX=0;G.paused=false;G.hitstop=0;G.slow=0;G.shake=0;
 G.texts.length=0;G.parts.length=0;G.items.length=0;G.proj.length=0;G.rings.length=0;G.fbs.length=0;G.drop=260;
 ctl.l=ctl.r=ctl.d=0;ctl.act=null;G.mode='fight';show(null);document.body.classList.add('fighting')}
function endBoss(){G.phase='clear';G.pt=0;for(const a of G.actors)if(a.team==='a'&&a!==G.boss&&!a.dead){a.hp=0;a.st='ko';a.t=0;a.vy=-3;a.vx=rnd(-2,2);a.grounded=false;burst(a.x,a.y-16,8,['#b57bff','#7dff6a'],2.4)}G.shake=10}
function step(){G.frame++;
 if(G.hitstop>0){G.hitstop--;return}
 if(G.slow>0){G.slow--;if(G.frame%3)return}
 const h=G.hero;
 switch(G.phase){
 case'intro':G.pt++;if(G.pt===1)sfx('round');if(G.pt===50)sfx('fight');if(G.pt>=85){G.phase='fight';G.pt=0}break;
 case'fight':G.pt++;G.spawnT--;G.drop--;if(G.drop<=0&&G.items.length<2){spawnItem();G.drop=ri(380,560)}if(h.wpn&&--h.wpn.t<=0){pop(h.x,h.y-50,'POOF!','#aaa',9);h.wpn=null}
  if(G.toSpawn>0&&aliveMin()<G.maxAlive&&G.spawnT<=0){spawnEnemy(G.boss?[GOO,MAGMA,ROCK][ri(0,2)]:pickType());G.toSpawn--;G.spawnT=G.boss?ri(160,260):ri(50,90)}
  if(G.boss){if(G.toSpawn<3)G.toSpawn=3;if(G.boss.st==='ko'||G.boss.dead)endBoss()}
  else if(G.toSpawn===0&&G.actors.filter(a=>a.team==='a'&&!a.dead).length===0){G.phase='clear';G.pt=0}break;
 case'clear':G.pt++;if(G.pt===1){sfx('win');h.win=true;G.carry={L:G.cfg.level,hp:h.hp,ab:h.ab,lvl:h.abLvl}}if(G.pt===(G.boss?170:140))showEnd(true);break;
 case'dead':G.pt++;if(G.pt===140)showEnd(false);break}
 for(const A of G.actors.slice()){if(A.team==='a'){if(A.sp.boss)bossAI(A,A.c);else if(A.sp.kind==='goo')gooAI(A,A.c);else if(A.sp.kind==='magma')magmaAI(A,A.c);else rockAI(A,A.c)}updA(A,A.team==='h'?ctl:A.c)}
 G.actors=G.actors.filter(a=>!a.dead);
 for(let i=0;i<G.actors.length;i++)for(let j=i+1;j<G.actors.length;j++){const a=G.actors[i],b=G.actors[j];
  if(a.st==='ko'||b.st==='ko'||a.st==='held'||b.st==='held'||a.st==='roll'||b.st==='roll'||!a.grounded||!b.grounded)continue;
  const dx=b.x-a.x;if(Math.abs(dx)<9&&Math.abs(a.y-b.y)<20){const p=(9-Math.abs(dx))/2,s=dx<0?-1:1;a.x-=s*p;b.x+=s*p}}
 stepItems();stepProj();stepFxLists();
 for(const p of G.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.gr;p.life--;if(p.type==='smoke')p.sz+=.16}G.parts=G.parts.filter(p=>p.life>0);
 for(const t of G.texts){t.t++;t.y-=.35}G.texts=G.texts.filter(t=>t.t<t.life);
 const tx=clamp(h.x+h.face*28-W/2,0,WW-W);G.camX+=(tx-G.camX)*.1;
 G.shake*=.85;if(G.shake<.2)G.shake=0}
function togglePause(){if(G.mode!=='fight')return;G.paused=!G.paused;show(G.paused?'pause':null);if(!G.paused){ctl.l=ctl.r=ctl.d=0}}
/* ================= RENDER ================= */
function drawA(A){if(A.blink>0&&(G.frame>>2)&1)return;if(A.alpha<=.02)return;const c=A.sc;drawActor(c,A);
 if(A.flash>0){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#fff';c.fillRect(0,0,192,192);c.globalCompositeOperation='source-over'}
 const ox=A.octx,col=A.sp.out||(A.sp.anti?'#c6ff3d':'#fff');ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,192,192);ox.globalCompositeOperation='source-over';
 for(let i=0;i<8;i++){const a=i*TAU/8;ox.drawImage(A.cvs,Math.cos(a)*5,Math.sin(a)*5)}ox.globalCompositeOperation='source-in';ox.fillStyle=col;ox.fillRect(0,0,192,192);
 const glowy=A.sp.kind!=='animal'||A.sp.anti;
 g.globalAlpha=A.alpha;
 if(A.grounded&&A.st!=='held'){g.fillStyle='rgba(20,5,50,.32)';g.beginPath();g.ellipse(A.x,A.y+1.3,8.5*A.scale,2.2,0,0,TAU);g.fill()}
 const w=A.wob.a,lie=(A.st==='ko'&&A.grounded)?5:0,sc=A.scale;
 g.save();g.translate(A.x,A.y+lie);g.translate(0,-14);g.rotate(A.rot);g.translate(0,14);g.scale(A.face*(1+w*.22)*sc,(1-w*.22)*sc);
 if(glowy){g.shadowColor=col;g.shadowBlur=16}
 g.drawImage(A.ocv,-32,-60,64,64);g.shadowBlur=0;g.drawImage(A.cvs,-32,-60,64,64);g.restore();g.globalAlpha=1;
 if(A.stuck>0){const k=Math.min(1,A.stuck/20);g.globalAlpha=.9*k;g.fillStyle='#6dff5a';g.beginPath();g.ellipse(A.x,A.y,12,4.5,0,0,TAU);g.fill();g.strokeStyle=OUT;g.lineWidth=1.4;g.stroke();for(let i=-1;i<=1;i++){g.fillStyle='#6dff5a';g.beginPath();g.arc(A.x+i*6,A.y-3-((G.frame*.2+i*3)%3),2.2,0,TAU);g.fill()}g.globalAlpha=1}
 if(A.wpn&&A.st!=='ko'){const w=A.wpn,sw=A.st==='punch'&&A.wmel;let rot=0,ox2=A.face*9,oy=-22;
  if(sw){const m=mvOf(A,'punch'),u=Math.min(1,A.t/(m.su+m.ac+m.rc));rot=-1.5+u*3.2;ox2=A.face*12;oy=-26}
  else if(w.type==='bazooka'){ox2=A.face*4;oy=-34;rot=-.05}else if(w.type==='pan'){rot=-.9}else if(w.type==='feather'){rot=-.5}
  g.save();g.translate(A.x+ox2,A.y+oy);g.scale(A.face,1);g.rotate(rot);wIcon(g,w.type,w.type==='bazooka'?1.15:1);g.restore()}}
function bar(x,y,w,h,F,col){const r=h/2,tw=Math.max(0,w*F.shown/F.maxhp),hw=Math.max(0,w*F.hp/F.maxhp),q=F.hp/F.maxhp,c=col||(q>.5?'#4be07a':q>.25?'#ffd23f':'#ff4d5e');
 g.save();g.beginPath();rrp(g,x,y,w,h,r);g.clip();g.fillStyle='#5a3a5e';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.fillRect(x,y,tw,h);g.fillStyle=c;g.fillRect(x,y,hw,h);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x,y+1,hw,2);g.restore();
 g.beginPath();rrp(g,x,y,w,h,r);g.lineWidth=1.8;g.strokeStyle=OUT;g.stroke()}
function panel(x,y,w,h){g.save();g.shadowColor='rgba(20,5,50,.4)';g.shadowOffsetY=2;g.shadowBlur=0;rr(g,'#fff4dc',x,y,w,h,10,2);g.restore()}
const GP=mkA(GOO,'a');
function portrait(F,x,y,s,col){g.save();g.beginPath();g.arc(x+s/2,y+s/2,s/2,0,TAU);g.clip();g.fillStyle=col;g.fillRect(x,y,s,s);g.drawImage(F.cvs,14*RS,6*RS,36*RS,36*RS,x,y,s,s);g.restore();g.beginPath();g.arc(x+s/2,y+s/2,s/2,0,TAU);g.lineWidth=2;g.strokeStyle=OUT;g.stroke()}
function hud(){const h=G.hero,y0=4,full=h.ab>=100;
 panel(6,y0,206,42);portrait(h,10,y0+4,32,'#b9a4ff');
 txt(h.name,48,y0+1,'#2a1f45','left',9,true);bar(48,y0+16,118,9,h);txt(Math.ceil(h.hp)+'%',172,y0+13,'#2a1f45','left',9,true);
 const pulse=full?(Math.sin(G.frame*.25)*.5+.5):0;bar(48,y0+29,118,6,{shown:h.ab,hp:h.ab,maxhp:100},full?'#ffd23f':'#38d6e8');
 if(full){g.globalAlpha=.4+pulse*.6;txt('Q: '+h.sp.ab.name,172,y0+26,'#e06a00','left',7,true);g.globalAlpha=1}else txt('POWER',172,y0+26,'#8a7aa8','left',7,true);
 const boss=G.boss;txt(boss?'BOSS FIGHT':'LV '+G.cfg.level+'  FIGHT '+G.cfg.fight+'/'+FIGHTS,330,6,'#fff','center',9);
 if(h.wpn){const w=h.wpn;panel(218,y0,78,42);g.save();g.translate(238,y0+21);wIcon(g,w.type,1.35);g.restore();txt(WP[w.type].name,256,y0+4,'#2a1f45','left',7,true);txt('x'+w.uses,256,y0+16,'#2a1f45','left',9,true);
  g.fillStyle='rgba(42,31,69,.2)';g.fillRect(222,y0+36,70,2);g.fillStyle='#ff9a3c';g.fillRect(222,y0+36,70*w.t/900,2)}
 GP.anim++;stepFx(GP);drawActor(GP.sc,GP);
 if(boss&&!boss.dead){const bx=W-206;panel(bx,y0+46,200,24);txt(boss.sp.name,bx+8,y0+49,'#2a1f45','left',8,true);bar(bx+8,y0+61,184,7,boss,'#c6ff3d')}
 else{panel(6,y0+46,122,30);portrait(GP,10,y0+47,28,'#7a4cff');txt('ANTI WAVE',44,y0+48,'#2a1f45','left',7,true);txt(String(G.toSpawn+aliveMin()),44,y0+58,'#2a1f45','left',12,true)}}
function drawItems(){for(const it of G.items){if(it.life<180&&(G.frame>>3)&1)continue;const b=Math.sin(G.frame*.1+it.ph)*2.2,y=it.y-9+(it.g?b:0);
  g.fillStyle='rgba(20,5,50,.28)';g.beginPath();g.ellipse(it.x,it.y+1,7,2,0,0,TAU);g.fill();
  glow(g,it.x,y,17,'rgba(255,240,140,.55)');g.save();g.translate(it.x,y);g.rotate(it.g?Math.sin(G.frame*.06+it.ph)*.2:G.frame*.1);wIcon(g,it.t,1.25);g.restore()}}
function drawProj(){for(const p of G.proj){g.save();g.translate(p.x,p.y);
  if(p.t==='bazooka'){g.scale(sgn(p.vx),1);rr(g,'#e9ecf7',-7,-2.6,12,5.2,2.4,1.8);pth(g,'#ff4d5e',()=>{g.moveTo(5,-2.6);g.lineTo(10,0);g.lineTo(5,2.6)},1.6);pth(g,'#ff4d5e',()=>{g.moveTo(-7,-2.6);g.lineTo(-10,-5);g.lineTo(-4,-2.6)},1.4);el(g,'#ffd23f',-10+Math.sin(G.frame)*1.5,0,4,2.2,0,0)}
  else{g.rotate(p.rot);wIcon(g,p.t,1.1)}
  g.restore()}}
function drawFx(){for(const f of G.fbs){const u=f.t/f.life,r=f.r*(.35+.85*Math.sqrt(u));g.globalAlpha=1-u*.9;glow(g,f.x,f.y,r*1.25,'rgba(255,200,80,.75)','rgba(255,90,30,0)');glow(g,f.x,f.y,r*.7,'rgba(255,255,230,.95)','rgba(255,170,40,0)');g.globalAlpha=1}
 for(const r of G.rings){const u=r.t/r.life;g.globalAlpha=1-u;g.lineWidth=4*(1-u)+.8;g.strokeStyle=r.col;g.beginPath();g.arc(r.x,r.y,r.r*(.25+.85*u),0,TAU);g.stroke();g.globalAlpha=1}}
function render(){if(G.mode!=='fight'||!G.hero||!G.scene)return;
 g.setTransform(RS,0,0,RS,0,0);g.imageSmoothingEnabled=true;
 const cx=G.camX,S=G.scene,fx=-((cx*.12)%720),mx=-((cx*.35)%480),nx=-((cx*.65)%480);
 g.drawImage(S.far,fx,0,720,H);g.drawImage(S.far,fx+720,0,720,H);
 for(let i=0;i<3;i++)g.drawImage(S.mid,mx+i*480,0,480,H);for(let i=0;i<3;i++)g.drawImage(S.near,nx+i*480,0,480,H);
 g.save();const sx=G.shake>0?rnd(-G.shake,G.shake):0,sy=G.shake>0?rnd(-G.shake,G.shake):0;g.translate(-cx+sx,sy);
 drawPlats(S.lo,cx);drawItems();
 G.actors.slice().sort((a,b)=>(a.team==='h')-(b.team==='h')).forEach(drawA);
 drawProj();drawFx();
 for(const p of G.parts){const al=Math.min(1,p.life/8);g.globalAlpha=al;
  if(p.type==='star')sparkle(p.x,p.y,1.2+al*1.6,p.col);
  else if(p.type==='smoke'){g.globalAlpha=al*.5;g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.sz,0,TAU);g.fill()}
  else if(p.type==='seed'){g.fillStyle=p.col;g.beginPath();g.ellipse(p.x,p.y,1.6,1,0,0,TAU);g.fill()}
  else{g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.sz*.5+.6,0,TAU);g.fill()}}
 g.globalAlpha=1;
 for(const t of G.texts){if(t.t>t.life-10&&t.t%2)continue;const k=t.t<6?1+(6-t.t)*.07:1;txt(t.s,t.x,t.y,t.col,'center',t.sz*k)}
 g.restore();hud();
 let bt=null,col='#fff',sz=26,by=108;const L=G.cfg.level,boss=!!G.boss;
 if(G.phase==='intro'){bt=G.pt<50?(boss?'BOSS FIGHT':'FIGHT '+G.cfg.fight):'GO!';col=G.pt<50?(boss?'#c6ff3d':'#fff'):'#ffd23f';if(G.pt<50){txt('LEVEL '+L+': '+G.scene.lo.name,W/2,80,'#ffe27a','center',10);txt(boss?'The Anti-'+AN[G.cfg.animal].name.toLowerCase()+' is here':'Chapter 1: The Discovery',W/2,95,'#fff','center',8);by=116}}
 else if(G.phase==='dead'&&G.pt<120){bt='K.O.!';col='#ff4d5e';sz=30}
 else if(G.phase==='clear'){bt=boss?'BOSS DOWN!':'FIGHT CLEARED!';col='#ffd23f';sz=24}
 if(bt)txt(bt,W/2,by,col,'center',sz)}


/* ================= SCREENS ================= */
const SAVEKEY='spacepaws_v2';
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));if(id!==null&&id!=='pause')document.body.classList.remove('fighting')}
function saveProg(){try{localStorage.setItem(SAVEKEY,JSON.stringify(G.cfg))}catch(e){}}
function loadProg(){try{const s=JSON.parse(localStorage.getItem(SAVEKEY)||'null');if(s){const c=G.cfg;if(s.name)c.name=String(s.name).slice(0,10);if(AN[s.animal])c.animal=s.animal;c.level=clamp(+s.level||1,1,5);c.fight=clamp(+s.fight||1,1,FIGHTS+1);if(Array.isArray(s.cleared))c.cleared=s.cleared.filter(n=>n>=1&&n<=5);if(Array.isArray(s.unlocked))c.unlocked=Array.from(new Set(['mouse','dog','hen'].concat(s.unlocked.filter(k=>AN[k]))))}}catch(e){}}
function stickerTo(ctx,F){drawActor(F.sc,F);const ox=F.octx;ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,192,192);ox.globalCompositeOperation='source-over';for(let i=0;i<8;i++){const a=i*TAU/8;ox.drawImage(F.cvs,Math.cos(a)*5,Math.sin(a)*5)}ox.globalCompositeOperation='source-in';ox.fillStyle='#fff';ox.fillRect(0,0,192,192);
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,192,192);ctx.drawImage(F.ocv,0,0);ctx.drawImage(F.cvs,0,0)}
const PVS=[];function addPV(canvas,F){PVS.push({cv:canvas,ctx:canvas.getContext('2d'),F})}
function pvLoop(){requestAnimationFrame(pvLoop);
 for(const p of PVS){if(!p.cv.offsetParent)continue;const F=p.F;F.anim++;if(F.hurtT>0){F.hurtT--;F.t++;if(!F.hurtT){F.st='idle';F.t=0}}stepFx(F);stickerTo(p.ctx,F)}
 if(G.mode!=='fight'){G.texts.length=0;G.parts.length=0}}
const CLUECOL=['#ff5a9a','#38d6e8','#ffd23f','#7dff6a','#b57bff','#ff9a3c','#4b9cff','#ff6a5a','#6ad6a8','#e8e0ff'];
function drawClue(cv,i,on){const x=cv.getContext('2d'),s=cv.width;x.setTransform(s/64,0,0,s/64,0,0);x.clearRect(0,0,64,64);
 const path=()=>{x.beginPath();x.moveTo(10,12);x.lineTo(24,12);x.arc(28,9,4,PI,0,false);x.lineTo(46,12);x.lineTo(46,24);x.arc(50,28,4,-PI/2,PI/2,false);x.lineTo(46,46);x.lineTo(32,46);x.arc(28,50,4,0,PI,false);x.lineTo(10,46);x.lineTo(10,34);x.arc(6,30,4,PI/2,-PI/2,false);x.lineTo(10,12);x.closePath()};
 x.lineJoin='round';
 if(on){path();x.fillStyle=CLUECOL[i%10];x.fill();x.lineWidth=2.4;x.strokeStyle=OUT;x.stroke();x.fillStyle='rgba(255,255,255,.4)';x.fillRect(13,15,14,4);x.fillStyle=OUT;x.font='22px '+FONT;x.textAlign='center';x.fillText(String(i+1),28,38)}
 else{path();x.fillStyle='rgba(255,244,220,.07)';x.fill();x.setLineDash([3,3]);x.lineWidth=1.6;x.strokeStyle='rgba(255,244,220,.4)';x.stroke();x.setLineDash([]);x.fillStyle='rgba(255,244,220,.45)';x.font='20px '+FONT;x.textAlign='center';x.fillText(i<5?'?':'CH2',28,37)}}
function buildClues(){const w=$('clues');w.innerHTML='';for(let i=0;i<10;i++){const c=document.createElement('canvas');c.width=c.height=64;w.appendChild(c);drawClue(c,i,G.cfg.cleared.includes(i+1))}$('clueN').textContent=G.cfg.cleared.length+' / 10'}
function startLabel(){const c=G.cfg,none=!c.cleared.length&&c.level===1&&c.fight===1;$('bStart').textContent=none?'Start story':'Continue: Level '+c.level+(c.fight>FIGHTS?' BOSS':' fight '+c.fight)}
let pick='mouse';const PV=mkA(AN.mouse,'h');addPV($('pvCv'),PV);
function setPV(id){const s=AN[id];PV.sp=s;PV.ears=(s.ears||[]).map(d=>({d,a:0,v:0,a2:0}));PV.tail=s.tail?{d:s.tail,a:0,v:0,a2:0}:null;PV.st='idle';PV.hurtT=0}
const MYSTERY=['cat','bunny','frog','panda'];
function buildGrid(){const grid=$('grid');grid.innerHTML='';
 ['mouse','dog','hen','fox'].forEach(id=>{const s=AN[id],open=G.cfg.unlocked.includes(id),b=document.createElement('button');b.className='card'+(open?'':' lock')+(id===pick?' sel':'');b.type='button';
  const c=document.createElement('canvas');c.width=c.height=192;const F=mkA(s,'h');F.anim=3;stickerTo(c.getContext('2d'),F);if(!open){const x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle='#3a2a6a';x.fillRect(0,0,192,192);x.globalCompositeOperation='source-over'}
  b.appendChild(c);b.appendChild(document.createTextNode(open?s.name:'LOCKED'));b.addEventListener('click',()=>choose(id));grid.appendChild(b)});
 MYSTERY.slice(0,2).forEach(()=>{const b=document.createElement('button');b.className='card lock';b.type='button';b.disabled=true;const d=document.createElement('div');d.className='q';d.textContent='?';b.appendChild(d);b.appendChild(document.createTextNode('SOON'));grid.appendChild(b)})}
function choose(id){const s=AN[id],open=G.cfg.unlocked.includes(id);pick=id;sfx('click');setPV(id);
 document.querySelectorAll('#grid .card').forEach((c,j)=>c.classList.toggle('sel',['mouse','dog','hen','fox'][j]===id));
 $('pvName').textContent=open?s.name:s.name+' (LOCKED)';$('pvQuip').textContent=open?'"'+s.quip+'"':'Beat the Level 1 boss to unlock.';$('pvAb').textContent=s.ab.name+': '+s.ab.desc;
 $('s1').style.width=(s.spd/1.25*100)+'%';$('s2').style.width=(s.pow/1.3*100)+'%';$('s3').style.width=(s.hp/115*100)+'%';$('s4').style.width=(s.jump/1.4*100)+'%';
 $('selOk').disabled=!open;$('nmWrap').style.display=open?'flex':'none'}
$('pvCv').addEventListener('click',()=>{ac();PV.st='hurt';PV.hurtT=26;PV.t=0;react(PV,2.8,1);sfx('punch');voice(PV.sp)});
function cleanName(){return($('nameIn').value.toUpperCase().replace(/[^A-Z0-9 ]/g,'').trim().slice(0,10))||AN[pick].name}
$('nameIn').addEventListener('input',e=>{const v=e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g,'');if(v!==e.target.value)e.target.value=v});
$('bStart').addEventListener('click',()=>{ac();sfx('click');pick=G.cfg.animal;buildGrid();show('select');choose(pick)});
$('bReset').addEventListener('click',()=>{G.cfg.level=1;G.cfg.fight=1;G.cfg.cleared=[];G.cfg.unlocked=['mouse','dog','hen'];G.carry=null;saveProg();startLabel();buildClues();sfx('click')});
$('selBack').addEventListener('click',()=>{sfx('click');startLabel();show('title')});
$('selOk').addEventListener('click',()=>{ac();sfx('click');if(G.cfg.animal!==pick){G.cfg.animal=pick;G.carry=null}G.cfg.name=cleanName();saveProg();startFight()});
$('bRes').addEventListener('click',togglePause);
$('bQuit').addEventListener('click',()=>{G.paused=false;G.mode='menu';document.body.classList.remove('fighting');startLabel();buildClues();show('title')});
$('pbtn').addEventListener('click',()=>{ac();togglePause()});
$('sbtn').addEventListener('click',()=>{muted=!muted;$('sbtn').textContent=muted?'SOUND OFF':'SOUND ON';if(!muted){ac();sfx('click')}});
const EF=mkA(AN.mouse,'h');addPV($('endCv'),EF);
function showEnd(win){const c=G.cfg,f=c.fight,boss=f>FIGHTS,def=AN[c.animal];EF.sp=def;EF.ears=(def.ears||[]).map(d=>({d,a:0,v:0,a2:0}));EF.tail=def.tail?{d:def.tail,a:0,v:0,a2:0}:null;EF.win=win;EF.st=win?'idle':'ko';
 $('clueBox').style.display='none';$('endNext').textContent='';
 if(win){
  if(boss){const L=c.level;if(!c.cleared.includes(L))c.cleared.push(L);
   $('endHead').textContent='LEVEL '+L+' CLEARED';$('clueBox').style.display='flex';drawClue($('clueCv'),L-1,true);$('clueTxt').textContent='CLUE PIECE '+L+' FOUND!  ('+c.cleared.length+' / 10)';
   let msg='The Anti-'+def.name.toLowerCase()+' is down.';
   if(L===1&&!c.unlocked.includes('fox')){c.unlocked.push('fox');msg+=' FOXY unlocked!'}
   if(L>=5){msg+=' Chapter 1 complete! Five more clues are waiting in Chapter 2.';c.level=1}else{c.level=L+1;msg+=' Next: '+LOCS[c.level-1].name+'.'}
   c.fight=1;$('endQuip').textContent=msg;$('bAgain').textContent=L>=5?'Play again':'Next level';G.carry=null}
  else{$('endHead').textContent='FIGHT '+f+' CLEARED';$('endQuip').textContent=c.name+' has '+Math.ceil(G.hero.hp)+'% XP left.'+(f===FIGHTS?' The boss is next!':'');c.fight=f+1;$('bAgain').textContent=f===FIGHTS?'Fight the boss':'Next fight'}
  saveProg()}
 else{$('endHead').textContent=boss?'THE ANTI WINS':'THE ANTI-MEN WIN';$('endQuip').textContent=(boss?'The boss is still waiting.':'Fight '+f+' is still waiting.')+' Try again.';$('bAgain').textContent='Try again'}
 document.body.classList.remove('fighting');show('end');if(win)sfx('win')}
$('bAgain').addEventListener('click',()=>{ac();startFight()});
$('bMenu').addEventListener('click',()=>{G.mode='menu';startLabel();buildClues();show('title')});
/* ================= LOOP ================= */
let last=0,acc=0;
function loop(ts){requestAnimationFrame(loop);if(!last)last=ts;acc+=Math.min(100,ts-last);last=ts;
 while(acc>=1000/60){acc-=1000/60;if(G.mode==='fight'&&!G.paused)step()}
 render()}
loadProg();pick=G.cfg.animal;$('nameIn').value=G.cfg.name;startLabel();buildClues();
const zoo=$('zoo');['mouse','dog','hen','fox'].forEach(id=>{const c=document.createElement('canvas');c.width=c.height=192;zoo.appendChild(c);addPV(c,mkA(AN[id],'h'))});
requestAnimationFrame(loop);requestAnimationFrame(pvLoop);
window.__G=G;window.__start=(l,f)=>{if(l)G.cfg.level=l;if(f)G.cfg.fight=f;startFight()};window.__AN=AN;
})();
</script>
</body>
</html>

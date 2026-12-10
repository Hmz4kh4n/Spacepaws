/* ---------- characters: stickmen ---------- */
const INK='#14131f',LW=2.3;
function ln(c,col,w,p){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
function dot(c,col,x,y,r){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function drawActor(c,F){c.setTransform(RS,0,0,RS,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,64,64);const k=F.sp.kind;
 if(k==='animal')drawAnimal(c,F);else if(k==='goo')drawGoo(c,F);else if(k==='magma')drawMagma(c,F);else drawRock(c,F)}
/* limbs + torso. returns head centre */
function stickFig(c,P,col,w,cx,o){o=o||{};const l=P.lean,sx=cx+l,sy=40.5,px=cx+l*.3,py=49.5,arm=(a,al)=>{const L=P.aL*1.2,hx=sx+Math.sin(a)*L,hy=sy+1+Math.cos(a)*L,ex=(sx+hx)/2-Math.cos(a)*1.5,ey=(sy+1+hy)/2+Math.sin(a)*1.5;c.globalAlpha=al;ln(c,col,w,[sx,sy+1,ex,ey,hx,hy]);dot(c,o.hand||col,hx,hy,w*.62);c.globalAlpha=1};
 arm(P.aB,.75);
 for(const [f,off] of [[P.fB,-1.2],[P.fF,1.2]]){const fx=cx+f[0],fy=58.2+f[1],hx=px+off,kx=(hx+fx)/2+2.2,ky=(py+fy)/2;ln(c,col,w,[hx,py,kx,ky,fx,fy,fx+2.6,fy])}
 ln(c,col,w,[sx,sy,px,py]);
 return{hx:cx+l+P.hdx,hy:31+P.hdy,arm}}
function sEyes(c,hx,hy,e,F,col,anti){const xs=[hx+1.1,hx+4.8],y=hy-1.1;
 for(let i=0;i<2;i++){const x=xs[i];
  if(e==='hurt'){ln(c,col,1,[x-1.3,y-1.3,x+1.3,y+1.3]);ln(c,col,1,[x+1.3,y-1.3,x-1.3,y+1.3])}
  else if(e==='ko'){c.strokeStyle=col;c.lineWidth=.9;c.beginPath();const a0=F.anim*.25;for(let t=0;t<=12;t+=.4){const r_=t*.15,aa=a0+t*.9;c.lineTo(x+Math.cos(aa)*r_,y+Math.sin(aa)*r_)}c.stroke()}
  else if(e==='win'){c.strokeStyle=col;c.lineWidth=1.1;c.lineCap='round';c.beginPath();c.arc(x,y+.8,1.5,PI*1.1,PI*1.9);c.stroke()}
  else if(e==='blink')ln(c,col,1.1,[x-1.4,y,x+1.4,y]);
  else{dot(c,col,x,y,1.25);if(anti)glow(c,x,y,4,'rgba(198,255,61,.55)');if(e==='atk')ln(c,col,1.1,i?[x+1.7,y-2.6,x-1.5,y-1.7]:[x-1.6,y-2.8,x+1.5,y-1.7])}}}
function sMouth(c,hx,hy,e,anti){const x=hx+3.4,y=hy+3.4;
 if(e==='hurt'||e==='ko'){c.fillStyle=INK;c.beginPath();c.ellipse(x,y,1.3,1.5,0,0,TAU);c.fill()}
 else if(e==='atk'){c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=.8;c.beginPath();c.rect(x-1.8,y-.8,3.8,2.2);c.fill();c.stroke()}
 else if(e==='win'){c.strokeStyle=INK;c.lineWidth=1;c.beginPath();c.arc(x,y-1,2,.15,PI-.15);c.stroke()}
 else ln(c,anti?'#c6ff3d':INK,.9,[x-1.8,y,x+1.8,y])}
function sHead(c,F,hx,hy,fill,lc,w){c.fillStyle=fill;c.beginPath();c.arc(hx,hy,7.6,0,TAU);c.fill();c.strokeStyle=lc;c.lineWidth=w;c.stroke()}
function drawAnimal(c,F){const S=F.sp,P=pose(F),cx=32,an=!!S.anti,lc=an?'#0a0614':INK,id=S.id,l=P.lean;
 const acc=an?'#8b4dff':(S.belly&&id!=='hen'?S.dark:'#e5383b');
 /* tail first (behind) */
 const ta=F.tail?F.tail.a:0,wag=(id==='dog'&&(F.st==='idle'||F.st==='walk'))?Math.sin(F.anim*.3)*.8:0,bx=cx-.5+l*.3,by=48;
 if(id==='mouse'){c.strokeStyle=an?'#8b4dff':'#ff9fb5';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.bezierCurveTo(bx-8,by+4+ta*2,bx-12,by-4+ta*3,bx-17,by-3+ta*5);c.stroke()}
 else if(id==='dog'){ln(c,S.dark,2.4,[bx,by,bx-4,by-4-wag*2,bx-6,by-9-wag*4])}
 else if(id==='hen'){for(let i=-1;i<=1;i++)ln(c,i?'#e8c29a':'#c98a5a',1.8,[bx,by,bx-6,by-4+i*4+ta,bx-8,by-7+i*5+ta*2])}
 else{c.fillStyle=S.body;c.strokeStyle=lc;c.lineWidth=1.6;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx-10,by+1+ta*2,bx-15,by-8+ta*3);c.quadraticCurveTo(bx-6,by-8,bx,by-3);c.fill();c.stroke();dot(c,an?'#8b4dff':'#fff',bx-14,by-7.5+ta*3,2.2)}
 const H_=stickFig(c,P,lc,LW,cx,{hand:lc}),hx=H_.hx,hy=H_.hy;
 /* scarf */
 const fl=Math.sin(F.anim*.25)*1.2+(F.st==='walk'?-2:0);c.strokeStyle=acc;c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(cx+l+.5,39.6);c.lineTo(cx+l+4,39.8);c.stroke();ln(c,acc,1.8,[cx+l-.5,39.8,cx+l-5,40.5+fl,cx+l-8,42+fl*1.6]);
 /* ears behind head */
 const ear=i=>F.ears[i]?F.ears[i].a*.35:0;
 if(id==='mouse'){for(const [dx,dy,i] of [[-3.8,-6.4,0],[2.6,-7.6,1]]){c.fillStyle=an?'#8b4dff':'#ffc2d3';c.strokeStyle=lc;c.lineWidth=1.4;c.beginPath();c.arc(hx+dx,hy+dy+ear(i)*2,3.8,0,TAU);c.fill();c.stroke()}}
 else if(id==='fox'){for(const [dx,i] of [[-4.4,0],[2.2,1]]){const a=ear(i);c.fillStyle=S.body;c.strokeStyle=lc;c.lineWidth=1.4;c.beginPath();c.moveTo(hx+dx-2.8,hy-5);c.lineTo(hx+dx+.3+a,hy-12.5);c.lineTo(hx+dx+3.2,hy-5);c.closePath();c.fill();c.stroke();ln(c,S.dark,1.1,[hx+dx+.2,hy-6,hx+dx+.4+a,hy-9.5])}}
 sHead(c,F,hx,hy,S.body,lc,LW);
 if(id==='dog'){const a=ear(0);c.fillStyle=S.dark;c.strokeStyle=lc;c.lineWidth=1.3;c.beginPath();c.ellipse(hx-3.8,hy-.5+a,2.5,5,.25+a*.12,0,TAU);c.fill();c.stroke();
  c.fillStyle=S.belly;c.beginPath();c.ellipse(hx+5.2,hy+2.4,3.6,2.5,0,0,TAU);c.fill();dot(c,lc,hx+8.4,hy+1.4,1.3)}
 else if(id==='hen'){for(let i=0;i<3;i++){c.fillStyle='#e5383b';c.strokeStyle=lc;c.lineWidth=1.1;c.beginPath();c.arc(hx-2.4+i*2.8,hy-7.9+(i===1?-1:.2),2,0,TAU);c.fill();c.stroke()}
  c.fillStyle='#ffb03a';c.strokeStyle=lc;c.lineWidth=1.1;c.beginPath();c.moveTo(hx+7.4,hy-.6);c.lineTo(hx+12,hy+1.1);c.lineTo(hx+7.4,hy+2.8);c.closePath();c.fill();c.stroke();dot(c,'#e5383b',hx+7.4,hy+4.4,1.2)}
 else if(id==='fox'){c.fillStyle=S.belly;c.strokeStyle=lc;c.lineWidth=1.3;c.beginPath();c.moveTo(hx+5,hy-2);c.lineTo(hx+12.5,hy+2.2);c.lineTo(hx+5,hy+5.2);c.closePath();c.fill();c.stroke();dot(c,lc,hx+12.2,hy+2.2,1.2)}
 else if(id==='mouse'){dot(c,an?'#8b4dff':'#ff7aa0',hx+7.4,hy+.6,1.3);ln(c,lc,.6,[hx+7,hy+1.4,hx+11,hy+.2]);ln(c,lc,.6,[hx+7,hy+2,hx+11,hy+3.2])}
 sEyes(c,hx,hy,P.e,F,an?'#c6ff3d':INK,an);if(id!=='hen')sMouth(c,hx-(id==='fox'?-.5:0),hy+(id==='dog'||id==='fox'?1:0),P.e,an);
 if(an&&P.e!=='ko'){c.fillStyle='#fff';c.beginPath();c.moveTo(hx+2.8,hy+3.6);c.lineTo(hx+3.6,hy+5.4);c.lineTo(hx+4.4,hy+3.6);c.fill()}}
function drawGoo(c,F){const S=F.sp,P=pose(F),cx=32,l=P.lean,A=F.anim,wb=Math.sin(A*.18)*.5;
 const H_=stickFig(c,P,S.body,LW+.5,cx,{hand:S.belly}),hx=H_.hx,hy=H_.hy;
 c.fillStyle=S.body;c.beginPath();c.moveTo(hx-8,hy+4);c.quadraticCurveTo(hx-9.5,hy-6,hx-2,hy-8.2+wb);c.quadraticCurveTo(hx+3,hy-10.5+wb,hx+6,hy-6);c.quadraticCurveTo(hx+10,hy-3,hx+8.6,hy+4);for(let i=0;i<4;i++){const x=hx+7-i*5;c.quadraticCurveTo(x-1,hy+8+Math.sin(A*.2+i)*1.5,x-2.5,hy+4.4)}c.closePath();c.fill();c.strokeStyle='#120a2a';c.lineWidth=1.2;c.stroke();
 el(c,'rgba(255,255,255,.28)',hx-3.5,hy-4,2.4,1.1,-.5,0);
 const e=P.e;
 if(e==='hurt'||e==='ko'||e==='win'){for(const o of [-1,3.6]){ln(c,'#c6ff3d',1,[hx+o-1.2,hy-2.2,hx+o+1.2,hy]);ln(c,'#c6ff3d',1,[hx+o+1.2,hy-2.2,hx+o-1.2,hy])}}
 else for(const o of [-1,3.8]){glow(c,hx+o,hy-1,4.5,'rgba(198,255,61,.5)');dot(c,'#c6ff3d',hx+o,hy-1,1.8);dot(c,'#12330c',hx+o+.5,hy-1,.7)}
 c.fillStyle='#120a2a';c.fillRect(hx-3.4,hy+2.2,9,2.8);c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.moveTo(hx-3.2+i*2.2,hy+2.2);c.lineTo(hx-2.1+i*2.2,hy+4);c.lineTo(hx-1+i*2.2,hy+2.2);c.fill()}
 for(let i=0;i<2;i++)dot(c,S.belly,cx-4+i*7+l,52+((A*.12+i*2)%5),.9)}
function drawMagma(c,F){const S=F.sp,P=pose(F),cx=32,A=F.anim,l=P.lean;
 const H_=stickFig(c,P,'#ff6a1a',LW+.2,cx,{hand:'#ffd23f'}),hx=H_.hx,hy=H_.hy;
 glow(c,cx+l,45,10,'rgba(255,122,46,.28)');
 for(let i=0;i<5;i++){const x=hx-6+i*3,h=7+Math.sin(A*.22+i*1.3)*2.6+(i===2?3:0);c.fillStyle=i%2?'#ffd23f':'#ff7a2e';c.beginPath();c.moveTo(x-2.2,hy-6);c.quadraticCurveTo(x-1+Math.sin(A*.2+i)*1.4,hy-6-h*.6,x+Math.sin(A*.25+i)*1.8,hy-6-h);c.quadraticCurveTo(x+1.4,hy-6-h*.5,x+2.2,hy-6);c.fill()}
 sHead(c,F,hx,hy,S.body,'#ff6a1a',LW);
 const e=P.e;
 if(e==='hurt'||e==='ko'||e==='win'){for(const o of [1.2,4.8]){ln(c,'#ffd23f',1,[hx+o-1.2,hy-2.2,hx+o+1.2,hy+.2]);ln(c,'#ffd23f',1,[hx+o+1.2,hy-2.2,hx+o-1.2,hy+.2])}}
 else for(const o of [1.1,4.8]){dot(c,'#ffd23f',hx+o,hy-1.2,1.4);ln(c,'#ffd23f',1,[hx+o-1.6,hy-3,hx+o+1.6,hy-2.2])}
 ln(c,'#ffb04a',1.1,[hx+1.6,hy+3.4,hx+5,hy+3.4]);
 if(R()<.04)part(F.x+rnd(-5,5),F.y-rnd(10,40),rnd(-.3,.3),rnd(-.8,-.2),ri(16,28),'#ffb04a','sq',-.01,1.4)}
function drawRock(c,F){const S=F.sp,P=pose(F),cx=32,A=F.anim,ball=F.st==='curl'||F.st==='roll';
 if(ball){c.save();c.translate(cx,46);c.rotate(F.rollAng||0);if(F.st==='curl'){const s=1-Math.min(1,F.t/28)*.12;c.scale(s,s)}
  c.fillStyle=S.body;c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();c.arc(0,0,12.5,0,TAU);c.fill();c.stroke();
  c.strokeStyle='#ff4d6e';c.lineWidth=1.4;c.lineCap='round';c.beginPath();c.moveTo(-9,-3);c.lineTo(-4,0);c.lineTo(-6,6);c.moveTo(8,-6);c.lineTo(3,-2);c.lineTo(7,4);c.stroke();glow(c,0,0,15,'rgba(255,77,110,.3)');
  for(const o of [-4,4])dot(c,'#ffd23f',o,-1,1.5);c.restore();return}
 const H_=stickFig(c,P,S.dark,LW+1.4,cx,{hand:S.dark}),l=P.lean;
 c.fillStyle=S.body;c.strokeStyle=INK;c.lineWidth=2.2;c.lineJoin='round';c.beginPath();c.moveTo(cx-8.5+l,51);c.lineTo(cx-10.5+l,40);c.lineTo(cx-6+l,29.5);c.lineTo(cx+3+l,27.5);c.lineTo(cx+10+l,34);c.lineTo(cx+10.5+l,46);c.lineTo(cx+7+l,51);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#ff4d6e';c.lineWidth=1.2;c.beginPath();c.moveTo(cx-5+l,31);c.lineTo(cx-2+l,37);c.lineTo(cx-6+l,44);c.moveTo(cx+6+l,41);c.lineTo(cx+3+l,46);c.stroke();glow(c,cx+l,40,12,'rgba(255,77,110,.2)');
 const e=P.e,ex=cx+l+P.hdx;
 if(e==='hurt'||e==='ko'||e==='win'){for(const o of [-1.6,4.2]){ln(c,'#ffd23f',1,[ex+o-1.3,34,ex+o+1.3,36.6]);ln(c,'#ffd23f',1,[ex+o+1.3,34,ex+o-1.3,36.6])}}
 else for(const o of [-1.6,4.2]){dot(c,'#ffd23f',ex+o,35.3,1.5);ln(c,INK,1.2,[ex+o-2,32.6,ex+o+2,33.6])}
 ln(c,INK,1.4,[ex-1,40,ex+4,40])}

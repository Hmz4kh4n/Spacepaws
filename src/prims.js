/* ---------- smooth cartoon drawing ---------- */
const OUT='#2a1f45',OL=2;
function pth(c,fill,fn,lw){c.beginPath();fn();c.lineJoin='round';c.lineCap='round';const w=lw==null?OL:lw;if(w>0){c.lineWidth=w;c.strokeStyle=OUT;c.stroke()}c.fillStyle=fill;c.fill()}
function rrp(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function rr(c,fill,x,y,w,h,r,lw){pth(c,fill,()=>rrp(c,x,y,w,h,r),lw)}
function ci(c,fill,x,y,r,lw){pth(c,fill,()=>{c.arc(x,y,Math.max(.01,r),0,TAU)},lw)}
function el(c,fill,x,y,rx,ry,rot,lw){pth(c,fill,()=>{c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,TAU)},lw==null?0:lw)}
function elo(c,fill,x,y,rx,ry,rot){el(c,fill,x,y,rx,ry,rot,1.4)}
function chain(c,pts,w,col){c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.lineWidth=w+OL;c.strokeStyle=OUT;c.stroke();c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function line(c,col,x0,y0,x1,y1,w){c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function eyesV(c,hx,hy,e,F,o){o=o||{};const ex=[hx+(o.x1||9.8),hx+(o.x2||15.4)],ey=hy+(o.y||7.8),r=o.r||1.8,col=o.col||F.sp.eye||'#241a33',hl0=o.hl||(F.sp.anti?col:'#fff');
 for(let i=0;i<2;i++){const x=ex[i];
  if(e==='hurt'){c.lineCap='round';c.lineWidth=1.1;c.strokeStyle=col;c.beginPath();c.moveTo(x-1.5,ey-1.5);c.lineTo(x+1.5,ey+1.5);c.moveTo(x+1.5,ey-1.5);c.lineTo(x-1.5,ey+1.5);c.stroke()}
  else if(e==='ko'){c.strokeStyle=col;c.lineWidth=.9;c.beginPath();const a0=F.anim*.25;for(let t=0;t<=12;t+=.4){const rr_=t*.17,aa=a0+t*.9;c.lineTo(x+Math.cos(aa)*rr_,ey+Math.sin(aa)*rr_)}c.stroke()}
  else if(e==='win'){c.strokeStyle=col;c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.arc(x,ey+1,1.7,PI*1.1,PI*1.9);c.stroke()}
  else if(e==='blink'){line(c,col,x-1.6,ey,x+1.6,ey,1.2)}
  else{el(c,col,x,ey,r*.85,r*1.2,0,0);if(F.sp.anti)glow(c,x,ey,5,'rgba(198,255,61,.5)');ci(c,hl0,x-.45,ey-.75,.6,0);if(e==='atk')line(c,col,x-2.2,ey-2.7+(i?0:-.5),x+2,ey-1.7+(i?-.8:.4),1.2)}}}
function mouthV(c,x,y,e,tongue,col){col=col||'#3a1b22';c.lineCap='round';
 if(e==='hurt'){el(c,'#4a1020',x+1,y+1,1.9,1.6,0,0);if(tongue)el(c,'#ff7b93',x+1,y+2.1,1.2,.9,0,0)}
 else if(e==='ko'){el(c,'#4a1020',x+1,y+1,1.4,1.1,0,0);if(tongue)el(c,'#ff7b93',x+.8,y+3,1.1,1.8,0,0)}
 else if(e==='atk'){rr(c,'#fff',x-1,y,4.2,2,.8,.8)}
 else if(e==='win'){c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.arc(x+1,y,2,.1,PI-.1);c.stroke()}
 else{c.strokeStyle=col;c.lineWidth=.9;c.beginPath();c.moveTo(x-.5,y+.5);c.quadraticCurveTo(x+1,y+1.9,x+2.5,y+.5);c.stroke()}}
function blush(c,x,y){el(c,'rgba(255,120,150,.5)',x,y,2.4,1.4,0,0)}

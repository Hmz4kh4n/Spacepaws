/* ---------- locations: sketchbook worlds ---------- */
const LOCS=[
 {name:'MOON MEADOW',sky:['#e6ecff','#fff3e6'],h1:'#e1efdc',h2:'#cfe4cc',g0:'#e8f1d8',pf:'#ffffff',motif:'planet',prop:'tree'},
 {name:'CRYSTAL CANYON',sky:['#ebe4ff','#f8f1ff'],h1:'#ddd2fa',h2:'#cbbdf3',g0:'#dcd2f4',pf:'#ffffff',motif:'moon',prop:'crystal'},
 {name:'FLOATING FARM',sky:['#d8f0ff','#fffbe3'],h1:'#e6f3c8',h2:'#d3ea9f',g0:'#eadcb8',pf:'#ffffff',motif:'cloud',prop:'barn'},
 {name:'LAVA LOUNGE',sky:['#ffe1d3','#ffcbb6'],h1:'#f2c4b2',h2:'#e6ab97',g0:'#efc7b5',pf:'#fff6ef',motif:'volcano',prop:'spike'},
 {name:'RIFT GATE',sky:['#cdc7e8','#b2a9d6'],h1:'#a99fd0',h2:'#9288c2',g0:'#a096c9',pf:'#eeeaff',motif:'rift',prop:'obelisk'}];
function sk(x,fill,pts,lw){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}x.lineWidth=lw||2;x.strokeStyle=OUT;x.lineJoin='round';x.lineCap='round';x.stroke()}
function skc(x,fill,cx,cy,r,lw){x.beginPath();x.arc(cx,cy,r,0,TAU);if(fill){x.fillStyle=fill;x.fill()}x.lineWidth=lw||2;x.strokeStyle=OUT;x.stroke()}
function inkHill(x,tw,base,amp,seed,fill,lw){const r=rng(seed),ph=[r()*6,r()*6,r()*6],f=px=>base+amp*(Math.sin(px/tw*TAU+ph[0])*.6+Math.sin(px/tw*TAU*2+ph[1])*.3+Math.sin(px/tw*TAU*4+ph[2])*.18);
 x.beginPath();x.moveTo(0,H+10);for(let px=0;px<=tw;px+=5)x.lineTo(px,f(px));x.lineTo(tw,H+10);x.closePath();x.fillStyle=fill;x.fill();
 x.beginPath();for(let px=0;px<=tw;px+=5)px?x.lineTo(px,f(px)):x.moveTo(px,f(px));x.lineWidth=lw;x.strokeStyle='rgba(20,19,31,.7)';x.lineJoin='round';x.stroke()}
function mkScene(L){const lo=LOCS[L%LOCS.length],r=rng(7+L*31),[far,fx]=mkCv(720*RS,H*RS),[mid,mx]=mkCv(480*RS,H*RS),[near,nx]=mkCv(480*RS,H*RS);
 fx.setTransform(RS,0,0,RS,0,0);mx.setTransform(RS,0,0,RS,0,0);nx.setTransform(RS,0,0,RS,0,0);
 const sky=fx.createLinearGradient(0,0,0,H);sky.addColorStop(0,lo.sky[0]);sky.addColorStop(1,lo.sky[1]);fx.fillStyle=sky;fx.fillRect(0,0,720,H);
 fx.strokeStyle='rgba(20,19,31,.06)';fx.lineWidth=1;for(let y=16;y<H;y+=18){fx.beginPath();fx.moveTo(0,y);fx.lineTo(720,y);fx.stroke()}
 const m=lo.motif;
 if(m==='planet'){skc(fx,'#ffe9a0',520,86,40,2.4);fx.beginPath();fx.ellipse(520,86,70,13,-.4,0,TAU);fx.lineWidth=2.4;fx.strokeStyle=OUT;fx.stroke();skc(fx,'#ffc7d9',150,60,13,2);skc(fx,'#cfe9ff',300,34,8,2)}
 else if(m==='moon'){skc(fx,'#fff6cf',180,78,36,2.4);skc(fx,null,170,68,7,1.4);skc(fx,null,193,90,4.5,1.4);skc(fx,'#ffc7ee',560,48,15,2)}
 else if(m==='cloud'){for(let i=0;i<5;i++){const cx=70+i*140,cy=40+(i%3)*28;fx.beginPath();fx.arc(cx,cy,15,PI*.9,PI*1.9);fx.arc(cx+18,cy+3,12,PI*1.1,PI*2.1);fx.lineTo(cx+30,cy+15);fx.lineTo(cx-14,cy+15);fx.closePath();fx.fillStyle='#fff';fx.fill();fx.lineWidth=2;fx.strokeStyle=OUT;fx.stroke()}skc(fx,'#fff0a0',620,56,26,2.4)}
 else if(m==='volcano'){sk(fx,'#d88a7a',[300,H,430,66,560,H],2.4);sk(fx,'#ff9a5a',[408,76,430,66,452,76,430,98],2);skc(fx,'#ffe27a',150,68,22,2.4)}
 else{fx.save();fx.shadowColor='#c6ff3d';fx.shadowBlur=26;fx.beginPath();fx.ellipse(360,112,44,88,0,0,TAU);fx.fillStyle='#0f0a22';fx.fill();fx.restore();fx.beginPath();fx.ellipse(360,112,44,88,0,0,TAU);fx.lineWidth=3;fx.strokeStyle='#c6ff3d';fx.stroke();fx.beginPath();fx.ellipse(360,112,36,78,0,0,TAU);fx.lineWidth=1.2;fx.strokeStyle='rgba(198,255,61,.5)';fx.stroke()}
 inkHill(mx,480,170,22,L*5+1,lo.h1,1.8);
 inkHill(nx,480,205,14,L*5+2,lo.h2,2.2);
 const pr=lo.prop;for(let i=0;i<5;i++){const px=40+i*96+r()*30;mx.save();mx.translate(px,178);
  if(pr==='tree'){mx.beginPath();mx.moveTo(0,4);mx.lineTo(0,-14);mx.lineWidth=2;mx.strokeStyle=OUT;mx.stroke();skc(mx,'#bfe3b0',0,-22,10,2)}
  else if(pr==='crystal'){sk(mx,'#f1eaff',[-6,2,-3,-26,3,-30,7,2],2);sk(mx,'#d6c6ff',[4,2,10,-16,14,2],2)}
  else if(pr==='barn'&&i%2===0){sk(mx,'#ffd6cf',[-14,2,-14,-20,14,-20,14,2],2);sk(mx,'#fff',[-17,-18,0,-32,17,-18],2);sk(mx,'#fff',[-5,2,-5,-11,5,-11,5,2],1.6)}
  else if(pr==='spike'){sk(mx,'#7a4a4a',[-8,4,-2,-30,8,4],2);sk(mx,'#ff9a5a',[-1,-26,-2,-30,2,-22],1.4)}
  else if(pr==='obelisk'){sk(mx,'#4a3f86',[-6,4,-5,-34,0,-40,5,-34,6,4],2);mx.beginPath();mx.moveTo(0,-30);mx.lineTo(0,-6);mx.lineWidth=1.4;mx.strokeStyle='#c6ff3d';mx.stroke()}
  mx.restore()}
 return{far,mid,near,lo}}
let PL=[];
function mkLevel(L){const r=rng(100+L*17);PL=[];let x=0,first=true;
 while(x<WW-60){const w=first?ri(380,460):ri(300,520),sw=Math.min(w,WW-x);PL.push({x,y:232,w:sw,g:1});x+=sw;first=false;if(x<WW-220)x+=52;else break}
 const last=PL[PL.length-1];if(last.x+last.w<WW)last.w=WW-last.x;
 let gx=90;while(gx<WW-220){const dir=r()<.5?1:-1,n=ri(2,3);for(let i=0;i<n;i++){const w=ri(70,98),px=dir>0?gx+i*68:gx+(n-1-i)*68;PL.push({x:px,y:232-38*(i+1),w})}gx+=ri(250,330)}}

function drawPlats(lo,cx){for(const p of PL){if(p.x>cx+W+4||p.x+p.w<cx-4)continue;
 if(p.g){g.fillStyle=lo.g0;g.fillRect(p.x,p.y,p.w,H+12-p.y);
  g.save();g.beginPath();g.rect(p.x,p.y,p.w,H+12-p.y);g.clip();g.strokeStyle='rgba(20,19,31,.16)';g.lineWidth=1;for(let i=-60;i<p.w+60;i+=9){g.beginPath();g.moveTo(p.x+i,p.y+4);g.lineTo(p.x+i-34,H+12);g.stroke()}g.restore();
  g.lineJoin='round';g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.moveTo(p.x,H+12);g.lineTo(p.x,p.y);g.lineTo(p.x+p.w,p.y);g.lineTo(p.x+p.w,H+12);g.stroke()}
 else{g.save();g.shadowColor='rgba(20,19,31,.25)';g.shadowOffsetY=3;g.shadowBlur=0;g.fillStyle=lo.pf;g.fillRect(p.x,p.y,p.w,7);g.restore();g.strokeStyle=OUT;g.lineWidth=2.4;g.lineJoin='round';g.strokeRect(p.x,p.y,p.w,7)}}}

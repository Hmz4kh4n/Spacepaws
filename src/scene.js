
/* ---------- locations: cut-paper worlds ---------- */
const LOCS=[
 {name:'MOON MEADOW',sky:['#2b2fa8','#ff8fc0'],h1:'#7ee0b4',h2:'#44b88c',h3:'#2c8a6c',g0:'#4f6fe0',g1:'#26358f',gt:'#8fe8b8',pf:'#fff0c8',motif:'planet',prop:'shroom'},
 {name:'CRYSTAL CANYON',sky:['#1d1760','#7a3cf0'],h1:'#c0a8ff',h2:'#8f6cff',h3:'#5f3ed0',g0:'#6a46d8',g1:'#2e1c78',gt:'#d9c8ff',pf:'#f0e4ff',motif:'moon',prop:'crystal'},
 {name:'FLOATING FARM',sky:['#47c0ff','#fff0b0'],h1:'#b8ec78',h2:'#84d052',h3:'#58a83a',g0:'#9a6a3a',g1:'#5a3a22',gt:'#9be85a',pf:'#fff4d8',motif:'cloud',prop:'barn'},
 {name:'LAVA LOUNGE',sky:['#3a0f2e','#ff6a3c'],h1:'#9a3a4a',h2:'#6a2440',h3:'#44162f',g0:'#7a3040',g1:'#2c0f22',gt:'#ff9a3c',pf:'#ffe2b8',motif:'volcano',prop:'spike'},
 {name:'RIFT GATE',sky:['#0a0620','#4a1a8a'],h1:'#3a2a86',h2:'#271c63',h3:'#170f40',g0:'#3a2a86',g1:'#120a30',gt:'#c6ff3d',pf:'#d8d0ff',motif:'rift',prop:'obelisk'}];
function paperHill(x,tw,base,amp,seed,fill,edge){const r=rng(seed),ph=[r()*6,r()*6,r()*6],f=px=>base+amp*(Math.sin(px/tw*TAU+ph[0])*.6+Math.sin(px/tw*TAU*2+ph[1])*.3+Math.sin(px/tw*TAU*4+ph[2])*.18);
 x.save();x.shadowColor='rgba(10,5,40,.35)';x.shadowBlur=7;x.shadowOffsetY=3;x.fillStyle=fill;x.beginPath();x.moveTo(0,H+10);for(let px=0;px<=tw;px+=5)x.lineTo(px,f(px));x.lineTo(tw,H+10);x.closePath();x.fill();x.restore();
 x.strokeStyle=edge;x.lineWidth=1.6;x.beginPath();for(let px=0;px<=tw;px+=5)px?x.lineTo(px,f(px)):x.moveTo(px,f(px));x.stroke()}
function grain(x,w,n,seed){const r=rng(seed);for(let i=0;i<n;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.07)':'rgba(30,10,60,.06)';x.fillRect(r()*w,r()*H,1+r()*2,1+r()*2)}}
function mkScene(L){const lo=LOCS[L%LOCS.length],r=rng(7+L*31),[far,fx]=mkCv(720*RS,H*RS),[mid,mx]=mkCv(480*RS,H*RS),[near,nx]=mkCv(480*RS,H*RS);
 fx.setTransform(RS,0,0,RS,0,0);mx.setTransform(RS,0,0,RS,0,0);nx.setTransform(RS,0,0,RS,0,0);
 const sky=fx.createLinearGradient(0,0,0,H);sky.addColorStop(0,lo.sky[0]);sky.addColorStop(1,lo.sky[1]);fx.fillStyle=sky;fx.fillRect(0,0,720,H);
 for(let i=0;i<110;i++){fx.globalAlpha=.4+r()*.5;fx.fillStyle='#fff';fx.beginPath();fx.arc(r()*720,r()*H*.7,.5+r()*1.1,0,TAU);fx.fill()}fx.globalAlpha=1;
 const m=lo.motif;
 if(m==='planet'){glow(fx,520,90,110,'rgba(255,255,255,.25)');pth(fx,'#ffe27a',()=>{fx.arc(520,90,48,0,TAU)},2.4);fx.strokeStyle='#fff';fx.lineWidth=5;fx.beginPath();fx.ellipse(520,90,82,16,-.4,0,TAU);fx.stroke();fx.strokeStyle=OUT;fx.lineWidth=1.4;fx.stroke();ci(fx,'#ff9ac0',150,60,16,2.2);ci(fx,'#7ad8ff',300,36,9,2)}
 else if(m==='moon'){pth(fx,'#fff4c8',()=>{fx.arc(180,80,40,0,TAU)},2.4);ci(fx,'#e8d8a0',170,70,8,0);ci(fx,'#e8d8a0',194,92,5,0);ci(fx,'#ff7ad8',560,50,18,2.2)}
 else if(m==='cloud'){for(let i=0;i<6;i++){const cx=60+i*120,cy=40+(i%3)*30;pth(fx,'#fff',()=>{fx.arc(cx,cy,18,0,TAU);fx.arc(cx+20,cy+4,14,0,TAU);fx.arc(cx-18,cy+5,12,0,TAU)},2)}ci(fx,'#fff28a',600,60,30,2.4)}
 else if(m==='volcano'){pth(fx,'#5a1a2c',()=>{fx.moveTo(300,H);fx.lineTo(430,70);fx.lineTo(560,H)},2.4);pth(fx,'#ff6a3c',()=>{fx.moveTo(405,76);fx.lineTo(430,70);fx.lineTo(455,76);fx.lineTo(430,100)},2);ci(fx,'#ffd23f',150,70,24,2.4)}
 else{glow(fx,360,110,150,'rgba(198,255,61,.35)');pth(fx,'#0a0620',()=>{fx.ellipse(360,110,46,92,0,0,TAU)},2.6);fx.strokeStyle='#c6ff3d';fx.lineWidth=3;fx.beginPath();fx.ellipse(360,110,46,92,0,0,TAU);fx.stroke();ci(fx,'#c6ff3d',360,110,10,0)}
 grain(fx,720,500,L+3);
 paperHill(mx,480,170,24,L*5+1,lo.h1,'rgba(255,255,255,.55)');
 paperHill(nx,480,205,16,L*5+2,lo.h2,'rgba(255,255,255,.5)');
 const pr=lo.prop;for(let i=0;i<5;i++){const px=40+i*96+r()*30;mx.save();mx.translate(px,178);
  if(pr==='shroom'){pth(mx,lo.h3,()=>{mx.rect(-3,-10,6,12)},1.8);pth(mx,'#ff5a9a',()=>{mx.arc(0,-12,10,PI,0);mx.closePath()},2);ci(mx,'#fff',-4,-15,1.8,0);ci(mx,'#fff',3,-16,1.4,0)}
  else if(pr==='crystal'){pth(mx,'#e8d8ff',()=>{mx.moveTo(-6,2);mx.lineTo(-3,-26);mx.lineTo(3,-30);mx.lineTo(7,2)},2);pth(mx,'#b894ff',()=>{mx.moveTo(4,2);mx.lineTo(10,-16);mx.lineTo(14,2)},2)}
  else if(pr==='barn'&&i%2===0){rr(mx,'#ff6a5a',-14,-20,28,22,2,2);pth(mx,'#8a3a3a',()=>{mx.moveTo(-17,-18);mx.lineTo(0,-32);mx.lineTo(17,-18)},2);rr(mx,'#fff4d8',-5,-12,10,14,1,1.6)}
  else if(pr==='spike'){pth(mx,'#2c0f22',()=>{mx.moveTo(-8,4);mx.lineTo(-2,-30);mx.lineTo(8,4)},2);pth(mx,'#ff6a3c',()=>{mx.moveTo(-1,-26);mx.lineTo(-2,-30);mx.lineTo(2,-22)},1.4)}
  else if(pr==='obelisk'){pth(mx,'#2a2060',()=>{mx.moveTo(-6,4);mx.lineTo(-5,-34);mx.lineTo(0,-40);mx.lineTo(5,-34);mx.lineTo(6,4)},2);mx.strokeStyle='#c6ff3d';mx.lineWidth=1.4;mx.beginPath();mx.moveTo(0,-30);mx.lineTo(0,-6);mx.stroke()}
  mx.restore()}
 grain(mx,480,200,L+9);grain(nx,480,200,L+11);
 return{far,mid,near,lo}}
/* ---------- platforms ---------- */
let PL=[];
function mkLevel(L){const r=rng(100+L*17);PL=[];let x=0,first=true;
 while(x<WW-60){const w=first?ri(380,460):ri(300,520),sw=Math.min(w,WW-x);PL.push({x,y:232,w:sw,g:1});x+=sw;first=false;if(x<WW-220)x+=52;else break}
 const last=PL[PL.length-1];if(last.x+last.w<WW)last.w=WW-last.x;
 let gx=90;while(gx<WW-220){const dir=r()<.5?1:-1,n=ri(2,3);for(let i=0;i<n;i++){const w=ri(70,98),px=dir>0?gx+i*68:gx+(n-1-i)*68;PL.push({x:px,y:232-38*(i+1),w})}gx+=ri(250,330)}}
function drawPlats(lo,cx){for(const p of PL){if(p.x>cx+W+4||p.x+p.w<cx-4)continue;
 if(p.g){const gr=g.createLinearGradient(0,p.y,0,H+10);gr.addColorStop(0,lo.g0);gr.addColorStop(1,lo.g1);
  g.save();g.shadowColor='rgba(10,5,40,.35)';g.shadowBlur=6;g.shadowOffsetY=2;g.fillStyle=gr;g.beginPath();g.moveTo(p.x,H+12);g.lineTo(p.x,p.y+5);g.quadraticCurveTo(p.x,p.y,p.x+5,p.y);g.lineTo(p.x+p.w-5,p.y);g.quadraticCurveTo(p.x+p.w,p.y,p.x+p.w,p.y+5);g.lineTo(p.x+p.w,H+12);g.closePath();g.fill();g.restore();
  g.save();g.beginPath();g.rect(p.x,p.y-8,p.w,H);g.clip();g.fillStyle=lo.gt;for(let i=-4;i<p.w+8;i+=7){g.beginPath();g.arc(p.x+i,p.y+3,4.4,0,TAU);g.fill()}g.fillRect(p.x,p.y-.6,p.w,3.4);
  g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.2;g.setLineDash([4,4]);g.beginPath();g.moveTo(p.x+4,p.y+12);g.lineTo(p.x+p.w-4,p.y+12);g.stroke();g.setLineDash([]);
  g.fillStyle='rgba(255,255,255,.1)';for(let i=14;i<p.w;i+=34)for(let y=p.y+24;y<H;y+=24){g.beginPath();g.arc(p.x+i,y,2,0,TAU);g.fill()}g.restore();
  g.lineJoin='round';g.lineWidth=OL*.8;g.strokeStyle=OUT;g.beginPath();g.moveTo(p.x,H+12);g.lineTo(p.x,p.y+5);g.quadraticCurveTo(p.x,p.y,p.x+5,p.y);g.lineTo(p.x+p.w-5,p.y);g.quadraticCurveTo(p.x+p.w,p.y,p.x+p.w,p.y+5);g.lineTo(p.x+p.w,H+12);g.stroke()}
 else{g.save();g.shadowColor='rgba(10,5,40,.4)';g.shadowBlur=5;g.shadowOffsetY=3;rr(g,lo.pf,p.x,p.y,p.w,10,5,OL*.85);g.restore();
  g.strokeStyle='rgba(180,120,160,.7)';g.lineWidth=1;g.setLineDash([3,3]);g.beginPath();g.moveTo(p.x+6,p.y+5);g.lineTo(p.x+p.w-6,p.y+5);g.stroke();g.setLineDash([]);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(p.x+5,p.y+1.6,p.w-10,1.6)}}}

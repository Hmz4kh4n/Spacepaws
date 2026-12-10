function drawApp(c,kind,bx,by,th0,len,th,len2,th2,col,col2,a,a2,bend,inn){
 const t1=th0+a,x1=bx+Math.sin(t1)*len,y1=by-Math.cos(t1)*len;let x2=x1,y2=y1;
 if(len2>0){const t2=t1+a2+(bend||0);x2=x1+Math.sin(t2)*len2;y2=y1-Math.cos(t2)*len2}
 if(kind==='tri'){const L=Math.hypot(x2-bx,y2-by)||1,dx=(x2-bx)/L,dy=(y2-by)/L,nx=-dy,ny=dx,w=th*.62;
  pth(c,col,()=>{c.moveTo(bx+nx*w,by+ny*w);c.quadraticCurveTo(bx+dx*L*.6+nx*w*.9,by+dy*L*.6+ny*w*.9,x2,y2);c.quadraticCurveTo(bx+dx*L*.6-nx*w*.9,by+dy*L*.6-ny*w*.9,bx-nx*w,by-ny*w);c.closePath()},1.3);
  if(col2&&col2!==col)pth(c,col2,()=>{c.moveTo(bx+dx*L*.66+nx*w*.34,by+dy*L*.66+ny*w*.34);c.lineTo(x2,y2);c.lineTo(bx+dx*L*.66-nx*w*.34,by+dy*L*.66-ny*w*.34);c.closePath()},0);
  else if(inn)pth(c,inn,()=>{c.moveTo(bx+nx*w*.42,by+ny*w*.42);c.lineTo(bx+dx*L*.74,by+dy*L*.74);c.lineTo(bx-nx*w*.42,by-ny*w*.42);c.closePath()},0)}
 else if(kind==='leaf'){
  if(len2>0)el(c,col2||col,(x1+x2)/2,(y1+y2)/2,len2/2+.7,th2/2+.4,Math.atan2(y2-y1,x2-x1),1.3);
  el(c,col,(bx+x1)/2,(by+y1)/2,len/2+.7,th/2+.4,Math.atan2(y1-by,x1-bx),1.3);
  if(inn)el(c,inn,(bx+x1)/2,(by+y1)/2,len*.36,th*.2,Math.atan2(y1-by,x1-bx),0)}
 else if(kind==='disc'){const r=th*.6;ci(c,col,x1,y1,r,1.3);if(inn)ci(c,inn,x1,y1,r*.5,0)}
 else{if(len2>0){c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(bx,by);c.lineTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=Math.max(th,th2)+1.4;c.strokeStyle=OUT;c.stroke();
   line(c,col,bx,by,x1,y1,th);line(c,col2||col,x1,y1,x2,y2,th2)}else{chain(c,[bx,by,x1,y1],th,col)}}}

function dDog(c,F,hx,hy,e,S){el(c,S.dark,hx+9.6,hy+7.6,4.6,4.4,0,0);el(c,S.belly,hx+18.2,hy+11.8,4.9,4,0,1.2);el(c,'#241a33',hx+21.8,hy+10,1.8,1.3,0,0);eyesV(c,hx,hy,e,F,{hl:'#fff'});mouthV(c,hx+16.6,hy+12.8,e,true)}
function dFox(c,F,hx,hy,e,S){el(c,S.belly,hx+15.6,hy+13,7,4.3,0,1.2);ci(c,'#241a33',hx+21.8,hy+11.4,1.3,0);eyesV(c,hx,hy,e,F);mouthV(c,hx+15,hy+13.4,e);line(c,S.dark,hx+7,hy+11.4,hx+9.6,hy+10.6,.9)}
function dMouse(c,F,hx,hy,e,S){el(c,S.belly,hx+18.6,hy+11.4,4.6,3.7,0,1.2);ci(c,'#ff7b9c',hx+22,hy+10.2,1.4,.8);eyesV(c,hx,hy,e,F,{r:2.1});
 if(e==='n'||e==='blink'||e==='atk')rr(c,'#fff',hx+18.4,hy+13,2.4,2.8,.6,.9);else mouthV(c,hx+17.2,hy+13,e);
 line(c,'#f6f4ff',hx+22,hy+11.4,hx+26.5,hy+10.2,.6);line(c,'#f6f4ff',hx+22,hy+12,hx+26.5,hy+13.2,.6);blush(c,hx+13.2,hy+12.8)}

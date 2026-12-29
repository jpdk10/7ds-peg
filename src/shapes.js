// Forme per comporre i livelli. Angoli in gradi: 0 destra, 90 basso, 180 sinistra, 270 alto.
// Opzioni comuni: type, move:{dx,dy,period}, spin:secondi per giro attorno al centro della forma, skip:(i)=>true per lasciare un buco
P.compose=draw=>{
  const list=[],D=Math.PI/180;
  const add=(d,o={},cx,cy)=>{const e={type:o.type||'normal',...d};if(o.move)e.move=o.move;if(o.spin)e.spin={x:cx,y:cy,period:o.spin};list.push(e)};
  const s={
    peg(x,y,o){add({x,y},o)},
    // n sfere in cerchio, oppure ad arco se si danno from e to
    ring(cx,cy,r,n,o={}){const f=o.from||0,open=o.to!==undefined,step=open?(o.to-f)/(n-1):360/n;
      for(let i=0;i<n;i++)if(!o.skip||!o.skip(i)){const a=(f+step*i)*D;add({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r},o,cx,cy)}},
    // n blocchetti curvi in fila da un angolo all'altro
    arcs(cx,cy,R,from,to,n,o={}){const h=o.h||14,step=(to-from)/n;
      for(let i=0;i<n;i++)if(!o.skip||!o.skip(i))add({shape:'arc',cx,cy,R,h,rot:(from+step*(i+.5))*D,span:Math.abs(step)*D/2-(h/2+2.5)/R},o,cx,cy)},
    line(x1,y1,x2,y2,n,o={}){for(let i=0;i<n;i++)if(!o.skip||!o.skip(i)){const k=n>1?i/(n-1):0;add({x:x1+(x2-x1)*k,y:y1+(y2-y1)*k},o)}},
    // n barrette diritte in fila
    bars(x1,y1,x2,y2,n,o={}){const L=Math.hypot(x2-x1,y2-y1)/n,h=o.h||14;
      for(let i=0;i<n;i++)if(!o.skip||!o.skip(i)){const k=(i+.5)/n;add({shape:'bar',x:x1+(x2-x1)*k,y:y1+(y2-y1)*k,w:L-h-5,h,rot:Math.atan2(y2-y1,x2-x1)},o)}},
    // sfere a distanza costante lungo una curva f(t)=[x,y], t da 0 a 1
    path(f,gap,o={}){let p=f(0),d=0;add({x:p[0],y:p[1]},o);
      for(let i=1;i<=4000;i++){const q=f(i/4000);d+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q;if(d>=gap){d-=gap;add({x:q[0],y:q[1]},o)}}}
  };
  draw(s);return list};

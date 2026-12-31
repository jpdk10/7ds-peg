// Forme per comporre i livelli. Angoli in gradi: 0 destra, 90 basso, 180 sinistra, 270 alto.
// Opzioni comuni: type, move:{dx,dy,period,phase}, spin:secondi per giro attorno al centro della forma (o a at:[x,y]), skip:(i)=>true per lasciare un buco,
// blink:{period,on,phase} per i fantasmi, pulse:{amp,period,phase} per le figure che respirano (non per i blocchetti curvi). move, blink e seal possono essere funzioni dell'indice i.
// seal:'a' sigilla il blocchetto finché non si rompe la chiave {type:'key',key:'a'}
P.compose=draw=>{
  const list=[],D=Math.PI/180;
  const pick=(v,i)=>typeof v==='function'?v(i):v;let count=0;
  const add=(d,o={},cx,cy)=>{const i=count++,e={type:pick(o.type,i)||'normal',...d};if(o.r)e.r=o.r;if(o.key)e.key=o.key;if(o.seal){const q=pick(o.seal,i);if(q)e.seal=q}if(o.bounce)e.bounce=o.bounce;
    if(o.move)e.move=pick(o.move,i);if(o.blink)e.blink={phase:0,...pick(o.blink,i)};if(o.pulse)e.pulse={x:o.at?o.at[0]:cx,y:o.at?o.at[1]:cy,...pick(o.pulse,i)};if(o.spin)e.spin={x:o.at?o.at[0]:cx,y:o.at?o.at[1]:cy,period:o.spin};list.push(e)};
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
    path(f,gap,o={}){let p=f(0),d=0,n=0;const put=q=>{if(!o.skip||!o.skip(n))add({x:q[0],y:q[1]},o);n++};put(p);
      for(let i=1;i<=4000;i++){const q=f(i/4000);d+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q;if(d>=gap){d-=gap;put(q)}}}
  };
    // Ogni forma ricomincia a contare da 0 per move, blink e type
  for(const k of Object.keys(s)){const f=s[k];s[k]=(...a)=>{count=0;return f(...a)}}
  // n sfere che scorrono in fila lungo una curva chiusa f(t)=[x,y], t da 0 a 1, un giro ogni period secondi
  s.track=(f,n,period,o={})=>{
    const N=720,p=[f(0)],len=[0];for(let i=1;i<=N;i++){p.push(f(i/N));len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))}
    const L=len[N],T=[];for(let i=0,j=0;i<=N;i++){const d=L*i/N;while(j<N-1&&len[j+1]<d)j++;const k=(d-len[j])/((len[j+1]-len[j])||1);T.push([p[j][0]+(p[j+1][0]-p[j][0])*k,p[j][1]+(p[j+1][1]-p[j][1])*k])}
    const at=u=>{const q=u*N,i=Math.floor(q)%N,k=q-Math.floor(q),a=T[i],b=T[i+1];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
    count=0;for(let i=0;i<n;i++)if(!o.skip||!o.skip(i)){const q=at(i/n);add({x:q[0],y:q[1],track:{at,period,phase:i/n}},o)}};
  // Una barretta fra due punti, accorciata di gap a ogni estremo: utile per figure con angoli
  s.edge=(x1,y1,x2,y2,gap,o={})=>{count=0;const L=Math.hypot(x2-x1,y2-y1);add({shape:'bar',x:(x1+x2)/2,y:(y1+y2)/2,w:L-2*gap,h:14,rot:Math.atan2(y2-y1,x2-x1)},o,(x1+x2)/2,(y1+y2)/2)};
  // n sfere ferme a distanza uguale lungo una curva chiusa f(t)=[x,y]
  s.closed=(f,n,o={})=>{const M=2000,p=Array.from({length:M+1},(_,i)=>f(i/M)),len=[0];for(let i=1;i<=M;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
    count=0;for(let i=0,j=0;i<n;i++){const d=len[M]*i/n;while(len[j]<d)j++;if(!o.skip||!o.skip(i))add({x:p[j][0],y:p[j][1]},o)}};
  draw(s);return list};

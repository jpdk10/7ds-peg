// Registro dei tipi: per un nuovo elemento basta aggiungere una voce
P.types = {
  normal:{color:'#2f6fe0',hp:1,score:10},
  target:{color:'#ee6a1f',hp:1,score:100},
  purple:{color:'#b04be0',hp:1,score:500},
  green:{color:'#35c94a',hp:1,score:10,onDestroy(g){g.activatePower()}},
  tough:{color:'#b497d6',hp:3,score:50},
  bonus:{color:'#7ddf8a',hp:1,score:50,onDestroy(g){g.balls++}},
  special:{color:'#ffc857',hp:1,score:50,onDestroy(g){g.score.boost*=2}},
  explosive:{color:'#ff9f43',hp:1,score:80,onDestroy(g,e){
    P.emit('explode',e);
    for(const o of g.elements)if(!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<70)g.damage(o,3);
  }},
  shard:{color:'#fff2b0',hp:1,score:25},
  solid:{color:'#8395a7',hp:Infinity,score:0},
  // Fungo: non si rompe e lancia via la pallina (physics.js). Chiave: apre tutti i blocchetti con lo stesso sigillo
  bumper:{color:'#ff6fb5',hp:Infinity,score:0},
  // Angioletto di Elizabeth (dea): nasce da un blocchetto colpito, si può prendere dal tiro dopo
  angel:{color:'#fff3c4',hp:1,score:900},
  key:{color:'#ffe27a',hp:1,score:250,onDestroy(g,e){g.unseal(e)}}
};
P.createElement=(d,id)=>{
  const t=P.types[d.type]; if(!t)throw new Error('Tipo sconosciuto: '+d.type);
  const e={id,type:d.type,shape:d.shape||'circle',x:d.x,y:d.y,r:d.r||11.5,w:d.w||60,h:d.h||14,rot:d.rot||0,cx:d.cx,cy:d.cy,R:d.R,span:d.span,
    color:d.color||t.color,hp:d.hp||t.hp,score:t.score,bounce:d.bounce||.8,move:d.move,spin:d.spin,track:d.track,blink:d.blink,pulse:d.pulse,live:!!(d.move||d.spin||d.track||d.blink||d.pulse),off:false,dead:false,gone:false,last:-1,key:d.key};
  // Sigillato: finché la sua chiave è intera è duro come il ferro; hold conserva la vita vera
  if(d.seal){e.seal=d.seal;e.hold=e.hp;e.hp=Infinity}
  if(e.shape==='arc'){e.x=e.cx+Math.cos(e.rot)*e.R;e.y=e.cy+Math.sin(e.rot)*e.R}
  e.bound=e.shape==='arc'?2*e.R*Math.sin(e.span/2)+e.h/2:e.shape==='circle'?e.r:Math.hypot(e.w,e.h)/2+e.h/2; // raggio massimo, per scartare subito chi è lontano
  e.base={x:e.x,y:e.y,cx:e.cx,cy:e.cy,rot:e.rot};if(e.live)P.place(e,0);return e;
};
// Posizione al tempo t: move oscilla avanti e indietro (phase sfasa l'onda), spin ruota attorno a un centro,
// track percorre una curva chiusa, pulse allarga e stringe la figura attorno a un centro, blink rende la sfera un fantasma per una parte del periodo
P.place=(e,t)=>{
  const o=e.base,m=e.move,s=e.spin,k=e.track,f=e.blink;let x=o.x,y=o.y,cx=o.cx,cy=o.cy;
  if(k){const q=k.at(((t/k.period+k.phase)%1+1)%1);x=q[0];y=q[1]}
  if(e.pulse){const p=e.pulse,k=1+p.amp*Math.sin(2*Math.PI*(t/p.period+(p.phase||0)));x=p.x+(x-p.x)*k;y=p.y+(y-p.y)*k}
  if(s){const a=2*Math.PI*t/s.period,c=Math.cos(a),n=Math.sin(a),dx=x-s.x,dy=y-s.y;x=s.x+dx*c-dy*n;y=s.y+dx*n+dy*c;e.rot=o.rot+a;
    if(e.shape==='arc'){const ax=cx-s.x,ay=cy-s.y;cx=s.x+ax*c-ay*n;cy=s.y+ax*n+ay*c}}
  if(m){const w=Math.sin(2*Math.PI*(t/m.period+(m.phase||0)));x+=m.dx*w;y+=m.dy*w;cx+=m.dx*w;cy+=m.dy*w}
  if(f)e.off=!e.dead&&((t/f.period+f.phase)%1+1)%1>=f.on;
  e.x=x;e.y=y;e.cx=cx;e.cy=cy;
};

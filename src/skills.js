// Poteri dei personaggi. Per ognuno: ready (mentre si mira), start (dati della pallina), launch (al lancio), fly (moto della pallina),
// hit (a ogni colpo), free (fine di una pausa), busy (il tiro non è ancora finito), step (a ogni passo), end (fine tiro), guide (mira: passi e rimbalzi da mostrare).
// timed: il potere dura a tempo e non a tiri. Valgono solo nei tiri con il potere attivo; i valori si regolano in config.js
P.skills={
  // Meliodas: onda attorno al blocchetto colpito. L'onda non genera altre onde
  counter:{hit(g,b,e){
    const a=e.shape==='circle'?e:b,x=a.x,y=a.y;P.emit('counter',x,y);
    g.blast(x,y,P.cfg.counterRadius,1,e)}},
  // Ban: alla prima caduta partono 5 secondi in cui il fondo respinge la pallina
  immortal:{
    launch(g){g.guard=P.cfg.immortalTime},
    step(g,dt){
      if(g.guarding&&(g.guard-=dt)<=0){g.guard=0;g.guarding=false}
      const b=g.ball;if(g.guard>0&&b.vy>0&&b.y>P.cfg.floorY){
        g.guarding=true;g.idle=0;b.y=P.cfg.floorY;b.vy=-(690+Math.random()*130);b.vx+=(Math.random()-.5)*240;P.emit('revive',b.x,b.y)}}},
  // Diane: pallina gigante; ogni urto schiaccia anche i blocchetti attaccati a lei
  giant:{launch(g){g.ball.r=P.cfg.giantR;g.ball.heavy=.8},hit(g,b,e){P.emit('crush',b);g.blast(b.x,b.y,b.r+P.cfg.giantCrush,2,e)}},
  // Elizabeth: la pallina lanciata torna indietro a fine tiro
  heal:{end(g){g.saved=true;g.balls++;P.emit('heal',g)}},
  // Gowther: due copie che partono con angoli diversi. Le copie colpiscono, ma il cestino premia solo l'originale
  copies:{launch(g){
    const s=P.cfg.launchSpeed;for(const k of[-1,1]){const a=g.angle+k*P.cfg.copyAngle;
      g.flying.push({...g.ball,copy:true,vx:Math.cos(a)*s,vy:Math.sin(a)*s})}}},
  // King: al primo blocchetto colpito una lancia di luce cade in verticale in quel punto
  lance:{
    hit(g,b){if(!g.used){g.used=true;g.lance={x:b.x,y:-40};P.emit('lance',g)}},
    step(g,dt){const l=g.lance;if(!l)return;l.y+=P.cfg.lanceSpeed*dt;
      for(const e of g.elements)if(!e.dead&&P.physics.distance(e,l.x,l.y)<=P.cfg.lanceWidth){P.emit('hit',e);g.damage(e,3)}
      if(l.y>P.cfg.H+90)g.lance=null}},
  // Escanor: il sole nasce sul primo blocchetto colpito e poi esplode; a ogni tiro è più grande
  sun:{
    hit(g,b){if(g.used)return;g.used=true;const R=P.cfg.sunRadii;g.sun={x:b.x,y:b.y,t:0,R:R[Math.max(0,Math.min(R.length,g.streak)-1)]}},
    step(g,dt){const s=g.sun;if(!s)return;s.t+=dt;if(s.t<P.cfg.sunDelay)return;
      g.sun=null;P.emit('sun',s);g.blast(s.x,s.y,s.R,3)}},
  // Merlin: un tocco ferma la pallina, il secondo la lancia verso il puntatore. Se non si tocca, si ferma da sola prima di cadere
  freeze:{
    tap(g){if(g.frozen>0)this.release(g);else if(!g.used)this.stop(g)},
    stop(g){g.used=true;g.frozen=P.cfg.freezeTime;P.emit('freeze',g)},
    release(g){const b=g.ball,a=g.turn(),s=P.cfg.launchSpeed;g.frozen=0;g.idle=0;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;P.emit('launch',g)},
    step(g,dt){if(g.frozen>0){if((g.frozen-=dt)<=0)this.release(g)}
      else if(!g.used&&g.ball.vy>0&&g.ball.y>495)this.stop(g)}},
  // Hawk: la pallina è attirata dal blocchetto speciale vivo più vicino, purché sia nel raggio del fiuto. Dopo 2 prede il fiuto si stanca
  sniff:{
    special:e=>!e.dead&&(e.type!=='normal'&&e.type!=='tough'&&e.type!=='solid'&&e.type!=='barrier'),
    start(g,b){b.found=0;b.chase=0;b.prey=null},
    hit(g,b,e,alive){if(alive&&this.special(e)||alive&&e===b.prey){b.found++;b.chase=0}},
    fly(g,b,dt){b.prey=null;if(b.found>=P.cfg.sniffMax||b.chase>2.5)return;let m=null,d=P.cfg.sniffR;
      for(const e of g.elements)if(this.special(e)){const k=Math.hypot(e.x-b.x,e.y-b.y);if(k<d){d=k;m=e}}
      b.prey=m;if(!m||d<1)return;b.chase+=dt;const k=P.cfg.sniffPull*dt/d,q=1-2.2*dt;b.vx*=q;b.vy*=q;b.vx+=(m.x-b.x)*k;b.vy+=(m.y-b.y)*k-P.cfg.gravity*dt*.5}},
  // Gilthunder: i primi 3 blocchetti colpiti, lontani tra loro, restano carichi. A fine tiro i fulmini li collegano
  // e distruggono tutto ciò che sta sulle linee e in mezzo
  chain:{
    hit(g,b,e,alive){if(!alive||g.charges.length>2||g.charges.some(q=>Math.hypot(q.x-e.x,q.y-e.y)<P.cfg.chainGap))return;g.charges.push(e);P.emit('charge',e)},
    busy:g=>!g.used&&g.charges.length>1,
    step(g,dt){
      if(g.bolt){if((g.bolt.t+=dt)>P.cfg.chainTime){g.bolt=null;g.used=true}return}
      if(g.used||g.charges.length<2||!g.flying.every(b=>b.out))return;
      const q=g.charges.map(e=>({x:e.x,y:e.y})),n=q.length,side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);g.bolt={q,t:0};P.emit('bolt',q);
      for(const e of g.elements){if(e.dead)continue;let near=1e9;
        for(let i=0;i<(n>2?3:1);i++){const a=q[i],b=q[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1)));near=Math.min(near,Math.hypot(e.x-a.x-dx*t,e.y-a.y-dy*t))}
        const v=n>2?[side(q[0],q[1],e),side(q[1],q[2],e),side(q[2],q[0],e)]:[1,-1],inside=v.every(z=>z>=0)||v.every(z=>z<=0);
        if(near<P.cfg.chainWidth+8||inside)g.damage(e,3)}}},
  // Howzer: traiettoria curva fino al primo colpo; il vortice intorno alla pallina colpisce anche ciò che sfiora
  cyclone:{guide:[190,1],
    start(g,b){b.curl=b.vx>=0?1:-1},
    fly(g,b,dt){if(b.free||b.t>P.cfg.curlTime)return;const a=b.curl*P.cfg.curlRate*dt,c=Math.cos(a),s=Math.sin(a),x=b.vx;b.vx=x*c-b.vy*s;b.vy=x*s+b.vy*c},
    step(g){const b=g.ball;if(!b.out)for(const e of g.elements)if(!e.dead&&g.time-e.last>.15&&P.physics.distance(e,b.x,b.y)<b.r+P.cfg.cycloneR){e.last=g.time;P.emit('hit',e);g.damage(e,1)}}},
  // Guila: ogni 5 colpi la pallina esplode e riparte in una direzione a caso, fino a 3 volte per tiro
  detonate:{
    start(g,b){b.fuse=P.cfg.detonateHits;b.booms=0},
    hit(g,b){if(b.booms>=P.cfg.detonateMax||--b.fuse>0)return;
      b.fuse=P.cfg.detonateHits;b.booms++;P.emit('detonate',b);g.blast(b.x,b.y,P.cfg.detonateR,2);
      const a=Math.random()*2*Math.PI,s=P.cfg.launchSpeed*1.1;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s}},
  // Dreyfus: il blocchetto distrutto viene scagliato via e colpisce gli altri, che partono a loro volta
  force:{
    hurl(g,e,vx,vy,gen){const s=P.cfg.throwSpeed/(Math.hypot(vx,vy)||1);g.remove(e);g.thrown.push({e,x:e.x,y:e.y,vx:vx*s,vy:vy*s,gen,t:0})},
    hit(g,b,e){if(e.dead&&!e.gone)this.hurl(g,e,e.x-b.x,e.y-b.y,0)},
    step(g,dt){for(let i=g.thrown.length;i--;){const o=g.thrown[i];o.t+=dt;o.vy+=P.cfg.gravity*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;let end=o.t>2||o.y>P.cfg.H+20||o.x<-20||o.x>P.cfg.W+20;
      if(!end)for(const e of g.elements)if(!e.dead&&P.physics.distance(e,o.x,o.y)<10){P.emit('hit',e);g.damage(e,1);if(e.dead&&o.gen<P.cfg.throwChain)this.hurl(g,e,o.vx+(e.x-o.x)*12,o.vy+(e.y-o.y)*12,o.gen+1);end=true;break}
      if(end)g.thrown.splice(i,1)}}},
  // Elaine: radici che mostrano il percorso vero con i prossimi rimbalzi
  roots:{guide:[1100,'bounces']},
  // Jericho: alcuni blocchetti sono di ghiaccio; imprigionano la pallina e poi la spingono verso l'arancione più vicina
  ice:{
    ready(g){for(const e of g.elements)e.ice=false;const l=g.elements.filter(e=>!e.dead&&e.hp!==Infinity);for(let i=0;i<P.cfg.iceCount&&l.length;i++)l.splice(Math.random()*l.length|0,1)[0].ice=true},
    hit(g,b,e){if(!e.ice||b.hold)return;e.ice=false;b.hold=P.cfg.iceTime;b.vx=b.vy=0;b.cell=e;P.emit('ice',b)},
    free(g,b){g.blast(b.x,b.y,P.cfg.iceR,2);if(b.cell.dead&&!b.cell.gone)g.remove(b.cell);
      let m=null,d=1e9;for(const e of g.elements)if(!e.dead&&g.isGoal(e)){const k=Math.hypot(e.x-b.x,e.y-b.y);if(k<d){d=k;m=e}}
      const a=m?Math.atan2(m.y-b.y-d*.12,m.x-b.x):-Math.PI/2,s=P.cfg.launchSpeed*1.15;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;P.emit('shatter',b)},
    end(g){for(const e of g.elements)e.ice=false}},
  // King (prima forma): un cuscino intercetta la pallina 2 volte per tiro e la rilancia verso un'arancione
  cushion:{step(g,dt){
    const b=g.ball,p=g.pillow||(g.pillow={x:P.cfg.W/2,up:0,squash:0}),left=g.caught<P.cfg.cushionMax;p.squash=Math.max(0,p.squash-dt*2.2);
    if(b.out)return;const want=left&&b.vy>0&&b.y>300||p.squash>.25;p.up+=((want?1:0)-p.up)*Math.min(1,dt*9);if(left)p.x+=(b.x-p.x)*Math.min(1,dt*14);
    if(left&&b.vy>0&&b.y>P.cfg.floorY-14){
      g.caught++;p.squash=1;p.up=1;p.x=b.x;g.idle=0;const l=g.elements.filter(e=>!e.dead&&g.isGoal(e)),m=l[Math.random()*l.length|0];
      b.y=P.cfg.floorY-14;b.vy=-(690+Math.random()*70);b.vx=m?Math.max(-300,Math.min(300,(m.x-b.x)*1.05)):(Math.random()-.5)*300;P.emit('cushion',b)}}},
  // King (re delle fate): la pallina diventa una lancia di luce che attraversa i blocchetti e punta da sola 3 arancioni
  spear:{
    start(g,b){b.pierce=true;b.spear=P.cfg.spearTime;b.found=0},
    hit(g,b,e,alive){if(alive&&g.isGoal(e)&&++b.found>=P.cfg.spearMax)b.spear=0},
    fly(g,b,dt){if(b.spear<=0)return;b.spear-=dt;const S=P.cfg.spearSpeed;let a=Math.atan2(b.vy-P.cfg.gravity*dt,b.vx),m=null,best=1e9;
      for(const e of g.elements)if(!e.dead&&g.isGoal(e)){const d=Math.hypot(e.x-b.x,e.y-b.y),w=d*(1.7-Math.cos(Math.atan2(e.y-b.y,e.x-b.x)-a));if(w<best){best=w;m=e}}
      if(m){let d=Math.atan2(m.y-b.y,m.x-b.x)-a;d-=Math.round(d/(2*Math.PI))*2*Math.PI;a+=Math.max(-6*dt,Math.min(6*dt,d))}
      b.vx=Math.cos(a)*S;b.vy=Math.sin(a)*S}},
  // Merlin (baby): due portali in punti casuali, nuovi a ogni tiro. Uno sta sempre in basso, così può salvare la pallina;
  // chi esce da quello basso viene sparato verso l'alto
  portals:{
    ready(g){const R=P.cfg.portalR,a=g.spot(R,90,774,410,470);g.gates=[g.spot(R,120,744,180,300,[{...a,r:R}]),a];g.jumps=0},
    step(g,dt){const R=P.cfg.portalR;for(const b of g.flying){if(b.out)continue;b.port=Math.max(0,(b.port||0)-dt);if(b.port||g.jumps>=P.cfg.portalMax)continue;
      for(let i=0;i<2;i++){const q=g.gates[i],o=g.gates[1-i],d=Math.hypot(q.x-b.x,q.y-b.y);
        if(d<R){b.x=b.px=o.x;b.y=b.py=o.y;b.hx=b.x;b.hy=b.y;b.port=.7;if(!i)b.vy=-Math.max(560,Math.abs(b.vy));g.jumps++;g.idle=0;P.emit('port',q,o);g.blast(q.x,q.y,P.cfg.portalBlast,1);g.blast(o.x,o.y,P.cfg.portalBlast,1);break}
        if(d<(i?P.cfg.portalPull:50)){const k=1500*dt/d;b.vx+=(q.x-b.x)*k;b.vy+=(q.y-b.y)*k}}}}},
  // Escanor (base): non conta i tiri ma il tempo. Per un minuto le palline sono grandi e infuocate
  daylight:{timed:true,
    start(g,b){b.r=P.cfg.daylightR;b.fire=true},
    // Ciò che brucia sparisce poco dopo il colpo, senza aspettare la fine del tiro
    step(g){for(const e of g.elements)if(e.dead&&!e.gone&&g.time-e.deadAt>P.cfg.daylightBurn){g.remove(e);P.emit('burn',e)}},
    hit(g,b,e){P.emit('burn',b);if(!e.dead)g.damage(e,2);g.blast(b.x,b.y,b.r+14,1,e)}},
  // Griamore: barriere sferiche che restano ferme per tutti i tiri del potere e fanno rimbalzare la pallina
  fortress:{hit(g,b,e){if(e.type!=='barrier')return;const v=Math.hypot(b.vx,b.vy)||1,k=Math.max(1,P.cfg.fortressKick/v);b.vx*=k;b.vy*=k;P.emit('barrier',e)},ready(g){
    if(g.elements.some(e=>e.type==='barrier'))return;const l=[];
    for(let i=0;i<P.cfg.fortressCount;i++){const low=i<8,p=low?g.spot(16,75+i*90,75+i*90+84,430,482,l):g.spot(16,110,754,200,400,l);p.r=16;l.push(p)}
    for(const p of l){const e=P.createElement({type:'barrier',x:p.x,y:p.y,r:16,bounce:1.06},1000+g.elements.length);g.elements.push(e);P.emit('barrier',e)}}},
  // Guila (demone): due mani oscure negli angoli bassi afferrano la pallina e la rilanciano verso un'arancione.
  // Ognuna può farlo 2 volte per tiro; al centro la pallina resta scoperta
  hands:{
    launch(g){g.hands=[0,1].map(i=>({side:i?1:-1,x:i?P.cfg.W-105:105,y:505,uses:0,grip:0}))},
    step(g,dt){const b=g.ball;for(const h of g.hands){
      const hx=h.side<0?105:P.cfg.W-105,inZone=h.side<0?b.x<P.cfg.handZone:b.x>P.cfg.W-P.cfg.handZone,free=h.uses<P.cfg.handMax,hunt=!b.out&&free&&inZone&&b.vy>0&&b.y>320;
      h.grip=Math.max(0,h.grip-dt);const tx=b.hold>0&&b.hand===h?b.x:hunt?b.x:hx,ty=b.hold>0&&b.hand===h?b.y:hunt?Math.max(470,b.y+6):free?505:545,q=Math.min(1,dt*(hunt?16:7));h.x+=(tx-h.x)*q;h.y+=(ty-h.y)*q;
      if(hunt&&!b.hold&&b.y>462){h.uses++;h.grip=P.cfg.handHold+.25;b.hand=h;h.x=b.x;h.y=b.y;b.hold=P.cfg.handHold;g.idle=0;P.emit('grab',b)}}},
    free(g,b){const l=g.elements.filter(e=>!e.dead&&g.isGoal(e)),m=l[Math.random()*l.length|0];b.vy=-(715+Math.random()*90);b.vx=m?Math.max(-320,Math.min(320,(m.x-b.x)*.95)):(P.cfg.W/2-b.x)*.6;b.y-=6;P.emit('hurl',b)}}
};

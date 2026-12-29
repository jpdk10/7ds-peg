// Poteri dei personaggi. Per ognuno: ready (mentre si mira), start (dati della pallina), launch (al lancio), fly (moto della pallina),
// hit (a ogni colpo), free (fine di una pausa), step (a ogni passo), end (fine tiro), guide (mira: passi e rimbalzi da mostrare).
// Valgono solo nei tiri con il potere attivo; i valori si regolano in config.js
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
    special:e=>!e.dead&&(e.type!=='normal'&&e.type!=='tough'&&e.type!=='solid'),
    start(g,b){b.found=0;b.chase=0;b.prey=null},
    hit(g,b,e,alive){if(alive&&this.special(e)||alive&&e===b.prey){b.found++;b.chase=0}},
    fly(g,b,dt){b.prey=null;if(b.found>=P.cfg.sniffMax||b.chase>2.5)return;let m=null,d=P.cfg.sniffR;
      for(const e of g.elements)if(this.special(e)){const k=Math.hypot(e.x-b.x,e.y-b.y);if(k<d){d=k;m=e}}
      b.prey=m;if(!m||d<1)return;b.chase+=dt;const k=P.cfg.sniffPull*dt/d,q=1-2.2*dt;b.vx*=q;b.vy*=q;b.vx+=(m.x-b.x)*k;b.vy+=(m.y-b.y)*k-P.cfg.gravity*dt*.5}},
  // Gilthunder: scende a zig zag e attraversa i blocchetti senza rimbalzare. La mira ne sposta il percorso
  zigzag:{guide:[110,0],
    start(g,b){b.pierce=true;b.dir=b.vx>=0?1:-1;b.lean=b.vx*.3;b.leg=P.cfg.zigTime*.6},
    fly(g,b,dt){if((b.leg-=dt)<=0){b.leg=P.cfg.zigTime;b.dir=-b.dir}b.vx=b.dir*P.cfg.zigX+b.lean;b.vy=P.cfg.zigY}},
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
    end(g){for(const e of g.elements)e.ice=false}}
};

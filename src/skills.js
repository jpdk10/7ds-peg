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
  heal:{end(g){g.saved=true;if(g.chaos)g.gift=g.heal();else g.balls++;P.emit('heal',g)}},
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
    special:e=>!e.dead&&(e.type!=='normal'&&e.type!=='tough'&&e.hp!==Infinity),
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
    step(g){const b=g.ball;if(!b.out)for(const e of g.elements)if(!e.dead&&!e.off&&!(g.time-e.swirl<.15)&&P.physics.distance(e,b.x,b.y)<b.r+P.cfg.cycloneR){e.swirl=g.time;P.emit('hit',e);if(e.hp===Infinity)continue;g.style(b,e);g.score.hit();g.damage(e,1)}}},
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
  // Merlin (baby): 4 portali in punti casuali, nuovi a ogni tiro, collegati a coppie (0-1 e 2-3). Ogni coppia ne ha uno in alto e uno in basso,
  // e i due bassi stanno uno per lato, così possono salvare la pallina; chi esce da quelli bassi viene sparato verso l'alto
  portals:{
    ready(g){const R=P.cfg.portalR,l=[],put=(x0,x1,y0,y1)=>{const p=g.spot(R,x0,x1,y0,y1,l);p.r=R+14;l.push(p);return p},f=Math.random()<.5;
      const a=f?put(85,400,410,468):put(464,779,410,468),b=f?put(464,779,410,468):put(85,400,410,468),c=put(100,764,180,310),d=put(100,764,180,310);g.gates=[c,a,d,b];g.jumps=0;P.emit('gates',g)},
    step(g,dt){const R=P.cfg.portalR;for(const b of g.flying){if(b.out)continue;b.port=Math.max(0,(b.port||0)-dt);if(b.port||g.jumps>=P.cfg.portalMax)continue;
      for(let i=0;i<4;i++){const q=g.gates[i],o=g.gates[i^1],low=i&1,d=Math.hypot(q.x-b.x,q.y-b.y);
        if(d<R){b.x=b.px=o.x;b.y=b.py=o.y;b.hx=b.x;b.hy=b.y;b.port=.7;if(!low)b.vy=-Math.max(560,Math.abs(b.vy));g.jumps++;g.idle=0;P.emit('port',q,o);g.blast(q.x,q.y,P.cfg.portalBlast,1);g.blast(o.x,o.y,P.cfg.portalBlast,1);break}
        if(d<(low?P.cfg.portalPull:60)){const k=1500*dt/d;b.vx+=(q.x-b.x)*k;b.vy+=(q.y-b.y)*k}}}}},
  // Escanor (base): non conta i tiri ma il tempo. Per un minuto le palline sono grandi e infuocate
  daylight:{timed:true,
    start(g,b){b.r=P.cfg.daylightR;b.fire=true},
    // Ciò che brucia sparisce poco dopo il colpo, senza aspettare la fine del tiro
    step(g){for(const e of g.elements)if(e.dead&&!e.gone&&g.time-e.deadAt>P.cfg.daylightBurn){g.remove(e);P.emit('burn',e)}},
    hit(g,b,e){P.emit('burn',b);if(!e.dead)g.damage(e,2);g.blast(b.x,b.y,b.r+14,1,e)}},
  // Griamore: la prima arancione colpita chiude la pallina in una prigione sferica. Finché dura la parete la respinge
  // e ciò che viene colpito dentro sparisce subito, per non bloccarla; poi la sfera scoppia
  fortress:{
    hit(g,b,e,alive){
      if(g.used||!alive||!g.isGoal(e))return;g.used=true;const C=P.cfg,R=C.prisonR;let best=null;
      // Fra le posizioni che contengono la pallina si sceglie quella con più arancioni
      for(const i of[0,-.6,.6])for(const j of[0,-.6,.6]){const x=Math.max(R+4,Math.min(C.W-R-4,b.x+i*R)),y=Math.max(R+40,Math.min(C.H-R-34,b.y+j*R)),far=Math.max(0,Math.hypot(b.x-x,b.y-y)-R+b.r+4);
        let v=-far;for(const o of g.elements)if(!o.dead&&!o.gone&&!o.off&&Math.hypot(o.x-x,o.y-y)<R-8)v+=g.isGoal(o)?1:.2;if(!best||v>best.v)best={x,y,v}}
      g.cell={x:best.x,y:best.y,R,t:0,bump:-1,a:0};P.emit('prison',g.cell)},
    step(g,dt){
      const c=g.cell,C=P.cfg;if(!c)return;if((c.t+=dt)>C.prisonTime){g.cell=null;P.emit('burst',c);return}
      for(const e of g.elements)if(e.dead&&!e.gone&&g.time-e.deadAt>.2&&Math.hypot(e.x-c.x,e.y-c.y)<c.R+20)g.remove(e);
      for(const b of g.flying){if(b.out)continue;const dx=b.x-c.x,dy=b.y-c.y,d=Math.hypot(dx,dy)||1,m=c.R-b.r;if(d<=m)continue;
        const nx=dx/d,ny=dy/d,vn=b.vx*nx+b.vy*ny;b.x=c.x+nx*m;b.y=c.y+ny*m;if(vn<=0)continue;
        // Rimbalzo sulla parete, un po' irregolare così non ripete sempre lo stesso giro
        const a=Math.atan2(b.vy-2*vn*ny,b.vx-2*vn*nx)+(Math.random()-.5)*.6,v=Math.max(C.prisonSpeed,Math.hypot(b.vx,b.vy));b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;
        if(b.vx*nx+b.vy*ny>0){b.vx=-nx*v;b.vy=-ny*v}g.idle=0;c.bump=c.t;c.a=Math.atan2(ny,nx);P.emit('wall',b)}}},
  // Guila (demone): due mani oscure negli angoli bassi afferrano la pallina e la rilanciano verso un'arancione.
  // Ognuna può farlo 2 volte per tiro; al centro la pallina resta scoperta
  hands:{
    launch(g){g.hands=[0,1].map(i=>({side:i?1:-1,x:i?P.cfg.W-105:105,y:505,uses:0,grip:0}))},
    step(g,dt){const b=g.ball;for(const h of g.hands){
      const hx=h.side<0?105:P.cfg.W-105,inZone=h.side<0?b.x<P.cfg.handZone:b.x>P.cfg.W-P.cfg.handZone,free=h.uses<P.cfg.handMax,hunt=!b.out&&free&&inZone&&b.vy>0&&b.y>320;
      h.grip=Math.max(0,h.grip-dt);const tx=b.hold>0&&b.hand===h?b.x:hunt?b.x:hx,ty=b.hold>0&&b.hand===h?b.y:hunt?Math.max(470,b.y+6):free?505:545,q=Math.min(1,dt*(hunt?16:7));h.x+=(tx-h.x)*q;h.y+=(ty-h.y)*q;
      if(hunt&&!b.hold&&b.y>462){h.uses++;h.grip=P.cfg.handHold+.25;b.hand=h;h.x=b.x;h.y=b.y;b.hold=P.cfg.handHold;g.idle=0;P.emit('grab',b)}}},
    free(g,b){const l=g.elements.filter(e=>!e.dead&&g.isGoal(e)),m=l[Math.random()*l.length|0];b.vy=-(715+Math.random()*90);b.vx=m?Math.max(-320,Math.min(320,(m.x-b.x)*.95)):(P.cfg.W/2-b.x)*.6;b.y-=6;P.emit('hurl',b)}},
  // Ban (snatch): un solo tiro. Tutti i blocchetti speciali si radunano al centro e la pallina è così veloce da non vedersi
  snatch:{balls:1,guide:[60,1],
    ready(g){
      if(g.calm)return;g.calm=true;const X=P.cfg.W/2,Y=300,D=31,cell=[],l=g.elements.filter(e=>!e.gone&&P.skills.sniff.special(e)).sort((a,b)=>Math.hypot(a.x-X,a.y-Y)-Math.hypot(b.x-X,b.y-Y));
      for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const x=(i+(j&1)/2)*D,y=j*D*.87;cell.push({x:X+x,y:Y+y,d:Math.hypot(x,y)})}cell.sort((a,b)=>a.d-b.d);
      const R=(l.length?cell[l.length-1].d:0)+26;
      for(const e of g.elements)if(!e.dead&&!l.includes(e)&&!e.off&&P.physics.distance(e,X,Y)<R){e.off=true;g.ghosts.push(e)}
      l.forEach((e,i)=>{const{shape,r,bound,live,rot}=e;e.pull={x0:e.x,y0:e.y,x:cell[i].x,y:cell[i].y,t:0,dur:.6,keep:{shape,r,bound,live,rot}};e.shape='circle';e.r=e.bound=11.5;e.live=true;e.off=false});P.dirty=true;P.emit('snatch',g)},
    start(g,b){const k=P.cfg.snatchSpeed/P.cfg.launchSpeed;b.top=P.cfg.snatchSpeed;b.fast=P.cfg.snatchTime;b.strikes=0;b.vx*=k;b.vy*=k;b.trail=[]},
    hit(g,b){if(b.fast>0&&++b.strikes>=P.cfg.snatchMax)b.fast=1e-9},
    fly(g,b,dt){if(!b.fast)return;const H=P.cfg.H-18;if(b.y>H){b.y=H;b.vy=-Math.abs(b.vy)}b.trail.push(b.x,b.y);if(b.trail.length>90)b.trail.splice(0,2);
      const v=Math.hypot(b.vx,b.vy)||1;b.fast-=dt;let S=P.cfg.snatchSpeed;if(b.fast<=0){b.fast=b.top=0;S=430}b.vx*=S/v;b.vy*=S/v},
    end(g){this.over(g)},
    // Chi è sopravvissuto torna al suo posto
    over(g){if(!g.calm)return;g.calm=false;for(const e of g.ghosts)e.off=false;g.ghosts=[];
      for(const e of g.elements)if(e.pull){Object.assign(e,e.pull.keep);e.pull=null;e.x=e.base.x;e.y=e.base.y;if(!e.dead&&!e.gone)P.emit('back',e)}
      for(const e of g.elements)if(e.live&&!e.gone)P.place(e,g.world);P.dirty=true}},
  // Meliodas (rage): per qualche secondo la pallina ignora la gravità e cambia direzione a caso. Tutti i punti del tiro raddoppiano
  rage:{
    start(g,b){b.mad=P.cfg.rageTime;b.turn=.2;b.trail=[]},
    launch(g){g.score.boost*=P.cfg.rageBoost},
    fly(g,b,dt){b.trail.push(b.x,b.y);if(b.trail.length>70)b.trail.splice(0,2);if(b.mad<=0)return;b.mad-=dt;let a=Math.atan2(b.vy-P.cfg.gravity*dt,b.vx);
      if((b.turn-=dt)<=0){b.turn=.14+Math.random()*.3;a+=(Math.random()<.5?-1:1)*(.6+Math.random()*1.7);if(b.y>430)a=-.4-Math.random()*2.3;P.emit('rage',b)}
      b.vx=Math.cos(a)*P.cfg.rageSpeed;b.vy=Math.sin(a)*P.cfg.rageSpeed;if(b.mad<=0){b.vx*=.6;b.vy*=.6}}},
  // Meliodas (assalto): il cannone scorre lungo i bordi alto, sinistro e destro del campo. La pallina parte più forte e attraversa tutto,
  // tagliando anche ai lati. In fondo le spuntano due ali nere e risale una volta; se cade di nuovo è persa
  wings:{guide:[420,14],start(g,b){b.vx*=P.cfg.wingSpeed;b.vy*=P.cfg.wingSpeed;b.pierce=true},
    step(g){const b=g.ball,C=P.cfg;if(b.out)return;
      for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off&&!(g.time-e.swirl<.15)&&P.physics.distance(e,b.x,b.y)<b.r+C.wingCut){e.swirl=g.time;P.emit('hit',e);if(e.hp===Infinity)continue;g.score.hit();g.damage(e,1)}
      if(!b.back&&!g.finale&&b.vy>0&&b.y>C.floorY){b.back=b.winged=true;b.y=C.floorY;b.vy=-(C.wingLift+Math.random()*40);const l=g.elements.filter(e=>!e.dead&&g.isGoal(e)),m=l[Math.random()*l.length|0];b.vx=m?Math.max(-300,Math.min(300,m.x-b.x)):-b.vx*.5;g.idle=0;P.emit('sprout',b)}},
    rail(g,x,y){const C=P.cfg,L=C.railX,R=C.W-L,T=g.level.arena.start.y,cx=Math.max(L,Math.min(R,x)),cy=Math.max(T,Math.min(C.railLow,y));
      return[{x:cx,y:T,n:Math.PI/2},{x:L,y:cy,n:0},{x:R,y:cy,n:Math.PI}].map(p=>({...p,d:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.d-b.d)[0]},
    grabs(g,x,y,reach){return g.state==='aim'&&(this.rail(g,x,y).d<reach||Math.hypot(x-g.start.x,y-g.start.y)<reach*1.4)},
    slide(g,x,y){const p=this.rail(g,x,y);g.start.x=p.x;g.start.y=p.y;g.normal=p.n;g.aim(P.cfg.W/2,330)},
    ready(g){if(!g.streak)P.emit('hint','Trascina il cannone lungo i bordi del campo')},
    over(g){g.start={...g.level.arena.start};g.normal=Math.PI/2;g.angle=Math.PI/2;if(!g.party)g.aim(g.target.x,g.target.y)}},
  // Hendrickson: finché dura il potere niente si muove, il vento cade, il ferro svanisce e le rosse cedono al primo colpo.
  // A ogni lancio l'onda trasforma 2 arancioni in blu e ne dà subito i punti: le blu restano per altri punti e rimbalzi
  purge:{
    ready(g){if(g.calm)return;g.calm=true;g.ghosts=[];
      for(const e of g.elements)if(!e.dead){if(e.type==='solid'||e.type==='bumper'){e.off=true;g.ghosts.push(e)}else if(e.blink)e.off=false;if(e.type==='tough'){e.hard=e.hp;e.hp=1}}P.dirty=true;P.emit('purge',g)},
    // L'ultima arancione non si trasforma mai: quella va colpita davvero
    launch(g){const l=g.elements.filter(e=>!e.dead&&!e.off&&g.isGoal(e)),n=Math.min(P.cfg.purgeTargets,l.length-1),hit=[];for(let i=0;i<n;i++)hit.push(l.splice(Math.random()*l.length|0,1)[0]);g.wave={x:g.start.x,y:g.start.y,R:0,hit}},
    busy:g=>!!g.wave,
    step(g,dt){const w=g.wave;if(!w)return;w.R+=760*dt;for(const e of w.hit)if(!e.dead&&g.isGoal(e)&&g.remaining()>1&&Math.hypot(e.x-w.x,e.y-w.y)<w.R)g.purify(e);if(w.R>720)g.wave=null},
    over(g){if(!g.calm)return;g.calm=false;for(const e of g.ghosts)e.off=false;g.ghosts=[];for(const e of g.elements)if(e.hard){if(!e.dead)e.hp=e.hard;e.hard=0}for(const e of g.elements)if(e.live&&!e.gone)P.place(e,g.world);P.dirty=true}},
  // Arthur: la lama attraversa i primi 5 blocchetti, poi torna pallina e rimbalza. Tutto ciò che tocca si divide in due metà,
  // che restano come nuovi bersagli fino alla fine del potere
  blade:{
    start(g,b){b.pierce=b.blade=true;b.cuts=P.cfg.bladeCuts},
    hit(g,b,e,alive){
      if(!alive||e.type==='shard'||e.hp===Infinity)return;if(!e.dead)g.damage(e,9);const s=this.halves(g,b,e);g.remove(e);P.emit('cut',e,b);if(b.blade&&--b.cuts<1)b.pierce=b.blade=false;
      if(g.elements.filter(o=>o.type==='shard'&&!o.gone).length<P.cfg.shardMax)for(const d of s){const n=P.createElement({type:'shard',bounce:1,...d},2000+g.elements.length);n.src=e.type;n.half=d.half;n.color=e.color;n.born=g.time;
        if(d.from){n.pull={x0:d.from.x,y0:d.from.y,x:d.x,y:d.y,t:0,dur:.25,once:true};n.x=d.from.x;n.y=d.from.y;n.live=true}g.elements.push(n)}},
    halves(g,b,e){
      if(e.shape==='bar'){const w=e.w*.3,k=e.w*.31+2,c=Math.cos(e.rot),s=Math.sin(e.rot);return[-1,1].map(i=>({shape:'bar',x:e.x+c*k*i,y:e.y+s*k*i,w,h:e.h,rot:e.rot}))}
      if(e.shape==='arc')return[-1,1].map(i=>({shape:'arc',cx:e.cx,cy:e.cy,R:e.R,h:e.h,rot:e.rot+i*e.span*.62,span:e.span*.26}));
      const a=Math.atan2(b.vy,b.vx)+Math.PI/2,k=e.r+9;return[-1,1].map(i=>({x:Math.max(12,Math.min(P.cfg.W-12,e.x+Math.cos(a)*k*i)),y:Math.min(498,e.y+Math.sin(a)*k*i),r:9,half:a+(i<0?Math.PI:0),from:{x:e.x,y:e.y}})).filter(p=>!g.elements.some(o=>o!==e&&!o.gone&&!o.off&&P.physics.distance(o,p.x,p.y)<9))}},
  // Bartra: prima di ogni tiro cerca il lancio migliore e lo propone. La logica è in think, foretell, worth, confirm e refuse di game.js
  vision:{ready(g){if(g.manual&&g.state==='aim'){g.seek={t:0,i:0,best:null,last:null,v:0};g.state='seek';P.emit('seek',g)}}},
  // Tanjiro: la lama di fuoco taglia ciò che colpisce, che brucia e svanisce in fumo; nello stesso istante brucia un altro blocchetto a caso.
  // Blu con blu, arancione con arancione, viola con blu o arancione, il resto con un blu. Verdi, viola e ferri non bruciano mai da soli, e nemmeno l'ultima arancione
  kagura:{
    twin(g,type){const goal=t=>g.level.objective.clear.includes(t),l=t=>g.elements.filter(e=>!e.dead&&!e.gone&&!e.off&&!e.seal&&e.type===t),T=g.remaining()>1?l('target'):[],N=l('normal');
      const p=goal(type)?T:type==='purple'&&T.length&&(Math.random()<.5||!N.length)?T:N;return p[Math.random()*p.length|0]},
    burn(g,e,a,far){e.gone=true;P.dirty=true;P.emit('burn',e,a,far)},
    hit(g,b,e,alive){if(!alive||!e.dead||e.gone||e.type==='shard')return;const t=this.twin(g,e.type);this.burn(g,e,Math.atan2(b.vy,b.vx)+.6,false);if(t){g.damage(t,9);this.burn(g,t,Math.random()*3,true)}}},
  // Zenitsu: 2 tiri. Al primo blocchetto la pallina si addormenta, poi diventa un fulmine e scatta in linea retta fino all'arancione più lontana,
  // colpendo tutto ciò che attraversa. Da lì riprende a cadere
  thunder:{balls:2,
    hit(g,b,e,alive){if(g.used||!alive||e.dead&&g.finale)return;g.used=true;b.nap=true;b.hold=P.cfg.napTime;b.vx=b.vy=0;P.emit('sleep',b)},
    free(g,b){if(!b.nap)return;b.nap=false;let m=null,d=-1;for(const goal of[true,false]){for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off&&e.hp!==Infinity&&g.isGoal(e)===goal){const k=Math.hypot(e.x-b.x,e.y-b.y);if(k>d){d=k;m=e}}if(m)break}
      if(!m){b.vy=-300;return}const a=Math.atan2(m.y-b.y,m.x-b.x);g.dash={x0:b.x,y0:b.y,x:b.x,y:b.y,a,left:d,t:0};b.hold=9;P.emit('dash',g.dash)},
    step(g,dt){const s=g.dash;if(!s)return;const b=g.ball,c=Math.cos(s.a),n=Math.sin(s.a);
      if(s.left>0){const l=Math.min(s.left,P.cfg.dashSpeed*dt);s.left-=l;const X=s.x+c*l,Y=s.y+n*l;
        for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off){const k=Math.max(0,Math.min(l,(e.x-s.x)*c+(e.y-s.y)*n));if(P.physics.distance(e,s.x+c*k,s.y+n*k)<P.cfg.dashWidth){P.emit('hit',e);if(e.hp!==Infinity){g.score.hit();g.damage(e,3)}}}
        s.x=X;s.y=Y;b.x=b.px=Math.max(b.r,Math.min(P.cfg.W-b.r,X));b.y=b.py=Math.max(b.r,Math.min(500,Y));b.hold=9;g.idle=0;
        if(s.left<=0){b.hold=0;b.vx=c*230;b.vy=Math.min(-190,n*230-120);b.hx=b.x;b.hy=b.y;P.emit('land',b)}}
      else if((s.t+=dt)>.5)g.dash=null}},
  // Inosuke: due palline scheggiate come le sue lame. Ogni rimbalzo devia in modo irregolare e le due possono scontrarsi fra loro.
  // Il cestino premia la prima che ci cade
  fangs:{
    start(g,b){b.jag=true;b.r=P.cfg.fangR;b.spin=0;b.roll=6},
    launch(g){const b=g.ball,s=P.cfg.launchSpeed,q={...b};g.flying.push(q);[[b,-.075],[q,.075]].forEach(([o,k])=>{o.vx=Math.cos(g.angle+k)*s;o.vy=Math.sin(g.angle+k)*s;o.x+=Math.cos(g.angle+Math.PI/2)*k*140;o.px=o.x;o.bump=0});q.roll=-6},
    // Dopo qualche secondo smettono di deviare, così il tiro non dura all'infinito
    hit(g,b,e){if(!e.dead)g.damage(e,2);if(b.t>P.cfg.fangTime)return;const v=Math.max(230,Math.hypot(b.vx,b.vy)),a=Math.atan2(b.vy,b.vx)+(Math.random()*2-1)*P.cfg.fangTwist;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.roll=(Math.random()*2-1)*14;P.emit('chip',b)},
    fly(g,b,dt){b.spin+=b.roll*dt},
    step(g,dt){const[a,b]=g.flying;if(g.saved)for(const o of g.flying)o.copy=true;if(!b||a.out||b.out)return;a.bump=Math.max(0,a.bump-dt);const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=a.r+b.r;if(d>=m||a.bump)return;
      const nx=dx/d,ny=dy/d,k=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny,o=(m-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;if(k<=0)return;const p=k+90;a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;a.bump=.12;a.roll=-12;b.roll=12;P.emit('clash',(a.x+b.x)/2,(a.y+b.y)/2)}},
  // Gon: tre tiri sempre in quest'ordine. Sasso: pallina grossa, al primo colpo il pugno scuote tutto intorno. Forbici: attraversa tutto
  // e, come due lame, taglia all'andata e al ritorno: dal fondo risale una volta.
  // Carta: un tocco manda una sfera d'aura nel punto indicato; se non si tocca, parte da sola prima che la pallina cada
  jajan:{modes:['Sasso','Forbici','Carta'],tapLabel:'Carta!',
    // streak conta i tiri già fatti con il potere attivo
    ready(g){P.emit('hint',['Sasso!','Forbici!','Carta! Tocca mentre vola'][g.streak%3])},
    start(g,b){const m=g.streak%3;b.mode=this.modes[m];if(m===0){b.r=P.cfg.rockR;b.heavy=.92}if(m===1)b.pierce=true},
    launch(g){if(g.ball.mode!=='Carta')g.used=true},
    hit(g,b,e,alive){if(b.mode==='Sasso'&&alive&&!b.punch){b.punch=true;P.emit('punch',b);g.blast(b.x,b.y,P.cfg.rockBlast,2,e)}else if(b.mode==='Forbici'&&alive)P.emit('snip',b,e)},
    throw(g,x,y){if(g.used||g.ball.out)return;g.used=true;const b=g.ball;g.aura={x:b.x,y:b.y,X:Math.max(10,Math.min(P.cfg.W-10,x)),Y:Math.max(60,Math.min(P.cfg.H-30,y)),t:0};P.emit('aura',b)},
    tap(g){this.throw(g,g.target.x,g.target.y)},
    busy:g=>!!g.aura,
    step(g,dt){const b=g.ball;if(b.mode==='Forbici'&&!b.back&&!b.out&&b.vy>0&&b.y>P.cfg.floorY){b.back=true;b.y=P.cfg.floorY;b.vy=-(730+Math.random()*60);const l=g.elements.filter(e=>!e.dead&&g.isGoal(e)),m=l[Math.random()*l.length|0];b.vx=m?Math.max(-300,Math.min(300,m.x-b.x)):-b.vx;g.idle=0;P.emit('snap',b)}
      if(!g.used&&b.vy>0&&b.y>455){const l=g.elements.filter(e=>!e.dead&&!e.off&&g.isGoal(e)),m=l[Math.random()*l.length|0];if(m)this.throw(g,m.x,m.y)}
      const a=g.aura;if(!a)return;a.t+=dt;g.idle=0;const dx=a.X-a.x,dy=a.Y-a.y,d=Math.hypot(dx,dy),l=P.cfg.auraSpeed*dt;if(d<=l){g.aura=null;P.emit('auraHit',a.X,a.Y);g.blast(a.X,a.Y,P.cfg.auraR,3)}else{a.x+=dx/d*l;a.y+=dy/d*l}}},
  // Killua: per qualche secondo la pallina è un fulmine azzurro: velocissima, quasi senza peso, ed esce da un lato per rientrare dall'altro
  zip:{guide:[120,1],
    start(g,b){b.zip=P.cfg.zipTime;b.wraps=P.cfg.zipMax;b.top=P.cfg.zipSpeed;const v=Math.hypot(b.vx,b.vy)||1;b.vx*=P.cfg.zipSpeed/v;b.vy*=P.cfg.zipSpeed/v},
    // La scarica attorno alla pallina colpisce anche ciò che sfiora, senza rimbalzo
    step(g){const b=g.ball;if(!b.out&&b.zip>0)for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off&&!(g.time-e.swirl<.15)&&P.physics.distance(e,b.x,b.y)<b.r+P.cfg.zipR){e.swirl=g.time;P.emit('hit',e);if(e.hp===Infinity)continue;g.score.hit();g.damage(e,1)}},
    hit(g,b){if(b.zip<=0)return;P.emit('spark',b);
      // Mai del tutto verticale: così continua a passare da un lato all'altro
      if(Math.abs(b.vx)<260)b.vx=(b.vx<0||!b.vx&&Math.random()<.5?-1:1)*(260+Math.random()*160)},
    fly(g,b,dt){if(b.zapped){b.zapped=false;if(g.flying.includes(b))P.emit('wrap',b)}if(b.zip<=0)return;b.zip-=dt;b.vy-=P.cfg.gravity*dt*.72;const v=Math.hypot(b.vx,b.vy)||1,k=P.cfg.zipSpeed/v;b.vx*=k;b.vy*=k;if(b.zip<=0||!b.wraps){b.zip=b.wraps=b.top=0;b.vx*=.62;b.vy*=.62}}},
  // Ichigo: la pallina è legata a una benda bianca. Dopo clothTime secondi, o un attimo prima di cadere, la benda la tira indietro
  // in linea retta fino al cannone: al ritorno colpisce tutto ciò che incontra e la pallina non si perde
  ribbon:{
    step(g,dt){const b=g.ball,C=P.cfg;if(b.out)return;
      if(!g.reel){if(g.finale||!(b.t>C.clothTime||b.vy>0&&b.y>C.floorY-8))return;
        g.reel={x0:b.x,y0:b.y,t:0,left:Math.hypot(g.start.x-b.x,g.start.y-b.y),a:Math.atan2(g.start.y-b.y,g.start.x-b.x)};b.vx=b.vy=0;b.hold=9;P.emit('reel',b);return}
      const r=g.reel;r.t+=dt;g.idle=0;b.hold=9;if(r.t<.16)return;const l=Math.min(r.left,C.clothSpeed*dt),c=Math.cos(r.a),n=Math.sin(r.a),x=b.x,y=b.y;r.left-=l;
      for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off){const k=Math.max(0,Math.min(l,(e.x-x)*c+(e.y-y)*n));if(P.physics.distance(e,x+c*k,y+n*k)<C.clothWidth){P.emit('hit',e);if(e.hp!==Infinity){g.score.hit();g.damage(e,2);P.emit('slice',e,r.a)}}}
      b.x+=c*l;b.y+=n*l;
      if(r.left<=0&&!g.finale){b.out=true;g.saved=true;if(!g.chaos)g.balls++;P.emit('home',b)}else if(r.left<=0){b.hold=0;b.vy=60}}},
  // Percival: 5 fantasmini girano per tutto il campo e valgono per i 3 tiri. Chi incontra la pallina, o il più vicino quando sta per cadere,
  // la prende, la rilancia verso un'arancione della zona centrale e sparisce. Un verde preso durante il potere ne fa arrivare altri
  spirits:{
    more(g,n){for(let i=0;i<n;i++){const k=g.spirits.length;g.spirits.push({bx:[130,734,432,281,583][k%5],by:[230,410,340,440,215][k%5],ax:60+Math.random()*50,ay:38+Math.random()*26,w:.55+Math.random()*.35,p:Math.random()*6.3,q:Math.random()*6.3,x:0,y:0,born:g.time})}this.roam(g)},
    roam(g){const t=g.time;for(const s of g.spirits){if(s.grab)continue;const x=s.bx+Math.sin(t*s.w+s.p)*s.ax,y=s.by+Math.sin(t*s.w*1.37+s.q)*s.ay;s.dir=x<s.x?-1:1;s.x=Math.max(30,Math.min(P.cfg.W-30,x));s.y=y}},
    ready(g){if(!g.spirits){g.spirits=[];this.more(g,P.cfg.spirits)}else if(g.power>g.spiritAt)this.more(g,Math.min(P.cfg.spirits,10-g.spirits.length));g.spiritAt=g.power},
    take(g,b,s){s.grab=true;s.x0=s.x;s.y0=s.y;b.held=s;b.hold=P.cfg.spiritHold;b.vx=b.vy=0;b.y=Math.min(b.y,P.cfg.floorY);P.emit('grab',b)},
    free(g,b){const s=b.held;if(!s)return;b.held=null;g.spirits=g.spirits.filter(o=>o!==s);g.rest=.5;const M=P.cfg.W/2,c=g.elements.filter(e=>!e.dead&&g.isGoal(e)&&Math.abs(e.x-M)<230),m=c[Math.random()*c.length|0],x=m?m.x:M+(Math.random()-.5)*260;b.vy=-(330+Math.max(0,b.y-150)*1.12);b.vx=Math.max(-330,Math.min(330,(x-b.x)*1.05));P.emit('toss',b)},
    step(g,dt){const b=g.ball,l=g.spirits;if(!l)return;this.roam(g);g.rest=Math.max(0,g.rest-dt);
      if(b.held){const s=b.held,k=Math.min(1,(P.cfg.spiritHold-b.hold)/.12);s.x=s.x0+(b.x-s.x0)*k;s.y=s.y0+(b.y-s.y0)*k;return}if(b.out||g.finale||!l.length)return;
      const d=s=>Math.hypot(s.x-b.x,s.y-b.y),m=l.reduce((a,s)=>d(s)<d(a)?s:a);
      if(d(m)<P.cfg.spiritR&&!g.rest&&b.t>.25||b.vy>0&&b.y>P.cfg.floorY-6&&Math.abs(b.x-g.bx)>52)this.take(g,b,m)},
    over(g){g.spirits=null}},
  // Lancelot: prima del tiro si disegna un percorso nel campo. La pallina lo raggiunge, lo segue tagliando tutto e alla fine torna libera
  path:{
    ready(g){if(!g.path)P.emit('hint',g.streak?'Disegna un nuovo percorso':'Disegna un percorso nel campo, poi lancia')},
    long(l){let d=0;for(let i=1;i<l.length;i++)d+=Math.hypot(l[i].x-l[i-1].x,l[i].y-l[i-1].y);return d},
    grabs(g,x,y){if(g.state!=='aim'||y<128||y>P.cfg.H)return false;g.draft=g.path;g.path=[];return true},
    slide(g,x,y){const C=P.cfg,l=g.path||(g.path=[]),q={x:Math.max(14,Math.min(C.W-14,x)),y:Math.max(132,Math.min(496,y))},p=l[l.length-1];
      if(!p){l.push(q);return}let d=Math.hypot(q.x-p.x,q.y-p.y);if(d<6)return;const left=C.pathMax-this.long(l);if(left<1)return;const k=Math.min(1,left/d);l.push({x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k});g.aim(l[0].x,l[0].y)},
    // Un tocco senza trascinare non cambia il percorso: vale come lancio
    release(g){if(!g.path||this.long(g.path)>=14){g.draft=null;return false}g.path=g.draft;g.draft=null;return true},
    launch(g){const l=g.path;g.path=null;if(!l||l.length<2)return;const b=g.ball;g.route={l:[{x:b.x,y:b.y},...l],i:1,t:0};g.angle=Math.atan2(l[0].y-b.y,l[0].x-b.x);b.vx=b.vy=0;b.hold=9;P.emit('trace',b)},
    step(g,dt){const r=g.route,b=g.ball,C=P.cfg;if(!r||r.done)return;r.t+=dt;g.idle=0;b.hold=9;let go=(r.i===1?1500:C.pathSpeed)*dt;
      while(go>0&&r.i<r.l.length){const p=r.l[r.i],dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy),l=Math.min(go,d);
        if(d>.01){const c=dx/d,n=dy/d;if(r.i>1){r.a=Math.atan2(dy,dx);for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off){const k=Math.max(0,Math.min(l,(e.x-b.x)*c+(e.y-b.y)*n));if(P.physics.distance(e,b.x+c*k,b.y+n*k)<C.pathWidth){P.emit('hit',e);if(e.hp!==Infinity){g.score.hit();g.damage(e,2);P.emit('slice',e,0)}}}}b.x+=c*l;b.y+=n*l}
        go-=l;if(l>=d-.01)r.i++;else break}
      if(r.i>=r.l.length){r.done=true;b.hold=0;b.vx=Math.cos(r.a)*430;b.vy=Math.sin(r.a)*430;b.hx=b.x;b.hy=b.y;b.t=0;P.emit('land2',b)}},
    over(g){g.path=g.route=null}},
  // Melascula: ogni blocchetto colpito dalla testa allunga il corpo di un pezzo. La coda segue a frusta e colpisce ciò che sfiora
  snake:{
    launch(g){const b=g.ball;for(let i=0;i<P.cfg.snakeStart;i++)g.tail.push({x:b.x,y:b.y,px:b.x,py:b.y,t:g.time})},
    hit(g,b,e,alive){const T=g.tail;if(!alive||T.length>=P.cfg.snakeMax)return;const l=T[T.length-1]||b;T.push({x:l.x,y:l.y,px:l.x,py:l.y,t:g.time});P.emit('swallow',b)},
    step(g,dt){const T=g.tail,b=g.ball,C=P.cfg;if(b.out)return;
      for(const s of T){const vx=(s.x-s.px)*.992,vy=(s.y-s.py)*.992;s.px=s.x;s.py=s.y;s.x+=vx;s.y+=vy+C.gravity*.55*dt*dt}
      // Ogni pezzo resta attaccato a quello davanti
      for(let i=0;i<T.length;i++){const a=i?T[i-1]:b,s=T[i],dx=s.x-a.x,dy=s.y-a.y,d=Math.hypot(dx,dy);if(d>C.snakeGap){s.x=a.x+dx/d*C.snakeGap;s.y=a.y+dy/d*C.snakeGap}s.x=Math.max(8,Math.min(C.W-8,s.x));
        for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off&&!(g.time-e.swirl<.25)&&P.physics.distance(e,s.x,s.y)<C.snakeR){e.swirl=g.time;P.emit('hit',e);if(e.hp===Infinity)continue;g.score.hit();g.damage(e,1);P.emit('lash',s)}}}},
  // Derieri: i primi 5 colpi di ogni tiro liberano 3 sfere scure in direzioni diverse. Ognuna sparisce al primo blocchetto che colpisce
  swarm:{busy:g=>g.motes.length>0,
    hit(g,b,e,alive){if(!alive||g.bursts>=P.cfg.swarmMax)return;g.bursts++;const a=Math.random()*6.3;for(let i=0;i<3;i++){const k=a+(i+Math.random()*.5)*2*Math.PI/3,v=P.cfg.swarmSpeed*(.85+Math.random()*.3);g.motes.push({x:b.x,y:b.y,vx:Math.cos(k)*v,vy:Math.sin(k)*v-60,t:0,src:e})}P.emit('swarm',b)},
    step(g,dt){const C=P.cfg;if(!g.motes.length)return;g.idle=0;g.motes=g.motes.filter(m=>{m.t+=dt;m.vy+=C.gravity*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.x<6&&m.vx<0||m.x>C.W-6&&m.vx>0)m.vx*=-1;if(m.y>C.H+10||m.t>6)return false;
      for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off&&(e!==m.src||m.t>.3)&&P.physics.distance(e,m.x,m.y)<6){P.emit('hit',e);if(e.hp!==Infinity){g.score.hit();g.damage(e,1)}P.emit('splat',m);return false}return true})}},
  // Diane (gigantessa): il primo blocchetto che si può rompere riceve una martellata dal cannone e vola via come un masso; l'urto rompe chi gli sta vicino.
  // Il masso rimbalza come una pallina, rompe le rosse in un colpo, schiaccia chi gli sta attaccato e non vale per il cestino. La pallina intanto continua
  hammer:{busy:g=>!!g.smash&&!g.smash.done,
    hit(g,b,e,alive){if(b.rock){if(alive&&!e.dead&&e.hp!==Infinity)g.damage(e,9);if(alive)g.blast(b.x,b.y,b.r+P.cfg.rockBlast,1,e);P.emit('crash',b);return}
      if(g.smash||!alive||e.hp===Infinity||e.type==='shard')return;if(!e.dead)g.damage(e,9);if(g.finale)return;
      const s=g.start,a=Math.atan2(e.y-s.y,e.x-s.x),c=Math.cos(a),n=Math.sin(a);let side=0;
      // Il colpo spinge verso il lato dove restano più arancioni
      for(const o of g.elements)if(!o.dead&&!o.gone&&!o.off)side+=Math.sign((o.y-e.y)*c-(o.x-e.x)*n)*(g.isGoal(o)?3:.5);
      g.smash={x:e.x,y:e.y,a,d:Math.hypot(e.x-s.x,e.y-s.y),side:side<0?-1:1,t:0,e,hit:false,done:false};P.emit('swing',g.smash)},
    step(g,dt){const s=g.smash,C=P.cfg;if(!s||s.done)return;s.t+=dt;g.idle=0;
      if(!s.hit&&s.t>=C.smashTime){s.hit=true;const e=s.e;s.x=e.x;s.y=e.y;if(!e.gone)g.remove(e);g.blast(s.x,s.y,C.smashR,2,e);const c=Math.cos(s.a),n=Math.sin(s.a),v=C.rockThrow,b={...g.ball,x:s.x,y:s.y,px:s.x,py:s.y};
        g.fresh(b);b.x=b.px=b.hx=s.x;b.y=b.py=b.hy=s.y;b.r=C.rockSize;b.copy=true;b.out=false;b.rock=e.type;b.free=true;b.vx=-n*s.side*v+c*90;b.vy=c*s.side*v+n*90-60;g.flying.push(b);P.emit('smash',s)}
      if(s.t>C.smashTime+.62)s.done=true}},
  // Zeldris: il campo diventa un abisso. Restano solo le arancioni, che girano piano attorno al buco nero; il resto torna dopo i 3 tiri
  abyss:{
    ready(g){if(g.abyss)return;const C=P.cfg,X=C.W/2,l=g.elements.filter(e=>!e.dead&&!e.gone&&g.isGoal(e)).sort((a,b)=>Math.hypot(a.x-X,a.y-318)-Math.hypot(b.x-X,b.y-318));if(!l.length)return;
      g.abyss={t:g.time,warm:g.calm};g.calm=true;for(const e of g.elements)if(!l.includes(e)&&!e.gone){e.lost=true;e.was=e.off;e.off=true}
      let i=0;C.abyssRings.forEach((r,k)=>{const n=Math.min(C.abyssSpots[k]+(k===2?99:0),l.length-i);for(let j=0;j<n;j++){const e=l[i++],{shape,r:R,bound,live,rot,off,seal,hp}=e;
        e.keep={shape,r:R,bound,live,rot,off,seal,hp};e.shape='circle';e.r=e.bound=11.5;e.live=true;e.off=false;if(seal){e.seal=null;e.hp=e.hold}
        e.orb={x:e.x,y:e.y,t0:g.time,r,a:j/n*2*Math.PI+k*.5,w:(k%2?-1:1)*2*Math.PI*C.abyssTurn*(1.3-k*.25)}}});P.dirty=true;P.emit('abyss',g)},
    // Il buco nero piega appena il volo, sempre meno della gravità
    fly(g,b,dt){if(!g.abyss)return;const dx=P.cfg.W/2-b.x,dy=318-b.y,d=Math.hypot(dx,dy);if(d<200&&d>6){const a=P.cfg.abyssPull*(1-d/200)*dt/d;b.vx+=dx*a;b.vy+=dy*a}},
    // Una volta per tiro la pallina che sta per cadere viene risucchiata e risputata dal centro verso un'arancione
    step(g){const b=g.ball,C=P.cfg;if(!g.abyss||g.used||g.finale||b.out||b.hold>0||b.vy<=0||b.y<C.floorY||Math.abs(b.x-g.bx)<g.cupSize()+6)return;g.used=true;P.emit('gulp',b.x,b.y);b.x=b.px=b.hx=C.W/2;b.y=b.py=b.hy=318;b.vx=b.vy=0;b.hold=C.abyssHold;b.gulp=true},
    free(g,b){if(!b.gulp)return;b.gulp=false;const l=g.elements.filter(e=>!e.dead&&e.orb),m=l[Math.random()*l.length|0],a=m?Math.atan2(m.y-318,m.x-P.cfg.W/2):-1.57;b.vx=Math.cos(a)*540;b.vy=Math.sin(a)*540-60;P.emit('spit',b)},
    over(g){if(!g.abyss)return;g.abyss=null;g.calm=false;for(const e of g.elements){if(e.lost){e.lost=false;e.off=e.was}if(e.orb){const s=e.keep.seal;Object.assign(e,e.keep);e.orb=e.keep=null;e.x=e.base.x;e.y=e.base.y;
          if(s&&(e.dead||!g.elements.some(o=>o.key===s&&!o.dead))){e.seal=null;e.hp=e.hold}if(!e.dead&&!e.gone)P.emit('back',e)}}
      for(const e of g.elements)if(e.live&&!e.gone)P.place(e,g.world);P.dirty=true;P.emit('abyssEnd',g)}},
  // Elizabeth (dea): ciò che la pallina colpisce diventa un angioletto e resta in campo. Dal tiro dopo, ricolpito, vola via, dà tanti punti e con le ali spinge la pallina in su
  angels:{
    hit(g,b,e,alive){if(!alive||!e.dead||e.gone)return;if(e.type==='angel'){g.remove(e);b.vy=Math.min(b.vy,-P.cfg.angelLift);P.emit('ascend',e);return}if(e.type==='shard'||g.finale)return;
      if(g.purple===e)g.purple=null;g.paint(e,'angel');e.dead=false;e.hp=Infinity;P.dirty=true;P.emit('angel',e)},
    end(g){for(const e of g.elements)if(e.type==='angel'&&!e.dead)e.hp=1;P.dirty=true},
    over(g){let n=0;for(const e of g.elements)if(e.type==='angel'&&!e.dead){e.dead=true;g.remove(e);n++;P.emit('ascend',e)}if(n){g.score.total+=n*P.cfg.angelGift;g.shotStart=g.score.total;P.emit('choir',n*P.cfg.angelGift)}P.dirty=true}},
  // Gowther (armatura): prima di ogni tiro si possono fare 2 scambi di posto (swapCount). La logica è in choose di game.js
  swap:{ready(g){if(g.manual)g.choosing=P.cfg.swapCount}}
};

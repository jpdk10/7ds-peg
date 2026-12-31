// Regole di gioco, senza DOM: stati aim, flying, won, lost
P.Game=class{
  constructor(level,skill='counter'){
    this.skill=P.skills[skill];this.skillId=skill;this.clock=0;
    this.level=level;this.start={...level.arena.start};this.normal=Math.PI/2;this.balls=level.balls;this.score=P.createScore();
    this.chaos=!!level.chaos;this.seek=null;this.rev=0;
    this.elements=this.chaos?[]:level.elements.map(P.createElement);this.state='aim';this.time=this.world=0;this.calm=false;this.ghosts=[];this.seen=this.trade=this.picked=this.spirits=this.path=this.abyss=null;this.choosing=0;this.angle=Math.PI/2;
    // Tipi sparsi a caso: ogni partita è diversa
    for(const type in level.random||{})for(let i=0;i<level.random[type];i++)this.paint(this.pick(),type);
    this.ball={x:0,y:0,vx:0,vy:0,r:P.cfg.ballR};this.flying=[];this.target={x:P.cfg.W/2,y:0};this.clearSkill();
    this.total=this.elements.filter(e=>this.isGoal(e)).length;
    this.power=0;this.pending=0;this.streak=0;this.finale=null;this.party=null;this.manual=false;this.coin=null;this.shotStart=0;this.extra=0;this.purple=null;this.bx=P.cfg.W/2;
    if(this.chaos)this.startChaos();else for(let i=0;i<(level.greens||2);i++)this.paint(this.pick(true),'green');this.movePurple();
    this.boss=level.boss||null;this.verdict=null;
  }
  // Boss: per batterlo servono tutte le arancioni E la vita a zero. Ogni punto fatto gli toglie un punto di vita,
  // compresi quelli della festa del regno e delle palline avanzate
  bossHp(){return Math.max(0,this.boss.hp-this.score.total)}
  // Colpo finale dopo la festa: le palline avanzate colpiscono il boss una alla volta, poi c'è il verdetto
  judge(dt){
    const v=this.verdict,s=this.score;v.t+=dt;
    if(this.balls>0){if(v.t>P.cfg.bossTick){v.t=0;this.balls--;s.stats.bonus+=P.cfg.ballPrize;s.total+=P.cfg.ballPrize;this.shotStart=s.total;P.emit('volley',this)}return}
    if(!v.done){if(v.t<.5)return;v.done=true;v.t=0;v.won=!this.bossHp();P.emit('verdict',this)}
    else if(v.t>2.3){this.state=v.won?'won':'lost';P.emit(v.won?'win':'lose',this)}
  }
  // Mezza larghezza del cestino: con le ali di Elizabeth (dea) raccoglie di più
  cupSize(){return this.power&&!this.party&&this.skillId==='angels'?P.cfg.angelBasket:45}
  // Dati della pallina all'inizio di ogni tiro
  fresh(b){b.r=P.cfg.ballR;b.heavy=1;b.slow=b.t=b.hold=b.air=0;b.out=b.pierce=b.wall=b.free=b.copy=b.fire=b.blade=false;b.top=b.fast=b.mad=0;b.trail=null;b.wraps=b.zip=0;b.zapped=b.nap=b.jag=b.back=b.punch=b.winged=false;b.held=null;b.mode='';b.boing=b.hops=0;b.door=-1;b.rock='';b.gulp=false;b.hx=b.x;b.hy=b.y;b.px=b.x;b.py=b.y;if(this.power&&this.skill.start)this.skill.start(this,b)}
  clearSkill(){this.hands=null;this.thrown=[];this.charges=[];this.bolt=null;this.pillow=null;this.caught=0;this.guard=0;this.guarding=false;this.used=false;this.lance=this.sun=null;this.frozen=0;this.wave=this.cell=this.dash=this.aura=this.reel=this.route=this.smash=null;this.tail=[];this.motes=[];this.bursts=this.rest=0}
  // free: solo fra quelli senza sigillo
  pick(free){const l=this.elements.filter(e=>e.type==='normal'&&!e.dead&&!(free&&e.seal));return l[Math.random()*l.length|0]}
  paint(e,type){if(!e)return;const t=P.types[type];e.type=type;e.color=t.color;e.score=t.score;if(e.seal)e.hold=t.hp;else e.hp=t.hp}
  // Chiave rotta: si aprono tutti i blocchetti con lo stesso sigillo
  unseal(k){const l=this.elements.filter(e=>e.seal===k.key);for(const e of l){e.seal=null;e.hp=e.hold}P.dirty=true;P.emit('unseal',k,l)}
  // Una sola sfera viola: a ogni tiro si sposta su una sfera blu a caso
  movePurple(){const old=this.purple,next=this.pick(true);if(!next)return;if(old&&!old.dead)this.paint(old,'normal');this.purple=next;this.paint(next,'purple')}
  progress(){return this.chaos?Math.round(this.heat*50)/50:1-this.remaining()/this.total}
  isGoal(e){return this.level.objective.clear.includes(e.type)}
  remaining(){let n=0;for(const e of this.elements)if(!e.dead&&this.isGoal(e))n++;return n}
  aim(x,y){this.target.x=x;this.target.y=y;if(this.state!=='aim')return;
    const a=Math.atan2(y-this.start.y,x-this.start.x);
    // Il cannone punta sempre verso l'interno del campo: normal è la direzione perpendicolare al suo bordo
    let d=a-this.normal;d-=Math.round(d/(2*Math.PI))*2*Math.PI;this.angle=this.normal+Math.max(-this.swing(),Math.min(this.swing(),d))}
  // Ampiezza della mira per lato: dal bordo alto si può puntare anche un po' verso l'alto, dai fianchi (ali) no
  swing(){return Math.PI/2+(this.normal===Math.PI/2?P.cfg.aimUp:-.15)}
  // Direzione scelta mentre la pallina è bloccata in aria
  turn(){return Math.atan2(this.target.y-this.ball.y,this.target.x-this.ball.x)}
  reset(b){const s=P.cfg.launchSpeed;b.x=this.start.x;b.y=this.start.y;b.vx=Math.cos(this.angle)*s;b.vy=Math.sin(this.angle)*s}
  launch(){
    if(this.state!=='aim'||this.balls<1)return;
    const b=this.ball;this.balls--;this.score.stats.shots++;this.clearSkill();this.reset(b);this.fresh(b);this.flying=[b];
    this.shotStart=this.score.total;this.shotHits=0;this.saved=false;this.styles={};if(this.power){this.streak++;this.prepare()}else this.streak=0;
    this.state='flying';this.flight=this.idle=0;if(this.power&&this.skill.launch)this.skill.launch(this);P.emit('launch',this);this.running=true;if(this.lastBall){this.power=0;this.startParty()}
  }
  // Vento del livello al tempo t: spinge la pallina di lato e cambia verso con calma
  wind(t){const w=this.level.wind;return w&&!this.party&&!this.calm?w.force*Math.sin(2*Math.PI*t/w.period):0}
  // Spinte del livello: il vento e gli astri. Una stella con f positivo attira, con f negativo respinge; con period pulsa fra le due
  push(b,t,dt){b.vx+=this.wind(t)*dt;const l=this.level.wells;if(!l||this.party||this.calm)return;
    for(const w of l){const dx=w.x-b.x,dy=w.y-b.y,d=Math.hypot(dx,dy);if(d<w.r&&d>2){const a=this.pull(w,t)*(1-(d/w.r)**2)*dt/d;b.vx+=dx*a;b.vy+=dy*a}}}
  // Sempre sotto la gravità (600), così nessuna stella può tenere ferma la pallina
  pull(w,t){return w.period?w.f*Math.cos(2*Math.PI*(t/w.period+(w.phase||0))):w.f}
  // Portali a coppie [x1,y1,x2,y2]: la pallina esce dall'altro con la stessa velocità. Per rientrare deve prima allontanarsi
  hop(b){const l=this.level.doors;if(!l||this.party||this.abyss||b.hops>=P.cfg.doorMax)return;const R=P.cfg.doorR;
    for(let i=0;i<l.length;i++)for(let k=0;k<2;k++){const id=i*2+k,x=l[i][k*2],y=l[i][k*2+1],d=Math.hypot(b.x-x,b.y-y);
      if(b.door===id){if(d>R+b.r)b.door=-1}else if(d<R&&b.door<0){const X=l[i][2-k*2],Y=l[i][3-k*2],dx=X-b.x,dy=Y-b.y;if(!this.ghost)P.emit('hop',b.x,b.y,X,Y,i);b.x=X;b.y=Y;b.hx+=dx;b.hy+=dy;b.px=X;b.py=Y;b.door=id^1;b.hops++;return}}}
  // Tocco durante il volo: serve solo ad alcuni poteri
  tap(){if(this.state==='flying'&&this.power&&this.skill.tap)this.skill.tap(this)}
  // Preparazione visibile già mentre si mira (es. blocchetti congelati), una volta per tiro
  prepare(){if(!this.ready&&this.skill.ready){this.ready=true;this.skill.ready(this)}}
  // Il potere parte dal tiro successivo e dura 3 palline; i verdi si sommano
  activatePower(){this.pending+=this.skill.balls||P.cfg.powerBalls;P.emit('power',this)}
  // Danno n a tutto ciò che sta entro R da (x,y)
  blast(x,y,R,n,skip){for(const e of this.elements)if(e!==skip&&!e.dead&&P.physics.distance(e,x,y)<=R)this.damage(e,n)}
  damage(e,n){
    if(e.dead||e.hp===Infinity)return;
    e.hp-=n;this.idle=0;this.shotHits++;if(e.hp>0)return;
    e.dead=true;e.deadAt=this.time;this.score.stats.destroyed++;
    if(this.chaos)this.warm(e);this.rate();const v=this.score.add(e.score);
    const t=P.types[e.type];if(t.onDestroy)t.onDestroy(this,e);
    P.emit('destroy',e,v);
    if(!this.chaos&&!this.finale&&this.isGoal(e)&&!this.remaining()){this.finale=e;P.emit('finale',e)}
  }
  // Arancione trasformata in blu: vale come presa, ma il blocchetto resta in campo
  purify(e){if(this.chaos)this.warm(e);const n=e.score;this.paint(e,'normal');this.rate();P.emit('cleanse',e,this.score.add(n));P.dirty=true}
  // Moltiplicatore in base alle arancioni prese (o al calore, in Infinity Chaos)
  rate(){const q=this.progress();this.score.meter=q>=.88?10:q>=.72?5:q>=.6?3:q>=.4?2:1}
  remove(e){e.gone=true;P.emit('clear',e)}
  sweep(){for(const e of this.elements)if(e.dead&&!e.gone)this.remove(e)}
  update(dt){
    if(this.state==='won'||this.state==='lost')return;
    if(this.state==='vision'){this.seen.t+=dt;return}
    if(this.state==='seek'){this.seek.t+=dt;return}
    this.time+=dt;if(!this.calm)this.world+=dt;if(this.trade&&(this.trade.t+=dt)>.5)this.trade=null;this.drift=(this.drift||0)+this.wind(this.time)*dt*2.2;this.bx=P.cfg.W/2+(P.cfg.W/2-125)*Math.sin(this.time*1.3);
    for(const e of this.elements)if(e.pull)this.drag(e,dt);else if(e.orb)this.orbit(e);else if(e.live&&!e.gone&&!this.calm)P.place(e,this.world);
    if(this.state==='verdict')return this.judge(dt);
    if(this.state==='coin'){const k=this.coin;k.t+=dt;if(!k.done&&k.t>P.cfg.coinTime*.65){k.done=true;if(k.win)this.balls++;P.emit('coinEnd',k)}if(k.t>P.cfg.coinTime)this.settle();return}
    // Poteri a tempo: l'orologio corre anche mentre si mira
    if(this.clock>0&&this.power&&!this.finale){this.clock=Math.max(0,this.clock-dt);if(!this.clock&&this.state==='aim')this.power=0}
    if(this.chaos)this.stir(dt);
    if(this.state!=='flying')return;
    const s=this.power&&!this.party?this.skill:null;
    if(!this.frozen){this.flight+=dt;this.idle+=dt;for(const b of this.flying)if(!b.out)this.moveBall(b,dt,s)}
    else{this.ball.px=this.ball.x;this.ball.py=this.ball.y}
    // Anti-blocco generale: niente colpi da troppo tempo
    if(this.idle>6){this.sweep();for(const b of this.flying)this.nudge(b);this.idle=0}
    if(s&&s.step)s.step(this,dt);
    // Cestino: raccoglie senza rimbalzo e regala una pallina
    for(const b of this.flying)if(!b.out&&!this.frozen){
      if(this.party){if(b.y>514)this.pour(b)}
      else if(!this.finale&&!b.fast&&b.vy>0&&b.y>=520&&b.y<545&&Math.abs(b.x-this.bx)<this.cupSize()){b.out=true;if(!b.copy){this.saved=true;if(this.chaos)this.score.total+=P.cfg.chaosBasket;else this.balls++;P.emit('catch',this)}}
      else if(b.y>P.cfg.H+b.r||this.flight>35)b.out=true}
    if(!this.flying.every(b=>b.out)||this.lance||this.sun||this.thrown.length||s&&s.busy&&s.busy(this))return;
    // Presa l'ultima arancione si passa alla festa; con manual decide la schermata quando farla partire
    if(this.finale&&!this.party){if(!this.manual)this.startParty()}
    else if(!this.party||(this.party.end+=dt)>1.8)this.endShot();
  }
  // Grande festa del regno: le palline ancora in volo cadono nei calici. Se non ce ne sono, ne parte una d'onore
  startParty(){
    if(this.party)return;this.party={end:0,cups:[],total:0};this.lance=this.sun=this.bolt=this.pillow=this.hands=null;this.charges=[];this.cell=this.dash=this.aura=this.reel=this.route=this.smash=null;this.tail=[];this.motes=[];this.dropShards();if(this.skill.over)this.skill.over(this);this.thrown=[];this.frozen=0;this.guard=0;this.flight=this.idle=0;
    if(this.flying.every(b=>b.out)){const b=this.ball,a=this.angle;this.angle=.5+Math.random()*2.14;this.reset(b);this.angle=a;b.out=false;b.copy=false;b.px=b.x;b.py=b.y;b.t=b.air=b.slow=0;this.flying=[b]}
    for(const b of this.flying){b.r=P.cfg.ballR;b.heavy=1;b.pierce=b.blade=b.nap=b.jag=b.winged=false;b.held=null;b.mode=b.rock='';b.hold=b.top=b.fast=b.mad=b.wraps=b.zip=0}P.emit('party',this)}
  allClear(){return this.elements.every(e=>e.dead||e.hp===Infinity&&!e.seal)}
  // Arena svuotata del tutto: ogni calice vale quanto quello centrale
  cupValue(i){return(this.allClear()?Math.max(...P.cfg.cups):P.cfg.cups[i])*(this.chaos?P.cfg.chaosCups:1)}
  pour(b){const E=P.cfg.cupEdges;let i=0;while(i<6&&b.x>=E[i+1])i++;const v=this.cupValue(i),p=this.party;b.out=true;p.end=0;p.cups.push(i);p.total+=v;
    this.score.total+=v;this.shotStart+=v;P.emit('cup',i,v)}
  // Arancione in giro attorno al buco nero di Zeldris: prima ci arriva dal suo posto, poi segue il suo anello
  orbit(e){const o=e.orb,k=Math.min(1,(this.time-o.t0)/.7),q=1-(1-k)**3,a=o.a+o.w*(this.time-o.t0),x=P.cfg.W/2+Math.cos(a)*o.r,y=318+Math.sin(a)*o.r;e.x=o.x+(x-o.x)*q;e.y=o.y+(y-o.y)*q}
  // Blocchetto trascinato verso un punto (Zero Sign) o appena separato (Excalibur)
  drag(e,dt){const p=e.pull;p.t+=dt;const k=Math.min(1,p.t/p.dur),q=1-(1-k)**3;e.x=p.x0+(p.x-p.x0)*q;e.y=p.y0+(p.y-p.y0)*q;if(k===1&&p.once){e.pull=null;e.live=false;P.dirty=true}}
  moveBall(b,dt,s,part){
    // Pallina fulminea: più passi piccoli, così non salta i blocchetti
    if(b.fast>0&&!part){const x=b.x,y=b.y;for(let i=0;i<4;i++)this.moveBall(b,dt/4,s,true);if(Math.hypot(b.x-x,b.y-y)<60){b.px=x;b.py=y}return}
    b.px=b.x;b.py=b.y;
    if(b.hold>0){this.idle=0;if((b.hold-=dt)<=0){b.hold=0;if(s&&s.free)s.free(this,b)}return}
    b.t+=dt;b.air+=dt;P.physics.move(b,dt);this.push(b,this.time,dt);if(s&&s.fly)s.fly(this,b,dt);this.hop(b);
    for(const e of this.elements){
      if(e.gone||e.off||this.time-e.born<.3||!(b.pierce&&!(b.blade&&(e.type==='shard'||e.hp===Infinity))?P.physics.touch(b,e):P.physics.collide(b,e)))continue;
      if(this.time-e.last>.15){const alive=!e.dead;P.emit('hit',e);if(alive&&e.hp!==Infinity){this.style(b,e);this.score.hit();this.damage(e,1)}
        b.hx=b.x;b.hy=b.y;b.wall=false;b.air=0;b.free=true;
        if(s&&s.hit)s.hit(this,b,e,alive)}
      e.last=this.time;
    }
    b.slow=Math.hypot(b.vx,b.vy)<40?b.slow+dt:0;
    // Pallina incastrata: gira in tondo nello stesso punto senza colpire nulla di nuovo
    if(b.slow>.6){this.sweep();this.nudge(b);this.idle=0}
  }
  // Premi per i colpi difficili sulle arancioni, ognuno una volta per tiro
  style(b,e){
    if(!this.isGoal(e)||e.hp>1||b.pierce)return;
    const give=(k,label)=>{if(this.styles[k])return;this.styles[k]=true;const v=P.cfg.styleBonus[k];this.score.total+=v;this.score.stats.styles++;P.emit('style',e,label+' +'+v)};
    if(b.free&&b.wall)give('wall','Di sponda!');
    if(b.free&&Math.hypot(b.x-b.hx,b.y-b.hy)>P.cfg.styleLong)give('long','Tiro lungo!');
    if(b.free&&b.vy>0&&b.y>425&&b.air>.45)give('last','Sul filo!')}
  nudge(b){b.vx+=b.x<P.cfg.W/2?90:-90;b.vy-=120;b.slow=0}
  endShot(){
    if(this.power&&this.skill.end&&!this.finale&&!this.party)this.skill.end(this);
    this.sweep();this.flying=[];
    // Tiro a vuoto: testa o croce per riavere la pallina
    if(!this.shotHits&&!this.saved&&!this.finale&&!this.chaos){this.coin={t:0,win:Math.random()<.5,done:false};this.state='coin';P.emit('coin',this);return}
    this.settle();
  }
  // Palline guadagnate con i punti del tiro in corso
  shotScore(){return this.score.total-this.shotStart}
  earned(){if(this.chaos)return 0;const p=this.shotScore();return P.cfg.shotBalls.filter(v=>p>=v).length}
  settle(){
    this.score.endShot();this.clearSkill();this.coin=this.seen=this.picked=null;this.ready=false;this.choosing=0;
    const n=this.earned();if(n){this.balls+=n;this.score.stats.extra+=n;P.emit('extra',n,this.shotScore())}
    this.shotStart=this.score.total;
    if(this.skill.timed){this.clock+=this.dayTime()*this.pending/P.cfg.powerBalls;this.power=this.clock>0?1:0}
    else{if(this.power)this.power--;this.power+=this.pending}
    this.pending=0;if(!this.power){this.dropShards();if(this.skill.over)this.skill.over(this)}
    this.movePurple();this.state='aim';
    if(this.chaos){if(this.party){this.score.stats.party=this.party.total;this.state='won';P.emit('win',this);return}this.reshuffle()}
    if(!this.chaos&&!this.remaining()){const s=this.score;s.stats.party=this.party?this.party.total:0;s.stats.left=this.balls;
      if(this.boss){this.verdict={t:0,done:false,won:false};this.state='verdict';return}
      s.stats.bonus=this.balls*P.cfg.ballPrize;s.total+=s.stats.bonus;this.shotStart=s.total;this.state='won';P.emit('win',this)}
    else if(!this.balls){this.state='lost';P.emit('lose',this)}
    else if(this.power)this.prepare();
  }
  dropShards(){const t=e=>e.type==='shard';if(this.elements.some(t))this.elements=this.elements.filter(e=>!t(e))}
  // Punto libero in un'area: fra tanti a caso sceglie il primo con abbastanza spazio, contando anche chi si muove
  spot(r,x0,x1,y0,y1,taken=[]){
    const live=this.elements.filter(e=>!e.gone),T=[0,2,4,6,9,13,17];let best=null,room=-1e9;
    const pts=Array.from({length:70},()=>({x:x0+Math.random()*(x1-x0),y:y0+Math.random()*(y1-y0),d:1e9}));
    for(const q of taken)for(const p of pts)p.d=Math.min(p.d,Math.hypot(p.x-q.x,p.y-q.y)-q.r-20);
    for(const t of T)for(const e of live){const go=e.live&&!this.calm;if(!go&&t)continue;if(go)P.place(e,this.world+t);for(const p of pts)p.d=Math.min(p.d,P.physics.distance(e,p.x,p.y))}
    if(!this.calm)for(const e of live)if(e.live)P.place(e,this.world);
    for(const p of pts){if(p.d>=r+6)return p;if(p.d>room){room=p.d;best=p}}
    return best}
  dayTime(){return this.chaos?P.cfg.chaosSun:P.cfg.daylightTime}
  // ---- Infinity Chaos ----
  startChaos(){this.left=P.cfg.chaosTime;this.heat=0;this.running=this.lastBall=false;this.healed=this.grow=this.oranges=0;this.greenAt=-1e9;this.mapAt=0;this.maps=0;this.seed=Math.random()*1e9|0;this.fill()}
  // Numeri casuali legati alla partita: così la visione di Bartra prevede anche ciò che nascerà
  rnd(){let t=this.seed=this.seed+0x6D2B79F5|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
  // Nuova mappa: riempie una parte dei posti e distribuisce i tipi
  fill(){
    const n=this.level.elements.length,l=Array.from({length:n},(_,i)=>i);for(let i=n;i>1;){const j=this.rnd()*i--|0,v=l[i];l[i]=l[j];l[j]=v}
    // Il simbolo dell'infinito nasce completo
    const S=this.level.elements,T=l.filter(i=>S[i].track),rest=l.filter(i=>!S[i].track);l.length=0;l.push(...rest.slice(0,Math.floor(rest.length*.45)),...T,...rest.slice(Math.floor(rest.length*.45)));
    this.elements=l.slice(0,Math.min(P.cfg.chaosPegs,n-6)).map(i=>this.born(i,'normal'));let k=0;for(const t in P.cfg.chaosMix)for(let i=0;i<P.cfg.chaosMix[t];i++)this.paint(this.elements[k++],t);this.purple=null;this.rev++}
  born(i,type){const e=P.createElement({...this.level.elements[i],type},++this.rev);e.slot=i;if(e.live)P.place(e,this.world);return e}
  warm(e){if(e.type==='green')this.greenAt=this.time;if(this.isGoal(e)){this.oranges++;this.heat=Math.min(1,this.heat+P.cfg.chaosHeat)}}
  heal(){const v=Math.min(P.cfg.chaosHeal,P.cfg.chaosHealMax-this.healed);this.healed+=v;this.left+=v;return v}
  stir(dt){
    if(this.party)return;const C=P.cfg;
    if(this.running){const a=Math.ceil(this.left);this.left-=dt;this.heat*=1-C.chaosCool*dt;this.rate();const b=Math.ceil(this.left);if(b<a&&b>0&&b<=10)P.emit('tick',b);if(this.left<=0)return this.timeUp()}
    // Ciò che è stato colpito sparisce quasi subito e altrove nasce qualcosa di nuovo
    for(const e of this.elements)if(e.dead&&!e.gone&&this.time-e.deadAt>.45){this.remove(e);this.rev++}
    if(this.abyss)return;if((this.grow+=dt)<C.chaosSpawn||this.calm&&this.skill.balls)return;this.grow=0;
    if(this.elements.some(e=>e.gone))this.elements=this.elements.filter(e=>!e.gone);
    const n={},used=new Set();let alive=0;for(const e of this.elements){if(e.slot!==undefined)used.add(e.slot);if(!e.dead&&e.type!=='shard'&&e.type!=='angel'){alive++;n[e.type]=(n[e.type]||0)+1}}
    if(alive>=Math.min(C.chaosPegs,this.level.elements.length-6))return;
    const M=C.chaosMix,lack=t=>(n[t]||0)<M[t],q=this.rnd(),due=this.world-this.mapAt>C.chaosMap;
    const type=lack('green')&&!due&&this.time-this.greenAt>C.chaosGreen?'green':q<.5&&lack('target')?'target':q>.93&&lack('special')?'special':q>.87&&lack('explosive')?'explosive':q>.8&&lack('tough')?'tough':'normal';
    for(let k=0;k<12;k++){const i=this.rnd()*this.level.elements.length|0;if(used.has(i))continue;const e=this.born(i,type);
      if(this.flying.some(b=>!b.out&&Math.hypot(b.x-e.x,b.y-e.y)<60)||this.elements.some(o=>P.physics.distance(o,e.x,e.y)<(e.shape==='circle'?e.r:20)+3)||this.power&&this.gates&&this.gates.some(p=>Math.hypot(p.x-e.x,p.y-e.y)<C.portalR+12))continue;
      if(type==='green')this.greenAt=this.time;e.born=this.time;this.elements.push(e);P.emit('born',e);return}}
  // La mappa cambia fra un tiro e l'altro, mai durante un potere
  reshuffle(){
    if(this.power||this.world-this.mapAt<P.cfg.chaosMap||this.left<8)return;const l=this.level;this.mapAt=this.world;this.maps++;l.sky=l.skies[this.maps%5];l.elements=P.chaos.layout();this.fill();this.movePurple();P.emit('shuffle',this)}
  // Tempo finito: la pallina in volo cade nella grande festa. Se si stava mirando, resta un ultimo lancio
  timeUp(){this.left=0;this.running=false;if(this.state==='flying'){P.emit('timeup',false);this.power=0;this.startParty()}else{this.lastBall=true;this.choosing=0;P.emit('timeup',true)}}
  // Percorso previsto dal cannone: punti e rimbalzi, contando anche i blocchetti che si muovono
  foresee(steps,bounces){
    const b={},pts=[],hits=[],s=this.skill;this.reset(b);this.fresh(b);const last=new Map();
    for(let i=1;i<=steps;i++){
      const t=this.time+i*P.cfg.step,n=b.fast>0?4:1,dt=P.cfg.step/n;
      if(bounces&&!this.calm)for(const e of this.elements)if(e.live&&!e.gone)P.place(e,this.world+i*P.cfg.step);
      // Stessi passi del volo vero: 4 più piccoli quando la pallina è fulminea
      for(let k=0;k<n;k++){b.t+=dt;P.physics.move(b,dt);this.push(b,t,dt);if(s.fly)s.fly(this,b,dt);this.ghost=true;this.hop(b);this.ghost=false;
        if(bounces)for(const e of this.elements){if(e.gone||e.off)continue;
          if(b.pierce?P.physics.touch(b,e):P.physics.collide(b,e)){if(t-(last.has(e)?last.get(e):-1)>.15)hits.push(b.x,b.y);last.set(e,t);b.free=true}}}
      if(i%4===0)pts.push(b.x,b.y);if(b.y>P.cfg.H||bounces&&hits.length/2>=bounces)break}
    if(bounces&&!this.calm)for(const e of this.elements)if(e.live&&!e.gone)P.place(e,this.world);
    return{pts,hits}}
  // Vision: il tiro viene giocato per intero su una copia della partita, senza toccare quella vera.
  // Durante la visione il tempo è fermo: confermando, il tiro vero segue esattamente lo stesso percorso
  foretell(angle=this.angle){
    const s=Object.assign(Object.create(P.Game.prototype),this),k=this.score;s.elements=this.elements.map(e=>({...e}));s.purple=this.purple&&s.elements[this.elements.indexOf(this.purple)];
    s.ball={...this.ball};s.flying=[];s.state='aim';s.seek=null;s.angle=angle;s.manual=false;s.target={...this.target};s.score=Object.assign(P.createScore(),k,{stats:{...k.stats}});s.endShot=()=>{s.state='done'};
    const pts=[],hits=[],left=new Set(s.elements.filter(e=>!e.dead));P.mute=true;
    try{s.launch();for(let i=0;i<4800&&s.state==='flying'&&!s.finale&&!s.party;i++){s.update(P.cfg.step);if(this.chaos)for(const e of s.elements)if(!e.dead)left.add(e);if(i%2===0&&!s.ball.out)pts.push(s.ball.x,s.ball.y);for(const e of left)if(e.dead){left.delete(e);hits.push({x:e.x,y:e.y,type:e.type,live:e.live,i:pts.length/2})}}}finally{P.mute=false}
    return{t:0,no:false,angle,pts,hits,orange:hits.filter(h=>this.level.objective.clear.includes(h.type)).length,keys:hits.filter(h=>h.type==='key').length,score:s.score.total-k.total,saved:s.saved,win:!!s.finale}}
  // Quanto vale un tiro: prima le arancioni, poi i punti. In Infinity Chaos contano solo i punti.
  // Con un boss ancora forte si evita di finire le arancioni: chiuderebbe la partita persa
  worth(s){
    if(this.chaos)return s.score;if(this.boss&&s.win&&this.bossHp()-s.score-2500-(this.balls-1)*P.cfg.ballPrize>0)return s.score-1e6;
    return(s.win?1e6:0)+(s.orange+s.keys)*1000+s.score+(s.saved?400:0)}
  // Bartra: prova molti tiri, pochi per fotogramma, finché ne ha abbastanza o il tempo scade
  think(ms){
    const k=this.seek,C=P.cfg;if(this.state!=='seek')return;const end=Date.now()+ms;
    while(k.i<C.visionTries&&(k.t<C.visionMax||k.i<8)){const s=this.foretell(Math.PI/2+(this.swing()-.03)*(2*((k.i++*.618034+.31)%1)-1)),v=this.worth(s);k.last=s;if(!k.best||v>k.v){k.best=s;k.v=v}if(Date.now()>=end)return}
    if(k.t>=C.visionMin){this.seen=k.best;this.angle=k.best.angle;this.seek=null;this.state='vision';P.emit('vision',this)}}
  confirm(){if(this.state==='vision'){this.state='aim';this.launch()}}
  refuse(){if(this.state==='vision'){this.state='aim';this.seen.no=true;this.aim(this.target.x,this.target.y);P.emit('refuse',this)}}
  // Mind Control: blocchetto più vicino al punto indicato
  under(x,y){let m=null,d=26;for(const e of this.elements)if(!e.dead&&!e.gone&&!e.seal&&e.type!=='key'){const k=P.physics.distance(e,x,y);if(k<d){d=k;m=e}}return m}
  // Il primo tocco sceglie, il secondo scambia. Si scambiano i tipi e non le posizioni: così anche chi si muove o ha un'altra forma resta al suo posto
  choose(x,y){
    if(!this.choosing)return;const e=this.under(x,y);if(!e)return;const a=this.picked;
    if(a===e){this.picked=null;return}if(!a||a.type===e.type&&a.hp===e.hp){this.picked=e;P.emit('picked',e);return}
    for(const k of['type','color','score','hp']){const v=a[k];a[k]=e[k];e[k]=v}
    if(this.purple===a)this.purple=e;else if(this.purple===e)this.purple=a;
    this.picked=null;this.choosing--;this.trade={a,b:e,t:0};P.emit('trade',a,e)}
  skip(){this.choosing=0;this.picked=null}
};

// Regole di gioco, senza DOM: stati aim, flying, won, lost
P.Game=class{
  constructor(level,skill='counter'){
    this.skill=P.skills[skill];this.skillId=skill;this.clock=0;
    this.level=level;this.start=level.arena.start;this.balls=level.balls;this.score=P.createScore();
    this.elements=level.elements.map(P.createElement);this.state='aim';this.time=0;this.angle=Math.PI/2;
    // Tipi sparsi a caso: ogni partita è diversa
    for(const type in level.random||{})for(let i=0;i<level.random[type];i++)this.paint(this.pick(),type);
    this.ball={x:0,y:0,vx:0,vy:0,r:P.cfg.ballR};this.flying=[];this.target={x:P.cfg.W/2,y:0};this.clearSkill();
    this.total=this.elements.filter(e=>this.isGoal(e)).length;
    this.power=0;this.pending=0;this.streak=0;this.finale=null;this.party=null;this.manual=false;this.coin=null;this.shotStart=0;this.extra=0;this.purple=null;this.bx=P.cfg.W/2;
    for(let i=0;i<2;i++)this.paint(this.pick(),'green');this.movePurple();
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
  // Dati della pallina all'inizio di ogni tiro
  fresh(b){b.r=P.cfg.ballR;b.heavy=1;b.slow=b.t=b.hold=b.air=0;b.out=b.pierce=b.wall=b.free=b.copy=b.fire=false;b.hx=b.x;b.hy=b.y;b.px=b.x;b.py=b.y;if(this.power&&this.skill.start)this.skill.start(this,b)}
  clearSkill(){this.hands=null;this.thrown=[];this.charges=[];this.bolt=null;this.pillow=null;this.caught=0;this.guard=0;this.guarding=false;this.used=false;this.lance=this.sun=null;this.frozen=0}
  pick(){const l=this.elements.filter(e=>e.type==='normal'&&!e.dead);return l[Math.random()*l.length|0]}
  paint(e,type){if(!e)return;const t=P.types[type];e.type=type;e.color=t.color;e.score=t.score;e.hp=t.hp}
  // Una sola sfera viola: a ogni tiro si sposta su una sfera blu a caso
  movePurple(){const old=this.purple,next=this.pick();if(!next)return;if(old&&!old.dead)this.paint(old,'normal');this.purple=next;this.paint(next,'purple')}
  progress(){return 1-this.remaining()/this.total}
  isGoal(e){return this.level.objective.clear.includes(e.type)}
  remaining(){let n=0;for(const e of this.elements)if(!e.dead&&this.isGoal(e))n++;return n}
  aim(x,y){this.target.x=x;this.target.y=y;if(this.state!=='aim')return;
    const a=Math.atan2(y-this.start.y,x-this.start.x);
    this.angle=a<-Math.PI/2?Math.PI-.15:Math.max(.15,Math.min(Math.PI-.15,a))}
  // Direzione scelta mentre la pallina è bloccata in aria
  turn(){return Math.atan2(this.target.y-this.ball.y,this.target.x-this.ball.x)}
  reset(b){const s=P.cfg.launchSpeed;b.x=this.start.x;b.y=this.start.y;b.vx=Math.cos(this.angle)*s;b.vy=Math.sin(this.angle)*s}
  launch(){
    if(this.state!=='aim'||this.balls<1)return;
    const b=this.ball;this.balls--;this.score.stats.shots++;this.clearSkill();this.reset(b);this.fresh(b);this.flying=[b];
    this.shotStart=this.score.total;this.shotHits=0;this.saved=false;this.styles={};if(this.power){this.streak++;this.prepare()}else this.streak=0;
    this.state='flying';this.flight=this.idle=0;if(this.power&&this.skill.launch)this.skill.launch(this);P.emit('launch',this);
  }
  // Vento del livello al tempo t: spinge la pallina di lato e cambia verso con calma
  wind(t){const w=this.level.wind;return w&&!this.party?w.force*Math.sin(2*Math.PI*t/w.period):0}
  // Tocco durante il volo: serve solo ad alcuni poteri
  tap(){if(this.state==='flying'&&this.power&&this.skill.tap)this.skill.tap(this)}
  // Preparazione visibile già mentre si mira (es. blocchetti congelati), una volta per tiro
  prepare(){if(!this.ready&&this.skill.ready){this.ready=true;this.skill.ready(this)}}
  // Il potere parte dal tiro successivo e dura 3 palline; i verdi si sommano
  activatePower(){this.pending+=P.cfg.powerBalls;P.emit('power',this)}
  // Danno n a tutto ciò che sta entro R da (x,y)
  blast(x,y,R,n,skip){for(const e of this.elements)if(e!==skip&&!e.dead&&P.physics.distance(e,x,y)<=R)this.damage(e,n)}
  damage(e,n){
    if(e.dead||e.hp===Infinity)return;
    e.hp-=n;this.idle=0;this.shotHits++;if(e.hp>0)return;
    e.dead=true;e.deadAt=this.time;this.score.stats.destroyed++;
    const q=this.progress();this.score.meter=q>=.88?10:q>=.72?5:q>=.6?3:q>=.4?2:1;const v=this.score.add(e.score);
    const t=P.types[e.type];if(t.onDestroy)t.onDestroy(this,e);
    P.emit('destroy',e,v);
    if(!this.finale&&this.isGoal(e)&&!this.remaining()){this.finale=e;P.emit('finale',e)}
  }
  remove(e){e.gone=true;P.emit('clear',e)}
  sweep(){for(const e of this.elements)if(e.dead&&!e.gone)this.remove(e)}
  update(dt){
    if(this.state==='won'||this.state==='lost')return;
    this.time+=dt;this.drift=(this.drift||0)+this.wind(this.time)*dt*2.2;this.bx=P.cfg.W/2+(P.cfg.W/2-125)*Math.sin(this.time*1.3);
    for(const e of this.elements)if(e.live&&!e.gone)P.place(e,this.time);
    if(this.state==='verdict')return this.judge(dt);
    if(this.state==='coin'){const k=this.coin;k.t+=dt;if(!k.done&&k.t>P.cfg.coinTime*.65){k.done=true;if(k.win)this.balls++;P.emit('coinEnd',k)}if(k.t>P.cfg.coinTime)this.settle();return}
    // Poteri a tempo: l'orologio corre anche mentre si mira
    if(this.clock>0&&this.power&&!this.finale){this.clock=Math.max(0,this.clock-dt);if(!this.clock&&this.state==='aim')this.power=0}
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
      else if(!this.finale&&b.vy>0&&b.y>=520&&b.y<545&&Math.abs(b.x-this.bx)<45){b.out=true;if(!b.copy){this.saved=true;this.balls++;P.emit('catch',this)}}
      else if(b.y>P.cfg.H+b.r||this.flight>35)b.out=true}
    if(!this.flying.every(b=>b.out)||this.lance||this.sun||this.thrown.length||s&&s.busy&&s.busy(this))return;
    // Presa l'ultima arancione si passa alla festa; con manual decide la schermata quando farla partire
    if(this.finale&&!this.party){if(!this.manual)this.startParty()}
    else if(!this.party||(this.party.end+=dt)>1.8)this.endShot();
  }
  // Grande festa del regno: le palline ancora in volo cadono nei calici. Se non ce ne sono, ne parte una d'onore
  startParty(){
    if(this.party)return;this.party={end:0,cups:[],total:0};this.lance=this.sun=this.bolt=this.pillow=this.hands=null;this.charges=[];this.dropBarriers();this.thrown=[];this.frozen=0;this.guard=0;this.flight=this.idle=0;
    if(this.flying.every(b=>b.out)){const b=this.ball,a=this.angle;this.angle=.5+Math.random()*2.14;this.reset(b);this.angle=a;b.out=false;b.copy=false;b.px=b.x;b.py=b.y;b.t=b.air=b.slow=0;this.flying=[b]}
    for(const b of this.flying){b.r=P.cfg.ballR;b.heavy=1;b.pierce=false;b.hold=0}P.emit('party',this)}
  allClear(){return this.elements.every(e=>e.dead||e.hp===Infinity)}
  // Arena svuotata del tutto: ogni calice vale quanto quello centrale
  cupValue(i){return this.allClear()?Math.max(...P.cfg.cups):P.cfg.cups[i]}
  pour(b){const E=P.cfg.cupEdges;let i=0;while(i<6&&b.x>=E[i+1])i++;const v=this.cupValue(i),p=this.party;b.out=true;p.end=0;p.cups.push(i);p.total+=v;
    this.score.total+=v;this.shotStart+=v;P.emit('cup',i,v)}
  moveBall(b,dt,s){
    b.px=b.x;b.py=b.y;
    if(b.hold>0){this.idle=0;if((b.hold-=dt)<=0){b.hold=0;if(s&&s.free)s.free(this,b)}return}
    b.t+=dt;b.air+=dt;P.physics.move(b,dt);b.vx+=this.wind(this.time)*dt;if(s&&s.fly)s.fly(this,b,dt);
    for(const e of this.elements){
      if(e.gone||e.off||!(b.pierce?P.physics.touch(b,e):P.physics.collide(b,e)))continue;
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
    if(this.power&&this.skill.end&&!this.finale)this.skill.end(this);
    this.sweep();this.flying=[];
    // Tiro a vuoto: testa o croce per riavere la pallina
    if(!this.shotHits&&!this.saved&&!this.finale){this.coin={t:0,win:Math.random()<.5,done:false};this.state='coin';P.emit('coin',this);return}
    this.settle();
  }
  // Palline guadagnate con i punti del tiro in corso
  shotScore(){return this.score.total-this.shotStart}
  earned(){const p=this.shotScore();return P.cfg.shotBalls.filter(v=>p>=v).length}
  settle(){
    this.score.endShot();this.clearSkill();this.coin=null;this.ready=false;
    const n=this.earned();if(n){this.balls+=n;this.score.stats.extra+=n;P.emit('extra',n,this.shotScore())}
    this.shotStart=this.score.total;
    if(this.skill.timed){this.clock+=P.cfg.daylightTime*this.pending/P.cfg.powerBalls;this.power=this.clock>0?1:0}
    else{if(this.power)this.power--;this.power+=this.pending}
    this.pending=0;if(!this.power)this.dropBarriers();
    this.movePurple();this.state='aim';
    if(!this.remaining()){const s=this.score;s.stats.party=this.party?this.party.total:0;s.stats.left=this.balls;
      if(this.boss){this.verdict={t:0,done:false,won:false};this.state='verdict';return}
      s.stats.bonus=this.balls*P.cfg.ballPrize;s.total+=s.stats.bonus;this.shotStart=s.total;this.state='won';P.emit('win',this)}
    else if(!this.balls){this.state='lost';P.emit('lose',this)}
    else if(this.power)this.prepare();
  }
  dropBarriers(){if(this.elements.some(e=>e.type==='barrier'))this.elements=this.elements.filter(e=>e.type!=='barrier')}
  // Punto libero in un'area: fra tanti a caso sceglie il primo con abbastanza spazio, contando anche chi si muove
  spot(r,x0,x1,y0,y1,taken=[]){
    const live=this.elements.filter(e=>!e.gone),T=[0,2,4,6,9,13,17];let best=null,room=-1e9;
    const pts=Array.from({length:70},()=>({x:x0+Math.random()*(x1-x0),y:y0+Math.random()*(y1-y0),d:1e9}));
    for(const q of taken)for(const p of pts)p.d=Math.min(p.d,Math.hypot(p.x-q.x,p.y-q.y)-q.r-20);
    for(const t of T)for(const e of live){if(!e.live&&t)continue;if(e.live)P.place(e,this.time+t);for(const p of pts)p.d=Math.min(p.d,P.physics.distance(e,p.x,p.y))}
    for(const e of live)if(e.live)P.place(e,this.time);
    for(const p of pts){if(p.d>=r+6)return p;if(p.d>room){room=p.d;best=p}}
    return best}
  // Percorso previsto dal cannone: punti e rimbalzi, contando anche i blocchetti che si muovono
  foresee(steps,bounces){
    const b={},pts=[],hits=[],s=this.skill;this.reset(b);this.fresh(b);const last=new Map();
    for(let i=1;i<=steps;i++){
      const t=this.time+i*P.cfg.step;b.t+=P.cfg.step;P.physics.move(b,P.cfg.step);b.vx+=this.wind(t)*P.cfg.step;if(s.fly)s.fly(this,b,P.cfg.step);
      if(bounces)for(const e of this.elements){if(e.gone)continue;if(e.live)P.place(e,t);if(e.off)continue;
        if(P.physics.collide(b,e)){if(t-(last.has(e)?last.get(e):-1)>.15)hits.push(b.x,b.y);last.set(e,t);b.free=true}}
      if(i%4===0)pts.push(b.x,b.y);if(b.y>P.cfg.H||bounces&&hits.length/2>=bounces)break}
    if(bounces)for(const e of this.elements)if(e.live&&!e.gone)P.place(e,this.time);
    return{pts,hits}}
};

// Input, ciclo a timestep fisso e disegno della schermata (1672x941)
(()=>{
  const cv=P.ui.$('cv'),c=cv.getContext('2d'),C=P.cfg,ghost={r:C.ballR},OX=140,OY=50,K=1.611;
  let game=null,index=0,paused=true,prev=0,acc=0,down=false,ended=false,hero=P.characters[0];
  const body=document.body,fire=P.ui.$('fire');
  let touch=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches,hinted=false;
  try{hinted=!!localStorage.getItem('sds-peg-hint');C.fast=localStorage.getItem('sds-peg-x2')==='1';const o=JSON.parse(localStorage.getItem('sds-peg-opt'))||{};for(const k of['sound','music','effects'])if(k in o)C[k]=!!o[k];if(o.vol>0&&o.vol<5)P.music.step=o.vol|0}catch(e){}
  // La musica parte al primo tocco e tace quando la pagina non si vede
  for(const k of['click','touchend','keydown'])document.addEventListener(k,()=>{if(!P.music.now&&C.music){P.audio.unlock();P.music.play(tune)}});
  document.addEventListener('visibilitychange',()=>{const x=P.audio.ctx;if(x)document.hidden?x.suspend():x.resume()});
  const ask=P.ui.$('choice'),speed=P.ui.$('speed');let slide=false,asked='';
  const portrait=()=>innerHeight>innerWidth,turned=()=>body.classList.contains('turned')&&portrait();
  // In verticale su un telefono la partita aspetta che lo si giri
  const waiting=()=>touch&&portrait()&&!turned();
  function mode(){asked='-';ask.hidden=true;body.classList.toggle('playing',!!game&&!paused);body.classList.toggle('touch',touch)}
  // Dove il browser lo permette (Android) passa a schermo intero e blocca l'orizzontale
  function landscape(){
    if(!touch)return;const d=document.documentElement;
    try{const f=d.requestFullscreen&&!document.fullscreenElement?d.requestFullscreen():Promise.resolve();
      Promise.resolve(f).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
  function play(i,k){
    if(k)hero=P.characters.find(h=>h.id===k);index=i;game=new P.Game(i<0?P.chaos.level():P.levels[i],hero.skill);game.manual=true;backdrop(game.level);game.record=game.chaos?(v=>v?{score:v,hero:hero.id}:null)(P.records.chaos()[hero.id]):P.records.get(game.level.number);
    P.mascotGame(game);P.dirty=true;paused=ended=false;acc=0;fin=null;z=1;bannerT=0;look();P.fx.pool.forEach(p=>p.life=0);P.fx.rings.length=P.fx.burns.length=0;P.ui.hide();landscape();
    if(game.chaos){soon();say('Infinity Chaos<small>3 minuti per fare più punti che puoi<br>Il tempo parte al primo lancio</small>','two',3)}
    // Dalla fase 6 il titolo del livello spiega anche le sue regole speciali (due al massimo)
    {const l=game.level,E=l.elements,T=[[E.some(e=>e.key),'Rompi la chiave per aprire i sigilli dello stesso colore'],[l.wells&&l.wells.some(w=>w.f>0||w.period),'Le stelle viola attirano la pallina'],[l.wells&&l.wells.some(w=>w.f<0||w.period),'Le stelle dorate la respingono'],[l.doors,'Entri in un portale, esci dall\'altro'],[E.some(e=>e.type==='bumper'),'I funghi lanciano via la pallina'],[l.wind,'Attento al vento!']].filter(t=>t[0]);
      if(!l.event&&!game.boss&&!game.chaos&&P.phase(l)>5)say(l.name+'<small>'+T.slice(0,2).map(t=>t[1]).join('<br>')+'</small>',T.length>1?'two':'mid',2.6);else if(l.wind)P.fx.text(C.W/2,175,'Attento al vento!',2.6)}
    if(game.level.event&&!game.boss)say(game.level.name+'<small>Stage '+P.tag(game.level)+' · '+game.level.level+'</small>','mid',2);
    if(game.boss)say(game.boss.name+'<small>Prendi tutte le arancioni<br>e azzera la sua vita</small>','two',3.4);
    if(touch&&!hinted){hinted=true;try{localStorage.setItem('sds-peg-hint','1')}catch(e){}P.fx.text(C.W/2,330,'Trascina per mirare, poi tocca Lancia',5)}}
  let tune='menu';
  const save=()=>{try{localStorage.setItem('sds-peg-opt',JSON.stringify({sound:C.sound,music:C.music,effects:C.effects,vol:P.music.step}))}catch(e){}};
  function act(a){
    P.audio.unlock();const[n,v,k]=a.split(':');
    if(n==='chars')tune=P.levels[+v]&&P.levels[+v].event?'eventi':'menu';else if(n==='events'||n==='event')tune='eventi';else if(/^(menu|levels|fav|setfav|skins)$/.test(n))tune='menu';
    if(n==='play')play(+v,k);else if(n==='chars'){const H=P.eventHero(P.levels[+v]);if(H)play(+v,H);else P.ui.chars(+v,k||P.favorite.get().id)}else if(n==='pick')P.ui.pick(v==='fav'?v:+v,k);else if(n==='retry')play(index);
    else if(n==='levels')P.ui.select(v===undefined?P.phase(P.levels[Math.max(0,P.records.next())]):+v);
    else if(n==='events'){game=null;P.ui.events()}else if(n==='event'){game=null;P.ui.event(v,k)}else if(n==='page')P.ui.page(+v);
    else if(n==='vol'){C.music=true;P.ui.toggle('music');P.music.softer();P.ui.volume();save()}
    else if(n==='skins')P.ui.room==='zefiro'?P.ui.closet():P.ui.skins(v);else if(n==='room'){P.ui.room=v;v==='zefiro'?P.ui.closet():P.ui.skins()}else if(n==='closet')P.ui.closet(v);else if(n==='wear')P.ui.dress(v,k);else if(n==='skintab')P.ui.skins(v);else if(n==='skin')P.ui.skins(P.ui.tab,v);
    else if(n==='fav')P.ui.chars('fav',P.favorite.get().id);
    else if(n==='setfav'){P.favorite.set(v);P.ui.menu()}
    else if(n==='wipe')P.ui.wipe();
    else if(n==='turn'){body.classList.add('turned');resize()}
    else if(n==='menu'){game=null;paused=true;P.ui.menu()}
    else if(n==='pause'){if(game&&!ended){paused=true;P.ui.pause(game)}}
    else if(n==='resume'){paused=false;P.ui.hide()}
    else if(n==='yes'){if(game&&!paused)game.confirm()}
    else if(n==='no'){if(game&&!paused)game.choosing?game.skip():game.refuse()}
    else if(n==='fast'){C.fast=!C.fast;try{localStorage.setItem('sds-peg-x2',C.fast?'1':'0')}catch(e){}pace()}
    else{C[n]=!C[n];P.ui.toggle(n);save()}
    if(game)tune=game.chaos?'chaos':game.level.event?'eventi':'livelli';P.music.duck(!!game&&paused&&!ended);P.music.play(tune);mode()}
  // Velocità doppia: vale mentre la pallina vola, non mentre si mira
  function pace(){speed.textContent=C.fast?'x2':'x1';speed.setAttribute('aria-pressed',C.fast)}
  // Domanda in fondo al campo: scelta dei blocchetti da scambiare, oppure esito della visione
  function choice(g){
    const s=g.seen,v=g.state==='vision',w=g.state==='seek',done=v&&s.t*300>=s.pts.length/2,k=paused?'':w?'w':v?'v'+done:g.choosing&&g.state==='aim'?'c'+!!g.picked+g.choosing:'';if(k===asked)return;asked=k;ask.hidden=!k;if(!k)return;
    const b=(t,a,c='')=>`<button class="btn small ${c}" data-act="${a}"><span>${t}</span></button>`;
    ask.innerHTML=w?'<p class="wait"><b>Bartra guarda il futuro…</b></p>':v?`<p>${done?(s.win&&!g.boss?'<b>Prende l’ultima arancione!</b>':`<b>${s.hits.length} ${s.hits.length===1?'blocchetto':'blocchetti'}, ${s.orange} ${s.orange===1?'arancione':'arancioni'}</b> +${pts(s.score)} punti, ${s.saved?'finisce nel cestino':g.chaos?'niente cestino':'pallina persa'}`):'<b>Ecco il tiro migliore</b>'}</p>${b('Conferma','yes','main')}${b('Miro io','no')}`
      :`<p><b>Scambio ${C.swapCount-g.choosing+1} di ${C.swapCount}</b> ${g.picked?'Ora scegli con chi scambiarlo':'Scegli un blocchetto'}</p>${b('Salta','no')}`}
  // Lancio, oppure tocco in volo per i poteri che lo usano. Durante il finale lo accorcia
  function shoot(){
    if(!game||paused||waiting())return;P.audio.unlock();
    if(fin)fin.t=Math.max(fin.t,4.6);else if(game.state==='vision')game.confirm();else if(game.choosing)game.skip();else if(game.state==='flying')game.tap();else game.launch()}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){b.blur();act(b.dataset.act)}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&game&&!ended)act(paused?'resume':'pause');
    if(e.key===' '&&game&&!paused){e.preventDefault();if(!e.repeat)shoot()}
    if((e.key==='x'||e.key==='X')&&game&&!paused&&!e.repeat)act('fast')});
  // Il bordo bianco che segue la tastiera compare solo se la si usa davvero
  document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key.startsWith('Arrow'))body.classList.add('keys')});
  document.addEventListener('pointerdown',()=>body.classList.remove('keys'),true);
  // Scelta dell'eroe: si cambia pagina scorrendo col dito o con le frecce
  const pages=()=>{const p=document.querySelector('#screen:not([hidden]) .pages');return p&&+p.dataset.page};
  document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList)return;if(t.classList.contains('roster'))P.ui.bar();if(!t.classList.contains('track'))return;const n=Math.round(t.scrollLeft/t.clientWidth)+1;if(n!==pages())P.ui.turn(n)},{capture:true,passive:true});
  document.addEventListener('keydown',e=>{if(pages()&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();P.ui.page(e.key==='ArrowRight'?2:1)}});
  // La barra si può anche trascinare
  let bar=null;const drag=e=>{const r=bar.getBoundingClientRect();P.ui.bar((e.clientY-r.top)/r.height)};
  document.addEventListener('pointerdown',e=>{bar=e.target.closest&&e.target.closest('.bar');if(bar){e.preventDefault();drag(e)}});
  document.addEventListener('pointermove',e=>{if(bar)drag(e)});for(const t of['pointerup','pointercancel'])document.addEventListener(t,()=>bar=null);
  addEventListener('resize',()=>P.ui.bar());
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)act('pause')});
  function point(e){const r=hud.getBoundingClientRect();
    if(turned())return[(e.clientY-r.top)*1672/r.height,(r.right-e.clientX)*941/r.width];
    return[(e.clientX-r.left)*1672/r.width,(e.clientY-r.top)*941/r.height]}
  const finger=e=>e.pointerType==='touch',wings=()=>game.power&&game.skill.slide?game.skill:null;
  function aim(e){if(!game||paused)return;const[px,py]=point(e),x=(px-OX)/K,y=(py-OY)/K;if(slide)wings()&&game.state==='aim'?wings().slide(game,x,y):slide=false;else game.aim(x,y)}
  cv.addEventListener('pointerdown',e=>{if(finger(e)!==touch){touch=finger(e);mode()}if(!game||paused)return;const[x,y]=point(e);
    if(Math.hypot(x-73,y-864)<(touch?85:66))return act('pause');
    slide=!!wings()&&wings().grabs(game,(x-OX)/K,(y-OY)/K,touch?46:32);down=true;cv.setPointerCapture(e.pointerId);aim(e)});
  cv.addEventListener('pointermove',e=>{if(!finger(e)||down)aim(e)});
  // Con il mouse si lancia al clic; con il dito si mira soltanto e si lancia con il pulsante
  cv.addEventListener('pointerup',e=>{if(down&&game&&!paused){aim(e);
    if(slide){const w=wings();if(w&&w.release&&w.release(game)&&!finger(e))shoot()}else if(game.choosing&&game.state==='aim')game.choose(game.target.x,game.target.y);else if(!finger(e)&&game.state!=='vision'&&game.state!=='seek')shoot()}down=slide=false});
  cv.addEventListener('pointercancel',()=>down=slide=false);
  fire.addEventListener('pointerdown',e=>{e.preventDefault();shoot()});
  function fireLabel(g){
    const live=g.state==='flying'&&g.power&&g.skill.tap&&!g.finale&&(!g.used||g.frozen>0),t=g.state==='vision'?'Conferma':g.state==='aim'?(g.choosing?'Salta':'Lancia'):live?(g.skill.tapLabel||(g.frozen>0?'Riparti':'Ferma')):'Lancia',off=g.state!=='aim'&&g.state!=='vision'&&!live;
    if(fire.textContent!==t){fire.textContent=t;fire.style.fontSize=t.length>7?'14px':''}if(fire.disabled!==off)fire.disabled=off}

  // Tre livelli: sfondo con le sfere, parti in movimento, cornice con le scritte. Il primo e il terzo si ridisegnano solo
  // quando cambiano, a ogni fotogramma si ridisegna soltanto ciò che si muove
  const pegs=P.ui.$('pegs'),pc=pegs.getContext('2d'),hud=P.ui.$('hud'),hc=hud.getContext('2d');
  let S=1,pegKey='',hudKey='',pbx=0;
  function resize(){
    const w=hud.offsetWidth||1672;P.compact=w<900;S=Math.max(.5,Math.min(2,w*(window.devicePixelRatio||1)/1672));P.px=S*K;
    for(const k of[cv,pegs,hud]){k.width=Math.round(1672*S);k.height=Math.round(941*S)}P.dirty=true}
  addEventListener('resize',resize);
  if(document.fonts)Promise.all([document.fonts.load('800 20px "Fira Sans Condensed"'),document.fonts.ready]).then(()=>P.dirty=true);

  function circle(x,y,r,fill,k){k=k||c;k.beginPath();k.arc(x,y,r,0,7);k.fillStyle=fill;k.fill()}
  // Sfondo e cornice, già ridotti alla misura dello schermo: si fondono con i livelli fermi,
  // così il browser deve sovrapporre solo tre immagini a ogni fotogramma
  const still={};
  const SKY=['','background.jpg','background-2.webp','background-3.webp','background-4.webp','background-5.webp','background-6.webp','background-7.webp','background-8.webp','background-9.webp','background-10.webp'];
  function load(n,f){const i=new Image();still[n]={i,c:null};i.onload=()=>{still[n].c=null;P.dirty=true};i.src='assets/ui/'+f}
  load('frame','frame.webp');
  // Il cielo di ogni fase si carica la prima volta che serve; se ne tiene pronto uno solo alla volta
  let sky='';function backdrop(l){const p=l.event?l.sky:P.phase(l),n='bg'+p;if(!still[n])load(n,l.event?'../eventi/'+l.sky+'.webp':SKY[p]||SKY[1]);if(sky&&sky!==n&&still[sky])still[sky].c=null;sky=n}
  function paint(k,n){const o=still[n];if(!o.i.width)return;
    if(!o.c||o.c.width!==hud.width){o.c=document.createElement('canvas');o.c.width=hud.width;o.c.height=hud.height;const x=o.c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(o.i,0,0,hud.width,hud.height)}
    k.drawImage(o.c,0,0,1672,941)}
  function clear(k){k.setTransform(S,0,0,S,0,0);k.clearRect(0,0,1672,941)}
  function field(k){k.translate(OX,OY);k.scale(K,K)}
  // Pochi punti di mira, dal cannone o dalla pallina bloccata in aria
  function trajectory(){
    const s=game.skill;if(game.power&&s.guide&&!game.frozen){P.theme.guide(c,game,game.foresee(s.guide[0],s.guide[1]==='bounces'?C.guideBounces:s.guide[1]));return}
    if(game.frozen){const b=game.ball,a=game.turn();ghost.x=b.x;ghost.y=b.y;ghost.vx=Math.cos(a)*C.launchSpeed;ghost.vy=Math.sin(a)*C.launchSpeed}else game.reset(ghost);ghost.door=-1;ghost.hops=ghost.boing=0;game.ghost=true;
    for(let i=1;i<30;i++){P.physics.move(ghost,C.step);game.push(ghost,game.time+i*C.step,C.step);game.hop(ghost);if(i%5===0){circle(ghost.x,ghost.y,3.4,'#0a1230');circle(ghost.x,ghost.y,2.4,'#fff')}}game.ghost=false;
  }
  const moving=e=>e.live;
  function draw(){
    const g=game,dawn=g.skill.timed&&g.power&&!g.party;let k=(dawn?'sole':'')+g.rev;for(const e of g.elements)if(!moving(e))k+=e.gone?'-':e.dead?'x':e.type[0]+e.type[1]+(e.hp>1?e.hp:'')+(e.off?'o':'')+(e.seal||'');
    if(P.dirty||k!==pegKey){pegKey=k;clear(pc);paint(pc,sky);pc.save();field(pc);if(dawn)P.theme.dawn(pc);for(const e of g.elements)if(!e.gone&&!moving(e))P.theme.element(pc,e);pc.restore()}
    k=[g.score.total,g.score.multiplier(),g.balls,g.power,g.pending,g.shotScore(),g.progress(),g.level.number,hero.id,P.compact,P.skins.pick.ball,Math.ceil(g.clock),Math.ceil(g.left||0),Math.ceil((g.flash||0)*12)].join();
    if(P.dirty||k!==hudKey){hudKey=k;clear(hc);paint(hc,'frame');P.theme.overlay(hc,g,hero)}
    P.dirty=false;
    clear(c);c.save();field(c);const f=acc/C.step;
    P.theme.abyss(c,g);if(g.level.wind&&!g.party&&!g.abyss)P.theme.wind(c,g);if(!g.party&&!g.abyss){if(g.level.wells)P.theme.stars(c,g);if(g.level.doors)P.theme.doors(c,g);P.theme.keys(c,g)}if(g.chaos)P.theme.loop(c,g);
    for(const e of g.elements)if(!e.gone&&moving(e))P.theme.element(c,e);
    const cup=g.party?1:fin?Math.max(0,Math.min(1,(fin.t-2.7)/.8)):0,sink=g.party?1:fin?Math.min(1,fin.t/2):0;
    if(sink<1){c.save();c.translate(0,60*sink);P.theme.basket(c,pbx+(g.bx-pbx)*f,g);c.restore()}
    if(cup)P.theme.feast(c,g,cup);P.theme.skill(c,g);P.theme.extras(c,g);
    if(g.state==='aim'&&!g.choosing||g.frozen)trajectory();
    for(const b of g.flying)if(!b.out&&!b.fast&&!b.blade){if(b.copy)c.globalAlpha=.75;const X=b.px+(b.x-b.px)*f,Y=b.py+(b.y-b.py)*f;if(!g.power&&!b.fire||g.party)P.theme.skin(c,b,X,Y,b.r);else if(!P.theme.special(c,g,b,X,Y))P.theme.ball(c,X,Y,b.r,g.power?hero.color:'',b.fire,g.time);c.globalAlpha=1}
    c.restore();P.theme.cannon(c,g);c.save();field(c);P.theme.burns(c);P.fx.draw(c);if(g.state==='coin')P.theme.coin(c,g);c.restore();
  }
  // Zoom e rallentatore: quando la pallina sta per prendere l'ultima arancione, e poi nel finale
  const stage=P.ui.$('stage'),banner=P.ui.$('banner');let fin=null,z=1,zx=0,zy=0,bannerT=0,rain=0;
  function look(){stage.style.transform=z>1.004?`scale(${z.toFixed(4)})`:'';stage.style.transformOrigin=(OX+zx*K)/16.72+'% '+(OY+zy*K)/9.41+'%';if(!(bannerT>0))banner.hidden=true}
  // Scritta grande al centro per qualche secondo
  function say(html,kind,sec){banner.hidden=true;banner.innerHTML='<span>'+html+'</span>';banner.className=kind;void banner.offsetWidth;banner.hidden=false;bannerT=sec}
  P.on('cup',(i,v)=>say('+'+v.toLocaleString('it-IT',{useGrouping:'always'}),v>=10000?'':'mid',1.5));
  // Boss: colpi delle palline avanzate, verdetto e tremore della miniatura quando incassa
  const pts=v=>v.toLocaleString('it-IT',{useGrouping:'always'});
  P.on('volley',g=>{g.flash=1;say('-'+pts(C.ballPrize),'mid',.5)});
  P.on('verdict',g=>{const w=g.verdict.won;g.flash=1;say(w?g.boss.name+'<br>sconfitto!':g.boss.name+'<br>resiste!<small>Gli restano '+pts(g.bossHp())+' punti vita</small>','two',2.4)});
  P.on('cup',()=>{if(game&&game.boss)game.flash=1});
  // Infinity Chaos: nuova mappa con un altro cielo (quello dopo si carica in anticipo), fine del tempo e festa
  function soon(){const l=game.level,n='bg'+l.skies[(game.maps+1)%5];if(!still[n])load(n,SKY[+n.slice(2)])}
  P.on('shuffle',g=>{if(g!==game)return;backdrop(g.level);P.dirty=true;soon();say('Caos!<small>La mappa cambia</small>','two',1.3)});
  P.on('timeup',last=>last?say('Ultima pallina!<small>Falla valere: cadrà nella grande festa del regno</small>','two',2.2):say('Tempo scaduto!<small>Grande festa del regno!</small>','two',1.8));
  P.on('party',g=>{if(g.lastBall)say('Grande festa<br>del regno!','two',1.4)});
  function near(g){
    if(g.state!=='flying'||g.chaos||g.finale||g.remaining()!==1)return null;const e=g.elements.find(o=>!o.dead&&g.isGoal(o));
    for(const b of g.flying)if(!b.out&&!b.hold&&Math.hypot(e.x-b.x,e.y-b.y)<115&&(e.x-b.x)*b.vx+(e.y-b.y)*b.vy>0)return e;return null}
  // Restituisce la velocità del tempo di gioco
  function camera(g,dt){
    const e=g.party||fin&&fin.t>2.4?null:g.finale||near(g);
    if((bannerT-=dt)<=0)banner.hidden=true;
    if(g.boss){g.flash=Math.max(0,(g.flash||0)-dt*2.6);const hp=g.bossHp();
      if(g.hpSeen===undefined)g.hpSeen=hp;if(g.hpSeen-hp>=400)g.flash=1;if(g.hpSeen&&!hp&&g.remaining()&&g.state==='flying'){g.flash=1;P.fx.text(C.W/2,175,'Vita a zero! Ora finisci le arancioni',2.6)}g.hpSeen=hp}
    if(g.finale&&!g.party&&!fin&&g.state==='flying')fin={t:0,n:0,s:0};
    if(fin){fin.t+=dt;
      if(fin.s===0&&fin.t>.7){fin.s=1;P.fx.rings.length=0;g.boss?say('Arancioni finite!','two',1.9):say('Hai vinto!','',1.9)}
      if(fin.s===1&&fin.t>2.75){fin.s=2;say('Grande festa<br>del regno!','two',1.9)}
      // Fuochi colorati attorno al punto dell'ultimo colpo
      if(fin.t>.7&&fin.t>.7+fin.n*.2&&fin.n<9){fin.n++;P.fx.burst(zx+(Math.random()-.5)*330,zy+(Math.random()-.5)*190,['#ffd23d','#ff5468','#5dff6e','#7cc8ff','#c58bff'][fin.n%5],18)}
      if(fin.t>4.6){fin=null;bannerT=0;g.startParty()}}
    if(g.party&&!(g.verdict&&g.verdict.done&&!g.verdict.won)&&C.effects&&(rain+=dt)>.05){rain=0;P.fx.confetti()}
    if(e&&z<1.02){zx=e.x;zy=e.y}else if(e){zx+=(e.x-zx)*Math.min(1,dt*6);zy+=(e.y-zy)*Math.min(1,dt*6)}
    const to=e?2.1:1;z+=(to-z)*Math.min(1,dt*(e?5:7));if(Math.abs(z-to)<.003)z=to;look();
    return fin?.14:e?.28:1}
  function frame(t){
    requestAnimationFrame(frame);
    const dt=Math.min(.1,(t-prev)/1000||0);prev=t;
    if(!game)return;
    if(!paused&&!waiting()){
      const v=camera(game,dt);acc+=dt*v*(C.fast&&v===1&&!/aim|seek|vision/.test(game.state)&&!game.frozen?2:1);if(game.state==='seek')game.think(11);while(acc>=C.step){pbx=game.bx;game.update(C.step);acc-=C.step}
      P.fx.update(dt);
      if(!ended&&(game.state==='won'||game.state==='lost')){ended=paused=true;bannerT=0;banner.hidden=true;P.ui.end(game,index,hero,game.chaos?P.records.chaosSubmit(hero.id,game.score.total):P.records.submit(game.level.number,game.score.total,hero.id,game.state==='won'));mode()}
    }else if(!P.dirty)return;
    draw();fireLabel(game);choice(game);
  }
  // Installabile come app quando è pubblicato su un sito
  if(typeof location!=='undefined'&&/^http/.test(location.protocol)){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.appendChild(l)}
  pace();mode();resize();P.ui.menu();requestAnimationFrame(frame);
})();

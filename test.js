// Prove senza grafica: sovrapposizioni nei livelli, poteri e partite con tiri casuali. Uso: node test.js [partite]
const fs=require('fs'),vm=require('vm'),N=+process.argv[2]||10;
const files=[...fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>/levels|config|physics|elements|shapes|skills|scoring|events|chaos|game/.test(f));
// Ogni valore usato nel codice deve esistere in config.js
const src=fs.readdirSync(__dirname+'/src').map(f=>fs.readFileSync(__dirname+'/src/'+f,'utf8')),cfg=src.find(s=>s.includes('const P = {'));
const miss=[...new Set(src.flatMap(s=>[...s.matchAll(/P\.cfg\.(\w+)/g)].map(m=>m[1])))].filter(k=>!new RegExp('\\b'+k+':').test(cfg));
if(miss.length)throw new Error('valori mancanti in config.js: '+miss);
vm.runInNewContext(files.map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+`
// Punti campione lungo ogni elemento
const pts=e=>{if(e.shape==='circle')return[[e.x,e.y,e.r]];const o=[];for(let i=-3;i<=3;i++){const k=i/3;if(e.shape==='arc'){const a=e.rot+e.span*k;o.push([e.cx+Math.cos(a)*e.R,e.cy+Math.sin(a)*e.R,e.h/2])}else o.push([e.x+Math.cos(e.rot)*e.w/2*k,e.y+Math.sin(e.rot)*e.w/2*k,e.h/2])}return o};
let bad=0;
for(const l of P.levels){const es=l.elements.map(P.createElement),seen=new Set();
  for(let t=0;t<20;t+=.5){for(const e of es)P.place(e,t);const q=es.map(pts);
    for(let i=0;i<es.length;i++){for(const[x,y,r]of q[i])if((x<r||x>P.cfg.W-r||y<150||y>495)&&!seen.has(i)){seen.add(i);bad++;console.log(l.number,'fuori campo',i,x|0,y|0)}
      if(t%2===0||es[i].move||es[i].spin)for(let j=i+1;j<es.length;j++)for(const a of q[i])for(const b of q[j])if(Math.hypot(a[0]-b[0],a[1]-b[1])<a[2]+b[2]-1&&!seen.has(i+'-'+j)){seen.add(i+'-'+j);bad++;console.log(l.number,'sovrapposti',i,j,a[0]|0,a[1]|0)}}}}
console.log(bad?bad+' problemi nei livelli':'livelli ok');
// Griamore: la prigione si apre alla prima arancione, trattiene la pallina per tutta la durata e poi scoppia
{let n=0;for(const l of P.levels){const g=new P.Game(l,'fortress');g.power=3;g.angle=.5+Math.random()*2.1;g.launch();let on=0;while(g.state==='flying'&&!g.finale){g.update(P.cfg.step);const c=g.cell,b=g.ball;if(c){on+=P.cfg.step;if(Math.hypot(b.x-c.x,b.y-c.y)>c.R)throw new Error('pallina fuori dalla prigione, livello '+l.number)}}if(on){n++;if(!g.finale&&Math.abs(on-P.cfg.prisonTime)>.05)throw new Error('durata della prigione '+on)}}if(!n)throw new Error('la prigione di Griamore non si apre')}
// Hendrickson: 2 arancioni diventano blu e danno i punti; l'ultima non si trasforma
{const g=new P.Game(P.levels[0],'purge');g.power=3;const r=g.remaining(),blu=()=>g.elements.filter(e=>e.type==='normal').length,b=blu();g.launch();g.flying.forEach(q=>q.out=true);while(g.wave)g.update(P.cfg.step);if(r-g.remaining()!==2||blu()-b!==2||g.score.total!==200)throw new Error('purificazione sbagliata '+[r-g.remaining(),blu()-b,g.score.total]);
 const h=new P.Game(P.levels[0],'purge');h.power=3;for(const e of h.elements)if(h.isGoal(e)&&h.remaining()>1)h.paint(e,'normal');h.launch();h.flying.forEach(q=>q.out=true);while(h.wave)h.update(P.cfg.step);if(h.remaining()!==1)throw new Error('ultima arancione trasformata')}
// Bartra: propone un tiro che colpisce davvero, e il tiro vero coincide con la visione (anche in Infinity Chaos)
for(const l of[...P.levels.filter(l=>l.number%4===0||l.boss),...[1,2,3].map(()=>P.chaos.level())]){const g=new P.Game(l,'vision');g.manual=true;g.power=3;P.cfg.visionTries=24;g.prepare();while(g.state==='seek'){g.think(1e4);g.update(.1)}
  const s=g.seen,d=g.score.stats.destroyed,c=g.score.total;if(g.state!=='vision'||!s.hits.length)throw new Error('visione vuota, livello '+l.number);g.confirm();while(g.state==='flying'&&!g.finale&&!g.party&&!g.flying.every(b=>b.out))g.update(P.cfg.step);
  if(g.score.stats.destroyed-d!==s.hits.length||g.score.total-c!==s.score)throw new Error('visione sbagliata, livello '+l.number)}
P.cfg.visionTries=90;
// Tanjiro: blu brucia blu, arancione brucia arancione, viola brucia blu o arancione; l'ultima arancione e i verdi non spariscono mai da soli
for(const l of P.levels)for(let k=0;k<4;k++){const g=new P.Game(l,'kagura');g.power=3;g.angle=.3+Math.random()*2.5;const tw=P.skills.kagura.twin;
  P.skills.kagura.twin=(q,t)=>{const r=q.remaining(),e=tw.call(P.skills.kagura,q,t);if(e){const goal=e.type==='target';if(e.dead||!goal&&e.type!=='normal'||goal&&r<2||t==='target'&&!goal||(t==='normal'||t==='special')&&goal)throw new Error('kagura: '+t+' brucia '+e.type)}return e};
  try{g.launch();let c=0;while(g.state==='flying'&&!g.finale&&++c<8000)g.update(P.cfg.step)}finally{P.skills.kagura.twin=tw}}
// Eroi degli eventi: Zenitsu vale 2 tiri, Gon alterna i tre segni, Inosuke lancia due palline, Killua esce da un lato e rientra dall'altro.
// Ogni tiro deve finire e le palline restare nel campo
{const g=new P.Game(P.levels[0],'thunder');g.activatePower();if(g.pending!==2)throw new Error('Zenitsu: tiri sbagliati')}
for(const s of['thunder','fangs','jajan','zip','ribbon'])for(const l of[...P.levels,P.chaos.level()])for(let k=0;k<3;k++){const g=new P.Game(l,s);g.power=3;g.streak=k;g.angle=.3+Math.random()*2.5;g.launch();let c=0;
  if(s==='fangs'&&g.flying.length!==2||s==='jajan'&&g.ball.mode!==P.skills.jajan.modes[k])throw new Error(s+': inizio sbagliato');
  while(g.state==='flying'&&!g.finale&&!g.party){g.update(P.cfg.step);if(++c>4800)throw new Error(s+': tiro infinito');for(const b of g.flying)if(!Number.isFinite(b.x+b.y+b.vx+b.vy)||b.x<-30||b.x>P.cfg.W+30)throw new Error(s+': fuori dal campo')}}
// Ichigo: la pallina torna sempre, prima di cadere o dopo clothTime secondi, e non si perde
for(const l of P.levels)for(let k=0;k<3;k++){const g=new P.Game(l,'ribbon');g.power=3;g.angle=.3+Math.random()*2.5;const n=g.balls;g.launch();let c=0,t=0;while(g.state==='flying'&&!g.finale){g.update(P.cfg.step);if(g.reel&&!t)t=g.flight;if(++c>1200)throw new Error('benda: tiro troppo lungo')}
  if(!g.finale&&(g.balls<n||t>P.cfg.clothTime+.1))throw new Error('benda: pallina persa, livello '+l.number)}
// Percival: 5 fantasmini per 3 tiri, chi prende la pallina sparisce. Melascula: il corpo ha un limite. Derieri: al massimo 5 esplosioni.
// Lancelot: la pallina percorre tutto il disegno, che non supera la lunghezza massima. Meliodas (assalto): un solo salto dal fondo
for(const s of['spirits','snake','swarm','path','wings'])for(const l of[...P.levels,P.chaos.level()])for(let k=0;k<2;k++){const g=new P.Game(l,s),S=P.skills.path;g.power=3;g.prepare();if(s==='spirits'&&g.spirits.length!==5)throw new Error('fantasmini: '+g.spirits.length);
  if(s==='path'){g.path=[];for(let q=0;q<30;q++)S.slide(g,120+q*22,300+90*Math.sin(q*.7+k));if(S.long(g.path)>P.cfg.pathMax+.5)throw new Error('percorso troppo lungo')}
  g.angle=.3+Math.random()*2.5;const end=g.path&&g.path[g.path.length-1],n=g.spirits&&g.spirits.length;g.launch();let c=0,done=!end,took=0,up=0;
  while(g.state==='flying'&&!g.finale&&!g.party){const h=g.ball.held,w=g.ball.winged;g.update(P.cfg.step);if(h&&!g.ball.held)took++;if(!w&&g.ball.winged)up++;if(++c>4800)throw new Error(s+': tiro infinito');
    if(end&&g.route&&g.route.done&&!done){done=true;if(Math.hypot(g.ball.x-end.x,g.ball.y-end.y)>12)throw new Error('percorso non completato')}
    if(g.tail.length>P.cfg.snakeMax||g.bursts>P.cfg.swarmMax||up>1)throw new Error(s+': limite superato');for(const b of[...g.flying,...g.tail,...g.motes])if(!Number.isFinite(b.x+b.y))throw new Error(s+': NaN')}
  if(!done&&!g.finale)throw new Error('percorso non completato');if(s==='spirits'&&g.state==='aim'&&!g.finale&&!g.party){const w=g.power>2?Math.min(10,n-took+5):n-took;if(!g.spirits||g.spirits.length!==w)throw new Error('fantasmini: '+(g.spirits&&g.spirits.length)+' invece di '+w+', tiri '+g.power)}}
// Diane (gigantessa): un masso per tiro, che non vale per il cestino. Zeldris: dopo i 3 tiri torna tutto tranne le arancioni prese, sigilli compresi.
// Elizabeth (dea): le arancioni toccate valgono subito, nessun angioletto resta dopo i 3 tiri
for(const s of['hammer','abyss','angels'])for(const l of[...P.levels,P.chaos.level()]){const g=new P.Game(l,s),chaos=!!l.chaos;g.power=3;g.prepare();const blue=g.elements.filter(e=>e.type==='tough'||e.type==='solid'),shut=g.elements.filter(e=>e.keep&&e.keep.seal).length;
  if(s==='abyss'&&(!g.abyss||g.elements.some(e=>!e.dead&&!e.lost&&!e.orb)))throw new Error('abisso incompleto, livello '+l.number);
  for(let k=0;k<3&&g.state==='aim'&&g.power;k++){g.angle=.3+Math.random()*2.5;const left=g.remaining();g.launch();let c=0,rocks=0;while(g.state==='flying'&&!g.finale&&!g.party){g.update(P.cfg.step);rocks=Math.max(rocks,g.flying.filter(b=>b.rock).length);if(++c>5400)throw new Error(s+': tiro infinito, livello '+l.number);for(const b of g.flying)if(!Number.isFinite(b.x+b.y))throw new Error(s+': NaN')}
    if(rocks>1)throw new Error('troppi massi');if(!chaos&&g.remaining()>left)throw new Error(s+': arancioni riapparse');let q=0;while(g.state==='coin'&&++q<900)g.update(P.cfg.step);if(g.finale)break;if(s==='abyss'&&!chaos&&k===2)g.pending=0;if(g.power>2-k&&!chaos)g.power=2-k;if(!g.power&&g.skill.over)g.skill.over(g)}
  if(g.power&&!g.finale){g.power=0;if(g.skill.over)g.skill.over(g)}
  if(!g.finale&&!g.party){if(g.elements.some(e=>e.lost||e.orb||e.type==='angel'&&!e.gone))throw new Error(s+': campo non ripristinato, livello '+l.number);if(s==='abyss'&&(g.calm||blue.some(e=>e.dead||e.type!=='solid'&&e.off&&!e.blink)))throw new Error('abisso: blocchetti persi, livello '+l.number)}}
// Eventi: ogni fase ha 3 stage e un boss, in ordine, con numeri mai ripetuti e un eroe vero
{const seen=new Set();for(const l of P.levels){if(seen.has(l.number))throw new Error('numero ripetuto: '+l.number);seen.add(l.number)}
 for(const v of P.events){const l=P.eventLevels(v.id).map(q=>q[0]);if(l.length!==v.phases.length*4)throw new Error('evento incompleto: '+v.id);l.forEach((e,i)=>{if(e.act!==(i>>2)+1||e.stage!==i%4+1||!!e.boss!==(i%4===3))throw new Error('evento in disordine: '+e.number);const h=P.eventHero(e);if((v.phases.length>1)!==!!h||h&&h!==v.phases[e.act-1])throw new Error('eroe sbagliato: '+e.number)})}}
// Fasi 6-10. Portali liberi, sigilli con la loro chiave (senza giri chiusi), astri più deboli della gravità
for(const l of P.levels){const es=l.elements.map(P.createElement);for(const w of l.wells||[])if(Math.abs(w.f)>=P.cfg.gravity)throw new Error('astro troppo forte, livello '+l.number);
  for(let t=0;t<20;t+=1)for(const e of es){P.place(e,t);for(const d of l.doors||[])if(P.physics.distance(e,d[0],d[1])<P.cfg.doorR||P.physics.distance(e,d[2],d[3])<P.cfg.doorR)throw new Error('portale coperto, livello '+l.number)}
  let shut=new Set(es.filter(e=>e.seal).map(e=>e.seal)),go=true;while(go){go=false;for(const k of [...shut])if(es.some(e=>e.key===k&&!shut.has(e.seal))){shut.delete(k);go=true}}if(shut.size)throw new Error('sigillo senza chiave raggiungibile, livello '+l.number)}
// Un sigillo resiste a tutto finché la chiave è intera; poi il blocchetto ha di nuovo la sua vita e la partita si può vincere
for(const l of P.levels)if(l.elements.some(e=>e.seal)){const g=new P.Game(l,'counter'),s=g.elements.filter(e=>e.seal);for(const e of s)g.damage(e,99);if(s.some(e=>e.dead))throw new Error('sigillo rotto senza chiave');
  let n=0;while(g.elements.some(e=>e.type==='key'&&!e.dead)&&n++<9)for(const e of g.elements)if(e.type==='key'&&!e.dead)g.damage(e,99);for(const e of g.elements)if(!e.dead&&e.hp===Infinity&&e.type!=='solid'&&e.type!=='bumper')throw new Error('resta sigillato, livello '+l.number)}
// Un portale porta dall'altra parte e non rimanda subito indietro
for(const l of P.levels.filter(l=>l.doors)){const g=new P.Game(l,'counter'),[x,y,X,Y]=l.doors[0],b=g.ball;g.reset(b);g.fresh(b);b.x=x;b.y=y;g.hop(b);if(b.x!==X||b.y!==Y)throw new Error('portale rotto');g.hop(b);if(b.x!==X||b.hops!==1)throw new Error('il portale rimanda indietro')}
// Infinity Chaos: mappe con abbastanza posti e partita che finisce da sola
for(let i=0;i<60;i++)if(P.chaos.layout().length<60)throw new Error('mappa troppo vuota');
{const g=new P.Game(P.chaos.level(),'counter');let c=0;while(g.state!=='won'){if(g.state==='aim'){g.angle=.3+Math.random()*2.5;g.launch()}g.update(P.cfg.step);if(++c>120*400)throw new Error('Infinity Chaos non finisce')}if(!g.party||g.party.cups.length<1)throw new Error('manca la festa finale')}
// La mira mostrata deve coincidere con il primo contatto vero della pallina
// (esclusi i livelli con i fantasmi: nell'istante esatto in cui uno appare basta un arrotondamento a cambiare il colpo)
for(const s of['cyclone','roots','wings','snatch'])for(const l of P.levels){const g=new P.Game(l,s);g.power=1;g.prepare();for(let k=0;k<100;k++)g.update(P.cfg.step);if(s==='wings')P.skills.wings.slide(g,Math.random()*864,Math.random()*440);g.angle=g.normal+(Math.random()-.5)*2;const G=g.skill.guide,f=g.foresee(G[0],1).hits;if(!f.length)continue;g.launch();const b=g.ball;while(!b.free&&g.state==='flying'&&!b.out)g.update(P.cfg.step);if(!l.elements.some(e=>e.blink)&&Math.hypot(b.hx-f[0],b.hy-f[1])>30)throw new Error('mira sbagliata '+s+' livello '+l.number)}
const table={};
P.skills.nessuno={};for(const skill in P.skills){const row=table[skill]={};let sum=0;
  for(const l of P.levels){let wins=0,cut=0;
    for(let n=0;n<N;n++){const g=new P.Game(l,skill);let guard=0;
      while(g.state==='aim'){if(++guard>200)throw new Error('partita infinita');if(g.elements.filter(e=>e.type==='purple'&&!e.dead).length>1)throw new Error('più di una viola');
        g.angle=.15+Math.random()*2.84;g.target={x:Math.random()*864,y:200+Math.random()*200};g.launch();
        while(g.state==='flying'||g.state==='coin'||g.state==='verdict'){g.update(P.cfg.step*(1));for(const b of g.flying)if(!Number.isFinite(b.x+b.y)||b.x<0||b.x>P.cfg.W)throw new Error('fisica instabile')}
        if(g.flight>35)cut++}
      if(g.state==='won')wins++}
    row[l.number]=Math.round(wins/N*100)+(cut?'*'+cut:'');sum+=wins/N}
  row.media=Math.round(sum/P.levels.length*100)}
console.log('vittorie su 100 con tiri casuali, per livello');console.table(table)`,{console,N,Date});

// Misura quanto è difficile ogni livello: lo stesso giocatore simulato di rating.js lo gioca con un gruppo misto di eroi, forti e deboli.
// Uso: node gauge.js partite [fasi, es. 6,7 oppure numeri di livello con #, es. #61,#62] [file di uscita] [eroi]. Stampa vittorie, arancioni prese e palline avanzate
const fs=require('fs'),vm=require('vm');process.chdir(__dirname);
const files=[...fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>/levels|config|physics|elements|shapes|skills|scoring|events|chaos|game/.test(f));
// Dentro una funzione i nomi sono locali: le simulazioni vanno molto più veloci
vm.runInNewContext('((Math,Set,Map,Number,Array,Object,Error,Date)=>{'+files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
P.cfg.visionTries=40;Object.assign(P.cfg,CFG);P.skills.nessuno={};
const rnd=Math.random,PIERCE={wings:14,blade:5,spear:3};
// Lancelot: un percorso ragionevole, da un'arancione alla più vicina finché c'è strada
function draw(g){const G=g.elements.filter(e=>!e.dead&&!e.off&&(g.isGoal(e)||e.type==='green'));let best=null;for(let k=0;k<6&&G.length;k++){const l=[G[rnd()*G.length|0]],left=new Set(G);left.delete(l[0]);let d=0;for(;;){const p=l[l.length-1];let m=null,q=1e9;for(const e of left){const w=Math.hypot(e.x-p.x,e.y-p.y);if(w<q){q=w;m=e}}if(!m||d+q>P.cfg.pathMax)break;d+=q;l.push(m);left.delete(m)}if(!best||l.length>best.length)best=l}
  if(!best)return;g.path=[];const p=best.map(e=>({x:e.x+(rnd()-.5)*8,y:e.y+(rnd()-.5)*8}));if(p.length<2)p.push({x:p[0].x+20,y:p[0].y+40});for(const q of p)P.skills.path.slide(g,q.x,q.y)}
// Quanto promette un punto: arancioni vicine, un verde se il potere è spento, un po' tutto il resto
function near(g,x,y,R){let v=0;for(const e of g.elements)if(!e.dead&&!e.gone&&!e.off){const d=Math.hypot(e.x-x,e.y-y);if(d<R)v+=(1-d/R*.6)*(e.seal?.3:e.type==='key'?3:e.type==='angel'?(e.hp<9?1:.1):g.isGoal(e)?2:e.type==='green'?(g.power?1:3):e.type==='purple'||e.type==='special'?1:.3)}return v}
function aim(g){
  const id=g.power?g.skillId:'',see=id==='roots',n=see?24:10;let best=null;
  for(let i=0;i<n;i++){
    if(id==='wings'&&i)P.skills.wings.slide(g,[0,864,rnd()*864][i%3],i%3<2?120+rnd()*300:120);
    const a=g.angle=g.normal+(rnd()-.5)*2.5,k0=g.skill;if(!g.power)g.skill={};const h=g.foresee(see?700:300,see?6:PIERCE[id]||1).hits;g.skill=k0;let v=0;
    for(let k=0;k<h.length;k+=2)v+=near(g,h[k],h[k+1],see||PIERCE[id]?26:75)*(k&&!see&&!PIERCE[id]?.5:1);
    if(!best||v>best.v)best={v,a,h,x:g.start.x,y:g.start.y,n:g.normal}}
  if(id==='wings'){g.start.x=best.x;g.start.y=best.y;g.normal=best.n}
  g.angle=best.a+(see?0:(rnd()+rnd()-1)*.035);if(id==='path')draw(g);
  // Mind Control: due arancioni scomode finiscono vicino al primo colpo previsto
  if(id==='swap'&&best.h.length){g.choosing=P.cfg.swapCount;for(let k=0;k<2;k++){const l=g.elements.filter(e=>!e.dead&&!e.gone),far=l.filter(e=>g.isGoal(e)&&Math.hypot(e.x-best.h[0],e.y-best.h[1])>90).sort((a,b)=>near(g,a.x,a.y,60)-near(g,b.x,b.y,60))[0],
    to=l.filter(e=>e.type==='normal').sort((a,b)=>Math.hypot(a.x-best.h[0],a.y-best.h[1])-Math.hypot(b.x-best.h[0],b.y-best.h[1]))[0];if(far&&to){g.picked=far;g.choose(to.x,to.y)}}g.skip()}}
function play(l,s){
  const g=new P.Game(l,s);let c=0;
  while(g.state!=='won'&&g.state!=='lost'){
    if(g.state==='aim'){
      if(g.chaos)for(let i=0;i<150&&g.state==='aim'&&!g.lastBall;i++)g.update(P.cfg.step);
      if(s==='vision'&&g.power&&!g.lastBall){g.seek={t:0,i:0,best:null,last:null,v:0};g.state='seek';g.think(1e6);g.seek&&(g.seek.t=9);if(g.state==='seek')g.think(1e6);g.state='aim';g.angle=g.seen?g.seen.angle:1.5}else aim(g);
      g.launch()}
    // Merlin: a pallina ferma si mira come dal cannone, provando qualche direzione fino al primo blocchetto
    if(g.frozen>0&&!g.aimed){g.aimed=true;let v=-1;for(let i=0;i<12;i++){const a=-Math.PI*(.08+rnd()*.84),q={x:g.ball.x,y:g.ball.y-6,r:7,vx:Math.cos(a)*P.cfg.launchSpeed,vy:Math.sin(a)*P.cfg.launchSpeed};let hit=false;
      for(let k=0;k<300&&!hit&&q.y<540;k++){P.physics.move(q,P.cfg.step);hit=g.elements.some(e=>!e.gone&&!e.dead&&!e.off&&P.physics.collide(q,e))}
      const w=hit?near(g,q.x,q.y,75):0;if(w>v){v=w;g.target={x:g.ball.x+Math.cos(a)*200,y:g.ball.y+Math.sin(a)*200}}}g.frozen=.2}
    if(!g.frozen)g.aimed=false;
    g.update(P.cfg.step);if(++c>120*900)throw new Error('non finisce '+s+' '+l.number)}
  return g}
const want=l=>!l.event&&!l.boss&&(!PICK.length||PICK.some(p=>p[0]==='#'?p.slice(1)==P.nth(l):+p===P.phase(l))),R={},ids=ONLY.length?ONLY:['counter','giant','lance','freeze','heal','copies','cushion','detonate','sun','chain'],F={};
for(const l of P.levels.filter(want)){let w=0,q=0,n=0,b=0;const by=[];for(const s of ids){let k=0;for(let r=0;r<ROUNDS;r++){const g=play(l,s);n++;if(g.state==='won'){w++;k++;b+=g.score.stats.left||0}q+=1-g.remaining()/g.total}by.push(Math.round(k/ROUNDS*100))}
  const t=P.tag(l);R[t]={win:w/n,took:q/n,left:w?b/w:0,by};(F[P.phase(l)]=F[P.phase(l)]||[]).push(w/n);SAVE(R);console.log(t.padEnd(6),l.name.padEnd(26),'vinte',(w/n*100).toFixed(0).padStart(3)+'%','prese',(q/n*100).toFixed(0)+'%','avanzo',(w?b/w:0).toFixed(1),by.join(' '))}
for(const f in F)console.log('FASE',f,(F[f].reduce((a,b)=>a+b,0)/F[f].length*100).toFixed(1)+'%')})(Math,Set,Map,Number,Array,Object,Error,Date)`,
{console,Date,CFG:JSON.parse(process.env.CFG||'{}'),ROUNDS:+process.argv[2]||4,PICK:process.argv[3]&&process.argv[3]!=='-'?process.argv[3].split(','):[],ONLY:process.argv[5]?process.argv[5].split(','):[],LOAD:null,SAVE:r=>process.argv[4]&&fs.writeFileSync(process.argv[4],JSON.stringify(r))});

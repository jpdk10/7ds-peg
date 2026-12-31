// Misura la forza degli eroi: lo stesso giocatore simulato gioca livelli, boss e Infinity Chaos con ognuno.
// Uso: node rating.js giri [eroi separati da virgola] [file di uscita]. Le stelle in src/characters.js nascono da qui
// (livelli e boss delle fasi 1-5, sempre gli stessi, così gli eroi restano confrontabili fra loro)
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
const R=LOAD||{},ids=ONLY.length?ONLY:['nessuno',...Object.keys(P.skills).filter(k=>k!=='nessuno')];
for(let r=0;r<ROUNDS;r++)for(const s of ids){
  const o=R[s]=R[s]||{n:0,win:0,val:0,pts:0,bn:0,bwin:0,bval:0,cn:0,clog:0,cpts:0};
  for(const l of P.levels.filter(l=>!l.event&&P.phase(l)<6)){
    const g=play(l,s),w=g.state==='won',st=g.score.stats;
    if(l.boss){for(let k=0;k<4;k++){const q=k?play(l,s):g,x=q.state==='won';o.bn++;o.bwin+=x;o.bval+=x?1+Math.min(1,(st.left||0)/10):.5*(1-q.remaining()/q.total)+.5*Math.min(1,q.score.total/l.boss.hp)}}
    else{o.n++;o.win+=w;o.val+=w?1+(st.left||0)/l.balls:1-g.remaining()/g.total;o.pts+=g.score.total}}
  for(let k=0;k<2;k++){const g=play(P.chaos.level(),s);o.cn++;o.clog+=Math.log(g.score.total);o.cpts+=g.score.total}
  SAVE(R);console.log(r,s.padEnd(9),'livelli',(o.win/o.n*100).toFixed(0)+'%',(o.val/o.n).toFixed(2),'boss',(o.bwin/o.bn*100).toFixed(0)+'%',(o.bval/o.bn).toFixed(2),'chaos',Math.round(Math.exp(o.clog/o.cn)))}})(Math,Set,Map,Number,Array,Object,Error,Date)`,
{console,Date,CFG:JSON.parse(process.env.CFG||'{}'),ROUNDS:+process.argv[2]||1,ONLY:process.argv[3]?process.argv[3].split(','):[],LOAD:null,SAVE:r=>process.argv[4]&&fs.writeFileSync(process.argv[4],JSON.stringify(r))});

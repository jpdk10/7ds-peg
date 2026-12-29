// Prove senza grafica: sovrapposizioni nei livelli, poteri e partite con tiri casuali. Uso: node test.js [partite]
const fs=require('fs'),vm=require('vm'),N=+process.argv[2]||10;
const files=[...fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>/levels|config|physics|elements|shapes|skills|scoring|game/.test(f));
vm.runInNewContext(files.map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+`
// Punti campione lungo ogni elemento
const pts=e=>{if(e.shape==='circle')return[[e.x,e.y,e.r]];const o=[];for(let i=-3;i<=3;i++){const k=i/3;if(e.shape==='arc'){const a=e.rot+e.span*k;o.push([e.cx+Math.cos(a)*e.R,e.cy+Math.sin(a)*e.R,e.h/2])}else o.push([e.x+Math.cos(e.rot)*e.w/2*k,e.y+Math.sin(e.rot)*e.w/2*k,e.h/2])}return o};
let bad=0;
for(const l of P.levels){const es=l.elements.map(P.createElement),seen=new Set();
  for(let t=0;t<20;t+=.5){for(const e of es)P.place(e,t);const q=es.map(pts);
    for(let i=0;i<es.length;i++){for(const[x,y,r]of q[i])if((x<r||x>P.cfg.W-r||y<150||y>495)&&!seen.has(i)){seen.add(i);bad++;console.log(l.number,'fuori campo',i,x|0,y|0)}
      if(t%2===0||es[i].move||es[i].spin)for(let j=i+1;j<es.length;j++)for(const a of q[i])for(const b of q[j])if(Math.hypot(a[0]-b[0],a[1]-b[1])<a[2]+b[2]-1&&!seen.has(i+'-'+j)){seen.add(i+'-'+j);bad++;console.log(l.number,'sovrapposti',i,j,a[0]|0,a[1]|0)}}}}
console.log(bad?bad+' problemi nei livelli':'livelli ok');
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
console.log('vittorie su 100 con tiri casuali, per livello');console.table(table)`,{console,N});

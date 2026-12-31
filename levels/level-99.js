P.levels.push({number:239,name:"Ruote dentate",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Tre ingranaggi che si incastrano: la chiave gira sopra il più piccolo
    const gear=(x,y,R,n,p,o={})=>{s.arcs(x,y,R,0,360,n,{spin:p,...o});for(let k=0;k<n;k++){const a=(k+.5)*2*Math.PI/n;s.peg(x+Math.cos(a)*(R+23),y+Math.sin(a)*(R+23),{spin:p,at:[x,y],...o})}s.peg(x,y,{type:'solid',r:14})};
    gear(200,300,78,9,20);s.ring(200,300,42,7,{spin:-12});gear(664,300,78,9,-20,{seal:'a'});s.ring(664,300,42,7,{spin:12,seal:'a'});
    gear(432,376,46,6,-13);s.ring(432,234,44,9,{spin:12});s.track(t=>[432+16*Math.cos(t*2*Math.PI),234+16*Math.sin(t*2*Math.PI)],1,4,{type:'key',key:'a',r:13});
    for(const d of[-1,1]){s.line(432+d*360,190,432+d*360,450,8);s.line(432+d*110,482,432+d*330,452,7)}s.line(376,482,488,482,4)
  })});

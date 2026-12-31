P.levels.push({number:51,name:"Il faro",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:23,tough:6},
  elements:P.compose(s=>{
    // Tre fasci di luce spazzano il mare
    s.peg(432,326,{type:'solid',r:16});for(let k=0;k<3;k++){const a=k*2*Math.PI/3;s.line(432+Math.cos(a)*42,326+Math.sin(a)*42,432+Math.cos(a)*146,326+Math.sin(a)*146,5,{spin:17,at:[432,326]});s.line(432+Math.cos(a+.42)*84,326+Math.sin(a+.42)*84,432+Math.cos(a+.3)*142,326+Math.sin(a+.3)*142,3,{spin:17,at:[432,326]})}
    for(const d of[-1,1]){const x=432+d*272;s.arcs(x,240,62,0,360,7,{spin:d*14,skip:i=>i===2});s.peg(x,240,{type:'explosive'});s.ring(x,240,34,6,{spin:-d*9});
      s.path(t=>[432+d*(190+175*t),345+14*Math.sin(t*9)],36);s.path(t=>[432+d*(190+175*t),398+14*Math.sin(t*9+2)],36,{type:i=>i%3===1?'solid':'normal'});s.path(t=>[432+d*(170+195*t),455+14*Math.sin(t*9+4)],36)}
  })});

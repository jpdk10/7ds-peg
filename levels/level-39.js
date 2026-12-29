P.levels.push({number:39,name:"La catena",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Sei anelli uniti da borchie
    for(let i=0;i<6;i++){const x=92+136*i;s.arcs(x,318,46,0,360,5,{spin:i%2?11:-11});s.peg(x,318,{type:i%3===1?'explosive':'normal'})}
    for(let i=0;i<5;i++){const x=160+136*i;s.peg(x,318,{type:'solid',r:9});s.ring(x,214,27,6,{spin:i%2?-8:8});s.ring(x,414,27,6,{spin:i%2?8:-8})}
    s.line(92,480,772,480,11,{skip:i=>i%5===2})
  })});

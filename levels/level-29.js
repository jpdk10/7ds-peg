P.levels.push({number:29,name:"Le prigioni",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:5},
  elements:P.compose(s=>{
    // Gabbie di ferro che girano: si entra solo dal varco
    for(const[x,y,p]of[[180,300,13],[432,340,-15],[684,300,13]]){s.arcs(x,y,82,0,360,8,{type:'solid',spin:p,skip:i=>i===0||i===1||i===4});s.ring(x,y,45,8,{spin:-p});s.peg(x,y)}
    s.line(300,190,564,190,7);s.line(306,235,306,400,5);s.line(558,235,558,400,5);
    s.line(75,435,285,465,6);s.line(789,435,579,465,6);s.line(70,190,240,190,5);s.line(794,190,624,190,5);s.line(400,235,464,235,3)
  })});

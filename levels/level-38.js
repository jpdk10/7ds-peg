P.levels.push({number:38,name:"Il cratere",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:12,tough:4},
  elements:P.compose(s=>{
    for(const d of[-1,1]){s.bars(432+d*58,250,432+d*300,462,6);
      s.path(t=>[432+d*(92+262*t),200+150*t*t],36);s.path(t=>[432+d*(215+140*t),190+62*t*t],36,{blink:i=>({period:5,on:.62,phase:i/5})});
      s.line(432+d*76,345,432+d*76,470,4);s.line(432+d*124,392,432+d*124,470,3);s.peg(432+d*172,435);s.peg(432+d*172,470);s.peg(432+d*220,470)}
    // La lava gira dentro il condotto
    s.track(t=>[432+26*Math.cos(t*2*Math.PI),365+98*Math.sin(t*2*Math.PI)],11,13);s.peg(412,232,{type:'explosive'});s.peg(452,232,{type:'explosive'})
  })});

P.levels.push({number:14,name:"La cascata",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:20,tough:3},
  elements:P.compose(s=>{
    // Gradini inclinati: l'acqua scende da una sponda all'altra
    s.bars(80,185,300,225,4);s.bars(784,185,564,225,4);s.bars(250,285,432,318,3);s.bars(614,285,432,318,3,{skip:i=>i===2});
    s.bars(80,345,240,374,3);s.bars(784,345,624,374,3);s.bars(300,430,410,450,2);s.bars(564,430,454,450,2);
    s.line(90,265,210,287,4);s.line(774,265,654,287,4);s.line(300,365,390,381,3);s.line(564,365,474,381,3);s.line(380,205,484,205,4);
    s.line(400,255,464,255,3);s.line(85,430,225,455,5);s.line(779,430,639,455,5)
  })});

P.levels.push({number:15,name:"La clessidra",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:19,tough:3},
  elements:P.compose(s=>{
    s.bars(170,185,392,305,5);s.bars(694,185,472,305,5);s.bars(392,345,170,465,5);s.bars(472,345,694,465,5);
    // Sabbia sopra e sotto la strozzatura
    for(let r=0;r<4;r++)s.line(432-(3-r)*42,185+r*32,432+(3-r)*42,185+r*32,7-r*2);
    for(let r=0;r<4;r++)s.line(432-r*42,375+r*31,432+r*42,375+r*31,1+r*2);
    for(const x of[95,769])s.ring(x,325,44,8,{spin:x<432?10:-10});
    s.line(180,300,300,325,3);s.line(684,300,564,325,3);s.line(180,372,250,350,2);s.line(684,372,614,350,2)
  })});

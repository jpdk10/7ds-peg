P.levels.push({number:24,name:"La fortezza",arena:{start:{x:432,y:120}},balls:15,objective:{clear:['target']},random:{target:11,tough:6,explosive:1},
  elements:P.compose(s=>{
    // Due torri, le mura e il portone
    for(const d of[-1,1]){const x=432+d*250;s.line(x-60,185,x+60,185,4);s.bars(x-72,215,x+72,215,3);s.bars(x-66,235,x-66,460,4);s.bars(x+66,235,x+66,460,4);
      s.ring(x,300,34,6,{spin:d*8});s.line(x-32,370,x+32,370,3);s.line(x-32,415,x+32,415,3);s.peg(x,455)}
    s.line(284,290,580,290,8,{skip:i=>i===3||i===4});s.bars(270,320,594,320,5,{skip:i=>i===2});
    s.arcs(432,430,74,180,360,6,{type:'tough'});s.ring(432,430,34,4,{from:195,to:345});s.line(300,365,340,365,2);s.line(564,365,524,365,2);s.line(300,415,300,455,2);s.line(564,415,564,455,2);
    for(const x of[70,794])s.line(x,230,x,450,5)
  })});

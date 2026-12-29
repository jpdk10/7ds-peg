P.levels.push({number:26,name:"Il flipper",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:24,tough:5},
  elements:P.compose(s=>{
    // Respingenti di ferro circondati dalle sfere
    for(const[x,y,p]of[[250,245,11],[614,245,-11],[432,325,-9]]){s.peg(x,y,{type:'solid',r:22,bounce:1.15});s.ring(x,y,54,9,{spin:p})}
    for(const d of[-1,1]){s.bars(432+d*345,330,432+d*215,400,2);s.bars(432+d*150,455,432+d*50,475,2);s.arcs(432+d*330,215,46,180,360,4);s.line(432+d*345,250,432+d*345,290,2);
      s.line(432+d*350,440,432+d*230,470,4);s.line(432+d*120,410,432+d*200,430,3);s.peg(432+d*90,205)}
    s.line(410,200,454,200,2);s.line(400,420,464,420,3)
  })});

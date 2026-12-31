P.levels.push({number:225,name:"La prima stella",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:25,tough:6},wells:[{x:432,y:325,r:150,f:520}],
  elements:P.compose(s=>{
    // Tutto ruota intorno a una stella sola, che piega ogni tiro
    s.peg(432,325,{type:'solid',r:15});s.ring(432,325,54,10,{spin:9});s.ring(432,325,96,16,{spin:-18});s.arcs(432,325,138,0,360,14,{spin:30,skip:i=>i%7===3});
    for(const d of[-1,1])for(let r=0;r<7;r++)s.line(432+d*(196+(r%2)*18),182+r*48,432+d*(196+(r%2)*18+(r%2?3:4)*38),182+r*48,r%2?4:5)
  })});

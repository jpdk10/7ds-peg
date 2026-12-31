P.levels.push({number:13,name:"Il carosello",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:20,tough:2},
  elements:P.compose(s=>{
    // Due giostre che girano al contrario intorno al centro
    const oval=(rx,ry)=>t=>[432+Math.cos(t*2*Math.PI)*rx,325+Math.sin(t*2*Math.PI)*ry];
    s.track(oval(345,138),30,34);s.track(oval(215,84),18,-24);
    s.arcs(432,325,40,0,360,5,{spin:9});
    for(const x of[80,784])for(const y of[190,460])s.peg(x,y)
  })});

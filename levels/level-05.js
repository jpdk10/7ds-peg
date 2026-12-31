P.levels.push({number:5,name:'Il ponte',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:13,explosive:1},
  elements:P.compose(s=>{
    for(const x of[190,432,674]){s.arcs(x,400,94,180,360,7);s.ring(x,400,52,5,{from:190,to:350});s.line(x-60,440,x+60,440,4)}
    s.bars(95,268,769,268,12,{skip:i=>i%4===3});
    s.line(120,205,744,205,13,{skip:i=>i===6});s.line(311,340,311,460,4);s.line(553,340,553,460,4)
  })});

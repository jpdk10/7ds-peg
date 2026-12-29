P.levels.push({number:6,name:'Girandola',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:15},
  elements:P.compose(s=>{
    s.ring(432,322,55,8,{spin:-9});s.ring(432,322,105,15,{spin:15});s.arcs(432,322,148,20,160,7);s.arcs(432,322,148,200,340,7);
    for(const x of[160,704]){s.ring(x,240,58,9,{spin:x<432?10:-10});s.peg(x,240);s.arcs(x,414,75,180,360,5);s.line(x-40,435,x+40,435,3)}
  })});

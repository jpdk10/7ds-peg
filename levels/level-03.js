P.levels.push({number:3,name:'Cerchi di pietra',arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:14},
  elements:P.compose(s=>{
    s.ring(432,322,48,8);s.ring(432,322,98,16);s.ring(432,322,146,24);
    for(const x of[165,699]){s.peg(x,322);s.ring(x,322,46,8);s.ring(x,322,92,15)}
  })});

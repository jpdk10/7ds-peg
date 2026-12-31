P.levels.push({number:4,name:'Arcobaleni',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:10},
  elements:P.compose(s=>{
    s.arcs(432,432,220,180,360,14);s.arcs(432,432,165,180,360,11);s.arcs(432,432,110,180,360,7);s.ring(432,432,55,6,{from:190,to:350});
    // Due mezzelune rovesciate ai lati
    for(const x of[112,752]){s.arcs(x,215,62,0,180,5);s.ring(x,215,26,3,{from:20,to:160});s.ring(x,400,70,8,{from:180,to:360});s.ring(x,400,34,4,{from:190,to:350})}
  })});

P.levels.push({number:44,name:"La polveriera",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Otto cariche ben protette: una sola può aprire la strada alle altre
    for(let i=0;i<8;i++){const x=126+(i%4)*204,y=i<4?245:405;s.peg(x,y,{type:'explosive'});s.ring(x,y,39,8,{spin:i%2?9:-9});s.arcs(x,y,66,-125,-55,2,{type:'solid',spin:i%2?-13:13})}
    for(let i=0;i<3;i++){const x=228+204*i;s.line(x,195,x,300,4);s.line(x,350,x,460,4)}
    for(const x of[228,432,636])s.peg(x,325)
  })});

P.levels.push({number:9,name:'Luna crescente',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:16,explosive:1},
  elements:P.compose(s=>{
    s.arcs(300,325,148,45,315,16);s.arcs(362,325,108,84,276,9);s.ring(262,325,78,8,{from:110,to:250});
    // Stelle che pulsano piano nel cielo
    for(const[x,y,p]of[[560,215,9],[690,300,-7],[575,400,8]]){s.peg(x,y);s.ring(x,y,42,7,{spin:p})}
    s.line(770,190,770,250,2);s.line(780,400,740,460,3);s.line(90,190,90,460,6);s.line(450,300,450,350,2);s.line(640,470,470,470,4)
  })});

P.levels.push({number:46,name:"Gli specchi",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:22,tough:7},
  elements:P.compose(s=>{
    // Lastre di ferro che girano dentro cerchi di sfere: ogni rimbalzo è una sorpresa
    for(const[x,y,p]of[[165,250,9],[432,250,-9],[699,250,9],[299,378,-11],[565,378,11]]){s.edge(x-36,y,x+36,y,7,{type:'solid',spin:p});s.ring(x,y,66,11)}
    for(const d of[-1,1]){s.arcs(432+d*300,470,70,200,340,4);s.line(432+d*340,476,432+d*270,476,3);s.line(432+d*362,335,432+d*362,400,3)}
    s.line(396,470,468,470,3);s.peg(432,400,{type:'explosive'});s.peg(432,350)
  })});

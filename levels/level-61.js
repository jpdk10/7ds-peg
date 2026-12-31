P.levels.push({number:201,name:"Il primo fungo",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:17,tough:4},
  elements:P.compose(s=>{
    // Tre funghi giganti: il cappello lancia via la pallina
    for(const[x,y]of[[180,300],[432,262],[684,300]]){s.arcs(x,y,58,190,350,4);s.peg(x,y-22,{type:'bumper',r:17});s.line(x-14,y+30,x-18,y+112,4);s.line(x+14,y+30,x+18,y+112,4)}
    s.path(t=>[70+724*t,468+9*Math.sin(t*25)],36);
    for(const d of[-1,1]){s.line(432+d*126,196,432+d*126,340,5);s.line(432+d*355,200,432+d*355,410,6);s.line(432+d*290,196,432+d*215,196,3)}
    s.line(318,392,318,424,2);s.line(546,392,546,424,2)
  })});

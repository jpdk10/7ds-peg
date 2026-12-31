P.levels.push({number:18,name:"La farfalla",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:16,tough:3},
  elements:P.compose(s=>{
    for(const d of[-1,1]){
      s.ring(432+d*150,255,82,16);s.ring(432+d*150,255,40,7,{spin:d*9});
      s.ring(432+d*118,411,58,11);s.arcs(432+d*118,411,26,0,360,3,{spin:-d*7});
      s.path(t=>[432+d*(18+70*t),205-40*Math.sin(t*2.2)],34);
      s.line(432+d*300,200,432+d*365,260,3);s.line(432+d*330,330,432+d*365,330,2);s.line(432+d*260,460,432+d*360,410,4)}
    s.bars(432,240,432,470,5)
  })});

P.levels.push({number:48,name:"Il nucleo",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:23,tough:8},
  elements:P.compose(s=>{
    // Il cuore batte dietro uno scudo che gira
    s.peg(432,326,{type:'explosive'});s.ring(432,326,42,8,{pulse:{amp:.14,period:3}});
    s.arcs(432,326,78,0,360,8,{type:'solid',spin:11,skip:i=>i===0||i===4});s.ring(432,326,112,18,{spin:-24});
    s.arcs(432,326,146,-38,38,5);s.arcs(432,326,146,142,218,5);s.arcs(432,326,146,240,300,4);s.arcs(432,326,146,60,120,4);
    for(const d of[-1,1])for(const y of[232,420]){const x=432+d*290;s.ring(x,y,42,8,{pulse:{amp:.18,period:5,phase:y>300?.5:0}});s.peg(x,y,{type:y>300?'explosive':'solid'});s.line(x+d*76,y-30,x+d*76,y+30,3)}
    for(const d of[-1,1]){s.line(432+d*210,326,432+d*360,326,5);s.line(432+d*146,482,432+d*212,482,3)}
  })});

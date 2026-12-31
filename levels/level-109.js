P.levels.push({number:249,name:"Le porte del Purgatorio",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:21,tough:7},wind:{force:120,period:8},
  elements:P.compose(s=>{
    // Due battenti sigillati e due guardiani di gomma. La chiave dondola sopra l'arco
    s.arcs(432,300,120,200,340,8,{type:i=>i%3===1?'solid':'normal'});for(const d of[-1,1]){s.bars(432+d*118,306,432+d*118,466,4,{type:i=>i%2?'solid':'normal'});for(let r=0;r<5;r++)s.line(432+d*24,296+r*40,432+d*82,296+r*40,3,{seal:'a'});
      const x=432+d*240;s.ring(x,262,52,10,{spin:d*12});s.peg(x,262,{type:'bumper',r:18});s.ring(x,404,52,10,{spin:-d*12});s.peg(x,404,{type:'explosive'});s.line(432+d*340,190,432+d*340,470,9,{blink:i=>({period:6,on:.68,phase:i/9})})}
    s.peg(432,220,{type:'key',key:'a',r:13,move:{dx:48,dy:0,period:5}});for(const d of[-1,1])s.line(432+d*68,170,432+d*200,170,5);s.line(340,484,524,484,6)
  })});

P.levels.push({number:60,name:"Il trono della tempesta",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:26,tough:9},wind:{force:160,period:9},
  elements:P.compose(s=>{
    // Tutto insieme: vento, scudo, respiro, fantasmi e una scorta che gira intorno
    s.peg(432,328,{type:'explosive'});s.ring(432,328,38,6,{spin:5});s.arcs(432,328,70,0,360,8,{type:'solid',spin:-12,skip:i=>i===1||i===5});
    s.ring(432,328,104,16,{pulse:{amp:.06,period:4}});s.track(t=>[432+346*Math.cos(t*2*Math.PI),328+142*Math.sin(t*2*Math.PI)],32,52);
    for(const d of[-1,1]){const x=432+d*222;s.ring(x,328,48,8,{spin:d*10,blink:i=>({period:6,on:.68,phase:i/8})});s.peg(x,328,{type:'solid',r:15});
      for(const y of[192,464]){s.line(432+d*362,y,432+d*300,y,3)}}
  })});

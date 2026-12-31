P.levels.push({number:220,name:"La stanza segreta",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:18,tough:6},doors:[[432,212,432,366]],
  elements:P.compose(s=>{
    // Pareti di ferro tutt'intorno: si entra solo dal portale in alto
    s.bars(318,336,546,336,4,{type:'solid'});for(const d of[-1,1]){s.bars(432+d*122,350,432+d*122,446,2,{type:'solid'});s.bars(432+d*112,462,432+d*52,476,1,{type:'solid'})}
    s.line(348,404,516,404,6);s.line(365,440,499,440,5);
    s.ring(432,212,50,9,{spin:12,skip:i=>i===0});
    for(const d of[-1,1]){for(let r=0;r<4;r++)s.line(432+d*(105+(r%2)*18),190+r*36,432+d*355-(r%2)*d*18,190+r*36,r%2?6:7);s.ring(432+d*250,398,62,11,{spin:d*14});s.ring(432+d*250,398,28,5,{spin:-d*9});s.line(432+d*350,350,432+d*350,480,5)}
  })});

P.levels.push({number:54,name:"Il relitto",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:29,tough:8},
  elements:P.compose(s=>{
    // Lo scafo, tre alberi e i rottami alla deriva
    s.arcs(432,240,226,32,148,12,{type:i=>i===3||i===8?'solid':'normal'});s.bars(262,352,602,352,6,{skip:i=>i===2});
    s.line(292,392,572,392,8);s.line(356,428,508,428,5);
    for(const[x,h]of[[330,70],[432,110],[534,70]]){s.line(x,322-h,x,322,h>80?4:3);s.arcs(x-68,300-h*.35,40,-48,48,2);}
    for(const d of[-1,1]){s.bars(432+d*340,232,432+d*250,215,2,{move:{dx:0,dy:12,period:5,phase:d*.2}});s.ring(432+d*300,300,34,7,{spin:d*9});s.peg(432+d*300,300,{type:'explosive'});
      s.line(432+d*355,372,432+d*240,372,4,{move:{dx:14,dy:0,period:6}});s.line(432+d*355,420,432+d*225,420,4,{move:{dx:-14,dy:0,period:5}});s.line(432+d*350,470,432+d*210,470,5)}
  })});

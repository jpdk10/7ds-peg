P.levels.push({number:35,name:"Torre dell'orologio",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:23,tough:6},
  elements:P.compose(s=>{
    // Dodici ore, due lancette e due pendoli
    s.arcs(432,322,148,0,360,12,{type:i=>i%4===1?'solid':'normal',skip:i=>i===8||i===9||i===3});s.ring(432,322,118,12);
    s.peg(432,322,{type:'solid',r:12});s.line(432,290,432,262,2,{spin:40,at:[432,322]});s.bars(432,250,432,215+5,1,{spin:9,at:[432,322]});
    for(const d of[-1,1]){const x=432+d*280;s.ring(x,380,40,8,{move:{dx:42,dy:0,period:5,phase:d>0?.5:0}});s.peg(x,380,{type:'solid',r:14,move:{dx:42,dy:0,period:5,phase:d>0?.5:0}});
      s.bars(x-70,195,x+70,195,3);s.line(x-60,235,x+60,235,4);s.line(x-40,285,x+40,285,3,{blink:i=>({period:4,on:.6,phase:i/3})});s.line(x-80,470,x+80,470,5)}
  })});

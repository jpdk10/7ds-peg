P.levels.push({number:41,name:"Il respiro",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:21,tough:7},
  elements:P.compose(s=>{
    // Un'onda che parte dal centro e attraversa gli anelli
    s.peg(432,326,{type:'solid',r:15});
    s.ring(432,326,46,8,{pulse:{amp:.17,period:6}});s.ring(432,326,88,15,{pulse:{amp:.1,period:6,phase:-.08}});s.ring(432,326,130,22,{pulse:{amp:.08,period:6,phase:-.16}});
    for(const d of[-1,1]){const x=432+d*272;s.ring(x,326,38,7,{pulse:{amp:.22,period:4,phase:.5}});s.peg(x,326,{type:'explosive'});s.arcs(x,326,84,-70,70,6,{type:i=>i%2?'solid':'normal'});s.arcs(x,326,84,110,250,6,{type:i=>i%2?'normal':'solid'});
      s.line(x-60,196,x+60,196,4);s.line(x-60,460,x+60,460,4)}
  })});

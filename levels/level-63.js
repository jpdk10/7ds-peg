P.levels.push({number:203,name:"Il ruscello",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:28,tough:5},
  elements:P.compose(s=>{
    // L'acqua scende fra i sassi e i funghi della riva
    const W=(o,k)=>t=>[70+724*t,o+42*Math.sin(t*Math.PI*3+k)];
    s.path(W(232,0),33,{move:i=>({dx:0,dy:6,period:4,phase:i/9})});s.path(W(272,0),33,{move:i=>({dx:0,dy:6,period:4,phase:i/9})});
    s.path(W(384,0),33,{move:i=>({dx:0,dy:6,period:5,phase:-i/9})});s.path(W(424,0),33,{move:i=>({dx:0,dy:6,period:5,phase:-i/9})});
    for(const[x,y]of[[190,372],[432,286],[674,372],[311,329],[553,329]])s.peg(x,y,{type:'bumper',r:14});
    s.line(345,440,519,440,6);s.line(374,478,490,478,4);for(const d of[-1,1])s.line(432+d*170,214,432+d*330,214,5)
  })});

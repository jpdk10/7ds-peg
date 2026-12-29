P.levels.push({number:20,name:"Gli orologiai",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:18,tough:2},
  elements:P.compose(s=>{
    // Ruote dentate che si incastrano
    const gear=(x,y,R,n,p)=>{s.arcs(x,y,R,0,360,Math.round(R/11),{spin:p});s.ring(x,y,R+27,n,{spin:p})};
    gear(282,322,78,14,16);gear(582,322,78,14,-16);s.ring(282,322,36,6,{spin:-10});s.ring(582,322,36,6,{spin:10});
    gear(105,220,32,7,-9);gear(759,220,32,7,9);gear(105,428,32,7,-9);gear(759,428,32,7,9);
    s.line(432,190,432,230,2);s.line(432,414,432,454,2)
  })});

P.levels.push({number:30,name:"Galassia",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:6,explosive:1},
  elements:P.compose(s=>{
    // Tre bracci a spirale e un anello esterno di stelle
    for(let k=0;k<3;k++)for(let i=0;i<5;i++){const a=k*2*Math.PI/3+i*.42,r=34+i*19;s.ring(432+Math.cos(a)*r,322+Math.sin(a)*r,0,1,{spin:24,at:[432,322]})}
    s.track(t=>[432+350*Math.cos(t*2*Math.PI),322+146*Math.sin(t*2*Math.PI)],34,-44);
    for(const d of[-1,1]){s.arcs(432+d*215,322,46,0,360,5,{spin:d*9});s.peg(432+d*215,322,{type:'solid',r:14});
      s.line(432+d*140,224,432+d*208,252,3,{blink:i=>({period:4,on:.6,phase:i/3})});s.line(432+d*140,420,432+d*208,392,3,{blink:i=>({period:4,on:.6,phase:i/3+.5})})}
  })});

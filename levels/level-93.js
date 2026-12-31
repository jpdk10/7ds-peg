P.levels.push({number:233,name:"La Via Lattea",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:21,tough:7},wells:[{x:432,y:325,r:140,f:540}],
  elements:P.compose(s=>{
    // Quattro bracci di stelle e tanta polvere che va e viene
    for(let k=0;k<4;k++)for(let i=0;i<7;i++){const a=k*Math.PI/2+i*.36,r=44+i*17.5;s.peg(432+Math.cos(a)*r,325+Math.sin(a)*r,{spin:34,at:[432,325],type:i===3&&k%2?'solid':'normal'})}
    s.peg(432,325,{type:'explosive'});
    for(const d of[-1,1]){for(let r=0;r<6;r++)s.line(432+d*(190+(r%2)*20),190+r*56,432+d*(350-(r%2)*20),190+r*56,r%2?4:5,{blink:i=>({period:6,on:.66,phase:i/5+r*.17}),type:i=>r===2&&i===2?'tough':'normal'});for(const y of[218,330,442])s.peg(432+d*270,y,{type:'solid',r:9})}
  })});

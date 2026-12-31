P.levels.push({number:226,name:"Il sistema solare",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:22,tough:6},wells:[{x:432,y:325,r:110,f:540}],
  elements:P.compose(s=>{
    // Cinque pianeti su quattro orbite, ognuno con le sue lune
    s.peg(432,325,{type:'explosive'});s.ring(432,325,34,6,{spin:6});
    const orb=(a,b)=>t=>[432+a*Math.cos(t*2*Math.PI),325+b*Math.sin(t*2*Math.PI)];
    s.track(orb(92,66),10,16);s.track(orb(170,98),16,-28);s.track(orb(256,126),24,42,{type:i=>i%8===0?'solid':'normal'});
    for(const d of[-1,1])for(const y of[200,450]){const x=432+d*336;s.ring(x,y,34,6,{spin:d*7});s.peg(x,y,{type:y<300?'solid':'normal',r:13})}
    for(const d of[-1,1]){s.line(432+d*350,268,432+d*350,382,4);s.line(432+d*308,290,432+d*308,360,3);s.line(432+d*220,176,432+d*270,190,2);s.line(432+d*220,474,432+d*270,460,2)}
  })});

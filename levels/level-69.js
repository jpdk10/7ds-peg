P.levels.push({number:209,name:"Il gufo",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Due occhi che ti seguono e un becco di ferro
    for(const d of[-1,1]){const x=432+d*98;s.ring(x,282,76,14,{skip:i=>d>0?i===7:i===0});s.arcs(x,282,44,0,360,6,{spin:d*9});s.peg(x,282,{type:'bumper',r:18});
      s.line(432+d*70,186,432+d*190,170,4);s.path(t=>[432+d*(212+92*Math.sin(t*Math.PI)),205+250*t],33);s.path(t=>[432+d*(212+48*Math.sin(t*Math.PI)),250+160*t],33);
      s.line(432+d*330,190,432+d*330,240,2);s.line(432+d*340,440,432+d*340,480,2);s.line(432+d*70,484,432+d*150,484,3)}
    s.edge(410,334,423,376,2,{type:'solid'});s.edge(454,334,441,376,2,{type:'solid'});
    for(let r=0;r<3;r++)s.line(432-(66-r*16),412+r*30,432+(66-r*16),412+r*30,5-r,{blink:i=>({period:5,on:.68,phase:i/5+r*.2})})
  })});

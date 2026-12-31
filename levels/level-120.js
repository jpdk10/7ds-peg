P.levels.push({number:260,name:"L'ultimo trono",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:33,tough:9},wind:{force:120,period:10},wells:[{x:432,y:330,r:115,f:540}],doors:[[96,440,768,210]],
  elements:P.compose(s=>{
    // L'ultima prova: vento, portali, funghi, sigilli e una stella nel cuore del trono
    s.peg(432,330,{type:'explosive',seal:'a'});s.ring(432,330,36,6,{spin:6,seal:'a'});s.arcs(432,330,68,0,360,8,{spin:-12,type:i=>i%4===1?'solid':'normal',seal:i=>i%4===1?null:'b'});s.ring(432,330,100,16,{spin:24});
    s.track(t=>[432+128*Math.cos(t*2*Math.PI),330+128*Math.sin(t*2*Math.PI)],16,-34,{type:i=>i===0?'key':i===8?'solid':'normal',key:'b',skip:i=>i%4===2});
    for(const d of[-1,1]){const x=432+d*222;s.ring(x,250,42,8,{spin:d*9,seal:d>0?'b':null});s.peg(x,250,{type:d<0?'key':'bumper',key:'a',r:d<0?13:16,seal:d<0?'b':null});s.ring(x,410,42,8,{spin:-d*9,blink:i=>({period:7,on:.7,phase:i/8})});s.peg(x,410,{type:'bumper',r:15});
      s.line(432+d*150,176,432+d*284,176,5);s.line(432+d*150,484,432+d*284,484,5);s.line(432+d*(d<0?336:340),d<0?190:270,432+d*(d<0?336:340),d<0?380:480,6,{type:i=>i%5===2?'solid':'normal'});s.line(432+d*(d<0?300:300),d<0?330:330,432+d*300,330,1)}
    s.line(396,176,468,176,3)
  })});

P.levels.push({number:28,name:"Cuore",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:24,tough:5},
  elements:P.compose(s=>{
    const heart=(k,y0)=>t=>{const a=t*2*Math.PI;return[432+16*k*Math.sin(a)**3,y0-k*(13*Math.cos(a)-3.6*Math.cos(2*a)-1.4*Math.cos(3*a)-.4*Math.cos(4*a))]};
    s.track(heart(9.4,305),20,28);s.ring(432,325,54,10,{spin:-14});
    s.peg(432,325,{type:'solid',r:15});
    for(const d of[-1,1]){const x=432+d*285;s.arcs(x,322,86,0,360,9,{spin:d*20,skip:i=>i%3===2});s.ring(x,322,46,7,{blink:i=>({period:5,on:.65,phase:i/7})});s.peg(x,322);s.line(x-50,460,x+50,460,3);s.line(x-50,190,x+50,190,3)}
  })});

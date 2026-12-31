P.levels.push({number:212,name:"La regina del bosco",arena:{start:{x:432,y:120}},balls:7,objective:{clear:['target']},random:{target:32,tough:8},
  elements:P.compose(s=>{
    // Il trono di rami, la corona e la sua guardia di funghi che cammina
    s.track(t=>[432+352*Math.cos(t*2*Math.PI),326+142*Math.sin(t*2*Math.PI)],32,46,{type:i=>i%8===0?'bumper':'normal'});
    for(const d of[-1,1]){const x=432+d*206;s.ring(x,326,56,10,{spin:d*11});s.ring(x,326,26,4,{spin:-d*6});s.path(t=>[432+d*(98+14*Math.sin(t*Math.PI)),226+200*t],34,{blink:i=>({period:6,on:.68,phase:i/7})})}
    const c=[[362,282],[386,236],[409,272],[432,226],[455,272],[478,236],[502,282]];for(const q of c)s.peg(...q);s.bars(370,307,494,307,3,{type:'tough'});
    s.arcs(432,374,46,0,360,6,{spin:-10,type:i=>i%3===0?'solid':'normal'});s.peg(432,374,{type:'explosive'});s.line(384,442,480,442,4)
  })});

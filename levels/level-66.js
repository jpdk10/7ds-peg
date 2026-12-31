P.levels.push({number:206,name:"La tana della volpe",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:22,tough:5},
  elements:P.compose(s=>{
    // Una galleria a spirale scavata sotto le radici
    const sp=(t,k)=>{const a=.4+t*4.3*Math.PI,r=30+t*k;return[432+r*1.62*Math.cos(a),326+r*.98*Math.sin(a)]};
    s.path(t=>sp(t,122),29.5,{type:i=>i%8===5?'solid':'normal'});s.peg(432,326,{type:'explosive'});
    for(const d of[-1,1])for(const y of[205,446]){s.peg(432+d*285,y,{type:'bumper',r:16});s.ring(432+d*285,y,42,8,{spin:d*(y>300?9:-9),skip:i=>i===0})}
    for(const d of[-1,1])s.line(432+d*350,268,432+d*350,384,4)
  })});

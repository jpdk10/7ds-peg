P.levels.push({number:236,name:"Il buco nero",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:30,tough:8},wells:[{x:432,y:325,r:215,f:575}],
  elements:P.compose(s=>{
    // Più ci si avvicina, più tutto corre. E da qui non esce niente facilmente
    s.peg(432,325,{type:'solid',r:20});s.ring(432,325,46,8,{spin:4});s.arcs(432,325,74,0,360,8,{spin:-8,type:i=>i%4===1?'solid':'normal',skip:i=>i%4===3});s.ring(432,325,101,15,{spin:14});s.arcs(432,325,129,0,360,14,{spin:-26,skip:i=>i%7===0,type:i=>i%7===3?'solid':'normal'});
    s.track(t=>[432+346*Math.cos(t*2*Math.PI),325+153*Math.sin(t*2*Math.PI)],30,60,{blink:i=>({period:8,on:.72,phase:(i%6)/6}),skip:i=>i===7||i===8||i===22||i===23});
    for(const d of[-1,1]){const x=432+d*226;s.ring(x,325,38,7,{spin:d*7});s.peg(x,325,{type:'explosive'});for(const y of[172,478])s.line(432+d*362,y,432+d*310,y,3)}
  })});

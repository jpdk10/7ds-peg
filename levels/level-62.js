P.levels.push({number:202,name:"Il cerchio delle fate",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:23,tough:4},
  elements:P.compose(s=>{
    // Funghi e fiori si alternano in un girotondo
    s.ring(432,325,128,14,{type:i=>i%2?'bumper':'normal',spin:40,r:0});s.ring(432,325,84,14,{spin:-20});s.ring(432,325,44,7,{spin:12});s.peg(432,325,{type:'special'});
    for(const d of[-1,1]){const x=432+d*285;s.closed(t=>[x+74*Math.cos(t*2*Math.PI),325+128*Math.sin(t*2*Math.PI)],17);s.ring(x,268,24,4,{spin:d*8});s.ring(x,382,24,4,{spin:-d*8});s.peg(x,325,{type:'bumper',r:15})}
    s.line(362,482,502,482,5);s.line(362,167,502,167,5)
  })});

P.levels.push({number:16,name:"Infinito",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:19,tough:2},
  elements:P.compose(s=>{
    // Una sola fila percorre il segno dell'infinito
    s.track(t=>{const a=t*2*Math.PI,d=1+Math.sin(a)**2;return[432+345*Math.cos(a)/d,322+355*Math.sin(a)*Math.cos(a)/d]},27,38);
    for(const x of[232,632]){s.ring(x,322,38,7,{spin:x<432?-8:8});s.peg(x,322)}
    s.arcs(432,112,110,55,125,4);s.arcs(432,532,110,235,305,4);
    for(const x of[80,784]){s.line(x,190,x,225,2);s.line(x,420,x,460,2)}s.line(180,480,320,480,4);s.line(684,480,544,480,4)
  })});

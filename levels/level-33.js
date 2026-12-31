P.levels.push({number:33,name:"Occhio del ciclone",arena:{start:{x:432,y:120}},balls:15,objective:{clear:['target']},random:{target:19,tough:6},
  elements:P.compose(s=>{
    // Quattro anelli che girano a velocità diverse, ognuno con il suo varco
    s.ring(432,322,26,4,{spin:5});s.arcs(432,322,58,0,360,6,{spin:-10,skip:i=>i===0});s.arcs(432,322,90,0,360,10,{spin:15,skip:i=>i===0||i===5});
    s.ring(432,322,120,18,{spin:-22,skip:i=>i%6===0});s.arcs(432,322,150,-52,52,6,{type:i=>i%3===1?'solid':'normal'});s.arcs(432,322,150,128,232,6,{type:i=>i%3===1?'solid':'normal'});
    for(const d of[-1,1])for(let k=0;k<5;k++)s.path(t=>[432+d*(195+175*t),205+k*58+18*Math.sin(t*Math.PI*2+k)],44,k%2?{blink:i=>({period:5,on:.6,phase:i/4+k*.1})}:{move:{dx:0,dy:9,period:4+k}})
  })});

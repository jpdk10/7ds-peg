P.levels.push({number:229,name:"Le comete",arena:{start:{x:432,y:120}},balls:7,objective:{clear:['target']},random:{target:31,tough:7},wells:[{x:200,y:400,r:110,f:500},{x:664,y:400,r:110,f:500}],
  elements:P.compose(s=>{
    // Attraversano il cielo in cerchio trascinando la coda
    const com=(cx,cy,a,b,p,n)=>{const f=t=>[cx+a*Math.cos(t*2*Math.PI),cy+b*Math.sin(t*2*Math.PI)];s.track(f,n,p,{type:i=>i%8===0?'solid':'normal',skip:i=>i%8>5})};
    com(432,322,350,132,40,32);com(432,322,262,96,-30,24);
    for(const x of[200,664]){s.peg(x,400-78,{type:'explosive'})}
    s.ring(432,322,58,10,{spin:12});s.ring(432,322,26,4,{spin:-6});for(const x of[340,524])s.peg(x,322);
    for(const d of[-1,1]){s.line(432+d*366,182,432+d*330,214,2);s.line(432+d*366,462,432+d*330,430,2);s.line(432+d*100,276,432+d*128,268,2);s.line(432+d*100,368,432+d*128,376,2)}s.line(372,482,492,482,5,{skip:i=>i===2})
  })});

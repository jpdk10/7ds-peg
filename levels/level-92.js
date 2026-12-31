P.levels.push({number:232,name:"La congiunzione",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:28,tough:7},wells:[{x:168,y:320,r:95,f:520},{x:432,y:320,r:95,f:-520},{x:696,y:320,r:95,f:520}],
  elements:P.compose(s=>{
    // Tre pianeti in fila: i laterali attirano, quello al centro scaccia
    for(const[x,q]of[[168,9],[432,-9],[696,9]]){s.peg(x,320,{type:'solid',r:18});s.ring(x,320,52,9,{spin:q});s.arcs(x,320,90,0,360,9,{spin:-q*2,skip:i=>i%3===1})}
    for(let i=0;i<4;i++)s.line(300+(i>1?264:0),i%2?344:226,300+(i>1?264:0),i%2?422:292,3);s.path(t=>[70+724*t,470-16*Math.sin(t*Math.PI*6)],35,{type:i=>i%7===3?'tough':'normal'});s.path(t=>[70+724*t,188+14*Math.sin(t*Math.PI*6)],35,{skip:i=>i%7===6});
  })});

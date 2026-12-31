P.levels.push({number:217,name:"La miniera",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:26,tough:6},doors:[[80,214,784,438]],
  elements:P.compose(s=>{
    // I carrelli corrono sul binario chiuso, fra una galleria e l'altra
    const oval=(cx,cy,a,b)=>t=>[cx+a*Math.sign(Math.cos(t*2*Math.PI))*Math.abs(Math.cos(t*2*Math.PI))**.62,cy+b*Math.sign(Math.sin(t*2*Math.PI))*Math.abs(Math.sin(t*2*Math.PI))**.62];
    s.track(oval(432,326,270,104),30,38,{skip:i=>i%6===5});s.track(oval(432,326,205,58),20,-26,{type:i=>i%10===0?'solid':'normal'});
    s.line(322,326,542,326,7,{type:i=>i===3?'explosive':'normal'});s.line(200,186,664,186,13,{skip:i=>i===6});s.line(200,470,664,470,13,{skip:i=>i===6});
    for(const d of[-1,1]){s.line(432+d*352,d<0?270:200,432+d*352,d<0?460:380,5);s.line(432+d*318,d<0?300:250,432+d*318,d<0?420:350,3)}
  })});

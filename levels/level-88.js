P.levels.push({number:228,name:"La stella nemica",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:6},wells:[{x:250,y:330,r:120,f:-560},{x:614,y:330,r:120,f:-560}],
  elements:P.compose(s=>{
    // Due soli respingono la pallina: vanno presi di lato o dal basso
    for(const x of[250,614]){s.ring(x,330,30,6,{spin:8});s.ring(x,330,64,12,{spin:-14});s.arcs(x,330,100,0,360,10,{spin:22,skip:i=>i%5===0,type:i=>i%5===2?'solid':'normal'})}
    s.line(432,182,432,474,9,{type:i=>i%4===2?'tough':'normal'});for(const d of[-1,1]){s.path(t=>[432+d*(330+26*Math.sin(t*Math.PI*2)),180+300*t],36);s.line(432+d*50,180,432+d*270,180,7);s.line(432+d*50,476,432+d*270,476,7)}
  })});

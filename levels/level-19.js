P.levels.push({number:19,name:"Montagne russe",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:20,tough:3},
  elements:P.compose(s=>{
    // Il trenino sale e scende, poi rientra da sotto
    s.track(t=>{const a=t*2*Math.PI,x=432-345*Math.cos(a);return[x,268+46*Math.sin((x-87)/690*Math.PI*4)-52*Math.sin(a)]},35,44);
    for(const[x,y,R]of[[168,470,72],[344,455,60],[520,470,72],[696,455,60]]){s.arcs(x,y,R,195,345,4);s.ring(x,y,30,3,{from:215,to:325})}
  })});

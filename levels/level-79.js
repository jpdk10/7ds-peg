P.levels.push({number:219,name:"Eco",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:19,tough:6},doors:[[210,326,654,326]],
  elements:P.compose(s=>{
    // Un suono che entra a sinistra e torna da destra
    for(const[x,q]of[[210,0],[654,.5]])for(const[r,n]of[[52,8],[92,14],[132,20]])s.ring(x,326,r,n,{pulse:{amp:.05,period:4,phase:q-r/300},type:r===92?i=>i%7===3?'solid':'normal':'normal'});
    s.line(432,186,432,466,8,{type:i=>i%3===1?'tough':'normal'});for(const d of[-1,1])for(const y of[180,472]){s.line(432+d*38,y,432+d*76,y,2);s.line(432+d*362,y,432+d*340,y,1)}
  })});

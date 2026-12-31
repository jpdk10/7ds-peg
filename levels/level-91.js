P.levels.push({number:231,name:"La pulsar",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:26,tough:7},wells:[{x:432,y:325,r:165,f:560,period:7}],
  elements:P.compose(s=>{
    // Attira, poi respinge: il momento del tiro conta quanto la mira
    for(const[r,n,q]of[[36,6,0],[76,12,.12],[118,18,.24]])s.ring(432,325,r,n,{pulse:{amp:.1,period:7,phase:q},type:r===76?i=>i%6===1?'solid':'normal':'normal'});s.peg(432,325,{type:'explosive'});
    for(const d of[-1,1]){for(let k=0;k<3;k++)s.path(t=>[432+d*(186+k*58+10*Math.sin(t*7+k)),196+260*t],34,k===1?{blink:i=>({period:7,on:.62,phase:i/8})}:{});s.line(432+d*50,172,432+d*140,172,4);s.line(432+d*50,482,432+d*140,482,4)}
  })});

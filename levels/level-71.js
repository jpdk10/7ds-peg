P.levels.push({number:211,name:"La ragnatela",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:7},
  elements:P.compose(s=>{
    // Fili tesi e un ragno che va su e giù
    const p=(k,r)=>[432+Math.cos(k*Math.PI/6)*r*2.2,322+Math.sin(k*Math.PI/6)*r];
    for(let k=0;k<12;k++){for(const r of[52,100,150])if(!(r===52&&k%2))s.peg(...p(k,r));for(const r of[100,150])if((k+(r>120))%3)s.edge(...p(k,r),...p(k+1,r),21,{type:(k+r)%5===1?'solid':'normal'})}
    s.peg(432,322,{type:'bumper',r:17,move:{dx:0,dy:24,period:4}});for(const d of[-1,1]){s.peg(432+d*165,322,{type:'bumper',r:13,move:{dx:0,dy:26,period:5,phase:d*.25}});for(const y of[182,462])s.line(432+d*365,y,432+d*300,y,3)}
  })});

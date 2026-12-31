P.levels.push({number:223,name:"Il caleidoscopio",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:7},doors:[[128,326,736,326]],
  elements:P.compose(s=>{
    // Tutto si ripete sei volte e niente resta fermo
    for(let k=0;k<6;k++){const a=k*Math.PI/3,P=(r,b)=>[432+Math.cos(a+b)*r,326+Math.sin(a+b)*r];
      s.peg(...P(42,0),{spin:16,at:[432,326]});for(const b of[-.24,.24])s.peg(...P(78,b),{spin:16,at:[432,326]});s.edge(...P(100,.25),...P(100,.8),4,{spin:-22,at:[432,326],type:k%3?'normal':'solid'});for(const b of[-.2,0,.2])s.peg(...P(140,b),{spin:30,at:[432,326]})}
    s.peg(432,326,{type:'explosive'});
    for(const d of[-1,1]){const x=432+d*304;s.ring(x,326,48,8,{spin:d*8});for(const y of[204,448]){s.ring(x,y,34,6,{spin:-d*8});s.peg(x,y,{type:y<300?'solid':'explosive'})}s.line(432+d*200,186,432+d*240,186,2);s.line(432+d*200,466,432+d*240,466,2)}
  })});

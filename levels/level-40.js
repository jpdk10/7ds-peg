P.levels.push({number:40,name:"La rete",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Fili tesi fra i nodi: alcuni si spezzano e si ricompongono
    const p=(k,r)=>[432+Math.cos((k*36+18)*Math.PI/180)*r*2.15,328+Math.sin((k*36+18)*Math.PI/180)*r];
    for(let k=0;k<10;k++){s.peg(...p(k,58));for(const r of[100,146]){s.peg(...p(k,r));s.edge(...p(k,r),...p(k+1,r),r===100?21:21,{type:k%5===2?'tough':'normal',...(k%3===0?{blink:{period:6,on:.62,phase:k/10+r/300}}:{})})}}
    s.peg(432,328,{type:'explosive'});s.peg(390,328);s.peg(474,328)
  })});

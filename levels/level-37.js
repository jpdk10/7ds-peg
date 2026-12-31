P.levels.push({number:37,name:"I mantici",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:21,tough:6},
  elements:P.compose(s=>{
    // Cerchi che si gonfiano e si sgonfiano, con una carica al centro
    for(const[x,q]of[[175,0],[689,.5]]){s.ring(x,290,56,9,{pulse:{amp:.24,period:5,phase:q}});s.peg(x,290,{type:'explosive'});s.arcs(x,470,92,205,335,5);s.line(x-40,440,x+40,440,3)}
    s.ring(432,325,100,16,{pulse:{amp:.14,period:6,phase:.25}});s.ring(432,325,52,8,{pulse:{amp:.2,period:6,phase:.25}});s.peg(432,325,{type:'explosive'});
    for(const d of[-1,1]){s.line(432+d*345,190,432+d*200,190,5);s.line(432+d*358,380,432+d*358,470,3)}s.line(372,470,492,470,4)
  })});

P.levels.push({number:234,name:"Le stelle gemelle",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:24,tough:8},wells:[{x:290,y:325,r:120,f:540},{x:574,y:325,r:120,f:-540}],
  elements:P.compose(s=>{
    // Una attira e una respinge, con due convogli che corrono sull'otto
    s.track(t=>{const a=t*2*Math.PI;return[432+246*Math.sin(a),325+104*Math.sin(2*a)]},30,40,{skip:i=>i>6&&i<23||i>28});
    for(const[x,q]of[[290,1],[574,-1]]){s.peg(x,325,{type:q>0?'explosive':'solid',r:q>0?11.5:15});s.ring(x,325,44,8,{spin:q*8})}
    for(const d of[-1,1]){const x=432+d*330;s.arcs(x,325,58,d>0?-95:85,d>0?95:275,5);s.ring(x,325,24,4,{spin:-d*6});s.line(x-32,190,x+32,190,3);s.line(x-16,226,x+16,226,2);s.line(x-32,460,x+32,460,3);s.line(x-16,424,x+16,424,2)}
    s.line(360,184,504,184,5);s.line(360,466,504,466,5);s.line(432,226,432,254,2);s.line(432,396,432,424,2)
  })});

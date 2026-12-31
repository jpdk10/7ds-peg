P.levels.push({number:235,name:"La pioggia di meteore",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:8},wells:[{x:150,y:240,r:100,f:-520},{x:714,y:240,r:100,f:-520},{x:432,y:400,r:125,f:540}],
  elements:P.compose(s=>{
    // Sassi di ferro in caduta obliqua fra file di stelle
    for(let i=0;i<6;i++){const x=120+i*125,q=i*.17,m={dx:-22,dy:26,period:5,phase:q};s.peg(x,246+(i%2)*36,{type:'solid',r:14,move:m});for(let k=1;k<4;k++)s.peg(x+k*18,246+(i%2)*36-k*21,{move:m})}
    s.ring(432,400,40,7,{spin:8});s.peg(432,400,{type:'explosive'});s.arcs(432,400,76,150,390,7,{type:i=>i%3===1?'tough':'normal'});
    for(const d of[-1,1]){for(let r=0;r<4;r++)s.line(432+d*(130+(r%2)*20),344+r*44,432+d*(350-(r%2)*20),344+r*44,r%2?6:7,r%2?{blink:i=>({period:5,on:.66,phase:i/6})}:{})}
  })});

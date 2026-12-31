P.levels.push({number:246,name:"Il treno",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:26,tough:8},
  elements:P.compose(s=>{
    // La locomotiva, due vagoni chiusi a chiave e le ruote che girano
    const wh=(x,p)=>{s.arcs(x,424,30,0,360,4,{spin:p});s.peg(x,424,{type:'solid',r:11})};for(const x of[150,240,358,448,574,664,754])wh(x,x>560?6:7);
    for(const[x,k]of[[195,'a'],[403,'b']]){s.bars(x-84,290,x+84,290,4,{type:'solid',skip:i=>i===(k==='a'?1:2)});for(let r=0;r<3;r++)s.line(x-72,314+r*27,x+72,314+r*27,r%2?5:6,{seal:k})}
    s.bars(520,250,520,380,3);s.bars(536,242,606,242,2);s.line(552,272,592,272,2);s.peg(572,300,{type:'key',key:'a',r:13});s.bars(620,300,770,300,4);for(let r=0;r<2;r++)s.line(624,328+r*32,780,328+r*32,6);s.bars(724,250,724,284,1);s.line(700,232,748,232,3);
    s.path(t=>[690-590*t,196+22*Math.sin(t*12)],35,{move:i=>({dx:0,dy:8,period:3,phase:-i/6})});s.peg(300,259,{type:'key',key:'b',r:13,move:{dx:120,dy:0,period:8}});
    s.line(66,484,800,484,21,{type:i=>i%5===2?'solid':'normal'})
  })});

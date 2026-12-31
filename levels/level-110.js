P.levels.push({number:250,name:"Anime erranti",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:27,tough:7},doors:[[110,440,754,200],[754,440,110,200]],
  elements:P.compose(s=>{
    // Compaiono, attraversano i portali e svaniscono
    const soul=(x,y,q,dx)=>{const m={dx,dy:10,period:7,phase:q},b={period:8,on:.7,phase:q};s.ring(x,y,31,5,{from:180,to:360,move:m,blink:b});for(let i=-1;i<2;i++)s.peg(x+i*24,y+26+(i?0:10),{move:m,blink:b});s.peg(x,y,{type:'solid',r:8,move:m})};
    soul(250,220,0,26);soul(432,214,.3,-26);soul(614,220,.6,26);soul(250,350,.5,-26);soul(432,340,.8,26);soul(614,350,.1,-26);
    for(const x of[110,754])for(const y of[200,440])s.ring(x,y,45,8,{spin:y>300?9:-9});for(const d of[-1,1]){s.line(432+d*322,268,432+d*322,372,4);s.line(432+d*280,290,432+d*280,350,3)}
    s.path(t=>[196+472*t,440+14*Math.sin(t*14)],35,{type:i=>i%6===3?'tough':'normal'});s.line(180,484,684,484,14,{skip:i=>i%7===3})
  })});

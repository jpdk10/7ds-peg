P.levels.push({number:221,name:"Il lago sotterraneo",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:22,tough:7},doors:[[190,210,190,440],[674,210,674,440]],
  elements:P.compose(s=>{
    // Sopra la volta della grotta, sotto il suo riflesso che trema
    for(const x of[190,674])for(const y of[210,440])s.ring(x,y,44,8,y>300?{pulse:{amp:.06,period:3}}:{});
    s.bars(76,326,788,326,14,{type:i=>i%5===2?'solid':'normal',move:i=>({dx:0,dy:5,period:4,phase:i/7})});
    const f=(y,m)=>{s.path(t=>[262+340*t,y-m*62*Math.sin(t*Math.PI)],34,m<0?{move:i=>({dx:9,dy:0,period:3,phase:i/6})}:{});s.path(t=>[292+280*t,y+m*36-m*62*Math.sin(t*Math.PI)],34,m<0?{move:i=>({dx:-9,dy:0,period:3,phase:i/6})}:{})};f(250,1);f(402,-1);
    for(const d of[-1,1]){s.line(432+d*352,180,432+d*352,284,4);s.line(432+d*352,368,432+d*352,476,4);s.line(432+d*317,180,432+d*317,284,4);s.line(432+d*317,368,432+d*317,476,4)}s.line(400,284,464,284,3);s.line(400,368,464,368,3)
  })});

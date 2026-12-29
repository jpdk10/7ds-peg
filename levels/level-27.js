P.levels.push({number:27,name:"Doppia elica",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:24,tough:5},
  elements:P.compose(s=>{
    // Due filamenti che ondeggiano in senso opposto
    for(const d of[0,.5])s.line(82+d*50,295,732+d*50,295,14,{move:i=>({dx:0,dy:92,period:9,phase:i/14*1.5+d})});
    s.bars(110,455,754,455,9,{skip:i=>i%3===1});s.line(180,425,684,425,8,{blink:i=>({period:5,on:.6,phase:i/8})})
  })});

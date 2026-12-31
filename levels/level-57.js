P.levels.push({number:57,name:"Doppio vortice",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:8},
  elements:P.compose(s=>{
    for(const[x,p]of[[226,20],[638,-20]]){s.peg(x,326,{type:'explosive'});
      for(let k=0;k<4;k++)for(let i=0;i<5;i++){const a=k*Math.PI/2+i*.36*Math.sign(p),r=40+i*24;s.peg(x+Math.cos(a)*r,326+Math.sin(a)*r,{spin:p,at:[x,326],pulse:{amp:.05,period:5},type:i===4&&k%2?'solid':'normal'})}}
    s.path(t=>[432+16*Math.sin(t*9),190+290*t],34,{blink:i=>({period:5,on:.64,phase:i/9})});
    for(const x of[74,790])s.line(x,195,x,250,2),s.line(x,405,x,465,2);
    for(const d of[-1,1]){s.line(432+d*62,208,432+d*110,192,2);s.line(432+d*62,445,432+d*105,472,2);s.line(432+d*310,196,432+d*270,186,2);}
  })});

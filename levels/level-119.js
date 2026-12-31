P.levels.push({number:259,name:"Il drago",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:32,tough:9},wells:[{x:714,y:250,r:105,f:-540}],
  elements:P.compose(s=>{
    // Il corpo serpeggia per tutto il campo; la testa soffia via la pallina
    s.path(t=>[84+560*t,300+68*Math.sin(t*Math.PI*3.2+.6)],31,{move:i=>({dx:0,dy:12,period:5,phase:-i/14}),type:i=>i%7===3?'solid':'normal'});
    s.path(t=>[84+560*t,354+68*Math.sin(t*Math.PI*3.2+.6)],36,{move:i=>({dx:0,dy:12,period:5,phase:-i*36/31/14})});
    s.ring(714,250,46,8,{spin:10,type:i=>i%4===0?'solid':'normal'});s.peg(714,250,{type:'explosive'});for(let k=0;k<5;k++)s.peg(790-k*9,310+k*36,{type:'tough'});for(let k=0;k<4;k++)s.line(700-k*14,326+k*42,744-k*10,326+k*42,2);
    s.line(90,180,300,180,7,{blink:i=>({period:6,on:.68,phase:i/7})});s.line(420,180,630,180,7,{blink:i=>({period:6,on:.68,phase:i/7})});s.line(84,484,640,484,15,{skip:i=>i%5===2});s.peg(330,440,{type:'bumper',r:15});s.peg(480,226,{type:'bumper',r:15})
  })});

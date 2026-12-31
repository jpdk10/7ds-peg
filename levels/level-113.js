P.levels.push({number:253,name:"Le catene",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:22,tough:8},
  elements:P.compose(s=>{
    // Anelli di ferro incatenati alle pareti: ogni chiave ne libera la metà
    for(const[y,k,q]of[[218,'a',0],[316,'b',.4],[414,'a',.7]])for(let i=0;i<5;i++){const x=112+i*160,m={dx:0,dy:9,period:5,phase:q+i*.2};s.ring(x,y,28,6,{move:m,seal:i%2?null:k});if(i<4)s.edge(x+46,y,x+114,y,8,{type:'solid',move:{...m,phase:q+(i+.5)*.2}});if(i%2===0)s.peg(x,y,{type:'tough',move:m,seal:k})}
    for(let i=0;i<4;i++)for(const y of[267,365]){const x=192+160*i,k=y<300&&i===2?'b':y>300&&i===1?'a':null;if(k)s.peg(x,y,{type:'key',key:k,r:13});else s.line(x-15,y,x+15,y,2)}
    s.line(80,482,784,482,18,{skip:i=>i%5===2,blink:i=>({period:6,on:.7,phase:(i%3)/3})})
  })});

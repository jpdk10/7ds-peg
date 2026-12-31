P.levels.push({number:31,name:"Il telaio",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:24,tough:6},
  elements:P.compose(s=>{
    // Fili intrecciati in diagonale
    for(let r=0;r<5;r++)for(let k=0;k<11;k++){const x=92+k*68,y=195+r*66,u=(r+k)%2?1:-1;
      if((r*11+k)%5===4)s.peg(x,y,{blink:{period:6,on:.6,phase:(k%4)/4}});else if((r*11+k)%13===6)s.peg(x,y,{type:'solid',r:12});else s.edge(x-20,y-20*u,x+20,y+20*u,2)}
  })});

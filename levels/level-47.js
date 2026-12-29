P.levels.push({number:47,name:"I pendoli",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:6},
  elements:P.compose(s=>{
    // Quattro pendoli sfasati: più in basso si va, più corrono
    for(let i=0;i<4;i++){const x=150+188*i,at=k=>({dx:k*13,dy:0,period:6,phase:i*.25});
      s.bars(x-42,192,x+42,192,2);for(let k=1;k<6;k++)s.peg(x,192+k*32,{move:at(k)});
      const m=at(5.4);s.peg(x,418,{type:'solid',r:12,move:m});for(let j=0;j<7;j++){const a=(j*51.4+90)*Math.PI/180;s.peg(x+Math.cos(a)*31,418+Math.sin(a)*31,{move:m})}}
    s.line(75,484,789,484,16,{skip:i=>i%5===2});for(const x of[244,432,620]){s.peg(x,196);s.peg(x,232)}
  })});

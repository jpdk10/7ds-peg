P.levels.push({number:214,name:"Il pozzo",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:27,tough:5},doors:[[432,462,92,184]],
  elements:P.compose(s=>{
    // In fondo al pozzo c'è un passaggio che riporta in cima
    for(const d of[-1,1]){s.bars(432+d*66,250,432+d*66,440,4,{type:i=>i===1?'tough':'normal'});s.line(432+d*105,200,432+d*105,470,8);
      for(let k=0;k<3;k++)s.arcs(432+d*232,325,56+k*40,d>0?-75:105,d>0?75:255,5+k*2-(k>1?1:0),{skip:i=>(i+k)%4===3});s.line(432+d*145,232,432+d*215,232,3);s.line(432+d*145,420,432+d*215,420,3);s.ring(432+d*215,325,34,6,{spin:d*9})}
    for(let r=0;r<4;r++)s.line(432-(r%2?17:34),248+r*46,432+(r%2?17:34),248+r*46,r%2?2:3,{move:{dx:r%2?7:-7,dy:0,period:3+r}})
  })});

P.levels.push({number:242,name:"I pistoni",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:23,tough:7},
  elements:P.compose(s=>{
    // Salgono e scendono a turno: spingono la pallina nei cilindri
    for(let i=0;i<6;i++){const x=106+i*130.4,m={dx:0,dy:30,period:5,phase:i/6};s.bars(x-34,300,x+34,300,1,{type:'solid',move:m});for(let k=1;k<4;k++)s.peg(x,300+k*28,{move:m,type:k===3?'tough':'normal'});
      for(const y of[190,218])s.line(x-17,y,x+17,y,2,{seal:i%2?'a':null});s.line(x-26,462,x+26,462,3)}
    for(let i=0;i<5;i++){const x=171.2+i*130.4;s.line(x,200,x,424,7,{type:j=>j===3&&i%2?'solid':'normal',seal:j=>j>3&&i%2===0?'a':null})}
    s.peg(432-65.2*0,484,{type:'key',key:'a',r:9})
  })});

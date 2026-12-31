P.levels.push({number:247,name:"Gli ascensori",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:22,tough:8},
  elements:P.compose(s=>{
    // Sei cabine fra i piani; quelle chiuse si aprono con la chiave in cima e quella in fondo
    for(let i=0;i<6;i++){const x=102+i*132,m={dx:0,dy:(i%2?-1:1)*52,period:9,phase:i*.13},k=i===1||i===4?'a':i===2||i===3?'b':null;s.bars(x-34,300,x+34,300,1,{type:i%2?'solid':'normal',move:m});s.bars(x-34,376,x+34,376,1,{type:i%2?'normal':'solid',move:m});for(const y of[326,350])s.line(x-24,y,x+24,y,3,{move:m,seal:k})}
    for(let i=0;i<5;i++)s.line(168+i*132,196,168+i*132,470,9,{type:j=>j===4&&i%2===0?'solid':'normal',skip:j=>j===2&&i%2});
    s.line(66,180,138,180,3);s.line(726,180,798,180,3);s.peg(498,182,{type:'key',key:'a',r:13});s.peg(366,474,{type:'key',key:'b',r:13});s.line(66,484,138,484,3);s.line(726,484,798,484,3);s.line(546,484,582,484,2);s.line(212,186,252,186,2);s.line(612,186,652,186,2)
  })});

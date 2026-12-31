P.levels.push({number:238,name:"Due chiavi",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:21,tough:6},
  elements:P.compose(s=>{
    // Ogni stanza nasconde la chiave dell'altra
    for(const[d,k,q]of[[-1,'a','b'],[1,'b','a']]){const x=432+d*200;s.bars(x-110,210,x+110,210,5,{seal:k});s.bars(x-124,226,x-124,430,4,{type:i=>i===2?'solid':'normal'});s.bars(x+124,226,x+124,430,4,{type:i=>i===1?'solid':'normal'});
      for(let r=0;r<4;r++)s.line(x-(r%2?66:88),250+r*42,x+(r%2?66:88),250+r*42,r%2?4:5,{seal:r<2?k:null});s.line(x-88,446,x+88,446,5,{skip:i=>i===2});s.peg(x,456,{type:'key',key:q,r:14})}
    s.line(100,176,764,176,17,{skip:i=>i===8});s.line(432,250,432,440,5);s.line(60,484,804,484,20,{skip:i=>i%5===2})
  })});

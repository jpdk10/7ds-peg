P.levels.push({number:243,name:"La catena di chiavi",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:23,tough:7},
  elements:P.compose(s=>{
    // La chiave gialla apre quella azzurra, l'azzurra apre quella rosa
    s.ring(160,250,36,4,{spin:9});s.peg(160,250,{type:'key',key:'a',r:14});for(const y of[176,324])s.line(112,y,208,y,4);
    s.ring(704,250,36,4,{spin:-9,seal:'a'});s.peg(704,250,{type:'key',key:'b',r:14,seal:'a'});s.arcs(704,250,70,0,360,8,{spin:15,seal:'a',skip:i=>i%4<2});
    s.ring(432,350,38,5,{spin:9,seal:'b'});s.peg(432,350,{type:'key',key:'c',r:14,seal:'b'});s.arcs(432,350,76,0,360,8,{spin:-15,seal:'b',skip:i=>i%4===0});
    for(const d of[-1,1]){for(let r=0;r<3;r++)s.line(432+d*(150+(r%2)*18),378+r*44,432+d*(350-(r%2)*18),378+r*44,r%2?5:6,{seal:r===2?'c':null});s.line(432+d*140,182,432+d*140,320,5)}
    s.line(330,190,534,190,7);s.line(364,228,500,228,5,{seal:'c'});s.line(372,470,492,470,4,{seal:'c'})
  })});

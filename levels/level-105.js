P.levels.push({number:245,name:"La ciminiera",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:27,tough:8},wind:{force:120,period:9},
  elements:P.compose(s=>{
    // Il fumo sale e si allarga; la fornace si apre solo con la chiave
    const puff=(x,y,r,q)=>{s.ring(x,y,r,Math.round(r/5),{pulse:{amp:.1,period:4,phase:q},move:{dx:8,dy:0,period:6,phase:q}})};puff(432,218,38,0);puff(316,226,26,.3);puff(548,226,26,.6);puff(206,212,30,.8);puff(658,212,30,.2);
    for(const d of[-1,1]){s.bars(432+d*40,300,432+d*62,430,3,{type:i=>i===1?'solid':'normal'});s.bars(432+d*84,436,432+d*350,436,6,{type:i=>i===3?'tough':'normal'});
      for(let r=0;r<3;r++)s.line(432+d*(110+r*8),300+r*40,432+d*(350-(r%2)*20),300+r*40,7-(r%2));s.line(432+d*350,190,432+d*350,260,3)}
    s.line(420,320,444,320,2,{seal:'a'});s.line(408,356,456,356,3,{seal:'a'});s.line(400,392,464,392,3,{seal:'a'});s.line(396,428,468,428,4,{seal:'a'});
    s.line(90,476,774,476,18,{skip:i=>i===8||i===9,seal:i=>i>5&&i<12?'a':null});s.peg(432,482,{type:'key',key:'a',r:12,move:{dx:16,dy:0,period:3}})
  })});

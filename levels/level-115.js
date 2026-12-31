P.levels.push({number:255,name:"L'occhio nel buio",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:29,tough:8},wells:[{x:432,y:325,r:130,f:560,period:9}],
  elements:P.compose(s=>{
    // La palpebra si chiude a tratti, la pupilla attira e respinge
    const lid=(h,o)=>s.path(t=>[84+696*t,325-h*Math.sin(t*Math.PI)],33,o);lid(142,{type:i=>i%6===3?'solid':'normal'});lid(-142,{type:i=>i%6===3?'solid':'normal',skip:i=>i===0||i>22});
    for(const d of[-1,1])s.path(t=>{const u=.2+.6*t;return[84+696*u,325+d*(142*Math.sin(u*Math.PI)-38)]},34,{blink:i=>({period:7,on:.64,phase:i/10+(d>0?.5:0)})});
    s.ring(432,325,66,12,{spin:14});s.arcs(432,325,36,0,360,4,{spin:-7,type:i=>i%2?'solid':'normal'});s.peg(432,325,{type:'explosive'});
    for(const d of[-1,1]){s.line(432+d*120,300,432+d*250,325,5);s.line(432+d*120,350,432+d*214,343,4);for(const y of[186,464])s.line(432+d*360,y,432+d*265,y,4);s.peg(432+d*362,250,{type:'bumper',r:14});s.peg(432+d*362,400,{type:'bumper',r:14})}
  })});

P.levels.push({number:52,name:"Mare mosso",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:26,tough:7},wind:{force:165,period:10},
  elements:P.compose(s=>{
    // Onde che avanzano in senso opposto e una barca in mezzo
    for(let r=0;r<3;r++)for(let i=0;i<8;i++)s.arcs(98+95.5*i,362+r*56,37,205,335,2,{type:r===1&&i%4===1?'solid':'normal',move:{dx:r%2?-17:17,dy:0,period:5+r}});
    s.arcs(432,196,82,38,142,4);s.line(385,232,479,232,4);s.line(432,186,432,200,1);
    for(const d of[-1,1]){s.path(t=>[432+d*(150+205*t),205+20*Math.sin(t*7)],35,{move:i=>({dx:0,dy:8,period:4,phase:i/7})});s.path(t=>[432+d*(130+225*t),268+16*Math.sin(t*7+2)],35,{move:i=>({dx:0,dy:8,period:4,phase:i/7+.4})})}
  })});

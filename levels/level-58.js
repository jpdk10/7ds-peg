P.levels.push({number:58,name:"Il ponte sospeso",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:25,tough:8},wind:{force:150,period:6},
  elements:P.compose(s=>{
    // Il cavo, i tiranti e le assi che ballano nel vento
    s.path(t=>[78+708*t,286-92*(2*t-1)**2],34);s.bars(72,342,792,342,12,{move:i=>({dx:0,dy:11,period:4,phase:i/10}),type:i=>i%5===3?'tough':'normal'});
    for(const d of[-1,1]){s.line(432+d*330,240,432+d*330,300,2);s.line(432+d*270,268,432+d*270,302,1);s.line(432+d*250,195,432+d*110,195,4);s.ring(432+d*215,430,44,8,{spin:d*9});s.peg(432+d*215,430,{type:'solid',r:14})}
    s.ring(432,430,44,8,{spin:-9});s.peg(432,430,{type:'explosive'});s.line(84,400,84,470,3);s.line(780,400,780,470,3);s.line(130,395,130,470,3);s.line(734,395,734,470,3);s.line(324,398,324,470,3);s.line(540,398,540,470,3)
  })});

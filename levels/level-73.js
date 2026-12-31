P.levels.push({number:213,name:"I due specchi",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:20,tough:5},doors:[[150,420,714,205]],
  elements:P.compose(s=>{
    // Un solo passaggio, da un angolo all'altro della grotta
    s.ring(150,420,46,8,{skip:i=>i===6});s.ring(714,205,46,8,{skip:i=>i===2});
    for(const d of[-1,1]){s.line(432+d*46,190,432+d*46,470,9);s.line(432+d*96,215,432+d*96,445,7)}
    s.line(75,200,280,200,7);s.line(75,245,280,245,7);s.line(75,290,250,290,6);s.line(110,334,250,334,5);s.line(250,380,290,470,4);
    s.line(789,470,584,470,7);s.line(789,425,584,425,7);s.line(789,380,614,380,6);s.line(754,336,614,336,5);s.line(614,270,574,200,3);s.line(652,290,776,290,4)
  })});

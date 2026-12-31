P.levels.push({number:45,name:"La grande coda",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:8},
  elements:P.compose(s=>{
    // Un corpo sinuoso che ondeggia da un capo all'altro
    for(let i=0;i<20;i++){const x=90+36*i,y=325+72*Math.sin(i/19*Math.PI*3),move={dx:0,dy:13,period:5,phase:i/11};s.peg(x,y-20,{move});s.peg(x,y+20,{move,type:i%5===2?'tough':'normal'})}
    // Spine sopra e sotto
    s.line(100,205,260,205,5);s.line(300,205,560,205,7,{skip:i=>i===3});s.line(604,205,764,205,5);
    s.ring(205,300,24,5,{spin:7});s.ring(432,445,30,6,{spin:-7});s.ring(660,300,24,5,{spin:7});
    s.line(90,470,250,470,5);s.line(774,470,614,470,5);s.peg(432,445,{type:'explosive'})
  })});

P.levels.push({number:204,name:"La grande quercia",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:24,tough:5},
  elements:P.compose(s=>{
    // La chioma, il tronco e le radici
    s.closed(t=>{const a=t*2*Math.PI,k=1+.08*Math.cos(a*7);return[432+232*k*Math.cos(a),262+84*k*Math.sin(a)]},36);
    s.closed(t=>{const a=t*2*Math.PI;return[432+150*Math.cos(a),260+40*Math.sin(a)]},17);
    for(const x of[352,432,512])s.peg(x,260,{type:'bumper',r:13});
    for(const d of[-1,1]){s.bars(432+d*32,360,432+d*36,440,2);s.bars(432+d*50,452,432+d*170,484,3);s.line(432+d*105,395,432+d*105,430,2);s.line(432+d*255,372,432+d*150,398,4);s.line(432+d*220,476,432+d*345,476,5);
      s.path(t=>[432+d*(300+50*Math.sin(t*3)),205+210*t],34);s.peg(432+d*262,430,{type:'bumper',r:15})}
    s.line(432,372,432,476,4)
  })});

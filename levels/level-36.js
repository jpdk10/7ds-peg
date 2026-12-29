P.levels.push({number:36,name:"La corona",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:27,tough:8,explosive:1},
  elements:P.compose(s=>{
    // Il gran finale: punte, gemme che girano e due guardie di ferro
    const p=[[130,215],[215,330],[290,200],[361,320],[432,185],[503,320],[574,200],[649,330],[734,215]];
    for(let i=0;i<8;i++)s.edge(...p[i],...p[i+1],23);
    s.bars(150,390,714,390,9);s.bars(150,462,714,462,9,{skip:i=>i===4});
    for(const[x,q]of[[215,9],[361,-9],[503,9],[649,-9]])s.ring(x,426,17,3,{spin:q,r:9});s.peg(288,426);s.peg(576,426);s.ring(432,426,20,3,{spin:7,r:9});
    for(const[x,y]of[[290,262],[432,250],[574,262]])s.ring(x,y+15,20,4,{spin:8,r:9});
    for(const d of[-1,1]){s.track(t=>[432+d*340+24*Math.cos(t*2*Math.PI),335+95*Math.sin(t*2*Math.PI)],8,d*14);s.peg(432+d*340,335,{type:'solid',r:0+9});s.line(432+d*217,350,432+d*217,360,1);s.peg(432+d*217,190);s.peg(432+d*71,190)}
    s.line(361,355,503,355,3,{skip:i=>i===1});s.peg(432,345,{type:'solid',r:14})
  })});

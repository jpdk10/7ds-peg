P.levels.push({number:49,name:"Le bandiere",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:15,tough:7},wind:{force:150,period:9},
  elements:P.compose(s=>{
    // Stendardi al vento
    const flag=(x,y,q)=>{s.bars(x,y-16,x,y+92,2,{type:'tough'});for(let j=0;j<3;j++)for(let k=0;k<5;k++)s.peg(x+32+k*36,y+j*34,{move:{dx:0,dy:3+k*2.4,period:3.2,phase:q-k*.13}})};
    flag(75,206,0);flag(325,206,.3);flag(575,206,.6);flag(200,374,.45);flag(450,374,.15);
    s.line(75,340,160,340,3);s.line(700,340,789,340,3);s.line(70,400,130,470,3);s.line(794,385,700,470,4)
  })});

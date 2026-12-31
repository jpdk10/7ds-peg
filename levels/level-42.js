P.levels.push({number:42,name:"Pioggia di brace",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:25,tough:7},
  elements:P.compose(s=>{
    // Teste di ferro con la coda di scintille
    for(const[x,y,q]of[[195,290,0],[360,440,.3],[468,290,.6],[637,440,.15],[755,320,.45]]){const move={dx:20,dy:15,period:5,phase:q};
      s.peg(x,y,{type:'solid',r:15,move});for(let i=1;i<6;i++)s.peg(x-6-i*23,y-4-i*17.5,{move})}
    s.line(80,330,80,470,5);s.line(125,400,215,470,4);s.line(495,195,585,195,3);s.line(255,300,300,335,2);s.line(405,465,520,480,4);s.line(690,470,785,470,3);s.line(790,195,790,260,3);
    s.line(548,252,580,282,2);s.peg(665,340);s.peg(400,360,{type:'explosive'});s.peg(275,474,{type:'explosive'})
  })});

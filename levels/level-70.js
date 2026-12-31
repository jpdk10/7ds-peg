P.levels.push({number:210,name:"La danza dei fiori",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // I petali girano e respirano, al centro c'è sempre un fungo
    for(const[x,y,p,q]of[[160,250,14,0],[432,240,-14,.3],[704,250,14,.6],[296,392,-12,.5],[568,392,12,.8]]){s.peg(x,y,{type:'bumper',r:14});for(let k=0;k<6;k++){const a=k*Math.PI/3;for(const[r,b]of[[42,0],[66,-.2],[66,.2]])s.peg(x+Math.cos(a+b)*r,y+Math.sin(a+b)*r,{spin:p,at:[x,y],pulse:{amp:.05,period:4,phase:q}})}}
    for(const d of[-1,1]){s.line(432+d*350,345,432+d*350,480,5);s.line(432+d*290,440,432+d*290,480,2);s.line(432+d*136,176,432+d*136,284,4)}
    s.line(432,340,432,480,5)
  })});

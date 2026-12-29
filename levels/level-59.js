P.levels.push({number:59,name:"Banco di nubi",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:27,tough:8},
  elements:P.compose(s=>{
    // Nuvole alla deriva, ognuna con un fulmine dentro
    const cloud=(x,y,dx,p,q)=>{const move={dx,dy:0,period:p,phase:q};for(const[u,v]of[[-80,0],[-58,-26],[-29,-38],[0,-42],[29,-38],[58,-26],[80,0],[57,27],[28,37],[0,39],[-28,37],[-57,27]])s.peg(x+u,y+v,{move});s.edge(x-34,y+8,x+2,y-8,2,{move,type:'solid'});s.peg(x+34,y,{move,type:'explosive'})};
    cloud(170,232,22,7,0);cloud(432,262,-22,8,.2);cloud(694,232,22,7,.4);cloud(170,412,-22,8,.5);cloud(432,422,22,7,.7);cloud(694,412,-22,8,.1);
    for(const x of[170,694])s.line(x-70,322,x+70,322,5,{blink:i=>({period:5,on:.62,phase:i/5})});s.line(362,342,502,342,5,{blink:i=>({period:5,on:.62,phase:i/5})});
    s.line(80,480,250,480,5);s.line(784,480,614,480,5)
  })});

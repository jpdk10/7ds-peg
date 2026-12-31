P.levels.push({number:230,name:"Saturno",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:22,tough:7},wells:[{x:432,y:322,r:130,f:540}],
  elements:P.compose(s=>{
    // Il pianeta e i suoi anelli inclinati, che scorrono davanti e dietro
    const ob=(a,b,k)=>t=>{const u=t*2*Math.PI,c=Math.cos(k),n=Math.sin(k),X=a*Math.cos(u),Y=b*Math.sin(u);return[432+X*c-Y*n,322+X*n+Y*c]};
    s.track(ob(300,82,-.2),30,38);s.track(ob(252,56,-.2),24,38,{type:i=>i%8===4?'solid':'normal',skip:i=>i%12===0});s.ring(432,322,30,6,{spin:7});s.peg(432,322,{type:'explosive'});
    for(const[x,y,q]of[[150,212,9],[714,432,-9]]){s.ring(x,y,42,8,{spin:q});s.peg(x,y,{type:'solid',r:14})}
    s.line(590,192,780,192,6);s.line(607,164,763,164,5);s.line(274,452,84,452,6);s.line(257,481,101,481,5);s.line(330,186,520,176,6);s.line(344,470,534,470,6);
    for(const d of[-1,1])s.line(432+d*362,300,432+d*362,344,2)
  })});

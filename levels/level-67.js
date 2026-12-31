P.levels.push({number:207,name:"Foglie d'autunno",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:19,tough:6},wind:{force:110,period:8},
  elements:P.compose(s=>{
    // Cinque foglie che dondolano nel vento, ognuna con la sua venatura
    const leaf=(x,y,k,q)=>{const m={dx:16,dy:7,period:5,phase:q},c=Math.cos(k),n=Math.sin(k),R=(a,b)=>[x+a*c-b*n,y+a*n+b*c];
      for(const d of[-1,1])for(let i=0;i<5;i++){const t=(i+.5)/5;s.peg(...R(-62+124*t,d*38*Math.sin(t*Math.PI)),{move:m})}for(let i=-1;i<2;i++)s.peg(...R(i*24,0),{move:m,type:i?'normal':'tough'});s.peg(...R(-82,0),{move:m})};
    leaf(170,242,.5,0);leaf(432,238,-.35,.2);leaf(694,242,.5,.4);leaf(290,376,-.5,.6);leaf(574,376,.35,.8);
    for(const[x,y]of[[300,300],[564,300],[92,360],[772,360],[432,340]])s.peg(x,y,{type:'bumper',r:14});
    s.path(t=>[66+732*t,470+10*Math.sin(t*20)],36);s.line(432,390,432,436,2);s.line(136,356,160,420,3);s.line(728,356,704,420,3)
  })});

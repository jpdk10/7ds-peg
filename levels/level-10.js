P.levels.push({number:10,name:'Fiore di campo',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:17},
  elements:P.compose(s=>{
    s.ring(432,320,34,6,{spin:14});
    for(let k=0;k<6;k++){const a=(k*60+30)*Math.PI/180;s.ring(432+Math.cos(a)*103,320+Math.sin(a)*103,37,7)}
    // Foglie ai lati
    for(const d of[-1,1]){const x=432+d*265;s.arcs(x,470,180,243,297,5);s.arcs(x,175,180,63,117,5);s.line(x-55,322,x+55,322,4);
      s.line(432+d*390,200,432+d*390,260,2);s.line(432+d*390,385,432+d*390,445,2);s.line(x-40,210,x+40,210,3);s.line(x-40,435,x+40,435,3)}
  })});

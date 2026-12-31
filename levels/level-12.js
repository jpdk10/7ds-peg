P.levels.push({number:12,name:'Eclissi',arena:{start:{x:432,y:120}},balls:15,objective:{clear:['target']},random:{target:10,tough:4,explosive:1},
  elements:P.compose(s=>{
    s.ring(432,322,38,6,{spin:7});s.arcs(432,322,80,0,360,8,{spin:-11,skip:i=>i%4===3});s.arcs(432,322,122,0,360,12,{spin:17,skip:i=>i%4===1});
    // Raggi
    for(const a of[-40,-20,0,20,40])for(const d of[0,180]){const w=(a+d)*Math.PI/180,m=Math.abs(a)===40?2:Math.abs(a)===20?5:6;
      s.line(432+Math.cos(w)*168,322+Math.sin(w)*168,432+Math.cos(w)*(168+(m-1)*39),322+Math.sin(w)*(168+(m-1)*39),m)}
    for(const x of[110,754]){s.arcs(x,215,48,180,360,4);s.arcs(x,430,48,0,180,4)}
  })});

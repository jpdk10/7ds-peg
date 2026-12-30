// Boss della fase 1. Per vincere servono tutte le arancioni E la sua vita a zero: ogni punto fatto è un danno
P.levels.push({number:101,name:'Demone Rosso',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:20,tough:3},
  boss:{phase:1,name:'Demone Rosso',hp:25000,color:'#ff6a2a',view:['330%','-34%'],img:'boss-demone-rosso.webp',mini:'boss-demone-rosso-mini.webp'},
  elements:P.compose(s=>{
    // Il sigillo al centro, con quattro cariche intorno
    s.ring(432,272,32,6,{spin:-7});s.arcs(432,272,66,0,360,7,{spin:12});
    for(const d of[-1,1]){const x=432+d*352;
      s.ring(432+d*158,240,38,8,{spin:d*9});s.peg(432+d*158,240,{type:'explosive'});s.line(432+d*96,336,432+d*225,322,4);
      s.ring(x-d*92,232,30,6,{spin:-d*9});s.line(x,196,x,290,4);s.line(432+d*375,340,432+d*270,362,4);
      s.arcs(432+d*190,540,100,215,325,5);s.line(432+d*190-32,480,432+d*190+32,480,3);s.peg(432+d*300,300)}
    s.path(t=>[205+454*t,382+16*Math.sin(t*Math.PI)],41);
    s.arcs(432,300,150,66,114,4);s.line(396,482,468,482,3);s.line(75,420,175,440,4);s.line(789,420,689,440,4);s.line(70,470,115,478,2);s.line(794,470,749,478,2)
  })});

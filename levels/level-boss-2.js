// Boss della fase 2: il nido, le uova e uno stormo che gli vola intorno
P.levels.push({number:102,name:'Demone Blu',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:6},
  boss:{phase:2,name:'Demone Blu',hp:30000,color:'#4fc3e8',img:'boss-demone-blu.webp',mini:'boss-demone-blu-mini.webp',view:['760%','-12%']},
  elements:P.compose(s=>{
    s.track(t=>[432+335*Math.cos(t*2*Math.PI),228+42*Math.sin(t*2*Math.PI)],26,34);s.line(252,228,612,228,9);
    // Il nido con tre uova
    s.arcs(432,290,140,25,155,9);s.arcs(432,290,176,25,155,11);
    for(const[x,y,p]of[[363,335,9],[501,335,-9],[432,373,7]]){s.ring(x,y,26,6,{spin:p});s.peg(x,y,{type:'explosive'})}
    // Piume ai lati, che si alzano e si abbassano
    for(const d of[-1,1]){for(let i=0;i<3;i++)s.bars(432+d*368,298+i*52,432+d*236,332+i*52,3,{move:{dx:0,dy:8,period:5,phase:i*.16}});
      s.line(432+d*366,482,432+d*222,486,5)}
    s.line(396,488,468,488,3)
  })});

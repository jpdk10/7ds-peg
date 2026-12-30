// Evento Demon Slayer: 3 stage a difficoltà crescente e un boss segnaposto
P.levels.push(
{number:2001,event:'demon-slayer',stage:1,level:'Facile',sky:'demon-slayer-glicini',name:'Il bosco dei glicini',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:13,tough:0},
  elements:P.compose(s=>{
    // Tre grappoli di glicine che pendono, con i petali raccolti sotto
    for(const[x,y]of[[262,190],[432,176],[602,190]])for(let j=0;j<5;j++){const n=[5,4,3,2,1][j];s.line(x-(n-1)*16,y+j*29,x+(n-1)*16,y+j*29,n,{type:x===432&&n===1?'explosive':'normal'})}
    for(let r=0;r<3;r++){const n=r%2?11:10;s.path(t=>[432-(n-1)*25+(n-1)*50*t,356+r*42+6*Math.sin(t*Math.PI*4+r)],50.3)}
  })},
{number:2002,event:'demon-slayer',stage:2,level:'Medio',sky:'demon-slayer-neve',name:'La montagna innevata',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:17,tough:2},
  elements:P.compose(s=>{
    // Un grande fiocco di neve che gira fra due cime
    const C=[432,298],o={spin:30,at:C};s.peg(...C,{type:'special'});
    for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6,p=(r,d=0)=>[C[0]+Math.cos(a+d)*r,C[1]+Math.sin(a+d)*r];for(const r of[34,64,94,124])s.peg(...p(r),o);for(const d of[-.3,.3])s.peg(...p(104,d),o)}
    for(const d of[-1,1]){const x=432+d*268;
      s.bars(x-104,446,x-9,316,4);s.bars(x+104,446,x+9,316,4);s.peg(x,300);s.line(x-28,382,x+28,382,3);s.line(x-52,418,x+52,418,4);
      s.ring(x,218,36,7,{spin:d*9});s.peg(x,218);s.line(x-d*82,196,x-d*82,252,2,{move:{dx:0,dy:-14,period:5}})}
    s.line(318,472,546,472,8,{move:{dx:20,dy:0,period:6}});s.line(100,478,228,478,3);s.line(636,478,764,478,3)
  })},
{number:2003,event:'demon-slayer',stage:3,level:'Difficile',sky:'demon-slayer-tempio',name:'La notte dei demoni',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:22,tough:5},
  elements:P.compose(s=>{
    // Falce di luna con spiriti che appaiono e spariscono intorno; le lanterne oscillano e il ferro sbarra la strada
    s.arcs(432,300,92,55,305,8);s.arcs(474,300,66,115,245,4);s.ring(488,300,27,6,{spin:7});s.peg(488,300,{type:'explosive'});
    s.track(t=>{const a=2*Math.PI*t;return[432+Math.cos(a)*158,304+Math.sin(a)*128]},18,34,{blink:i=>({period:6,on:.62,phase:i/6})});
    for(const d of[-1,1]){const x=432+d*290;
      s.ring(x,218,38,8,{spin:d*8});s.peg(x,218);s.arcs(x,218,62,d>0?-58:122,d>0?58:238,3);
      s.ring(x,356,36,7,{spin:-d*8,blink:i=>({period:5,on:.65,phase:i/7})});s.peg(x,356,{type:'solid'});
      s.line(x-78,291,x+78,291,5,{move:{dx:14,dy:0,period:4.5}});
      s.bars(x-d*96,424,x+d*40,466,4);s.line(432+d*88,470,432+d*142,484,2);s.peg(432+d*222,214,{type:'solid'})}
    s.line(376,468,488,468,4,{move:{dx:22,dy:0,period:4}})
  })},
{number:2004,event:'demon-slayer',stage:4,sky:'demon-slayer-luna-rossa',name:'???',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:22,tough:4},
  // Segnaposto: nome, immagini, vita e disposizione si cambieranno quando sarà scelto il boss
  boss:{phase:'demon-slayer',name:'Boss misterioso',hp:29000,color:'#d3202c',view:['460%','-44%'],img:'boss-misterioso.webp',mini:'boss-misterioso-mini.webp'},
  elements:P.compose(s=>{
    // Due occhi nel buio, artigli ai lati e una bocca di zanne
    for(const d of[-1,1]){const x=432+d*112;
      s.arcs(x,300,92,218,322,5);s.arcs(x,212,92,38,142,5);s.ring(x,256,24,5,{spin:d*6});s.peg(x,256,{type:'explosive'});
      for(let k=0;k<3;k++){const a=432+d*(262+k*46);s.bars(a+d*22,196+k*10,a-d*22,322+k*10,3)}
      s.line(432+d*236,392,432+d*372,372,5,{move:{dx:0,dy:12,period:4}});s.line(432+d*232,444,432+d*360,452,5)}
    s.peg(432,196);s.peg(432,232);s.path(t=>[262+340*t,372+34*Math.sin(t*Math.PI)],40);
    for(let k=0;k<5;k++){const x=304+k*64,y=428+22*Math.sin((k+.5)/5*Math.PI);s.bars(x-21,y,x-10,y+34,1);s.bars(x+21,y,x+10,y+34,1)}
  })});

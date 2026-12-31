// Evento Bleach: 3 stage a difficoltà crescente e il boss Kenpachi
P.levels.push(
{number:2201,event:'bleach',act:1,stage:1,level:'Facile',sky:'bleach-tetti',name:'I tetti della città',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:13,tough:0},
  elements:P.compose(s=>{
    // Fili della luce che pendono, tre tetti a spiovente e le finestre accese sotto
    for(const d of[-1,1])s.path(t=>[432+d*(70+270*t),196+34*Math.sin(t*Math.PI)],40);s.peg(432,204,{type:'explosive'});
    for(const[x,y]of[[212,292],[432,280],[652,292]]){for(const d of[-1,1])s.bars(x+d*12,y,x+d*92,y+46,2);
      s.line(x-32,y+44,x+32,y+44,3);s.line(x-64,y+80,x+64,y+80,5)}
    s.path(t=>[136+592*t,424+8*Math.sin(t*Math.PI*6)],46);s.path(t=>[160+544*t,470+8*Math.sin(t*Math.PI*6+2)],49)
  })},
{number:2202,event:'bleach',act:1,stage:2,level:'Medio',sky:'bleach-mura',name:'La scalinata bianca',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:17,tough:2},
  elements:P.compose(s=>{
    // Il portale in alto, due rampe di gradini e le guardie che vanno avanti e indietro
    s.bars(332,196,532,196,5);for(const d of[-1,1])s.line(432+d*82,226,432+d*82,316,4);s.ring(432,268,34,7,{spin:10});s.peg(432,268,{type:'special'});
    for(const d of[-1,1]){for(let i=0;i<5;i++){const x=432+d*(140+i*50),y=214+i*46;s.bars(x-d*17,y,x+d*25,y,1);s.peg(x+d*4,y+25)}
      s.line(432+d*232,196,432+d*344,196,4);s.line(432+d*296,238,432+d*344,238,2);
      for(let i=0;i<3;i++)s.line(432+d*(100+i*30),344+i*42,432+d*(168+i*34),344+i*42,3,{move:{dx:d*13,dy:0,period:4+i*.6,phase:i*.3}})}
    for(let i=0;i<4;i++){const n=3+i;s.line(432-(n-1)*17,350+i*37,432+(n-1)*17,350+i*37,n)}s.line(180,474,250,474,2);s.line(614,474,684,474,2)
  })},
{number:2203,event:'bleach',act:1,stage:3,level:'Difficile',sky:'bleach-ciliegi',name:'La collina dei ciliegi',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:21,tough:4},
  elements:P.compose(s=>{
    // Tre chiome in fiore che girano, i tronchi e i petali che appaiono e spariscono nel vento
    for(const[x,y,q]of[[196,236,1],[432,262,-1],[668,236,1]]){s.ring(x,y,30,6,{spin:q*9});s.peg(x,y,{type:x===432?'explosive':'normal'});s.closed(t=>{const a=2*Math.PI*t;return[x+Math.cos(a)*66,y+Math.sin(a)*62]},12,{blink:i=>({period:6,on:.66,phase:(i%3)/3})});
      s.bars(x,y+82,x,y+146,2);for(const d of[-1,1])s.bars(x+d*14,y+88,x+d*50,y+112,1)}
    for(const d of[-1,1]){s.line(432+d*118,186,432+d*118,346,5,{move:{dx:d*10,dy:14,period:5}});s.peg(432+d*330,360,{type:'solid'});s.peg(432+d*96,404,{type:'solid'})}
    s.path(t=>[116+632*t,436+20*Math.sin(t*Math.PI*3)],45,{blink:i=>({period:7,on:.68,phase:(i%4)/4})});s.line(222,486,642,486,9)
  })},
{number:2204,event:'bleach',act:1,stage:4,sky:'bleach-lame',name:'Kenpachi',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:19,tough:4},
  boss:{phase:'bleach',name:'Kenpachi',hp:30000,color:'#ffd84a',view:['440%','-24%'],img:'boss-kenpachi.webp',mini:'boss-kenpachi-mini.webp'},
  elements:P.compose(s=>{
    // Una raggiera di punte che gira al centro e due grandi fendenti incrociati ai lati
    const C=[432,284];s.peg(...C,{type:'explosive'});for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;for(const r of k%2?[34,64,94]:[34,64])s.peg(C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r,{spin:16,at:C})}
    s.arcs(432,284,122,20,160,8);
    for(const d of[-1,1]){const x=432+d*254;
      s.bars(x-76,214,x-10,290,3);s.bars(x+10,310,x+76,386,3);s.bars(x+76,214,x+10,290,3);s.bars(x-10,310,x-76,386,3);s.ring(x,300,1,1,{});
      s.line(x-22,206,x+22,206,2);s.line(x-72,276,x-72,324,2,{move:{dx:0,dy:12,period:3.6}});s.line(x+72,276,x+72,324,2,{move:{dx:0,dy:-12,period:3.6}});
      s.line(432+d*146,196,432+d*146,236,2);s.line(x-60,424,x+60,424,4,{move:{dx:d*16,dy:0,period:4.4}})}
    s.line(120,474,744,474,14,{blink:i=>({period:6,on:.72,phase:(i%3)/3})});s.line(396,446,468,446,3)
  })});

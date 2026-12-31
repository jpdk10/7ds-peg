// Evento Demon Slayer: 3 fasi, ognuna con 3 stage a difficoltà crescente e un boss: Akaza, Douma e Muzan
P.levels.push(
{number:2001,event:'demon-slayer',act:1,stage:1,level:'Facile',sky:'demon-slayer-glicini',name:'Il bosco dei glicini',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:11,tough:0},
  elements:P.compose(s=>{
    // Tre grappoli di glicine che pendono, con i petali raccolti sotto
    for(const[x,y]of[[262,190],[432,176],[602,190]])for(let j=0;j<5;j++){const n=[5,4,3,2,1][j];s.line(x-(n-1)*16,y+j*29,x+(n-1)*16,y+j*29,n,{type:x===432&&n===1?'explosive':'normal'})}
    for(let r=0;r<3;r++){const n=r%2?11:10;s.path(t=>[432-(n-1)*25+(n-1)*50*t,356+r*42+6*Math.sin(t*Math.PI*4+r)],50.3)}
  })},
{number:2002,event:'demon-slayer',act:1,stage:2,level:'Medio',sky:'demon-slayer-neve',name:'La montagna innevata',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:10,tough:2},
  elements:P.compose(s=>{
    // Un grande fiocco di neve che gira fra due cime
    const C=[432,298],o={spin:30,at:C};s.peg(...C,{type:'special'});
    for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6,p=(r,d=0)=>[C[0]+Math.cos(a+d)*r,C[1]+Math.sin(a+d)*r];for(const r of[34,64,94,124])s.peg(...p(r),o);for(const d of[-.3,.3])s.peg(...p(104,d),o)}
    for(const d of[-1,1]){const x=432+d*268;
      s.bars(x-104,446,x-9,316,4);s.bars(x+104,446,x+9,316,4);s.peg(x,300);s.line(x-28,382,x+28,382,3);s.line(x-52,418,x+52,418,4);
      s.ring(x,218,36,7,{spin:d*9});s.peg(x,218);s.line(x-d*82,196,x-d*82,252,2,{move:{dx:0,dy:-14,period:5}})}
    s.line(318,472,546,472,8,{move:{dx:20,dy:0,period:6}});s.line(100,478,228,478,3);s.line(636,478,764,478,3)
  })},
{number:2003,event:'demon-slayer',act:1,stage:3,level:'Difficile',sky:'demon-slayer-tempio',name:'La notte dei demoni',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},greens:4,random:{target:11,tough:2},
  elements:P.compose(s=>{
    // Falce di luna con spiriti che appaiono e spariscono intorno; le lanterne oscillano e due cariche aspettano dentro i cerchi
    s.arcs(432,300,92,55,305,8);s.arcs(474,300,66,115,245,4);s.ring(488,300,27,6,{spin:7});s.peg(488,300,{type:'explosive'});
    s.track(t=>{const a=2*Math.PI*t;return[432+Math.cos(a)*158,304+Math.sin(a)*128]},18,34,{blink:i=>({period:6,on:.62,phase:i/6})});
    for(const d of[-1,1]){const x=432+d*290;
      s.ring(x,218,38,8,{spin:d*8});s.peg(x,218);s.arcs(x,218,62,d>0?-58:122,d>0?58:238,3);
      s.ring(x,356,36,7,{spin:-d*8,blink:i=>({period:5,on:.65,phase:i/7})});s.peg(x,356,{type:'explosive'});
      s.line(x-78,291,x+78,291,5,{move:{dx:14,dy:0,period:4.5}});
      s.bars(x-d*96,424,x+d*40,466,4);s.line(432+d*88,470,432+d*142,484,2);s.peg(432+d*222,214)}
    s.line(376,468,488,468,4,{move:{dx:22,dy:0,period:4}})
  })},
{number:2004,event:'demon-slayer',act:1,stage:4,sky:'demon-slayer-luna-rossa',name:'Akaza',arena:{start:{x:432,y:120}},balls:16,objective:{clear:['target']},greens:4,random:{target:12,tough:1},
  boss:{phase:'demon-slayer',name:'Akaza',hp:21000,color:'#ff5f8f',view:['400%','-31%'],img:'boss-akaza.webp',mini:'boss-akaza-mini.webp'},
  elements:P.compose(s=>{
    // Onde d'urto: cerchi spezzati che girano in versi opposti
    s.peg(432,310,{type:'explosive'});s.ring(432,310,40,7,{spin:14});s.arcs(432,310,82,0,360,9,{spin:-12,skip:i=>i%3===2});s.arcs(432,310,122,15,165,8);s.arcs(432,310,122,200,340,6,{skip:i=>i>0&&i<5});
    // Pugni che partono dai lati, con la scia
    for(const d of[-1,1])for(let k=0;k<3;k++){const x=432+d*(214+(k%2)*24),y=216+k*84;
      s.ring(x,y,21,5,{move:{dx:d*20,dy:0,period:3.6,phase:k*.33+(d>0?.5:0)}});s.bars(x+d*62,y-9,x+d*(k%2?122:146),y-9,k%2?1:2);s.line(x+d*68,y+17,x+d*(k%2?116:140),y+17,k%2?2:3)}
    s.line(140,482,724,482,14,{skip:i=>i%2});s.line(140,482,724,482,14,{skip:i=>i%2===0,blink:i=>({period:6,on:.75,phase:(i%4)/4})})
  })},
// Fase 2, con Zenitsu: un treno, un quartiere e una montagna, sempre con il tuono nell'aria
{number:2005,event:'demon-slayer',act:2,stage:1,level:'Facile',sky:'demon-slayer-treno',name:'Il treno nella notte',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:16,tough:1},
  elements:P.compose(s=>{
    // Locomotiva, due carrozze con le finestre accese, le ruote che girano e il fumo che sale
    for(const x of[190,414]){s.bars(x-92,300,x+92,300,4);s.line(x-72,334,x+72,334,4);s.line(x-72,372,x+72,372,4);s.bars(x-92,404,x+92,404,4);for(const d of[-1,1])s.ring(x+d*56,446,20,4,{spin:5})}
    s.bars(540,404,772,404,5);s.bars(548,268,548,392,2);s.bars(560,262,628,262,1);s.line(584,300,612,300,2);s.line(584,336,752,336,6);s.line(584,370,752,370,6);s.bars(642,302,764,302,2);s.bars(716,246,716,288,1);for(const x of[590,662,734])s.ring(x,446,20,4,{spin:5});
    s.path(t=>[700-590*t,214+20*Math.sin(t*11)],42,{move:i=>({dx:0,dy:7,period:3.4,phase:-i/6})});s.peg(302,352,{type:'explosive'})
  })},
{number:2006,event:'demon-slayer',act:2,stage:2,level:'Medio',sky:'demon-slayer-lanterne',name:'Il quartiere delle lanterne',arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:19,tough:3},
  elements:P.compose(s=>{
    // File di lanterne appese fra i tetti: dondolano, e la strada in mezzo brulica di gente
    for(const[x,q]of[[150,0],[338,.3],[526,.6],[714,.1]]){const m={dx:12,dy:0,period:4.6,phase:q};s.peg(x,192);s.ring(x,246,30,6,{move:m});s.peg(x,246,{type:x===338?'explosive':'normal',move:m});s.line(x,296,x,318,1,{move:m})}
    for(const x of[244,432,620])s.arcs(x,172,58,40,140,3);
    for(const d of[-1,1]){const x=432+d*246;for(const k of[-1,1])s.bars(x+k*14,342,x+k*110,374,2);s.line(x-66,392,x+66,392,4);s.line(x-88,430,x+88,430,5)}
    s.line(432,336,432,436,4,{move:{dx:26,dy:0,period:5}});s.path(t=>[104+656*t,474+6*Math.sin(t*22)],41,{blink:i=>({period:7,on:.7,phase:(i%4)/4})})
  })},
{number:2007,event:'demon-slayer',act:2,stage:3,level:'Difficile',sky:'demon-slayer-tuono',name:'La montagna del tuono',arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:22,tough:5},
  elements:P.compose(s=>{
    // Tre saette che lampeggiano a turno fra nuvole basse
    for(const[x,q]of[[214,0],[432,.33],[650,.66]]){const p=[[x+26,190],[x-22,270],[x+20,290],[x-30,392]];for(let i=0;i<3;i++)if(i!==1)s.edge(...p[i],...p[i+1],14,{blink:{period:6,on:.68,phase:q}});s.edge(p[1][0]+4,280,p[2][0]-2,280,4,{type:'solid'});s.peg(x-34,424,{type:'explosive'});
      s.ring(x-34,424,34,7,{blink:i=>({period:6,on:.7,phase:q+i/14})})}
    for(const[x,y,d]of[[108,226,1],[323,232,-1],[541,232,1],[756,226,-1]]){const m={dx:d*10,dy:0,period:5.5};for(const[a,b]of[[-34,6],[-14,-10],[14,-10],[34,6],[0,14]])s.peg(x+a,y+b,{move:m})}
    for(const x of[112,323,541,752]){s.line(x,296,x,392,4);const z=x<200?x-16:x>700?x+16:x;s.line(z-22,432,z+22,432,2)}s.line(216,484,648,484,11,{skip:i=>i%4===1})
  })},
{number:2008,event:'demon-slayer',act:2,stage:4,sky:'demon-slayer-loto',name:'Douma',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:24,tough:4},
  boss:{phase:'demon-slayer',name:'Douma',hp:32500,color:'#ffd23d',view:['270%','-46%'],img:'boss-douma.webp',mini:'boss-douma-mini.webp'},
  elements:P.compose(s=>{
    // Due ventagli d'oro che si aprono e si chiudono una stecca alla volta, ai lati di un fiore di loto
    for(const d of[-1,1]){const X=432+d*312,Y=446,A=k=>(d<0?-98+k*18:278-k*18)*Math.PI/180,open=k=>({period:9,on:.7,phase:.98-k*.05});
      s.peg(X,Y,{type:'tough'});s.line(X-d*4,Y+27,X-d*4,Y+27,1);
      for(let k=0;k<6;k++){const c=Math.cos(A(k)),n=Math.sin(A(k)),o=k>1?{h:9,blink:open(k)}:{h:9};if(k%2===0)s.bars(X+c*26,Y+n*26,X+c*84,Y+n*84,1,o);s.bars(X+c*86,Y+n*86,X+c*150,Y+n*150,1,o)}
      s.arcs(X,Y,172,d<0?-98:278,d<0?-8:188,5,{blink:i=>i>0?open(i+1):null});
      // Cristalli di neve che scendono piano
      const m={dx:d*10,dy:9,period:6,phase:d>0?.5:0};s.ring(432+d*150,214,30,6,{move:m});s.peg(432+d*150,214,{type:'explosive',move:m})}
    // Il loto: petalo dritto, petali aperti e petali distesi sull'acqua
    const petal=(a,r,L,w,n)=>s.closed(t=>{const u=t<.5?t*2:2-t*2,k=(t<.5?1:-1)*w*Math.sin(Math.PI*Math.pow(u,.85)),q=a*Math.PI/180;return[432+Math.cos(q)*(r+u*L)-Math.sin(q)*k,436+Math.sin(q)*(r+u*L)+Math.cos(q)*k]},n);
    petal(-90,36,134,29,10);petal(-41,66,98,21,8);petal(-139,66,98,21,8);
    s.peg(432,436,{type:'special'});for(const d of[-1,1]){s.bars(432+d*30,438,432+d*92,424,1);s.bars(432+d*96,422,432+d*136,402,1)}s.line(384,464,480,464,4);
    s.path(t=>[196+472*t,489+3*Math.sin(t*22)],39,{type:i=>i%4===2?'solid':'normal'})
  })},
// Fase 3, con Tanjiro: la fucina, il castello che cambia forma e il fuoco dell'alba
{number:2009,event:'demon-slayer',act:3,stage:1,level:'Facile',sky:'demon-slayer-fabbri',name:'Il villaggio dei fabbri',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:17,tough:3},
  elements:P.compose(s=>{
    // Una lama in verticale sull'incudine, due magli che battono e le scintille
    s.bars(424,188,424,330,3);s.bars(448,200,448,330,3);s.bars(396,346,476,346,2);s.line(436,372,436,398,2);s.bars(330,424,542,424,5);s.line(384,456,488,456,4);
    for(const d of[-1,1]){const x=432+d*226,m={dx:0,dy:24,period:3.2,phase:d>0?.5:0};s.bars(x-46,244,x+46,244,2,{type:'tough',move:m});s.line(x-34,272,x+34,272,3,{move:m});s.line(x,196,x,214,1,{move:m});s.bars(x-64,362,x+64,362,3);s.line(x-52,394,x+52,394,4);
      s.path(t=>[432+d*(62+78*t),300-70*Math.sin(t*2)],36);s.line(432+d*336,196,432+d*336,430,7);s.line(x-70,474,x+70,474,5)}
    s.peg(436,484,{type:'explosive'})
  })},
{number:2010,event:'demon-slayer',act:3,stage:2,level:'Medio',sky:'demon-slayer-castello',name:'Il castello che cambia',arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:20,tough:4},doors:[[126,440,738,206]],
  elements:P.compose(s=>{
    // Stanze sospese che scorrono in versi opposti: una porta porta dall'altra parte del castello
    const room=(x,y,dx,q)=>{const m={dx,dy:0,period:7,phase:q};s.bars(x-62,y-34,x+62,y-34,3,{move:m});s.bars(x-62,y+34,x+62,y+34,3,{move:m});s.line(x-44,y,x+44,y,4,{move:m})};
    room(196,226,22,0);room(432,226,-20,.2);room(300,330,-22,.5);room(564,330,22,.3);room(432,434,20,.7);room(662,434,-18,.1);
    s.ring(126,440,42,7);s.ring(738,206,42,7,{skip:i=>i===2});for(const d of[-1,1])s.line(432+d*(d<0?336:330),d<0?270:290,432+d*(d<0?336:330),d<0?374:372,4);
    s.line(222,400,254,400,2);s.line(220,474,284,474,3);s.peg(432,330,{type:'explosive'})
  })},
{number:2011,event:'demon-slayer',act:3,stage:3,level:'Difficile',sky:'demon-slayer-fuoco',name:'La danza del fuoco',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:20,tough:6},
  elements:P.compose(s=>{
    // La ruota del sole con dodici raggi curvi, e lingue di fuoco che si accendono ai lati
    const C=[432,318];s.peg(...C,{type:'explosive'});s.ring(...C,36,7,{spin:9});s.arcs(...C,68,0,360,8,{spin:-14,skip:i=>i%4===3});
    for(let k=0;k<12;k++)for(let i=0;i<2;i++){const a=k*Math.PI/6+i*.2,r=100+i*32;s.peg(C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r,{spin:28,at:C,type:k%4===0&&i?'solid':'normal'})}
    for(const d of[-1,1])for(let j=0;j<3;j++){const x=432+d*(214+j*62);s.path(t=>[x+16*Math.sin(t*4+j),470-(150+j*46)*t],34,{blink:i=>({period:6,on:.68,phase:j*.3+i*.06})})}
    for(const d of[-1,1]){s.line(432+d*190,186,432+d*260,186,3);s.line(432+d*300,212,432+d*300,212,1)}s.line(330,484,534,484,6)
  })},
{number:2012,event:'demon-slayer',act:3,stage:4,sky:'demon-slayer-alba',name:'Muzan',arena:{start:{x:432,y:120}},balls:16,objective:{clear:['target']},random:{target:16,tough:5},
  boss:{phase:'demon-slayer',name:'Muzan',hp:23000,color:'#ff5a4a',view:['250%','-27%'],img:'boss-muzan.webp',mini:'boss-muzan-mini.webp'},
  elements:P.compose(s=>{
    // Il sole che spunta fra due mani dagli artigli lunghi
    s.arcs(432,430,150,195,345,10);s.arcs(432,430,112,195,345,7,{type:i=>i%3===1?'tough':'normal'});s.ring(432,416,66,8,{from:185,to:355});s.peg(432,424,{type:'explosive'});
    for(let k=0;k<7;k++){const a=(210+k*20)*Math.PI/180;for(const r of[184,216])s.peg(432+Math.cos(a)*r,430+Math.sin(a)*r,{blink:k%2?{period:6,on:.7,phase:k/7}:null})}
    for(const d of[-1,1])for(let j=0;j<4;j++){const x=432+d*(224+j*41);s.path(t=>[x+d*22*Math.sin(t*2.6),(j%2?214:240)+(170-j*16)*t],35,{move:{dx:d*-7,dy:0,period:4,phase:j*.12},type:i=>i===0?'solid':'normal'})}
    s.line(100,476,240,476,5);s.line(764,476,624,476,5);s.line(360,476,504,476,5)
  })});

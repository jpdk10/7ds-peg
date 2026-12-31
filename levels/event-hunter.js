// Evento Hunter x Hunter: 2 fasi, ognuna con 3 stage a difficoltà crescente e un boss: Hisoka e Illumi
P.levels.push(
{number:2101,event:'hunter',act:1,stage:1,level:'Facile',sky:'hunter-pescatori',name:'Il villaggio dei pescatori',arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:11,tough:0},
  elements:P.compose(s=>{
    // Un pesce che salta fra i gabbiani, sopra tre file di onde
    s.closed(t=>{const a=2*Math.PI*t;return[420+Math.cos(a)*92,238+Math.sin(a)*46]},13);s.peg(376,228);s.peg(432,238,{type:'explosive'});
    s.line(524,214,560,196,2);s.line(524,262,560,280,2);s.peg(566,238);
    for(const d of[-1,1]){const x=432+d*270;s.line(x-52,206,x,232,3);s.line(x+26,219,x+52,206,2)}
    for(let r=0;r<3;r++)s.path(t=>[140+584*t,350+r*50+13*Math.sin(t*Math.PI*6+r*1.6)],r===1?48:46)
  })},
{number:2102,event:'hunter',act:1,stage:2,level:'Medio',sky:'hunter-citta',name:'La città delle luci',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:18,tough:2},
  elements:P.compose(s=>{
    // La torre al centro, due palazzi per lato e gli ascensori che salgono e scendono
    for(let i=0;i<8;i++)for(const d of[-1,1])s.peg(432+d*(30+i*5.4),200+i*35);
    s.bars(398,170,466,170,2);s.line(432,236,432,306,3);s.peg(432,341,{type:'explosive'});s.line(432,376,432,446,3);
    for(const d of[-1,1]){
      const x=432+d*150,z=432+d*280;
      s.bars(x-34,262,x+34,262,2);for(let i=0;i<6;i++)for(const q of[-1,1])s.peg(x+q*30,294+i*33);
      s.line(x,318,x,402,3,{move:{dx:0,dy:22,period:4,phase:d>0?.5:0}});
      s.bars(z-40,212,z+40,212,2);for(let i=0;i<7;i++)for(const q of[-1,1])s.peg(z+q*36,246+i*34);
      s.line(z,276,z,416,4,{move:{dx:0,dy:-24,period:5,phase:d>0?.5:0}})}
  })},
{number:2103,event:'hunter',act:1,stage:3,level:'Difficile',sky:'hunter-foresta',name:'La foresta nella nebbia',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:18,tough:4},
  elements:P.compose(s=>{
    // Radure e tronchi: la nebbia nasconde a turno pezzi di bosco, i funghi stanno in basso
    s.ring(432,286,34,7,{spin:9});s.peg(432,286,{type:'special'});s.arcs(432,286,72,0,360,9,{spin:-13,skip:i=>i%3===0});
    s.closed(t=>{const a=2*Math.PI*t;return[432+Math.cos(a)*122,286+Math.sin(a)*106]},16,{blink:i=>({period:6,on:.62,phase:(i%4)/4})});
    for(const d of[-1,1]){const x=432+d*236,z=432+d*340;
      s.line(x,196,x,406,7,{blink:i=>({period:7,on:.64,phase:i/8})});s.bars(x-d*20,210,x-d*66,184,1);s.peg(x+d*34,196,{type:'solid'});
      s.path(t=>[z-26*Math.sin(t*Math.PI*2)*d,200+t*236],36);s.line(z-d*52,250,z-d*52,390,4,{move:{dx:d*8,dy:0,period:4}});
      for(const k of[0,1]){const X=432+d*(94+k*150);s.arcs(X,466,24,195,345,3);s.peg(X,480,{type:k?'solid':'normal'})}}
    s.line(408,430,456,430,2);s.line(396,484,468,484,3)
  })},
{number:2104,event:'hunter',act:1,stage:4,sky:'hunter-circo',name:'Hisoka',arena:{start:{x:432,y:120}},balls:15,objective:{clear:['target']},random:{target:18,tough:3},
  boss:{phase:'hunter',name:'Hisoka',hp:29000,color:'#ff5fc8',view:['300%','-36%'],img:'boss-hisoka.webp',mini:'boss-hisoka-mini.webp'},
  elements:P.compose(s=>{
    // I quattro semi delle carte: quadri al centro, cuore e picche ai lati, due fiori in basso
    const C=[432,292];for(const r of[37,97]){const n=r===37?2:4;for(let k=0;k<4;k++)for(let i=0;i<n;i++){const a=k*Math.PI/2,b=a+Math.PI/2,q=i/n;s.peg(C[0]+(Math.cos(a)*(1-q)+Math.cos(b)*q)*r*.86,C[1]+(Math.sin(a)*(1-q)+Math.sin(b)*q)*r*1.15,{spin:r===37?12:-16,at:C})}}
    s.peg(...C,{type:'explosive'});
    const heart=(x,y,k,f)=>s.closed(t=>{const a=2*Math.PI*t+Math.PI;return[x+k*16*Math.sin(a)**3,y-f*k*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]},14);
    heart(170,262,4.1,1);s.peg(170,276);heart(694,262,4.1,-1);s.peg(694,248);s.bars(694,310,694,346,1);
    for(const d of[-1,1]){const x=432+d*164,y=420;for(const[i,j]of[[0,-31],[-31,17],[31,17]])s.ring(x+i,y+j,15,3,{spin:d*7});
      s.line(432+d*262,394,432+d*262,462,3,{move:{dx:d*22,dy:0,period:4}});s.line(432+d*314,398,432+d*314,454,2,{move:{dx:d*22,dy:0,period:4}});s.bars(432+d*150,192,432+d*92,172,2)}
    s.line(372,440,492,440,5,{blink:i=>({period:6,on:.7,phase:(i%2)*.5})});s.line(330,486,534,486,7)
  })},
// Fase 2, con Killua: la montagna di famiglia, la torre dei combattimenti e l'isola del gioco
{number:2105,event:'hunter',act:2,stage:1,level:'Facile',sky:'hunter-montagna',name:'Il cancello della montagna',arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:15,tough:2},
  elements:P.compose(s=>{
    // Un portone dentro l'altro, sempre più pesanti, e i pini della foresta ai lati
    for(const[w,y,n]of[[150,188,6],[108,232,4],[66,276,3]]){for(const d of[-1,1]){s.bars(432+d*w,y+12,432+d*w,452,w>100?5:4,{type:i=>w===66&&i%2?'tough':'normal'});}s.bars(432-w+12,y,432+w-12,y,n)}
    s.line(432,306,432,452,5,{type:i=>i===2?'explosive':'normal'});
    for(const d of[-1,1])for(const[x,y,h]of[[214,240,4],[326,206,5]])for(let r=0;r<h;r++)s.line(432+d*x-r*13,y+r*42,432+d*x+r*13,y+r*42,Math.min(r+1,3));
    s.line(180,482,684,482,13,{skip:i=>i%4===2})
  })},
{number:2106,event:'hunter',act:2,stage:2,level:'Medio',sky:'hunter-torre',name:'La torre nel cielo',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:19,tough:3},
  elements:P.compose(s=>{
    // I piani della torre si restringono verso l'alto; fuori, gli ascensori e due arene rotonde
    for(let r=0;r<6;r++){const w=46+r*15,y=196+r*54;s.bars(432-w,y,432+w,y,2+(r>1?1:0)+(r>4?1:0));if(r<5)s.line(432-w+16,y+27,432+w-16,y+27,2+(r>0?1:0)+(r>3?1:0))}
    for(const d of[-1,1]){const z=432+d*166;s.line(z,240,z,330,4,{move:{dx:0,dy:44,period:7,phase:d>0?.5:0}});s.line(z,430,z,470,2);
      const x=432+d*286;s.ring(x,268,64,12,{spin:d*20});s.arcs(x,268,36,0,360,5,{spin:-d*9});s.peg(x,268,{type:d<0?'explosive':'special'});s.path(t=>[x-90+180*t,392+12*Math.sin(t*6)],36);s.line(x-70,440,x+70,440,4,{blink:i=>({period:6,on:.7,phase:i/4})});s.line(x-50,480,x+50,480,3)}
  })},
{number:2107,event:'hunter',act:2,stage:3,level:'Difficile',sky:'hunter-isola',name:'L\'isola del gioco',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:17,tough:5},doors:[[432,222,432,452]],
  elements:P.compose(s=>{
    // Cinque carte che si girano, due dadi e un incantesimo che teletrasporta
    const card=(x,y,q,b)=>{const o=b?{blink:{period:7,on:.7,phase:q}}:{};s.bars(x-34,y-54,x+34,y-54,2,o);s.bars(x-34,y+54,x+34,y+54,2,o);for(const d of[-1,1])s.bars(x+d*46,y-44,x+d*46,y+44,2,o);s.ring(x,y,18,4,{spin:q>.4?7:-7})};
    card(140,250,0,true);card(724,250,.5,true);card(286,330,.3);card(578,330,.7);
    s.ring(432,222,44,8,{spin:12,skip:i=>i===0});s.ring(432,452,40,5,{from:190,to:350});s.closed(t=>[432+58*Math.cos(t*2*Math.PI),340+40*Math.sin(t*2*Math.PI)],10);s.peg(432,340,{type:'explosive'});
    for(const d of[-1,1]){const x=432+d*300;for(const[a,b]of[[-24,-20],[24,-20],[0,0],[-24,20],[24,20]])s.peg(x+a,404+b,{type:a||b?'normal':'solid'});s.line(x-70,472,x+40,472,4);s.line(432+d*146,424,432+d*146,480,3);s.line(432+d*96,474,432+d*96,474,1);s.line(432+d*128,186,432+d*196,186,3)}
  })},
{number:2108,event:'hunter',act:2,stage:4,sky:'hunter-palazzo',name:'Illumi',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:19,tough:4},
  boss:{phase:'hunter',name:'Illumi',hp:26500,color:'#3fd8b8',view:['270%','-25%'],img:'boss-illumi.webp',mini:'boss-illumi-mini.webp'},
  elements:P.compose(s=>{
    // Spilli lunghi con la testa tonda: dieci puntano verso il centro, avanti e indietro come se stessero per partire
    const pin=(x,y,a,L,q,o={})=>{const c=Math.cos(a),n=Math.sin(a),m={dx:c*9,dy:n*9,period:4.5,phase:q},at=k=>[x+c*k,y+n*k];s.peg(...at(L),{r:16,move:m,...o});s.peg(...at(0),{r:7,move:m});
      const p=at(11),r=at(L-18),N=L>95?2:1;s.bars(...p,...r,N,{h:9,move:m})};
    s.peg(432,318,{type:'explosive'});s.ring(432,318,40,8,{spin:16});
    for(const d of[-1,1])for(let k=0;k<5;k++){const g=(-60+k*30)*Math.PI/180,a=d>0?g:Math.PI-g;pin(432+Math.cos(a)*74,318+Math.sin(a)*70,a,[92,98,104,98,84][k],(k+(d>0?2.5:0))/5,k===2?{type:'tough'}:{})}
    // Spilli che cadono dritti, e ai bordi due ciocche di capelli lunghi
    for(const d of[-1,1]){for(const[x,y,q]of[[238,184,.2],[206,374,.6]])pin(432+d*x,y+66,-Math.PI/2,66,q);
      s.path(t=>[432+d*(312+13*Math.sin(t*7)),178+262*t],30);s.line(432+d*276,232,432+d*276,352,4,{type:i=>i===1?'solid':'normal'})}
    s.path(t=>[122+620*t,488+4*Math.sin(t*20)],39,{blink:i=>({period:6,on:.72,phase:(i%3)/3})})
  })});

// Evento Hunter x Hunter: 3 stage a difficoltà crescente e il boss Hisoka
P.levels.push(
{number:2101,event:'hunter',stage:1,level:'Facile',sky:'hunter-pescatori',name:'Il villaggio dei pescatori',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:13,tough:0},
  elements:P.compose(s=>{
    // Un pesce che salta fra i gabbiani, sopra tre file di onde
    s.closed(t=>{const a=2*Math.PI*t;return[420+Math.cos(a)*92,238+Math.sin(a)*46]},13);s.peg(376,228);s.peg(432,238,{type:'explosive'});
    s.line(524,214,560,196,2);s.line(524,262,560,280,2);s.peg(566,238);
    for(const d of[-1,1]){const x=432+d*270;s.line(x-52,206,x,232,3);s.line(x+26,219,x+52,206,2)}
    for(let r=0;r<3;r++)s.path(t=>[140+584*t,350+r*50+13*Math.sin(t*Math.PI*6+r*1.6)],r===1?48:46)
  })},
{number:2102,event:'hunter',stage:2,level:'Medio',sky:'hunter-citta',name:'La città delle luci',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:17,tough:2},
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
{number:2103,event:'hunter',stage:3,level:'Difficile',sky:'hunter-foresta',name:'La foresta nella nebbia',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:21,tough:4},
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
{number:2104,event:'hunter',stage:4,sky:'hunter-circo',name:'Hisoka',arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:19,tough:3},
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
  })});

// Boss della fase 3: una maschera di pietra e ali che appaiono e scompaiono
P.levels.push({number:103,name:'Demone Grigio',arena:{start:{x:432,y:120}},balls:16,objective:{clear:['target']},random:{target:25,tough:7,explosive:2},
  boss:{phase:3,name:'Demone Grigio',hp:34000,color:'#b9a8ff',img:'boss-demone-grigio.webp',mini:'boss-demone-grigio-mini.webp',view:['400%','-37%']},
  elements:P.compose(s=>{
    s.peg(432,310,{type:'solid',r:15});s.ring(432,310,52,9,{spin:10});s.arcs(432,310,92,0,360,9,{spin:-16,type:i=>i%3===0?'solid':'normal'});
    s.arcs(432,310,128,242,298,4,{type:'tough'});
    // Quattro penne per ala: una resta, l'altra va e viene
    for(const d of[-1,1])for(let k=0;k<4;k++)s.path(t=>[432+d*(150+216*t),232+k*52-34*Math.sin(t*Math.PI*.6)],38,k%2?{blink:i=>({period:6,on:.64,phase:i*.09+k*.2})}:{});
    // Macerie: ferro che scorre e l'ultima fila
    s.line(110,440,754,440,8,{type:'solid',r:9,move:{dx:28,dy:0,period:7}});s.line(84,484,780,484,14,{blink:i=>({period:7,on:.68,phase:(i%2)*.5})})
  })});

P.levels.push({number:8,name:'L\'occhio',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:16},
  elements:P.compose(s=>{
    // Due palpebre di blocchetti curvi, con qualche spiraglio per entrare
    s.arcs(432,713.75,513.75,233.5,306.5,15,{skip:i=>i===4||i===10});s.arcs(432,-73.75,513.75,53.5,126.5,15,{skip:i=>i===3||i===11});
    s.arcs(432,320,78,0,360,9,{spin:12});s.ring(432,320,40,6,{spin:-8});
    s.line(250,320,310,320,2);s.line(554,320,614,320,2);s.line(190,345,190,295,2);s.line(674,345,674,295,2);
    for(const a of[232,246,260,280,294,308]){const c=Math.cos(a*Math.PI/180),n=Math.sin(a*Math.PI/180);if(a<255||a>285)s.line(432+c*548,713.75+n*548,432+c*580,713.75+n*580,2)}
    for(const x of[95,769]){s.peg(x,190);s.line(x,390,x,450,2)}
    s.line(190,455,330,478,4);s.line(674,455,534,478,4)
  })});

P.levels.push({number:50,name:"Il diluvio",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:7},wind:{force:130,period:7},
  elements:P.compose(s=>{
    // Colonne di gocce che scendono da un lato e risalgono dall'altro
    for(let i=0;i<8;i++){const x=88+98.3*i,h=118;s.track(t=>{const L=2*h+Math.PI*17,d=t*(2*L);if(d<2*h)return[x-17,330-h+d];if(d<L){const a=(d-2*h)/17;return[x-17*Math.cos(a),330+h+17*Math.sin(a)]}if(d<L+2*h)return[x+17,330+h-(d-L)];const a=(d-L-2*h)/17;return[x+17*Math.cos(a),330-h-17*Math.sin(a)]},11,(i%2?-1:1)*16)}
    for(let i=0;i<7;i++)s.peg(137+98.3*i,i%2?270:390,{type:'solid',r:10})
  })});

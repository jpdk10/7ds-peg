P.levels.push({number:252,name:"Il teschio",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:28,tough:8},
  elements:P.compose(s=>{
    // Le orbite sono sigillate: la chiave è fra i denti
    s.closed(t=>{const a=t*2*Math.PI;return[432+168*Math.cos(a),272+104*Math.sin(a)*(1+.05*Math.cos(2*a))]},27,{skip:i=>i>=3&&i<=10});
    for(const d of[-1,1]){const x=432+d*70;s.arcs(x,268,42,0,360,6,{spin:d*10,type:i=>i%3===0?'solid':'normal'});s.ring(x,268,16,3,{spin:-d*5,seal:'a',r:9});
      s.bars(432+d*110,372,432+d*92,450,2,{type:'tough'});const X=432+d*292;s.closed(t=>{const a=t*2*Math.PI,k=t<.5?1:1;return[X+44*Math.cos(a),326+134*Math.sin(a)]},17);s.line(X,236,X,416,6,{seal:i=>i%2?'a':null});s.peg(432+d*200,430,{type:'bumper',r:15});s.line(432+d*180,476,432+d*230,476,2)}
    s.edge(420,318,408,342,1,{type:'solid'});s.edge(444,318,456,342,1,{type:'solid'});for(let i=0;i<5;i++)if(i!==2)s.line(376+i*28,384,376+i*28,412,2);s.peg(432,398,{type:'key',key:'a',r:12});s.line(376,452,488,452,5,{seal:'a'});s.line(362,482,502,482,5)
  })});

P.levels.push({number:244,name:"L'orologio rotto",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:26,tough:7},
  elements:P.compose(s=>{
    // Il quadrante è sigillato e le tre lancette girano insieme
    for(let k=0;k<12;k++){const a=k*Math.PI/6;s.ring(432+Math.cos(a)*142*1.0,325+Math.sin(a)*142,0,1,{seal:k%3?'a':'b'});const b=a+Math.PI/12;if(k%2)s.peg(432+Math.cos(b)*142,325+Math.sin(b)*142)}
    for(const[l,a,t]of[[4,0,'normal'],[3,2.2,'tough'],[4,4,'normal']])s.line(432+30*Math.cos(a),325+30*Math.sin(a),432+(4+l*26)*Math.cos(a),325+(4+l*26)*Math.sin(a),l,{spin:18,at:[432,325],type:t});
    s.peg(432,325,{type:'tough',r:14});
    for(const d of[-1,1]){const x=432+d*270;s.arcs(x,250,56,0,360,7,{spin:d*12,skip:i=>i===2});s.peg(x,250,{type:'key',key:d<0?'a':'b',r:14});s.ring(x,398,54,9,{spin:-d*12});s.ring(x,398,22,3,{spin:d*5});s.line(x-60,176,x+60,176,4);s.line(x-70,476,x+70,476,5);s.line(432+d*362,250,432+d*362,440,5)}
  })});

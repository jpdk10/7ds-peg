P.levels.push({number:254,name:"Lo specchio infranto",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:17,tough:8},doors:[[212,256,652,404],[652,256,212,404]],
  elements:P.compose(s=>{
    // Schegge che girano e quattro passaggi incrociati
    for(const[x,y,q]of[[212,256,1],[652,256,-1],[212,404,-1],[652,404,1]]){s.arcs(x,y,56,0,360,6,{spin:q*11,type:i=>i%3===0?'solid':'normal',skip:i=>i===1})}
    for(let k=0;k<8;k++){const a=k*Math.PI/4+.2,c=Math.cos(a),n=Math.sin(a);s.edge(432+c*36,330+n*36,432+c*96,330+n*96,3,{spin:26,at:[432,330],type:k%4===1?'solid':'normal'});s.peg(432+Math.cos(a+.39)*88,330+Math.sin(a+.39)*88,{spin:26,at:[432,330]});s.peg(432+Math.cos(a+.39)*122,330+Math.sin(a+.39)*122,{spin:26,at:[432,330]})}s.peg(432,330,{type:'explosive'});
    for(const d of[-1,1]){s.line(432+d*150,166,432+d*354,166,7);s.line(432+d*150,483,432+d*354,483,7);s.line(432+d*340,230,432+d*340,430,7,{blink:i=>({period:6,on:.68,phase:i/7})});s.line(432+d*170,330,432+d*300,330,5,{type:i=>i===2?'tough':'normal'});s.line(432+d*304,232,432+d*304,268,2);s.line(432+d*304,392,432+d*304,428,2)}
  })});

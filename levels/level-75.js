P.levels.push({number:215,name:"I geodi",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:22,tough:6},doors:[[172,300,692,300]],
  elements:P.compose(s=>{
    // Gusci di roccia aperti da un lato, con un portale nel cuore
    const hex=(x,y,r,o)=>{for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6,b=a+Math.PI/3;if(!o.skip||!o.skip(k))s.edge(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,9,o.type?{type:o.type(k)}:{})}};
    for(const x of[172,692]){hex(x,300,62,{type:k=>k===1||k===3?'solid':'normal',skip:k=>k===4});s.ring(x,300,102,16)}
    hex(432,322,50,{type:k=>k%2?'tough':'normal'});hex(432,322,92,{type:k=>k%3===2?'solid':'normal'});s.peg(432,322,{type:'explosive'});
    for(let k=0;k<6;k++){const a=k*Math.PI/3;s.peg(432+Math.cos(a)*118,322+Math.sin(a)*118)}
    for(const d of[-1,1]){s.line(432+d*350,440,432+d*170,470,6);s.line(432+d*345,476,432+d*240,484,4);s.line(432+d*140,184,432+d*140,240,3)}s.line(372,480,492,480,5)
  })});

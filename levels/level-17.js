P.levels.push({number:17,name:"L'alveare",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:20,tough:4},
  elements:P.compose(s=>{
    // Celle esagonali, alcune con la regina al centro
    const cell=(x,y,i)=>{for(let k=0;k<6;k++){const a=(k*60+30)*Math.PI/180,b=(k*60+90)*Math.PI/180,R=46;s.edge(x+Math.cos(a)*R,y+Math.sin(a)*R,x+Math.cos(b)*R,y+Math.sin(b)*R,11)}if(i%2===0)s.peg(x,y)};
    let i=0;for(const[y,n]of[[218,4],[322,5],[426,4]])for(let k=0;k<n;k++)cell(432+(k-(n-1)/2)*152,y,i++);
    for(const y of[218,426]){s.line(432-304,y,432-304,y,1);s.line(432+304,y,432+304,y,1)}
    for(const x of[204,356,508,660])s.peg(x,322)
  })});

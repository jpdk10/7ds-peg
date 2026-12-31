P.levels.push({number:56,name:"Il setaccio",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:25,tough:8},
  elements:P.compose(s=>{
    // Maglie di ferro che scorrono fra le file
    const row=(y,n,o)=>s.line(n%2?84:112,y,n%2?780:752,y,n,o);
    for(const[y,n]of[[192,13],[262,12],[298,13],[368,12],[404,13],[474,12]])row(y,n);
    for(const[y,p,q]of[[227,6,0],[333,-5,.3],[439,7,.6]])s.line(120,y,744,y,8,{type:'solid',r:8,move:{dx:p>0?34:-34,dy:0,period:Math.abs(p),phase:q}})
  })});

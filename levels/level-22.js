P.levels.push({number:22,name:"Stella cometa",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:20,tough:4,explosive:1},
  elements:P.compose(s=>{
    // La stella ruota, la coda resta ferma
    const c=[232,322],P5=[];for(let k=0;k<10;k++){const a=(k*36-90)*Math.PI/180,r=k%2?56:128;P5.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}
    for(let k=0;k<10;k++){const a=P5[k],b=P5[(k+1)%10];s.edge(a[0],a[1],b[0],b[1],21,{spin:26,at:c})}
    s.ring(232,322,24,4,{spin:-8});
    for(const[y,b,n]of[[195,-40,40],[260,-18,40],[322,0,40],[384,18,40],[449,40,40]])s.path(t=>[405+375*t,y+b*Math.sin(t*Math.PI*.9)*.6],n);
    s.line(75,190,75,190,1);s.line(75,455,75,455,1)
  })});

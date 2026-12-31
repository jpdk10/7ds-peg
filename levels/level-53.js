P.levels.push({number:53,name:"Lampi",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:26,tough:7},
  elements:P.compose(s=>{
    // Saette che colpiscono a turno
    for(let j=0;j<5;j++){const x=112+160*j;for(let k=0;k<5;k++){const u=(k+j)%2?1:-1;s.edge(x-24*u,192+k*57,x+24*u,192+(k+1)*57,13,{blink:{period:6,on:.66,phase:j*.2}})}}
    for(let j=0;j<4;j++){const x=192+160*j;for(let k=0;k<7;k++)s.peg(x+(k%2?11:-11),196+k*46,{type:k===3?(j%2?'explosive':'solid'):'normal'})}
  })});

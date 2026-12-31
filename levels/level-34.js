P.levels.push({number:34,name:"La scacchiera",arena:{start:{x:432,y:120}},balls:15,objective:{clear:['target']},random:{target:15,tough:6},
  elements:P.compose(s=>{
    // Le caselle bianche e nere si danno il cambio
    for(let r=0;r<6;r++)for(let k=0;k<14;k++){const c=((r>>1)+(k>>1))%2;s.peg(92+k*52.3,185+r*56,{blink:{period:7,on:.64,phase:c*.5}})}
  })});

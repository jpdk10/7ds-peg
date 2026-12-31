P.levels.push({number:257,name:"La tempesta di cenere",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:29,tough:9},wind:{force:170,period:7},
  elements:P.compose(s=>{
    // Il vento più forte di tutti, e niente che resti fermo ad aspettarti
    for(let r=0;r<5;r++)for(let i=0;i<7;i++){const x=96+i*112+(r%2?28:-28)*.5,y=200+r*58,q=(i*.13+r*.21)%1;if((i+r*2)%5===0)s.peg(x,y,{type:'bumper',r:14,move:{dx:0,dy:8,period:4,phase:q}});else if((i+r)%4===1)s.edge(x-36,y+8,x+36,y-8,2,{type:'solid',spin:0,move:{dx:0,dy:8,period:4,phase:q}});else s.ring(x,y,17,3,{r:10.5,spin:(i+r)%2?6:-6,blink:(i+r)%3?null:{period:6,on:.66,phase:q}})}
    s.line(150,484,714,484,16,{skip:i=>i%5===2,blink:i=>({period:5,on:.7,phase:i/8})})
  })});

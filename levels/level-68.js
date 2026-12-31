P.levels.push({number:208,name:"Il labirinto di siepi",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:23,tough:6},
  elements:P.compose(s=>{
    // Corridoi stretti: i funghi agli incroci cambiano strada alla pallina
    for(let r=0;r<4;r++)for(let i=0;i<6;i++){const x=96+i*134.4,y=196+r*80;if((i+r)%2)s.bars(x-46,y,x+46,y,2,{type:(i*3+r)%7===1?'tough':'normal'});else s.bars(x,y-32,x,y+32,1.0,{type:(i+r)%6===2?'solid':'normal'});}
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=163+i*134.4,y=236+r*80;if((i+r)%3===1)s.peg(x,y,{type:'bumper',r:14});else s.line(x-15,y,x+15,y,2)}
    s.line(230,484,634,484,7,{blink:i=>({period:6,on:.68,phase:i/7})})
  })});

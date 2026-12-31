P.levels.push({number:256,name:"La torre capovolta",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:29,tough:8},doors:[[84,470,84,190],[780,470,780,190]],
  elements:P.compose(s=>{
    // Più scendi, più si stringe. Chi scivola fuori ricomincia dall'alto
    for(let r=0;r<6;r++){const w=250-r*38,y=196+r*50;s.bars(432-w,y,432+w,y,Math.max(2,Math.round(w/34)),{type:i=>(i*2+r)%7===2?'solid':(i+r)%5===0?'tough':'normal',skip:i=>r%2?i===1||i===Math.round(w/34)-2:i===Math.round(w/68)});const n=Math.max(2,Math.round(w/26));s.line(432-w+20,y+25,432+w-20,y+25,n,r%2?{blink:i=>({period:6,on:.66,phase:i/n})}:{seal:r===4?'a':null})}
    for(const d of[-1,1]){s.path(t=>[432+d*(306-150*t),236+232*t],36);s.path(t=>[432+d*(346-110*t),262+215*t],36,{type:i=>i%5===2?'solid':'normal'})}
    s.peg(300,484,{type:'key',key:'a',r:11})
  })});

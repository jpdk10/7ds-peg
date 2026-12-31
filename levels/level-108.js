P.levels.push({number:248,name:"La grande macchina",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:29,tough:8},
  elements:P.compose(s=>{
    // Tre chiavi, tre motori: accenderli tutti è l'unico modo per finire
    for(const[x,y,k,p]of[[164,270,'a',12],[700,270,'b',-12],[432,340,'c',10]]){s.peg(x,y,{type:'explosive',seal:k});s.ring(x,y,34,6,{spin:p,seal:k});s.arcs(x,y,66,0,360,8,{spin:-p*1.6,type:i=>i%4===1?'solid':'normal',seal:i=>i%4===1?null:k});s.ring(x,y,94,15,{spin:p*3,type:i=>k==='c'&&i===0?'key':'normal',key:'a'})}
    s.track(t=>[300+16*Math.cos(t*2*Math.PI),230+40*Math.sin(t*2*Math.PI)],4,9);s.track(t=>[564+16*Math.cos(t*2*Math.PI),230+40*Math.sin(t*2*Math.PI)],4,-9,{type:i=>i===0?'key':'normal',key:'b'});
    for(const d of[-1,1]){for(let r=0;r<3;r++)s.line(432+d*(140+(r%2)*18),394+r*42,432+d*(354-(r%2)*18),394+r*42,r%2?6:7,r===1?{blink:i=>({period:6,on:.68,phase:i/6})}:{type:i=>r===2&&i===3?'solid':'normal'})}
    s.peg(432,190,{type:'key',key:'c',r:13});s.line(372,176,396,176,2);s.line(468,176,492,176,2);s.line(390,472,474,472,3)
  })});

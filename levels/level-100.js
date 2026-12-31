P.levels.push({number:240,name:"Il caveau",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:7},
  elements:P.compose(s=>{
    // Porte di ferro concentriche. La chiave passa davanti al varco
    s.ring(432,325,30,5,{spin:8,seal:'a'});s.arcs(432,325,62,0,360,7,{seal:'a',spin:-14});s.arcs(432,325,96,0,360,10,{type:i=>i%5?'solid':'normal',skip:i=>i%5===0,spin:22});
    s.track(t=>[432+128*Math.cos(t*2*Math.PI),325+128*Math.sin(t*2*Math.PI)],18,-26,{type:i=>i===0?'key':'normal',key:'a',skip:i=>i%6===3});
    for(const d of[-1,1]){const x=432+d*268;s.closed(t=>{const a=Math.floor(t*4),u=t*4-a,P=[[-92,-128],[92,-128],[92,128],[-92,128],[-92,-128]];return[x+P[a%4][0]+(P[(a%4)+1][0]-P[a%4][0])*u,325+P[a%4][1]+(P[(a%4)+1][1]-P[a%4][1])*u]},22);s.ring(x,325,52,9,{spin:d*10});s.peg(x,325,{type:'explosive'});s.line(x-50,235,x+50,235,3);s.line(x-50,415,x+50,415,3)}
  })});

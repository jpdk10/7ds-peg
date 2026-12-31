P.levels.push({number:251,name:"Il fiume di fuoco",arena:{start:{x:432,y:120}},balls:8,objective:{clear:['target']},random:{target:28,tough:7},wells:[{x:432,y:330,r:120,f:-550}],
  elements:P.compose(s=>{
    // Zattere di ferro sulla lava, e una bolla che esplode in mezzo
    for(let r=0;r<3;r++)s.path(t=>[60+744*t,236+r*92+13*Math.sin(t*Math.PI*4+r*2)],34,{move:i=>({dx:0,dy:7,period:4,phase:i/8}),type:i=>(i+r*3)%9===4?'solid':'normal'});
    for(let r=0;r<2;r++)for(let i=0;i<6;i++)s.edge(100+i*132-(r?0:0),282+r*92+20*Math.sin(((i*132+40)/744)*Math.PI*4+r*2+1),140+i*132,282+r*92+20*Math.sin(((i*132+80)/744)*Math.PI*4+r*2+1),3,{type:(i+r)%3===1?'explosive':'tough',move:{dx:12,dy:0,period:6,phase:i/6}});
    s.line(120,180,744,180,17,{skip:i=>i===8,blink:i=>({period:5,on:.66,phase:i/8})});s.line(80,480,784,480,20,{skip:i=>i%5===2})
  })});

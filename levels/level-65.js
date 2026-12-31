P.levels.push({number:205,name:"Le lucciole",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:25,tough:5},
  elements:P.compose(s=>{
    // Sciami di luci che girano fra i cespugli
    const fly=(x,y,a,b,m,n)=>t=>[x+a*Math.sin(m*t*2*Math.PI),y+b*Math.sin(n*t*2*Math.PI+.6)];
    for(const[x,y,p]of[[170,250,12],[432,232,-13],[694,250,12]]){s.track(t=>[x+88*Math.cos(t*2*Math.PI),y+44*Math.sin(t*2*Math.PI)],10,p,{blink:i=>({period:5,on:.68,phase:i/5})});s.ring(x,y,20,3,{spin:-p/2})}
    for(const[x,q]of[[300,0],[564,.5]])s.track(t=>[x+26*Math.sin(t*2*Math.PI),355+72*Math.cos(t*2*Math.PI)],10,q?11:-11);
    for(const x of[90,432,774]){s.arcs(x,440,52,190,350,4);s.peg(x,428,{type:'bumper',r:15})}
    for(const x of[196,668]){s.line(x-22,360,x+22,360,2);s.line(x-44,400,x+44,400,3);s.line(x-22,440,x+22,440,2);s.line(x-44,478,x+44,478,3)}
    s.line(372,480,492,480,5,{skip:i=>i===2});s.line(432,310,432,370,3)
  })});

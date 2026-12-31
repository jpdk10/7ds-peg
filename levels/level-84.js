P.levels.push({number:224,name:"Il cuore di cristallo",arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:25,tough:8},doors:[[96,206,432,353],[768,206,432,184]],
  elements:P.compose(s=>{
    // Uno scudo di ferro che gira: un portale arriva al cuore, l'altro inganna
    s.arcs(432,344,112,0,360,12,{type:i=>i%4===3?'normal':'solid',spin:20});
    s.closed(t=>{const a=t*2*Math.PI;return[432+4.6*16*Math.sin(a)**3,340-4.6*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]},14,{at:[432,340],pulse:{amp:.04,period:2}});
    for(const d of[-1,1]){const x=432+d*336;s.ring(x,206,44,8,{spin:d*9});s.line(x-d*70,262,x-d*150,262,3);s.line(x-d*66,180,x-d*230,180,5);s.line(x-d*76,220,x-d*190,220,4);
      for(let r=0;r<5;r++)s.line(x-d*(r%2?28:10),292+r*46,x-d*(r%2?152:170),292+r*46,r%2?4:5,r===2?{blink:i=>({period:6,on:.68,phase:i/5})}:{type:i=>r===3&&i===1?'solid':'normal'})}
  })});

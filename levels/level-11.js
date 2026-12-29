P.levels.push({number:11,name:'Spirali',arena:{start:{x:432,y:120}},balls:12,objective:{clear:['target']},random:{target:18,tough:3},
  elements:P.compose(s=>{
    const spiral=(x,y,r0,r1,turns,dir,start)=>s.path(t=>{const r=r0+(r1-r0)*t,a=start+dir*t*turns*2*Math.PI;return[x+Math.cos(a)*r,y+Math.sin(a)*r]},36);
    spiral(432,322,28,150,3,1,0);spiral(150,322,20,96,2,-1,0);spiral(714,322,20,96,2,1,Math.PI)
  })});

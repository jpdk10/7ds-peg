P.levels.push({number:7,name:'Onde',arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:16,tough:3},
  elements:P.compose(s=>{
    for(let r=0;r<5;r++){const y=195+r*61;
      s.path(t=>[85+t*694,y+22*Math.sin(t*Math.PI*4+r*1.2)],44,r%2?{move:{dx:26,dy:0,period:5+r}}:{})}
  })});

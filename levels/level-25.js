P.levels.push({number:25,name:"I fantasmi",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:23,tough:4},
  elements:P.compose(s=>{
    // Righe che compaiono e scompaiono a turno
    for(let r=0;r<6;r++)s.line(r%2?113:90,185+r*55,r%2?751:774,185+r*55,r%2?14:15,r%2?{blink:{period:6,on:.62,phase:r*.17}}:{})
  })});

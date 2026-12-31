P.levels.push({number:23,name:"La fontana",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:20,tough:5},
  elements:P.compose(s=>{
    // Zampilli che ricadono nella vasca
    for(const d of[-1,1])for(const[o,w,h]of[[32,328,240],[78,216,165],[124,104,88]])s.path(t=>[432+d*(o+w*t),418-h*4*t*(1-t)],33);
    s.line(432,190,432,390,6);
    s.arcs(432,250,235,52,128,11);s.arcs(92,412,56,50,130,3);s.arcs(772,412,56,50,130,3)
  })});

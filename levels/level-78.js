P.levels.push({number:218,name:"Il diamante",arena:{start:{x:432,y:120}},balls:9,objective:{clear:['target']},random:{target:26,tough:6},doors:[[432,452,240,182]],
  elements:P.compose(s=>{
    // Le sfaccettature della gemma più grande del regno
    const T=[[250,250],[332,190],[532,190],[614,250]],B=[432,470],M=[[340,250],[524,250]];
    s.edge(...T[0],...T[1],15);s.bars(345,186,519,186,4);s.edge(...T[2],...T[3],15);for(const[a,b]of[[T[0],[340,360]],[[340,360],[404,438]],[T[3],[524,360]],[[524,360],[460,438]]])s.edge(...a,...b,16,{type:'tough'});
    s.line(296,250,392,250,4);s.line(568,250,472,250,4);s.line(314,292,550,292,8);s.line(338,328,526,328,6,{type:i=>i===2||i===3?'solid':'normal'});s.line(370,364,494,364,4);s.line(405,400,459,400,2);
    for(const d of[-1,1]){for(let k=0;k<3;k++)s.path(t=>[432+d*(222+k*52+16*Math.sin(t*5+k)),(k?200:300)+(k?270:170)*t],36,k===1?{blink:i=>({period:5,on:.66,phase:i/8})}:{});s.line(432+d*70,484,432+d*150,484,3)}
  })});

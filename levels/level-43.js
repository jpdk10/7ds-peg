P.levels.push({number:43,name:"I mulini",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:24,tough:8},
  elements:P.compose(s=>{
    for(const[x,p]of[[218,18],[646,-18]]){s.peg(x,295,{type:'solid',r:13});
      for(let k=0;k<4;k++){const a=k*Math.PI/2,c=Math.cos(a),n=Math.sin(a);s.bars(x+c*26,295+n*26,x+c*110,295+n*110,2,{spin:p,at:[x,295]});s.peg(x+c*66-n*24,295+n*66+c*24,{spin:p,at:[x,295]});s.peg(x+c*98-n*24,295+n*98+c*24,{spin:p,at:[x,295]})}
      s.line(x-75,435,x+75,435,5);s.line(x-105,474,x+105,474,6)}
    s.ring(432,325,56,9,{pulse:{amp:.2,period:5}});s.peg(432,325,{type:'explosive'});s.line(372,215,492,215,4);s.line(372,440,492,440,4);s.line(395,476,469,476,3);
    for(const x of[72,792])s.line(x,230,x,440,6)
  })});

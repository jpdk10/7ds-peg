P.levels.push({number:237,name:"La serratura",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:25,tough:6},
  elements:P.compose(s=>{
    // Una chiave sola, in basso, tiene chiuso tutto il cuore della serratura
    s.closed(t=>{const a=t*2*Math.PI;return[432+70*Math.cos(a),276+70*Math.sin(a)]},17,{seal:'a'});s.ring(432,276,36,7,{spin:9,seal:'a'});
    for(let r=0;r<4;r++)s.line(432-(22+r*12),376+r*33,432+(22+r*12),376+r*33,2+(r>1?1:0)+(r>2?1:0),{seal:'a'});
    s.ring(432,276,106,17,{from:125,to:415});for(const d of[-1,1]){for(let k=0;k<4;k++)s.line(432+d*(170+k*56),200+(k%2)*22,432+d*(170+k*56),452-(k%2)*22,7-(k%2));s.line(432+d*105,400,432+d*128,470,3)}
    s.peg(172,476,{type:'key',key:'a',r:14});s.line(662,482,722,482,3)
  })});

P.levels.push({number:222,name:"I pipistrelli",arena:{start:{x:432,y:120}},balls:13,objective:{clear:['target']},random:{target:21,tough:7},doors:[[90,330,774,330]],
  elements:P.compose(s=>{
    // Appaiono, sbattono le ali e svaniscono nel buio
    const bat=(x,y,q,p)=>{const m={dx:20,dy:9,period:p,phase:q},b={period:7,on:.72,phase:q};s.peg(x,y,{type:'solid',r:12,move:m});for(const d of[-1,1]){for(const[a,c]of[[26,-14],[50,-26],[76,-18],[96,4],[70,12],[45,6]])s.peg(x+d*a,y+c,{move:m,blink:b})}};
    bat(214,226,0,6);bat(650,226,.5,6);bat(432,300,.25,5);bat(220,412,.7,7);bat(644,412,.2,7);
    s.line(350,182,514,182,6);s.line(80,484,784,484,18,{skip:i=>i%6===3});s.line(432,372,432,440,3);for(const d of[-1,1])s.line(432+d*364,385,432+d*364,440,2),s.line(432+d*46,395,432+d*46,432,2),s.line(432+d*360,200,432+d*360,270,3)
  })});

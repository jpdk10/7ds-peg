P.levels.push({number:216,name:"Stalattiti",arena:{start:{x:432,y:120}},balls:14,objective:{clear:['target']},random:{target:14,tough:6},doors:[[108,440,756,440]],
  elements:P.compose(s=>{
    // Punte dall'alto e dal basso, quasi a toccarsi
    for(let i=0;i<5;i++){const x=112+160*i,h=[4,3,4,3,4][i];for(let r=0;r<h;r++)s.line(x-(h-1-r)*14,186+r*36,x+(h-1-r)*14,186+r*36,h-r,{type:r===h-1?'tough':'normal'})}
    for(let i=0;i<4;i++){const x=192+160*i,h=5;for(let r=0;r<h;r++)if(r!==h-1||i%2)s.line(x-(r)*14,484-(h-1-r)*37,x+(r)*14,484-(h-1-r)*37,r+1,{type:r===2&&i%2?'solid':'normal'})}
    s.line(108,358,108,396,2);s.line(756,358,756,396,2);s.line(432,344,432,484,5)
  })});

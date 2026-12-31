P.levels.push({number:241,name:"Nastri trasportatori",arena:{start:{x:432,y:120}},balls:7,objective:{clear:['target']},random:{target:34,tough:7},
  elements:P.compose(s=>{
    // Le sfere viaggiano sui rulli e le chiavi viaggiano con loro
    const belt=(cx,cy,w,p,n,o)=>{const h=21,L=2*w,A=Math.PI*h,T=2*L+2*A;s.track(t=>{let d=t*T;if(d<L)return[cx-w+d,cy-h];d-=L;if(d<A)return[cx+w+h*Math.sin(d/h),cy-h*Math.cos(d/h)];d-=A;if(d<L)return[cx+w-d,cy+h];d-=L;return[cx-w-h*Math.sin(d/h),cy+h*Math.cos(d/h)]},n,p,o)};
    belt(250,210,150,26,22,{type:i=>i===3?'key':'normal',key:'a'});belt(614,210,150,-26,22,{type:i=>i===14?'key':'normal',key:'b'});
    belt(432,300,220,34,30,{seal:i=>i%3===0?'a':null});belt(250,390,150,-26,22,{seal:i=>i%2?'b':null});belt(614,390,150,26,22,{seal:i=>i%2?'a':null});
    for(const d of[-1,1])s.line(432+d*362,260,432+d*362,340,3);s.line(84,470,780,470,16,{skip:i=>i%5===2})
  })});

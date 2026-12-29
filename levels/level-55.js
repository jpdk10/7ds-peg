P.levels.push({number:55,name:"La tromba d'aria",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:27,tough:7},wind:{force:140,period:8},
  elements:P.compose(s=>{
    // Anelli sempre più stretti verso il basso
    [[212,226,21],[262,182,-17],[312,140,14],[362,102,-11],[412,68,9],[462,40,-7]].forEach(([y,w,p],i)=>{const h=13,L=2*w-2*h,A=Math.PI*h,T=2*L+2*A;
      s.track(t=>{const d=t*T;if(d<L)return[432-w+h+d,y-h];if(d<L+A){const a=(d-L)/h;return[432+w-h+h*Math.sin(a),y-h*Math.cos(a)]}if(d<2*L+A)return[432+w-h-(d-L-A),y+h];const a=(d-2*L-A)/h;return[432-w+h-h*Math.sin(a),y+h*Math.cos(a)]},[17,14,11,8,6,4][i],p)});
    // Detriti sollevati ai lati
    for(const d of[-1,1]){for(const[x,y,q]of[[305,240,0],[285,330,.3],[250,420,.6]]){s.ring(432+d*x,y,32,6,{spin:d*7,pulse:{amp:.14,period:4,phase:q}});s.peg(432+d*x,y,{type:y===330?'solid':'normal'})}
      s.line(432+d*374,200,432+d*374,470,6,{move:i=>({dx:d*-6,dy:0,period:3,phase:i/6})});s.line(432+d*120,470,432+d*196,482,3)}
  })});

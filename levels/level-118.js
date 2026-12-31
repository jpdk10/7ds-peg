P.levels.push({number:258,name:"I sette peccati",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:28,tough:7},wells:[{x:432,y:236,r:80,f:540},{x:664,y:396,r:80,f:-540}],doors:[[200,396,664,236]],
  elements:P.compose(s=>{
    // Sette sigilli in cerchio, ognuno con la sua regola
    s.ring(200,236,62,12,{spin:14});s.peg(200,236,{type:'bumper',r:20});
    s.ring(432,236,62,12,{spin:-10});s.ring(432,236,32,6,{spin:7});s.peg(432,236,{type:'solid',r:12});
    s.ring(664,236,62,12,{spin:14,type:i=>i%4===0?'solid':'normal'});
    s.ring(200,396,62,12,{spin:-14,type:i=>i%4===0?'solid':'normal'});
    s.ring(432,396,62,12,{seal:'a',spin:10});s.ring(432,396,34,6,{seal:'a',spin:-7});s.peg(432,396,{type:'explosive',seal:'a'});
    s.ring(664,396,62,12,{spin:-14});s.ring(664,396,30,5,{spin:8,blink:i=>({period:5,on:.62,phase:i/5})});
    for(const x of[316,548]){s.line(x,190,x,290,4);s.line(x,350,x,450,4,{blink:i=>({period:6,on:.68,phase:i/4})})}for(const d of[-1,1]){s.track(t=>{const h=17,H=112,L=2*H,A=Math.PI*h,X=432+d*337;let q=t*(2*L+2*A);if(q<L)return[X-h,316+H-q];q-=L;if(q<A)return[X-h*Math.cos(q/h),316-H-h*Math.sin(q/h)];q-=A;if(q<L)return[X+h,316-H+q];q-=L;return[X+h*Math.cos(q/h),316+H+h*Math.sin(q/h)]},13,18,{type:i=>i===0&&d<0?'key':'normal',key:'a'})}
    s.line(280,486-4,584,482,11,{skip:i=>i%4===2})
  })});

P.levels.push({number:21,name:"Il labirinto",arena:{start:{x:432,y:120}},balls:11,objective:{clear:['target']},random:{target:21,tough:4},
  elements:P.compose(s=>{
    // Tre recinti uno dentro l'altro, ognuno con i suoi varchi
    const box=(w,h,n,m,gap)=>{s.bars(432-w,322-h,432+w,322-h,n,{skip:i=>gap.includes('t'+i)});s.bars(432-w,322+h,432+w,322+h,n,{skip:i=>gap.includes('b'+i)});
      s.bars(432-w-14,322-h+6,432-w-14,322+h-6,m,{skip:i=>gap.includes('l'+i)});s.bars(432+w+14,322-h+6,432+w+14,322+h-6,m,{skip:i=>gap.includes('r'+i)})};
    box(330,140,10,4,['t2','t7','b4','b5','l1','r2']);box(215,86,7,3,['t3','b0','b6','l1']);box(100,34,3,1,['t1']);
    s.line(382,322,482,322,3);s.line(122,322,170,322,2);s.line(694,322,742,322,2);s.line(180,215,340,215,4);s.line(524,215,684,215,4);s.line(180,435,340,435,4);s.line(524,435,684,435,4)
  })});

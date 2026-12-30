// Infinity Chaos: 3 minuti, palline infinite, blocchetti che ricompaiono e mappe composte a caso.
// layout crea i posti possibili (slot); game.js ne riempie una parte e continua a riempirli finché c'è tempo
P.chaos={number:1000,last:-1,
  // Figure che stanno in un riquadro largo 230 e alto 146
  small:[
    (s,x,y,d)=>{s.ring(x,y,60,11,{spin:d*(9+Math.random()*7)});s.ring(x,y,26,5,{spin:-d*11})},
    (s,x,y,d)=>{const m={move:{dx:d*14,dy:0,period:5+Math.random()*3}};s.line(x-95,y-46,x+95,y-46,6,m);s.line(x-76,y,x+76,y,5,m);s.line(x-95,y+46,x+95,y+46,6,m)},
    (s,x,y,d)=>{const m={move:i=>({dx:0,dy:14,period:4.5,phase:d*i/7})};s.line(x-102,y-30,x+102,y-30,7,m);s.line(x-102,y+30,x+102,y+30,7,m)},
    (s,x,y,d)=>{s.arcs(x,y,60,0,360,6,{spin:d*(10+Math.random()*6)});s.ring(x,y,26,5,{spin:-d*9})},
    (s,x,y,d)=>{for(let i=-2;i<=2;i++){const n=5-Math.abs(i);s.line(x-(n-1)*16,y+i*28,x+(n-1)*16,y+i*28,n,{spin:d*22,at:[x,y]})}},
    (s,x,y,d)=>{s.path(t=>{const a=d*t*3.4*Math.PI,r=12+t*50;return[x+Math.cos(a)*r,y+Math.sin(a)*r]},29,{spin:d*14,at:[x,y]})},
    (s,x,y)=>{s.bars(x-108,y-46,x-14,y+16,2);s.bars(x+108,y-46,x+14,y+16,2);s.line(x-38,y-54,x+38,y-54,3);s.peg(x,y-22);s.line(x-84,y+52,x+84,y+52,5)},
    (s,x,y,d)=>{s.ring(x,y,52,9,{pulse:{amp:.15,period:4+Math.random()*2}});s.peg(x,y);s.line(x-104,y-40,x-104,y+40,3);s.line(x+104,y-40,x+104,y+40,3)},
    (s,x,y)=>{s.bars(x-100,y-50,x+20,y-20,3);s.bars(x+100,y+8,x-20,y+38,3);s.line(x+52,y-50,x+100,y-24,3);s.line(x-100,y+20,x-52,y+52,3)}],
  // Mappe intere: le prime riempiono il centro, le altre sono tutte di riquadri
  big:[
    // Il simbolo dell'infinito: le sfere lo percorrono senza fermarsi
    (s,mod)=>{const f=t=>{const a=2*Math.PI*t,k=1+Math.sin(a)**2;return[432+236*Math.cos(a)/k,318+300*Math.sin(a)*Math.cos(a)/k]};s.track(f,17,26);
      for(const x of[292,572]){s.ring(x,318,28,6,{spin:x<432?8:-8});s.peg(x,318)}
      for(const i of[-1,1]){s.line(432+i*300,190,432+i*300,440,6,{move:{dx:0,dy:12,period:5}});s.line(432+i*344,212,432+i*344,418,5,{move:{dx:0,dy:-12,period:5}})}
      s.line(152,468,712,468,14,{move:{dx:16,dy:0,period:6}});s.line(362,182,502,182,4)},
    (s,mod)=>{s.ring(432,328,128,23,{spin:24});s.ring(432,328,92,16,{spin:-18});s.ring(432,328,56,9,{spin:13});s.peg(432,328);for(const x of[148,716])for(const y of[242,407])mod(x,y)},
    (s,mod)=>{for(const k of[0,.5])s.path(t=>{const a=2*Math.PI*(k+t*.95),r=24+t*108;return[432+Math.cos(a)*r,328+Math.sin(a)*r]},30,{spin:30,at:[432,328]});for(const x of[148,716])for(const y of[242,407])mod(x,y)},
    (s,mod)=>{for(const x of[148,432,716])for(const y of[242,407])mod(x,y)},
    (s)=>{for(let j=0;j<5;j++)s.path(t=>[82+t*700,196+j*62+Math.sin(t*4*Math.PI+j)*13],42,{move:{dx:j%2?18:-18,dy:0,period:6+j*.7}})},
    (s,mod)=>{for(const x of[148,716])mod(x,242);s.arcs(432,250,70,0,360,7,{spin:16});s.ring(432,250,32,6,{spin:-9});mod(432,407);s.bars(70,370,270,430,4);s.bars(794,370,594,430,4);s.line(80,440,190,468,4);s.line(784,440,674,468,4)}],
  layout(i){
    if(i===undefined)do i=Math.random()*this.big.length|0;while(i===this.last);this.last=i;let bag=[];
    return this.clean(P.compose(s=>this.big[i](s,(x,y)=>{if(!bag.length)bag=this.small.map((f,k)=>[Math.random(),f]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);bag.pop()(s,x,y,Math.random()<.5?-1:1)})))},
  // Toglie i posti che in qualche momento toccherebbero un altro o uscirebbero dal campo
  clean(defs){
    const pts=e=>{if(e.shape==='circle')return[[e.x,e.y,e.r]];const o=[];for(let i=-2;i<=2;i++){const k=i/2;if(e.shape==='arc'){const a=e.rot+e.span*k;o.push([e.cx+Math.cos(a)*e.R,e.cy+Math.sin(a)*e.R,e.h/2])}else o.push([e.x+Math.cos(e.rot)*e.w/2*k,e.y+Math.sin(e.rot)*e.w/2*k,e.h/2])}return o};
    const es=defs.map((d,i)=>P.createElement(d,i)),bad=new Set();
    for(let t=0;t<30;t+=.5){for(const e of es)if(e.live)P.place(e,t);const q=es.map(pts);
      for(let i=0;i<es.length;i++){if(bad.has(i)||t&&!es[i].live&&0)continue;if(q[i].some(([x,y,r])=>x<r+2||x>P.cfg.W-r-2||y<158||y>492)){bad.add(i);continue}
        for(let j=0;j<i;j++){if(bad.has(j)||t&&!es[i].live&&!es[j].live||Math.abs(es[i].x-es[j].x)>es[i].bound+es[j].bound+4)continue;if(q[i].some(a=>q[j].some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<a[2]+b[2]+.5))){bad.add(i);break}}}}
    return defs.filter((d,i)=>!bad.has(i))},
  level(){const skies=[1,2,3,4,5].map(p=>[Math.random(),p]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
    return{number:this.number,name:'Infinity Chaos',chaos:true,skies,sky:skies[0],arena:{start:{x:432,y:120}},balls:Infinity,objective:{clear:['target']},random:{},elements:this.layout(0)}}
};

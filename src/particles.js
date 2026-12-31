// Pool fisso: nessuna allocazione durante il gioco
P.fx={pool:Array.from({length:240},()=>({life:0})),next:0,
  burst(x,y,color,n){if(!P.cfg.effects)return;while(n--){const p=this.pool[this.next++%240],a=Math.random()*7,s=40+Math.random()*180;
    p.x=x;p.y=y;p.vx=Math.cos(a)*s;p.vy=Math.sin(a)*s;p.life=.6;p.color=color;p.text=''}},
  text(x,y,t,life){if(!P.cfg.effects)return;const p=this.pool[this.next++%240];p.x=x;p.y=y;p.vx=0;p.vy=-40;p.life=life||.8;p.color='#fff';p.text=t},
  confetti(){const p=this.pool[this.next++%240];p.x=Math.random()*P.cfg.W;p.y=40;p.vx=(Math.random()-.5)*60;p.vy=90+Math.random()*90;p.life=3.4;p.color=['#ffd23d','#ff5468','#5dff6e','#7cc8ff','#c58bff','#ffffff'][this.next%6];p.text=''},
  rings:[],ring(x,y,color,R){if(P.cfg.effects)this.rings.push({x,y,color,R,t:0})},
  burns:[],
  update(dt){for(let i=this.burns.length;i--;)if((this.burns[i].t+=dt)>1.15)this.burns.splice(i,1);
    for(let i=this.rings.length;i--;)if((this.rings[i].t+=dt)>.3)this.rings.splice(i,1);
    for(const p of this.pool)if(p.life>0){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}},
  draw(c){for(const r of this.rings){const k=r.t/.3;c.globalAlpha=1-k;c.strokeStyle=r.color;c.lineWidth=3;c.beginPath();c.arc(r.x,r.y,8+k*(r.R-8),0,7);c.stroke()}c.globalAlpha=1;
    for(const p of this.pool)if(p.life>0){c.globalAlpha=Math.min(1,p.life*2);c.fillStyle=p.color;
    if(p.text)P.theme.label(c,p.text,p.x,p.y);else c.fillRect(p.x-2,p.y-2,4,4)}c.globalAlpha=1}
};
P.on('hit',e=>P.fx.burst(e.x,e.y,e.color,4));
P.on('clear',e=>P.fx.burst(e.x,e.y,e.color,12));
P.on('explode',e=>P.fx.burst(e.x,e.y,'#ff9f43',50));
P.on('counter',(x,y)=>P.fx.ring(x,y,'#7dff8a',P.cfg.counterRadius));
P.on('revive',(x,y)=>{P.fx.ring(x,y,'#ff5468',80);P.fx.burst(x,y,'#ff8a97',10)});
P.on('destroy',(e,v)=>P.fx.text(e.x,e.y,'+'+v));
P.on('combo',n=>P.fx.text(P.cfg.W/2,215,'Combo '+n+'!'));
P.on('catch',g=>P.fx.text(g.bx,495,g.chaos?'Cestino! +'+P.cfg.chaosBasket:'Cestino! +1 pallina'));
P.on('power',g=>P.fx.text(P.cfg.W/2,190,P.characters.find(h=>h.skill===g.skillId).power+(g.skill.timed?' per '+(g.chaos?P.cfg.chaosSun+' secondi':'1 minuto')+', dal prossimo tiro!':' dal prossimo tiro!')));
P.on('extra',(n,v)=>P.fx.text(P.cfg.W/2,240,'Tiro da '+v.toLocaleString('it-IT',{useGrouping:'always'})+': '+(n>1?n+' palline extra!':'pallina extra!'),1.8));
P.on('heal',g=>{P.fx.text(P.cfg.W/2,190,g.chaos?(g.gift?'+'+g.gift+' secondi!':'Tempo al massimo!'):'Pallina recuperata!');for(let i=0;i<3;i++)P.fx.ring(P.cfg.W/2,120,'#a8ff7a',60+i*50)});
P.on('lance',g=>P.fx.ring(g.lance.x,40,'#7df5c4',60));
P.on('sun',s=>{P.fx.ring(s.x,s.y,'#fff3b0',s.R);P.fx.ring(s.x,s.y,'#ff8a1f',s.R*1.15);P.fx.burst(s.x,s.y,'#ffc53d',70)});
P.on('freeze',g=>P.fx.ring(g.ball.x,g.ball.y,'#c58bff',70));
P.on('crush',b=>P.fx.ring(b.x,b.y,'#ffa23c',b.r+P.cfg.giantCrush));
P.on('style',(e,t)=>{P.fx.text(Math.max(110,Math.min(P.cfg.W-110,e.x)),e.y-38,t,1.5);P.fx.ring(e.x,e.y,'#ffe45c',55)});
P.on('detonate',b=>{P.fx.ring(b.x,b.y,'#fff3b0',P.cfg.detonateR);P.fx.ring(b.x,b.y,'#ff8f3a',P.cfg.detonateR*1.2);P.fx.burst(b.x,b.y,'#ff8f3a',40)});
P.on('ice',b=>P.fx.ring(b.x,b.y,'#9fe8ff',45));
P.on('shatter',b=>P.fx.burst(b.x,b.y,'#d8f7ff',30));
P.on('finale',e=>{P.fx.ring(e.x,e.y,'#fff',160);P.fx.burst(e.x,e.y,'#ffd23d',60)});
P.on('cup',(i,v)=>{const E=P.cfg.cupEdges,x=(E[i]+E[i+1])/2;P.fx.burst(x,505,'#ffd23d',50);P.fx.burst(x,505,'#fff3b0',20);P.fx.ring(x,510,'#ffe45c',v>=5000?170:90)});
P.on('charge',e=>{P.fx.ring(e.x,e.y,'#8fd0ff',42);P.fx.burst(e.x,e.y,'#d8f0ff',10)});
P.on('bolt',q=>q.forEach(p=>{P.fx.ring(p.x,p.y,'#fff',70);P.fx.burst(p.x,p.y,'#8fd0ff',22)}));
P.on('cushion',b=>P.fx.ring(b.x,b.y,'#b6e85a',90));
P.on('port',(a,b)=>{P.fx.ring(a.x,a.y,'#8ea2ff',50);P.fx.ring(b.x,b.y,'#fff',60);P.fx.burst(b.x,b.y,'#c9d2ff',14)});
P.on('burn',b=>P.fx.burst(b.x,b.y,'#ff8a1f',7));
P.on('prison',c=>{P.fx.ring(c.x,c.y,'#fff',c.R);P.fx.ring(c.x,c.y,'#b58cff',c.R+40)});
P.on('wall',b=>P.fx.burst(b.x,b.y,'#c9a6ff',3));
P.on('burst',c=>{P.fx.ring(c.x,c.y,'#e9dcff',c.R+70);for(let i=0;i<10;i++)P.fx.burst(c.x+Math.cos(i*.628)*c.R,c.y+Math.sin(i*.628)*c.R,'#b58cff',2)});
P.on('grab',b=>P.fx.ring(b.x,b.y,'#c05bff',55));
P.on('hurl',b=>P.fx.burst(b.x,b.y,'#c05bff',18));
P.on('hint',t=>P.fx.text(P.cfg.W/2,400,t,3));
P.on('snatch',g=>{P.fx.ring(P.cfg.W/2,300,'#ff5468',260);P.fx.ring(P.cfg.W/2,300,'#fff',160)});
P.on('back',e=>P.fx.ring(e.x,e.y,'#ff8a97',26));
P.on('rage',b=>P.fx.burst(b.x,b.y,'#a23cff',5));
P.on('purge',g=>{for(let i=0;i<3;i++)P.fx.ring(P.cfg.W/2,120,i%2?'#fff':'#c9ffd8',220+i*150)});
P.on('cleanse',(e,v)=>{P.fx.ring(e.x,e.y,'#c9ffd8',44);P.fx.ring(e.x,e.y,'#ff9a3d',24);P.fx.burst(e.x,e.y,'#ffb45c',8);P.fx.text(e.x,e.y-20,'+'+v,1.1)});
P.on('cut',(e,b)=>{P.fx.ring(e.x,e.y,'#fff6c0',30);P.fx.burst(e.x,e.y,'#ffe98a',6)});
P.on('trade',(a,b)=>{P.fx.ring(a.x,a.y,'#c58bff',46);P.fx.ring(b.x,b.y,'#c58bff',46)});
P.on('born',e=>P.fx.ring(e.x,e.y,e.color,24));
P.on('gates',g=>g.gates.forEach((q,i)=>P.fx.ring(q.x,q.y,i>1?'#7ce0ff':'#c58bff',70)));
P.on('shuffle',()=>{for(let i=0;i<3;i++)P.fx.ring(P.cfg.W/2,320,['#c58bff','#fff','#ffd23d'][i],220+i*130)});
P.on('tick',n=>{if(n<=5)P.fx.text(P.cfg.W/2,200,''+n,.9)});
P.on('burn',(e,a,far)=>{if(P.fx.burns.length>40)P.fx.burns.shift();P.fx.burns.push({e:{...e,dead:false,gone:false,off:false,pull:null},a,far,t:0,s:Math.random()*9});P.fx.burst(e.x,e.y,'#ffb04a',far?3:6)});
// Eroi degli eventi
P.on('sleep',b=>P.fx.ring(b.x,b.y,'#cfeaff',40));
P.on('dash',s=>{P.fx.ring(s.x0,s.y0,'#fff6a0',90);P.fx.burst(s.x0,s.y0,'#ffe14a',26)});
P.on('land',b=>{P.fx.ring(b.x,b.y,'#ffe14a',120);P.fx.ring(b.x,b.y,'#fff',70);P.fx.burst(b.x,b.y,'#ffe98a',36)});
P.on('chip',b=>P.fx.burst(b.x,b.y,'#cfe6f5',4));
P.on('clash',(x,y)=>{P.fx.ring(x,y,'#e8f7ff',46);P.fx.burst(x,y,'#fff',12)});
P.on('punch',b=>{P.fx.ring(b.x,b.y,'#fff3b0',P.cfg.rockBlast);P.fx.ring(b.x,b.y,'#ff8f3a',P.cfg.rockBlast*1.2);P.fx.burst(b.x,b.y,'#d9b07a',30)});
P.on('snip',(b,e)=>P.fx.burst(e.x,e.y,'#ffe0a0',5));
P.on('snap',b=>{P.fx.ring(b.x,b.y,'#ffe0a0',70);P.fx.burst(b.x,b.y,'#ffd98a',16)});
P.on('aura',b=>P.fx.ring(b.x,b.y,'#ffc04a',50));
P.on('auraHit',(x,y)=>{P.fx.ring(x,y,'#fffbe0',P.cfg.auraR);P.fx.ring(x,y,'#ff9a1f',P.cfg.auraR*1.2);P.fx.burst(x,y,'#ffc53d',46)});
P.on('spark',b=>P.fx.burst(b.x,b.y,'#9fdcff',5));
P.on('wrap',b=>{for(const x of[6,P.cfg.W-6])P.fx.ring(x,b.y,'#8fdcff',64);P.fx.burst(b.x,b.y,'#d8f4ff',12)});
P.on('reel',b=>{P.fx.ring(b.x,b.y,'#fff',64);P.fx.burst(b.x,b.y,'#dff4ff',14)});
P.on('slice',e=>P.fx.burst(e.x,e.y,'#e8f8ff',6));
P.on('home',b=>{P.fx.ring(b.x,b.y,'#bff0ff',70);P.fx.text(P.cfg.W/2,190,'Pallina recuperata!')});
P.on('grab',b=>P.fx.ring(b.x,b.y,'#e6ff8a',44));
P.on('toss',b=>{P.fx.ring(b.x,b.y,'#d6f05a',80);P.fx.burst(b.x,b.y,'#e6ff8a',22)});
P.on('trace',b=>P.fx.ring(b.x,b.y,'#ffeeb0',60));
P.on('land2',b=>{P.fx.ring(b.x,b.y,'#ffe27a',80);P.fx.burst(b.x,b.y,'#fff6c8',22)});
P.on('swallow',b=>P.fx.ring(b.x,b.y,'#c48bf0',26));
P.on('lash',s=>P.fx.burst(s.x,s.y,'#e07bd0',5));
P.on('swarm',b=>{P.fx.ring(b.x,b.y,'#8a4fd0',54);P.fx.burst(b.x,b.y,'#5a1f90',12)});
P.on('splat',m=>P.fx.burst(m.x,m.y,'#b77bff',7));
P.on('sprout',b=>{P.fx.ring(b.x,b.y,'#c59bff',110);P.fx.burst(b.x,b.y,'#2a0d4a',30)});
P.on('hit',e=>{if(e.type==='bumper')P.fx.ring(e.x,e.y,'#ff9ad0',e.r+26)});
P.on('hop',(x,y,X,Y)=>{P.fx.ring(x,y,'#9fe8ff',40);P.fx.ring(X,Y,'#fff',52);P.fx.burst(X,Y,'#9fe8ff',12)});
P.on('unseal',(k,l)=>{P.fx.ring(k.x,k.y,'#ffe27a',120);P.fx.text(P.cfg.W/2,410,'Sigilli aperti!',1.8);for(const e of l)P.fx.ring(e.x,e.y,'#fff3b0',26)});
P.on('smash',s=>{P.fx.ring(s.x,s.y,'#fff3c0',95);P.fx.ring(s.x,s.y,'#ffa64a',P.cfg.smashR);P.fx.burst(s.x,s.y,'#d9b27a',34)});
P.on('crash',b=>P.fx.burst(b.x,b.y,'#c9a472',7));
P.on('abyss',()=>{for(let i=0;i<3;i++)P.fx.ring(P.cfg.W/2,318,['#ff7ac8','#a03aff','#fff'][i],180+i*150)});
P.on('abyssEnd',()=>{P.fx.ring(P.cfg.W/2,318,'#ff7ac8',420);P.fx.burst(P.cfg.W/2,318,'#c05bff',40)});
P.on('angel',e=>P.fx.ring(e.x,e.y,'#fff6d2',26));
P.on('ascend',e=>{P.fx.ring(e.x,e.y,'#ffe27a',44);for(let i=0;i<5;i++){const p=P.fx.pool[P.fx.next++%240];p.x=e.x+(Math.random()-.5)*22;p.y=e.y;p.vx=(Math.random()-.5)*30;p.vy=-70-Math.random()*80;p.life=1.1;p.color=i%2?'#fff':'#ffe9a0';p.text=''}});
P.on('choir',v=>P.fx.text(P.cfg.W/2,420,'Gli angioletti volano via: +'+v.toLocaleString('it-IT',{useGrouping:'always'}),2));
P.on('gulp',(x,y)=>{P.fx.ring(x,y,'#ff7ac8',60);P.fx.ring(P.cfg.W/2,318,'#c05bff',90)});
P.on('spit',b=>{P.fx.ring(b.x,b.y,'#fff',80);P.fx.burst(b.x,b.y,'#ff7ac8',22)});

// Aspetto del tema su uno schermo 1672x941. Sfondo e cornice li mette main.js
(()=>{
  const FONT='"Fira Sans Condensed","Arial Narrow",sans-serif',CREAM='#ffe9b0',ICE='#d3f1ff',img={};
  for(const[n,f]of[['lit','meter-lit.png'],['cushion','cushion.webp'],['hand','dark-hand.webp'],['ball','ball.png'],['spirit','fantasmino.webp'],['gideon','gideon.webp']]){img[n]=new Image();img[n].onload=()=>P.dirty=true;img[n].src='assets/ui/'+f}
  // [chiaro, base, scuro]
  const PEG={normal:['#a9dcff','#2f8dff','#0a3fa8'],target:['#ffe0a8','#ff7a1a','#b83200'],purple:['#f0c8ff','#b63cff','#5a0fa0'],green:['#d2ffc0','#2fd648','#0b7a24'],
    tough:['#ffc4c4','#ec2f45','#860c22'],bonus:['#d2ffc0','#2fd648','#0b7a24'],special:['#fff6c0','#ffc928','#a86a00'],explosive:['#fff6c0','#ffc928','#a86a00'],solid:['#fff','#9fb0c0','#44525f'],bumper:['#ffd0ea','#ff4f9e','#9c1260'],key:['#fffbe0','#ffd23d','#a86a00'],angel:['#ffffff','#fff6d2','#d9c27a']};
  // Colore di ogni sigillo e della sua chiave
  const SEAL={a:['#fff3b0','#ffc928','#6b4300'],b:['#d6fbff','#35d6ff','#064c6b'],c:['#ffd9f6','#ff6fd8','#6b0f57']};
  let c;
  // Scritta centrata sul punto (x,y) misurando l'ingombro reale dei caratteri
  // max: larghezza massima, oltre la quale il testo si rimpicciolisce
  function text(t,x,y,size,col,edge,max){
    c.font='800 '+size+'px '+FONT;if(max){const w=c.measureText(t).width;if(w>max){size*=max/w;c.font='800 '+size+'px '+FONT}}c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';
    const m=c.measureText(t)||{},by=y+((m.actualBoundingBoxAscent||size*.7)-(m.actualBoundingBoxDescent||0))/2;
    c.lineWidth=size*.18;c.strokeStyle=edge||'#1c0d05';c.strokeText(t,x,by);c.fillStyle=col||CREAM;c.fillText(t,x,by)}
  function round(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function gold(x0,y0,x1,y1){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#fff0a8');g.addColorStop(.35,'#f2b93b');g.addColorStop(1,'#9a5b12');return g}

  // Sfere disegnate una volta per tipo: bordo scuro, anello bianco, colore acceso
  const cache={};
  function sprite(type){
    if(cache[type])return cache[type];
    const s=document.createElement('canvas');s.width=s.height=160;const x=s.getContext('2d'),p=PEG[type]||PEG.normal;
    const disc=(r,f)=>{x.beginPath();x.arc(80,80,r,0,7);x.fillStyle=f;x.fill()};
    x.shadowColor='#000c';x.shadowBlur=14;x.shadowOffsetY=5;disc(62,'#0a1230');x.shadowColor='transparent';
    // Fungo visto dall'alto, con le macchie bianche; chiave: medaglione con la serratura
    if(type==='bumper'){disc(57,'#fff');const g=x.createRadialGradient(62,54,4,80,80,54);g.addColorStop(0,p[0]);g.addColorStop(.4,p[1]);g.addColorStop(1,p[2]);disc(50,g);x.save();x.clip();x.fillStyle='#fff';for(const[a,b,r]of[[78,76,13],[48,62,9],[104,52,9],[112,92,10],[74,116,10],[44,96,7],[78,40,7]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}x.restore();return cache[type]=s}
    if((type||'').slice(0,3)==='key'){const q=SEAL[type[3]]||SEAL.a;disc(57,'#fff');disc(50,q[2]);const g=x.createRadialGradient(62,54,4,80,80,50);g.addColorStop(0,q[0]);g.addColorStop(.5,q[1]);g.addColorStop(1,q[2]);disc(46,g);x.fillStyle=q[2];x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(80,68,14,2.2,.94);x.lineTo(92,108);x.lineTo(68,108);x.closePath();x.stroke();x.fill();return cache[type]=s}
    disc(57,'#fff');disc(49,p[2]);
    const g=x.createRadialGradient(64,56,4,80,82,48);g.addColorStop(0,p[0]);g.addColorStop(.42,p[1]);g.addColorStop(1,p[2]);disc(47,g);
    x.beginPath();x.ellipse(65,55,17,10,-.6,0,7);x.fillStyle='#ffffffd9';x.fill();
    return cache[type]=s}

  function cannon(g){
    const x=140+g.start.x*1.611,y=50+g.start.y*1.611;c.save();c.translate(x-Math.cos(g.normal)*12,y-Math.sin(g.normal)*12);c.rotate(g.angle-Math.PI/2);
    P.skins.cannon(c,performance.now()/1000);c.restore()}

  // Cestino (coordinate del campo): x al centro
  // Con Elizabeth (dea) il cestino mette le ali: si allarga a poco a poco
  let wide=0;function basket(x,g){const T=performance.now()/1000;wide+=((g&&g.cupSize()>50?1:0)-wide)*.12;c.save();c.translate(x,514);if(wide>.02){for(const d of[-1,1]){c.save();c.translate(d*(16+24*wide),7);c.scale(d,1);plume1(c,2.05*wide,Math.sin(T*5)*.13);c.restore()}}P.skins.basket(c,T);if(wide>.02)halo2(c,0,-10-3*Math.sin(T*2),15*wide);c.restore()}
  // Scia della pallina: le posizioni dell'ultimo quarto di secondo
  const trail=new WeakMap();
  function tail(b,x,y,t){let l=trail.get(b);if(!l)trail.set(b,l=[]);const q=l[l.length-1];if(q&&(Math.hypot(q[0]-x,q[1]-y)>60||t-q[2]>.2))l.length=0;while(l.length&&t-l[0][2]>.24)l.shift();const o=l.slice(-24);l.push([x,y,t]);return o}

  // Indicatore: barre in basso fino al 40%, poi una casella per ogni moltiplicatore
  const CELL=[[.4,520,78,'x2',560],[.6,434,82,'x3',479],[.72,353,77,'x5',394],[.88,282,67,'x10',317]];
  function meter(g){
    const q=g.progress(),h=167*Math.min(1,q/.4);
    if(img.lit.width&&h>0){c.save();c.beginPath();c.rect(1557,789-h,83,h);c.clip();c.drawImage(img.lit,1557,622,83,167);c.restore()}
    CELL.forEach(([t,y,H,label,cy],i)=>{
      const next=i<3?CELL[i+1][0]:1;if(q<t)return;
      const cur=q<next||i===3;c.save();round(1558,y,80,H,8);const f=c.createLinearGradient(0,y,0,y+H);
      f.addColorStop(0,cur?'#ffe45c':'#ff9a2e');f.addColorStop(1,cur?'#ff7a12':'#d94712');c.fillStyle=f;c.fill();c.restore();
      text(label,1597,cy,36,'#fff')});
  }
  // Boss: miniatura al posto della sfera arancione e barra della vita sopra la targa del punteggio
  const foes={};
  function foe(g){
    const b=g.boss,hp=g.bossHp(),q=hp/b.hp,ko=!hp,hot=g.flash>0;let i=foes[b.mini];if(!i){i=foes[b.mini]=new Image();i.onload=()=>P.dirty=true;i.src='assets/ui/'+b.mini}
    const sx=hot?(Math.random()-.5)*9*g.flash:0,sy=hot?(Math.random()-.5)*7*g.flash:0;
    c.save();c.beginPath();c.arc(1593,195,60,0,7);c.clip();c.fillStyle='#220409';c.fillRect(1530,130,126,130);if(i.width)c.drawImage(i,1532+sx,134+sy,122,122);
    if(ko){c.fillStyle='#0b1636a8';c.fillRect(1530,130,126,130)}else if(hot){c.globalAlpha=.4*g.flash;c.fillStyle='#fff';c.fillRect(1530,130,126,130)}c.restore();
    c.beginPath();c.arc(1593,195,59,0,7);c.lineWidth=4;c.strokeStyle=ko?'#5f7fc0':b.color;c.stroke();
    if(ko){c.lineCap='round';for(const[w,col]of[[17,'#2a0508'],[10,'#ff4a3a']]){c.lineWidth=w;c.strokeStyle=col;for(const d of[-1,1]){c.beginPath();c.moveTo(1593-d*31,164);c.lineTo(1593+d*31,226);c.stroke()}}}
    const X=1508,Y=13,W=158,H=34;round(X-4,Y-4,W+8,H+8,15);c.fillStyle='#2a1408';c.fill();round(X-2,Y-2,W+4,H+4,13);c.fillStyle=gold(0,Y,0,Y+H);c.fill();round(X+2,Y+2,W-4,H-4,11);c.fillStyle='#2b0508';c.fill();
    c.save();round(X+2,Y+2,W-4,H-4,11);c.clip();const f=c.createLinearGradient(0,Y,0,Y+H);f.addColorStop(0,'#ff6a5a');f.addColorStop(.5,'#e0263c');f.addColorStop(1,'#8a0f20');c.fillStyle=f;c.fillRect(X+2,Y+2,(W-4)*q,H-4);c.fillStyle='#ffffff38';c.fillRect(X+2,Y+3,(W-4)*q,9);c.restore();
    text(ko?'VITA A ZERO':hp.toLocaleString('it-IT',{useGrouping:'always'}),X+W/2,Y+H/2,P.compact?28:24,ko?'#a8ff7a':'#fff','#2a0508',W-14)}
  function hud(g,h){
    if(g.boss)foe(g);
    const p=g.power?h.powerImage:h.image;if(p.width)c.drawImage(p,723,-29,226,226);
    if(g.power){c.beginPath();c.arc(836,84,110,0,7);c.lineWidth=5;c.strokeStyle=h.color;c.stroke()}
    // Sugli schermi piccoli le etichette sono più grandi
    const N=v=>v.toLocaleString('it-IT',{useGrouping:'always'}),big=P.compact,L=big?25:18,B='#0a1c4a',top=big?30:32,low=big?62:60;
    if(g.chaos){const s=Math.max(0,Math.ceil(g.left)),hot=s<=20;text('TEMPO',236,top,big?25:23,hot?'#ff9a8a':ICE,B);text(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),236,low,big?35:32,hot?'#ff5468':'#fff',B,110)}
    else{text(g.level.event?'STAGE':'FASE',236,top,big?25:23,ICE,B);text(P.tag(g.level),236,low,big?31:27,'#fff',B,96)}
    // Punteggio, con sotto il record del livello
    const rec=g.record,beat=rec&&g.score.total>rec.score;
    text(N(g.score.total),410,rec?35:46,rec?38:46,beat?'#ffe45c':ICE,B);if(rec)text(beat?'NUOVO RECORD!':'RECORD '+N(rec.score),410,big?68:66,big?22:17,beat?'#ffe45c':'#9fc0ff',B,230);
    // Punti del tiro in corso: verde quando valgono almeno una pallina extra
    const won=g.earned();text(won?'EXTRA +'+won:'TIRO',588,top,L,won?'#a8ff7a':ICE,B,100);text(N(g.shotScore()),588,low,big?29:25,won?'#a8ff7a':'#fff',B,100);
    text('MOLTIPLICATORE',1135,top,L,ICE,B,big?178:200);text('x'+g.score.multiplier(),1135,low,big?33:31,'#fff',B);
    const timed=g.skill.timed,n=g.power+(g.pending||0),dots=Math.max(g.skill.balls||P.cfg.powerBalls,Math.min(n,9)),gap=dots>5?25:32;
    text((h.power+(g.pending&&!big?' '+h.ready:'')).toUpperCase(),1360,top,L,n?h.color:ICE,B,235);
    if(timed){const t=Math.ceil(g.clock+(g.pending?g.dayTime()*g.pending/P.cfg.powerBalls:0));text(Math.floor(t/60)+':'+String(t%60).padStart(2,'0'),1360,low,big?33:31,t?'#fff':'#5f7fc0',B)}
    else for(let i=0;i<dots;i++){const x=1360+(i-(dots-1)/2)*gap;c.beginPath();c.arc(x,59,10,0,7);c.fillStyle=i<n?h.color:'#0a1c4a';c.fill();c.lineWidth=2.5;c.strokeStyle=i<n?'#fff':'#5f7fc0';c.stroke()}
    if(g.balls===Infinity){c.lineCap='round';for(const[w,col]of[[17,'#0a4a22'],[9,'#d2ff3c']]){c.beginPath();for(let i=0;i<=40;i++){const a=i/40*2*Math.PI,k=1+Math.sin(a)**2;c.lineTo(78+34*Math.cos(a)/k,195+46*Math.sin(a)*Math.cos(a)/k)}c.closePath();c.lineWidth=w;c.strokeStyle=col;c.stroke()}}
    else text(g.balls,78,195,g.balls>9?58:68,'#d2ff3c','#0a4a22');
    c.save();c.beginPath();c.rect(50,300,60,364);c.clip();
    for(let i=0;i<Math.min(g.balls,11);i++)P.skins.ball(c,0,78.5,658.5-i*33,P.skins.pick.ball==='classic'?16.5:14);c.restore();
    meter(g);
  }
  // Scritte volanti: ogni testo è disegnato una volta e poi copiato
  const labels=new Map();
  function label(x,t,px,py){
    let s=labels.get(t);
    if(!s){if(labels.size>150)labels.clear();s=document.createElement('canvas');s.width=t.length*24+40;s.height=64;const k=c;c=s.getContext('2d');text(t,s.width/2,32,36,'#fff');c=k;labels.set(t,s)}
    const k=P.compact?1.65:2.25;x.drawImage(s,px-s.width/2/k,py-32/k,s.width/k,64/k)}
  let dawn,coal;
  function ember(){if(coal)return coal;const s=document.createElement('canvas');s.width=s.height=160;const x=s.getContext('2d'),g=x.createRadialGradient(72,70,4,80,80,80);
    g.addColorStop(0,'#fffde0');g.addColorStop(.25,'#ffe15a');g.addColorStop(.45,'#ff9a1f');g.addColorStop(.58,'#e8391f');g.addColorStop(.64,'#ff6a1f88');g.addColorStop(1,'#ff4a0000');x.fillStyle=g;x.fillRect(0,0,160,160);return coal=s}
  function sunrise(){if(dawn)return dawn;const s=document.createElement('canvas');s.width=s.height=330;const x=s.getContext('2d'),g=x.createRadialGradient(165,165,10,165,165,165);
    g.addColorStop(0,'#fff6c0');g.addColorStop(.16,'#ffd23dcc');g.addColorStop(.4,'#ff9a2e55');g.addColorStop(1,'#ff6a1f00');x.fillStyle=g;x.fillRect(0,0,330,330);return dawn=s}
  // Pallina con alone già pronto, per non calcolare ombre a ogni fotogramma
  const halos={};
  function halo(col){
    if(halos[col])return halos[col];const s=document.createElement('canvas');s.width=s.height=96;const x=s.getContext('2d'),g=x.createRadialGradient(48,48,20,48,48,48);
    g.addColorStop(0,col);g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,96,96);x.beginPath();x.arc(48,48,25,0,7);x.fillStyle='#fff';x.fill();return halos[col]=s}
  // Barriera di Ban: si accorcia con il tempo rimasto
  function barrier(x,g){
    const k=g.guard/P.cfg.immortalTime,w=P.cfg.W*k/2,m=P.cfg.W/2,y=P.cfg.floorY+8;x.lineCap='round';
    for(const[l,col]of[[12,'#ff2f4a55'],[5,'#ff5468'],[1.6,'#ffe3e6']]){x.beginPath();x.moveTo(m-w,y);x.lineTo(m+w,y);x.lineWidth=l;x.strokeStyle=col;x.stroke()}}
  // Barrette e blocchetti curvi: stessi colori delle sfere
  function brick(x,e){
    const p=PEG[e.src||e.type]||PEG.normal,line=(w,col,off)=>{x.beginPath();
      if(e.shape==='arc')x.arc(e.cx,e.cy,e.R+(off||0),e.rot-e.span,e.rot+e.span);
      else{const c=Math.cos(e.rot)*e.w/2,s=Math.sin(e.rot)*e.w/2,ox=Math.sin(e.rot)*(off||0),oy=-Math.cos(e.rot)*(off||0);x.moveTo(e.x-c+ox,e.y-s+oy);x.lineTo(e.x+c+ox,e.y+s+oy)}
      x.lineWidth=w;x.strokeStyle=col;x.stroke()};
    x.lineCap='round';if(e.dead)line(e.h+11,e.color+'88');
    line(e.h+4,'#0a1230');line(e.h+1.5,'#fff');line(e.h-2,p[2]);line(e.h-5,p[1]);
    if(e.dead)line(e.h-6,'#fff');else line(1.8,p[0],e.shape==='arc'&&e.y>e.cy?-2.6:2.6)
    if(e.seal)lock(x,e);
    if(!e.dead&&e.hp>1&&e.hp<Infinity){c=x;text(e.hp,e.x,e.y,14,'#fff')}}
  // Sigillo: anello e lucchetto del colore della chiave; sotto si vede ancora se la sfera è arancione o blu
  function lock(x,e){const q=SEAL[e.seal]||SEAL.a,r=e.shape==='circle'?e.r:0;x.save();x.translate(e.x,e.y);
    if(r){x.beginPath();x.arc(0,0,r+2.4,0,7);x.lineWidth=5;x.strokeStyle='#0a0f26';x.stroke();x.lineWidth=2.6;x.setLineDash([4.5,2.6]);x.strokeStyle=q[1];x.stroke();x.setLineDash([])}else{x.save();x.translate(-e.x,-e.y);x.lineCap='round';x.beginPath();if(e.shape==='arc')x.arc(e.cx,e.cy,e.R,e.rot-e.span,e.rot+e.span);else{const c=Math.cos(e.rot)*e.w/2,s=Math.sin(e.rot)*e.w/2;x.moveTo(e.x-c,e.y-s);x.lineTo(e.x+c,e.y+s)}x.lineWidth=2.6;x.setLineDash([4,5]);x.strokeStyle='#0a0f26';x.stroke();x.lineDashOffset=1;x.lineWidth=1.8;x.strokeStyle=q[1];x.stroke();x.restore()}
    x.lineWidth=2.6;x.strokeStyle='#fff';x.beginPath();x.arc(0,-2.6,3.4,Math.PI,0);x.lineTo(3.4,0);x.moveTo(-3.4,-2.6);x.lineTo(-3.4,0);x.stroke();x.fillStyle=q[1];x.strokeStyle=q[2];x.lineWidth=1.4;x.beginPath();x.rect(-5.6,-1.2,11.2,8);x.fill();x.stroke();x.fillStyle=q[2];x.fillRect(-1,1,2,3.6);x.restore()}
  // Coppia di ali con la radice ai lati di (X,Y): s misura, f battito (radianti)
  function plume(x,X,Y,s,f){for(const d of[-1,1]){x.save();x.translate(X+d*8*s,Y-1*s);x.scale(d*s,s);x.rotate(-.12+f);x.beginPath();x.moveTo(0,3);x.bezierCurveTo(2,-8,12,-15,22,-15);x.quadraticCurveTo(21,-10,18.5,-8);x.quadraticCurveTo(19.5,-4,15.5,-2);x.quadraticCurveTo(15.5,2,11,3);x.quadraticCurveTo(8,7,0,6);x.closePath();x.fillStyle='#ffffff';x.fill();x.lineJoin='round';x.lineWidth=1.7;x.strokeStyle='#8a78c8';x.stroke();x.beginPath();x.moveTo(5,0);x.quadraticCurveTo(10,-6,16,-8);x.moveTo(6,3);x.quadraticCurveTo(10,0,13,-1.6);x.lineWidth=1.1;x.strokeStyle='#b9c6f2';x.stroke();x.restore()}}
  // Una sola ala grande, per il cestino
  function plume1(x,s,f){x.scale(s,s);x.rotate(-.1+f);x.beginPath();x.moveTo(-2,5);x.bezierCurveTo(4,-9,16,-14,27,-12);x.quadraticCurveTo(26,-7,22.5,-5.5);x.quadraticCurveTo(23,-1,18,0);x.quadraticCurveTo(17.5,4.5,12,5);x.quadraticCurveTo(8,9,-2,9);x.closePath();x.fillStyle='#fff';x.fill();x.lineJoin='round';x.lineWidth=1.5;x.strokeStyle='#8a78c8';x.stroke();x.beginPath();x.moveTo(5,2);x.quadraticCurveTo(11,-5,20,-7);x.moveTo(6,5);x.quadraticCurveTo(11,1,16,0);x.lineWidth=1;x.strokeStyle='#b9c6f2';x.stroke()}
  const halo2=(x,X,Y,w)=>{x.beginPath();x.ellipse(X,Y,w,w*.32,0,0,7);x.lineWidth=3.4;x.strokeStyle='#9a6a10';x.stroke();x.lineWidth=2;x.strokeStyle='#ffe27a';x.stroke()};
  function element(x,e){
    // Fantasma: resta appena visibile finché non torna solido
    if(e.off){x.globalAlpha=.22;element(x,{...e,off:false});x.globalAlpha=1;return}
    if(e.lost)return;if(e.half!==undefined)return half(x,e);
    // Angioletto: alette e aureola. Appena nato è più spento, dal tiro dopo si accende
    if(e.type==='angel'&&!e.dead){x.save();x.globalAlpha=e.hp<9?1:.6;plume(x,e.x,e.y,e.shape==='circle'?1:.95,0);x.restore()}
    if(e.shape==='arc'||e.shape==='bar')return e.live?turning(x,e):brick(x,e);
    if(e.shape==='rect'){x.fillStyle=e.color;x.fillRect(e.x-e.w/2,e.y-e.h/2,e.w,e.h);return}
    if(e.dead){x.beginPath();x.arc(e.x,e.y,e.r+6,0,7);x.fillStyle=e.color+'88';x.fill()}
    const r=e.r*1.28,T=e.type==='key'?'key'+e.key:e.type;x.drawImage(fit(T,r*2,(q,n)=>q.drawImage(sprite(T),0,0,n,n)),e.x-r,e.y-r,r*2,r*2);if(e.seal)lock(x,e);
    if(e.dead){x.beginPath();x.arc(e.x,e.y,e.r*.5,0,7);x.fillStyle='#fff';x.fill()}
    else if(e.hp>1&&e.hp<Infinity){c=x;text(e.hp,e.x,e.y,14,'#fff')}}
  // Copia già della misura esatta sullo schermo: molto più veloce che rimpicciolire ogni volta l'originale
  const fitted=new Map();
  function fit(key,size,make){
    const n=Math.max(8,Math.ceil(size*(P.px||3))),k=key+n;let s=fitted.get(k);
    if(!s){if(fitted.size>260)fitted.clear();s=document.createElement('canvas');s.width=s.height=n;const x=s.getContext('2d');x.imageSmoothingQuality='high';make(x,n);fitted.set(k,s)}return s}
  // Blocchetti curvi e barrette in movimento: disegnati una volta da fermi, poi solo ruotati
  function turning(x,e){
    const R=e.bound+e.h/2+9,key=[e.type,e.shape,e.dead?1:0,e.hp,e.R,e.span,e.w,e.h].join(),a=e.shape==='arc'?e.rot+Math.PI/2:e.rot;
    const s=fit(key,R*2,(c2,n)=>{const k=n/(R*2);c2.setTransform(k,0,0,k,n/2,n/2);const q={...e,off:false,x:0,y:0,rot:e.shape==='arc'?-Math.PI/2:0,cx:0,cy:e.R};brick(c2,{...q,hp:1,seal:null})});
    x.save();x.translate(e.x,e.y);x.rotate(a);x.drawImage(s,-R,-R,R*2,R*2);x.restore();if(e.seal)lock(x,e);
    if(!e.dead&&e.hp>1&&e.hp<Infinity){c=x;text(e.hp,e.x,e.y,14,'#fff')}}
  // Metà di una sfera tagliata dalla lama: il lato del taglio è un bordo di luce
  function half(x,e){const R=14.7,c=Math.cos(e.half),s=Math.sin(e.half),X=e.x-c*5,Y=e.y-s*5;
    if(e.dead){x.beginPath();x.arc(e.x,e.y,e.r+6,0,7);x.fillStyle=e.color+'88';x.fill()}
    x.save();x.beginPath();x.arc(X,Y,R,e.half-Math.PI/2,e.half+Math.PI/2);x.closePath();x.clip();x.drawImage(sprite(e.src||'normal'),X-R,Y-R,R*2,R*2);x.restore();
    x.lineCap='round';for(const[w,col]of[[4.5,'#7a4a08'],[2.4,'#fff6c0']]){x.beginPath();x.moveTo(X-s*10.5,Y+c*10.5);x.lineTo(X+s*10.5,Y-c*10.5);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
    if(e.dead){x.beginPath();x.arc(e.x,e.y,4,0,7);x.fillStyle='#fff';x.fill()}}
  // Prigione sferica: bolla viola, con un arco che mostra il tempo rimasto e un lampo dove la pallina urta la parete
  function dome(x,c){
    const R=c.R*Math.min(1,.4+c.t*5),left=1-c.t/P.cfg.prisonTime,g=x.createRadialGradient(c.x-R*.3,c.y-R*.35,R*.1,c.x,c.y,R);
    g.addColorStop(0,'#ffffff14');g.addColorStop(.6,'#b58cff1f');g.addColorStop(.9,'#8a4dff59');g.addColorStop(1,'#c9a6ffa6');
    x.beginPath();x.arc(c.x,c.y,R,0,7);x.fillStyle=g;x.fill();x.lineWidth=9;x.strokeStyle='#5b1fb880';x.stroke();x.lineWidth=2.5;x.strokeStyle='#b58cff';x.stroke();
    x.lineCap='round';x.beginPath();x.arc(c.x,c.y,R,-Math.PI/2,-Math.PI/2+Math.PI*2*left);x.lineWidth=4;x.strokeStyle='#f4ecff';x.stroke();
    x.beginPath();x.arc(c.x,c.y,R*.84,3.55,4.35);x.lineWidth=7;x.strokeStyle='#ffffff66';x.stroke();x.beginPath();x.arc(c.x,c.y,R*.84,4.5,4.62);x.stroke();
    const k=c.t-c.bump;if(c.bump>=0&&k<.25){x.globalAlpha=1-k*4;x.beginPath();x.arc(c.x,c.y,R,c.a-.45,c.a+.45);x.lineWidth=11;x.strokeStyle='#fff';x.stroke();x.globalAlpha=1}}
  // Effetti dei poteri, sopra le sfere
  function skill(x,g){
    if(g.guard>0)barrier(x,g);
    // Cuscino: sale quando serve e si schiaccia sotto la pallina
    const w=g.pillow;if(w&&w.up>.02&&img.cushion.width&&g.power){const q=Math.sin(w.squash*Math.PI)*.35,W=124*(1+q*.5),H=116*(1-q);x.drawImage(img.cushion,w.x-W/2,P.cfg.H+22-w.up*84+(116-H)*.7,W,H)}
    const l=g.lance,s=g.sun;
    if(l){x.save();x.translate(l.x,l.y);x.lineCap='round';
      for(const[w,col]of[[22,'#7df5c422'],[11,'#7df5c466'],[4,'#eafff6']]){x.beginPath();x.moveTo(0,-250);x.lineTo(0,0);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
      x.beginPath();x.moveTo(0,44);x.lineTo(15,2);x.lineTo(5,-26);x.lineTo(-5,-26);x.lineTo(-15,2);x.closePath();x.fillStyle='#d9fff0';x.fill();x.lineWidth=3;x.strokeStyle='#138a63';x.stroke();x.restore()}
    if(s){const k=Math.min(1,s.t/P.cfg.sunDelay),R=12+34*k,gr=x.createRadialGradient(s.x,s.y,R*.2,s.x,s.y,R*2);
      gr.addColorStop(0,'#fffbe0');gr.addColorStop(.35,'#ffd23d');gr.addColorStop(.52,'#ff7a12');gr.addColorStop(1,'#ff4a0000');x.fillStyle=gr;x.beginPath();x.arc(s.x,s.y,R*2,0,7);x.fill();
      x.beginPath();x.arc(s.x,s.y,s.R,0,7);x.setLineDash([10,9]);x.lineWidth=2.5;x.strokeStyle='#ffd23dcc';x.stroke();x.setLineDash([])}
    if(g.frozen>0){const b=g.ball,k=g.frozen/P.cfg.freezeTime;x.lineCap='butt';
      x.beginPath();x.arc(b.x,b.y,24,0,7);x.fillStyle='#8a3cff40';x.fill();x.lineWidth=5;x.strokeStyle='#2a0f55';x.stroke();
      x.beginPath();x.arc(b.x,b.y,24,-Math.PI/2,-Math.PI/2+2*Math.PI*k);x.lineWidth=3.5;x.strokeStyle='#e2c4ff';x.stroke()}}
  // Effetti dei poteri che riguardano blocchetti e pallina
  function extras(x,g){
    if(!g.power||g.party)return;const id=g.skillId,t=g.time;
    if(id==='hammer')hammer(x,g);
    if(id==='sniff')for(const e of g.elements)if(P.skills.sniff.special(e)){const r=17+2.5*Math.sin(t*5+e.id);x.beginPath();x.arc(e.x,e.y,r,0,7);x.lineWidth=2.5;x.strokeStyle='#ffd0da';x.stroke()}
    if(id==='ice')for(const e of g.elements)if(e.ice&&!e.gone){x.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;x.lineTo(e.x+Math.cos(a)*19,e.y+Math.sin(a)*19)}x.closePath();x.fillStyle='#bdf1ff70';x.fill();x.lineWidth=2.5;x.strokeStyle='#e9fbff';x.stroke()}
    if(id==='chain')storm(x,g);
    if(id==='wings')rail(x,g);
    if(id==='purge')calm(x,g);
    if(id==='fortress'&&g.cell)dome(x,g.cell);
    if(id==='kagura')for(const b of g.flying)if(!b.out)blaze(x,b,t);
    if(id==='vision'&&g.seek)search(x,g);
    if(id==='vision'&&g.seen&&!g.seen.no)future(x,g);
    if(id==='swap')control(x,g);
    if(id==='thunder')slumber(x,g);if(id==='jajan')hands3(x,g);if(id==='zip')edges(x,g);if(id==='ribbon'&&g.state==='flying'&&!g.ball.out)cloth(x,g);
    if(id==='spirits')helpers(x,g);if(id==='path')lightway(x,g);if(id==='snake')serpent(x,g);if(id==='swarm')for(const m of g.motes)mote(x,m);
    if(id==='portals'&&g.gates){
      // Un filo di luce unisce i portali gemelli mentre si mira
      if(g.state==='aim')for(const i of[0,2]){const a=g.gates[i],b=g.gates[i+1];x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.setLineDash([3,11]);x.lineDashOffset=-t*30;x.lineCap='round';x.lineWidth=3;x.strokeStyle=i?'#7ce0ffb0':'#c58bffb0';x.stroke();x.setLineDash([])}
      g.gates.forEach((q,i)=>gate(x,q,t,i>1))}
    for(const o of g.thrown){x.save();x.translate(o.x-o.e.x,o.y-o.e.y);element(x,{...o.e,dead:false,hp:1});x.restore()}
    if(id==='hands')claws(x,g);
    for(const b of g.flying){if(b.out)continue;
      if(id==='sniff'&&b.prey&&!b.prey.dead){x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.prey.x,b.prey.y);x.setLineDash([4,6]);x.lineWidth=2;x.strokeStyle='#ffd0da';x.stroke();x.setLineDash([])}
      if(id==='cyclone')swirl(x,b.x,b.y,b.r+P.cfg.cycloneR,t*14);
      if(id==='spear')dart(x,b);
      if(id==='blade')sword(x,b);
      if(id==='snatch'&&b.trail)streak(x,b);
      if(id==='rage')shade(x,b,t);
      if(id==='daylight')for(let i=6;i;i--){const q=.013*i,w=b.r*(1.25-i*.14);x.beginPath();x.arc(b.x-b.vx*q+Math.sin(t*31+i*2)*3,b.y-b.vy*q-i*1.5+Math.cos(t*27+i)*3,w,0,7);x.fillStyle=['#ffe27acc','#ffb02eb0','#ff8a1f99','#ff5a1f80','#e8391f60','#a01d1040'][i-1];x.fill()}
      if(id==='detonate'&&b.booms<P.cfg.detonateMax)label(x,''+b.fuse,b.x,b.y-20);
      if(id==='ice'&&b.hold>0){x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?21:27;x.lineTo(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r)}x.closePath();x.fillStyle='#c9f4ff99';x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke()}}}
  // Mani oscure: un braccio d'ombra esce dall'angolo e finisce nella mano
  function claws(x,g){
    const rest=[{side:-1,x:105,y:505,grip:0,uses:0},{side:1,x:P.cfg.W-105,y:505,grip:0,uses:0}];
    for(const h of g.hands||rest){const s=h.side,ax=s<0?25:P.cfg.W-25,ay=590,sw=Math.sin(g.time*2.2+s)*4*(h.grip?0:1),hx=h.x+sw,hy=h.y+40;
      x.save();x.lineCap='round';for(const[w,col]of[[40,'#a83cff30'],[30,'#a83cff66'],[24,'#0e041a']]){x.beginPath();x.moveTo(ax,ay);x.quadraticCurveTo(ax+(hx-ax)*.25,hy+30,hx,hy+4);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
      if(img.hand.width){const q=h.grip?.86:1,W=92*q,H=113*(h.grip?.92:1);x.translate(hx,hy);x.rotate((ax-hx)/900-s*.12);x.scale(-s,1);x.drawImage(img.hand,-W*.54,-H*.86,W,H)}x.restore()}}
  // Vento: scie che scorrono sul campo e una freccia con verso e forza
  function wind(x,g){
    const w=g.wind(g.time)/g.level.wind.force,a=Math.abs(w),d=w<0?-1:1,W=P.cfg.W;x.save();x.lineCap='round';x.lineWidth=2;x.strokeStyle='#e8ecff';x.globalAlpha=.34*a;x.beginPath();
    for(let i=0;i<16;i++){const px=(((i*151+g.drift*(1+i%3*.35))%(W+120))+W+120)%(W+120)-60,py=165+(i*73)%325;x.moveTo(px,py);x.quadraticCurveTo(px-d*38*a,py+5,px-d*(50+i%4*16)*a,py)}x.stroke();x.globalAlpha=1;
    const cx=650,cy=148,l=44*w;label(x,'VENTO',cx,cy-17);x.lineWidth=9;x.strokeStyle='#0a1230';x.beginPath();x.moveTo(cx-44,cy+3);x.lineTo(cx+44,cy+3);x.stroke();x.lineWidth=5.5;x.strokeStyle='#42507f';x.stroke();
    x.strokeStyle='#9fe0ff';x.beginPath();x.moveTo(cx,cy+3);x.lineTo(cx+l,cy+3);x.stroke();if(a>.12){x.beginPath();x.moveTo(cx+l+d*15,cy+3);x.lineTo(cx+l,cy-7);x.lineTo(cx+l,cy+13);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='#0a1230';x.stroke()}x.restore()}
  // Portali: due vortici dello stesso colore per ogni coppia
  const DOOR=[['#7ce9ff','#1467d8'],['#ffb0f2','#a4189a'],['#c4ff9a','#1d8a3a']];
  function doors(x,g){const t=performance.now()/1000,R=P.cfg.doorR;g.level.doors.forEach((d,i)=>{const[a,b]=DOOR[i%3];for(let k=0;k<2;k++){x.save();x.translate(d[k*2],d[k*2+1]);
    glow(x,0,0,R*1.75,a+'90',b+'50',a);x.beginPath();x.arc(0,0,R,0,7);x.fillStyle='#060a20';x.fill();x.lineWidth=4;x.strokeStyle=a;x.stroke();x.lineWidth=1.5;x.strokeStyle='#fff';x.stroke();
    x.rotate((k?-1:1)*t*2.2);x.lineCap='round';for(let j=0;j<3;j++){x.rotate(2*Math.PI/3);x.beginPath();for(let q=0;q<=12;q++){const u=q/12,r=2+u*(R-5),v=u*2.6*(k?-1:1);x.lineTo(Math.cos(v)*r,Math.sin(v)*r)}x.lineWidth=3;x.strokeStyle=j?a:b;x.stroke()}x.beginPath();x.arc(0,0,3,0,7);x.fillStyle='#fff';x.fill();x.restore()}})}
  // Astri: quelli che attirano sono viola con gli anelli che si stringono, quelli che respingono sono dorati e gli anelli si allargano
  function stars(x,g){const t=g.time;for(const w of g.level.wells){const v=g.pull(w,t)/Math.abs(w.f),k=Math.min(1,Math.abs(v)),pull=v>0,A=pull?'#c79bff':'#ffd56a',B=pull?'#5b22c8':'#e07a12';x.save();x.translate(w.x,w.y);
    const q=x.createRadialGradient(0,0,4,0,0,w.r);q.addColorStop(0,B+'a0');q.addColorStop(.45,B+'3c');q.addColorStop(1,B+'00');x.globalAlpha=.35+.65*k;x.fillStyle=q;x.beginPath();x.arc(0,0,w.r,0,7);x.fill();
    x.strokeStyle=A;x.lineWidth=2;for(let i=0;i<4;i++){const u=((t*.35+i/4)%1),r=(pull?1-u:u)*w.r;x.globalAlpha=k*.5*Math.sin(u*Math.PI);x.beginPath();x.arc(0,0,Math.max(1,r),0,7);x.stroke()}
    x.globalAlpha=k*.6;x.setLineDash([3,9]);x.beginPath();x.arc(0,0,w.r,0,7);x.stroke();x.restore()}x.globalAlpha=1}
  // Chiavi ancora da prendere: un alone che pulsa, più spento se la chiave è a sua volta sigillata
  function keys(x,g){const k=.5+.5*Math.sin(performance.now()/260);for(const e of g.elements)if(e.type==='key'&&!e.dead){const q=SEAL[e.key]||SEAL.a;x.globalAlpha=e.seal?.25:.45+.45*k;x.beginPath();x.arc(e.x,e.y,e.r+6+k*4,0,7);x.lineWidth=2.6;x.strokeStyle=q[1];x.stroke()}x.globalAlpha=1}
  // ---- Diane (gigantessa): il martello. La testa ha misura fissa, il manico si allunga dal cannone al bersaglio
  const HK=.33;
  function gideon(x,X,Y,a,len,side,k=1){const i=img.gideon;if(!i.width||len<4)return;const s=HK*k*457/i.width,top=i.height*.53,cx=i.width*.647,h=top*s;x.save();x.translate(X,Y);x.rotate(a+Math.PI/2);x.scale(side,1);
    // Prima il manico liscio, poi la testa: davanti al cannone si vede solo la parte già uscita
    x.beginPath();x.rect(-200,-len-60,400,len+60);x.clip();const y=-len+h*.19;if(len>h*.7)x.drawImage(i,i.width*.55,i.height*.56,i.width*.2,i.height*.34,-i.width*.097*s,y+h*.78,i.width*.2*s,Math.max(1,len-h*.7));x.drawImage(i,0,0,i.width,top,-cx*s,-len-h*.11,i.width*s,h);x.restore()}
  function hammer(x,g){const s=g.smash;let q=g.start;if(!s){if(g.state==='aim'){x.save();x.globalAlpha=1;gideon(x,q.x+Math.cos(g.angle)*22,q.y-14+Math.sin(g.angle)*22,g.angle,30+3*Math.sin(g.time*4),1,.5);x.restore()}return}
    if(s.done)return;
    // Bersaglio vicinissimo: il perno arretra dietro il cannone, così il martello si vede tutto
    const D=Math.max(150,s.d),Q={x:s.x-Math.cos(s.a)*D,y:s.y-Math.sin(s.a)*D};q=Q;const T=P.cfg.smashTime,u=s.t/T,off=52/Math.max(130,s.d);let a,l;if(u<1){const k=Math.min(1,u/.55),e=u<.45?0:((u-.45)/.55)**2.4;l=D*(.25+.75*(1-(1-k)**2));a=s.a-s.side*(1.15*(1-e)+off)}else{const k=Math.min(1,(s.t-T-.24)/.36);l=D*(1-Math.max(0,k)**2*.96);a=s.a-s.side*off}
    if(u>.45&&u<1.02){x.save();x.beginPath();x.arc(q.x,q.y,D,s.a-1.2,s.a+1.2);x.restore();x.save();x.globalAlpha=.35;x.beginPath();const A=s.a-s.side*1.15,B=a;x.arc(q.x,q.y,D,Math.min(A,B),Math.max(A,B));x.lineWidth=78;x.lineCap='butt';const G=x.createLinearGradient(q.x+Math.cos(A)*s.d,q.y+Math.sin(A)*s.d,s.x,s.y);G.addColorStop(0,'#ffd98a00');G.addColorStop(1,'#ffe9b0');x.strokeStyle=G;x.stroke();x.restore()}
    gideon(x,q.x,q.y,a,l,s.side)}
  // Masso: roccia del colore del blocchetto da cui è nato
  function boulder(x,b,X,Y){const p=PEG[b.rock]||PEG.normal,r=b.r;x.save();x.translate(X,Y);x.rotate((X+Y)*.025);const G=x.createRadialGradient(-r*.35,-r*.4,1,0,0,r*1.15);G.addColorStop(0,'#efe0c4');G.addColorStop(.5,'#a68660');G.addColorStop(1,'#4f3620');x.beginPath();for(let i=0;i<9;i++){const a=i*.698,q=r*[1,.9,1.05,.95,1.03,.9,1,.94,1.04][i];x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fillStyle=G;x.fill();x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#22130a';x.stroke();x.lineWidth=1.8;x.strokeStyle='#fff';x.stroke();
    x.beginPath();x.moveTo(-r*.6,-r*.1);x.lineTo(-r*.1,r*.15);x.lineTo(0,r*.65);x.moveTo(r*.1,-r*.7);x.lineTo(r*.2,-r*.2);x.lineTo(r*.65,r*.05);x.lineWidth=2.6;x.strokeStyle=p[1];x.stroke();x.lineWidth=1;x.strokeStyle=p[0];x.stroke();x.restore()}
  // ---- Zeldris: l'abisso. Il campo si apre dal centro e si richiude allo stesso modo
  let pit=null,pitK=0,pitT=0;
  function pitArt(){if(pit)return pit;const W=1040,H=640,s=document.createElement('canvas');s.width=W;s.height=H;const x=s.getContext('2d');let q=7;const R=(a,b)=>{q=(q*16807)%2147483647;return a+(b-a)*q/2147483647};
    const G=x.createRadialGradient(520,378,20,520,378,640);G.addColorStop(0,'#000');G.addColorStop(.1,'#12021c');G.addColorStop(.3,'#3c0a4a');G.addColorStop(.6,'#1a0630');G.addColorStop(1,'#07020f');x.fillStyle=G;x.fillRect(0,0,W,H);
    for(let i=0;i<34;i++){const a=R(0,6.3),d=R(120,520),r=R(50,170),X=520+Math.cos(a)*d,Y=378+Math.sin(a)*d*.7,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,i%3?'#7a1a8a30':'#c0207a2c');g.addColorStop(1,'#7a1a8a00');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}
    for(let i=0;i<240;i++){x.globalAlpha=R(.2,.9);x.fillStyle=i%4?'#fff':'#ff9ad8';x.beginPath();x.arc(R(0,W),R(0,H),R(.4,1.5),0,7);x.fill()}x.globalAlpha=1;return pit=s}
  function abyss(x,g){const now=performance.now()/1000,dt=Math.min(.05,now-pitT);pitT=now;pitK=Math.max(0,Math.min(1,pitK+(g.abyss?1:-1)*dt/.75));if(!pitK)return;const k=pitK*pitK*(3-2*pitK),X=P.cfg.W/2,Y=318,R=k*640;x.save();x.beginPath();x.arc(X,Y,Math.max(1,R),0,7);x.clip();x.drawImage(pitArt(),X-520,Y-378);
    // Bracci che girano e anello di luce attorno al buio
    x.translate(X,Y);x.globalCompositeOperation='lighter';x.lineCap='round';for(let j=0;j<5;j++){x.beginPath();for(let i=0;i<=26;i++){const u=i/26,r=34+u*u*300,a=j*2*Math.PI/5-now*.55-u*3.1;x.lineTo(Math.cos(a)*r,Math.sin(a)*r*.86)}x.lineWidth=16;x.strokeStyle=j%2?'#6a1a9a26':'#c01f7a24';x.stroke();x.lineWidth=3;x.strokeStyle='#ff9ae02c';x.stroke()}
    x.globalCompositeOperation='source-over';const q=x.createRadialGradient(0,0,20,0,0,58);q.addColorStop(0,'#000');q.addColorStop(.5,'#000');q.addColorStop(.62,'#ff5ab4');q.addColorStop(.7,'#ffd0f0');q.addColorStop(.8,'#a02a9a90');q.addColorStop(1,'#a02a9a00');x.fillStyle=q;x.beginPath();x.arc(0,0,58,0,7);x.fill();x.restore();
    if(k<1){x.beginPath();x.arc(X,Y,R,0,7);x.lineWidth=7;x.strokeStyle='#ff7ac8b0';x.stroke()}}
  const poly=(x,p,w,col)=>{x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.lineWidth=w;x.strokeStyle=col;x.stroke()};
  // Lama luminosa: punta in avanti e scia dorata
  function sword(x,b){x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx));x.lineCap='round';
    for(const[w,col,l]of[[20,'#ffd23d2e',120],[10,'#ffe98a70',95]]){x.beginPath();x.moveTo(-l,0);x.lineTo(-6,0);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
    x.beginPath();x.moveTo(44,0);x.lineTo(30,-7);x.lineTo(-26,-5);x.lineTo(-26,5);x.lineTo(30,7);x.closePath();x.fillStyle='#fffdf0';x.fill();x.lineWidth=2.5;x.strokeStyle='#c98a1a';x.stroke();
    x.beginPath();x.moveTo(-22,0);x.lineTo(34,0);x.lineWidth=1.6;x.strokeStyle='#ffd23d';x.stroke();
    x.beginPath();x.moveTo(-26,-14);x.lineTo(-26,14);x.lineWidth=7;x.strokeStyle='#7a4a08';x.stroke();x.lineWidth=4;x.strokeStyle='#ffd23d';x.stroke();x.beginPath();x.moveTo(-28,0);x.lineTo(-41,0);x.lineWidth=6;x.strokeStyle='#7a4a08';x.stroke();x.lineWidth=3;x.strokeStyle='#3f7bd9';x.stroke();x.restore()}
  // Pallina fulminea: si vede soltanto la scia
  function streak(x,b){const p=b.trail,n=p.length;if(n<4||!b.fast)return;x.lineCap='round';x.lineJoin='round';
    for(let i=n;i>4;i-=16){const s=p.slice(Math.max(0,i-18),i),a=i/n;x.globalAlpha=a*.55;poly(x,s,9*a+2,'#ff2f4a');x.globalAlpha=a;poly(x,s,2.6*a+.6,'#ffe9ec')}x.globalAlpha=1}
  // Alone di oscurità attorno alla pallina
  function shade(x,b,t){if(b.mad<=0)return;const p=b.trail;x.lineCap='round';x.lineJoin='round';
    for(let i=0;i<p.length;i+=8){const k=i/p.length,r=(5+14*k);x.beginPath();x.arc(p[i]+Math.sin(t*20+i)*3,p[i+1]+Math.cos(t*17+i)*3,r,0,7);x.fillStyle=i%16?'#0b0214aa':'#4b108066';x.fill()}
    x.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10+t*5,r=i%2?15:23+5*Math.sin(t*26+i*2.3);x.lineTo(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r)}x.closePath();x.fillStyle='#0a0213e6';x.fill();x.lineWidth=2.5;x.strokeStyle='#a23cff';x.stroke()}
  // Bordo su cui scorre il cannone e ali d'ombra dietro di lui
  function rail(x,g){const C=P.cfg,L=C.railX,R=C.W-L,T=g.level.arena.start.y,B=C.railLow,s=g.start,aim=g.state==='aim';
    if(aim){x.save();x.lineCap='round';x.lineJoin='round';const path=()=>{x.beginPath();x.moveTo(L,B);x.lineTo(L,T);x.lineTo(R,T);x.lineTo(R,B)};path();x.lineWidth=12;x.strokeStyle='#0b021499';x.stroke();path();x.lineWidth=3;x.strokeStyle='#c06bff';x.setLineDash([12,12]);x.lineDashOffset=-g.time*26;x.stroke();x.restore()}
    const f=1+.1*Math.sin(g.time*5);x.save();x.translate(s.x,s.y);x.rotate(g.normal-Math.PI/2);x.lineJoin='round';
    for(const d of[-1,1]){x.save();x.scale(d,1);x.rotate(-.12*f);x.beginPath();x.moveTo(8,8);x.quadraticCurveTo(34,-34*f,86,-22*f);x.quadraticCurveTo(76,-8,80,8);x.quadraticCurveTo(64,0,58,18);x.quadraticCurveTo(46,8,38,24);x.quadraticCurveTo(28,14,10,20);x.closePath();x.fillStyle='#0c0316';x.fill();x.lineWidth=2.5;x.strokeStyle='#8a3cff';x.stroke();x.restore()}
    if(aim){x.beginPath();x.arc(0,4,30+3*Math.sin(g.time*6),0,7);x.lineWidth=2.5;x.strokeStyle='#e2c4ff';x.stroke()}x.restore()}
  // Onda purificatrice: un cerchio chiaro che si allarga dal cannone
  function calm(x,g){const w=g.wave;if(!w)return;x.globalAlpha=Math.max(0,1-w.R/720);for(const[l,col,o]of[[34,'#eafff044',0],[12,'#c9ffd8aa',4],[4,'#fff',10]]){x.beginPath();x.arc(w.x,w.y,Math.max(1,w.R-o),0,7);x.lineWidth=l;x.strokeStyle=col;x.stroke()}x.globalAlpha=1}
  // Ricerca del tiro migliore: i futuri possibili balenano uno dopo l'altro, il migliore resta acceso
  function search(x,g){const k=g.seek;x.lineCap='round';x.lineJoin='round';if(k.last){x.globalAlpha=.4;poly(x,k.last.pts,2,'#fff3c4')}if(k.best){x.globalAlpha=.75;poly(x,k.best.pts,3,'#ffc53d')}x.globalAlpha=1;
    const s=g.start;for(let i=0;i<3;i++){const q=(k.t*.9+i/3)%1;x.globalAlpha=(1-q)*.7;x.beginPath();x.arc(s.x,s.y,20+q*420,0,7);x.lineWidth=3;x.strokeStyle='#ffe7a0';x.stroke()}x.globalAlpha=1}
  // Visione: il percorso intero, con una pallina fantasma che lo ripercorre e un anello su ciò che verrà colpito
  function future(x,g){if(g.state!=='vision'&&g.state!=='flying')return;const s=g.seen,p=s.pts,n=p.length/2,m=g.state==='vision'?Math.min(n,Math.max(2,s.t*300|0)):n;x.lineCap='round';x.lineJoin='round';
    if(g.state==='flying')x.globalAlpha=.35;poly(x,p.slice(0,m*2),7,'#2a1d00aa');poly(x,p.slice(0,m*2),2.8,'#ffe7a0');
    // Chi si muove è mostrato dove sarà al momento del colpo
    for(const h of s.hits)if(h.i<=m){if(h.live){const a=x.globalAlpha;x.globalAlpha=a*.6;x.drawImage(sprite(h.type),h.x-14,h.y-14,28,28);x.globalAlpha=a}x.beginPath();x.arc(h.x,h.y,18,0,7);x.lineWidth=3;x.strokeStyle=h.type==='target'?'#ff9a3d':'#fff3c4';x.stroke()}
    if(g.state==='vision'){x.globalAlpha=.85;x.drawImage(halo('#ffe7a0'),p[m*2-2]-14,p[m*2-1]-14,28,28)}x.globalAlpha=1}
  // Controllo mentale: il blocchetto scelto, quello sotto il puntatore e lo scambio in corso
  function control(x,g){const mark=(e,col,r)=>{const R=(e.shape==='circle'?e.r:20)+r;x.beginPath();x.arc(e.x,e.y,R,0,7);x.lineWidth=3.5;x.strokeStyle=col;x.stroke();for(let i=0;i<4;i++){const a=g.time*3+i*1.57;x.beginPath();x.arc(e.x,e.y,R+5,a,a+.6);x.lineWidth=2.5;x.strokeStyle='#fff';x.stroke()}};
    if(g.choosing){const h=g.under(g.target.x,g.target.y);if(g.picked){mark(g.picked,'#d38cff',7);x.beginPath();x.moveTo(g.picked.x,g.picked.y);x.lineTo(h&&h!==g.picked?h.x:g.target.x,h&&h!==g.picked?h.y:g.target.y);x.setLineDash([5,7]);x.lineWidth=2.5;x.strokeStyle='#e8c4ff';x.stroke();x.setLineDash([])}if(h&&h!==g.picked)mark(h,'#e8c4ff',5)}
    const t=g.trade;if(t){const k=Math.min(1,t.t/.45),q=k*k*(3-2*k),A=t.a,B=t.b,dx=B.x-A.x,dy=B.y-A.y,l=Math.hypot(dx,dy)||1,o=Math.sin(Math.PI*k)*46;
      for(const[s,d,e]of[[A,1,B],[B,-1,A]]){const px=s.x+dx*d*q-dy/l*o*d,py=s.y+dy*d*q+dx/l*o*d;x.beginPath();x.arc(px,py,22,0,7);x.fillStyle='#a23cff66';x.fill();x.drawImage(sprite(e.type),px-15,py-15,30,30)}}}
  // Freccia di luce orientata nel verso del moto
  function dart(x,b){x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx));x.lineCap='round';
    for(const[w,col,l]of[[16,'#ffd98a33',95],[8,'#ffd98a88',80],[3,'#fffbe8',70]]){x.beginPath();x.moveTo(-l,0);x.lineTo(0,0);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
    x.beginPath();x.moveTo(34,0);x.lineTo(2,11);x.lineTo(10,0);x.lineTo(2,-11);x.closePath();x.fillStyle='#fffbe8';x.fill();x.lineWidth=2.5;x.strokeStyle='#b9761c';x.stroke();x.restore()}
  // Fulmine spezzato fra due punti
  function zap(x,a,b,w,col,amp){const n=Math.max(3,Math.hypot(b.x-a.x,b.y-a.y)/22|0),nx=-(b.y-a.y),ny=b.x-a.x,l=Math.hypot(nx,ny)||1;x.beginPath();x.moveTo(a.x,a.y);
    for(let i=1;i<n;i++){const k=i/n,o=(Math.random()-.5)*amp;x.lineTo(a.x+(b.x-a.x)*k+nx/l*o,a.y+(b.y-a.y)*k+ny/l*o)}x.lineTo(b.x,b.y);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
  function storm(x,g){x.lineJoin='round';x.lineCap='round';const q=g.bolt?g.bolt.q:g.charges,n=q.length;
    if(g.bolt){const k=Math.max(0,1-g.bolt.t/P.cfg.chainTime);if(n>2){x.beginPath();q.forEach(p=>x.lineTo(p.x,p.y));x.closePath();x.globalAlpha=k*.45;x.fillStyle='#bfe4ff';x.fill()}x.globalAlpha=Math.min(1,k*2)}
    for(let i=0;i<(n>2?3:n-1);i++){const a=q[i],b=q[(i+1)%n];if(g.bolt){zap(x,a,b,10,'#8fd0ff88',34);zap(x,a,b,4,'#fff',26)}else zap(x,a,b,1.6,'#8fd0ff88',12)}
    x.globalAlpha=1;if(!g.bolt)for(const p of q){const a=g.time*9;for(let i=0;i<3;i++){x.beginPath();x.arc(p.x,p.y,20,a+i*2.1,a+i*2.1+1.1);x.lineWidth=3;x.strokeStyle='#d8f0ff';x.stroke()}}}
  function gate(x,q,t,i){const R=P.cfg.portalR,col=i?'#7ce0ff':'#c58bff';x.save();x.translate(q.x,q.y);const gr=x.createRadialGradient(0,0,2,0,0,R*1.5);gr.addColorStop(0,'#0a0626');gr.addColorStop(.55,col+'cc');gr.addColorStop(1,col+'00');
    x.beginPath();x.arc(0,0,R*1.5,0,7);x.fillStyle=gr;x.fill();x.lineCap='round';for(let k=0;k<4;k++){const a=(i?-1:1)*t*3+k*1.57;x.beginPath();x.arc(0,0,R-k*5,a,a+1.9);x.lineWidth=3.4-k*.5;x.strokeStyle=k%2?'#fff':col;x.stroke()}
    // Punto pieno o anello al centro: la coppia si riconosce anche senza guardare il colore
    x.beginPath();x.arc(0,0,i?7:5,0,7);if(i){x.lineWidth=3.5;x.strokeStyle='#fff';x.stroke()}else{x.fillStyle='#fff';x.fill()}x.restore()}
  function swirl(x,cx,cy,R,a){x.lineCap='round';for(let i=0;i<3;i++){const b=a+i*2.1;x.beginPath();x.arc(cx,cy,R*(1-i*.22),b,b+1.7);x.lineWidth=3.2-i*.6;x.strokeStyle=i%2?'#ffffffcc':'#9df0b0cc';x.stroke()}}
  // Mira speciale: vortice, fulmine o radici lungo il percorso previsto
  function guide(x,g,w){
    const p=w.pts,id=g.skillId,n=p.length/2;
    if(id==='cyclone'){for(let i=1;i<n;i+=2)swirl(x,p[i*2],p[i*2+1],7+9*i/n,g.time*9+i);return}
    if(id!=='roots'){for(let i=1;i<n;i+=(id==='snatch'?1:id==='zip'?2:3)){x.beginPath();x.arc(p[i*2],p[i*2+1],3.6,0,7);x.fillStyle='#0a1230';x.fill();x.beginPath();x.arc(p[i*2],p[i*2+1],2.4,0,7);x.fillStyle='#fff';x.fill()}
      if(w.hits.length){x.beginPath();x.arc(w.hits[0],w.hits[1],10,0,7);x.lineWidth=3;x.strokeStyle=id==='snatch'?'#ff8a97':'#e2c4ff';x.stroke()}return}
    const line=(col,lw)=>{x.beginPath();for(let i=0;i<n;i++)x.lineTo(p[i*2],p[i*2+1]);x.lineWidth=lw;x.strokeStyle=col;x.stroke()};
    x.lineJoin='round';x.lineCap='round';
    line('#2c4a12',6);line('#8fce3f',3);
    for(let i=3;i<n;i+=5){const a=Math.atan2(p[i*2+1]-p[i*2-1],p[i*2]-p[i*2-2])+(i%2?1:-1);x.beginPath();x.ellipse(p[i*2]+Math.cos(a)*6,p[i*2+1]+Math.sin(a)*6,5.5,2.6,a,0,7);x.fillStyle='#b6e85a';x.fill()}
    for(let i=0;i<w.hits.length;i+=2){x.beginPath();x.arc(w.hits[i],w.hits[i+1],9,0,7);x.lineWidth=3;x.strokeStyle='#f4ffc9';x.stroke();label(x,''+(i/2+1),w.hits[i]+14,w.hits[i+1]-12)}}
  // Testa o croce: la moneta gira e si ferma sulla faccia estratta
  function coin(x,g){
    const k=g.coin,T=P.cfg.coinTime*.65,q=Math.min(1,k.t/T),turns=(6+(k.win?0:.5))*2*Math.PI*(1-(1-q)*(1-q)),s=Math.cos(turns),cx=P.cfg.W/2,cy=300-90*Math.sin(Math.PI*q);
    x.save();x.fillStyle='#060c2088';x.fillRect(0,0,P.cfg.W,P.cfg.H);x.translate(cx,cy);x.scale(Math.max(.06,Math.abs(s)),1);
    x.beginPath();x.arc(0,0,52,0,7);c=x;x.fillStyle=gold(0,-52,0,52);x.fill();x.lineWidth=5;x.strokeStyle='#2a1408';x.stroke();x.beginPath();x.arc(0,0,42,0,7);x.lineWidth=2.5;x.strokeStyle='#8d5f1c';x.stroke();
    c=x;text(s>0?'T':'C',0,0,52,s>0?'#fff6c8':'#ffd0c0');x.restore();
    c=x;text(k.done?(k.win?'Testa! Pallina recuperata':'Croce! Pallina persa'):'Testa o croce?',cx,400,30,k.done?(k.win?'#a8ff7a':'#ff9a8a'):'#fff')}
  // Festa: festoni in alto e sette calici in basso. k va da 0 (nascosti) a 1 (al loro posto)
  const GEM=['#5dff6e','#ff5468','#ffa23c','#ffd23d','#ff7ce0','#7cc8ff','#c58bff'];
  function feast(x,g,k){
    const E=P.cfg.cupEdges,W=P.cfg.W,e=1-(1-k)*(1-k);
    x.save();x.globalAlpha=e;x.lineWidth=2.5;x.strokeStyle='#ffe9b0';
    for(const[a,b]of[[70,330],[534,794]]){x.beginPath();x.moveTo(a,150);x.quadraticCurveTo((a+b)/2,200,b,150);x.stroke();
      for(let i=1;i<9;i++){const t=i/9,px=a+(b-a)*t,py=150+100*t*(1-t);x.beginPath();x.moveTo(px-11,py-1);x.lineTo(px+11,py-1);x.lineTo(px+2*Math.sin(g.time*3+i),py+21);x.closePath();x.fillStyle=GEM[i%7];x.fill()}}
    x.restore();
    for(let i=0;i<7;i++){
      const l=i?E[i]:44,rr=i<6?E[i+1]:W-44,cx=(l+rr)/2,w=(rr-l)/2-4,y=506+60*(1-e),v=g.cupValue(i),hit=g.party&&g.party.cups.includes(i),top=v>=10000;
      x.save();if(hit||top){x.shadowColor=hit?'#fff6b0':'#ffb52e';x.shadowBlur=hit?40:18}
      // Coppa, bordo e gemma
      x.beginPath();x.moveTo(cx-w,y);x.bezierCurveTo(cx-w*.95,y+34,cx-w*.45,y+42,cx-9,y+45);x.lineTo(cx-9,y+60);x.lineTo(cx+9,y+60);x.lineTo(cx+9,y+45);x.bezierCurveTo(cx+w*.45,y+42,cx+w*.95,y+34,cx+w,y);x.closePath();
      x.fillStyle=hit?'#fff3b0':gold2(x,cx-w,cx+w);x.fill();x.shadowBlur=0;x.lineWidth=3;x.strokeStyle='#2a1408';x.stroke();
      x.beginPath();x.ellipse(cx,y,w,5.5,0,0,7);x.fillStyle='#4a1020';x.fill();x.lineWidth=3;x.strokeStyle=GEM[i];x.stroke();x.restore();
      c=x;text(v.toLocaleString('it-IT',{useGrouping:'always'}),cx,y+21,top?23:19,'#fff','#4a1020',w*1.55)}}
  function gold2(x,a,b){const k=x.createLinearGradient(a,0,b,0);k.addColorStop(0,'#a8661a');k.addColorStop(.3,'#ffe48a');k.addColorStop(.6,'#eab038');k.addColorStop(1,'#8d5214');return k}
  // ---- Eroi degli eventi ----
  const star=(x,X,Y,n,R,r,a,f)=>{x.beginPath();for(let i=0;i<n*2;i++){const q=i%2?r:R,b=a+i*Math.PI/n;x.lineTo(X+Math.cos(b)*q,Y+Math.sin(b)*q)}x.closePath();if(f){x.fillStyle=f;x.fill()}};
  // Zenitsu: bolla di sonno con le zeta che salgono, poi il fulmine giallo dal punto di partenza a dove arriva
  function slumber(x,g){const t=g.time,s=g.dash,b=g.ball;
    if(b.nap&&!b.out){const k=1-b.hold/P.cfg.napTime,R=4+13*Math.abs(Math.sin(k*Math.PI*1.5));x.beginPath();x.arc(b.x+13,b.y-3,R*.62,0,7);x.fillStyle='#cfeaff90';x.fill();x.lineWidth=1.6;x.strokeStyle='#f4fbff';x.stroke();
      for(let i=0;i<3;i++){const p=(k*1.25-i*.22);if(p<0||p>1)continue;x.save();x.globalAlpha=Math.min(1,p*5)*(1-p*.55);x.translate(b.x+12+p*26+Math.sin(p*9+i)*4,b.y-16-p*44);x.rotate(-.18+Math.sin(p*7+i)*.15);c=x;text('Z',0,0,13+i*4+p*6,'#fff','#3a4a9a');x.restore()}}
    if(s){const a={x:s.x0,y:s.y0},q={x:s.x,y:s.y},k=s.left>0?1:Math.max(0,1-s.t/.5);x.lineCap='round';x.lineJoin='round';x.globalAlpha=k;for(const[w,l,m]of[[26,'#ffb81f30',10],[13,'#ffd21fa0',26],[6,'#ffee6a',20],[2.6,'#fffdf0',12]])zap(x,a,q,w*(.5+k*.5),l,m*(1.4-k*.4));
      if(P.cfg.effects)for(let i=0;i<5;i++){const u=(i+.5)/5,X=a.x+(q.x-a.x)*u,Y=a.y+(q.y-a.y)*u;zap(x,{x:X,y:Y},{x:X+Math.sin(i*7+t*40)*34,y:Y+Math.cos(i*5+t*37)*34},1.8,'#ffe45c',12)}x.globalAlpha=1}}
  // Pallina scheggiata: disco d'acciaio con il bordo a denti irregolari
  const TEETH=[1.18,.86,1.08,.8,1.24,.9,1.02,.78,1.2,.84,1.12,.76,1.06,.88];
  function shard(x,X,Y,r,a){x.save();x.translate(X,Y);x.rotate(a);x.lineJoin='round';x.beginPath();TEETH.forEach((k,i)=>{const b=i*2*Math.PI/TEETH.length;x.lineTo(Math.cos(b)*r*k*1.12,Math.sin(b)*r*k*1.12)});x.closePath();const g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#f7fcff');g.addColorStop(.45,'#9fc0d6');g.addColorStop(1,'#3d627f');
    x.lineWidth=4;x.strokeStyle='#0c1d30';x.stroke();x.fillStyle=g;x.fill();x.lineWidth=1.3;x.strokeStyle='#fff';x.stroke();x.beginPath();x.moveTo(-r*.8,-r*.2);x.lineTo(-r*.1,r*.1);x.lineTo(r*.1,-r*.4);x.moveTo(-r*.1,r*.1);x.lineTo(r*.35,r*.8);x.lineWidth=1.5;x.strokeStyle='#16324c';x.stroke();x.restore()}
  // Gon: segno di mano disegnato in un gettone, sasso 0, forbici 1, carta 2
  function sign(x,m,X,Y,r,on){x.save();x.translate(X,Y);x.scale(r/12,r/12);x.globalAlpha*=on?1:.45;x.beginPath();x.arc(0,0,12,0,7);x.fillStyle=on?'#ff9a1f':'#24365f';x.fill();x.lineWidth=2.2;x.strokeStyle=on?'#fff':'#8fa4d4';x.stroke();
    x.fillStyle='#fff3dc';x.strokeStyle='#4a2408';x.lineWidth=1.3;x.lineJoin='round';const f=(a,b,w,h,q)=>{x.save();x.translate(a,b);x.rotate(q);x.beginPath();x.moveTo(-w/2,0);x.lineTo(-w/2,-h);x.arc(0,-h,w/2,Math.PI,0);x.lineTo(w/2,0);x.closePath();x.fill();x.stroke();x.restore()};
    if(m===0){for(let i=0;i<4;i++)f(-4.6+i*3,-.5,3.2,2.6,0);x.beginPath();x.ellipse(0,2.2,6.2,4.6,0,0,7);x.fill();x.stroke();f(-4.6,3.6,3,5.6,1.35)}
    else if(m===1){f(-1.6,1,2.9,8,-.32);f(1.8,1,2.9,8,.32);x.beginPath();x.ellipse(0,3.6,4.8,4,0,0,7);x.fill();x.stroke()}
    else{for(let i=0;i<4;i++)f(-3.9+i*2.6,1,2.5,7-Math.abs(i-1.5)*.9,(i-1.5)*.13);f(-4.4,4,2.6,5.4,-.95);x.beginPath();x.ellipse(0,3.4,5,4.4,0,0,7);x.fill();x.stroke()}x.restore()}
  function hands3(x,g){const now=g.state==='aim'?g.streak%3:g.ball.mode?P.skills.jajan.modes.indexOf(g.ball.mode):-1,X=g.level.arena.start.x+94,Y=134;for(let i=0;i<3;i++)sign(x,i,X+i*31,Y,i===now?14:10.5,i===now);
    const a=g.aura;if(!a){if(g.ball.mode==='Carta'&&g.state==='flying'&&!g.used){const q=g.target;x.beginPath();x.arc(q.x,q.y,P.cfg.auraR,0,7);x.setLineDash([7,8]);x.lineWidth=2;x.strokeStyle='#ffd98ab0';x.stroke();x.setLineDash([])}return}
    glow(x,a.x,a.y,22+3*Math.sin(g.time*30),'#fffbe0','#ffb52e','#ff7a12');x.beginPath();x.arc(a.X,a.Y,P.cfg.auraR,0,7);x.setLineDash([7,8]);x.lineWidth=2.5;x.strokeStyle='#ffd98a';x.stroke();x.setLineDash([])}
  const glow=(x,X,Y,R,a,b,d)=>{const g=x.createRadialGradient(X,Y,R*.1,X,Y,R*1.6);g.addColorStop(0,a);g.addColorStop(.4,b);g.addColorStop(1,d+'00');x.fillStyle=g;x.beginPath();x.arc(X,Y,R*1.6,0,7);x.fill()};
  // Killua: finché può passare, i due lati del campo brillano; i trattini dicono quanti passaggi restano
  function edges(x,g){const b=g.ball,n=g.state==='aim'?P.cfg.zipMax:b.wraps;if(!n||g.state!=='aim'&&b.zip<=0)return;const W=P.cfg.W;x.lineCap='round';for(const X of[3,W-3]){for(const[w,col]of[[14,'#4ab8ff38'],[5,'#7fd2ffc0'],[2,'#f2fbff']]){x.beginPath();x.moveTo(X,96);x.lineTo(X,P.cfg.H-18);x.lineWidth=w;x.strokeStyle=col;x.stroke()}
      if(P.cfg.effects)zap(x,{x:X,y:110},{x:X,y:P.cfg.H-30},1.8,'#bfe8ff',16);for(let i=0;i<n;i++){x.beginPath();x.arc(X+(X<9?13:-13),300+(i-(n-1)/2)*15,3.6,0,7);x.fillStyle='#f2fbff';x.fill();x.lineWidth=2;x.strokeStyle='#1f6fb8';x.stroke()}}}
  // Pallina durante i poteri degli eroi evento. Restituisce false se va bene quella normale
  function special(x,g,b,X,Y){if(!g.power||g.party)return false;const t=g.time;if(b.gulp&&b.hold>0)return true;
    if(b.rock){boulder(x,b,X,Y);return true}if(g.skillId==='snake')return true;
    if(g.skillId==='angels'){plume(x,X,Y+1,.92,Math.sin(t*16)*.3);halo2(x,X,Y-b.r-7,6.4);return false}
    if(g.skillId==='abyss'){for(let i=0;i<7;i++){const a=i*.9+t*5;x.beginPath();x.arc(X+Math.cos(a)*(b.r+4),Y+Math.sin(a)*(b.r+4),3.4,0,7);x.fillStyle=i%2?'#e0408fa0':'#5a1a8aa0';x.fill()}return false}
    if(g.route&&!g.route.done){glow(x,X,Y,17,'#fff','#ffeeb0','#ffc53d');return true}
    if(g.skillId==='swarm'){for(let i=0;i<9;i++){const a=i*.698+t*2.1,r=b.r+5+4*Math.sin(t*7+i*2);x.beginPath();x.arc(X+Math.cos(a)*r*.62,Y+Math.sin(a)*r*.62-2,b.r*.72,0,7);x.fillStyle='#2a0b45b0';x.fill()}x.beginPath();x.arc(X,Y,b.r+7,0,7);x.lineWidth=2;x.strokeStyle='#b77bffb0';x.stroke();return false}
    if(g.skillId==='wings'&&b.pierce){darkwing(x,b,X,Y,t);return true}
    if(b.jag){if(P.cfg.effects)for(const p of tail(b,X,Y,performance.now()/1000).filter((_,i)=>i%3===0)){x.globalAlpha=.16;x.beginPath();x.arc(p[0],p[1],b.r*.8,0,7);x.fillStyle='#bfe3f5';x.fill()}x.globalAlpha=1;shard(x,X,Y,b.r,b.spin||0);return true}
    if(g.dash&&g.dash.left>0){glow(x,X,Y,17,'#fff','#ffe14a','#ffb81f');return true}
    if(b.zip>0){const l=P.cfg.effects?tail(b,X,Y,performance.now()/1000):[];x.lineCap='round';x.lineJoin='round';if(l.length>3){const p=l.filter((_,i)=>i%3===0).map(q=>({x:q[0],y:q[1]}));p.push({x:X,y:Y});for(let i=1;i<p.length;i++)if(Math.abs(p[i].x-p[i-1].x)<200){x.globalAlpha=i/p.length;zap(x,p[i-1],p[i],7,'#3aa0ff90',12);zap(x,p[i-1],p[i],2.6,'#e8f8ff',10)}x.globalAlpha=1}
      glow(x,X,Y,15,'#fff','#8fdcff','#2f8dff');for(let i=0;i<4;i++){const a=Math.random()*6.3,r=15+Math.random()*13;zap(x,{x:X,y:Y},{x:X+Math.cos(a)*r,y:Y+Math.sin(a)*r},1.7,'#d8f4ff',8)}x.beginPath();x.arc(X,Y,b.r,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2.4;x.strokeStyle='#2f8dff';x.stroke();return true}
    if(b.mode==='Sasso'){if(!b.punch)glow(x,X,Y,b.r*1.45,'#fff3c0','#ffa63d','#ff6a12');x.save();x.translate(X,Y);x.rotate((X+Y)*.02);const g2=x.createRadialGradient(-b.r*.35,-b.r*.4,1,0,0,b.r*1.15);g2.addColorStop(0,'#f1e2c6');g2.addColorStop(.5,'#b08a5c');g2.addColorStop(1,'#5a3a20');x.beginPath();for(let i=0;i<11;i++){const a=i*.5712,q=b.r*[1,.93,1.04,.96,1.02,.91,1.03,.97,1.01,.94,1.02][i];x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fillStyle=g2;x.fill();x.lineJoin='round';x.lineWidth=3;x.strokeStyle='#2a1408';x.stroke();x.lineWidth=1.2;x.strokeStyle='#fff';x.stroke();x.beginPath();x.moveTo(-b.r*.5,b.r*.1);x.lineTo(-b.r*.05,b.r*.3);x.lineTo(b.r*.1,b.r*.7);x.moveTo(b.r*.2,-b.r*.6);x.lineTo(b.r*.45,-b.r*.15);x.lineWidth=1.8;x.strokeStyle='#4a2c14';x.stroke();x.restore();return true}
    if(b.mode==='Forbici'){const a=Math.atan2(b.vy,b.vx);x.save();x.translate(X,Y);x.rotate(a);for(const d of[-1,1]){const o=d*(.2+.16*Math.sin(t*16));x.save();x.rotate(o);x.beginPath();x.moveTo(-34,0);x.quadraticCurveTo(-4,-7*d,30,0);x.quadraticCurveTo(-4,4*d,-34,0);x.fillStyle='#ffd98a';x.fill();x.lineWidth=2;x.strokeStyle='#b9601c';x.stroke();x.restore()}x.restore();glow(x,X,Y,9,'#fff','#ffd98a','#ff9a1f');return true}
    if(b.mode==='Carta'&&!g.used)glow(x,X,Y,14+2*Math.sin(t*18),'#fff6d8','#ffc04a','#ff8a1f');
    return false}
  // Ichigo: striscia di stoffa dal cannone alla pallina. Morbida e ondeggiante in volo, tesa quando tira
  function cloth(x,g){const b=g.ball,s=g.start,r=g.reel,t=g.time,dx=b.x-s.x,dy=b.y-s.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,N=26,p=[],k=r?Math.max(0,1-r.t*7):1,sag=Math.min(70,18+d*.16)*k,side=b.vx>=0?1:-1;
    for(let i=0;i<=N;i++){const q=i/N,e=Math.sin(q*Math.PI),o=e*(sag*.55*side+Math.sin(q*9-t*7)*9*k+(r?Math.sin(q*40-t*60)*2.2:0));p.push([s.x+dx*q+nx*o,s.y+dy*q+ny*o+e*sag*.5])}
    // Due bordi: la larghezza cambia lungo la stoffa, come se girasse su se stessa
    const w=i=>{const q=i/N;return(3.1+1.7*Math.sin(q*7-t*3.4))*(r?.85:1)};x.save();x.lineJoin='round';x.lineCap='round';x.beginPath();for(let i=0;i<=N;i++)x.lineTo(p[i][0]+nx*w(i),p[i][1]+ny*w(i));for(let i=N;i>=0;i--)x.lineTo(p[i][0]-nx*w(i),p[i][1]-ny*w(i));x.closePath();
    x.lineWidth=3.4;x.strokeStyle='#1b2234';x.stroke();x.fillStyle=r?'#ffffff':'#f3f1ea';x.fill();x.beginPath();for(let i=0;i<=N;i++)x.lineTo(p[i][0]-nx*w(i)*.45,p[i][1]-ny*w(i)*.45);x.lineWidth=1.3;x.strokeStyle='#a9b2c6';x.stroke();
    // Un capo libero che sventola accanto alla pallina
    if(!r){x.beginPath();x.moveTo(b.x,b.y);const a=Math.atan2(-b.vy,-b.vx);x.quadraticCurveTo(b.x+Math.cos(a+.5)*16,b.y+Math.sin(a+.5)*16+Math.sin(t*15)*4,b.x+Math.cos(a)*30,b.y+Math.sin(a)*30+Math.sin(t*13)*7);x.lineWidth=5.6;x.strokeStyle='#1b2234';x.stroke();x.lineWidth=3.4;x.strokeStyle='#f3f1ea';x.stroke()}
    else{x.translate(b.x,b.y);x.rotate(r.a);for(const[R,o,col]of[[25,0,'#7fd8ff55'],[21,2,'#bff0ffb0'],[17,4,'#ffffff']]){x.beginPath();x.moveTo(-6,-R);x.quadraticCurveTo(R*1.1+8,0,-6,R);x.quadraticCurveTo(R*.45+o,0,-6,-R);x.closePath();x.fillStyle=col;x.fill()}}x.restore()}
  // Percival: fantasmini che fluttuano; chi tiene la pallina la solleva
  function helpers(x,g){const t=g.time,i=img.spirit;for(const s of g.spirits||[]){const a=Math.min(1,(t-s.born)/.4),b=Math.sin(t*5+s.p)*3;x.save();x.globalAlpha=a;glow(x,s.x,s.y+b,17,'#f6ffb0aa','#d6f05a66','#9fd02a');x.translate(s.x,s.y+b-(s.grab?9:0));x.scale((s.dir<0?-1:1)*(.6+.4*a),.6+.4*a);x.rotate(Math.sin(t*3+s.q)*.14);if(i.width){const h=46,w=h*i.width/i.height;x.drawImage(i,-w/2,-h/2,w,h)}x.restore()}}
  // Lancelot: percorso di luce disegnato dal giocatore, con l'inizio in evidenza
  function lightway(x,g){const r=g.route&&!g.route.done?g.route:null,l=r?r.l.slice(1):g.state==='aim'?g.path:null,t=g.time;x.lineCap='round';x.lineJoin='round';
    if(!l||!l.length){if(g.state==='aim'){const p=t%2.4/2.4;x.globalAlpha=.75*Math.sin(p*Math.PI);x.beginPath();for(let i=0;i<=20*p;i++)x.lineTo(332+i*10,320+Math.sin(i*.5)*36);x.setLineDash([3,11]);x.lineWidth=5;x.strokeStyle='#ffe9a0';x.stroke();x.setLineDash([]);x.globalAlpha=1}return}
    const draw=(w,c)=>{x.beginPath();l.forEach(p=>x.lineTo(p.x,p.y));if(l.length<2)x.lineTo(l[0].x+.1,l[0].y);x.lineWidth=w;x.strokeStyle=c;x.stroke()};draw(P.cfg.pathWidth*2,'#ffe27a30');draw(9,'#ffd34a90');draw(3.4,'#fffdf0');
    x.beginPath();x.setLineDash([2,10]);x.moveTo(g.start.x,g.start.y+30);x.lineTo(l[0].x,l[0].y);x.lineWidth=3;x.strokeStyle='#ffe9a0a0';x.stroke();x.setLineDash([]);
    star(x,l[0].x,l[0].y,4,13+2*Math.sin(t*6),4,t,'#fff');const e=l[l.length-1],q=l[l.length-2];if(q){const a=Math.atan2(e.y-q.y,e.x-q.x);x.save();x.translate(e.x,e.y);x.rotate(a);x.beginPath();x.moveTo(15,0);x.lineTo(-4,-9);x.lineTo(1,0);x.lineTo(-4,9);x.closePath();x.fillStyle='#fffdf0';x.fill();x.restore()}}
  // Melascula: serpente di perle scure, più sottile verso la coda, con la testa che guarda dove va
  function serpent(x,g){const b=g.ball,T=g.tail;if(g.state!=='flying'||b.out)return;const n=T.length;x.lineCap='round';x.lineJoin='round';
    const r=i=>8*(1.12-.62*i/Math.max(6,n));if(n){x.beginPath();x.moveTo(b.x,b.y);for(const s of T)x.lineTo(s.x,s.y);x.lineWidth=13;x.strokeStyle='#160720';x.stroke()}
    for(let i=n-1;i>=0;i--){const s=T[i],q=r(i)*Math.min(1,.4+(g.time-s.t)*4);x.beginPath();x.arc(s.x,s.y,q,0,7);const f=x.createRadialGradient(s.x-q*.3,s.y-q*.4,0,s.x,s.y,q);f.addColorStop(0,i%2?'#e07bd0':'#9a5bd8');f.addColorStop(1,i%2?'#7a2470':'#3d1766');x.fillStyle=f;x.fill();x.lineWidth=2;x.strokeStyle='#160720';x.stroke()}
    const a=Math.atan2(b.vy,b.vx),o=.5+.5*Math.sin(g.time*14);x.save();x.translate(b.x,b.y);x.rotate(a);if(Math.cos(a)<0)x.scale(1,-1);
    x.beginPath();x.moveTo(13,0);x.lineTo(21+o*4,0);x.lineTo(25+o*4,-3);x.moveTo(21+o*4,0);x.lineTo(25+o*4,3);x.lineWidth=1.8;x.strokeStyle='#ff5a8a';x.stroke();
    x.beginPath();x.moveTo(-10,-8);x.quadraticCurveTo(4,-14,15,-3);x.quadraticCurveTo(17,0,15,3);x.quadraticCurveTo(4,14,-10,8);x.quadraticCurveTo(-14,0,-10,-8);x.closePath();const f=x.createLinearGradient(0,-12,0,12);f.addColorStop(0,'#c48bf0');f.addColorStop(1,'#4a1a78');x.fillStyle=f;x.fill();x.lineWidth=3.4;x.strokeStyle='#160720';x.stroke();x.lineWidth=1.3;x.strokeStyle='#fff';x.stroke();
    for(const d of[-1,1]){x.beginPath();x.arc(4,d*5.2,3,0,7);x.fillStyle='#ffe45c';x.fill();x.beginPath();x.ellipse(4.6,d*5.2,1,2.4,0,0,7);x.fillStyle='#160720';x.fill()}x.restore()}
  // Derieri: sfera scura con la sua scia
  function mote(x,m){const v=Math.hypot(m.vx,m.vy)||1;x.beginPath();x.moveTo(m.x,m.y);x.lineTo(m.x-m.vx/v*17,m.y-m.vy/v*17);x.lineCap='round';x.lineWidth=7;x.strokeStyle='#5a1f9070';x.stroke();x.beginPath();x.arc(m.x,m.y,5.6,0,7);x.fillStyle='#1c0630';x.fill();x.lineWidth=2;x.strokeStyle='#d6a8ff';x.stroke()}
  // Meliodas (assalto): lama di tenebra; dopo il salto spuntano due piccole ali nere che battono
  function darkwing(x,b,X,Y,t){if(P.cfg.effects)for(const[i,p]of tail(b,X,Y,performance.now()/1000).entries())if(i%2===0){x.globalAlpha=.05+i*.012;x.beginPath();x.arc(p[0],p[1],b.r+5,0,7);x.fillStyle='#2a0d4a';x.fill()}x.globalAlpha=1;
    const a=Math.atan2(b.vy,b.vx),w=b.r+P.cfg.wingCut;x.save();x.translate(X,Y);
    if(b.winged){const f=Math.sin(t*20)*.45;for(const d of[-1,1]){x.save();x.scale(d,1);x.rotate(-.25+f);x.beginPath();x.moveTo(4,2);x.quadraticCurveTo(16,-22,40,-20);x.quadraticCurveTo(33,-12,34,-4);x.quadraticCurveTo(26,-6,24,3);x.quadraticCurveTo(16,-1,14,7);x.closePath();x.fillStyle='#12061f';x.fill();x.lineWidth=2;x.strokeStyle='#c59bff';x.stroke();x.restore()}}
    x.rotate(a);x.beginPath();x.moveTo(-8,-w);x.quadraticCurveTo(w*1.7,0,-8,w);x.quadraticCurveTo(w*.7,0,-8,-w);x.closePath();x.fillStyle='#3b1466d0';x.fill();x.lineWidth=2;x.strokeStyle='#d2a6ff';x.stroke();x.restore();
    x.beginPath();x.arc(X,Y,b.r+1,0,7);x.fillStyle='#160726';x.fill();x.lineWidth=2.4;x.strokeStyle='#fff';x.stroke();x.beginPath();x.arc(X,Y,b.r*.45,0,7);x.fillStyle='#b77bff';x.fill()}
  // Miniatura di un livello per la mappa
  function thumb(cv,level){
    const x=cv.getContext('2d'),k=cv.width/P.cfg.W;x.setTransform(k,0,0,k,0,-140*k);const n=Math.round(level.elements.length/((level.random||{}).target||1));
    for(const w of level.wells||[]){x.globalAlpha=.5;x.beginPath();x.arc(w.x,w.y,w.r*.8,0,7);x.fillStyle=w.f>0?'#7a3cff':'#ffb02e';x.fill()}x.globalAlpha=1;
    (level.doors||[]).forEach((d,i)=>{for(let j=0;j<2;j++){x.beginPath();x.arc(d[j*2],d[j*2+1],P.cfg.doorR,0,7);x.fillStyle='#060a20';x.fill();x.lineWidth=8;x.strokeStyle=DOOR[i%3][0];x.stroke()}});
    level.elements.forEach((d,i)=>{const e=P.createElement(d,i);if(level.random&&i%n===1&&e.type==='normal')e.type='target';e.r*=1.25;element(x,{...e,hp:1})})}
  // Scia di luce lungo il simbolo dell'infinito, su cui scorrono le sfere
  function loop(x,g){const l=g.level.elements;if(!l.loop){const d=l.find(e=>e.track);l.loop=d?Array.from({length:121},(_,i)=>d.track.at(i/120%1)).flat():[]}
    if(!l.loop.length)return;x.lineJoin='round';poly(x,l.loop,16,'#a45bff3d');poly(x,l.loop,3,'#d9b8ffb0')}
  // Lingua di fuoco a goccia, con la punta che ondeggia
  function flame(x,a,b,w,h,lean,col){x.beginPath();x.moveTo(a-w,b);x.quadraticCurveTo(a-w*1.05,b-h*.45,a+lean,b-h);x.quadraticCurveTo(a+w*1.05,b-h*.4,a+w,b);x.quadraticCurveTo(a,b+w*.95,a-w,b);x.fillStyle=col;x.fill()}
  // Blocchetti tagliati da Tanjiro: due metà che si separano, bruciano e diventano fumo
  function burns(x){for(const q of P.fx.burns){const{e,t,s}=q,k=Math.min(1,t/.5),w=e.shape==='circle'?e.r:17;
      if(k<1){const c=Math.cos(q.a),n=Math.sin(q.a);for(const d of[-1,1]){const m=d*(1.5+k*7);x.save();x.translate(-n*m,c*m+k*k*5);x.beginPath();const L=60;x.moveTo(e.x-c*L,e.y-n*L);x.lineTo(e.x+c*L,e.y+n*L);x.lineTo(e.x+c*L-n*d*L,e.y+n*L+c*d*L);x.lineTo(e.x-c*L-n*d*L,e.y-n*L+c*d*L);x.closePath();x.clip();x.globalAlpha=1-k*k;element(x,e);x.globalAlpha=k*.75*(1-k*k);x.fillStyle='#1a0a06';x.beginPath();x.arc(e.x,e.y,w+2,0,7);if(e.shape==='circle')x.fill();x.restore()}x.globalAlpha=1}
      if(t<.22){const c=Math.cos(q.a),n=Math.sin(q.a),l=(q.far?20:34)*(1-t*2);x.lineCap='round';for(const[g,v]of[[8,'#ff6a1fb0'],[3,'#fff6d0']]){x.beginPath();x.moveTo(e.x-c*l,e.y-n*l);x.lineTo(e.x+c*l,e.y+n*l);x.lineWidth=g*(1-t*4);x.strokeStyle=v;if(t<.24)x.stroke()}}
      // Fiamme: salgono, poi si restringono
      const f=t<.1?t*10:Math.max(0,1-(t-.1)/.62);if(f>0)for(const[i,col,z]of[[0,'#d9341acc',1],[1,'#ff8a1fe6',.74],[2,'#ffe45cf2',.44]])for(const d of[-1,0,1]){const o=Math.sin(t*19+s+d*2+i);flame(x,e.x+d*w*.62*z,e.y+w*.5,w*.52*z*f,(w*(d?1.7:2.5)+o*4)*z*f,o*3.5,col)}
      // Fumo
      if(t>.28)for(let i=0;i<4;i++){const p=(t-.28-i*.06)/.75;if(p<0||p>1)continue;x.globalAlpha=(1-p)*.42;x.beginPath();x.arc(e.x+Math.sin(s+i*2+p*3)*(5+p*9),e.y-p*(34+i*7),4+p*(9+i*1.5),0,7);x.fillStyle=i%2?'#6b6270':'#9a909c';x.fill()}x.globalAlpha=1}}
  // Pallina di Tanjiro: alone, scia di fiammelle e lingue che guizzano all'indietro
  function blaze(x,b,t){const v=Math.hypot(b.vx,b.vy)||1,a=Math.atan2(b.vy,b.vx),L=Math.min(1,v/420);x.save();x.translate(b.x,b.y);
    const g=x.createRadialGradient(0,0,4,0,0,34);g.addColorStop(0,'#ffb04acc');g.addColorStop(.5,'#ff5a1f55');g.addColorStop(1,'#ff3a0000');x.fillStyle=g;x.beginPath();x.arc(0,0,34,0,7);x.fill();x.rotate(a+Math.PI/2);
    // Dopo la rotazione "su" è il verso del moto: le fiamme vanno dalla parte opposta
    x.scale(1,-1);for(const[i,col,z]of[[0,'#d9341ad9',1],[1,'#ff8a1ff0',.72],[2,'#ffe45c',.42]])for(const d of[-1,0,1]){const o=Math.sin(t*24+d*2.1+i);flame(x,d*8*z,3,7.5*z,(18+(d?16:34)*L+o*6)*z,o*5+d*3,col)}x.restore();
    for(let i=1;i<6;i++){const k=i*.022,o=Math.sin(t*31+i*1.9);x.globalAlpha=1-i*.16;flame(x,b.x-b.vx*k+o*5,b.y-b.vy*k+2,4.6-i*.6,12-i*1.3,o*3,i%2?'#ff8a1f':'#ffd23d')}x.globalAlpha=1}
  P.theme={abyss,doors,stars,keys,special,sign,loop,burns,text(x,...a){c=x;text(...a)},label,element,skill,wind,dawn(x){x.globalAlpha=.8;x.drawImage(sunrise(),P.cfg.W/2-360,-120,720,720);x.globalAlpha=1},extras,guide,coin,feast,thumb,
    ball(x,bx,by,r,col,fire,t){
      if(fire){const R=r*1.75;x.drawImage(ember(),bx-R,by-R,R*2,R*2);x.lineCap='round';for(let i=0;i<7;i++){const a=i*.9+t*5,l=r*(1.15+.28*Math.sin(t*17+i*2));x.beginPath();x.moveTo(bx+Math.cos(a)*r*.7,by+Math.sin(a)*r*.7);x.lineTo(bx+Math.cos(a+.28)*l,by+Math.sin(a+.28)*l);x.lineWidth=r*.3;x.strokeStyle=i%2?'#ffd23d':'#ff7a12';x.stroke()}return}
      const h=(r+1.5)*48/25;x.drawImage(halo(col||'#ffffff90'),bx-h,by-h,h*2,h*2);if(img.ball.width)x.drawImage(img.ball,bx-r,by-r,r*2,r*2)},
    // Pallina con la skin scelta. Quando un potere è attivo vale ball, che mostra i suoi effetti
    skin(x,b,bx,by,r){const t=performance.now()/1000;P.skins.ball(x,t,bx,by,r+.5,P.cfg.effects?tail(b,bx,by,t):[])},
    basket(x,bx,g){c=x;basket(bx,g)},cannon(x,g){c=x;cannon(g)},overlay(x,g,h){c=x;hud(g,h)}};
})();

// Zefiro nelle schermate e in partita: dove sta, cosa fa, come reagisce. Il disegno è in src/zefiro.js
(()=>{
  const Z=P.zefiro,$=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),live=new Map();
  // Riquadro da mettere in una schermata: puppet('menu'), puppet('end won')…
  P.puppet=k=>`<button class="zef ${k}" data-zef="${k}" aria-label="Accarezza Zefiro"><canvas></canvas></button>`;
  // ---------- umori fuori dalla partita: ogni tanto fa qualcosa, da solo si addormenta ----------
  const TURNS=[['saluta',4],['magia',3.6],['guarda',3.2],['fiero',3.6]],SLEEP=48;
  function calm(q,dt){const o=q.o;q.left-=dt;q.quiet+=dt;
    if(q.left>0)return;const base=q.kind.includes('won')?'vince':q.kind.includes('lost')?'perde':'riposo';
    if(base==='vince'){q.i=(q.i||0)+1;o.set(q.i%2?'vince':'fiero');q.left=q.i%2?4.4:3.6;return}
    if(base==='perde'){o.set('perde');q.left=9;return}
    if(!P.cfg.effects||o.mood!=='riposo'){o.set(q.quiet>SLEEP&&P.cfg.effects&&q.kind!=='stage'?'dorme':'riposo',false);q.left=o.mood==='dorme'?20:3.5+Math.random()*4;return}
    if(q.quiet>SLEEP&&q.kind!=='stage'){o.set('dorme',false);q.left=20;return}
    let n;do n=Math.random()*TURNS.length|0;while(n===q.last);q.last=n;o.set(TURNS[n][0]);q.left=TURNS[n][1]}
  // ---------- fusa ----------
  let pr=0;function purr(){const c=P.audio.ctx;if(!c||!P.cfg.sound||c.currentTime<pr)return;pr=c.currentTime+1.5;const n=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*1.7,c.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++){const u=i/c.sampleRate;d[i]=(Math.random()*2-1)*Math.pow(.5+.5*Math.sin(u*2*Math.PI*25),3)*Math.min(1,u*5)*Math.min(1,(1.7-u)*4)}
    n.buffer=b;const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=330;g.gain.value=.5;n.connect(f);f.connect(g);g.connect(c.destination);n.start()}
  document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.zef,#zefiro');for(const q of live.values())if(q.quiet>SLEEP&&!b){q.quiet=0;q.left=0}if(!b)return;const q=live.get(b);if(!q)return;
    P.audio.unlock();q.quiet=0;q.left=2.6;q.pet=2.2;q.o.set('fusa');q.o.pop=0;purr();try{navigator.vibrate&&navigator.vibrate([14,30,14,30,14])}catch(x){}});
  // Vestito cambiato: un saltello di gioia
  P.mascotPop=()=>{for(const q of live.values())if(q.kind==='stage'){q.quiet=0;q.o.set('fiero');q.o.pop=0;q.left=1.8}};
  // ---------- umori in partita: durata minima di ogni faccina, i colpi più belli hanno la precedenza ----------
  const RANK={felice:1,colpito:2,rabbia:2,panico:2,stupito:4,magia:3,triste:5};let g=null,now='',till=0,rank=0,oranges=0,wait=0,aimed='',phase='';
  function feel(m,sec){const r=RANK[m]||1;if(till>0&&r<rank)return;now=m;till=sec;rank=r;const q=live.get($('zefiro'));if(q&&!(q.pet>0))q.o.set(m)}
  P.on('launch',()=>{oranges=0;wait=0;if(now==='colpito'||now==='rabbia')till=0});
  P.on('destroy',e=>{if(e.type==='target'){oranges++;oranges%5===0?amaze():feel('felice',1.3)}else if(e.type==='bonus'||e.type==='special')feel('felice',1.3)});
  P.on('power',()=>feel('magia',1.9));// Le stelle negli occhi sono per i momenti speciali: al massimo una volta ogni 7 secondi
  let wow=0;const amaze=()=>{const t=performance.now();if(t-wow>7000){wow=t;feel('stupito',1.7)}else feel('felice',1.2)};P.on('style',amaze);P.on('combo',n=>{if(n%10===0)amaze()});P.on('catch',()=>feel('stupito',1.6));P.on('finale',()=>feel('stupito',4));P.on('party',()=>feel('felice',3));P.on('win',()=>feel('felice',9));P.on('lose',()=>feel('triste',9));
  P.on('verdict',v=>feel(v.verdict.won?'stupito':'triste',4));P.on('coinEnd',k=>feel(k.win?'felice':'rabbia',1.6));
  P.mascotGame=v=>{if(v!==g){g=v;now='';till=0;rank=0;wait=0;phase=''}};
  function mood(q,dt){
    till-=dt;if(q.pet>0){q.pet-=dt;q.o.gaze=null;return}const s=g.state,b=g.flying&&g.flying.find(x=>!x.out);
    // Fine del tiro: felice se la pallina è salva, arrabbiato se nessuna arancione, altrimenti deluso
    if(phase==='flying'&&s!=='flying'&&!g.party&&!g.finale&&s!=='won'&&s!=='lost'&&s!=='verdict'){if(g.saved)feel('felice',1.4);else if(s==='coin')feel('panico',1.5);else if(!oranges)feel('rabbia',2);else if(oranges<3)feel('colpito',1.4);else feel('felice',1.4)}
    phase=s;
    // La pallina sta per cadere fuori dal cestino
    if(s==='flying'&&b&&!g.party&&!g.finale&&!g.power&&b.vy>90&&b.y>415&&Math.abs(b.x+b.vx*.12-g.bx)>g.cupSize()+8&&g.flying.filter(x=>!x.out).length===1)feel('panico',.5);
    const a=g.target?(g.target.x|0)+','+(g.target.y|0):'';if(a!==aimed||s!=='aim'){aimed=a;wait=0}else wait+=dt;
    let m=now;if(till<=0){now='';rank=0;m=s==='flying'?'segue':g.balls<=1&&!g.chaos?'teso':g.boss&&(g.time||0)%9<4.5?'boss':wait>25?'dorme':g.boss&&wait<8?'segue':'riposo'}
    q.o.set(m,!!now||m==='teso');
    q.o.gaze=m==='segue'&&(b||g.target)?(t=>[cl((t.x-870)/2600,-.30,.05),cl((505-t.y)/1500,-.05,.26)])(b||g.target):null}
  // ---------- disegno ----------
  function paint(b,q){const v=b.firstElementChild,d=Math.min(2,window.devicePixelRatio||1),w=Math.round(v.clientWidth*d),h=Math.round(v.clientHeight*d);if(w<8||h<8)return;if(v.width!==w||v.height!==h){v.width=w;v.height=h}
    const c=v.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
    if(q.o.view==='volto'){// Tondo della cornice: sopra il centro il cappello può uscire, sotto resta dentro
      const r=w*.355,x=w/2,y=h*.635,S=r*2.64;c.save();c.beginPath();c.rect(0,0,w,y);c.arc(x,y,r,0,7);c.clip();Z.draw(c,q.o,Math.round(x-S/2),Math.round(y+S*.355-S),S,S);c.restore();return}
    const stand=q.kind.includes('stand'),H=Math.min(h*(stand?1:.86),w*1.62),x=w/2,top=(stand?h:h*.86)-H,bob=stand||!P.cfg.effects?0:Math.sin(q.o.t*1.5)*H*.010,o=q.o;
    if(!stand)Z.cloud(c,x,top+H*.945+bob,Math.min(w*.94,H*.60),Z.wear.nuvola,o.t);
    Z.draw(c,o,Math.round(x-w/2),Math.round(top+bob),w,H)}
  let prev=0,skip=0,slow=0;
  function loop(t){requestAnimationFrame(loop);if(!Z.ready||document.hidden)return;const raw=(t-prev)/1000;
    // Telefoni lenti: si disegna un fotogramma sì e uno no
    slow+=((raw>.026?1:0)-slow)*.02;if((slow>.5||g&&$('zefiro').offsetParent)&&(skip^=1))return;prev=t;const dt=cl(raw,0,.05),seen=new Set(),s=$('screen');
    if(!s.hidden)for(const b of s.querySelectorAll('.zef')){if(!b.offsetParent&&getComputedStyle(b).position!=='fixed'||!b.offsetWidth)continue;seen.add(b);let q=live.get(b);if(!q){q={o:Z.actor('corpo'),kind:b.dataset.zef,left:b.dataset.zef==='menu'?1.6:3,quiet:0,pet:0};if(/won|lost/.test(q.kind))q.left=0;live.set(b,q);b.classList.add('on')}
      calm(q,dt);q.o.step(dt);paint(b,q)}
    const z=$('zefiro');if(g&&z&&z.offsetWidth){seen.add(z);let q=live.get(z);if(!q){q={o:Z.actor('volto'),kind:'game',left:0,quiet:0,pet:0};live.set(z,q);document.body.classList.add('zefiro')}
      if(s.hidden||q.pet>0)mood(q,dt);q.o.step(dt);paint(z,q)}
    for(const b of live.keys())if(!seen.has(b)&&b!==z)live.delete(b)}
  // ---------- miniature del guardaroba: ognuna si calcola una volta e resta pronta ----------
  const VIEW={set:[.0,1.12,2.45],cappello:[.05,1.80,1.12],ciuffo:[0,1.34,1.55],occhiali:[0,1.10,1.02],mantello:[0,.62,.92],bacchetta:[.62,.92,.95]},SETS=Z.sets.map(s=>s[1]),done=new Map();
  P.zefThumb=(v,cat,id)=>{const d=Math.min(2,window.devicePixelRatio||1),w=Math.round(v.clientWidth*d),h=Math.round(v.clientHeight*d);if(w<8)return true;const key=[cat,id,w,h].join();v.width=w;v.height=h;const x=v.getContext('2d');
    if(cat==='nuvola'){Z.cloud(x,w/2,h*.55,Math.min(w*.72,h*1.35),id,1);return true}if(!Z.ready)return false;
    let c=done.get(key);if(!c){c=document.createElement('canvas');c.width=w;c.height=h;const o=Z.actor('corpo');o.t=1;o.wear=cat==='set'?SETS[id]:{cappello:'',ciuffo:'classico',occhiali:'',mantello:'',bacchetta:'',[cat]:id};for(let i=0;i<30;i++)o.step(.02);o.m=.6;o.step(.001);
      const[cx,cz,s]=VIEW[cat],H=Math.min(1400,h*2.95/s),k=H/2.95,W=Math.max(w,H);Z.draw(c.getContext('2d'),o,Math.round(w/2-W/2-cx*k),Math.round(h/2-(1.20+1.475-cz)*k),W,H);done.set(key,c);if(done.size>90)done.delete(done.keys().next().value);x.drawImage(c,0,0);return'new'}
    x.drawImage(c,0,0);return true};
  // Le forme pesano qualche mega: si caricano dopo il menu, senza rallentarlo
  if(typeof setTimeout==='function'&&document.head)addEventListener('load',()=>setTimeout(()=>Z.load(),150));
  requestAnimationFrame(loop);
})();

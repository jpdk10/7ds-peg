// Schermate: menu, scelta del personaggio, livelli, pausa e fine partita
(()=>{
  const ICON={
    sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16.5 9.5l5 5m0-5l-5 5"/>',
    music:'<path class="note" d="M9 18V6l10-2v12"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="16.6" cy="16" r="2.4"/><path class="off" d="M4 4l16 16"/>',
    effects:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path class="off" d="M4 4l16 16"/>'},
    NAME={sound:'Suoni',music:'Musica',effects:'Effetti'};
  const num=v=>v.toLocaleString('it-IT',{useGrouping:'always'});
  const btn=(t,a,k='')=>`<button class="btn ${k}" data-act="${a}"><span>${t}</span></button>`;
  const tog=n=>`<button class="round" data-act="${n}" aria-pressed="${!!P.cfg[n]}" aria-label="${NAME[n]}" title="${NAME[n]}"><svg viewBox="0 0 24 24">${ICON[n]}</svg></button>`;
  // Volume della musica: ogni tocco abbassa di uno scalino, dopo il più basso torna al massimo
  const vol=()=>`<button class="round vol" data-act="vol" aria-label="Volume musica: ${P.music.step} su 4" title="Volume musica"><svg viewBox="0 0 24 24">${[0,1,2,3].map(i=>`<path class="bar ${i<P.music.step?'':'dim'}" d="M${5+i*4.7} 19V${15-i*3.4}"/>`).join('')}</svg></button>`;
  // Ordine alfabetico; le versioni dello stesso eroe restano vicine, quella normale per prima
  // Gli eroi evento restano invece nell'ordine di characters.js, evento per evento
  // Il preferito è sempre il primo della sua pagina, poi l'ordine normale
  const roster=ev=>P.characters.filter(h=>!!h.event===ev).sort((a,b)=>{const f=P.favorite.get().id;return(b.id===f)-(a.id===f)||(ev?0:a.name.localeCompare(b.name,'it')||P.characters.indexOf(a)-P.characters.indexOf(b))});
  const medal=(h,k='')=>`<span class="medal ${k} ${h.event?'ev':''} ${h.id}"><span><img src="${h.img}" alt=""><img class="pw" src="${h.powerImg}" alt=""></span></span>`;
  const STAR='<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6l-6.4 3.7 1.6-7.1L1.8 9.4 9 8.6z"/></svg>',HEART='<svg class="heart" viewBox="0 0 24 24" role="img" aria-label="Preferito"><path d="M12 21C5 15.5 2 12 2 8.3A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 10 2.3C22 12 19 15.5 12 21z"/></svg>',TICK='<svg class="tick" viewBox="0 0 24 24" role="img" aria-label="Vinto"><path d="M4 13l5 5L20 6"/></svg>';
  // Stelle: n su 5, con quelle mancanti spente
  const stars=(n,t)=>`<span class="stars" role="img" aria-label="${t}: ${n} stelle su 5">${STAR.repeat(5).split('</svg>').slice(0,5).map((s,i)=>i<n?s+'</svg>':s.replace('"star"','"star dim"')+'</svg>').join('')}</span>`;
  const kind=h=>{const k=P.kinds[h.kind];return`<em class="kind" style="--k:${k.color}"><svg viewBox="0 0 24 24" aria-hidden="true">${k.icon}</svg>${k.name}</em>`};
  // Testo con un'ombra viola che si muove come fumo; la scritta vera resta ferma
  const smoke=(t,k)=>`<span class="smoke ${k}" data-t="${t}">${t}</span>`;
  const USED='<svg class="used" viewBox="0 0 32 24" role="img" aria-label="Già usato in Infinity Chaos"><path d="M16 12c-3-5-5.5-6.5-8-6.5a6.5 6.5 0 0 0 0 13c2.5 0 5-1.5 8-6.5s5.5-6.5 8-6.5a6.5 6.5 0 0 1 0 13c-2.5 0-5-1.5-8-6.5z"/></svg>';
  const title=l=>l.event?(l.boss?l.boss.name:'Stage '+P.tag(l)):l.boss?'Boss: '+l.boss.name:'Livello '+P.tag(l);
  const PAGER='<div class="pager"><button data-act="page:1" aria-label="Pagina precedente">‹</button><span></span><button data-act="page:2" aria-label="Pagina successiva">›</button></div>';
  const back=l=>l.event?'event:'+l.event+':'+l.act:'levels:'+P.phase(l);
  const sparks='<div class="sparks" aria-hidden="true">'+Array.from({length:14},(_,i)=>`<i style="left:${(i*37+9)%100}%;animation-delay:-${(i*1.7)%9}s;animation-duration:${7+i%5}s"></i>`).join('')+'</div>';
  const rooms=r=>`<div class="sk-tabs sk-rooms">${[['tools','Strumenti'],['zefiro','Zefiro']].map(([k,n])=>`<button class="sk-tab" data-act="room:${k}" aria-pressed="${k===r}">${n}</button>`).join('')}</div>`;
  // Guardaroba di Zefiro: nome e icona di ogni scheda
  const PARTS={set:['Costumi','<path d="M8 3l4 2.5L16 3l5 4-3 3.5-1-.8V21H7V9.700l-1 .8L3 7z"/>'],cappello:['Cappello','<path d="M3 18c4 2.400 14 2.400 18 0M6.500 17.500L11 5c.6-1.700 4.500-2 5.500-.5l-2 1.500 3 11.500M7.800 14c3 1.200 6 1.200 8.700 0"/>'],ciuffo:['Ciuffo','<path d="M4 17c-1-8 4-12 9-12 5 0 8 4 7 10-2-1-3-2.500-3.500-4-1 3-3 4-6 5 .8-1.200 1-2.200 1-3.200C9 15 6.500 16 4 17z"/>'],occhiali:['Occhiali','<circle cx="6.500" cy="13.500" r="4"/><circle cx="17.500" cy="13.500" r="4"/><path d="M10.500 12.500c1-.8 2-.8 3 0M2.500 12L4 7M21.500 12L20 7"/>'],mantello:['Mantello','<path d="M8 4c2.500 2 5.500 2 8 0M8 4C6.500 10 4 15 3 20c3-1.500 4.500-1.500 6 0 2-1.500 4-1.500 6 0 1.500-1.500 3-1.500 6 0-1-5-3.500-10-5-16"/>'],bacchetta:['Bacchetta','<path d="M4 20l9-9M16 3l1.300 3.200L20.500 7.500l-3.200 1.300L16 12l-1.300-3.200L11.500 7.500l3.200-1.300z"/>'],nuvola:['Nuvola','<path d="M7 18.500a4.300 4.300 0 0 1-.6-8.550A5.600 5.600 0 0 1 17.100 9a4.800 4.800 0 0 1-.4 9.500z"/>']};
  P.ui={
    $:id=>document.getElementById(id),
    show(kind,html){const s=this.$('screen');s.hidden=false;s.className=kind;s.innerHTML=html;const f=s.querySelector('.main')||s.querySelector('button');if(f)f.focus({preventScroll:true})},
    hide(){this.$('screen').hidden=true},
    toggle(n){const b=this.$('screen').querySelector(`[data-act="${n}"]`);if(b)b.setAttribute('aria-pressed',P.cfg[n])},
    volume(){const b=this.$('screen').querySelector('.vol');if(b)b.outerHTML=vol()},
    menu(){const all=P.records.chaosTotal(),f=P.favorite.get();this.show('home scene',`${sparks}<img class="hero" src="assets/ui/menu-hero.webp" alt="">
      <div class="lead"><h1><img src="assets/ui/logo.webp" alt="Seven Deadly Sins" width="1440" height="644"><em>Peg</em></h1>
      <nav><div class="mains">${P.puppet('menu')}${btn('Gioca','levels','main')}${btn('Infinity Chaos'+(all.n?`<small>Totale ${num(all.sum)}</small>`:''),'chars:-1','chaos')}${btn('Eventi speciali','events','event')}</div>
      <div class="duo"><button class="fav" data-act="fav" style="--c:${f.color}">${medal(f)}<span><small>${HEART}Eroe preferito</small><b>${f.full}</b></span></button><button class="skinbtn" data-act="skins">Skin</button></div><div class="row">${tog('music')}${vol()}${tog('sound')}${tog('effects')}</div></nav></div>`)},
    // Skin: a sinistra si sceglie (tutto insieme o un pezzo alla volta), a destra i tre pezzi si muovono
    tab:'set',sheet:0,live:false,
    skins(tab='set',id){const K=P.skins,T=[['set','Tutto'],['cannon','Cannone'],['ball','Pallina'],['basket','Cesto']],old=[...this.$('screen').querySelectorAll('.sk-grid')],y=old.map(g=>this.tab===tab?g.scrollTop:0);this.tab=tab;if(id)K.set(tab,id);
      // Si apre sulla pagina della skin in uso, poi resta quella che si sta guardando
      const ev=i=>!!K.list.find(l=>l[0]===i)[2],pg=old.length?this.sheet:ev(K.pick.cannon)&&ev(K.pick.ball)&&ev(K.pick.basket)?2:1;
      const on=i=>tab==='set'?Object.values(K.pick).every(v=>v===i):K.pick[tab]===i;
      this.show('skins scene',`<h2>Skin</h2>${rooms('tools')}<div class="sk-box"><div class="sk-left pages" data-page="1" data-name="Skin"><div class="sk-tabs">${T.map(([k,n])=>`<button class="sk-tab" data-act="skintab:${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><div class="track">
        ${[false,true].map(e=>{const card=([i,n,v])=>`<button class="sk-card" data-act="skin:${i}" data-skin="${i}" aria-pressed="${on(i)}"><canvas></canvas><span class="sk-ok">${TICK}</span><b>${n}${v?`<small>Evento ${v}</small>`:''}</b></button>`;
          return`<div class="sk-grid ${e?'sk-ev':''}">${K.list.filter(q=>!!q[2]===e).map(card).join('')+'<div class="sk-card sk-soon"><i>?</i><b>In arrivo</b></div>'.repeat(e?5:3)}</div>`}).join('')}</div></div>
        <div class="sk-show">${T.slice(1).map(([k,n])=>`<button class="sk-pv" data-act="skintab:${k}" data-part="${k}" aria-pressed="${k===tab}"><canvas></canvas><span><small>${n}</small><b>${K.name(K.pick[k])}</b></span></button>`).join('')}</div><div class="sk-foot">${btn('Indietro','menu','small')}${PAGER}</div></div>`);
      this.page(pg,true);const G=this.$('screen').querySelectorAll('.sk-grid');G.forEach((g,k)=>g.scrollTop=y[k]||0);
      // La prima volta scorre fino alla skin in uso
      const sel=!old.length&&G[pg-1].querySelector('[aria-pressed=true]');if(sel)G[pg-1].scrollTop=sel.offsetTop-(G[pg-1].clientHeight-sel.offsetHeight)/2;this.bar();if(!this.live){this.live=true;requestAnimationFrame(t=>this.preview(t))}},
    preview(ms,n=0){const s=this.$('screen'),K=P.skins,t=ms/1000,tab=this.tab;if(s.hidden||!s.classList.contains('skins')){this.live=false;return}
      const fit=v=>{const d=Math.min(2,window.devicePixelRatio||1),w=v.clientWidth,h=v.clientHeight,W=Math.round(w*d),H=Math.round(h*d);if(v.width!==W||v.height!==H){v.width=W;v.height=H}const x=v.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return[x,w,h]},at=(x,X,Y,k,f)=>{x.save();x.translate(X,Y);x.scale(k,k);f();x.restore()};
      // Le tessere in vista si ridisegnano una volta ogni tre fotogrammi, le anteprime sempre
      for(const G of s.querySelectorAll('.sk-grid')){const y0=G.scrollTop-40,y1=G.scrollTop+G.clientHeight+40;for(const b of G.querySelectorAll('[data-skin]')){const v=b.querySelector('canvas');if((n%3||G.inert)&&v.dataset.ok===tab||b.offsetTop>y1||b.offsetTop+b.offsetHeight<y0)continue;v.dataset.ok=tab;const[x,w,h]=fit(v),id=b.dataset.skin;
        if(tab==='set'){const q=Math.min(w/186,h/90);at(x,w/2-52*q,h/2-36*q,q,()=>K.cannon(x,t,id));at(x,w/2+34*q,h/2+8*q,q*.86,()=>K.basket(x,t,id));K.ball(x,t,w/2+34*q,h/2-16*q,12*q,[],id)}
        else if(tab==='cannon'){const q=Math.min(w/90,h/94);at(x,w/2,h/2-36*q,q,()=>K.cannon(x,t,id))}
        else if(tab==='basket'){const q=Math.min(w/120,h/56);at(x,w/2,h/2-16*q,q,()=>K.basket(x,t,id))}
        else K.ball(x,t,w/2,h/2,Math.min(w,h)*.27,[],id)}}
      for(const b of s.querySelectorAll('[data-part]')){const[x,w,h]=fit(b.querySelector('canvas')),k=b.dataset.part,tall=h>w;
        if(k==='cannon'){const q=tall?w/150:Math.min(h/122,w/96);x.save();x.translate(w/2,tall?h*.42:h*.27);x.scale(q,q);x.save();x.rotate(Math.sin(t*1.3)*.95);K.cannon(x,t);x.restore();x.beginPath();x.arc(0,0,15,0,7);const g=x.createLinearGradient(0,-15,0,15);g.addColorStop(0,'#fff0a8');g.addColorStop(.5,'#f2b93b');g.addColorStop(1,'#9a5b12');x.fillStyle=g;x.fill();x.lineWidth=3;x.strokeStyle='#2a1408';x.stroke();x.restore()}
        else if(k==='basket'){const q=tall?w/118:Math.min(h/78,w/118);at(x,w/2+Math.sin(t*1.1)*(w/2-54*q),h*.6-10*q,q,()=>K.basket(x,t))}
        else{const r=tall?w*.13:h*.13,H=tall?h*.86:h,path=u=>{const a=u*.42%2,m=a<1?a:2-a;return[w*.16+w*.68*m,H-r*1.7-Math.abs(Math.sin(u*2.6))*H*.52]},l=[];for(let i=22;i>0;i--)l.push(path(Math.max(0,t-i*.016)));const[a,e]=path(t);K.ball(x,t,a,e,r,l)}}
      requestAnimationFrame(q=>this.preview(q,n+1))},
    // Zefiro: le schede in alto scelgono la parte, sotto i pezzi, accanto lui che li indossa
    room:'tools',part:'set',
    closet(part=this.part){const Z=P.zefiro;this.room='zefiro';this.part=part;
      const l=part==='set'?Z.sets.map((s,i)=>[i,s[0]]):Object.entries(Z.items[part]),open=this.$('screen').querySelector('.zpage'),grid=`<div class="sk-grid zgrid">${l.map(([i,n])=>`<button class="sk-card" data-act="wear:${part}:${i}" data-it="${i}">${i===''?'<span class="zno"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/></svg></span>':'<canvas></canvas>'}<span class="sk-ok">${TICK}</span><b>${n}</b></button>`).join('')}</div>`;
      if(open)open.querySelector('.zgrid').outerHTML=grid;
      else this.show('skins scene',`<h2>Skin</h2>${rooms('zefiro')}<div class="sk-box zpage"><div class="sk-left pages"><div class="ztabs">${Object.entries(PARTS).map(([k,[n,s]])=>`<button class="ztab" data-act="closet:${k}" aria-label="${n}"><svg viewBox="0 0 24 24">${s}</svg><span>${n}</span></button>`).join('')}</div>${grid}</div><div class="zstage"><i></i>${P.puppet('stage')}</div><div class="sk-foot">${btn('Indietro','menu','small')}${btn('A caso!','wear:any','small')}</div></div>`);
      this.worn();const todo=[...this.$('screen').querySelectorAll('.zgrid canvas')],step=()=>{while(todo.length&&todo[0].isConnected){const c=todo[0],r=P.zefThumb(c,part,c.parentNode.dataset.it);if(r===false&&!Z.failed)break;todo.shift();if(r==='new')break}if(todo.length&&todo[0].isConnected)requestAnimationFrame(step)};step()},
    // Segna i pezzi indossati
    worn(){const Z=P.zefiro,s=this.$('screen'),on=i=>this.part==='set'?Object.entries(Z.sets[i][1]).every(([k,v])=>Z.wear[k]===v):Z.wear[this.part]===i;for(const b of s.querySelectorAll('.ztab'))b.setAttribute('aria-pressed',b.dataset.act==='closet:'+this.part);for(const b of s.querySelectorAll('[data-it]'))b.setAttribute('aria-pressed',on(b.dataset.it))},
    dress(part,id){const Z=P.zefiro,any=o=>{const k=Object.keys(o);return k[Math.random()*k.length|0]};
      if(part==='any'){const o={};for(const k in Z.items)o[k]=k==='occhiali'&&Math.random()<.5?'':any(Z.items[k]);Z.dress(o)}else Z.dress(part==='set'?Z.sets[id][1]:{[part]:id||''});this.worn();P.mascotPop()},
    // i: livello scelto, -1 per Infinity Chaos, 'fav' per cambiare l'eroe preferito
    chars(i,id){
      const fav=P.favorite.get().id,all=P.records.chaosTotal(),head=i==='fav'?'Eroe preferito<small>Sarà già selezionato prima di ogni partita</small>':(i<0?'Infinity Chaos':title(P.levels[i]))+'<small>Scegli il tuo eroe</small>';
      const face=h=>`<button class="face" style="--c:${h.color}" data-act="pick:${i}:${h.id}">${h.id===fav?HEART:''}${i<0&&P.records.chaos()[h.id]?USED:''}${medal(h)}<b>${h.name}</b>${h.form?`<small>${h.form}</small>`:''}</button>`;
      this.show('choose scene',`${i<0?`<div class="head chaos-head"><h2>${head}</h2><p class="sum"><small>Totale</small><b>${num(all.sum)}</b><i>${all.n}/${all.all} eroi</i></p></div>`:`<h2>${head}</h2>`}<div class="pickbox"><div class="pages" data-page="1" data-name="Eroi">${PAGER}<div class="lane"><div class="track">
        <div class="roster">${roster(false).map(face).join('')}</div>
        <div class="roster guests">${roster(true).map(face).join('')}${'<span class="face soon"><span class="medal ev"><span>?</span></span><b>In arrivo</b></span>'.repeat(2)}</div></div><div class="bar" aria-hidden="true"><i></i></div></div></div><div class="detail"></div></div>
        <div class="row">${btn('Indietro',i>=0?back(P.levels[i]):'menu','small')}${btn('','','main go')}</div>`);
      this.pick(i,id);this.page(P.characters.find(h=>h.id===id).event?2:1,true);
      const f=this.$('screen').querySelector('.face[aria-pressed=true]'),l=f&&f.parentElement;// Mai proprio in fondo: il mezzo pixel che avanza bloccherebbe il primo scorrimento laterale
      if(l)l.scrollTop=Math.min(f.offsetTop-(l.clientHeight-f.offsetHeight)/2,l.scrollHeight-l.clientHeight-2);this.bar()},
    // Barra di scorrimento sempre visibile (sui telefoni quella del browser sparisce)
    bar(y){const b=this.$('screen').querySelector('.bar'),l=b&&this.$('screen').querySelector('.roster:not([inert])');if(!l)return;const v=l.clientHeight,h=l.scrollHeight,k=v/h;b.classList.toggle('off',k>.98);if(y!==undefined)l.scrollTop=Math.min(y*h-v/2,h-v-2);
      const i=b.firstChild;i.style.height=k*100+'%';i.style.top=Math.max(0,Math.min(1-k,l.scrollTop/h))*100+'%'},
    // Pagina 1: eroi del gioco. Pagina 2: eventi speciali
    // Le due pagine sono affiancate in .track: le frecce la fanno scorrere, il dito la trascina e turn() aggiorna il titolo
    page(n,now){const t=this.$('screen').querySelector('.track');if(!t)return;t.scrollTo({left:(n-1)*t.clientWidth,behavior:now?'instant':'smooth'});if(now)this.turn(n)},
    turn(n){const p=this.$('screen').querySelector('.pages');if(!p)return;p.dataset.page=n;const g=this.$('screen').querySelector('.pager'),sk=p.classList.contains('sk-left');if(sk)this.sheet=n;g.querySelector('span').innerHTML=`${n===2?sk?'Eventi':'Eventi speciali':p.dataset.name} <b>${n}/2</b>`;
      const[a,b]=g.querySelectorAll('button');a.disabled=n===1;b.disabled=n===2;p.querySelectorAll('.roster,.sk-grid').forEach((r,k)=>r.inert=k!==n-1);this.bar()},
    // Eventi: una riga per ognuno, una sotto l'altra. A sinistra l'eroe ospite, a destra i boss
    events(){this.show('events scene',`<h2>Eventi speciali<small>Eroi ospiti, stage a tema e boss finali</small></h2><div class="strips">${P.events.map(v=>{const l=P.eventLevels(v.id),won=l.map(([q])=>!!(P.records.get(q.number)||{}).won),n=won.filter(Boolean).length,b=l.find(([q])=>q.boss)[0],F=v.phases.length;
        return`<button class="strip live" data-act="event:${v.id}" style="--art:url(../assets/eventi/${b.sky}.webp)"><img class="pic" src="assets/eventi/${v.banner}" alt=""><span class="txt"><b>${v.name}</b><span><i>${F>1?F+' fasi, '+3*F+' stage e '+F+' boss':'3 stage e un boss'}</i><em>${n===l.length?TICK+'Completato':n+'/'+l.length+' completati'}<span class="pipz">${v.phases.map((_,k)=>`<u class="pips">${won.slice(k*4,k*4+4).map(w=>`<i class="${w?'on':''}"></i>`).join('')}</u>`).join('')}</span></em></span></span><span class="rivals">${l.filter(([q])=>q.boss).map(([q])=>`<img class="rival" src="assets/ui/${q.boss.img}" alt="" style="--y:${q.boss.view[1]}">`).join('')}</span><span class="go"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="#fff"/></svg></span></button>`}).join('')}
      ${'<div class="strip soon"><span class="pic"><b>?</b></span><span class="txt"><b>Prossimamente</b></span></div>'.repeat(Math.max(1,5-P.events.length))}</div><div class="row">${btn('Indietro','menu','small')}</div>`);
      // Più boss: si alternano in dissolvenza, SLOT secondi ciascuno. Le righe cambiano una dopo l'altra, non tutte insieme
      const SLOT=4800,FADE=1800;this.$('screen').querySelectorAll('.rivals').forEach((s,r)=>{const n=s.children.length,D=n*SLOT;if(n>1)[...s.children].forEach((e,i)=>e.animate([{opacity:0,offset:0},{opacity:1,offset:FADE/D},{opacity:1,offset:SLOT/D},{opacity:0,offset:(SLOT+FADE)/D},{opacity:0,offset:1}].map(k=>({...k,easing:'ease-in-out'})),{duration:D,delay:i*SLOT-FADE-r*1300-D,iterations:Infinity}))})},
    // Una fase alla volta: le linguette in alto portano alle altre. Si apre su quella da continuare
    event(id,act){const v=P.events.find(x=>x.id===id),all=P.eventLevels(id),next=P.eventNext(id),q=P.levels[next],F=v.phases.length,A=+act||(q?q.act:F),l=all.filter(([e])=>e.act===A),h=P.characters.find(x=>x.id===v.phases[A-1]);
      const cards=l.map(([e,i])=>{const r=P.records.get(e.number),w=r&&P.characters.find(x=>x.id===r.hero),rec=(r&&r.won?TICK:'')+(r?'Record '+num(r.score):'Nessun record');
        return e.boss?`<button class="node foe ${i===next?'next':''}" data-act="chars:${i}"><img src="assets/ui/${e.boss.img}" alt="" style="--h:${e.boss.view[0]};--y:${e.boss.view[1]}"><span><b>Boss</b>${e.boss.name}</span><i class="rec">${rec}</i></button>`
          :`<button class="node ${i===next?'next':''}" data-act="chars:${i}"><canvas width="384" height="180" style="background:url(assets/eventi/${e.sky}.webp) center/cover"></canvas>${w&&F<2?`<img class="who" src="${w.img}" alt="${w.full}">`:''}<span><b>${e.stage}</b>${e.name}</span><i class="rec"><u class="d${e.stage}">${e.level}</u>${rec}</i></button>`}).join('');
      const tabs=F<2?'':`<div class="tabs acts">${v.phases.map((p,k)=>{const o=P.characters.find(x=>x.id===p),done=all.filter(([e])=>e.act===k+1).every(([e])=>(P.records.get(e.number)||{}).won);return`<button class="tab act" data-act="event:${id}:${k+1}" aria-pressed="${k+1===A}">${medal(o)}<span><small>Fase ${k+1}${done?TICK:''}</small>${o.name}</span></button>`}).join('')}</div>`;
      this.show('levels scene event-page',`<div class="head"><h2>${v.name}</h2>${q?btn(`${all.some(([e])=>P.records.get(e.number))?'Continua':'Inizia'}: ${F>1?'Fase '+q.act+', ':''}${q.boss?'Boss':(F>1?'stage ':'Stage ')+q.stage}`,'chars:'+next,'main'):`<p class="done">${TICK}Evento completato!</p>`}</div>${tabs}
      <div class="map trio">${cards}${P.puppet('map')}</div><p class="guest">${medal(h)}<span><small>${F>1?'Questa fase si gioca con':'Eroe dell’evento'}</small><b>${h.full}</b>${h.power}</span></p><div class="row">${btn('Indietro','events','small')}</div>`);
      this.$('screen').style.setProperty('--art',`url(../assets/eventi/${l[0][0].sky}.webp)`);
      const c=l.filter(([e])=>!e.boss);this.$('screen').querySelectorAll('.node canvas').forEach((k,n)=>P.theme.thumb(k,c[n][0]))},
    pick(i,id){const s=this.$('screen'),h=P.characters.find(x=>x.id===id),d=s.querySelector('.detail');
      for(const b of s.querySelectorAll('button.face'))b.setAttribute('aria-pressed',b.dataset.act.endsWith(':'+id));
      d.style.setProperty('--c',h.color);d.innerHTML=`${medal(h,'lit')}<span class="info"><b>${h.name}</b><i>${h.form?h.form+', ':''}${h.sin}</i><span class="force">${stars(h.stars[0],'Forza')}${kind(h)}</span><strong>${h.power}</strong><span>${h.desc}</span><span class="modes">${['Livelli','Boss','Chaos'].map((t,k)=>`<span aria-label="${t}: ${h.stars[k+1]} stelle su 5"><small>${t}</small>${STAR}${h.stars[k+1]}</span>`).join('')}</span>${i<0?`<span class="pt">${smoke('Infinity Chaos','lab')} <span class="num"><small>PT:</small>${smoke(P.records.chaos()[id]?num(P.records.chaos()[id]):'– – –','val')}</span></span>`:''}</span>`;
      const g=s.querySelector('.go');g.dataset.act=i==='fav'?'setfav:'+id:'play:'+i+':'+id;g.querySelector('span').textContent=i==='fav'?(id===P.favorite.get().id?'Tieni ':'Scegli ')+h.full:'Gioca con '+h.full},
    select(phase=1){this.phase=phase;const list=P.levels.map((l,i)=>[l,i]).filter(([l])=>!l.event&&P.phase(l)===phase&&!l.boss),foe=P.levels.findIndex(l=>!l.event&&l.boss&&l.boss.phase===phase),record=l=>{const r=P.records.get(l.number);return(r&&r.won?TICK:'')+(r?'Record '+num(r.score):'Nessun record')},next=P.records.next(),nl=P.levels[next];
      this.show('levels scene sky'+phase,`<div class="head"><h2>Scegli il livello</h2>${nl?btn(`${P.records.any()?'Continua':'Inizia'}: ${nl.boss?nl.boss.name:P.tag(nl)}`,'chars:'+next,'main'):''}</div><div class="tabs">${[...new Set(P.levels.filter(l=>!l.event).map(l=>P.phase(l)))].map(p=>`<button class="tab" data-act="levels:${p}" aria-pressed="${p===phase}" aria-label="Fase ${p}"><span class="f">Fase </span>${p}</button>`).join('')}</div>
      <div class="map">${list.map(([l,i])=>{const r=P.records.get(l.number),h=r&&P.characters.find(x=>x.id===r.hero);
      return`<button class="node ${i===next?'next':''}" data-act="chars:${i}"><canvas width="384" height="180"></canvas>${h?`<img class="who" src="${h.img}" alt="${h.full}">`:''}<span><b>${P.stage(l)}</b>${l.name}</span><i class="rec">${record(l)}</i></button>`}).join('')}
      ${foe<0?'':`<button class="node foe ${foe===next?'next':''}" data-act="chars:${foe}"><img src="assets/ui/${P.levels[foe].boss.img}" alt="" style="--h:${P.levels[foe].boss.view[0]};--y:${P.levels[foe].boss.view[1]}"><span><b>Boss</b>${P.levels[foe].boss.name}</span><i class="rec">${record(P.levels[foe])}</i></button>`}${P.puppet('map')}${P.puppet('map stand')}</div>
      <div class="row">${btn('Indietro','menu','small')}${P.records.any()?btn('Azzera record','wipe','small wipe'):''}</div>`);
      this.$('screen').querySelectorAll('.node canvas').forEach((c,k)=>P.theme.thumb(c,list[k][0]))},
    // Il primo tocco chiede conferma, il secondo cancella
    wipe(){const b=this.$('screen').querySelector('.wipe');if(!b)return;if(b.dataset.sure){P.records.wipe();this.select(this.phase)}else{b.dataset.sure='1';b.querySelector('span').textContent='Sicuro? Tocca ancora'}},
    pause(){this.show('over',`<div class="panel"><h2>Pausa</h2>${btn('Riprendi','resume','main')}${btn('Ricomincia','retry')}${btn('Menu','menu')}<div class="row">${tog('music')}${vol()}${tog('sound')}${tog('effects')}</div></div>`)},
    end(g,i,h,rec){const s=g.score.stats,w=g.state==='won',inf=g.chaos,all=P.records.chaosTotal(),o=rec&&rec.old,who=o&&P.characters.find(x=>x.id===o.hero),l=g.level,nx=P.levels[i+1],up=nx&&nx.event===l.event?nx:null,fix=P.eventHero(l),swap=k=>fix?'':btn('Cambia eroe',`chars:${k}:${h.id}`,'small'),home=l.event?btn('Evento',back(l),'small'):inf?'':btn('Livelli',back(l),'small');
      const rows=[['Tiri',s.shots],['Sfere distrutte',s.destroyed],['Combo massima',s.maxCombo],['Tiri speciali',s.styles],
        ...(w||g.verdict?[['Festa del regno','+'+num(s.party)],[s.left+(s.left===1?' pallina avanzata':' palline avanzate'),'+'+num(s.bonus)]]:[['Palline extra',s.extra],['Arancioni rimaste',g.remaining()]]),
        ...(g.boss&&!w?[['Vita del boss',num(g.bossHp())],...(g.verdict?[['Arancioni','tutte']]:[['Obiettivo',num(g.boss.hp)]])]:[])];
      if(inf)rows.splice(0,rows.length,['Tiri',s.shots],['Sfere distrutte',s.destroyed],['Arancioni prese',g.oranges],['Combo massima',s.maxCombo],['Tiri speciali',s.styles],['Festa del regno','+'+num(s.party)]);
      this.show('over '+(w?'won':'lost'),`<div class="panel">${P.puppet('end '+(w?'won':'lost'))}${medal(h,w?'lit':'')}<h2>${inf?'Infinity Chaos':w?(g.boss?(l.event&&P.eventNext(l.event)<0?'Evento completato!':'Boss sconfitto!'):'Vittoria!'):g.verdict?'Il boss resiste!':'Sconfitta'}</h2><p class="score">${num(g.score.total)}</p>
        ${rec&&rec.isNew?`<p class="record new">Nuovo record${inf?' con '+h.full:''}!${inf?'':o?' Prima: '+num(o.score):''}</p>`:o?`<p class="record">Record: ${num(o.score)}${who?' con '+who.full:''}</p>`:''}
        ${inf?`<p class="record">${rec&&rec.isNew&&o?'Prima: '+num(o.score)+' · ':''}Totale: ${num(all.sum)} · ${all.n}/${all.all} eroi</p>`:''}
        <dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
        ${inf?btn('Rigioca','retry','main')+'<div class="row">'+btn('Cambia eroe','chars:-1:'+h.id,'small')+btn('Menu','menu','small')+'</div>':w&&up?btn(up.boss?'Affronta il boss':up.event?(up.act!==l.act?'Fase '+up.act+': '+P.characters.find(x=>x.id===P.eventHero(up)).name:'Stage '+P.tag(up)):P.stage(up)===1?'Vai alla fase '+P.phase(up):'Livello successivo',(up.event&&up.act!==l.act?'chars:':'play:')+(i+1),'main')+'<div class="row">'+btn('Rigioca','retry','small')+swap(i+1)+home+btn('Menu','menu','small')+'</div>':btn(w?'Rigioca':'Riprova','retry','main')+'<div class="row">'+swap(i)+home+btn('Menu','menu','small')+'</div>'}</div>`)}
  };
})();

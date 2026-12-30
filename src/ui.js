// Schermate: menu, scelta del personaggio, livelli, pausa e fine partita
(()=>{
  const ICON={
    sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16.5 9.5l5 5m0-5l-5 5"/>',
    effects:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path class="off" d="M4 4l16 16"/>'},
    NAME={sound:'Audio',effects:'Effetti'};
  const num=v=>v.toLocaleString('it-IT',{useGrouping:'always'});
  const btn=(t,a,k='')=>`<button class="btn ${k}" data-act="${a}"><span>${t}</span></button>`;
  const tog=n=>`<button class="round" data-act="${n}" aria-pressed="${!!P.cfg[n]}" aria-label="${NAME[n]}" title="${NAME[n]}"><svg viewBox="0 0 24 24">${ICON[n]}</svg></button>`;
  // Ordine alfabetico; le versioni dello stesso eroe restano vicine, quella normale per prima
  const roster=()=>[...P.characters].sort((a,b)=>a.name.localeCompare(b.name,'it')||P.characters.indexOf(a)-P.characters.indexOf(b));
  const medal=(h,k='')=>`<span class="medal ${k} ${h.id}"><span><img src="${h.img}" alt=""><img class="pw" src="${h.powerImg}" alt=""></span></span>`;
  const STAR='<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6l-6.4 3.7 1.6-7.1L1.8 9.4 9 8.6z"/></svg>',HEART='<svg class="heart" viewBox="0 0 24 24" role="img" aria-label="Preferito"><path d="M12 21C5 15.5 2 12 2 8.3A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 10 2.3C22 12 19 15.5 12 21z"/></svg>',TICK='<svg class="tick" viewBox="0 0 24 24" role="img" aria-label="Vinto"><path d="M4 13l5 5L20 6"/></svg>';
  // Stelle: n su 5, con quelle mancanti spente
  const stars=(n,t)=>`<span class="stars" role="img" aria-label="${t}: ${n} stelle su 5">${STAR.repeat(5).split('</svg>').slice(0,5).map((s,i)=>i<n?s+'</svg>':s.replace('"star"','"star dim"')+'</svg>').join('')}</span>`;
  const kind=h=>{const k=P.kinds[h.kind];return`<em class="kind" style="--k:${k.color}"><svg viewBox="0 0 24 24" aria-hidden="true">${k.icon}</svg>${k.name}</em>`};
  // Testo con un'ombra viola che si muove come fumo; la scritta vera resta ferma
  const smoke=(t,k)=>`<span class="smoke ${k}" data-t="${t}">${t}</span>`;
  const USED='<svg class="used" viewBox="0 0 32 24" role="img" aria-label="Già usato in Infinity Chaos"><path d="M16 12c-3-5-5.5-6.5-8-6.5a6.5 6.5 0 0 0 0 13c2.5 0 5-1.5 8-6.5s5.5-6.5 8-6.5a6.5 6.5 0 0 1 0 13c-2.5 0-5-1.5-8-6.5z"/></svg>';
  const title=l=>l.boss?'Boss: '+l.boss.name:'Livello '+P.tag(l);
  const sparks='<div class="sparks" aria-hidden="true">'+Array.from({length:14},(_,i)=>`<i style="left:${(i*37+9)%100}%;animation-delay:-${(i*1.7)%9}s;animation-duration:${7+i%5}s"></i>`).join('')+'</div>';
  P.ui={
    $:id=>document.getElementById(id),
    show(kind,html){const s=this.$('screen');s.hidden=false;s.className=kind;s.innerHTML=html;const f=s.querySelector('.main')||s.querySelector('button');if(f)f.focus({preventScroll:true})},
    hide(){this.$('screen').hidden=true},
    toggle(n){const b=this.$('screen').querySelector(`[data-act="${n}"]`);if(b)b.setAttribute('aria-pressed',P.cfg[n])},
    menu(){const all=P.records.chaosTotal(),f=P.favorite.get();this.show('home scene',`${sparks}<img class="hero" src="assets/ui/menu-hero.webp" alt="">
      <div class="lead"><h1><img src="assets/ui/logo.webp" alt="Seven Deadly Sins" width="1440" height="644"><em>Peg</em></h1>
      <nav>${btn('Gioca','levels','main')}${btn('Infinity Chaos'+(all.n?`<small>Totale ${num(all.sum)}</small>`:''),'chars:-1','chaos')}
      <button class="fav" data-act="fav" style="--c:${f.color}">${medal(f)}<span><small>${HEART}Eroe preferito</small><b>${f.full}</b></span><i>Cambia</i></button><div class="row">${tog('sound')}${tog('effects')}</div></nav></div>`)},
    // i: livello scelto, -1 per Infinity Chaos, 'fav' per cambiare l'eroe preferito
    chars(i,id){
      const fav=P.favorite.get().id,all=P.records.chaosTotal(),head=i==='fav'?'Eroe preferito<small>Sarà già selezionato prima di ogni partita</small>':(i<0?'Infinity Chaos':title(P.levels[i]))+'<small>Scegli il tuo eroe</small>';
      this.show('choose scene',`${i<0?`<div class="head chaos-head"><h2>${head}</h2><p class="sum"><small>Totale</small><b>${num(all.sum)}</b><i>${all.n}/${all.all} eroi</i></p></div>`:`<h2>${head}</h2>`}<div class="pickbox"><div class="roster">${roster().map(h=>
        `<button class="face" style="--c:${h.color}" data-act="pick:${i}:${h.id}">${h.id===fav?HEART:''}${i<0&&P.records.chaos()[h.id]?USED:''}${medal(h)}<b>${h.name}</b>${h.form?`<small>${h.form}</small>`:''}</button>`).join('')}</div><div class="detail"></div></div>
        <div class="row">${btn('Indietro',i>=0?'levels:'+P.phase(P.levels[i]):'menu','small')}${btn('','','main go')}</div>`);
      this.pick(i,id)},
    pick(i,id){const s=this.$('screen'),h=P.characters.find(x=>x.id===id),d=s.querySelector('.detail');
      for(const b of s.querySelectorAll('.face'))b.setAttribute('aria-pressed',b.dataset.act.endsWith(':'+id));
      d.style.setProperty('--c',h.color);d.innerHTML=`${medal(h,'lit')}<span class="info"><b>${h.name}</b><i>${h.form?h.form+', ':''}${h.sin}</i><span class="force">${stars(h.stars[0],'Forza')}${kind(h)}</span><strong>${h.power}</strong><span>${h.desc}</span><span class="modes">${['Livelli','Boss','Chaos'].map((t,k)=>`<span aria-label="${t}: ${h.stars[k+1]} stelle su 5"><small>${t}</small>${STAR}${h.stars[k+1]}</span>`).join('')}</span>${i<0?`<span class="pt">${smoke('Infinity Chaos','lab')} <span class="num"><small>PT:</small>${smoke(P.records.chaos()[id]?num(P.records.chaos()[id]):'– – –','val')}</span></span>`:''}</span>`;
      const g=s.querySelector('.go');g.dataset.act=i==='fav'?'setfav:'+id:'play:'+i+':'+id;g.querySelector('span').textContent=i==='fav'?(id===P.favorite.get().id?'Tieni ':'Scegli ')+h.full:'Gioca con '+h.full},
    select(phase=1){this.phase=phase;const list=P.levels.map((l,i)=>[l,i]).filter(([l])=>P.phase(l)===phase&&!l.boss),foe=P.levels.findIndex(l=>l.boss&&l.boss.phase===phase),record=l=>{const r=P.records.get(l.number);return(r&&r.won?TICK:'')+(r?'Record '+num(r.score):'Nessun record')},next=P.records.next(),nl=P.levels[next];
      this.show('levels scene sky'+phase,`<div class="head"><h2>Scegli il livello</h2>${nl?btn(`${P.records.any()?'Continua':'Inizia'}: ${nl.boss?nl.boss.name:P.tag(nl)}`,'chars:'+next,'main'):''}</div><div class="tabs">${[...new Set(P.levels.map(l=>P.phase(l)))].map(p=>`<button class="tab" data-act="levels:${p}" aria-pressed="${p===phase}">Fase ${p}</button>`).join('')}</div>
      <div class="map">${list.map(([l,i])=>{const r=P.records.get(l.number),h=r&&P.characters.find(x=>x.id===r.hero);
      return`<button class="node ${i===next?'next':''}" data-act="chars:${i}"><canvas width="384" height="180"></canvas>${h?`<img class="who" src="${h.img}" alt="${h.full}">`:''}<span><b>${P.stage(l)}</b>${l.name}</span><i class="rec">${record(l)}</i></button>`}).join('')}
      ${foe<0?'':`<button class="node foe ${foe===next?'next':''}" data-act="chars:${foe}"><img src="assets/ui/${P.levels[foe].boss.img}" alt="" style="--h:${P.levels[foe].boss.view[0]};--y:${P.levels[foe].boss.view[1]}"><span><b>Boss</b>${P.levels[foe].boss.name}</span><i class="rec">${record(P.levels[foe])}</i></button>`}</div>
      <div class="row">${btn('Indietro','menu','small')}${P.records.any()?btn('Azzera record','wipe','small wipe'):''}</div>`);
      this.$('screen').querySelectorAll('canvas').forEach((c,k)=>P.theme.thumb(c,list[k][0]))},
    // Il primo tocco chiede conferma, il secondo cancella
    wipe(){const b=this.$('screen').querySelector('.wipe');if(!b)return;if(b.dataset.sure){P.records.wipe();this.select(this.phase)}else{b.dataset.sure='1';b.querySelector('span').textContent='Sicuro? Tocca ancora'}},
    pause(){this.show('over',`<div class="panel"><h2>Pausa</h2>${btn('Riprendi','resume','main')}${btn('Ricomincia','retry')}${btn('Menu','menu')}<div class="row">${tog('sound')}${tog('effects')}</div></div>`)},
    end(g,i,h,rec){const s=g.score.stats,w=g.state==='won',inf=g.chaos,all=P.records.chaosTotal(),o=rec&&rec.old,who=o&&P.characters.find(x=>x.id===o.hero);
      const rows=[['Tiri',s.shots],['Sfere distrutte',s.destroyed],['Combo massima',s.maxCombo],['Tiri speciali',s.styles],
        ...(w||g.verdict?[['Festa del regno','+'+num(s.party)],[s.left+(s.left===1?' pallina avanzata':' palline avanzate'),'+'+num(s.bonus)]]:[['Palline extra',s.extra],['Arancioni rimaste',g.remaining()]]),
        ...(g.boss&&!w?[['Vita del boss',num(g.bossHp())],...(g.verdict?[['Arancioni','tutte']]:[['Obiettivo',num(g.boss.hp)]])]:[])];
      if(inf)rows.splice(0,rows.length,['Tiri',s.shots],['Sfere distrutte',s.destroyed],['Arancioni prese',g.oranges],['Combo massima',s.maxCombo],['Tiri speciali',s.styles],['Festa del regno','+'+num(s.party)]);
      this.show('over '+(w?'won':'lost'),`<div class="panel">${medal(h,w?'lit':'')}<h2>${inf?'Infinity Chaos':w?(g.boss?'Boss sconfitto!':'Vittoria!'):g.verdict?'Il boss resiste!':'Sconfitta'}</h2><p class="score">${num(g.score.total)}</p>
        ${rec&&rec.isNew?`<p class="record new">Nuovo record${inf?' con '+h.full:''}!${inf?'':o?' Prima: '+num(o.score):''}</p>`:o?`<p class="record">Record: ${num(o.score)}${who?' con '+who.full:''}</p>`:''}
        ${inf?`<p class="record">${rec&&rec.isNew&&o?'Prima: '+num(o.score)+' · ':''}Totale: ${num(all.sum)} · ${all.n}/${all.all} eroi</p>`:''}
        <dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
        ${inf?btn('Rigioca','retry','main')+'<div class="row">'+btn('Cambia eroe','chars:-1:'+h.id,'small')+btn('Menu','menu','small')+'</div>':w&&P.levels[i+1]?btn(P.levels[i+1].boss?'Affronta il boss':P.stage(P.levels[i+1])===1?'Vai alla fase '+P.phase(P.levels[i+1]):'Livello successivo','play:'+(i+1),'main')+'<div class="row">'+btn('Rigioca','retry','small')+btn('Cambia eroe',`chars:${i+1}:${h.id}`,'small')+btn('Livelli','levels:'+P.phase(P.levels[i]),'small')+btn('Menu','menu','small')+'</div>':btn(w?'Rigioca':'Riprova','retry','main')+'<div class="row">'+btn('Cambia eroe',`chars:${i}:${h.id}`,'small')+btn('Livelli','levels:'+P.phase(P.levels[i]),'small')+btn('Menu','menu','small')+'</div>'}</div>`)}
  };
})();

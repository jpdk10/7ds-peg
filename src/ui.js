// Schermate: menu, scelta del personaggio, livelli, pausa e fine partita
(()=>{
  const ICON={
    sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16.5 9.5l5 5m0-5l-5 5"/>',
    effects:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path class="off" d="M4 4l16 16"/>'},
    NAME={sound:'Audio',effects:'Effetti'};
  const num=v=>v.toLocaleString('it-IT',{useGrouping:'always'});
  const btn=(t,a,k='')=>`<button class="btn ${k}" data-act="${a}"><span>${t}</span></button>`;
  const tog=n=>`<button class="round" data-act="${n}" aria-pressed="${!!P.cfg[n]}" aria-label="${NAME[n]}" title="${NAME[n]}"><svg viewBox="0 0 24 24">${ICON[n]}</svg></button>`;
  const medal=(h,k='')=>`<span class="medal ${k} ${h.id}"><span><img src="${h.img}" alt=""><img class="pw" src="${h.powerImg}" alt=""></span></span>`;
  const sparks='<div class="sparks" aria-hidden="true">'+Array.from({length:14},(_,i)=>`<i style="left:${(i*37+9)%100}%;animation-delay:-${(i*1.7)%9}s;animation-duration:${7+i%5}s"></i>`).join('')+'</div>';
  P.ui={
    $:id=>document.getElementById(id),
    show(kind,html){const s=this.$('screen');s.hidden=false;s.className=kind;s.innerHTML=html;const f=s.querySelector('.main')||s.querySelector('button');if(f)f.focus({preventScroll:true})},
    hide(){this.$('screen').hidden=true},
    toggle(n){const b=this.$('screen').querySelector(`[data-act="${n}"]`);if(b)b.setAttribute('aria-pressed',P.cfg[n])},
    menu(){this.show('home scene',`${sparks}<img class="hero" src="assets/ui/menu-hero.webp" alt="">
      <div class="lead"><h1><small>Seven</small>Deadly Sins<em>Peg</em></h1>
      <nav>${btn('Gioca','chars:0','main')}${btn('Livelli','levels')}<div class="row">${tog('sound')}${tog('effects')}</div></nav></div>`)},
    chars(i,id){
      this.show('choose scene',`<h2>Scegli il tuo eroe</h2><div class="pickbox"><div class="roster">${P.characters.map(h=>
        `<button class="face" style="--c:${h.color}" data-act="pick:${i}:${h.id}">${medal(h)}<b>${h.name}</b></button>`).join('')}</div><div class="detail"></div></div>
        <div class="row">${btn('Indietro',i?'levels':'menu','small')}${btn('','','main go')}</div>`);
      this.pick(i,id)},
    pick(i,id){const s=this.$('screen'),h=P.characters.find(x=>x.id===id),d=s.querySelector('.detail');
      for(const b of s.querySelectorAll('.face'))b.setAttribute('aria-pressed',b.dataset.act.endsWith(':'+id));
      d.style.setProperty('--c',h.color);d.innerHTML=`${medal(h,'lit')}<span class="info"><b>${h.name}</b><i>${h.sin}</i><strong>${h.power}</strong><span>${h.desc}</span></span>`;
      const g=s.querySelector('.go');g.dataset.act='play:'+i+':'+id;g.querySelector('span').textContent='Gioca con '+h.name},
    select(){this.show('levels scene',`<h2>Livelli</h2><div class="map">${P.levels.map((l,i)=>{const r=P.records.get(l.number),h=r&&P.characters.find(x=>x.id===r.hero);
      return`<button class="node" data-act="chars:${i}"><canvas width="384" height="180"></canvas>${h?`<img class="who" src="${h.img}" alt="${h.name}">`:''}<span><b>${l.number}</b>${l.name}</span><i class="rec">${r?'Record '+num(r.score):'Nessun record'}</i></button>`}).join('')}</div>
      <div class="row">${btn('Indietro','menu','small')}${P.records.any()?btn('Azzera record','wipe','small wipe'):''}</div>`);
      this.$('screen').querySelectorAll('canvas').forEach((c,i)=>P.theme.thumb(c,P.levels[i]))},
    // Il primo tocco chiede conferma, il secondo cancella
    wipe(){const b=this.$('screen').querySelector('.wipe');if(!b)return;if(b.dataset.sure){P.records.wipe();this.select()}else{b.dataset.sure='1';b.querySelector('span').textContent='Sicuro? Tocca ancora'}},
    pause(){this.show('over',`<div class="panel"><h2>Pausa</h2>${btn('Riprendi','resume','main')}${btn('Ricomincia','retry')}${btn('Menu','menu')}<div class="row">${tog('sound')}${tog('effects')}</div></div>`)},
    end(g,i,h,rec){const s=g.score.stats,w=g.state==='won',o=rec&&rec.old,who=o&&P.characters.find(x=>x.id===o.hero);
      const rows=[['Tiri',s.shots],['Sfere distrutte',s.destroyed],['Combo massima',s.maxCombo],['Tiri speciali',s.styles],
        ...(w?[['Festa del regno','+'+num(s.party)],[s.left+(s.left===1?' pallina avanzata':' palline avanzate'),'+'+num(s.bonus)]]:[['Palline extra',s.extra],['Arancioni rimaste',g.remaining()]])];
      this.show('over '+(w?'won':'lost'),`<div class="panel">${medal(h,w?'lit':'')}<h2>${w?'Vittoria!':'Sconfitta'}</h2><p class="score">${num(g.score.total)}</p>
        ${rec&&rec.isNew?`<p class="record new">Nuovo record!${o?' Prima: '+num(o.score):''}</p>`:o?`<p class="record">Record: ${num(o.score)}${who?' con '+who.name:''}</p>`:''}
        <dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
        ${w&&P.levels[i+1]?btn('Livello successivo','play:'+(i+1),'main')+'<div class="row">'+btn('Rigioca','retry','small')+btn('Menu','menu','small')+'</div>':btn(w?'Rigioca':'Riprova','retry','main')+btn('Menu','menu')}</div>`)}
  };
})();

// Eventi speciali: eroi ospiti di altri anime, ognuno con 3 stage e un boss.
// Un livello appartiene a un evento se ha event (l'id), stage (1, 2, 3) e sky (il file in assets/eventi). Per aggiungerne uno:
// una voce qui, i livelli in levels/event-*.js e l'eroe in characters.js con event uguale al nome mostrato
P.events=[
  {id:'demon-slayer',name:'Demon Slayer',banner:'demon-slayer-riga.webp',hero:'tanjiro',color:'#ff7a3a'},
  {id:'hunter',name:'Hunter x Hunter',banner:'hunter-riga.webp',hero:'gon',color:'#5fd07a'},
  {id:'bleach',name:'Bleach',banner:'bleach-riga.webp',hero:'ichigo',color:'#7fb8ff'}
];
P.eventLevels=id=>P.levels.map((l,i)=>[l,i]).filter(([l])=>l.event===id);
P.eventNext=id=>{const q=P.eventLevels(id).find(([l])=>!(P.records.get(l.number)||{}).won);return q?q[1]:-1};

// Eventi speciali: eroi ospiti di altri anime. Ogni evento ha una o più fasi, ognuna con 3 stage, un boss e il suo eroe (phases).
// Un livello appartiene a un evento se ha event (l'id), act (la fase), stage (1, 2, 3; 4 è il boss) e sky (il file in assets/eventi).
// Fase nuova: un eroe in phases e i suoi 4 livelli in levels/event-*.js, in ordine. Con più fasi l'eroe è fisso; con una sola si sceglie chi si vuole.
P.events=[
  {id:'demon-slayer',name:'Demon Slayer',banner:'demon-slayer-riga.webp',phases:['inosuke','zenitsu','tanjiro'],color:'#ff7a3a'},
  {id:'hunter',name:'Hunter x Hunter',banner:'hunter-riga.webp',phases:['gon','killua'],color:'#5fd07a'},
  {id:'bleach',name:'Bleach',banner:'bleach-riga.webp',phases:['ichigo'],color:'#7fb8ff'}
];
P.eventLevels=id=>P.levels.map((l,i)=>[l,i]).filter(([l])=>l.event===id);
P.eventNext=id=>{const q=P.eventLevels(id).find(([l])=>!(P.records.get(l.number)||{}).won);return q?q[1]:-1};
// Eroe obbligato di un livello, o null se si può scegliere
P.eventHero=l=>{const v=l&&l.event&&P.events.find(x=>x.id===l.event);return v&&v.phases.length>1?v.phases[l.act-1]:null};

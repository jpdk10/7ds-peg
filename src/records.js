// Record per livello, salvati nel browser. Se la memoria non è disponibile valgono fino alla chiusura della pagina
P.records={
  key:'sds-peg-record',data:{},
  load(){try{this.data=JSON.parse(localStorage.getItem(this.key))||{}}catch(e){this.data={}}},
  save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){}},
  get(n){return this.data[n]||null},
  // Primo livello non ancora vinto, nell'ordine di gioco (boss compresi); -1 se sono finiti tutti
  next(){return P.levels.findIndex(l=>!(this.data[l.number]||{}).won)},
  any(){return Object.keys(this.data).length>0},
  // Registra una partita finita, vinta o persa. Restituisce il record precedente e se è stato battuto
  submit(n,score,hero,won){const old=this.get(n),isNew=score>0&&(!old||score>old.score);
    if(isNew)this.data[n]={score,hero,won:won||!!(old&&old.won)};else if(won&&old&&!old.won)old.won=true;this.save();return{old,isNew}},
  wipe(){this.data={};this.save()}
};
P.records.load();
// Eroe preferito: già selezionato prima di ogni partita, si cambia dal menu
P.favorite={
  key:'sds-peg-favorite',id:null,
  load(){try{this.id=localStorage.getItem(this.key)}catch(e){}},
  get(){return P.characters.find(h=>h.id===this.id)||P.characters[0]},
  set(id){this.id=id;try{localStorage.setItem(this.key,id)}catch(e){}}
};
P.favorite.load();

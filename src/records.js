// Record per livello, salvati nel browser. Se la memoria non è disponibile valgono fino alla chiusura della pagina
P.records={
  key:'sds-peg-record',data:{},
  load(){try{this.data=JSON.parse(localStorage.getItem(this.key))||{}}catch(e){this.data={}}
    // Fino a dicembre 2026 Infinity Chaos aveva un record solo (numero 1000): passa all'eroe che l'ha fatto
    const o=this.data[1000];if(o){const c=this.chaos();c[o.hero]=Math.max(c[o.hero]||0,o.score);delete this.data[1000];this.save()}},
  save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){}},
  get(n){return this.data[n]||null},
  // Primo livello non ancora vinto, nell'ordine di gioco (boss compresi); -1 se sono finiti tutti
  next(){return P.levels.findIndex(l=>!l.event&&!(this.data[l.number]||{}).won)},
  any(){return Object.keys(this.data).some(k=>+k<2000)},
  // Infinity Chaos: un record per ogni eroe e la loro somma
  chaos(){return this.data.chaos||(this.data.chaos={})},
  chaosTotal(){let sum=0,n=0;for(const h of P.characters){const v=this.chaos()[h.id];if(v){sum+=v;n++}}return{sum,n,all:P.characters.length}},
  chaosSubmit(hero,score){const c=this.chaos(),v=c[hero]||0,isNew=score>v;if(isNew){c[hero]=score;this.save()}return{old:v?{score:v,hero}:null,isNew}},
  // Registra una partita finita, vinta o persa. Restituisce il record precedente e se è stato battuto
  submit(n,score,hero,won){const old=this.get(n),isNew=score>0&&(!old||score>old.score);
    if(isNew)this.data[n]={score,hero,won:won||!!(old&&old.won)};else if(won&&old&&!old.won)old.won=true;this.save();return{old,isNew}},
  // Cancella solo i record dei livelli: Infinity Chaos ed eventi restano
  wipe(){for(const k of Object.keys(this.data))if(+k<2000)delete this.data[k];this.save()}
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

P.createScore=()=>({
  total:0,combo:0,boost:1,meter:1,stats:{hits:0,destroyed:0,maxCombo:0,shots:0,bonus:0,styles:0,extra:0},
  multiplier(){return this.meter*this.boost},
  add(n){const v=n*this.multiplier();this.total+=v;return v},
  hit(){this.stats.hits++;this.combo++;this.stats.maxCombo=Math.max(this.stats.maxCombo,this.combo);
    if(this.combo%P.cfg.comboStep===0){this.total+=250;P.emit('combo',this.combo)}return this.add(5)},
  endShot(){this.combo=0;this.boost=1}
});

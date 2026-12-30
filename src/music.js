// Musica: quattro brani originali in assets/musica, uno alla volta, con ciclo senza stacchi.
// Ogni file ha mezzo secondo in più prima e dopo: il ciclo dura esattamente len secondi. vol è il volume del brano
P.music={
  tracks:{menu:{len:58.18181,vol:.5},livelli:{len:88.88889,vol:.32},chaos:{len:76.8,vol:.34},eventi:{len:80,vol:.42}},
  step:4,want:'',now:null,low:false,buf:{},loading:'',
  // Il browser permette l'audio solo dopo il primo tocco
  play(n){if(n)this.want=n;const c=P.audio.ctx;if(!c)return;
    if(!P.cfg.music)return this.stop();if(this.now&&this.now.n===this.want)return;
    const w=this.want;if(!w||this.loading===w)return;this.loading=w;
    this.get(w).then(b=>{if(this.loading===w)this.loading='';if(this.want!==w||!P.cfg.music||this.now&&this.now.n===w)return;this.stop();
      const g=c.createGain();g.gain.value=0;g.connect(c.destination);let s;
      if(b){s=c.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.5;s.loopEnd=.5+this.tracks[w].len;s.connect(g);s.start(0,.5)}
      else{const a=new Audio('assets/musica/'+w+'.mp3');a.loop=true;c.createMediaElementSource(a).connect(g);a.play().catch(()=>{});s={stop:()=>a.pause()}}
      this.now={n:w,s,g};this.level(1)})},
  // Senza fetch (gioco aperto da un file sul computer) si usa un lettore normale. Restano in memoria al massimo due brani
  get(n){if(this.buf[n])return Promise.resolve(this.buf[n]);
    return fetch('assets/musica/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,k)=>P.audio.ctx.decodeAudioData(a,y,k))).then(b=>{for(const k in this.buf)if(k!=='menu'&&k!==this.want)delete this.buf[k];return this.buf[n]=b}).catch(()=>null)},
  fade(g,v,d){const t=P.audio.ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(v,t+d)},
  level(d=.4){if(this.now)this.fade(this.now.g,this.tracks[this.now.n].vol*[0,.12,.32,.6,1][this.step]*(this.low?.35:1),d)},
  // Un tocco per scalino: 4, 3, 2, 1 e di nuovo 4
  softer(){this.step=this.step>1?this.step-1:4;this.level(.2)},
  // In pausa la musica si abbassa
  duck(on){if(this.low!==on){this.low=on;this.level()}},
  stop(){const o=this.now;if(!o)return;this.now=null;this.fade(o.g,0,.5);setTimeout(()=>{try{o.s.stop()}catch(e){}o.g.disconnect()},600)}
};

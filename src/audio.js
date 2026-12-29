P.audio={ctx:null,
  unlock(){const A=window.AudioContext||window.webkitAudioContext;if(!this.ctx&&A)this.ctx=new A();if(this.ctx)this.ctx.resume()},
  tone(f,d=.08,delay=0,type='sine'){const c=this.ctx;if(!c||!P.cfg.sound)return;
    const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d)}
};
// Per un tema sonoro, sostituire queste associazioni
P.on('launch',()=>P.audio.tone(220,.15,0,'triangle'));
P.on('hit',()=>P.audio.tone(380+Math.random()*200));
let lastPop=0;P.on('destroy',()=>{const t=performance.now();if(t-lastPop>45){lastPop=t;P.audio.tone(660,.1,0,'triangle')}});
P.on('revive',()=>{P.audio.tone(150,.25,0,'triangle');P.audio.tone(520,.2,.05)});
P.on('explode',()=>P.audio.tone(80,.35,0,'sawtooth'));
P.on('combo',()=>[660,880,1100].forEach((f,i)=>P.audio.tone(f,.1,i*.07)));
P.on('destroy',e=>{if(e.type==='bonus'||e.type==='special')P.audio.tone(990,.25,.05)});
P.on('win',()=>[523,659,784,1047].forEach((f,i)=>P.audio.tone(f,.25,i*.12)));
P.on('lose',()=>[330,262,196].forEach((f,i)=>P.audio.tone(f,.3,i*.18,'square')));
P.on('catch',()=>[784,1175].forEach((f,i)=>P.audio.tone(f,.18,i*.1)));
P.on('power',()=>[440,660,990].forEach((f,i)=>P.audio.tone(f,.2,i*.09)));
P.on('extra',()=>P.audio.tone(1320,.3,.1));
P.on('heal',()=>[660,880,1175].forEach((f,i)=>P.audio.tone(f,.3,i*.08)));
P.on('lance',()=>{P.audio.tone(1400,.18,0,'triangle');P.audio.tone(300,.4,.08,'sawtooth')});
P.on('sun',()=>{P.audio.tone(60,.7,0,'sawtooth');P.audio.tone(110,.5,.03,'square')});
P.on('freeze',()=>[1600,1200].forEach((f,i)=>P.audio.tone(f,.35,i*.06)));
P.on('style',()=>[880,1320].forEach((f,i)=>P.audio.tone(f,.16,i*.07,'triangle')));
P.on('detonate',()=>P.audio.tone(75,.4,0,'sawtooth'));
P.on('ice',()=>P.audio.tone(1800,.25));
P.on('shatter',()=>[2100,1500,1000].forEach((f,i)=>P.audio.tone(f,.12,i*.04,'triangle')));
P.on('coin',()=>[1500,1900].forEach((f,i)=>P.audio.tone(f,.15,i*.06)));
P.on('coinEnd',k=>P.audio.tone(k.win?1320:180,.35));
P.on('finale',()=>P.audio.tone(1046,.9,0,'triangle'));
P.on('volley',()=>P.audio.tone(120+Math.random()*40,.16,0,'square'));
P.on('verdict',g=>(g.verdict.won?[392,523,659,784,1047]:[196,165,131]).forEach((f,i)=>P.audio.tone(f,.35,i*.12,g.verdict.won?'triangle':'sawtooth')));
P.on('party',()=>[523,659,784].forEach((f,i)=>P.audio.tone(f,.22,i*.1,'triangle')));
P.on('cup',(i,v)=>(v>=10000?[523,659,784,1047,1319]:v>=5000?[523,659,784]:[440,554]).forEach((f,i)=>P.audio.tone(f,.28,i*.09,'triangle')));
P.on('charge',()=>P.audio.tone(1500,.12,0,'square'));
P.on('bolt',()=>{P.audio.tone(90,.5,0,'sawtooth');[2200,1500,900].forEach((f,i)=>P.audio.tone(f,.1,i*.04,'square'))});
P.on('cushion',()=>{P.audio.tone(180,.3);P.audio.tone(360,.25,.08)});
P.on('port',()=>[700,1400].forEach((f,i)=>P.audio.tone(f,.18,i*.07)));
P.on('grab',()=>P.audio.tone(130,.3,0,'sawtooth'));
P.on('hurl',()=>P.audio.tone(420,.25,0,'triangle'));

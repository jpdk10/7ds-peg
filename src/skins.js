// Skin del cannone, della pallina e del cesto: solo aspetto, misure sempre uguali (cannone 44x67, cesto 96x32, pallina raggio r)
P.skins=(()=>{
  let c,T=0;const INK='#2a1408',TAU=Math.PI*2,S=Math.sin,C=Math.cos;
  const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(s.length>1?i/(s.length-1):0,q));return g};
  const rg=(x,y,r0,r,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
  const disc=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()};
  const poly=p=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()};
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const fs=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||3;c.stroke()}};
  const line=(p,s,w)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=s;c.lineWidth=w;c.stroke()};
  const gold=(x0,y0,x1,y1)=>lg(x0,y0,x1,y1,'#fff0a8','#f2b93b','#c98a22','#9a5b12');
  const glint=(x,y,r,a)=>{if(a<=0)return;c.save();c.globalAlpha=Math.min(1,a);c.translate(x,y);c.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.2:r,b=i*Math.PI/4;c.lineTo(C(b)*q,S(b)*q)}c.closePath();c.fillStyle='#fffbe0';c.fill();c.restore()};
  // Lingua di fuoco con la base in (x,y), alta h, che punta verso l'alto dello spazio corrente
  const flame=(x,y,w,h,k,al=1)=>{const f=h*(.82+.18*S(T*9+k*2.1)),d=w*.35*S(T*6+k*1.7);c.save();c.globalAlpha*=al;for(const[q,col]of[[1,'#ff4a12'],[.66,'#ff9a1f'],[.34,'#fff0a0']]){c.beginPath();c.moveTo(x-w/2*q,y);c.bezierCurveTo(x-w*.62*q,y-f*.45*q,x+d*q-w*.1,y-f*.6*q,x+d*q,y-f*q);c.bezierCurveTo(x+d*q+w*.1,y-f*.6*q,x+w*.62*q,y-f*.45*q,x+w/2*q,y);c.closePath();c.fillStyle=col;c.fill()}c.restore()};
  const flake=(x,y,r,a,al)=>{c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(a);c.strokeStyle='#f2fbff';c.lineWidth=Math.max(1,r*.2);c.lineCap='round';for(let i=0;i<6;i++){c.rotate(TAU/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,r);c.moveTo(0,r*.6);c.lineTo(r*.28,r*.86);c.moveTo(0,r*.6);c.lineTo(-r*.28,r*.86);c.stroke()}c.restore()};

  // Oro lucido: riflessi netti, chiari e scuri alternati come sul metallo vero
  const metal=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);[[0,'#5a3705'],[.12,'#b67c14'],[.27,'#ffe9a0'],[.36,'#fffdf0'],[.45,'#e8b63a'],[.62,'#8f5d0c'],[.78,'#d9a02a'],[.9,'#ffe08a'],[1,'#6b4408']].forEach(q=>g.addColorStop(...q));return g};
  const bolt=(x,y,h,col,w)=>{poly([[x+h*.1,y-h/2],[x-h*.26,y+h*.08],[x-h*.02,y+h*.08],[x-h*.12,y+h/2],[x+h*.28,y-h*.1],[x+h*.04,y-h*.1]]);fs(col,INK,w||1.6)};
  const arcz=(x0,y0,x1,y1,k,col,w)=>{const p=[[x0,y0]],n=5;for(let i=1;i<n;i++)p.push([x0+(x1-x0)*i/n+S(Math.floor(T*14)*7.3+i*4.1+k)*4,y0+(y1-y0)*i/n+C(Math.floor(T*14)*5.7+i*2.9+k)*4]);p.push([x1,y1]);line(p,col,w)};
  const petal=(x,y,r,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(r*.9,-r*.5,r*.6,r*.8,0,r);c.bezierCurveTo(-r*.6,r*.8,-r*.9,-r*.5,0,-r);c.fillStyle=col;c.fill();c.restore()};
  const WIS=['#7a3fc0','#a064e0','#c79af5','#ecd8ff'];
  // Grappolo di glicine appeso in (x,y), lungo h
  const wis=(x,y,h,w,k)=>{c.save();c.translate(x,y);c.rotate(S(T*1.6+k)*.09);const n=Math.round(h/2.6);for(let i=0;i<n;i++){const q=i/n,W=w*(1-q)*(.75+.25*S(q*5));for(const d of[-1,0,1])petal(d*W/2+S(i*2.3+d)*.8,q*h,2.5-q*.9,d*.6+i,WIS[(i+d+5)%4])}c.restore()};
  const curl=(x,y,r,a,col,w)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-r*2.1,r);c.bezierCurveTo(-r*.6,r*1.15,r,r*.8,r,0);c.arc(0,0,r,0,-TAU*.62,true);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();c.restore()};

  // Cannoni: il perno è in (0,0), la bocca guarda in basso
  const cannon={
    classic(){rr(-17,0,34,62,7);fs(gold(-17,0,17,0),INK,4);rr(-22,50,44,17,6);fs(gold(-22,0,22,0),INK,4)},
    fire(){
      c.save();c.rotate(Math.PI);for(let i=0;i<4;i++)flame(-15+i*10,-64,12,20+(i%2)*7,i,.95);c.restore();
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#6b2a1c','#3a1512','#1c0a0b'),INK,4);
      c.save();rr(-15,2,30,58,5);c.clip();const p=.65+.35*S(T*4);c.shadowColor='#ff5a12';c.shadowBlur=9*p;
      for(const q of[[[-17,8],[-6,16],[-9,26],[3,34],[-2,48]],[[17,4],[8,14],[12,24],[3,34]],[[12,24],[17,30]],[[-9,26],[-17,34]]])line(q,`rgba(255,${120+70*p|0},40,1)`,2.6);c.restore();
      rr(-22,48,44,19,6);fs(lg(0,48,0,67,'#5a2018','#ff6a1a','#ffd25a'),INK,4);for(const x of[-13,0,13]){c.beginPath();c.arc(x,54,2.4,0,TAU);fs('#ffcf6a')}},
    ice(){
      poly([[-13,0],[13,0],[18,14],[15,60],[-15,60],[-18,14]]);fs(lg(-18,0,18,0,'#f4fdff','#9adcf7','#4aa3dc','#2a6fb8'),'#123a66',4);
      c.save();poly([[-13,0],[13,0],[18,14],[15,60],[-15,60],[-18,14]]);c.clip();poly([[-8,-2],[2,-2],[-3,62],[-11,62]]);fs('#ffffff8c');poly([[8,0],[13,0],[10,62],[6,62]]);fs('#ffffff3d');line([[-18,14],[-4,24],[18,14]],'#ffffff9c',1.6);line([[-16,40],[4,32],[16,42]],'#ffffff80',1.6);c.restore();
      poly([[-23,49],[23,49],[23,60],[19,61],[16,72],[11,61],[6,61],[2,70],[-3,61],[-8,61],[-12,74],[-17,61],[-23,60]]);fs(lg(0,48,0,72,'#ffffff','#bfeaff','#5db4e6'),'#123a66',3.4);
      line([[-18,53.5],[14,53.5]],'#ffffffd0',2.4);flake(0,28,8.5,T*.5,.95)},
    gold(){
      rr(-17,0,34,62,7);fs(metal(-17,0,17,0),INK,4);
      c.save();rr(-15,2,30,58,5);c.clip();c.strokeStyle='#6b4408';c.lineWidth=1.7;for(const d of[-1,1]){c.beginPath();c.arc(d*5.4,22,4.6,0,TAU*.72);c.stroke();c.beginPath();c.arc(d*5.4,31.5,3.4,TAU*.28,TAU);c.stroke()}c.restore();
      for(const y of[8,40]){rr(-19.5,y,39,7,3);fs(metal(-20,0,20,0),INK,2.4)}
      rr(-23,49,46,18,6);fs(metal(-23,0,23,0),INK,4);
      for(const[x,a,b]of[[-13,'#ff8fa3','#a30d28'],[0,'#a9f0ff','#0f63b0'],[13,'#ff8fa3','#a30d28']]){c.beginPath();c.ellipse(x,58,3.8,4.6,0,0,TAU);fs(rg(x-1,56,0,5,'#fff',a,b),INK,1.6)}
      const k=T*.7%1;glint(-15+30*k,8+44*k,9,S(k*Math.PI)*1.3)},
    wind(){
      for(const d of[-1,1])for(let i=0;i<3;i++){c.save();c.translate(d*15,12+i*11);c.rotate(d*(-.95+i*.12+S(T*3+i*.6)*.07));c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(d*13,-8+i,d*(20-i*3),0);c.quadraticCurveTo(d*11,5,0,5);c.closePath();fs(lg(0,-5,0,5,'#ffffff','#bfeee4'),'#1c5a58',2);c.restore()}
      rr(-17,0,34,62,9);fs(lg(-17,0,17,0,'#f3fffb','#a8ebdd','#58bfb4','#2c8a88'),'#17504f',4);
      c.save();rr(-15,2,30,58,7);c.clip();const o=T*9%30;for(let i=-1;i<4;i++)curl(3,i*30+o-6,6,.15,'#ffffffd8',2.6);c.restore();
      rr(-22,49,44,18,8);fs(lg(0,48,0,67,'#ffffff','#bdf0e6','#66c9bd'),'#17504f',4);line([[-13,58],[13,58]],'#ffffffd0',2.4)},
    bolt(){
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#5a6bb8','#2c3878','#141a45'),'#0a0d28',4);
      for(const y of[7,14,42]){rr(-19.5,y,39,4.6,2.3);fs(lg(-19,0,19,0,'#ffe98a','#f0b81a','#9a6a08'),'#0a0d28',1.8)}
      c.save();c.shadowColor='#ffe45c';c.shadowBlur=8+5*S(T*11);bolt(0,30,24,'#ffe94a',1.4);c.restore();
      rr(-22,49,44,18,6);fs(lg(0,48,0,67,'#4a59a8','#1c2560'),'#0a0d28',4);rr(-18,54,36,8,4);fs(lg(-18,0,18,0,'#fff7b0','#ffe14a','#fff7b0'),'#0a0d28',1.6);
      arcz(-16,66,16,66,1,'#fff6a0',2.2);if(S(T*17)>-.2)arcz(-19,14,-19,44,3,'#cfe2ff',1.6);if(S(T*13)<.3)arcz(19,14,19,44,6,'#cfe2ff',1.6)},
    dark(){
      for(const d of[-1,1])for(const[y,l]of[[12,9],[27,12],[42,9]]){poly([[d*15,y-5],[d*(17+l),y-7],[d*15,y+6]]);fs(lg(0,y-7,0,y+6,'#6d4a9c','#1d0f33'),'#0a0413',2)}
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#4b3270','#22123f','#0c0518'),'#0a0413',4);
      c.save();c.shadowColor='#b45cff';c.shadowBlur=7+4*S(T*3);const k='#d39bff';c.beginPath();c.arc(0,25,8.5,TAU*.16,TAU*.84);c.arc(4.2,25,6.6,TAU*.8,TAU*.2,true);c.closePath();c.fillStyle=k;c.fill();line([[-9,43],[0,38.5],[9,43]],k,2);line([[-9,9],[0,13],[9,9]],k,2);c.restore();
      poly([[-22,50],[-11,53],[0,49],[11,53],[22,50],[22,63],[17,68],[-17,68],[-22,63]]);fs(lg(0,48,0,68,'#5b3a8c','#1a0b30'),'#0a0413',4);rr(-15,57,30,6,3);fs('#c07bff','#0a0413',1.4);
      for(let i=0;i<4;i++){const q=(T*.6+i/4)%1;disc(-13+i*8.6+S(T*2+i)*2,70+q*12,3.4*(1-q),`rgba(120,60,190,${.7*(1-q)})`)}},
    tennis(){
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#5fbf7a','#2a8a4c','#12532c'),INK,4);
      c.save();rr(-15,2,30,58,5);c.clip();const w='#ffffffe6';line([[-9,0],[-9,62]],w,2);line([[9,0],[9,62]],w,2);line([[-9,18],[9,18]],w,2);line([[-9,38],[9,38]],w,2);line([[0,18],[0,38]],w,2);c.restore();
      rr(-22,49,44,18,8);fs(lg(-22,0,22,0,'#ff8a7a','#d8323a','#8a1420'),INK,4);rr(-16,53.5,32,9,4.5);fs('#143a24',INK,1.4);c.save();rr(-16,53.5,32,9,4.5);c.clip();for(let i=-16;i<18;i+=4)line([[i,52],[i,64]],'#f4f7ff',1);for(const y of[56,59.5])line([[-17,y],[17,y]],'#f4f7ff',1);c.restore()},
    wisteria(){
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#8a4a86','#542558','#2a0f34'),'#1b0822',4);
      c.save();rr(-15,2,30,58,5);c.clip();disc(5,24,10,rg(3,21,1,11,'#ffffff','#fbeefd','#e3c6ee'));disc(7.5,25,2,'#cfaede');disc(2,28,1.4,'#cfaede');line([[-17,38],[-6,33],[4,35],[17,29]],'#2a0f34',3);wis(-10,-1,27,8,1);wis(12,-2,15,6,3);wis(-1,35,13,6,5);c.restore();
      for(const y of[6,44]){rr(-19,y,38,4.6,2.3);fs(gold(-19,0,19,0),'#1b0822',1.8)}
      rr(-22,49,44,18,6);fs(lg(0,48,0,67,'#9b5aa8','#4a1f55'),'#1b0822',4);rr(-22,55.5,44,5,1);fs(gold(-22,0,22,0),'#1b0822',1.4);
      for(let i=0;i<4;i++){const q=(T*.35+i/4)%1;c.globalAlpha=S(q*Math.PI);petal(-14+i*9.4+S(T*2+i*2)*4,66+q*15,2.8,T*2+i,WIS[1+i%3]);c.globalAlpha=1}},
    ballgame(){
      rr(-17,0,34,62,7);fs(lg(-17,0,17,0,'#f0a060','#cf6a28','#8a3c10'),INK,4);
      c.save();rr(-15,2,30,58,5);c.clip();line([[0,0],[0,62]],'#24110a',2.4);for(const d of[-1,1]){c.beginPath();c.arc(d*24,25,17,0,TAU);c.strokeStyle='#24110a';c.lineWidth=2.4;c.stroke()}line([[-17,25],[17,25]],'#24110a',2.4);c.fillStyle='#00000024';for(let y=4;y<60;y+=5)for(let x=-14;x<16;x+=5)c.fillRect(x+(y%2)*2,y,1.2,1.2);c.restore();
      rr(-22,49,44,18,6);fs(lg(-22,0,22,0,'#ffffff','#e9edf6','#a9b3c9'),INK,4);rr(-22,55,44,6,1);fs('#d8232f',INK,1.6)}
  };

  // Cesti: x al centro, bordo in alto a y=0, fondo a y=32
  const trap=(a,b,y0,y1)=>poly([[-a,y0],[a,y0],[b,y1],[-b,y1]]),mouth=()=>{rr(-41,2.5,82,4.5,2);fs('#1a0a08')};
  const basket={
    classic(){trap(43,36,7,32);fs(lg(0,6,0,32,'#c2283a','#5e0d1c'),INK,2);for(const d of[-22,0,22])line([[d*1.05,10],[d*.9,31]],'#ffd57a88',2);rr(-48,0,96,10,5);fs(gold(0,0,0,10),INK,2);mouth()},
    fire(){
      trap(43,36,7,32);fs(lg(0,6,0,32,'#4a1c16','#1a090a'),INK,2);c.save();trap(42,35,8,31);c.clip();c.fillStyle=lg(0,14,0,32,'#ff5a1200','#ff7a1a','#ffd25a');c.fillRect(-45,8,90,24);for(let i=0;i<8;i++)flame(-35+i*10,33,12,17+(i%3)*4,i,.95);c.restore();
      for(const d of[-26,-9,9,26])line([[d*1.05,9],[d*.88,31]],'#1a090a',3.4);rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ffd25a','#ff6a1a','#7a1c0c'),INK,2);mouth()},
    ice(){
      poly([[-43,7],[43,7],[37,24],[33,31],[28,24],[22,32],[15,24],[8,31],[0,25],[-8,32],[-15,24],[-22,31],[-29,24],[-34,32],[-38,24]]);fs(lg(0,6,0,32,'#e2f8ff','#7cc9f0','#3a86c9'),'#123a66',2);
      c.save();c.globalAlpha=.75;poly([[-34,9],[-24,9],[-28,22],[-34,22]]);fs('#ffffffb0');poly([[8,9],[13,9],[10,22],[6,22]]);fs('#ffffff90');c.restore();flake(-2,16,5.5,T*.4,.95);flake(26,15,4,-T*.4,.8);
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ffffff','#bfeaff','#6bbce8'),'#123a66',2);rr(-41,2.5,82,4.5,2);fs('#0d2c50')},
    gold(){
      trap(43,36,7,32);fs(metal(-43,0,43,0),INK,2);for(const d of[-22,22]){line([[d*1.05,10],[d*.9,31]],'#5a3705',3.4);line([[d*1.05,10],[d*.9,31]],'#ffe9a0',1.2)}
      for(const[x,a,b]of[[-33,'#a9f0ff','#0f63b0'],[0,'#ff8fa3','#a30d28'],[33,'#a9f0ff','#0f63b0']]){c.beginPath();c.ellipse(x*.97,20,x?4:6,x?5:6,0,0,TAU);fs(rg(x*.97-1,18,0,7,'#fff',a,b),INK,1.6)}
      rr(-48,0,96,10,5);fs(metal(-48,0,48,0),INK,2);mouth();const k=T*.55%1;glint(-44+88*k,3,8,S(k*Math.PI)*1.3)},
    wind(){
      c.beginPath();c.moveTo(-43,7);c.lineTo(43,7);c.quadraticCurveTo(43,22,34,25);c.quadraticCurveTo(28,34,18,29);c.quadraticCurveTo(8,35,0,30);c.quadraticCurveTo(-9,35,-18,29);c.quadraticCurveTo(-29,34,-34,25);c.quadraticCurveTo(-43,22,-43,7);c.closePath();fs(lg(0,6,0,33,'#ffffff','#c5f3ea','#6cc9be'),'#17504f',2);
      for(const[x,r,k]of[[-22,5,0],[4,6,1],[27,4.6,2]])curl(x+S(T*2+k)*2.4,18,r,0,'#2f9a94',2.4);
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ffffff','#a8ebdd','#3fa79f'),'#17504f',2);rr(-41,2.5,82,4.5,2);fs('#0d3736')},
    bolt(){
      trap(43,36,7,32);fs(lg(0,6,0,32,'#46559f','#151b48'),'#0a0d28',2);c.save();c.shadowColor='#ffe45c';c.shadowBlur=6+4*S(T*11);bolt(0,19.5,20,'#ffe94a',1.2);bolt(-25,19.5,14,'#ffd21f',1.2);bolt(25,19.5,14,'#ffd21f',1.2);c.restore();
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#fff3a0','#f5bf1c','#8f6208'),'#0a0d28',2);rr(-41,2.5,82,4.5,2);fs('#0a0d28');if(S(T*9)>0)arcz(-38,4.6,38,4.6,2,'#dcebff',1.4)},
    dark(){
      poly([[-43,7],[43,7],[38,22],[42,31],[28,27],[14,32],[0,28],[-14,32],[-28,27],[-42,31],[-38,22]]);fs(lg(0,6,0,32,'#4b3270','#0f0620'),'#0a0413',2);
      c.save();c.shadowColor='#b45cff';c.shadowBlur=6+4*S(T*3);for(const d of[-1,1]){poly([[d*7,15],[d*22,12.5],[d*18,20],[d*9,20.5]]);fs('#d39bff')}c.restore();
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ead2ff','#b07aea','#5b3390'),'#0a0413',2);rr(-41,2.5,82,4.5,2);fs('#05020a');for(let i=0;i<5;i++){const q=(T*.5+i/5)%1;disc(-34+i*17+S(T*2+i)*3,4-q*12,3*(1-q),`rgba(130,70,200,${.55*(1-q)})`)}},
    tennis(){
      trap(43,36,7,32);fs('#12532cb0',INK,2);c.save();trap(42,35.4,7,31.4);c.clip();for(let i=-44;i<46;i+=6)line([[i,6],[i*.84,33]],'#eef6ee',1.3);for(const y of[13,19,25])line([[-44,y],[44,y]],'#eef6ee',1.3);c.restore();line([[-36,31],[36,31]],'#fff',2.6);
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ffffff','#f2f5fb','#b9c3d6'),INK,2);mouth()},
    wisteria(){
      trap(43,36,7,32);fs(lg(0,6,0,32,'#e0bd82','#9a6a35'),'#3a1c10',2);c.save();trap(42,35.2,7,31.2);c.clip();for(let y=0;y<4;y++)for(let i=-6;i<7;i++){rr(i*8+(y%2?4:0)-3.4,9+y*6,6.8,4.6,1.6);fs((i+y)%2?'#caa063':'#efd6a4','#7a4a22',.8)}c.restore();
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#9b5aa8','#5c2b66','#2a0f34'),'#1b0822',2);mouth();for(const[x,h,w,k]of[[-39,19,8,0],[-29,12,6,2],[38,20,8,4],[28,13,6,1],[-2,9,6,3]])wis(x,8,h,w,k)},
    ballgame(){
      c.save();c.lineCap='round';for(let p=0;p<2;p++){const s=p?'#ffffff':INK,w=p?2.2:4.4;for(let i=0;i<=8;i++){const a=-42+i*10.5,q=k=>1-.24*k,b=(i%2?1:-1)*5;c.beginPath();c.moveTo(a,8);c.quadraticCurveTo((a+b)*q(.5),20,Math.max(-34,Math.min(34,(a-b*.4)*q(1))),32);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
        for(const[y,h]of[[15,39],[23,36.5],[31,33.5]]){c.beginPath();for(let i=0;i<=8;i++){const x=-h+i*h/4;i?c.quadraticCurveTo(x-h/8,y+3.4,x,y):c.moveTo(x,y)}c.strokeStyle=s;c.lineWidth=w*.85;c.stroke()}}c.restore();
      rr(-48,0,96,10,5);fs(lg(0,0,0,10,'#ff9a5a','#e2481a','#8f220a'),INK,2);mouth()}
  };

  // Palline: tr = posizioni passate, la più recente per ultima
  
  const ring=(x,y,r)=>{disc(x,y,r+3,'#ffffff30');c.beginPath();c.arc(x,y,r+.6,0,TAU);c.strokeStyle='#fff';c.lineWidth=Math.max(1.4,r*.14);c.stroke()};
  const tail=(tr,f)=>tr.forEach((p,i)=>f(p[0],p[1],(i+1)/tr.length,i));let std;
  const ball={
    classic(x,y,r,tr){tail(tr,(a,b,k)=>disc(a,b,r*.7*k,`rgba(255,255,255,${.13*k})`));disc(x,y,r+2.5,'#ffffff55');if(std.width)c.drawImage(std,x-r,y-r,r*2,r*2)},
    fire(x,y,r,tr){tail(tr,(a,b,k,i)=>{c.globalAlpha=.55*k;disc(a+S(i*3+T*9)*r*.15,b,r*(.25+.75*k),k>.75?'#ffd25a':k>.45?'#ff8a1f':'#e23a10');c.globalAlpha=1});disc(x,y,r*1.5,rg(x,y,r*.6,r*1.5,'#ff9a1fcc','#ff5a1200'));disc(x,y,r,rg(x-r*.3,y-r*.35,0,r*1.5,'#7a2a1a','#2c0e0c','#120606'));
      c.save();c.beginPath();c.arc(x,y,r*.95,0,TAU);c.clip();c.translate(x,y);c.rotate(T*2.2);for(const q of[[[-1,-.3],[-.35,-.1],[-.1,.4],[.3,1]],[[-.35,-.1],[.15,-.45],[.2,-1]],[[-.1,.4],[.5,.2],[1,.35]]])line(q.map(p=>[p[0]*r,p[1]*r]),'#ffb13d',r*.17);c.restore();c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle='#ffe08a';c.lineWidth=Math.max(1.4,r*.13);c.stroke()},
    ice(x,y,r,tr){tail(tr,(a,b,k,i)=>{if(i%3===0)flake(a+S(i*5)*r*.6,b+C(i*7)*r*.5,r*.42*(.5+k*.5),i+T,.85*k)});ring(x,y,r);disc(x,y,r,rg(x-r*.35,y-r*.4,0,r*1.6,'#ffffff','#c9f0ff','#5fb6e8','#2467b0'));c.save();c.translate(x,y);c.rotate(T*1.4);line([[-r*.7,-r*.3],[0,r*.1],[r*.2,r*.8]],'#ffffffb0',r*.1);line([[0,r*.1],[r*.75,-r*.35]],'#ffffffb0',r*.1);c.restore();disc(x-r*.36,y-r*.42,r*.2,'#fff')},
    gold(x,y,r,tr){tail(tr,(a,b,k,i)=>{if(i%3===1)glint(a+S(i*4)*r*.7,b+C(i*6)*r*.6,r*.5*(.4+k*.6),k*(.6+.4*S(T*12+i)))});ring(x,y,r);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.translate(x,y);c.rotate(-.5);c.fillStyle=lg(0,-r,0,r,'#fffdf0','#ffe08a','#d9a02a','#5a3705','#9a6a12','#f2c65a','#ffe9a0');c.fillRect(-r,-r,r*2,r*2);c.restore();c.beginPath();c.arc(x,y,r*.66,0,TAU);c.strokeStyle='#5a370599';c.lineWidth=r*.09;c.stroke();disc(x,y,r,rg(x-r*.4,y-r*.45,0,r*1.45,'#ffffffb0','#ffffff00','#3a200060'));glint(x-r*.38,y-r*.42,r*.6,.95)},
    wind(x,y,r,tr){tail(tr,(a,b,k,i)=>{if(i%5===2)curl(a,b+S(i)*r*.4,r*.42*(.5+k*.5),S(i*3)*.5,`rgba(214,255,246,${.75*k})`,r*.13)});ring(x,y,r);disc(x,y,r,rg(x-r*.35,y-r*.4,0,r*1.6,'#ffffff','#c9f7ee','#62c7bb','#1f7d7a'));c.save();c.beginPath();c.arc(x,y,r*.95,0,TAU);c.clip();curl(x+r*.12,y,r*.46,T*3,'#ffffff',r*.17);curl(x-r*.1,y+r*.1,r*.8,T*3+2.4,'#ffffffa0',r*.12);c.restore()},
    bolt(x,y,r,tr){if(tr.length>8)for(let q=0;q<2;q++){const p=[];for(let i=0;i<tr.length;i+=3)p.push([tr[i][0]+S(i*9+Math.floor(T*16)*3+q*2)*r*.5,tr[i][1]+C(i*7+Math.floor(T*16)*5+q)*r*.5]);p.push([x,y]);line(p,q?'#fff8b0':'#ffd21f',r*(q?.12:.26))}disc(x,y,r*1.4,rg(x,y,r*.7,r*1.4,'#ffe45c90','#ffe45c00'));ring(x,y,r);disc(x,y,r,rg(x,y,0,r,'#4a5cc0','#232d78','#0e1238'));c.save();c.beginPath();c.arc(x,y,r*.96,0,TAU);c.clip();c.translate(x,y);c.rotate(S(T*5)*.12);bolt(0,0,r*1.75,'#ffe94a',r*.08);c.restore()},
    dark(x,y,r,tr){tail(tr,(a,b,k,i)=>disc(a+S(i*2+T*4)*r*.22,b+C(i*3)*r*.15,r*.85*k,`rgba(${70+60*k|0},${30+20*k|0},${120+70*k|0},${.34*k})`));disc(x,y,r*1.45,rg(x,y,r*.7,r*1.45,'#b45cffa0','#b45cff00'));c.beginPath();c.arc(x,y,r+.6,0,TAU);c.strokeStyle='#f0dcff';c.lineWidth=Math.max(1.6,r*.16);c.stroke();disc(x,y,r,rg(x,y,r*.35,r,'#05020a','#1d0d36','#6a35a8'));c.save();c.translate(x,y);c.rotate(T*2);c.lineCap='round';for(let i=0;i<3;i++){c.rotate(TAU/3);c.beginPath();c.arc(0,0,r*.66,0,1.3);c.strokeStyle='#c98bff';c.lineWidth=r*.13;c.stroke()}c.restore()},
    tennis(x,y,r,tr){tail(tr,(a,b,k)=>disc(a,b,r*.6*k,`rgba(240,255,170,${.14*k})`));ring(x,y,r);disc(x,y,r,rg(x-r*.35,y-r*.4,0,r*1.6,'#f8ffb0','#dcf03c','#a3b81a','#5f6e08'));c.save();c.beginPath();c.arc(x,y,r*.97,0,TAU);c.clip();c.translate(x,y);c.rotate(T*2.2);for(const d of[-1,1]){c.beginPath();c.arc(d*r*1.18,0,r*.86,0,TAU);c.strokeStyle='#ffffff';c.lineWidth=r*.2;c.stroke()}c.restore()},
    wisteria(x,y,r,tr){tail(tr,(a,b,k,i)=>{if(i%3===0){c.globalAlpha=.9*k;petal(a+S(i*5+T*2)*r*.6,b+C(i*7)*r*.6,r*.36*(.6+k*.4),i+T*3,WIS[1+i%3]);c.globalAlpha=1}});disc(x,y,r*1.4,rg(x,y,r*.8,r*1.4,'#e7c8ff80','#e7c8ff00'));ring(x,y,r);disc(x,y,r,rg(x-r*.35,y-r*.4,0,r*1.6,'#ffffff','#f7ecfc','#d6b8e8','#8a5cac'));c.save();c.translate(x,y);c.rotate(T*1.2);for(let i=0;i<5;i++){c.rotate(TAU/5);petal(0,-r*.42,r*.36,0,i%2?'#a064e0':'#8a4fd0')}disc(0,0,r*.17,'#ffe08a');c.restore()},
    ballgame(x,y,r,tr){tail(tr,(a,b,k)=>disc(a,b,r*.6*k,`rgba(255,240,220,${.12*k})`));ring(x,y,r);disc(x,y,r,rg(x-r*.35,y-r*.4,0,r*1.6,'#d98a4e','#a8541e','#5c280a'));c.save();c.beginPath();c.arc(x,y,r*.97,0,TAU);c.clip();c.translate(x,y);c.rotate(T*2.4);const k='#1c0c06',w=r*.15;line([[-r,0],[r,0]],k,w);line([[0,-r],[0,r]],k,w);for(const d of[-1,1]){c.beginPath();c.arc(d*r*1.25,0,r*.85,0,TAU);c.strokeStyle=k;c.lineWidth=w;c.stroke()}c.restore()}
  };
  // [id, nome, evento]: quelle con un evento stanno nella seconda pagina
  const list=[['classic','Classico'],['fire','Fuoco'],['ice','Ghiaccio'],['gold','Oro'],['wind','Vento'],['bolt','Fulmine'],['dark','Oscurità'],['ballgame','Basket'],['tennis','Tennis'],['wisteria','Glicini','Demon Slayer']],KEY='sds-peg-skin',parts={cannon,ball,basket};
  std=new Image();std.onload=()=>P.dirty=true;std.src='assets/ui/ball.png';
  const pick={cannon:'classic',ball:'classic',basket:'classic'};
  try{const o=JSON.parse(localStorage.getItem(KEY))||{};for(const k in pick)if(parts[k][o[k]])pick[k]=o[k]}catch(e){}
  const go=(x,f)=>{c=x;c.save();c.lineJoin='round';f();c.restore()};
  return{list,pick,name:id=>list.find(l=>l[0]===id)[1],
    // part: cannon, ball, basket oppure set per tutti e tre
    set(part,id){for(const k in pick)if(part==='set'||part===k)pick[k]=id;P.dirty=true;try{localStorage.setItem(KEY,JSON.stringify(pick))}catch(e){}},
    cannon(x,t,id=pick.cannon){T=t;go(x,cannon[id])},basket(x,t,id=pick.basket){T=t;go(x,basket[id])},
    ball(x,t,bx,by,r,tr=[],id=pick.ball){T=t;go(x,()=>ball[id](bx,by,r,tr))}}
})();

// Controlla che ogni blocchetto si possa colpire dal cannone anche se è rimasto da solo (restano in campo solo i ferri, che non si distruggono).
// Uso: node reach.js [gradi sopra l'orizzontale]. Senza numero usa il limite vero del gioco (aimUp in config.js)
const fs=require('fs'),vm=require('vm');process.chdir(__dirname);
const files=[...fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>/levels|config|physics|elements|shapes|skills|scoring|events|chaos|game/.test(f));
vm.runInNewContext('((Math,Set,Map,Number,Array,Object)=>{'+files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const C=P.cfg,up=ARG===undefined?C.aimUp:ARG*Math.PI/180,S=C.step;
// Tutti i blocchetti toccati prima del fondo, tirando con angolo a al tempo w del mondo. I bersagli non deviano la pallina: conta il primo contatto
function shot(g,a,w,left){
  const s=g.start,b={door:-1,hops:0,x:s.x,y:s.y,hx:0,hy:0,r:C.ballR,vx:Math.cos(a)*C.launchSpeed,vy:Math.sin(a)*C.launchSpeed};
  for(let i=1;i<1500&&b.y<C.H+10;i++){P.physics.move(b,S);g.push(b,w+i*S,S);g.hop(b);
    if(i%2===0)for(const e of g.solid)if(e.live)P.place(e,w+i*S);for(const e of g.solid)if(!e.off)P.physics.collide(b,e);
    for(const e of left){if(e.live)P.place(e,w+i*S);if(!e.off&&Math.hypot(e.x-b.x,e.y-b.y)<e.bound+b.r+2&&P.physics.distance(e,b.x,b.y)<b.r)left.delete(e)}
    if(!left.size)return}}
let tot=0;const bad=[];
function test(l,name){const g=new P.Game(l,'swap'),all=l.elements.map(P.createElement);g.solid=all.filter(e=>e.hp===Infinity&&!e.seal);const left=new Set(all.filter(e=>e.hp!==Infinity||e.seal));tot+=left.size;
  for(let k=0;k<(left.size&&[...left].some(e=>e.live)||g.solid.some(e=>e.live)?7:1)&&left.size;k++)for(let i=0;i<=360&&left.size;i++)shot(g,-up+(Math.PI+2*up)*i/360,k*1.37,left);
  if(left.size)bad.push([name,left.size,[...left].slice(0,6).map(e=>Math.round(e.x)+','+Math.round(e.y)).join(' ')])}
for(const l of P.levels)test(l,P.tag(l));for(let i=0;i<MAPS;i++){const l=P.chaos.level();l.elements=P.chaos.layout(i%6);test(l,'chaos'+i%6)}
console.log('limite',(up*180/Math.PI).toFixed(1)+'°','blocchetti',tot,'irraggiungibili',bad.reduce((a,b)=>a+b[1],0));for(const b of bad)console.log(' ',b.join('  '))
if(bad.length&&ARG===undefined)throw new Error('blocchetti irraggiungibili')})(Math,Set,Map,Number,Array,Object)`,{console,ARG:!process.argv[2]?undefined:+process.argv[2],MAPS:+process.argv[3]||12});

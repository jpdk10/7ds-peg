// Esegue menu, partita e disegno con un DOM finto, per trovare errori di runtime
let t=0,lv=2;const fs=require('fs'),vm=require('vm');let next;const h={};
const ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
const el={style:{},classList:{toggle(){},add(){},remove(){},contains:()=>false},hidden:true,getContext:()=>ctx,addEventListener:(n,f)=>h[n]=f,getBoundingClientRect:()=>({left:0,top:0,width:750,height:600}),querySelector:()=>({focus(){},setAttribute(){},dataset:{},style:{setProperty(){}},querySelector:()=>({})}),querySelectorAll:()=>[],setPointerCapture(){}};
el.createLinearGradient=0;ctx.measureText=()=>({width:10});ctx.createRadialGradient=ctx.createLinearGradient=()=>({addColorStop(){}});
const sb={Image:function(){this.width=150;this.height=200},window:{},performance,innerWidth:1440,innerHeight:810,document:{body:el,createElement:()=>el,getElementById:id=>/^(fire|speed|choice)$/.test(id)?{...el,setAttribute(){},addEventListener(){}}:el,addEventListener:(n,f)=>h['doc'+n]=f},addEventListener(){},requestAnimationFrame:f=>next=f};
const files=[...fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g)].map(m=>fs.readFileSync(m[1],'utf8')).join('\n');
vm.runInNewContext(files,sb);
for(const id of ['meliodas','zeldris','elizabeth-dea','diane-gigante','ban-snatch','meliodas-rage','meliodas-assalto','hendrickson','arthur','bartra','gowther-armor','ban','diane','king','gowther','merlin','escanor','elizabeth','hawk','gilthunder','howzer','guila','dreyfus','elaine','jericho','king-first','king-fairy','merlin-baby','escanor-base','griamore','guila-demon','percival','lancelot','melascula','derieri','tanjiro','zenitsu','inosuke','gon','killua','ichigo']){
h.docclick({target:{closest:()=>({blur(){},dataset:{act:'play:'+((lv+=7)%135)+':'+id}})}});
for(let shot=0;shot<12;shot++){const e={clientX:100+shot*50,clientY:400};h.pointerdown(e);h.pointerup(e);for(let i=0;i<900;i++)next(t+=16)}}
console.log('smoke ok')

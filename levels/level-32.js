P.levels.push({number:32,name:"Il serpente",arena:{start:{x:432,y:120}},balls:10,objective:{clear:['target']},random:{target:26,tough:6},
  elements:P.compose(s=>{
    // Un'unica fila lunghissima attraversa tutta l'arena e poi rientra dal fondo
    const q=[[70,190],[774,190],[774,248],[150,248],[150,306],[774,306],[774,364],[150,364],[150,422],[774,422],[774,480],[70,480]],L=[0];
    for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];L.push(L[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
    s.track(t=>{const d=t*L[q.length];let i=0;while(L[i+1]<d&&i<q.length-1)i++;const a=q[i],b=q[(i+1)%q.length],k=(d-L[i])/(L[i+1]-L[i]);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]},84,150)
  })});

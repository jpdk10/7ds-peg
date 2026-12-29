// Valori globali e bus eventi: i moduli futuri si agganciano con P.on(...)
const P = {
  cfg:{W:864,H:550,step:1/120,gravity:600,launchSpeed:520,maxSpeed:900,ballR:7,powerBalls:3,counterRadius:60,immortalTime:5,giantR:28,giantCrush:26,copyAngle:.16,lanceWidth:34,lanceSpeed:950,sunRadii:[125,170,210],sunDelay:.9,freezeTime:6,
    sniffR:115,sniffPull:1300,sniffMax:2,zigX:430,zigY:150,zigReach:16,zigTime:.27,curlRate:2.5,curlTime:1.5,cycloneR:26,detonateHits:5,detonateR:72,detonateMax:3,
    throwSpeed:560,throwChain:2,guideBounces:6,iceCount:10,iceTime:.7,iceR:48,
    // Regole: punti di un singolo tiro per le palline extra, premi dei tiri speciali, durata della moneta
    shotBalls:[2500,6000,12000],styleLong:300,styleBonus:{long:500,wall:400,last:600},coinTime:2.1,
    // Grande festa del regno: premi dei 7 calici, bordi delle 7 zone, premio per ogni pallina avanzata
    cups:[1000,2500,5000,10000,5000,2500,1000],cupEdges:[0,150,278,384,480,586,714,864],ballPrize:1000,floorY:505,wallBounce:.82,friction:.995,comboStep:5,sound:true,effects:true},
  levels:[], handlers:{},
  on(n,f){(this.handlers[n]||(this.handlers[n]=[])).push(f)},
  emit(n,a,b){const l=this.handlers[n];if(l)for(let i=0;i<l.length;i++)l[i](a,b)}
};

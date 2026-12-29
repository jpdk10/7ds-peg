// Valori globali e bus eventi: i moduli futuri si agganciano con P.on(...)
const P = {
  cfg:{W:864,H:550,step:1/120,gravity:600,launchSpeed:520,maxSpeed:900,ballR:7,powerBalls:3,counterRadius:60,immortalTime:5,giantR:28,giantCrush:26,copyAngle:.16,lanceWidth:34,lanceSpeed:950,sunRadii:[125,170,210],sunDelay:.9,freezeTime:6,
    sniffR:115,sniffPull:1300,sniffMax:2,pierceReach:5,chainGap:120,chainWidth:24,chainTime:.8,cushionMax:2,spearSpeed:560,spearTime:2.6,spearMax:3,portalR:30,portalPull:105,portalMax:8,portalBlast:62,daylightTime:60,daylightR:18,daylightBurn:.6,handZone:255,handMax:2,handHold:.5,
    // Boss: secondi fra una pallina avanzata e l'altra nel colpo finale
    bossTick:.28,
    // Regole: punti di un singolo tiro per le palline extra, premi dei tiri speciali, durata della moneta
    shotBalls:[2500,6000,12000],styleLong:300,styleBonus:{long:500,wall:400,last:600},coinTime:2.1,
    // Grande festa del regno: premi dei 7 calici, bordi delle 7 zone, premio per ogni pallina avanzata
    cups:[1000,2500,5000,10000,5000,2500,1000],cupEdges:[0,150,278,384,480,586,714,864],ballPrize:1000,floorY:505,wallBounce:.82,friction:.995,comboStep:5,sound:true,effects:true},
  levels:[], handlers:{},
  // Fasi da 12 livelli: il 13 è il primo della fase 2, quindi 2-1
  phase:l=>l.boss?l.boss.phase:Math.floor((l.number-1)/12)+1,stage:l=>l.boss?'Boss':(l.number-1)%12+1,tag:l=>P.phase(l)+'-'+P.stage(l),
  on(n,f){(this.handlers[n]||(this.handlers[n]=[])).push(f)},
  emit(n,a,b){const l=this.handlers[n];if(l)for(let i=0;i<l.length;i++)l[i](a,b)}
};

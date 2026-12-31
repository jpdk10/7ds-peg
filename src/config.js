// Valori globali e bus eventi: i moduli futuri si agganciano con P.on(...)
const P = {
  cfg:{W:864,H:550,step:1/120,gravity:600,launchSpeed:520,maxSpeed:900,ballR:7,powerBalls:3,counterRadius:60,immortalTime:5,giantR:28,giantCrush:26,copyAngle:.16,lanceWidth:34,lanceSpeed:950,sunRadii:[110,145,180],sunDelay:.9,freezeTime:6,
    sniffR:115,sniffPull:1300,sniffMax:2,pierceReach:5,chainGap:120,chainWidth:24,chainTime:.8,cushionMax:2,spearSpeed:560,spearTime:2.6,spearMax:3,portalR:35,portalPull:112,portalMax:10,portalBlast:62,daylightTime:60,daylightR:18,daylightBurn:.6,handZone:255,handMax:2,handHold:.5,
    curlRate:2.5,curlTime:1.5,cycloneR:26,detonateHits:5,detonateR:72,detonateMax:3,throwSpeed:560,throwChain:2,guideBounces:6,iceCount:10,iceTime:.7,iceR:48,
    // Zero Sign: velocità, durata e colpi della pallina fulminea; Demon Mark: durata, velocità, punti; Purge: arancioni trasformate a ogni lancio; Mind Control: scambi per tiro
    snatchSpeed:2600,snatchTime:2,snatchMax:30,rageTime:3.2,rageSpeed:520,rageBoost:2,purgeTargets:2,railX:34,railLow:440,shardMax:60,swapCount:2,bladeCuts:5,wingSpeed:1.35,
    // Vision: tiri provati al massimo, attesa minima e massima in secondi
    visionTries:110,visionMin:1.3,visionMax:2.4,
    // Infinity Chaos: durata, blocchetti in campo, arancioni, verdi e altri speciali; ogni quanto ne nasce uno; attesa per un nuovo verde; cambio di mappa;
    // calore del moltiplicatore per ogni arancione e quanto ne perde al secondo; premio del cestino; secondi di Elizabeth e loro massimo; durata del sole di Escanor base
    chaosTime:180,chaosPegs:66,chaosMix:{target:20,green:2,tough:3,explosive:2,special:1},chaosSpawn:.3,chaosGreen:12,chaosMap:45,chaosHeat:.04,chaosCool:.055,chaosCups:3,chaosBasket:500,chaosHeal:3,chaosHealMax:30,chaosSun:20,
    // Fortress: raggio della prigione, secondi, velocità minima dopo ogni rimbalzo sulla parete
    prisonR:120,prisonTime:4,prisonSpeed:520,
    // Zenitsu: secondi di sonno, velocità e larghezza dello scatto. Inosuke: raggio e deviazione massima (radianti) delle palline scheggiate.
    // Gon: raggio del sasso e del suo pugno, velocità e raggio della sfera d'aura. Killua: durata, velocità, passaggi da un lato all'altro
    napTime:.95,dashSpeed:3400,dashWidth:17,fangR:10.5,fangTwist:.62,fangTime:6,rockR:16,rockBlast:66,auraSpeed:720,auraR:74,zipTime:4.2,zipSpeed:780,zipMax:6,zipR:13,
    // Ichigo: secondi prima che la benda tiri, velocità e larghezza del ritorno
    clothTime:6,clothSpeed:950,clothWidth:15,
    // Percival: fantasmini, raggio di presa e secondi in mano. Lancelot: lunghezza, velocità e larghezza del percorso.
    // Melascula: pezzi del corpo, distanza e raggio. Derieri: colpi che liberano le sfere scure. Meliodas (assalto): taglio delle ali e salto
    spirits:5,spiritR:27,spiritHold:.36,pathMax:210,pathSpeed:560,pathWidth:12,snakeStart:3,snakeMax:12,snakeGap:15,snakeR:9.5,swarmMax:5,swarmSpeed:390,wingCut:9,wingLift:800,
    // Quanto il cannone può puntare sopra l'orizzontale (25°): sotto i 20° le sfere in alto ai lati diventano imprendibili, si controlla con reach.js
    aimUp:.44,
    // Diane (gigantessa): durata della martellata, raggio e velocità del masso. Zeldris: raggi e posti degli anelli, giri al secondo, attrazione del buco nero.
    // Elizabeth (dea): mezza larghezza del cestino con le ali
    smashTime:.42,rockSize:17,rockBlast:22,smashR:66,rockThrow:480,abyssRings:[58,99,141],abyssSpots:[7,12,17],abyssTurn:.028,abyssPull:360,abyssHold:.4,angelBasket:92,angelLift:600,angelGift:300,
    // Fasi 6-10. Funghi: spinta minima, che cala a ogni rimbalzo dello stesso tiro. Portali: raggio e passaggi per tiro
    bumpKick:430,bumpFade:.1,doorR:21,doorMax:8,
    // Boss: secondi fra una pallina avanzata e l'altra nel colpo finale
    bossTick:.28,
    // Regole: punti di un singolo tiro per le palline extra, premi dei tiri speciali, durata della moneta
    shotBalls:[2500,6000,12000],styleLong:300,styleBonus:{long:500,wall:400,last:600},coinTime:2.1,
    // Grande festa del regno: premi dei 7 calici, bordi delle 7 zone, premio per ogni pallina avanzata
    cups:[1000,2500,5000,10000,5000,2500,1000],cupEdges:[0,150,278,384,480,586,714,864],ballPrize:1000,floorY:505,wallBounce:.82,friction:.995,comboStep:5,sound:true,music:true,effects:true,fast:false},
  levels:[], handlers:{},
  // Fasi da 12 livelli: il 13 è il primo della fase 2, quindi 2-1. Dalla fase 6 i numeri partono da 201 (6-1), perché 101-110 sono dei boss
  nth:l=>l.number>200?l.number-140:l.number,
  phase:l=>l.event?l.event:l.boss?l.boss.phase:l.chaos?l.sky:Math.floor((P.nth(l)-1)/12)+1,stage:l=>l.boss?'Boss':l.event?l.stage:(P.nth(l)-1)%12+1,tag:l=>l.event?(!l.boss&&P.levels.some(q=>q.event===l.event&&q.act>1)?l.act+'-':'')+P.stage(l):P.phase(l)+'-'+P.stage(l),
  on(n,f){(this.handlers[n]||(this.handlers[n]=[])).push(f)},
  emit(n,a,b){if(this.mute)return;const l=this.handlers[n];if(l)for(let i=0;i<l.length;i++)l[i](a,b)}
};

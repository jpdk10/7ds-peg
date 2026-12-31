# Custom Peg Arcade
Avvio: apri `index.html` (oppure `python3 -m http.server`). Nessuna dipendenza né rete.
Test: `node test.js` (livelli, poteri e partite simulate) e `node smoke.js`. I valori dei poteri si regolano in `src/config.js`.

## Estensioni
- Nuovo elemento: voce in `P.types` (`src/elements.js`).
- Nuovo livello: copia un file in `levels/` e aggiungi il relativo `<script>` in `index.html`. Le forme (`ring`, `arcs`, `line`, `bars`, `path`) sono in `src/shapes.js`; `random` sparge arancioni e sfere speciali a caso.
- Nuovo personaggio: voce in `src/characters.js` con due ritratti tondi (normale e potere) e la sua `skill`, definita in `src/skills.js`.
- Abilità, temi: nuovo modulo che ascolta `P.on('launch'|'hit'|'destroy'|'clear'|'combo'|'win'|'lose', ...)`.
  Esempio: `P.on('launch', game => { game.score.boost = 2; });`

## Regole
- 3 tiri di potere per ogni verde, sommabili (Zero Sign ne dura 1: `balls` nella voce del potere). Il potere parte dal tiro successivo.
- Palline extra in base ai punti di un singolo tiro (`shotBalls`), dal cestino e con testa o croce dopo un tiro a vuoto.
- Tiri speciali sulle arancioni (`styleBonus`): lungo, di sponda, sul filo.
- Ultima arancione: rallentatore, zoom e scritta (`camera` in `src/main.js`), poi la grande festa del regno: 7 calici (`cups`), tutti al massimo se l'arena è vuota.
- Percorso: Gioca, livello, eroe. "Continua" porta al primo livello non ancora vinto (`P.records.next`). L'eroe preferito (`P.favorite`) è già selezionato e si cambia dal menu; tutti i livelli sono aperti.
- Ogni pallina avanzata vale `ballPrize` punti. Il record di ogni livello è salvato nel browser (`src/records.js`).

## Telefono
Si gioca in orizzontale: si trascina per mirare e si lancia con il pulsante; le ali di Meliodas si spostano trascinando il cannone lungo il bordo. Per provarlo, dalla cartella del gioco: `python3 -m http.server 8000`, poi dal telefono sulla stessa rete Wi-Fi apri `http://INDIRIZZO-DEL-COMPUTER:8000`.

## Fasi e livelli
120 livelli in 10 fasi (`P.phase`, `P.tag`). Dalla fase 6 `number` parte da 201 (6-1 = 201, 10-12 = 260), perché 101-110 sono riservati ai boss: `P.nth` dà il numero progressivo. Ogni fase dalla 6 in poi ha una regola sua:
- Fase 6: `type:'bumper'`, funghi che non si rompono e lanciano via la pallina (`bumpKick`, `bumpFade`).
- Fase 7: `doors:[[x1,y1,x2,y2]]` nel livello, coppie di portali (`doorR`, `doorMax` passaggi per tiro).
- Fase 8: `wells:[{x,y,r,f,period}]`, astri che attirano (`f` positivo) o respingono (negativo); con `period` si alternano. `f` deve restare sotto la gravità (600), così la pallina non resta mai ferma in aria.
- Fase 9: `seal:'a'` sigilla un blocchetto finché non si rompe la chiave `{type:'key',key:'a'}`. Tre colori: a, b, c. Una chiave può essere a sua volta sigillata.
- Fase 10: tutte insieme.

Difficoltà: `node gauge.js partite fasi` fa giocare ogni livello a un giocatore simulato con 10 eroi, forti e deboli. Le medie volute per fase sono circa 50, 42, 35, 29, 24, 20, 17, 14, 11, 9 % di vittorie: si regolano con `balls` e `random.target`. Dopo ogni livello nuovo o modificato: `node test.js` (sovrapposizioni) e `node reach.js` (tutto raggiungibile).
Oltre alle forme fisse ci sono `s.track` (sfere che scorrono su una curva chiusa), `move` con `phase` (onde), `spin` e `blink` (fantasmi). Le sfere `solid` non si distruggono e non servono per vincere.

## Boss
Un livello con `boss` (vedi `levels/level-boss-1.js`, `-2`, `-3`) si vince solo con tutte le arancioni E la vita del boss a zero. La vita (`hp`) scende di un punto per ogni punto fatto, compresi festa del regno e palline avanzate (`judge` in `src/game.js`). `view` è altezza e posizione della figura nella mappa, `color` il bordo della miniatura. Miniatura e barra della vita: `foe` in `src/render.js`.

Altre meccaniche: `pulse` (figure che si allargano e si stringono, fase 4) e `wind:{force,period}` nel livello (vento laterale, fase 5). Ogni fase ha il suo cielo: `assets/ui/background*.`, elencati in `SKY` di `src/main.js`.

## Velocità e poteri con scelta
- `x1`/`x2` in basso a destra (tasto X): raddoppia il tempo mentre la pallina vola, mai mentre si mira. La scelta resta salvata nel browser.
- Vision (`think`, `foretell`, `worth`, `confirm`, `refuse` in `src/game.js`): Bartra prova fino a `visionTries` lanci su copie della partita e propone il migliore (prima le arancioni, poi i punti). Mind Control (`choose`): scambia i tipi di due blocchetti. Le domande in fondo al campo sono in `choice` di `src/main.js`.
- `world` è il tempo dei blocchetti che si muovono, separato da `time`: con `calm` si ferma (Purge e Zero Sign) e poi riparte da dove era.

## Infinity Chaos
Partita a tempo (`chaosTime`), palline infinite. `src/chaos.js` compone mappe a caso: `big` sono gli schemi interi, `small` le figure da riquadro; `clean` toglie ciò che si toccherebbe. In `src/game.js`: `stir` fa sparire e rinascere i blocchetti, `reshuffle` cambia mappa ogni `chaosMap` secondi quando non c'è un potere attivo, `warm` alza il moltiplicatore a ogni arancione (poi si raffredda), `timeUp` porta alla grande festa. Tutti i valori sono in `src/config.js` e iniziano per `chaos`. Ogni eroe ha il suo record (`P.records.chaos`); il totale è la loro somma (`chaosTotal`).

## Stelle e stile degli eroi
In fondo a `src/characters.js`: `P.info` ha stile (`P.kinds`: offensivo, strategico, difensivo, imprevedibile) e stelle `[forza, livelli, boss, Infinity Chaos]`. Vengono da `node rating.js giri [poteri] [file.json]`, che fa giocare lo stesso giocatore simulato con ogni eroe; vanno ricalcolate se si cambia un potere. Per ogni modalità 0 è giocare senza potere e 1 è il terzo eroe migliore; soglie .12 .28 .58 .86. Forza = metà livelli, un quarto boss, un quarto Infinity Chaos.

## Poteri con regole particolari
- Percival (`spirits`): 5 fantasmini su tutto il campo, restano per 3 tiri; chi prende la pallina sparisce. Una sfera verde ne aggiunge 5 (massimo 10).
- Lancelot (`path`): percorso disegnato prima del lancio, lungo al massimo `pathMax`.
- Melascula (`snake`): il corpo parte da `snakeStart` pezzi e arriva a `snakeMax`; la coda colpisce, ogni tiro riparte corto.
- Derieri (`swarm`): 3 palline oscure a colpo, per i primi `swarmMax` colpi del tiro.
- Diane gigantessa (`hammer`): il primo blocchetto che si può rompere diventa un masso (`b.rock`, una pallina in più che non vale per il cestino).
- Zeldris (`abyss`): `e.lost` nasconde tutto tranne le arancioni, `e.orb` le fa girare; `over` rimette a posto. Un rilancio per tiro.
- Elizabeth dea (`angels`): tipo `angel`, duro nel tiro in cui nasce, si prende dal tiro dopo. `cupSize` allarga il cestino.
- Meliodas assalto (`wings`): attraversa tutto e taglia anche di lato (`wingCut`); una sola risalita dal fondo con le ali.

## Scelta dell'eroe
5 colonne che scorrono in verticale (`.roster`), con la barra `.bar` e la scheda dell'eroe sempre visibili. Il preferito è il primo della sua pagina. Eroi ed eventi sono due pagine affiancate dentro `.track`, che scorre in orizzontale seguendo il dito; `P.ui.page` la sposta con le frecce, `P.ui.turn` aggiorna il titolo. La schermata Skin usa lo stesso sistema.

## Blocchetti sempre raggiungibili
`node reach.js` prova, livello per livello e su mappe di Infinity Chaos, che ogni blocchetto si possa colpire anche se è rimasto da solo; dà errore se qualcuno è imprendibile. Va lanciato dopo ogni modifica a livelli, mappe, gravità o cannone.

## Eventi speciali

- `src/events.js`: elenco degli eventi. `phases` sono gli eroi delle fasi, in ordine; ogni fase ha 3 stage e un boss. Con più fasi l'eroe è fisso (`P.eventHero`), con una sola si sceglie chi si vuole.
- `levels/event-*.js`: livelli in ordine di fase. Numeri da 2001 (Demon Slayer), 2101 (Hunter x Hunter) e 2201 (Bleach), con `event`, `act` (fase), `stage` (4 è il boss), `level` (difficoltà scritta) e `sky` (sfondo). `greens` cambia il numero di sfere verdi (di solito 2): Inosuke ne ha 4 negli stage più duri.
- Fase nuova: un eroe in `phases` e i suoi 4 livelli in fondo al file dell'evento.
- La difficoltà è tarata sull'eroe della fase: circa 65, 50, 33 e 35% di vittorie simulate nella prima, un po' meno in quelle dopo.
- Gli sfondi degli stage sono disegni originali; le immagini dei personaggi sono quelle fornite dall'autore del gioco.
- Nella seconda pagina gli eroi restano nell'ordine di `src/characters.js`, evento per evento, non in ordine alfabetico.
- Eroi evento sempre giocabili: lo sblocco finendo l'evento è da fare insieme ai lucchetti. "Azzera record" non tocca eventi e Infinity Chaos.

## Skin

- `src/skins.js`: disegni di cannone, pallina e cesto (tutti originali), elenco `list` e scelta salvata (`P.skins.set(parte, id)`). Una skin nuova = una riga in `list` e una funzione con lo stesso id in `cannon`, `basket` e `ball`.
- Il terzo valore in `list` è l'evento: quelle skin vanno nella seconda pagina.
- Sono solo estetiche: misure uguali per tutte. Con un potere attivo la pallina torna quella del potere.

## Zefiro

Gattino mago, personaggio originale del gioco. È un modellino 3D disegnato dal vivo (WebGL2) in stile anime; senza WebGL2 semplicemente non compare.

- `src/zefiro.js`: disegno, movimenti e guardaroba. `FACE` sono gli umori del mezzo busto in partita, `BODY` quelli della figura intera; ogni voce è `[durata, funzione del tempo]`. `items` e `sets` sono i pezzi e i costumi pronti; la scelta è salvata in `sds-peg-zefiro`. Le quattro nuvolette sono in `cloud`.
- `src/zefiro-data.js`: forme già pronte, create con uno strumento a parte (non si modifica a mano). Si carica dopo il menu.
- `src/mascot.js`: dove sta e come reagisce. `RANK` è la precedenza degli umori, `feel(umore, secondi)` ne fa partire uno. Nelle schermate `P.puppet('menu')` crea il riquadro, la posizione è in fondo a `main.css`.
- Con gli Effetti spenti resta fermo a respirare: niente saluti, magie e sonnellini.
- Pagina Skin: `P.ui.skins` è la parte Strumenti, `P.ui.closet` quella di Zefiro.

## Musica

- `src/music.js`: quattro brani originali in `assets/musica` (menu, livelli, chaos, eventi). `vol` è il volume di ogni brano, `len` la durata esatta del ciclo in secondi. `step` (1-4) è il volume scelto dal giocatore con il pulsante a barre.
- Suonati con la libreria di strumenti FluidR3 GM (licenza in `assets/musica/LICENSE-fluidr3.txt`).

## Idee per il futuro
- Medaglie bronzo, argento e oro in Infinity Chaos, con soglie diverse per ogni eroe (da ricavare con `rating.js`).
- Classifica online: serve un servizio esterno, oggi i record restano sul dispositivo.
- (Dopo aver completato il cast) Livelli, eroi e skin da sbloccare, partendo da eroi da una stella; "Azzera record" non deve cancellare i progressi.
- Una versione alternativa e più forte di Diane; boss delle fasi 4 e 5.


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
- 3 tiri di potere per ogni verde, sommabili. Il potere parte dal tiro successivo.
- Palline extra in base ai punti di un singolo tiro (`shotBalls`), dal cestino e con testa o croce dopo un tiro a vuoto.
- Tiri speciali sulle arancioni (`styleBonus`): lungo, di sponda, sul filo.
- Ultima arancione: rallentatore, zoom e scritta (`camera` in `src/main.js`), poi la grande festa del regno: 7 calici (`cups`), tutti al massimo se l'arena è vuota.
- Ogni pallina avanzata vale `ballPrize` punti. Il record di ogni livello è salvato nel browser (`src/records.js`).

## Telefono
Si gioca in orizzontale: si trascina per mirare e si lancia con il pulsante. Per provarlo, dalla cartella del gioco: `python3 -m http.server 8000`, poi dal telefono sulla stessa rete Wi-Fi apri `http://INDIRIZZO-DEL-COMPUTER:8000`.

## Fasi e livelli
60 livelli in 5 fasi (`P.phase`, `P.tag`). Oltre alle forme fisse ci sono `s.track` (sfere che scorrono su una curva chiusa), `move` con `phase` (onde), `spin` e `blink` (fantasmi). Le sfere `solid` non si distruggono e non servono per vincere.

## Boss
Un livello con `boss` (vedi `levels/level-boss-1.js`) si vince solo con tutte le arancioni E la vita del boss a zero. La vita (`hp`) scende di un punto per ogni punto fatto, compresi festa del regno e palline avanzate (`judge` in `src/game.js`). Miniatura e barra della vita: `foe` in `src/render.js`.

Altre meccaniche: `pulse` (figure che si allargano e si stringono, fase 4) e `wind:{force,period}` nel livello (vento laterale, fase 5). Ogni fase ha il suo cielo: `assets/ui/background*.`, elencati in `SKY` di `src/main.js`.

# Zero Esclusioni · sito, versione bianco

Sito statico in Astro per ASD Zero Esclusioni: associazione sportiva dilettantistica di beach volley e green volley a Cernusco sul Naviglio (Milano est). Le iscrizioni ai tornei passano dall'app Dink.

## Struttura
- `src/pages/index.astro`: la pagina, che mette in fila i componenti. L'ordine delle sezioni conta: il pallone segue gli elementi `data-anchor` nell'ordine del DOM.
- `src/components/`: un file per sezione, più `Sprite` (SVG), `Header`, `Footer` e `Ball`.
- `src/layouts/Base.astro`: head, meta e font.
- `src/data/`: contenuti da aggiornare. `team.ts` (soci), `tornei.ts` (tornei), `site.ts` (titolo, descrizione, link).
- `src/styles/global.css`: tutto lo stile. I token sono in `:root` in cima al file.
- `src/scripts/main.js`: animazioni e interazioni. Rispetta `prefers-reduced-motion`.
- `src/assets/team/`: foto ritagliate dei soci (cristian, giammarco, davide, giorgio, sara, mora). Mancano Giulio e Silvia. Non vanno in `public/`: così finiscono online solo quelle usate.
- `mockup/instagram-mockup.html`: esempio di profilo Instagram, illustrativo e indipendente dal sito.
- `originale/`: versione HTML di partenza, solo come riferimento. Si può eliminare.

## Comandi
Serve Node 22.23.4 o successivo.
```
npm install
npm run dev      # sviluppo, http://localhost:4321
npm run build    # controllo dei tipi e sito finale in dist/
npm run preview  # anteprima di dist/
```

## Sistema visivo
- Logo originale in vettoriale in `src/components/Sprite.astro`: `#zm` (simbolo), `#zw` (scritta). Su fondo viola la parte viola diventa bianca con `--logo-p:#fff`.
- Layout da bordo a bordo: nessuna larghezza massima, un solo margine (`--edge`). Pannelli e card toccano i bordi dello schermo.
- Fondo bianco. Solo i colori del logo: viola scuro #2B1150 (testo), viola #52268A (azioni principali), giallo #F2BC3E (azioni secondarie). Il bianco serve solo come fondo.
- Caratteri: Anybody (variabile, asse wdth) per i titoli, Albert Sans per il testo, da Google Fonts.
- Il pallone è disegnato in SVG con i colori del logo (simbolo `#ball` nello sprite in `src/components/Sprite.astro`).

## Regole sui contenuti
- Solo dati reali: Green Volley Cup 2027 a Cernusco sul Naviglio, 4vs4 misto, 16 squadre, Vibe Fest (Local Food Village, Green Vibe Stage). Non inventare risultati, sponsor, date, numero di soci o follower.
- Le iscrizioni sono "in arrivo": non scrivere che sono aperte.
- Non dichiarare il patrocinio del Comune. Non pubblicare budget, quote, sponsor o dati del legale rappresentante.
- Nessun marchio di terzi disegnato: Dink e Instagram si nominano solo come testo.
- Le foto dei soci sono reali: restano nel progetto e non vanno caricate su servizi esterni senza il consenso dei soci.

## Da fare
- Mettere le foto dei soci in `src/data/team.ts` (vedi il commento nel file) e aggiungere quelle di Giulio e Silvia.
- Confermare la grafia "Giammarco" o "Gianmarco".
- Inserire i link veri in `src/data/site.ts`: Dink, il nome del profilo Instagram.

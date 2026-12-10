# Zero Esclusioni · sito, versione bianco

Sito statico in Astro per ASD Zero Esclusioni: associazione sportiva dilettantistica di beach volley e green volley a Cernusco sul Naviglio (Milano est). Le iscrizioni ai tornei passano dall'app Dink.

## Struttura
- `src/pages/index.astro`: la pagina, che mette in fila i componenti. L'ordine delle sezioni conta: il pallone segue gli elementi `data-anchor` nell'ordine del DOM.
- `src/components/`: un file per sezione, più `Sprite` (SVG), `Header`, `Footer` e `Ball`.
- `src/layouts/Base.astro`: head, meta e font.
- `src/data/`: contenuti da aggiornare. `team.ts` (soci), `tornei.ts` (tornei), `site.ts` (titolo, descrizione, link).
- `src/styles/global.css`: tutto lo stile. I token sono in `:root` in cima al file.
- `src/scripts/main.js`: animazioni e interazioni. Rispetta `prefers-reduced-motion`.
- `src/assets/team/`: foto ritagliate dei soci (cristian, giammarco, davide, giorgio, sara, mora). Online: `cristian-campo-2`, `giulio-campo`, `giammarco-campo-2`, `davide-campo-2`, `giorgio-campo`, `mora-campo` (Andrea), `sara-campo-2` e `silvia-panchina`. Non vanno in `public/`: così finiscono online solo quelle usate.
- `brand/brand-guidelines.pdf`: brand guidelines (logo, colori, caratteri, componenti, esempi di post). Si rigenera con `python3 brand/build.py` (serve Google Chrome) dopo aver cambiato colori o caratteri.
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
- Caratteri: Bowlby One (`--caps`) per i titoli grandi in maiuscolo, Rubik (`--display`) per titoli e sottotitoli in minuscolo, Albert Sans per il testo, serviti dal sito con i pacchetti @fontsource (nessuna richiesta a Google). La pagina `/cookie` dice che il sito non usa cookie: se si aggiungono statistiche o servizi esterni va aggiornata e serve un banner.
- Il pallone è disegnato in SVG con i colori del logo (simbolo `#ball` nello sprite in `src/components/Sprite.astro`).

## Regole sui contenuti
- Solo dati reali: Green Volley Cup 2027 a Cernusco sul Naviglio, 4vs4 misto, 16 squadre, Vibe Fest (Local Food Village, Green Vibe Stage). Non inventare risultati, sponsor, date, numero di soci o follower.
- Le iscrizioni sono "in arrivo": non scrivere che sono aperte.
- Non dichiarare il patrocinio del Comune. Non pubblicare budget, quote, sponsor o dati del legale rappresentante.
- Nessun marchio di terzi disegnato: Dink e Instagram si nominano solo come testo.
- Le foto dei soci sono reali: restano nel progetto e non vanno caricate su servizi esterni senza il consenso dei soci.

## Da fare
- Mettere le foto degli altri soci in `src/data/team.ts` (vedi il commento nel file).
- Inserire i link veri in `src/data/site.ts`: Dink, il nome del profilo Instagram.

### SEO (rimandato: farlo solo su richiesta)
Nel codice:
- [ ] H1: nel testo si legge «ZER ESCLUSIONI» perché la O è il pallone. Mettere il nome intero senza cambiare la grafica.
- [ ] Meta description: accorciarla a circa 150 caratteri.
- [ ] Titoli delle sezioni: aggiungere sport e zona dove serve.
- [ ] Testo alternativo per le foto dei soci.
- [ ] Dati strutturati dell'associazione (JSON-LD). Quelli dell'evento solo quando c'è la data.
- [ ] Open Graph e immagine di anteprima per WhatsApp e social.
- [x] Caratteri caricati dal sito invece che da Google Fonts (pacchetti @fontsource).
- [ ] Con il dominio: `site` in `astro.config.mjs`, canonical, sitemap, robots.txt.
- [ ] Una pagina per il Vibe Fest e una per ogni torneo.

Fuori dal codice:
- [ ] Dominio e pubblicazione.
- [ ] Google Search Console.
- [ ] Profilo Google Business, se ci sono i requisiti.
- [ ] Link al sito da Instagram, Facebook, Dink, partner e giornali locali.

"""Genera brand/brand-guidelines.html e brand/brand-guidelines.pdf dalla grafica del sito.
Uso: python3 brand/build.py   (serve Google Chrome)"""
import pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
sprite = (root / 'src/components/Sprite.astro').read_text()

colori = [
  ('Viola scuro', '#2B1150', '--ink', 'Testo e titoli', '#fff'),
  ('Viola', '#52268A', '--purple', 'Azioni principali, logo, accenti', '#fff'),
  ('Giallo', '#F2BC3E', '--yellow', 'Azioni secondarie, logo, fondo della sezione Domande', '#2B1150'),
  ('Bianco', '#FFFFFF', '--paper', 'Solo fondo', '#2B1150'),
]
supporto = [
  ('Viola hover', '#431E73', '--purple-h', '#fff'), ('Giallo hover', '#F6CA5E', '--yellow-h', '#2B1150'),
  ('Nebbia', '#F5F1FA', '--mist', '#2B1150'), ('Lavanda', '#EAE2F4', '--lav', '#2B1150'),
  ('Linea', '#E6DFEF', '--line', '#2B1150'), ('Testo attenuato', '#55437A', '--muted', '#fff'),
]
def hex2rgb(h): h=h.lstrip('#'); return ', '.join(str(int(h[i:i+2],16)) for i in (0,2,4))
sw = ''.join(f'<div class="sw" style="background:{h};color:{fg}{";box-shadow:inset 0 0 0 1px #E6DFEF" if h=="#FFFFFF" else ""}"><b>{n}</b><span>{h}<br>RGB {hex2rgb(h)}<br>{t}</span><em>{u}</em></div>' for n,h,t,u,fg in colori)
ss = ''.join(f'<div class="ss"><i style="background:{h}"></i><b>{n}</b><span>{h} · {t}</span></div>' for n,h,t,fg in supporto)

page = lambda num, titolo, body: f'<section class="page"><header><svg class="mk"><use href="#zm"/></svg><span>Zero Esclusioni · Brand guidelines</span><span>{num:02d}</span></header><h2>{titolo}</h2>{body}</section>'

pages = [
f'''<section class="page cover"><svg class="cmk"><use href="#zm"/></svg><svg class="cwm"><use href="#zw"/></svg>
<h1>BRAND<br>GUIDELINES</h1><p>Le linee guida del marchio Zero Esclusioni: logo, colori, caratteri, componenti ed esempi di post.<br>ASD Zero Esclusioni · beach volley e green volley · Cernusco sul Naviglio</p></section>''',
page(2, 'Il logo', '''<div class="two"><div class="logo-box"><svg class="lmk"><use href="#zm"/></svg><svg class="lwm"><use href="#zw"/></svg></div>
<div class="logo-box dark" style="--logo-p:#fff"><svg class="lmk"><use href="#zm"/></svg><svg class="lwm"><use href="#zw"/></svg></div></div>
<ul class="rules"><li><b>Simbolo e scritta</b> sono vettoriali (<code>#zm</code>, <code>#zw</code> in <code>Sprite.astro</code>). Non ridisegnarli, non deformarli.</li>
<li><b>Su fondo viola</b> la parte viola del simbolo diventa bianca; il giallo resta giallo.</li>
<li><b>Spazio libero</b> intorno al logo: almeno l'altezza della «E» di ESCLUSIONI.</li>
<li><b>Nessun altro marchio</b> disegnato accanto: Dink e Instagram si citano solo come testo.</li></ul>'''),
page(3, 'Colori', f'''<p class="intro">Solo i colori del logo. Il bianco è il fondo, mai un colore di testo su bianco.</p><div class="sws">{sw}</div>
<h3>Toni di supporto</h3><div class="sss">{ss}</div>
<p class="note">Proporzioni indicative: bianco 70% · viola scuro 15% · viola 10% · giallo 5%. Il giallo è un accento: usalo per una sola azione per schermata.</p>'''),
page(4, 'Caratteri', '''<div class="ty"><div class="tyk"><b>Bowlby One</b><span>Titoli grandi · solo MAIUSCOLO · un solo spessore<br><code>--caps</code></span></div><div class="tys caps">ZERO ESCLUSIONI<br><small>GREEN VOLLEY CUP 2027</small></div></div>
<div class="ty"><div class="tyk"><b>Rubik</b><span>Titoli di sezione e sottotitoli, maiuscolo e minuscolo · 500–900<br><code>--display</code></span></div><div class="tys rub">In campo c’è posto per tutti<br><small>Il nostro nome è già il programma</small></div></div>
<div class="ty"><div class="tyk"><b>Albert Sans</b><span>Testo, pulsanti, etichette · 400–800<br><code>--text</code></span></div><div class="tys alb">Torneo amatoriale 4 contro 4 misto: 16 squadre sull’erba a Cernusco sul Naviglio. Le iscrizioni sono in arrivo su Dink.</div></div>
<p class="note">Tutti e tre da Google Fonts, licenza libera (SIL Open Font License). Bowlby One non si usa in minuscolo.</p>'''),
page(5, 'Scala tipografica', '''<table class="scale"><tr><td>Titolo hero</td><td class="caps" style="font-size:54px">ZERO</td><td>Bowlby One · si adatta alla larghezza (86%)</td></tr>
<tr><td>Titolo sezione · h2</td><td class="rub" style="font-size:40px">La squadra.</td><td>Rubik 850 · clamp(2.4rem, 5vw, 6.5rem)</td></tr>
<tr><td>Titolo card · h3</td><td class="rub" style="font-size:24px">Green Volley Cup</td><td>Rubik 850 · clamp(1.3rem, 1.7vw, 2rem)</td></tr>
<tr><td>Testo introduttivo</td><td class="alb" style="font-size:20px;font-weight:500;color:#55437A">Prima di tutto, giocatori come te.</td><td>Albert Sans 500 · clamp(18px, 1.35vw, 25px)</td></tr>
<tr><td>Testo</td><td class="alb" style="font-size:16px">Tornei ed eventi aperti a tutti.</td><td>Albert Sans 400 · 16–18px · interlinea 1.55</td></tr>
<tr><td>Soprannome</td><td class="rub" style="font-size:15px;font-weight:700;color:#52268A">aka IL PRES</td><td>Rubik 700 · 15px · viola</td></tr></table>'''),
page(6, 'Componenti', '''<div class="comp"><span class="btn bp">Iscriviti su Dink →</span><span class="lbl">Pulsante principale · viola · uno per sezione</span></div>
<div class="comp"><span class="btn by">Come iscriversi →</span><span class="lbl">Pulsante secondario · giallo</span></div>
<div class="comp"><span class="lnk">Calendario completo su Dink →</span><span class="lbl">Link · Albert Sans 700 · viola</span></div>
<div class="comp"><span class="igc"><small>SEGUICI SU INSTAGRAM</small><b>ZERO ESCLUSIONI ASD</b><span class="btn by sm">Apri il profilo →</span></span><span class="lbl">Riquadro Instagram · fondo viola, nome in Bowlby One</span></div>
<p class="note">Pulsanti a pillola (raggio 999px), altezza 48px. Al passaggio del mouse si alzano di poco; tutto rispetta «riduci movimento».</p>'''),
page(7, 'Spazi e impaginazione', '''<ul class="rules big"><li><b>Da bordo a bordo.</b> Nessuna larghezza massima: un solo margine laterale <code>--edge</code> = clamp(20px, 3vw, 64px). Pannelli e card toccano i bordi dello schermo.</li>
<li><b>Ritmo verticale.</b> Spazio tra le sezioni <code>--sec-y</code> = clamp(80px, 8.4vw, 132px). Tra colonne <code>--gap-col</code>, sotto i titoli <code>--gap-head</code>.</li>
<li><b>Forme.</b> Foto dei soci nel cerchio, pulsanti a pillola, riquadri con angoli molto arrotondati (28px).</li>
<li><b>Movimento.</b> Curva <code>cubic-bezier(.16,1,.3,1)</code>: partenza decisa, arrivo morbido.</li></ul>'''),
page(8, 'Tono di voce', '''<div class="two"><ul class="rules"><li><b>Diretto e accogliente.</b> Si dà del tu. Frasi corte.</li><li><b>Inclusivo.</b> «In campo c'è posto per tutti»: nessuno escluso per livello, età o genere.</li><li><b>Concreto.</b> Solo dati reali: niente risultati, sponsor, date o numeri inventati.</li></ul>
<ul class="rules"><li class="ok">Sì: «Sei da solo? Ti aiutiamo noi a trovare compagni.»</li><li class="ok">Sì: «Le iscrizioni sono in arrivo su Dink.»</li><li class="no">No: «Iscrizioni aperte!» finché non lo sono.</li><li class="no">No: dichiarare patrocini, sponsor o quote non confermati.</li></ul></div>'''),
page(9, 'Esempi di post', '''<p class="intro">Post Instagram da creare, formato 4:5 (1080 × 1350 px). Sfondo pieno in un solo colore, titolo in Bowlby One, riga di testo in Rubik, simbolo in alto a destra.</p><div class="pgrid"><div class="pst pst-p"><p class=pst-sopra>Vibe Fest</p><p class="pst-big">GREEN VOLLEY CUP 2027</p><p class="pst-sotto">Cernusco sul Naviglio</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-y"><p class="pst-big">ZERO PANCHINA.</p><p class="pst-sotto">In campo c’è posto per tutti.</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-w"><p class="pst-big pst-num">4VS4</p><p class="pst-sotto">Misto · 16 squadre sull’erba di Cernusco</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-p"><p class="pst-big">ISCRIZIONI IN ARRIVO.</p><p class="pst-sotto">Su Dink. Seguici per sapere quando aprono.</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-y"><p class="pst-big">ZERO SQUADRA?</p><p class="pst-sotto">Sei da solo? Ti aiutiamo noi a trovare compagni.</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-w"><p class="pst-big">SABBIA ED ERBA.</p><p class="pst-sotto">Beach volley e green volley</p><svg class="pst-logo"><use href="#zm"/></svg></div><div class="pst pst-p"><p class=pst-sopra>Vibe Fest</p><p class="pst-big">CIBO E MUSICA.</p><p class="pst-sotto">Local Food Village · Green Vibe Stage</p><svg class="pst-logo"><use href="#zm"/></svg></div></div>
<p class="note">Viola per gli annunci (tornei, festival, iscrizioni) · giallo per gli slogan «Zero…» · bianco per numeri e informazioni. Sul giallo la parte gialla del simbolo diventa bianca. Solo dati confermati.</p>'''),
]

css = '''@page{size:297mm 210mm;margin:0}*{box-sizing:border-box;margin:0}
body{font-family:'Albert Sans',sans-serif;color:#2B1150;-webkit-print-color-adjust:exact;print-color-adjust:exact}
code{font-family:ui-monospace,monospace;font-size:.85em;background:#F5F1FA;padding:1px 5px;border-radius:5px}
.page{width:297mm;height:210mm;padding:16mm 18mm;position:relative;overflow:hidden;page-break-after:always;background:#fff}
.page header{display:flex;align-items:center;gap:10px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#55437A;margin-bottom:12mm}
.page header span:last-child{margin-left:auto}.mk{width:16px;height:20px}
h2{font-family:'Bowlby One';font-weight:400;font-size:44px;text-transform:uppercase;color:#52268A;margin-bottom:9mm;line-height:1}
h3{font-family:Rubik;font-weight:800;font-size:18px;margin:8mm 0 4mm}
.intro{font-size:16px;color:#55437A;margin-bottom:6mm}.note{margin-top:7mm;font-size:13px;color:#55437A;max-width:180mm}
.cover{background:#52268A;color:#fff;--logo-p:#fff}.cmk{width:42mm;height:53mm}.cwm{width:80mm;height:26mm;display:block;margin-top:5mm}
.cover h1{font-family:'Bowlby One';font-weight:400;font-size:84px;line-height:.9;margin-top:18mm;color:#F2BC3E}.cover p{margin-top:8mm;font-size:15px;max-width:150mm;color:#E4DAF2;line-height:1.5}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10mm;align-items:start}
.logo-box{height:62mm;border-radius:6mm;background:#fff;box-shadow:inset 0 0 0 1px #E6DFEF;display:flex;align-items:center;justify-content:center;gap:6mm}.logo-box.dark{background:#52268A;box-shadow:none}
.lmk{width:30mm;height:38mm}.lwm{width:62mm;height:20mm}
.rules{list-style:none;padding:0;display:grid;gap:4mm;font-size:14px;line-height:1.45;margin-top:8mm}.two .rules{margin-top:0}.rules.big{font-size:16px;gap:6mm}
.rules li{padding-left:5mm;border-left:3px solid #F2BC3E}.rules li.ok{border-color:#52268A}.rules li.no{border-color:#C9BEDB;color:#55437A}
.sws{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.sw{height:62mm;border-radius:5mm;padding:6mm;display:flex;flex-direction:column}
.sw b{font-family:Rubik;font-size:20px;font-weight:800}.sw span{margin-top:3mm;font-size:12px;line-height:1.5;font-family:ui-monospace,monospace}.sw em{margin-top:auto;font-style:normal;font-size:12px;line-height:1.35}
.sss{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm 6mm}.ss{display:grid;grid-template-columns:10mm 1fr;column-gap:3mm;font-size:12px;align-items:center}.ss i{grid-row:span 2;width:10mm;height:10mm;border-radius:50%;box-shadow:inset 0 0 0 1px rgb(43 17 80/.12)}.ss b{font-weight:700}.ss span{color:#55437A;font-family:ui-monospace,monospace;font-size:11px}
.ty{display:grid;grid-template-columns:62mm 1fr;gap:8mm;padding:5mm 0;border-top:1px solid #E6DFEF;align-items:center}.tyk b{font-family:Rubik;font-size:18px;font-weight:800;display:block}.tyk span{font-size:12px;color:#55437A;line-height:1.5}
.tys{font-size:40px;line-height:1.05}.tys small{font-size:20px}.caps{font-family:'Bowlby One';color:#52268A}.rub{font-family:Rubik;font-weight:850}.alb{font-family:'Albert Sans'}.tys.alb{font-size:17px;line-height:1.5;max-width:150mm}
.scale{width:100%;border-collapse:collapse}.scale td{padding:3.4mm 0;border-top:1px solid #E6DFEF;vertical-align:middle}.scale td:first-child{width:48mm;font-size:12px;font-weight:700;color:#55437A}.scale td:last-child{width:85mm;font-size:12px;color:#55437A;font-family:ui-monospace,monospace}
.comp{display:flex;align-items:center;gap:10mm;padding:5mm 0;border-top:1px solid #E6DFEF}.lbl{font-size:13px;color:#55437A}
.btn{display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:999px;font-weight:800;font-size:16px}.bp{background:#52268A;color:#fff}.by{background:#F2BC3E;color:#2B1150}.btn.sm{height:36px;font-size:13px;padding:0 16px}
.lnk{font-weight:700;color:#52268A;font-size:16px}
.igc{display:grid;gap:6px;justify-items:start;background:#52268A;color:#fff;padding:7mm;border-radius:7mm}.igc small{color:#F2BC3E;font-weight:700;letter-spacing:.06em;font-size:11px}.igc b{font-family:'Bowlby One';font-weight:400;font-size:26px}

.pgrid{display:grid;grid-template-columns:repeat(4,48mm);gap:4mm}
.pst{position:relative;aspect-ratio:4/5;display:flex;flex-direction:column;justify-content:flex-end;gap:1.5mm;padding:3mm;container-type:inline-size;overflow:hidden}
.pst-w{background:#fff;box-shadow:inset 0 0 0 1px #E6DFEF}.pst-p{background:#52268A;color:#fff;--logo-p:#fff}.pst-y{background:#F2BC3E;--logo-y:#fff}
.pst-big{font-family:'Bowlby One';font-size:12cqi;line-height:.95;color:#52268A}.pst-p .pst-big{color:#fff}.pst-y .pst-big{color:#2B1150}.pst-num{font-size:30cqi}
.pst-sopra{margin-bottom:auto;font-weight:800;font-size:6cqi;text-transform:uppercase;letter-spacing:.06em;color:#F2BC3E}
.pst-sotto{font-family:Rubik;font-weight:600;font-size:6cqi;line-height:1.3;color:#55437A}.pst-p .pst-sotto{color:#E4DAF2}.pst-y .pst-sotto{color:#2B1150}
.pst-logo{position:absolute;top:3mm;right:3mm;width:9cqi;height:11.5cqi}
'''
html = f'''<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Zero Esclusioni · Brand guidelines</title>
<link href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400..800&family=Bowlby+One&family=Rubik:wght@500..900&display=block" rel="stylesheet">
<style>{css}</style></head><body>{sprite}{''.join(pages)}</body></html>'''
out = root / 'brand/brand-guidelines.html'; out.write_text(html)
chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
subprocess.run([chrome, '--headless', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000',
  f'--print-to-pdf={root/"brand/brand-guidelines.pdf"}', out.as_uri()], check=True, capture_output=True)
print('ok')

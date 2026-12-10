"""Carosello Instagram di presentazione dell'ASD (1080 × 1350, formato 4:5).
Segue gli «Esempi di post» delle brand guidelines.
Uso: python3 mockup/post-presentazione/build.py   (serve Google Chrome)
Crea slide-1.png … slide-6.png in questa cartella."""
import pathlib, subprocess

qui = pathlib.Path(__file__).resolve().parent
root = qui.parent.parent
sprite = (root / 'src/components/Sprite.astro').read_text()
nm = root / 'node_modules'
font = {
  'Bowlby One': nm / '@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2',
  'Rubik': nm / '@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2',
  'Albert Sans': nm / '@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2',
}
ff = ''.join(f"@font-face{{font-family:'{n}';src:url('{p.as_uri()}');font-weight:100 900}}" for n, p in font.items())

# (colore, sopra, titolo, sotto, dimensione titolo in cqi)
slide = [
  ('p', 'Beach e green volley', 'ZERO<br>ESCLUSIONI.', 'Ciao, siamo Zero Esclusioni! Organizziamo tornei di pallavolo, sulla sabbia e sull’erba.', 13.5),
  ('w', 'Cosa facciamo', 'SABBIA<br>ED ERBA.', 'Tornei per chi vuole giocare, non solo guardare. Tu porti la voglia, il campo lo troviamo noi.', 15),
  ('y', 'Il piano', 'NESSUNO RESTA FUORI.', 'Non è uno slogan: è proprio il nostro nome.', 14),
  ('w', 'Chi può giocare', 'CHIUNQUE.', 'Giochi da anni o non hai mai toccato un pallone? Va bene uguale. Ragazzi e ragazze, tutti nella stessa partita.', 16),
  ('y', 'Senza squadra?', 'ZERO<br>PANCHINA.', 'Vieni anche da solo: i compagni te li troviamo noi.', 15),
  ('p', 'E adesso?', 'SEGUICI.', 'Attiva le notifiche: tornei e date escono prima qui. Le iscrizioni arriveranno su Dink.', 18),
]

css = ff + '''
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
.pst{position:relative;width:1080px;height:1350px;display:flex;flex-direction:column;justify-content:flex-end;gap:28px;padding:84px;container-type:inline-size;font-family:'Albert Sans'}
.pst-w{background:#fff}.pst-p{background:#52268A;color:#fff;--logo-p:#fff}.pst-y{background:#F2BC3E;--logo-y:#fff}
.pst-sopra{margin-bottom:auto;font-family:Rubik;font-weight:800;font-size:4.4cqi;text-transform:uppercase;letter-spacing:.06em;color:#52268A}
.pst-p .pst-sopra{color:#F2BC3E}.pst-y .pst-sopra{color:#2B1150}
.pst-big{font-family:'Bowlby One';line-height:.92;color:#52268A}.pst-p .pst-big{color:#fff}.pst-y .pst-big{color:#2B1150}
.pst-sotto{font-family:Rubik;font-weight:600;font-size:4.6cqi;line-height:1.3;color:#55437A;max-width:30ch}
.pst-p .pst-sotto{color:#E4DAF2}.pst-y .pst-sotto{color:#2B1150}
.pst-logo{position:absolute;top:84px;right:84px;width:110px;height:139px}
.pst-n{position:absolute;bottom:84px;right:84px;font-family:Rubik;font-weight:700;font-size:30px;opacity:.6}
'''

for i, (c, sopra, big, sotto, size) in enumerate(slide, 1):
  html = f'''<!DOCTYPE html><html lang="it"><meta charset="utf-8"><style>{css}</style><body>{sprite}
<div class="pst pst-{c}"><p class="pst-sopra">{sopra}</p><p class="pst-big" style="font-size:{size}cqi">{big}</p>
<p class="pst-sotto">{sotto}</p><svg class="pst-logo"><use href="#zm"/></svg><span class="pst-n">{i}/{len(slide)}</span></div></body></html>'''
  f = qui / f'slide-{i}.html'
  f.write_text(html)
  subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless', '--disable-gpu',
    '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=3000', '--window-size=1080,1350',
    f'--screenshot={qui / f"slide-{i}.png"}', f.as_uri()], check=True, capture_output=True)
  f.unlink()
print('ok')

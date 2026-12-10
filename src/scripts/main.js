(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  root.classList.add('js');

  /* ---------- menu ---------- */
  const menu = $('.menu'), links = $('#links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus(); } });
  document.addEventListener('click', e => { if (links.classList.contains('open') && !e.target.closest('.nav')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

  /* ---------- barra: si stringe dopo il primo scroll ---------- */
  const nav = $('.nav');
  const navSize = () => nav.classList.toggle('is-small', scrollY > 40);
  addEventListener('scroll', navSize, { passive: true }); navSize();

  /* ---------- menu: sezione corrente ---------- */
  const navLinks = $$('.links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id && !a.closest('.m-cta');
        a.classList.toggle('is-current', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'concept', 'team', 'festival', 'tornei', 'iscrizioni', 'instagram'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
    spy.observe(document.querySelector('.foot'));
  }

  /* ---------- hero: ESCLUSIONI a tutta larghezza ---------- */
  const title = $('.title'), t2 = $('.t2'), heroIn = $('.hero-in');
  let W0 = 150;
  const HERO_SCALE = 0.86; // quota della larghezza occupata dal titolo
  function fitHero() {
    W0 = innerWidth < 600 ? 96 : innerWidth < 1000 ? 124 : 150;
    title.style.setProperty('--w', W0);
    title.style.fontSize = '100px';
    const w = t2.getBoundingClientRect().width;
    const cs = getComputedStyle(heroIn);
    const avail = heroIn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    title.style.fontSize = 100 * avail / w * HERO_SCALE + 'px';
  }

  /* ---------- comparsa ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('[data-reveal]').forEach(el => io.observe(el));
  } else {
    $$('[data-reveal]').forEach(el => el.classList.add('in'));
  }

  /* ---------- concept: le parole si accendono con lo scroll ---------- */
  const statement = $('.statement');
  const words = [];
  [...statement.childNodes].forEach(n => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const s = document.createElement('span'); s.className = 'w'; s.textContent = part; words.push(s); frag.appendChild(s);
    });
    n.replaceWith(frag);
  });
  const dot = $('.dot-slot');
  if (dot && words.length) { const lastW = words[words.length - 1]; const nw = document.createElement('span'); nw.className = 'nw'; lastW.before(nw); nw.append(lastW, dot); }

  /* ---------- telefono: la ricerca si scrive da sola, in loop finché è visibile ---------- */
  const typed = $('.typed'), full = typed.dataset.text, result = $('.result');
  if (!RM && 'IntersectionObserver' in window) {
    const screen = $('.screen'), search = $('.search'), goBtn = $('.result .go');
    const key = c => $(`.key[data-key="${c}"]`);
    let timer = 0;
    const next = (ms, fn, ...a) => { timer = setTimeout(fn, ms, ...a); };
    /* il cerchio che mostra dove tocca il dito */
    const tap = (el, ms = 550) => {
      const s = screen.getBoundingClientRect(), r = el.getBoundingClientRect(), dot = document.createElement('i');
      dot.className = 'tap';
      dot.style.left = r.left - s.left + r.width / 2 + 'px';
      dot.style.top = r.top - s.top + r.height / 2 + 'px';
      screen.append(dot);
      dot.animate([{ transform: 'scale(1.3)', opacity: 0 }, { transform: 'scale(.8)', opacity: 1, offset: .3 }, { transform: 'scale(.8)', opacity: 1, offset: .55 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'both' }).onfinish = () => dot.remove();
    };
    const press = c => { const k = key(c); tap(k, 300); k.classList.add('on'); setTimeout(() => k.classList.remove('on'), 130); };
    const start = () => { tap(search); next(250, open); };
    const open = () => { screen.classList.add('typing'); next(650, type, 1); };
    const type = n => {
      press(full[n - 1].toLowerCase());
      typed.textContent = full.slice(0, n);
      if (n < full.length) next(170, type, n + 1); else next(500, enter);
    };
    const enter = () => { press('enter'); next(250, show); };
    const show = () => { screen.classList.remove('typing'); result.classList.add('show'); next(1100, choose); };
    const choose = () => { tap(goBtn, 650); next(200, hit); };
    const hit = () => { result.classList.add('ready', 'press'); next(180, release); };
    const release = () => { result.classList.remove('press'); next(1800, again); };
    const again = () => { reset(); next(900, start); };
    const reset = () => {
      clearTimeout(timer);
      typed.textContent = '';
      screen.classList.remove('typing');
      result.classList.remove('show', 'ready', 'press');
      $$('.tap').forEach(d => d.remove());
    };
    reset();
    new IntersectionObserver(es => { reset(); if (es[es.length - 1].isIntersecting) next(700, start); }).observe($('.phone'));
  }

  /* ---------- fotocamera: il contorno si disegna ---------- */
  const draws = $$('.cam .draw');
  if (!RM) draws.forEach(d => { d.style.strokeDasharray = '1 1'; d.style.strokeDashoffset = '1'; });

  /* ---------- la palla ---------- */
  const ball = $('.ball'), drop = $('.ball-drop'), scaleEl = $('.ball-scale'), squash = $('.ball-squash'), spin = $('.ball .spin'), svgEl = $('.ball-svg');
  const anchors = $$('[data-anchor]');
  const dinkBtn = $('.btn-dink'), flash = $('.flash'), reply = $('.reply');
  const BASE = 256;
  let holds = [], vh = innerHeight, rot = 0, prev = null, state = '', lastS = -1, dirty = true;
  /* a scroll fermo la palla non resta sopra il testo: raggiunge la sua sede più vicina */
  let still = 0, lastT = 0, settle = 0, seat = -1, landed = 0;

  function box(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, d: Math.min(r.width, r.height) }; }
  function computeHolds() {
    vh = innerHeight;
    const maxS = Math.max(0, root.scrollHeight - vh);
    holds = anchors.map(el => {
      const k = el.dataset.anchor;
      if (k === 'hero') return [0, vh * .03];
      if (k === 'footer') return [maxS - 1, Infinity];
      const r = el.getBoundingClientRect(); const c = r.top + scrollY + r.height / 2 - vh * (k === 'insta' ? .8 : .5); /* insta: il posto è in fondo alla sezione, la palla arriva prima */
      return [c - vh * .17, c + vh * .17];
    });
    const minF = vh * .35;
    for (let i = 1; i < holds.length - 1; i++) {
      holds[i][0] = Math.max(holds[i][0], holds[i - 1][1] + minF);
      holds[i][1] = Math.max(holds[i][1], holds[i][0]);
    }
    const n = holds.length - 1;
    if (holds[n - 1][1] > holds[n][0] - minF) { holds[n - 1][1] = holds[n][0] - minF; holds[n - 1][0] = Math.min(holds[n - 1][0], holds[n - 1][1]); }
  }

  function land(i, b) {
    squash.animate([{ transform: 'scale(1.24,.76)' }, { transform: 'scale(.94,1.07)' }, { transform: 'scale(1,1)' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
    const ring = document.createElement('div'); ring.className = 'shock';
    ring.style.width = ring.style.height = b.d + 'px';
    const at = `translate(${b.x - b.d / 2}px, ${b.y - b.d / 2}px)`;
    document.body.appendChild(ring);
    ring.animate([{ transform: at + ' scale(.7)', opacity: .8 }, { transform: at + ' scale(2.3)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => ring.remove();
    setTimeout(() => ring.remove(), 1200);
    const k = anchors[i].dataset.anchor;
    if (k === 'dink') { dinkBtn.classList.remove('hit'); void dinkBtn.offsetWidth; dinkBtn.classList.add('hit'); }
    if (k === 'insta' && reply) { reply.classList.remove('hit'); void reply.offsetWidth; reply.classList.add('hit'); }
    if (k === 'insta' && flash) { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
  }

  function placeBall(x, y, d, hop) {
    const k = d * (1 + .55 * hop) / BASE;
    ball.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    scaleEl.style.transform = `scale(${k})`;
    const oy = 6 + 46 * hop, bl = 6 + 26 * hop, a = .34 - .12 * hop;
    svgEl.style.filter = `drop-shadow(0 ${oy / 3}px ${bl / 3}px rgb(16 4 34 / ${a}))`;
    spin.setAttribute('transform', `rotate(${rot.toFixed(1)} 50 50)`);
  }

  const cam = $('.cam');

  /* le sedi si spostano mentre compaiono (al massimo 1,2 s): la palla le segue */
  let followUntil = 0;
  document.addEventListener('transitionrun', e => { if (e.target.matches('[data-reveal]')) followUntil = performance.now() + 1300; });

  function frame(now) {
    const s = scrollY;
    const dt = Math.min(50, now - lastT); lastT = now;
    if (s !== lastS) still = now;
    if (now < followUntil) dirty = true;
    const idle = now - still > 140;
    const settling = !RM && state !== '' && ((settle > 0 && settle < 1) || (idle ? state[0] === 'f' : settle > 0));
    if (s === lastS && !dirty && !settling) { requestAnimationFrame(frame); return; }
    lastS = s; dirty = false;

    const hq = clamp(s / (vh * .9));
    title.style.setProperty('--w', (W0 - Math.min(70, W0 - 50) * hq).toFixed(1));

    if (!RM) {
      const sr = statement.getBoundingClientRect();
      const wp = clamp((vh * .92 - sr.top) / (vh * .92 - Math.max(vh * .6 - sr.height, 140)));
      words.forEach((w, i) => { w.style.setProperty('--o', (.16 + .84 * clamp(wp * words.length - i)).toFixed(3)); });

      const cr = cam && cam.getBoundingClientRect();
      const cp = cam ? clamp((vh * .95 - cr.top) / (vh * .55)) : 0;
      draws.forEach(d => d.style.strokeDashoffset = (1 - cp).toFixed(3));

      let x, y, d, hop = 0, st, hi = -1, go = false;
      for (let i = 0; i < holds.length; i++) if (s >= holds[i][0] && s <= holds[i][1]) { hi = i; break; }
      if (hi < 0 && s < holds[0][0]) hi = 0;
      if (hi >= 0) {
        const b = box(anchors[hi]); x = b.x; y = b.y; d = b.d; st = 'h' + hi;
      } else {
        let j = 0; while (j < holds.length - 2 && !(s > holds[j][1] && s < holds[j + 1][0])) j++;
        const a = box(anchors[j]), b = box(anchors[j + 1]);
        const t = clamp((s - holds[j][1]) / (holds[j + 1][0] - holds[j][1]));
        const e = easeIO(t);
        x = a.x + (b.x - a.x) * e;
        y = a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * Math.min(vh * .3, 70 + Math.abs(b.x - a.x) * .3);
        d = Math.max(a.d + (b.d - a.d) * e, Math.min(innerWidth, vh) * .09);
        hop = Math.sin(Math.PI * t);
        st = 'f' + j;
        if (idle && settle === 0) {
          const seen = p => p.y > 72 && p.y < vh;
          seat = seen(a) === seen(b) ? (t < .5 ? j : j + 1) : seen(a) ? j : j + 1;
        }
        go = idle && (seat === j || seat === j + 1);
      }
      settle = clamp(settle + (go ? dt / 520 : -dt / 260));
      if (settle > 0 && seat >= 0) {
        const r = box(anchors[seat]), e = easeIO(settle);
        x += (r.x - x) * e; y += (r.y - y) * e; d += (r.d - d) * e; hop *= 1 - e;
        if (settle === 1) { hi = seat; st = 'h' + seat; }
      }
      const vx = x, vy = y + s;
      if (prev) {
        const dx = vx - prev.x, dist = Math.hypot(dx, vy - prev.y);
        if (dist < vh) rot += (dx >= 0 ? 1 : -1) * dist / Math.max(d / 2, 8) * 57.3;
      }
      prev = { x: vx, y: vy };
      if (st[0] === 'h') { if (state[0] === 'f' && landed !== hi) land(hi, box(anchors[hi])); landed = hi; }
      else if (settle === 0) landed = -1;
      if (st !== state) anchors.forEach((a, k) => a.classList.toggle('empty', st !== 'h' + k));
      state = st;
      placeBall(x, y, d, hop);
    }
    requestAnimationFrame(frame);
  }

  function relayout() {
    fitHero();
    computeHolds();
    dirty = true;
  }

  function start() {
    relayout();
    if (RM) return;
    root.classList.add('ball-on');
    requestAnimationFrame(frame);
    if (scrollY < 20) {
      const off = -innerHeight * .9;
      drop.animate([
        { transform: `translateY(${off}px)`, easing: 'cubic-bezier(.55,0,1,.45)' },
        { transform: 'translateY(0)', offset: .5, easing: 'cubic-bezier(0,.55,.45,1)' },
        { transform: `translateY(${off * .16}px)`, offset: .7, easing: 'cubic-bezier(.55,0,1,.45)' },
        { transform: 'translateY(0)', offset: .84, easing: 'cubic-bezier(0,.55,.45,1)' },
        { transform: `translateY(${off * .04}px)`, offset: .92, easing: 'cubic-bezier(.55,0,1,.45)' },
        { transform: 'translateY(0)' }
      ], { duration: 1300, delay: 250, fill: 'backwards' });
      squash.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2,.8)', offset: .51 }, { transform: 'scale(1)', offset: .6 }, { transform: 'scale(1)' }], { duration: 1300, delay: 250 });
    }
  }

  let rz;
  const later = () => { clearTimeout(rz); rz = setTimeout(relayout, 120); };
  addEventListener('resize', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  new ResizeObserver(later).observe(document.body);
})();

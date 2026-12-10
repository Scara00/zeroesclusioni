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
    ['top', 'concept', 'team', 'tornei', 'festival', 'iscrizioni', 'instagram'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
    spy.observe(document.querySelector('.foot'));
  }

  /* ---------- hero: ESCLUSIONI a tutta larghezza ---------- */
  const title = $('.title'), t2 = $('.t2'), heroIn = $('.hero-in');
  let W0 = 150;
  function fitHero() {
    W0 = innerWidth < 600 ? 96 : innerWidth < 1000 ? 124 : 150;
    title.style.setProperty('--w', W0);
    title.style.fontSize = '100px';
    const w = t2.getBoundingClientRect().width;
    const cs = getComputedStyle(heroIn);
    const avail = heroIn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    title.style.fontSize = Math.min(100 * avail / w, 300) + 'px';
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

  /* ---------- telefono: la ricerca si scrive da sola ---------- */
  const typed = $('.typed'), full = typed.dataset.text, result = $('.result');
  if (!RM) { typed.textContent = ''; result.classList.remove('show', 'ready'); }

  /* ---------- fotocamera: il contorno si disegna ---------- */
  const draws = $$('.cam .draw');
  if (!RM) draws.forEach(d => { d.style.strokeDasharray = '1 1'; d.style.strokeDashoffset = '1'; });

  /* ---------- la palla ---------- */
  const ball = $('.ball'), drop = $('.ball-drop'), scaleEl = $('.ball-scale'), squash = $('.ball-squash'), spin = $('.ball .spin'), svgEl = $('.ball-svg');
  const anchors = $$('[data-anchor]');
  const dinkBtn = $('.btn-dink'), flash = $('.flash');
  const BASE = 256;
  let holds = [], vh = innerHeight, rot = 0, prev = null, state = '', lastS = -1, dirty = true;

  function box(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, d: Math.min(r.width, r.height) }; }
  function computeHolds() {
    vh = innerHeight;
    const maxS = Math.max(0, root.scrollHeight - vh);
    holds = anchors.map(el => {
      const k = el.dataset.anchor;
      if (k === 'hero') return [0, vh * .03];
      if (k === 'footer') return [maxS - 1, Infinity];
      const r = el.getBoundingClientRect(); const c = r.top + scrollY + r.height / 2 - vh * .5;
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
    const ring = document.createElement('div'); ring.className = 'ring';
    ring.style.width = ring.style.height = b.d + 'px';
    const at = `translate(${b.x - b.d / 2}px, ${b.y - b.d / 2}px)`;
    document.body.appendChild(ring);
    ring.animate([{ transform: at + ' scale(.7)', opacity: .8 }, { transform: at + ' scale(2.3)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => ring.remove();
    setTimeout(() => ring.remove(), 1200);
    const k = anchors[i].dataset.anchor;
    if (k === 'dink') { dinkBtn.classList.remove('hit'); void dinkBtn.offsetWidth; dinkBtn.classList.add('hit'); }
    if (k === 'insta') { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
  }

  function placeBall(x, y, d, hop) {
    const k = d * (1 + .55 * hop) / BASE;
    ball.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    scaleEl.style.transform = `scale(${k})`;
    const oy = 6 + 46 * hop, bl = 6 + 26 * hop, a = .34 - .12 * hop;
    svgEl.style.filter = `drop-shadow(0 ${oy / 3}px ${bl / 3}px rgb(16 4 34 / ${a}))`;
    spin.setAttribute('transform', `rotate(${rot.toFixed(1)} 50 50)`);
  }

  const iscr = $('#iscrizioni'), cam = $('.cam');

  function frame(now) {
    const s = scrollY;
    if (s === lastS && !dirty) { requestAnimationFrame(frame); return; }
    lastS = s; dirty = false;

    const hq = clamp(s / (vh * .9));
    title.style.setProperty('--w', (W0 - Math.min(70, W0 - 50) * hq).toFixed(1));

    if (!RM) {
      const sr = statement.getBoundingClientRect();
      const wp = clamp((vh * .92 - sr.top) / (vh * .92 - vh * .6 + sr.height));
      words.forEach((w, i) => { w.style.setProperty('--o', (.16 + .84 * clamp(wp * words.length - i)).toFixed(3)); });

      const ir = iscr.getBoundingClientRect();
      const ip = clamp((vh * .85 - ir.top) / (ir.height * .7));
      const n = Math.round(clamp((ip - .05) / .35) * full.length);
      if (typed.textContent.length !== n) typed.textContent = full.slice(0, n);
      result.classList.toggle('show', ip > .45);
      result.classList.toggle('ready', ip > .6);

      const cr = cam.getBoundingClientRect();
      const cp = clamp((vh * .95 - cr.top) / (vh * .55));
      draws.forEach(d => d.style.strokeDashoffset = (1 - cp).toFixed(3));

      let x, y, d, hop = 0, st, hi = -1;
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
      }
      const vx = x, vy = y + s;
      if (prev) {
        const dx = vx - prev.x, dist = Math.hypot(dx, vy - prev.y);
        if (dist < vh) rot += (dx >= 0 ? 1 : -1) * dist / Math.max(d / 2, 8) * 57.3;
      }
      prev = { x: vx, y: vy };
      if (state && state[0] === 'f' && st[0] === 'h') land(hi, box(anchors[hi]));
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

/* Colour maths, sample registry and mounting. Everything hangs off window.SB. */
(() => {
  const SB = (window.SB = { list: [], byId: {} });

  /* ---------- colour ---------- */
  const hex2rgb = h => {
    h = h.replace('#', '');
    if (h.length === 3) h = [...h].map(c => c + c).join('');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  };
  const rgb2hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const lum = h => {
    const [r, g, b] = hex2rgb(h).map(v => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const mix = (a, b, t) => {
    const x = hex2rgb(a), y = hex2rgb(b);
    return rgb2hex(x.map((v, i) => v + (y[i] - v) * t));
  };
  /* Push colour a towards b until it reads at `min` on every ground. */
  const until = (a, b, grounds, min, start = 0) => {
    for (let t = start; t <= 1; t += 0.04) {
      const c = mix(a, b, t);
      if (grounds.every(g => contrast(c, g) >= min)) return c;
    }
    return b;
  };
  const bestOn = (fill, picks) => {
    for (const p of picks) if (contrast(p, fill) >= 4.5) return p;
    return contrast('#ffffff', fill) > contrast('#101010', fill) ? '#ffffff' : '#101010';
  };

  /* Four or five picked inks become the full set of roles. */
  const derive = inks => {
    const { bg, sf, ink, ac } = inks, ac2 = inks.ac2 || ink;
    /* Some designs put light paper on a dark desk. Then text on the desk
       needs its own colour, and the paper sets the muted and line roles. */
    const split = contrast(ink, bg) < 4.8, grounds = split ? [sf] : [bg, sf];
    const ib = split ? (contrast(sf, bg) >= 4.5 ? sf : bestOn(bg, [])) : ink;
    const mut = until(mix(ink, split ? sf : bg, 0.46), ink, grounds, 4.6);
    return {
      bg, sf, ink, mut,
      ib, mb: split ? until(mix(ib, bg, 0.34), ib, [bg], 4.6) : mut,
      ln: mix(split ? sf : bg, ink, 0.17),
      ac, on: bestOn(ac, [bg, ink, sf]),
      at: until(ac, ink, grounds, 4.5),
      ac2, on2: bestOn(ac2, [bg, ink, sf]),
    };
  };
  SB.color = { hex2rgb, rgb2hex, contrast, mix, derive, lum };

  SB.ROLES = {
    bg: ['Background', 'color-bg'], sf: ['Surface', 'color-surface'], ink: ['Text', 'color-text'],
    mut: ['Muted text', 'color-muted'], ib: ['Text on background', 'color-on-bg'],
    mb: ['Muted on background', 'color-muted-on-bg'], ln: ['Line', 'color-line'], ac: ['Accent', 'color-accent'],
    on: ['On accent', 'color-on-accent'], at: ['Accent text', 'color-accent-text'],
    ac2: ['Second accent', 'color-accent-2'], on2: ['On second accent', 'color-on-accent-2'],
  };

  /* ---------- authoring helpers, used inside sample templates ---------- */
  window.rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  window.each = (a, f) => a.map(f).join('');
  /* Stroke icon on a 16 grid. */
  window.ic = (d, s = 16, w = 1.5) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}"><path d="${d}"/></svg>`;
  window.svg = (w, h, body, attrs = '') => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${attrs}>${body}</svg>`;
  /* Point on a circle, 0 degrees at twelve o'clock, and a ring of tick marks as path data. */
  window.polar = (cx, cy, r, a) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)].map(v => +v.toFixed(2));
  window.ticks = (cx, cy, r1, r2, a0, a1, n) =>
    rep(n + 1, i => { const a = a0 + (a1 - a0) * i / n; return `M${polar(cx, cy, r1, a).join(' ')}L${polar(cx, cy, r2, a).join(' ')}`; });
  window.arc = (cx, cy, r, a0, a1) =>
    `M${polar(cx, cy, r, a0).join(' ')}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${polar(cx, cy, r, a1).join(' ')}`;
  /* Repeatable pseudo-random numbers so textures never change between loads. */
  window.rnd = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  /* ---------- registry ---------- */
  const font = s => {
    const [name, axis = '400', kind = 'sans-serif'] = s.split('|');
    return { name, axis, kind, stack: `"${name}", ${kind}`, query: name.replace(/ /g, '+') + ':' + (axis.includes('@') ? axis : 'wght@' + axis) };
  };
  const add = kind => o => {
    const s = { kind, v: {}, ...o };
    s.fonts = { fd: font(s.fd), fb: font(s.fb || s.fd) };
    if (s.fm) s.fonts.fm = font(s.fm);
    s.pals = s.p.map(line => {
      const [name, rest] = line.split(':');
      const [bg, sf, ink, ac, ac2] = rest.trim().split(/\s+/).map(h => '#' + h);
      return { name, inks: { bg, sf, ink, ac, ...(ac2 ? { ac2 } : {}) } };
    });
    SB.list.push(s);
    SB.byId[s.id] = s;
  };
  window.web = add('web');
  window.app = add('app');

  /* ---------- mounting ---------- */
  const seenFont = new Set(), seenCss = new Set();
  SB.fontUrl = s => 'https://fonts.googleapis.com/css2?' +
    [...new Set(Object.values(s.fonts).map(f => 'family=' + f.query))].join('&') + '&display=swap';
  SB.vars = s => {
    const out = {};
    for (const [k, f] of Object.entries(s.fonts)) out['--' + k] = f.stack;
    for (const [k, v] of Object.entries(s.v)) out['--' + k] = v;
    return out;
  };
  SB.paint = (el, inks) => {
    for (const [k, v] of Object.entries(derive(inks))) el.style.setProperty('--' + k, v);
  };
  SB.mount = (s, el, inks) => {
    const url = SB.fontUrl(s);
    if (!seenFont.has(url)) {
      seenFont.add(url);
      document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: url }));
    }
    if (!seenCss.has(s.id)) {
      seenCss.add(s.id);
      document.head.append(Object.assign(document.createElement('style'), { textContent: `.s-${s.id}{${s.css}}` }));
    }
    el.className = `s s-${s.id}`;
    for (const [k, v] of Object.entries(SB.vars(s))) el.style.setProperty(k, v);
    SB.paint(el, inks || s.pals[0].inks);
    el.innerHTML = s.html;
    el.querySelectorAll('a,button,input,textarea,[tabindex]').forEach(n => (n.tabIndex = -1));
  };
})();

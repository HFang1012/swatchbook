/* The gallery: cards, filters, colours and copying. */
(() => {
  const SB = window.SB, SBX = window.SBX, { hex2rgb, rgb2hex, contrast, derive, lum } = SB.color;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const root = document.documentElement, grid = $('.sb-grid'), calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- what is remembered ---------- */
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('swatchbook') || '{}'); } catch {}
  const st = {
    kind: location.hash === '#apps' ? 'app' : location.hash === '#websites' ? 'web' : saved.kind === 'app' ? 'app' : 'web',
    fam: 'All', find: '', tone: saved.tone === 'light' ? 'light' : 'dark', size: ['s', 'm', 'l'].includes(saved.size) ? saved.size : 'm',
    sel: saved.sel || {},   // id: palette number, or 'own'
    own: saved.own || {},   // id: colours someone picked for that sample
    all: saved.all || null, // one set of colours for every sample
    mix: null,              // id: borrowed palette, after Shuffle
  };
  const save = () => { try { localStorage.setItem('swatchbook', JSON.stringify({ kind: st.kind, tone: st.tone, size: st.size, sel: st.sel, own: st.own, all: st.all })); } catch {} };

  /* ---------- order: a strong first screen, then families in turn ---------- */
  const LEAD = {
    web: ['nodeflow', 'strata', 'typeladder', 'usageruler', 'struckrun', 'notchnav', 'seamdiff', 'voicering', 'raisedcol', 'linemap', 'openrow', 'knobs'],
    app: ['deskchat', 'radialkeys', 'sidegroups', 'patchcords', 'sentenceinbox', 'foldslats', 'bigdates', 'coverwall', 'nestfolders', 'gitrails', 'loadmeters', 'sheetstack'],
  };
  const inOrder = kind => {
    const list = SB.list.filter(s => s.kind === kind), first = LEAD[kind].map(id => SB.byId[id]).filter(Boolean);
    const rest = {}, out = [...first];
    for (const s of list) if (!first.includes(s)) (rest[s.fam] ||= []).push(s);
    const lines = Object.values(rest), most = Math.max(...lines.map(l => l.length));
    /* Spread each family evenly over the whole run, whatever its size. */
    const spots = lines.flatMap(l => l.map((s, i) => [(i + .5) * most / l.length, s])).sort((a, b) => a[0] - b[0]);
    return out.concat(spots.map(x => x[1]));
  };

  /* ---------- which colours a card shows ---------- */
  const lightOf = s => { let best = s.pals.length - 1; if (lum(s.pals[best].inks.bg) < .3) s.pals.forEach((p, i) => { if (lum(p.inks.bg) > Math.max(.3, lum(s.pals[best].inks.bg))) best = i; }); return best; };
  const toneOf = s => (st.tone === 'light' ? lightOf(s) : 0);
  const now = s => {
    const sel = st.sel[s.id];
    if (sel === 'own' && st.own[s.id]) return { inks: st.own[s.id], name: 'Custom', at: 'own' };
    if (typeof sel === 'number' && s.pals[sel]) return { inks: s.pals[sel].inks, name: s.pals[sel].name, at: sel };
    if (st.all) return { inks: st.all, name: 'Custom', at: 'own' };
    if (st.mix) return { inks: st.mix[s.id].inks, name: st.mix[s.id].name, at: 'own' };
    const i = toneOf(s);
    return { inks: s.pals[i].inks, name: s.pals[i].name, at: i };
  };
  const cloth = k => `linear-gradient(90deg, ${k.bg} 0 34%, ${k.sf} 0 52%, ${k.ink} 0 64%, ${k.ac} 0 ${k.ac2 ? '84%' : '100%'}${k.ac2 ? `, ${k.ac2} 0` : ''})`;

  /* ---------- cards ---------- */
  const stroke = (d, w = 1.6) => `<svg class="sb-copy-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const TICK = '<svg class="sb-copy-tick" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.3 3.3L13 5"/></svg>';
  const COPY = [
    ['spec', 'AI spec', 'A written brief to paste into Claude, Cursor or any AI tool', '<path d="M3.5 1.8h6l3 3v9.4h-9zM9.3 1.8v3.2h3.2M6 8.2h4M6 11h2.7"/>'],
    ['css', 'CSS', 'Colours, type, shape and spacing as CSS variables', '<path d="M6 2.2c-2.6 0-1.2 4.6-3.7 5.8C4.8 9.2 3.4 13.8 6 13.8M10 2.2c2.6 0 1.2 4.6 3.7 5.8-2.5 1.2-1.1 5.8-3.7 5.8"/>'],
    ['tailwind', 'Tailwind', 'A @theme block for Tailwind CSS 4', '<path d="M1.8 6.2c1.9-3.6 4.3-3.6 6.2-1.2s4.3 2.4 6.2-1.2M1.8 12.2c1.9-3.6 4.3-3.6 6.2-1.2s4.3 2.4 6.2-1.2"/>'],
    ['json', 'JSON', 'A design token file for Figma plugins and build tools', '<path d="M5 2.2H2.5v11.6H5M11 2.2h2.5v11.6H11M8 6.2v0M8 9.8v0"/>'],
    ['html', 'HTML', 'This whole sample as one working page', '<path d="M4.7 4.5L1.5 8l3.2 3.5M11.3 4.5L14.5 8l-3.2 3.5M9.2 3l-2.4 10"/>'],
  ];
  const DROP = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M7 1.6c2.4 3 3.7 4.9 3.7 6.7a3.7 3.7 0 0 1-7.4 0c0-1.8 1.3-3.7 3.7-6.7z"/></svg>';
  const cards = new Map();
  const makeCard = s => {
    const card = document.createElement('article');
    card.className = 'sb-card';
    card.dataset.id = s.id;
    card.dataset.kind = s.kind;
    card.innerHTML = `<div class="sb-frame" role="img" aria-label="${s.n}: ${s.is}"><div class="sb-stage"><div></div></div></div>
<div class="sb-label"><h2 class="sb-name">${s.n}</h2>
<div class="sb-fan" role="group" aria-label="Palettes for ${s.n}">${s.pals.map((p, i) => `<button class="sb-chip" data-pal="${i}" data-tip="${p.name}" aria-label="${p.name} palette" style="--sb-cloth:${cloth(p.inks)}"><i></i></button>`).join('')}<button class="sb-chip sb-chip-own" data-pal="own" data-tip="Pick your own colours" aria-label="Pick your own colours for ${s.n}" aria-haspopup="dialog"><i>${DROP}</i></button></div>
<p class="sb-is">${s.is}</p>
<div class="sb-copies" role="group" aria-label="Copy ${s.n}">${COPY.map(([k, t, tip, d]) => `<button class="sb-copy" data-copy="${k}" data-tip="${tip}" aria-label="Copy ${s.n} as ${t}"><span class="sb-copy-pic">${stroke(d)}${TICK}</span>${t}</button>`).join('')}</div></div>`;
    const c = { s, card, frame: $('.sb-frame', card), stage: $('.sb-stage', card).firstElementChild, chips: $$('.sb-chip', card), up: false };
    c.text = [s.n, s.is, s.fam, s.do.join(' '), Object.values(s.fonts).map(f => f.name).join(' '), s.pals.map(p => p.name).join(' ')].join(' ').toLowerCase();
    cards.set(s.id, c);
    dress(c);
    return card;
  };
  /* Keep a class on until the colour change running on that element has really finished. */
  const turns = new WeakMap();
  const hold = (el, cls) => {
    const turn = {};
    turns.set(el, turn);
    el.classList.add(cls);
    requestAnimationFrame(() => Promise.allSettled(el.getAnimations().map(a => a.finished)).then(() => turns.get(el) === turn && el.classList.remove(cls)));
  };
  /* Colours and pressed states for one card. */
  function dress(c) {
    const n = now(c.s), custom = n.at === 'own' ? n.inks : st.own[c.s.id];
    c.frame.style.setProperty('--sb-first', n.inks.bg);
    if (c.up) {
      /* The stage animates its colours. Anything inside with its own transition would chase them and lag, so hold those still. */
      SB.paint(c.stage, n.inks);
      hold(c.stage, 'sb-dye');
    }
    for (const b of c.chips) b.setAttribute('aria-pressed', String(n.at === (b.dataset.pal === 'own' ? 'own' : +b.dataset.pal)));
    const own = c.chips.at(-1);
    own.classList.toggle('full', !!custom);
    if (custom) { own.style.setProperty('--sb-cloth', cloth(custom)); own.style.setProperty('--sb-own-ink', contrast(custom.bg, '#ffffff') > 4.5 ? '#ffffff' : '#111111'); }
  }
  const dressAll = () => cards.forEach(dress);

  /* Draw a sample, and fetch its fonts, only when it is about to be seen. */
  const line = [];
  let busy = false;
  const mount = c => { if (c.up) return; c.up = true; c.stage.style.transition = 'none'; SB.mount(c.s, c.stage, now(c.s).inks); void c.stage.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => (c.stage.style.transition = ''))); };
  const work = () => { for (let i = 0; i < 3 && line.length; i++) mount(line.shift()); line.length ? requestAnimationFrame(work) : (busy = false); };
  const near = new IntersectionObserver(list => {
    for (const e of list) if (e.isIntersecting) { near.unobserve(e.target); line.push(cards.get(e.target.parentElement.dataset.id)); }
    if (line.length && !busy) { busy = true; requestAnimationFrame(work); }
  }, { rootMargin: '700px 0px' });

  for (const kind of ['web', 'app']) grid.append(...inOrder(kind).map(makeCard));
  cards.forEach(c => near.observe(c.frame));

  const fit = () => { const f = [...cards.values()].find(c => !c.card.hidden); if (f && f.frame.clientWidth) grid.style.setProperty('--sb-scale', f.frame.clientWidth / 600); };
  new ResizeObserver(fit).observe(grid);

  /* ---------- filtering, with cards sliding to their new places ---------- */
  const seen = c => { const r = c.frame.getBoundingClientRect(); return r.bottom > -80 && r.top < innerHeight + 80 && r.width ? r : null; };
  const settle = change => {
    if (calm.matches) return change();
    const was = new Map();
    cards.forEach(c => { if (!c.card.hidden) { const r = seen(c); if (r) was.set(c, r); } });
    change();
    cards.forEach(c => {
      if (c.card.hidden) return;
      const r = seen(c), b = was.get(c);
      if (!r) return;
      const from = b ? { transform: `translate(${b.left - r.left}px, ${b.top - r.top}px) scale(${b.width / r.width})`, transformOrigin: '0 0' } : { opacity: 0, transform: 'scale(.96)' };
      if (b && Math.abs(b.left - r.left) + Math.abs(b.top - r.top) + Math.abs(b.width - r.width) < 1) return;
      c.card.animate([from, b ? { transform: 'none', transformOrigin: '0 0' } : { opacity: 1, transform: 'none' }], { duration: b ? 460 : 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  };
  const show = () => {
    const words = st.find.toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    cards.forEach(c => { const yes = c.s.kind === st.kind && (st.fam === 'All' || c.s.fam === st.fam) && words.every(w => c.text.includes(w)); c.card.hidden = !yes; n += yes; });
    $('.sb-none').hidden = n > 0;
    if (!n) $('.sb-none p').textContent = `Nothing matches “${st.find.trim()}” in ${st.fam === 'All' ? '' : st.fam + ' '}${st.kind === 'web' ? 'websites' : 'desktop apps'}.`;
    fit();
  };
  const toTop = () => { const y = $('.sb-bar-mark').getBoundingClientRect().top + scrollY; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); };

  const stitch = (mark, on) => { if (on) { mark.style.width = on.offsetWidth + 'px'; mark.style.translate = on.offsetLeft + 'px 0'; } };
  const fams = $('.sb-fams');
  const drawFams = () => {
    const n = {};
    for (const c of cards.values()) if (c.s.kind === st.kind) n[c.s.fam] = (n[c.s.fam] || 0) + 1;
    const names = Object.keys(n).filter(f => f !== 'Themed').concat(n.Themed ? 'Themed' : []);
    fams.innerHTML = ['All', ...names].map(f => `<button class="sb-fam" role="radio" data-fam="${f}">${f}</button>`).join('') + '<i class="sb-stitch" aria-hidden="true"></i>';
  };
  const marks = () => {
    $$('.sb-fam').forEach(b => { const on = b.dataset.fam === st.fam; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    $$('.sb-kind').forEach(b => { const on = b.dataset.kind === st.kind; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    $$('.sb-mini-kind').forEach(b => b.classList.toggle('on', b.dataset.kind === st.kind));
    $$('.sb-size').forEach(b => { const on = b.dataset.size === st.size; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    $$('.sb-tone-pick').forEach(b => { const on = b.dataset.tonePick === st.tone; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    stitch($('.sb-stitch', fams), $('.sb-fam[aria-checked="true"]'));
    stitch($('.sb-tone .sb-stitch'), $('.sb-tone-pick[aria-checked="true"]'));
    $('#back').hidden = !undo;
    fade();
    const all = $('#everywhere');
    all.classList.toggle('on', !!st.all);
    all.setAttribute('aria-haspopup', 'dialog');
    $('.sb-tool-chip', all).style.background = st.all ? cloth(st.all) : '';
  };
  let undo = null;
  /* Soften whichever end of the filter row has more to scroll to. */
  const fade = () => { const more = fams.scrollWidth - fams.clientWidth; fams.style.setProperty('--sb-fade-a', fams.scrollLeft > 4 ? '28px' : '0px'); fams.style.setProperty('--sb-fade-b', fams.scrollLeft < more - 4 ? '28px' : '0px'); };

  const setKind = kind => {
    if (kind === st.kind) return;
    shut();
    st.kind = kind; st.fam = 'All';
    settle(() => { drawFams(); show(); toTop(); });
    history.replaceState(null, '', kind === 'app' ? '#apps' : '#websites');
    marks(); save();
  };
  const setFam = fam => { shut(); st.fam = fam; settle(() => { show(); toTop(); }); marks(); $('.sb-fam[aria-checked="true"]').scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); };
  const setSize = size => { shut(); st.size = size; settle(() => { grid.dataset.size = size; fit(); }); marks(); save(); };
  const setTone = tone => {
    if (tone === st.tone) return;
    st.tone = tone; root.dataset.tone = tone;
    hold(root, 'sb-turn');
    for (const id in st.sel) if (st.sel[id] !== 'own') delete st.sel[id];
    if (st.mix) st.mix = blend();
    dressAll(); marks(); save();
    if (shown) fillPicker();
  };
  const setFind = text => { shut(); st.find = text; settle(show); };

  /* Arrow keys inside a set of choices. */
  const roving = (box, pick) => {
    box.addEventListener('click', e => { const b = e.target.closest('[role="radio"],[role="tab"]'); if (b) pick(b); });
    box.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], all = $$('[role="radio"],[role="tab"]', box);
      if (!step) return;
      e.preventDefault();
      const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length], key = Object.entries(next.dataset).find(([k]) => k !== 'tip');
      pick(next);
      $$('[role="radio"],[role="tab"]', box).find(b => b.dataset[key[0]] === key[1])?.focus();
    });
  };
  fams.addEventListener('scroll', fade, { passive: true });
  new ResizeObserver(fade).observe(fams);
  roving($('.sb-kinds'), b => setKind(b.dataset.kind));
  roving(fams, b => setFam(b.dataset.fam));
  roving($('.sb-sizes'), b => setSize(b.dataset.size));
  roving($('.sb-tone'), b => setTone(b.dataset.tonePick));
  $('.sb-mini').addEventListener('click', e => { const b = e.target.closest('.sb-mini-kind'); if (b) setKind(b.dataset.kind); });
  new IntersectionObserver(([e]) => $('.sb-bar').classList.toggle('stuck', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('.sb-bar-mark'));

  const find = $('.sb-find-text');
  let wait;
  find.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => setFind(find.value), 110); });
  const clearFind = () => { find.value = ''; setFind(''); find.focus(); };
  $('.sb-find-clear').addEventListener('click', clearFind);
  $('#none-clear').addEventListener('click', clearFind);
  addEventListener('keydown', e => {
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); find.focus(); find.select(); }
    if (e.key === 'Escape' && document.activeElement === find) { if (find.value) clearFind(); else find.blur(); }
  });

  /* ---------- shuffle ---------- */
  const poolOf = () => SB.list.flatMap(s => s.pals.filter((p, i) => (st.tone === 'light' ? i === lightOf(s) && lum(p.inks.bg) > .3 : lum(p.inks.bg) < .08))
    .filter(p => contrast(p.inks.bg, p.inks.sf) > 1.06 && contrast(p.inks.ink, p.inks.bg) > 6 && contrast(p.inks.ink, p.inks.sf) > 6));
  function blend() { const pool = poolOf(), out = {}; for (const s of SB.list) { const p = pool[Math.floor(Math.random() * pool.length)]; out[s.id] = { name: p.name, inks: p.inks }; } return out; }
  const snap = () => { undo ||= { sel: { ...st.sel }, all: st.all, mix: st.mix }; };
  $('#shuffle').addEventListener('click', () => { shut(); snap(); st.mix = blend(); st.all = null; st.sel = {}; dressAll(); marks(); save(); say('Every sample has a new palette'); });
  $('#back').addEventListener('click', () => { shut(); if (!undo) return; Object.assign(st, undo); undo = null; dressAll(); marks(); save(); say('Colours are back'); $('#shuffle').focus({ preventScroll: true }); });

  /* ---------- palettes and copying on a card ---------- */
  grid.addEventListener('click', e => {
    const c = cards.get(e.target.closest('.sb-card')?.dataset.id);
    if (!c) return;
    const chip = e.target.closest('.sb-chip'), copy = e.target.closest('.sb-copy');
    if (chip) {
      if (chip.dataset.pal === 'own') return shown && shown.c === c ? shut() : openPicker(c, chip);
      st.sel[c.s.id] = +chip.dataset.pal;
      dress(c); save();
      if (shown?.c === c) fillPicker();
    }
    if (copy) take(c, copy);
  });

  const toClipboard = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    const t = Object.assign(document.createElement('textarea'), { value: text });
    t.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    document.body.append(t);
    const back = document.activeElement;
    t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
    back?.focus?.({ preventScroll: true });
    return ok;
  };
  const burst = (el, n = 9) => {
    if (calm.matches) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360 + Math.random() * 24, far = 26 + Math.random() * 26, p = document.createElement('i');
      p.className = 'sb-streak';
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      document.body.append(p);
      p.animate([
        { transform: `rotate(${a}deg) translateY(-${r.height * .4}px) scaleY(.3)`, opacity: 1 },
        { transform: `rotate(${a}deg) translateY(-${r.height * .4 + far * .7}px) scaleY(1)`, opacity: 1, offset: .45 },
        { transform: `rotate(${a}deg) translateY(-${r.height * .4 + far}px) scaleY(.1)`, opacity: 0 },
      ], { duration: 520 + Math.random() * 180, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => p.remove();
    }
  };
  const take = async (c, b) => {
    mount(c);
    await document.fonts.ready;
    const n = now(c.s), k = b.dataset.copy, label = COPY.find(x => x[0] === k)[1];
    const ok = await toClipboard(SBX.make(k, c.s, c.stage, n.inks, n.name));
    if (!ok) { tipText(b, 'Your browser blocked copying'); return say('Copying was blocked by the browser'); }
    b.classList.remove('done');
    void b.offsetWidth;
    b.classList.add('done');
    clearTimeout(b.wait);
    b.wait = setTimeout(() => b.classList.remove('done'), 1500);
    tipText(b, `Copied ${label}`);
    burst(b);
    say(`Copied ${label} for ${c.s.n}`);
  };
  const say = text => { const p = $('.sb-say'); p.textContent = ''; setTimeout(() => (p.textContent = text), 30); };

  /* ---------- colour picker ---------- */
  const picker = $('.sb-picker');
  let shown = null, role = 'ac', hsv = [0, 0, 0];
  const PICKS = { bg: 'Back', sf: 'Surface', ink: 'Text', ac: 'Accent', ac2: 'Second' };
  const toHsv = hex => {
    const [r, g, b] = hex2rgb(hex).map(v => v / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    const h = !d ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, max ? d / max : 0, max];
  };
  const toHex = ([h, s, v]) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return rgb2hex([f(5), f(3), f(1)].map(x => x * 255)); };
  const shownInks = () => (shown.c ? now(shown.c.s).inks : st.all || shown.start);

  const openPicker = (c, by) => {
    if (shown) shut(true);
    shown = { c, by, start: c ? now(c.s).inks : null };
    if (!c) {
      const first = [...cards.values()].find(x => !x.card.hidden && seen(x)) || cards.values().next().value, k = now(first.s).inks;
      shown.start = { ...k, ac2: k.ac2 || k.ink };
    }
    by.setAttribute('aria-expanded', 'true');
    role = 'ac';
    picker.innerHTML = `<div class="sb-picker-head"><b>${c ? c.s.n : 'Every sample'}</b><button class="sb-picker-shut" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg></button></div>
<div class="sb-roles" role="radiogroup" aria-label="Which colour to change"></div>
<div class="sb-square"><i class="sb-square-dot" tabindex="0" role="slider" aria-label="Strength and brightness"></i></div>
<div class="sb-hue" tabindex="0" role="slider" aria-label="Hue" aria-valuemin="0" aria-valuemax="359"><i class="sb-hue-dot"></i></div>
<div class="sb-hex"><input class="sb-hex-text" type="text" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Hex colour"><p class="sb-reads"></p></div>
<p class="sb-picker-more">Lines and quieter text follow along by themselves.</p>
<div class="sb-picker-dos">${c ? '<button class="sb-picker-do" data-do="all">Use on all</button><button class="sb-picker-do" data-do="reset">Start over</button>' : '<button class="sb-picker-do" data-do="off">Stop using these</button>'}</div>`;
    picker.setAttribute('aria-label', c ? `Colours for ${c.s.n}` : 'Colours for every sample');
    picker.hidden = false;
    drawRoles();
    choose('ac');
    if (!c && !st.all) put(shown.start);
    place();
    requestAnimationFrame(() => picker.classList.add('open'));
    $('.sb-role[aria-checked="true"]', picker).focus({ preventScroll: true });
    hideTip();
  };
  const place = () => {
    /* Small screens: dock to the bottom, with the sample above it. */
    const dock = root.clientWidth < 700;
    picker.classList.toggle('dock', dock);
    if (dock) {
      picker.style.left = picker.style.top = '';
      if (shown.c) {
        const f = shown.c.frame.getBoundingClientRect(), bar = $('.sb-bar').offsetHeight + 10;
        if (f.top < bar || f.bottom > innerHeight - picker.offsetHeight) scrollTo({ top: scrollY + f.top - bar, behavior: calm.matches ? 'auto' : 'smooth' });
      }
      return;
    }
    const r = shown.by.getBoundingClientRect(), w = picker.offsetWidth, h = picker.offsetHeight, m = 12;
    let x = Math.max(m, Math.min(r.right - w + 20, root.clientWidth - w - m)), y = r.bottom + 10, from = '0';
    if (y + h > innerHeight - m) {
      /* No room below. Go beside the card, so the sample being changed stays in view. */
      const f = shown.c && shown.c.frame.getBoundingClientRect();
      if (f && f.right + 14 + w < root.clientWidth - m) x = f.right + 14;
      else if (f && f.left - 14 - w > m) x = f.left - 14 - w;
      y = Math.max(m, Math.min(f ? Math.max(f.top, 64) : y, innerHeight - h - m));
      from = `${Math.max(0, Math.min(h, r.top + r.height / 2 - y))}px`;
    }
    picker.style.left = x + scrollX + 'px';
    picker.style.top = y + scrollY + 'px';
    picker.style.setProperty('--sb-from', `${r.left + r.width / 2 - x}px ${from}`);
  };
  const fillPicker = () => { drawRoles(); choose(role); };
  const drawRoles = () => {
    const k = shownInks(), box = $('.sb-roles', picker);
    if (!k.ac2 && role === 'ac2') role = 'ac';
    box.innerHTML = Object.keys(PICKS).filter(r => k[r]).map(r => `<button class="sb-role" role="radio" data-role="${r}" aria-checked="${r === role}" tabindex="${r === role ? 0 : -1}" style="--sb-dye:${k[r]}"><i></i>${PICKS[r]}</button>`).join('');
  };
  const choose = r => {
    role = r;
    $$('.sb-role', picker).forEach(b => { const on = b.dataset.role === r; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    const next = toHsv(shownInks()[r]);
    if (!next[1]) next[0] = hsv[0];
    hsv = next;
    paintPicker(true);
  };
  const paintPicker = hexToo => {
    const k = shownInks(), hex = k[role], d = derive(k);
    picker.style.setProperty('--sb-hue', hsv[0]);
    const dot = $('.sb-square-dot', picker);
    dot.style.left = hsv[1] * 100 + '%';
    dot.style.top = (1 - hsv[2]) * 100 + '%';
    dot.style.setProperty('--sb-dye', hex);
    dot.setAttribute('aria-valuetext', `strength ${Math.round(hsv[1] * 100)}, brightness ${Math.round(hsv[2] * 100)}`);
    dot.setAttribute('aria-valuenow', Math.round(hsv[2] * 100));
    const hue = $('.sb-hue', picker);
    $('.sb-hue-dot', picker).style.left = hsv[0] / 3.6 + '%';
    hue.setAttribute('aria-valuenow', Math.round(hsv[0]));
    $('.sb-role[aria-checked="true"]', picker).style.setProperty('--sb-dye', hex);
    const field = $('.sb-hex-text', picker);
    if (hexToo || document.activeElement !== field) { field.value = hex; field.removeAttribute('aria-invalid'); }
    const [what, ratio] = role === 'ac' ? ['Button text', contrast(d.on, d.ac)] : role === 'ac2' ? ['Text on it', contrast(d.on2, d.ac2)] : role === 'bg' ? ['Text on it', contrast(d.ib, d.bg)] : ['Text on surface', contrast(d.ink, d.sf)];
    $('.sb-reads', picker).innerHTML = `${what} <b>${ratio.toFixed(1)}</b><br>${ratio >= 7 ? 'reads very well' : ratio >= 4.5 ? 'reads well' : ratio >= 3 ? 'large text only' : 'hard to read'}`;
  };
  /* Write a full set of colours to whatever the picker is open for. */
  let later;
  const put = inks => {
    if (shown.c) { st.own[shown.c.s.id] = inks; st.sel[shown.c.s.id] = 'own'; dress(shown.c); }
    else { if (!st.all) snap(); st.all = inks; st.mix = null; for (const id in st.sel) delete st.sel[id]; dressAll(); marks(); }
    clearTimeout(later);
    later = setTimeout(save, 250);
  };
  const dye = (next, hexToo) => { hsv = next; put({ ...shownInks(), [role]: toHex(hsv) }); paintPicker(hexToo); };

  const drag = (sel, move) => picker.addEventListener('pointerdown', e => {
    const box = e.target.closest(sel);
    if (!box) return;
    e.preventDefault();
    const go = ev => { const r = box.getBoundingClientRect(); move(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height))); };
    /* While dragging, colour should follow the hand, not trail behind it. */
    root.classList.add('dragging');
    go(e);
    ($('[tabindex="0"]', box) || box).focus({ preventScroll: true });
    const end = () => { root.classList.remove('dragging'); removeEventListener('pointermove', go); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); };
    addEventListener('pointermove', go);
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
  });
  drag('.sb-square', (x, y) => dye([hsv[0], x, 1 - y], true));
  drag('.sb-hue', x => dye([Math.min(359, x * 360), hsv[1], hsv[2]], true));
  picker.addEventListener('keydown', e => {
    const by = e.shiftKey ? 10 : 1, k = e.key, t = e.target;
    const dx = k === 'ArrowRight' ? by : k === 'ArrowLeft' ? -by : 0, dy = k === 'ArrowUp' ? by : k === 'ArrowDown' ? -by : 0;
    if (!dx && !dy) return;
    const hold = v => Math.max(0, Math.min(1, v));
    if (t.matches('.sb-square-dot')) { e.preventDefault(); dye([hsv[0], hold(hsv[1] + dx / 100), hold(hsv[2] + dy / 100)], true); }
    if (t.matches('.sb-hue')) { e.preventDefault(); dye([(hsv[0] + (dx + dy) * 2 + 360) % 360, hsv[1], hsv[2]], true); }
    if (t.matches('.sb-role')) { e.preventDefault(); const all = $$('.sb-role', picker), n = all[(all.indexOf(t) + Math.sign(dx || -dy) + all.length) % all.length]; choose(n.dataset.role); n.focus(); }
  });
  picker.addEventListener('input', e => {
    if (!e.target.matches('.sb-hex-text')) return;
    const m = /^#?([\da-f]{6}|[\da-f]{3})$/i.exec(e.target.value.trim());
    e.target.setAttribute('aria-invalid', String(!m));
    if (!m) return;
    const hex = rgb2hex(hex2rgb(m[1]));
    const next = toHsv(hex);
    if (!next[1]) next[0] = hsv[0];
    hsv = next;
    put({ ...shownInks(), [role]: hex });
    paintPicker(false);
  });
  picker.addEventListener('focusout', e => { if (e.target.matches('.sb-hex-text') && shown) paintPicker(true); });
  picker.addEventListener('click', e => {
    const r = e.target.closest('.sb-role'), b = e.target.closest('.sb-picker-do');
    if (r) choose(r.dataset.role);
    if (e.target.closest('.sb-picker-shut')) shut();
    if (!b) return;
    if (b.dataset.do === 'reset') { const id = shown.c.s.id; delete st.own[id]; delete st.sel[id]; dress(shown.c); fillPicker(); save(); }
    if (b.dataset.do === 'all') { const k = shownInks(); snap(); st.all = { ...k, ac2: k.ac2 || k.ink }; st.mix = null; st.sel = {}; dressAll(); marks(); save(); shut(); say('These colours are on every sample'); }
    if (b.dataset.do === 'off') { if (undo) Object.assign(st, undo); st.all = null; undo = null; dressAll(); marks(); save(); shut(); say('Samples have their own colours again'); }
  });
  function shut(quick) {
    if (!shown) return;
    const by = shown.by, inside = picker.contains(document.activeElement);
    shown = null;
    by.setAttribute('aria-expanded', 'false');
    picker.classList.remove('open');
    if (inside) by.focus({ preventScroll: true });
    if (quick === true) return;
    setTimeout(() => { if (!shown) picker.hidden = true; }, 240);
  }
  addEventListener('pointerdown', e => { if (shown && !picker.contains(e.target) && !shown.by.contains(e.target)) shut(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); hideTip(); byline(false); } });
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; if (shown) place(); marks(); });
  $('#everywhere').addEventListener('click', e => (shown && !shown.c ? shut() : openPicker(null, e.currentTarget)));

  /* ---------- tooltips ---------- */
  const tip = $('.sb-tip');
  let tipWait, tipFor = null, tipWarm = 0;
  const tipText = (el, text) => {
    tipFor = el;
    tip.textContent = text;
    tip.hidden = false;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, root.clientWidth - w - 8)) + scrollX + 'px';
    tip.style.top = (r.top - h - 8 > 8 ? r.top - h - 8 : r.bottom + 8) + scrollY + 'px';
    requestAnimationFrame(() => tip.classList.add('open'));
  };
  function hideTip() { clearTimeout(tipWait); if (tipFor) tipWarm = Date.now(); tipFor = null; tip.classList.remove('open'); }
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const near = e.target.closest?.('[data-tip]'), el = near && near.getAttribute('aria-expanded') === 'true' ? null : near;
    if (el === tipFor) return;
    hideTip();
    if (el) tipWait = setTimeout(() => tipText(el, el.dataset.tip), Date.now() - tipWarm < 300 ? 40 : 420);
  });
  document.addEventListener('focusin', e => { const el = e.target.closest?.('[data-tip]'); if (el && el.matches(':focus-visible')) tipText(el, el.dataset.tip); else hideTip(); });
  addEventListener('scroll', hideTip, { passive: true });

  /* ---------- byline ---------- */
  const by = $('.sb-by');
  let byWait;
  function byline(on) {
    clearTimeout(byWait);
    const go = () => {
      by.classList.toggle('on', on);
      $('.sb-by-name').setAttribute('aria-expanded', String(on));
      if (!on) return by.classList.remove('awake');
      byWait = setTimeout(() => { by.classList.add('awake'); burst($('.sb-by-star'), 11); }, 650);
    };
    on ? go() : (byWait = setTimeout(go, 180));
  }
  by.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch' && !by.classList.contains('on')) byline(true); else clearTimeout(by.classList.contains('awake') ? byWait : 0); });
  by.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') byline(false); });
  $('.sb-by-name').addEventListener('click', e => { if (e.pointerType === 'touch' || e.detail === 0) byline(!by.classList.contains('on')); });
  addEventListener('pointerdown', e => { if (by.classList.contains('on') && !by.contains(e.target)) byline(false); });
  by.addEventListener('click', async e => {
    const b = e.target.closest('[data-take]');
    if (!b) return;
    const t = $('b', b), text = b.dataset.take;
    t.textContent = (await toClipboard(text)) ? 'Copied' : text;
    setTimeout(() => (t.textContent = text), 1300);
  });

  /* ---------- start ---------- */
  for (const b of $$('.sb-kind')) $('sup', b).textContent = SB.list.filter(s => s.kind === b.dataset.kind).length;
  root.dataset.tone = st.tone;
  grid.dataset.size = st.size;
  drawFams(); show(); marks();
  document.fonts.ready.then(marks);
  /* Only changes animate, never the first paint. */
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('sb-live')));
  addEventListener('hashchange', () => { if (location.hash === '#apps') setKind('app'); if (location.hash === '#websites') setKind('web'); });
})();

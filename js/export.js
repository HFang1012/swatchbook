/* Turns a live sample into something you can paste: a written spec, CSS
   variables, a Tailwind theme, a token file, or the whole page. */
(() => {
  const SB = window.SB;
  const { hex2rgb, derive, contrast } = SB.color;

  /* Samples are written with short variable names. Exports use readable ones. */
  const SHAPE = { r: 'radius', rb: 'radius-control', bw: 'border-width', sh: 'shadow', sp: 'unit' };
  const FONT = { fd: 'font-display', fb: 'font-body', fm: 'font-mono' };
  const NAME = { ...SHAPE, ...FONT };
  for (const [k, [, long]] of Object.entries(SB.ROLES)) NAME[k] = long;
  const rename = text => text.replace(/--([\w-]+)/g, (m, k) => (NAME[k] ? '--' + NAME[k] : m));
  /* In markup, only touch attributes, never words on the page. */
  const renameTags = html => html.replace(/<[^>]+>/g, rename);

  const slug = s => s.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const round = (n, d = 2) => +n.toFixed(d);
  const uses = (s, k) => new RegExp(`var\\(--${k}\\b`).test(s.css + s.html);

  const USE = {
    bg: 'Page or window', sf: 'Panels, cards, inputs', ink: 'Text on surfaces', mut: 'Secondary text',
    ib: 'Text straight on the background', mb: 'Secondary text on the background', ln: 'Borders, dividers, tracks',
    ac: 'Main button, selection, key data', on: 'Text and icons on the accent', at: 'Accent used as text',
    ac2: 'Second series, status, contrast', on2: 'Text and icons on the second accent',
  };

  /* The colour roles worth handing over: skip the ones this look never uses. */
  const colours = (s, inks) => {
    const all = derive(inks), out = {};
    for (const k of Object.keys(SB.ROLES)) {
      if ((k === 'ib' && all.ib === all.ink) || (k === 'mb' && all.mb === all.mut)) continue;
      if ((k === 'ac2' || k === 'on2') && !uses(s, k)) continue;
      out[k] = all[k];
    }
    return out;
  };

  /* ---------- measuring the live sample ---------- */
  const familyOf = (s, css) => {
    const first = css.split(',')[0].replace(/["']/g, '').trim();
    const k = ['fd', 'fb', 'fm'].find(f => s.fonts[f] && s.fonts[f].name === first);
    return k || 'fb';
  };
  const typeScale = (s, el) => {
    const by = new Map(), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const text = walk.currentNode.data.trim();
      if (!text) continue;
      const cs = getComputedStyle(walk.currentNode.parentElement), size = round(parseFloat(cs.fontSize), 1);
      const lh = cs.lineHeight === 'normal' ? 1.2 : round(parseFloat(cs.lineHeight) / size);
      const track = cs.letterSpacing === 'normal' ? 0 : round(parseFloat(cs.letterSpacing) / size, 3);
      const key = [familyOf(s, cs.fontFamily), cs.fontWeight, lh, track].join('|');
      const e = by.get(size) || { size, n: 0, kinds: new Map() };
      e.n += text.length;
      e.kinds.set(key, (e.kinds.get(key) || 0) + text.length);
      by.set(size, e);
    }
    let steps = [...by.values()].sort((a, b) => a.size - b.size);
    /* Fold near-identical sizes into the busier one, then keep the seven that matter. */
    for (let i = 1; i < steps.length;) {
      const a = steps[i - 1], b = steps[i];
      if (b.size / a.size < 1.075) steps.splice(a.n >= b.n ? i : i - 1, 1); else i++;
    }
    while (steps.length > 7) {
      const mid = steps.slice(1, -1).reduce((m, x) => (x.n < m.n ? x : m));
      steps.splice(steps.indexOf(mid), 1);
    }
    const body = steps.filter(x => x.size >= 12 && x.size <= 20);
    const base = steps.indexOf((body.length ? body : steps).reduce((m, x) => (x.n > m.n ? x : m)));
    const up = ['lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'], down = ['sm', 'xs', '2xs', '3xs', '4xs', '5xs', '6xs'];
    return steps.map((x, i) => {
      const [font, weight, line, track] = [...x.kinds].sort((a, b) => b[1] - a[1])[0][0].split('|');
      return { name: i === base ? 'base' : i > base ? up[i - base - 1] : down[base - i - 1], size: x.size, font, weight: +weight, line: +line, track: +track };
    });
  };
  const spacing = s => {
    const n = new Map();
    for (const [, v] of s.css.matchAll(/(?:padding|margin|gap)[\w-]*:([^;}]+)/g))
      for (const [, px] of v.matchAll(/(?<![\w.-])(\d+)px/g)) if (px >= 4 && px <= 64) n.set(+px, (n.get(+px) || 0) + 1);
    return [...n].sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]).sort((a, b) => a - b);
  };
  const mainButton = el => {
    const ac = getComputedStyle(el).getPropertyValue('--ac').trim();
    for (const b of el.querySelectorAll('button')) {
      const cs = getComputedStyle(b);
      if (cs.backgroundColor === ac && b.textContent.trim().length > 1)
        return { w: b.offsetWidth, h: b.offsetHeight, pad: round(parseFloat(cs.paddingLeft), 0), radius: cs.borderRadius, weight: cs.fontWeight, size: parseFloat(cs.fontSize), align: cs.textAlign };
    }
  };
  const blocks = el => [...el.children].filter(c => c.offsetWidth && !c.matches('svg')).map(c => ({
    tag: c.tagName.toLowerCase(), x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight,
    text: (t => (t.length > 46 ? t.slice(0, 46).replace(/\s+\S*$/, '') + '…' : t))((c.innerText || '').replace(/\s+/g, ' ').trim()),
  })).filter(b => b.w > 12 && b.h > 12);

  const read = (s, el, inks, palette) => {
    const shape = Object.fromEntries(Object.entries(s.v).map(([k, v]) => [SHAPE[k], v]));
    /* A look without its own control corner: use what its main button really has. */
    shape['radius-control'] ??= mainButton(el)?.radius || shape.radius;
    return { s, el, inks, palette, col: colours(s, inks), type: typeScale(s, el), space: spacing(s), shape };
  };
  const title = d => `${d.s.n}, ${d.palette} palette`;
  const fontList = s => Object.entries(s.fonts).filter(([k, f], i, a) => a.findIndex(x => x[1].name === f.name) === i);

  /* ---------- CSS variables ---------- */
  const cssVars = d => {
    const L = [];
    L.push('  /* Colour */');
    for (const [k, v] of Object.entries(d.col)) L.push(`  --${NAME[k]}: ${v};`);
    L.push('', '  /* Type */');
    for (const [k, f] of Object.entries(d.s.fonts)) L.push(`  --${FONT[k]}: ${f.stack};`);
    for (const t of d.type) {
      L.push(`  --text-${t.name}: ${t.size}px;`, `  --text-${t.name}-line: ${t.line};`, `  --text-${t.name}-weight: ${t.weight};`);
      if (t.track) L.push(`  --text-${t.name}-tracking: ${t.track}em;`);
    }
    L.push('', '  /* Shape */');
    for (const [k, v] of Object.entries(d.shape)) L.push(`  --${k}: ${rename(v)};`);
    if (d.space.length) L.push('', '  /* Spacing */');
    d.space.forEach((v, i) => L.push(`  --space-${i + 1}: ${v}px;`));
    return L.join('\n');
  };
  const css = d => `/* ${title(d)} */\n@import url("${SB.fontUrl(d.s)}");\n\n:root {\n${cssVars(d)}\n}\n`;

  /* ---------- Tailwind 4 ---------- */
  const tailwind = d => {
    const L = ['  /* Colour: bg-surface, text-muted, border-line, bg-accent */'];
    for (const [k, v] of Object.entries(d.col)) L.push(`  --${NAME[k]}: ${v};`);
    L.push('', '  /* Type: font-display, text-lg */');
    for (const [k, f] of Object.entries(d.s.fonts)) L.push(`  --${FONT[k]}: ${f.stack};`);
    for (const t of d.type) {
      L.push(`  --text-${t.name}: ${t.size}px;`, `  --text-${t.name}--line-height: ${t.line};`, `  --text-${t.name}--font-weight: ${t.weight};`);
      if (t.track) L.push(`  --text-${t.name}--letter-spacing: ${t.track}em;`);
    }
    L.push('', '  /* Shape: rounded-panel, rounded-control, shadow-panel */');
    if ('radius' in d.shape) L.push(`  --radius-panel: ${d.shape.radius};`);
    if ('radius-control' in d.shape) L.push(`  --radius-control: ${d.shape['radius-control']};`);
    if (d.shape.shadow && d.shape.shadow !== 'none') L.push(`  --shadow-panel: ${rename(d.shape.shadow)};`);
    if (d.space.length) L.push('', '  /* Spacing: p-step-2, gap-step-1 */');
    d.space.forEach((v, i) => L.push(`  --spacing-step-${i + 1}: ${v}px;`));
    return `/* ${title(d)}. For Tailwind CSS 4. */\n@import url("${SB.fontUrl(d.s)}");\n@import "tailwindcss";\n\n@theme {\n${L.join('\n')}\n}\n\n/* Not theme values in Tailwind. Use as border-(length:--border-width). */\n:root {\n  --border-width: ${d.shape['border-width']};\n  --unit: ${d.shape.unit};\n}\n`;
  };

  /* ---------- design tokens, 2025.10 format ---------- */
  const colourValue = (hex, alpha = 1) => ({ colorSpace: 'srgb', components: hex2rgb(hex).map(v => round(v / 255, 4)), alpha, hex });
  const dim = v => { const m = /^(-?[\d.]+)px$/.exec(String(v).trim()) || (/^0$/.test(String(v).trim()) && [0, 0]); return m ? { value: +m[1], unit: 'px' } : null; };
  const splitTop = (t, sep) => { const out = ['']; let deep = 0; for (const c of t) { if (c === '(') deep++; if (c === ')') deep--; if (!deep && sep.test(c)) out.push(''); else out[out.length - 1] += c; } return out.map(x => x.trim()).filter(Boolean); };
  const shadowValue = (d, text) => {
    const one = part => {
      const bits = splitTop(part, /\s/), inset = bits.includes('inset'), nums = [], rest = [];
      bits.filter(b => b !== 'inset').forEach(b => (dim(b) ? nums : rest).push(b));
      if (nums.length < 2 || rest.length !== 1) return null;
      let color, m;
      if ((m = /^var\(--(\w+)\)$/.exec(rest[0]))) color = d.col[m[1]] ? `{color.${NAME[m[1]].replace('color-', '')}}` : m[1] === 'ib' ? '{color.text}' : null;
      else if ((m = /^rgb\((\d+) (\d+) (\d+)\s*(?:\/\s*([\d.]+))?\)$/.exec(rest[0]))) color = colourValue(SB.color.rgb2hex([+m[1], +m[2], +m[3]]), m[4] ? +m[4] : 1);
      else if (/^#[\da-f]{3,6}$/i.test(rest[0])) color = colourValue(SB.color.rgb2hex(hex2rgb(rest[0])));
      if (!color) return null;
      const [offsetX, offsetY, blur = { value: 0, unit: 'px' }, spread = { value: 0, unit: 'px' }] = nums.map(dim);
      return { color, offsetX, offsetY, blur, spread, ...(inset ? { inset: true } : {}) };
    };
    const all = splitTop(text, /,/).map(one);
    return all.includes(null) ? null : all.length > 1 ? all : all[0];
  };
  const json = d => {
    const spare = {}, out = { $schema: 'https://www.designtokens.org/schemas/2025.10/format.json', $description: `${title(d)}. ${d.s.is}.` };
    out.color = { $type: 'color' };
    for (const [k, v] of Object.entries(d.col)) out.color[NAME[k].replace('color-', '')] = { $value: colourValue(v), $description: USE[k] };
    out.font = { $type: 'fontFamily' };
    for (const [k, f] of Object.entries(d.s.fonts)) out.font[FONT[k].replace('font-', '')] = { $value: [f.name, f.kind] };
    out.text = { $type: 'typography' };
    for (const t of d.type) out.text[t.name] = { $value: { fontFamily: `{font.${FONT[t.font].replace('font-', '')}}`, fontSize: dim(t.size + 'px'), fontWeight: t.weight, letterSpacing: { value: round(t.track * t.size), unit: 'px' }, lineHeight: t.line } };
    const put = (group, name, v) => { const x = dim(v); if (x) (out[group] ||= { $type: 'dimension' })[name] = { $value: x }; else spare[group === 'radius' ? `radius-${name}` : name] = v; };
    put('radius', 'panel', d.shape.radius);
    put('radius', 'control', d.shape['radius-control']);
    put('size', 'border', d.shape['border-width']);
    put('size', 'unit', d.shape.unit);
    if (d.space.length) out.space = { $type: 'dimension', ...Object.fromEntries(d.space.map((v, i) => [`step-${i + 1}`, { $value: { value: v, unit: 'px' } }])) };
    if (d.shape.shadow && d.shape.shadow !== 'none') {
      const v = shadowValue(d, d.shape.shadow);
      if (v) out.shadow = { $type: 'shadow', panel: { $value: v } }; else spare.shadow = rename(d.shape.shadow);
    }
    /* Values the format has no type for, such as 50% or four separate corners. */
    if (Object.keys(spare).length) out.$extensions = { 'swatchbook.css': spare };
    return JSON.stringify(out, null, 2).replace(/\[\s+([^\[\]{}]+?)\s+\]/g, (m, x) => `[${x.replace(/\s+/g, ' ')}]`).replace(/\{\s+"value": ([-\d.]+),\s+"unit": "px"\s+\}/g, '{ "value": $1, "unit": "px" }') + '\n';
  };

  /* ---------- the whole sample as a page ---------- */
  const prettyCss = (text, depth = 1) => {
    const out = [], pad = n => '  '.repeat(depth + n);
    let buf = '', deep = 0, paren = 0, quote = '';
    const flush = () => { const t = buf.trim(); buf = ''; if (t) out.push(pad(deep) + t.replace(/^([\w-]+)\s*:\s*/, '$1: ') + ';'); };
    for (const c of text) {
      if (quote) { buf += c; if (c === quote) quote = ''; continue; }
      if (c === '"' || c === "'") { quote = c; buf += c; continue; }
      if (c === '(') paren++;
      if (c === ')') paren--;
      if (paren) { buf += c; continue; }
      if (c === '{') { if (out.length && !deep) out.push(''); out.push(pad(deep) + buf.trim().replace(/,(?=\S)/g, ', ') + ' {'); buf = ''; deep++; }
      else if (c === '}') { flush(); deep--; out.push(pad(deep) + '}'); }
      else if (c === ';') flush();
      else buf += c;
    }
    flush();
    return out.join('\n');
  };
  const markup = el => {
    const clean = n => n.outerHTML.replace(/ (?:tabindex="-1"|data-bleed="")/g, '');
    const walk = (n, depth) => {
      const pad = '  '.repeat(depth), flat = clean(n);
      const kids = [...n.children], cs = getComputedStyle(n);
      const loose = [...n.childNodes].some(c => c.nodeType === 3 && c.data.trim());
      const boxes = /flex|grid/.test(cs.display) || kids.every(k => !getComputedStyle(k).display.startsWith('inline'));
      /* A line break between inline boxes would add a space, so those stay together. */
      if (flat.length < 96 || !kids.length || loose || n.matches('svg') || /^pre|break-spaces/.test(cs.whiteSpace) || !boxes) return pad + flat.replace(/\s*\n\s*/g, m => (/^pre/.test(cs.whiteSpace) ? m : ' '));
      const shell = clean(n.cloneNode(false)), cut = shell.lastIndexOf('</');
      return `${pad}${shell.slice(0, cut)}\n${kids.map(k => walk(k, depth + 1)).join('\n')}\n${pad}${shell.slice(cut)}`;
    };
    return renameTags([...el.children].map(c => walk(c, 2)).join('\n'));
  };
  const html = d => {
    const { s, inks, el } = d, id = slug(s), all = derive(inks), [rules, frames] = SB.lift(s.css);
    const vars = [];
    for (const k of Object.keys(SB.ROLES)) if (k === 'bg' || k === 'ib' || uses(s, k)) vars.push(`  --${NAME[k]}: ${all[k]};`);
    for (const [k, f] of Object.entries(s.fonts)) vars.push(`  --${FONT[k]}: ${f.stack};`);
    for (const [k, v] of Object.entries(s.v)) if (uses(s, k)) vars.push(`  --${SHAPE[k]}: ${rename(v)};`);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.n}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${SB.fontUrl(s).replace(/&/g, '&amp;')}">
<style>
/* ${title(d)} */
:root {
${vars.join('\n')}
}

body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--color-bg); }

.${id} {
  box-sizing: border-box;
  position: relative;
  width: 600px;
  height: 390px;
  overflow: hidden;
  background: var(--color-bg);
  color: var(--color-on-bg);
  font: 400 13px/1.45 var(--font-body);
  -webkit-font-smoothing: antialiased;
}
:where(.${id}) :where(*, *::before, *::after) { box-sizing: border-box; margin: 0; }
:where(.${id}) :where(button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: inherit; white-space: nowrap; flex-shrink: 0; }
:where(.${id}) :where(a) { color: inherit; text-decoration: none; cursor: pointer; }
:where(.${id}) :where(ul, ol) { list-style: none; padding: 0; }
:where(.${id}) :where(h1, h2, h3, h4) { font-weight: inherit; font-size: inherit; line-height: inherit; }
:where(.${id}) :where(svg) { display: block; }
:where(.${id}) :where(table) { border-collapse: collapse; }
:where(.${id}) :where(td, th) { padding: 0; text-align: left; font-weight: inherit; }

.${id} {
${prettyCss(rename(rules))}
}
${frames ? '\n' + prettyCss(rename(frames), 0) + '\n' : ''}</style>
</head>
<body>
  <div class="${id}">
${markup(el)}
  </div>
</body>
</html>
`;
  };

  /* ---------- a written spec for an AI tool or a teammate ---------- */
  const spec = d => {
    const { s, col } = d, btn = mainButton(d.el), L = [];
    const what = s.kind === 'web' ? 'website' : 'desktop app';
    L.push(`# ${s.n}`, '', `${s.is}. Use this as the visual style for a ${what}. Keep the tokens and rules below, and replace the content with your own.`, '');
    L.push(`## Colour (${d.palette})`, '', '| Token | Value | Use |', '| --- | --- | --- |');
    for (const [k, v] of Object.entries(col)) L.push(`| ${NAME[k]} | ${v} | ${USE[k]} |`);
    L.push('', `Text on surface is ${round(contrast(col.ink, col.sf), 1)} to 1, text on the accent is ${round(contrast(col.on, col.ac), 1)} to 1. Don’t add colours beyond these.`, '');
    L.push('## Type', '');
    for (const [k, f] of fontList(s)) {
      const jobs = Object.entries(s.fonts).filter(([, x]) => x.name === f.name).map(([j]) => ({ fd: 'headings', fb: 'text', fm: 'code and figures' })[j]);
      L.push(`- ${f.name} (Google Fonts) for ${jobs.join(' and ')}`);
    }
    L.push('', '| Step | Size | Weight | Line height | Tracking | Font |', '| --- | --- | --- | --- | --- | --- |');
    for (const t of d.type) L.push(`| ${t.name} | ${t.size}px | ${t.weight} | ${t.line} | ${t.track ? t.track + 'em' : 'normal'} | ${s.fonts[t.font].name} |`);
    L.push('', `Load: ${SB.fontUrl(s)}`, '', '## Shape', '');
    L.push(`- Corners: ${d.shape.radius} on panels, ${d.shape['radius-control']} on controls`, `- Lines: ${d.shape['border-width']}`, `- Shadow: ${d.shape.shadow === 'none' ? 'none, depth comes from the surface colour' : rename(d.shape.shadow)}`, `- Base unit: ${d.shape.unit}${d.space.length ? `. Common gaps: ${d.space.map(v => v + 'px').join(', ')}` : ''}`);
    if (btn) L.push(`- Main button: ${btn.h}px tall, ${btn.pad ? `${btn.pad}px side padding, ` : ''}radius ${btn.radius}, ${btn.size}px text at weight ${btn.weight}, filled with the accent`);
    const parts = blocks(d.el);
    if (parts.length) {
      L.push('', '## Layout', '', `Measured on a 600 by 390 canvas. Scale it to fit, and keep the proportions.`, '');
      for (const b of parts) L.push(`- ${b.tag}, ${b.w} by ${b.h} at ${b.x}, ${b.y}${b.text ? `: “${b.text}”` : ''}`);
    }
    L.push('', '## Rules', '', ...s.do.map(x => `- ${x}`), '', '## Avoid', '', `- ${s.no}`, '- No gradients, stock images or emoji that aren’t described above.', '');
    return L.join('\n');
  };

  window.SBX = {
    read, slug,
    formats: { spec, css, tailwind, json, html },
    make: (format, s, el, inks, palette) => window.SBX.formats[format](read(s, el, inks, palette)),
  };
})();

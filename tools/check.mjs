// Headless review tool. No dependencies: talks to Chrome over its debug port.
//   node tools/check.mjs web-01 [--shot out.png] [--from 0 --n 9] [--p 0] [--ids a,b]
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i < 0 ? null : args[i + 1]; };
const here = path.dirname(new URL(import.meta.url).pathname.replace(/%20/g, ' '));
const files = args[0], cols = +(opt('c') || 3);
const url = pathToFileURL(path.join(here, 'sheet.html')) + '?' + new URLSearchParams(
  Object.fromEntries([['f', files], ['c', cols], ['from', opt('from')], ['n', opt('n')], ['p', opt('p')], ['ids', opt('ids')]].filter(x => x[1])));

const dir = mkdtempSync(path.join(tmpdir(), 'sb-'));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const ws = await new Promise(r => { let b = ''; chrome.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) r(m[0]); }); });
const port = new URL(ws).port;
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
const sock = new WebSocket(page.webSocketDebuggerUrl); await new Promise(r => (sock.onopen = r));
let id = 0; const wait = new Map(), errors = [];
sock.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m.result); wait.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); sock.send(JSON.stringify({ id, method, params })); });
const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) errors.push(r.exceptionDetails.exception?.description || 'eval failed'); return r.result?.value; };
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: cols * 608 + 8, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
for (let i = 0; i < 80 && !(await ev('window.READY')); i++) await new Promise(r => setTimeout(r, 150));

const report = await ev(`(${lint})()`);
if (opt('shot')) {
  const h = await ev('document.documentElement.scrollHeight');
  await send('Emulation.setDeviceMetricsOverride', { width: cols * 608 + 8, height: h, deviceScaleFactor: 1, mobile: false });
  await new Promise(r => setTimeout(r, 200));
  writeFileSync(opt('shot'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
}
console.log(errors.length ? 'JS ERRORS\n' + errors.join('\n') : 'no js errors'); console.log(report);
sock.close(); chrome.kill(); await new Promise(r => setTimeout(r, 300)); try { rmSync(dir, { recursive: true, force: true }); } catch {}

function lint() {
  const out = [], C = SB.color;
  const banned = [[/\bInter\b|Space Grotesk|Playfair|Fraunces|Instrument S/, 'overused font'], [/→/, 'arrow glyph'], [/ · /, 'middle-dot meta'], [/—/, 'em dash'],
    [/background-clip:\s*text/, 'gradient text'], [/backdrop-filter/, 'glass'], [/border-left:\s*[3-9]px/, 'side stripe'], [/<img|url\((?!#)/, 'image'], [/lorem|acme|jane doe/i, 'placeholder copy']];
  for (const s of SB.list) {
    const src = s.css + s.html + s.fd + s.fb + (s.fm || '');
    for (const [re, why] of banned) if (re.test(src)) out.push(s.id + ': ' + why);
    for (const m of s.css.matchAll(/\{[^{}]*\}/g)) if (/uppercase/.test(m[0]) && /letter-spacing:\s*\.?\d/.test(m[0])) out.push(s.id + ': tracked caps label');
    if (/class="(?:[^"]* )?s[ "]/.test(s.html)) out.push(s.id + ': class s is reserved for the stage');
    if (s.pals.length < 4) out.push(s.id + ': only ' + s.pals.length + ' palettes');
    for (const p of s.pals) { const d = C.derive(p.inks); for (const [k, a, b] of [['surface', d.ink, d.sf], ['background', d.ib, d.bg], ['accent', d.on, d.ac]]) { const c = C.contrast(a, b); if (!(c >= 4.5)) out.push(`${s.id}/${p.name}: text on ${k} ${c.toFixed(1)}`); } }
    if (!s.do || s.do.length < 3) out.push(s.id + ': needs rules');
  }
  for (const el of document.querySelectorAll('.s')) {
    const name = el.className.slice(4), R = el.getBoundingClientRect();
    for (const n of el.querySelectorAll('*')) {
      const own = [...n.childNodes].filter(c => c.nodeType === 3 && c.data.trim());
      if (!own.length || n.closest('[data-bleed]') || n.closest('svg')) continue;
      const cs = getComputedStyle(n), r = document.createRange(); r.selectNodeContents(n);
      const b = r.getBoundingClientRect(), t = own[0].data.trim().slice(0, 24);
      if (b.right > R.right + 1 || b.bottom > R.bottom + 1 || b.left < R.left - 1 || b.top < R.top - 1) out.push(`${name}: "${t}" leaves the stage`);
      if (parseFloat(cs.fontSize) < 9) out.push(`${name}: "${t}" ${cs.fontSize}`);
      let p = n; while (p && p !== el) { const pc = getComputedStyle(p); if (pc.overflow !== 'visible' && pc.textOverflow !== 'ellipsis') { const q = p.getBoundingClientRect(); if (b.right > q.right + 2 || b.bottom > q.bottom + 3) { out.push(`${name}: "${t}" clipped by ${p.tagName}.${p.className}`); break; } } p = p.parentElement; }
      if (cs.whiteSpace !== 'nowrap' && n.tagName === 'BUTTON' && b.height > parseFloat(cs.fontSize) * 2.2 && n.children.length === 0) out.push(`${name}: button "${t}" wraps`);
    }
    /* Text sitting on top of other text is always a layout bug. */
    const lines = [];
    for (const n of el.querySelectorAll('*')) {
      if (n.closest('[data-bleed]')) continue;
      for (const c of n.childNodes) if (c.nodeType === 3 && c.data.trim()) { const r = document.createRange(); r.selectNodeContents(c); const fs = parseFloat(getComputedStyle(n).fontSize); for (const q of r.getClientRects()) { const pad = Math.max(0, (q.height - fs * 0.72) / 2); lines.push({ n, t: c.data.trim().slice(0, 18), l: q.left, r: q.right, t0: q.top + pad, b: q.bottom - pad }); } }
    }
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j]; if (a.n === b.n && a.t === b.t) continue; if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - Math.max(a.t0, b.t0) > 2) out.push(`${name}: "${a.t}" overlaps "${b.t}"`); }
    for (const f of Object.values(SB.byId[name].fonts)) if (![...document.fonts].some(x => x.family.replace(/"/g, '') === f.name && x.status === 'loaded')) out.push(`${name}: font not loaded/used: ${f.name}`);
  }
  return out.length ? [...new Set(out)].join('\n') : 'lint clean';
}

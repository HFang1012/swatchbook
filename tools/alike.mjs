// How alike do the samples look? Renders every sample in its first palette, shrinks it, and lists the closest pairs.
//   node tools/alike.mjs [--kind web|app] [--top 30] [--p 0]        needs the folder served on http://localhost:4173
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const base = opt('url', 'http://localhost:4173/'), pal = +opt('p', 0), dir = mkdtempSync(path.join(tmpdir(), 'sb-'));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const ws = await new Promise(r => { let b = ''; chrome.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) r(m[0]); }); });
const port = new URL(ws).port, sleep = ms => new Promise(r => setTimeout(r, ms));
const open = async () => {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), sock = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise(r => sock.onopen = r); let id = 0; const w = new Map();
  sock.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { w.get(m.id)(m.result || m); w.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { w.set(++id, r); sock.send(JSON.stringify({ id, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.value;
  await send('Emulation.setDeviceMetricsOverride', { width: 600, height: 390, deviceScaleFactor: 1, mobile: false });
  await send('Page.enable'); await send('Page.navigate', { url: base + 'tools/sheet.html?f=none' }); await sleep(700);
  await ev(`(async()=>{for(const u of ['../js/core.js',...(await(await fetch('../index.html')).text()).match(/samples\\/[^"]+/g).map(x=>'../'+x)])await new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=r;document.head.append(s)});document.body.innerHTML='<div id=a style="position:absolute;left:0;top:0"></div><style id=sty></style>';document.body.style.cssText='margin:0;overflow:hidden';})()`);
  return { send, ev };
};
const tabs = await Promise.all([0, 1, 2, 3].map(open)), all = await tabs[0].ev(`SB.list.map(s=>[s.id,s.kind])`), todo = all.filter(x => !opt('kind') || x[1] === opt('kind')), out = [];
await Promise.all(tabs.map(async t => {
  for (let x; x = todo.shift();) {
    await t.ev(`(async()=>{const s=SB.byId['${x[0]}'],h=document.getElementById('a'),el=document.createElement('div');h.replaceChildren(el);const [r,f]=SB.lift(s.css);document.getElementById('sty').textContent='.s-'+s.id+'{'+r+'}.s,.s *{transition:none!important;animation:none!important}';SB.mount(s,el,s.pals[Math.min(${pal},s.pals.length-1)].inks);await document.fonts.ready;await new Promise(r=>setTimeout(r,60))})()`);
    const shot = (await t.send('Page.captureScreenshot', { format: 'png' })).data;
    const v = await t.ev(`(async()=>{const i=new Image;i.src='data:image/png;base64,${shot}';await i.decode();const c=new OffscreenCanvas(30,20).getContext('2d');c.imageSmoothingQuality='high';c.drawImage(i,0,0,30,20);const d=c.getImageData(0,0,30,20).data,o=[];for(let k=0;k<d.length;k+=4){const f=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,r=f(d[k]),g=f(d[k+1]),b=f(d[k+2]),l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);o.push(+(.2105*l+.7936*m-.0041*s).toFixed(4),+((1.978*l-2.4286*m+.4506*s)*1.6).toFixed(4),+((.0259*l+.7828*m-.8087*s)*1.6).toFixed(4))}return o})()`);
    out.push({ id: x[0], kind: x[1], v });
  }
}));
chrome.kill(); await sleep(200); try { rmSync(dir, { recursive: true, force: true }); } catch {}
const d = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2; return Math.sqrt(s / (a.length / 3)); };
const pairs = [], near = new Map();
for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) if (out[i].kind === out[j].kind) { const q = d(out[i].v, out[j].v); pairs.push([q, out[i].id, out[j].id]); for (const [a, b] of [[i, j], [j, i]]) if (!(near.get(out[a].id)?.[0] < q)) near.set(out[a].id, [q, out[b].id]); }
pairs.sort((a, b) => a[0] - b[0]);
for (const k of ['web', 'app']) { const n = out.filter(o => o.kind === k).map(o => near.get(o.id)[0]).sort((a, b) => a - b), all = pairs.filter(p => out.find(o => o.id === p[1]).kind === k).map(p => p[0]); if (n.length) console.log(k, 'distance to closest twin: median', n[n.length >> 1].toFixed(3), 'lowest tenth', n[n.length / 10 | 0].toFixed(3), '| any two: average', (all.reduce((a, b) => a + b) / all.length).toFixed(3)); }
console.log(pairs.slice(0, +opt('top', 30)).map(p => `${p[0].toFixed(3)} ${p[1]} ~ ${p[2]}`).join('\n'));
console.log('most twin-like:', Object.entries(pairs.slice(0, 400).reduce((a, p) => { a[p[1]] = (a[p[1]] || 0) + 1; a[p[2]] = (a[p[2]] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 70).map(x => x.join(' ')).join(', '));

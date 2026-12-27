/* Desktop apps: themed shapes, everyday content */
{
const solid = (d, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="currentColor"><path d="${d}"/></svg>`;

app({
  id: 'stepgrid', n: 'Step grid', fam: 'Themed', is: 'A drum machine grid with beats grouped in fours',
  p: ['Teal pads: 1a1d1e 252a2b e6eaeb 58b0b0 d99a5c', 'Coral pads: 1b1a1b 282628 ebe8e9 df7466 8fa3bd', 'Lime pads: 1b1c18 282922 eaebe2 b3bf5e 8c9fc4', 'Light: dfdcdd f8f6f7 1b1a1b b23c30 3f5f8c'],
  fd: 'Chakra Petch|400;500;600', v: { r: '5px', rb: '5px', bw: '1px', sh: 'none', sp: '4px' },
  css: `
.h{position:absolute;left:22px;right:20px;top:0;height:78px;display:flex;align-items:center;gap:16px}.h button{width:46px;height:46px;border-radius:var(--rb);background:var(--ac);color:var(--on);display:grid;place-items:center}.h b{font-weight:500;font-size:40px;letter-spacing:-.05em;line-height:1}.h span{color:var(--mb);line-height:1.3}.h .k{margin-left:18px}.h .wc{margin-left:auto;color:var(--mb);align-self:start;margin-top:18px}
.g{position:absolute;left:22px;top:84px;display:grid;grid-template-columns:62px repeat(16,26px);gap:7px 4px;align-items:center}.g p{font-weight:500}.g i{height:34px;border-radius:var(--r);background:var(--sf);cursor:pointer;transition:scale .1s}.g i.e{background:var(--ln)}.g i.on{background:var(--ac)}.g i.on.b{background:var(--ac2)}.g i.s2{background:color-mix(in srgb,var(--ac) 45%,var(--sf))}.g i:hover{scale:.92}
.n{position:absolute;left:323px;top:78px;width:36px;height:250px;border:1.5px solid var(--ib);border-radius:8px}
.f{position:absolute;left:88px;top:340px;display:flex;gap:4px}.f a{width:116px;height:28px;border-radius:var(--r);background:var(--sf);line-height:28px;padding-left:10px;color:var(--mut)}.f a.on{background:var(--ink);color:var(--bg);font-weight:600}`,
  html: `
<header class="h"><button>${solid('M4 2.500h3v11H4zM9 2.500h3v11H9z', 18)}</button><b>96</b><span>beats a<br>minute</span><span class="k">Swing<br><em style="font-style:normal;color:var(--ib)">a little</em></span>${wc('sq')}</header>
<section class="g">${each([['Kick', 'x---x---x--sx---'], ['Snare', '----b-------b--s'], ['Hat', 'x-x-x-x-x-x-x-xx'], ['Clap', '----------------'], ['Low', 'x--x--x---x--x--'], ['Bell', '--b-----s-b-----']], ([n, s]) => `<p>${n}</p>${[...s].map((c, i) => `<i class="${c === 'x' ? 'on' : c === 'b' ? 'on b' : c === 's' ? 's2' : (i >> 2) % 2 ? '' : 'e'}"></i>`).join('')}`)}</section><i class="n"></i>
<nav class="f"><a class="on">Verse</a><a>Verse, busier</a><a>Break</a><a>Empty</a></nav>`,
  do: ['Pads are 26 by 34px. Every group of four switches between two greys.', 'The playing column is a 1.5px outline that spans all six rows.', 'A softer hit is the same accent at 45%.'],
  no: 'No LEDs, no knobs, no brushed metal.',
});

app({
  id: 'patchcords', n: 'Patch cords', fam: 'Themed', is: 'An automation app where cables join triggers to actions',
  p: ['Two cords: 1a1b1c 262829 e8e9ea df8a54 6fa0c4', 'Moss cords: 1b1c19 272924 e9eae4 a6b263 c98399', 'Teal cords: 191d1d 242a2a e5eaea 5fb3a6 d5a159', 'Light: e3e4e4 fafafa 1a1b1c b1551b 2b648c'],
  fd: 'Overpass|400;600;700', v: { r: '8px', rb: '50%', bw: '5px', sh: '0 3px 5px rgb(0 0 0/.35)', sp: '8px' },
  css: `
font-size:14px;
.h{position:absolute;left:24px;right:20px;top:16px;display:flex;align-items:center;gap:12px}.h b{font-weight:700;font-size:18px;letter-spacing:-.02em}.h span{color:var(--mb)}.h .wc{margin-left:auto;color:var(--mb)}
.c{position:absolute;top:58px;width:196px;display:grid;gap:8px}.c p{height:56px;background:var(--sf);border-radius:var(--r);padding:11px 16px;font-weight:600;line-height:1.25;color:var(--ink)}.c p span{display:block;font-weight:400;color:var(--mut);font-size:13px}
.a{left:24px}.b{right:24px}.b p{padding-left:44px}
svg.w{position:absolute;inset:0;pointer-events:none;filter:drop-shadow(0 4px 3px rgb(0 0 0/.3))}`,
  html: (() => { const L = [86, 150, 214, 278, 342], j = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="var(--ln)"/><circle cx="${x}" cy="${y}" r="5.500" fill="var(--bg)"/>`; const cord = (a, b, c, s) => `<path d="M202 ${L[a]}C${270 + s} ${L[a] + 96} ${330 - s} ${L[b] + 96} 398 ${L[b]}" fill="none" stroke="var(--${c})" stroke-width="6" stroke-linecap="round"/><circle cx="202" cy="${L[a]}" r="8.500" fill="var(--${c})"/><circle cx="398" cy="${L[b]}" r="8.500" fill="var(--${c})"/><circle cx="202" cy="${L[a]}" r="3" fill="var(--bg)"/><circle cx="398" cy="${L[b]}" r="3" fill="var(--bg)"/>`; return `
<header class="h"><b>When this happens, do that</b><span>4 joined</span>${wc('ring')}</header>
<section class="c a">${each([['Form sent', 'from the website'], ['New file', 'in Contracts'], ['Every Monday', 'at 8:00'], ['Low stock', 'under ten left'], ['Missed call', 'nothing yet']], ([a, b]) => `<p>${a}<span>${b}</span></p>`)}</section>
<section class="c b">${each([['Tell the team', 'in Launch'], ['Add a row', 'in Orders'], ['Send a letter', 'the short one'], ['Make a folder', 'by customer'], ['Wait', 'then carry on']], ([a, b]) => `<p>${a}<span>${b}</span></p>`)}</section>
${svg(600, 390, L.map(y => j(202, y) + j(398, y)).join('') + cord(0, 1, 'ac', 0) + cord(1, 3, 'ac2', 10) + cord(2, 0, 'ac', -10) + cord(3, 2, 'ac2', 0), 'class="w"')}`; })(),
  do: ['Cables are 6px curves that sag 96px below their ends and cross freely.', 'Sockets are 22px rings on the inside edge of each block.', 'Two accents alternate so crossing cables stay readable.'],
  no: 'No boxes with ports on a dotted grid, no arrows.',
});

app({
  id: 'scopetrace', n: 'Scope trace', fam: 'Themed', is: 'A live readings app drawn on a squared screen with two dials',
  p: ['Pale green: 1a1c1b 212624 e4eae6 8fc7a5 d69c5b', 'Amber: 1b1a18 26231e eae6dc dcab56 86a7b4', 'Ice: 191c1f 21272b e4e9ec 8cbfd9 cf8b73', 'Light: e2e6e3 f9fbfa 1a1c1b 23694a 91500f'],
  fd: 'B612|400;700', fm: 'B612 Mono|400;700|monospace', v: { r: '16px', rb: '50%', bw: '1px', sh: 'none', sp: '12px' },
  css: `
.s1{position:absolute;left:20px;top:20px;width:416px;height:300px;background:var(--sf);border-radius:var(--r);overflow:hidden}.s1 svg{position:absolute;inset:0}.s1 text{font:400 12px/1 var(--fm);fill:var(--mut)}
.d{position:absolute;right:20px;top:20px;bottom:20px;width:124px;display:flex;flex-direction:column;align-items:center}.d .wc{align-self:flex-end;color:var(--mb);margin-bottom:16px}.d p{font-weight:700;margin:4px 0 14px;text-align:center;line-height:1.3}.d p span{display:block;font-weight:400;color:var(--mb)}.d svg.k{cursor:grab;transition:rotate .3s}.d svg.k:hover{rotate:8deg}
.d button{margin-top:auto;width:100%;height:40px;border-radius:8px;background:var(--ac);color:var(--on);font-weight:700;text-align:center}
.f{position:absolute;left:20px;width:416px;bottom:20px;display:flex;justify-content:space-between;font:400 14px/1.3 var(--fm)}.f span{color:var(--mb);font-family:var(--fb);margin-right:7px;font-size:13px}`,
  html: (() => { const r = rnd(4); const y = i => 150 - 62 * Math.sin(i / 9.5) * (1 + .25 * Math.sin(i / 31)) - (i % 60 > 36 && i % 60 < 42 ? 44 : 0) + (r() - .5) * 5; const pts = Array.from({ length: 209 }, (_, i) => `${i * 2} ${y(i).toFixed(1)}`); const dial = a => { const [x, yy] = polar(38, 38, 22, a); return svg(76, 76, `${ticks ? Array.from({ length: 11 }, (_, i) => { const [a1, b1] = polar(38, 38, 36, -130 + i * 26), [a2, b2] = polar(38, 38, 32, -130 + i * 26); return `<path d="M${a1} ${b1}L${a2} ${b2}" stroke="var(--mb)" stroke-width="1.500"/>`; }).join('') : ''}<circle cx="38" cy="38" r="26" fill="var(--sf)"/><path d="M38 38L${x} ${yy}" stroke="var(--ib)" stroke-width="3.500" stroke-linecap="round"/>`, 'class="k"'); }; return `
<section class="s1">${svg(416, 300, `<path d="${rep(9, i => `M${8 + i * 50} 0V300`)}${rep(6, i => `M0 ${25 + i * 50}H416`)}" stroke="var(--ln)"/><path d="M0 150H416M208 0V300" stroke="var(--mut)" stroke-dasharray="1 9" stroke-width="7" opacity=".7"/><path d="M0 74H416" stroke="var(--ac2)" stroke-dasharray="6 5"/><path d="M${pts.join('L')}" fill="none" stroke="var(--ac)" stroke-width="2.500" stroke-linejoin="round"/><text x="14" y="66" style="fill:var(--ink)">upper limit</text><text x="334" y="288">10 s a box</text>`)}</section>
<footer class="f"><p><span>Now</span>41.8</p><p><span>Lowest</span>28.1</p><p><span>Highest</span>63.5</p><p><span>Over</span>4 times</p></footer>
<aside class="d">${wc('thin')}${dial(-50)}<p>Height<span>10 a box</span></p>${dial(74)}<p>Speed<span>10 s a box</span></p><button>Hold</button></aside>`; })(),
  do: ['The screen is a rounded panel ruled in 50px squares, dashed through the middle.', 'Dials are flat discs with one 3.5px line and 11 ticks.', 'The limit is a dashed line in the second accent, labelled in words.'],
  no: 'No green glow, no scan lines, no bevels.',
});

app({
  id: 'rangerings', n: 'Range rings', fam: 'Themed', is: 'Tasks placed by how soon they’re due, closest in the middle',
  p: ['Olive: 1b1c19 262823 e9eae4 a3b266 d68d5c', 'Teal: 191d1e 23292a e5eaeb 63aeb0 d5a45e', 'Clay: 1c1a19 282422 ebe7e4 d57f5e 90a8b8', 'Light: eff0ea ffffff 1b1c19 5e6d1c a04c1c'],
  fd: 'Saira Semi Condensed|400;500;600', v: { r: '50%', rb: '6px', bw: '1px', sh: 'none', sp: '58px' },
  css: `
font-size:14px;
svg.r{position:absolute;left:0;top:0}svg.r text{font:500 13.5px/1 var(--fd);fill:var(--ib)}svg.r text.m{font-weight:400;fill:var(--mb);font-size:12.5px}
.l{position:absolute;right:22px;top:18px;bottom:20px;width:158px;display:flex;flex-direction:column}.l .wc{margin-left:auto;color:var(--mb)}.l h1{font-weight:500;font-size:27px;line-height:1.05;letter-spacing:-.03em;margin:26px 0 5px}.l p{color:var(--mb);line-height:1.4}.l div{margin-top:auto;display:grid;gap:7px}.l a{display:flex;align-items:center;gap:9px;color:var(--mb)}.l button{margin-top:14px;height:38px;background:var(--ac2);color:var(--on2);border-radius:var(--rb);font-weight:600;text-align:center}`,
  html: `
${svg(420, 390, `<circle cx="200" cy="200" r="174" fill="color-mix(in srgb,var(--sf) 45%,var(--bg))"/><circle cx="200" cy="200" r="116" fill="var(--sf)"/><circle cx="200" cy="200" r="58" fill="var(--ln)"/><path d="M200 200L${polar(200, 200, 174, 18)}A174 174 0 0 1 ${polar(200, 200, 174, 62)}z" fill="var(--ac)" opacity=".2"/><path d="M200 26V374M26 200H374" stroke="var(--ln)"/><text class="m" x="205" y="154">today</text><text class="m" x="205" y="96">this week</text><text class="m" x="205" y="39">this month</text>
<path d="M221 177h13v13h-13z" fill="var(--ac2)" transform="rotate(45 227 183)"/><text x="243" y="188">Send the quote</text><circle cx="170" cy="222" r="6.500" fill="var(--ac)"/><text x="112" y="244">Ring Omar</text><circle cx="262" cy="122" r="6.500" fill="var(--ac)"/><text x="276" y="127">Book the hall</text><circle cx="118" cy="146" r="6.500" fill="var(--ac)"/><text x="66" y="134">Pay rent</text><path d="M242 282l8 14h-16z" fill="var(--mb)"/><text x="256" y="295">Print cards</text><path d="M96 312l8 14H88z" fill="var(--mb)"/><text x="112" y="325">Renew insurance</text><path d="M66 92l8 14H58z" fill="var(--mb)" transform="translate(16 6)"/><text x="62" y="86" class="m">Order paper</text><circle cx="200" cy="200" r="4" fill="var(--ib)"/>`, 'class="r"')}
<aside class="l">${wc('dia')}<h1>Send the quote</h1><p>Due at five, about forty minutes of work.</p><div><a>${svg(14, 14, '<path d="M7 1l6 6-6 6-6-6z" fill="var(--ac2)"/>')}Next</a><a>${svg(14, 14, '<circle cx="7" cy="7" r="5.500" fill="var(--ac)"/>')}Yours</a><a>${svg(14, 14, '<path d="M7 1l6 11H1z" fill="var(--mb)"/>')}Waiting for someone</a><button>Start it</button></div></aside>`,
  do: ['Three flat discs, each a step lighter toward the middle: month, week, today.', 'Shapes say who has it: diamond, circle, triangle.', 'A 44 degree wedge at 20% tint marks the hours you have free.'],
  no: 'No spinning sweep, no neon, no crosshair.',
});

app({
  id: 'twinpanes', n: 'Twin panes', fam: 'Themed', is: 'A two-sided file commander run from the keyboard',
  p: ['Slate blue: 1a1c22 242833 dfe3ec 8aa8e6 d8b05c', 'Amber text: 1b1a17 27241d e8dfc9 dba44b 8faf8d', 'Grey green: 1a1d1b 242a27 dfe8e2 86bf98 d59a68', 'Light: e8ebf2 fbfcfe 1a1c22 2a4fa8 805c0a'],
  fd: 'Cousine|400;700|monospace', v: { r: '0px', rb: '0px', bw: '3px', sh: 'none', sp: '12px' },
  css: `
font-size:13px;line-height:21px;
.p{position:absolute;top:26px;width:288px;height:310px;border:3px double var(--mut);padding:10px 0 0}.p>b{position:absolute;top:-11px;left:16px;background:var(--bg);padding:0 8px;color:var(--mb);font-weight:400}.p p{display:grid;grid-template-columns:1fr 60px 54px;padding:0 13px;white-space:pre}.p p span{text-align:right;color:var(--mb)}.p p.d{color:var(--at)}.p p.m{color:color-mix(in srgb,var(--ac2) 90%,var(--ib))}.p p.on{background:var(--ac);color:var(--on)}.p p.on span{color:var(--on)}.p.a>b{color:var(--ib)}.p.a{border-color:var(--ib)}.p u{position:absolute;left:13px;right:13px;bottom:5px;border-top:1px solid var(--ln);text-decoration:none;color:var(--mb);padding-top:3px}
.f{position:absolute;left:0;right:0;bottom:0;height:40px;background:var(--sf);display:grid;grid-template-columns:repeat(7,1fr) 72px;align-items:center;padding:0 10px}.f a{white-space:nowrap}.f a b{color:var(--at);font-weight:700;margin-right:5px}.f .wc{justify-self:end;color:var(--mut)}`,
  html: (() => { const R = ([n, s, d, c]) => `<p class="${c || ''}">${n}<span>${s}</span><span>${d}</span></p>`; return `
<section class="p a" style="left:8px"><b>work/letters</b>${each([['..', 'up', '', 'd'], ['old/', 'folder', '2 Nov', 'd'], ['sent/', 'folder', '19 Dec', 'd'], ['anna.txt', '4 K', '24 Dec'], ['bank.txt', '2 K', '24 Dec', 'on'], ['council.txt', '7 K', '21 Dec', 'm'], ['landlord.txt', '3 K', '18 Dec', 'm'], ['notes.txt', '11 K', '12 Dec'], ['paul.txt', '2 K', '9 Dec'], ['stamps.csv', '1 K', '1 Dec']], R)}<u>2 marked, 10 K</u></section>
<section class="p" style="right:8px"><b>backup/2026</b>${each([['..', 'up', '', 'd'], ['jan-jun/', 'folder', '1 Jul', 'd'], ['jul-dec/', 'folder', '26 Dec', 'd'], ['anna.txt', '4 K', '24 Dec'], ['index.txt', '6 K', '26 Dec'], ['notes.txt', '9 K', '30 Nov']], R)}<u>212 G free</u></section>
<footer class="f">${each(['View', 'Edit', 'Copy', 'Move', 'New', 'Delete', 'Quit'], (t, i) => `<a><b>${i + 3}</b>${t}</a>`)}${wc('x')}</footer>`; })(),
  do: ['Two panes with 3px double borders. The active one’s border is brighter.', 'The path sits in the border, like a label on a drawer.', 'Number keys along the foot do everything.'],
  no: 'No icons, no pure blue screen, no rounded corners.',
});

{
  const SEG = { a: 'M9 2h26l-5 6H14z', b: 'M37 4v28l-3 3-3-3V10z', c: 'M37 40v28l-6-6V41l3-3z', d: 'M9 70h26l-5-6H14z', e: 'M7 40v28l6-6V41l-3-3z', f: 'M7 4v28l3 3 3-3V10z', g: 'M14 33h16l4 3-4 3H14l-4-3z' };
  const D = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const dig = (n, x) => `<g transform="translate(${x} 0) skewX(-5)">${Object.entries(SEG).map(([k, d]) => `<path d="${d}" fill="var(--ink)" opacity="${n !== null && D[n].includes(k) ? 1 : .07}"/>`).join('')}</g>`;
  app({
    id: 'segmentclock', n: 'Segment clock', fam: 'Themed', is: 'A lap timer with seven-part digits and faint unlit parts',
    p: ['Smoke: 1b1c1b 2b2e2c dfe4dd d99a55', 'Blue glass: 1a1c20 292e36 dde3ec 7fa5e0', 'Red glass: 1c1a1a 2f2928 ebdedb dd7a68', 'Light: d9dcd6 c3cabb 1b1c1b 9a4f0c'],
    fd: 'Titillium Web|400;600;700', v: { r: '12px', rb: '99px', bw: '2px', sh: 'inset 0 2px 5px rgb(0 0 0/.35)', sp: '10px' },
    css: `
font-size:14px;
.s1{position:absolute;left:24px;right:24px;top:52px;height:176px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);color:var(--ink)}.s1 svg{position:absolute;left:30px;top:44px}.s1 p{position:absolute;left:30px;right:26px;top:13px;display:flex;gap:18px;font-weight:600;font-size:13px}.s1 p span{opacity:.2}.s1 p em{font-style:normal;margin-left:auto}
.h{position:absolute;left:26px;right:22px;top:14px;display:flex;align-items:center}.h b{font-weight:700;font-size:15px}.h .wc{margin-left:auto;color:var(--mb)}
.l{position:absolute;left:24px;bottom:24px;width:300px}.l p{display:grid;grid-template-columns:60px 1fr 60px;align-items:center;height:29px;gap:12px;font-variant-numeric:tabular-nums}.l p i{height:6px;background:var(--ln)}.l p i::before{content:"";display:block;height:6px;width:var(--w);background:var(--mb)}.l p.on i::before{background:var(--ac)}.l p.on{font-weight:700}.l p em{font-style:normal;text-align:right}
.b{position:absolute;right:24px;bottom:28px;display:flex;gap:12px}.b button{width:92px;height:92px;border-radius:50%;background:var(--sf);color:var(--ink);font-weight:700;font-size:16px;text-align:center;transition:scale .12s}.b button:active{scale:.95}.b button:last-child{background:var(--ac);color:var(--on)}`,
    html: `
<header class="h"><b>Lane 4, 400 metres</b>${wc('pills')}</header><section class="s1"><p>LAP<span>SPLIT</span><span>COUNT DOWN</span><em>4 of 8</em></p>${svg(500, 110, `<g transform="scale(1.500)">${dig(null, 4)}${dig(5, 50)}<path d="M100 22h7v7h-7zM98 46h7v7h-7z" fill="var(--ink)"/>${dig(1, 112)}${dig(8, 158)}<path d="M205 65h7v7h-7z" fill="var(--ink)"/><g transform="translate(216 19) scale(.74)">${dig(4, 2)}${dig(7, 48)}</g></g>`)}</section>
<section class="l">${each([['Lap 1', '78%', '1:18.4'], ['Lap 2', '84%', '1:21.0'], ['Lap 3', '72%', '1:16.9', 'on']], ([n, w, t, c]) => `<p class="${c || ''}">${n}<i style="--w:${w}"></i><em>${t}</em></p>`)}</section><nav class="b"><button>Lap</button><button>Stop</button></nav>`,
    do: ['Digits are seven shapes each, leaning 5 degrees. Unlit parts stay at 7%.', 'The glass is one tone lighter than the case with a soft inner shadow.', 'Two 92px round buttons, the right one in the accent.'],
    no: 'No glowing red, no digital-clock font.',
  });
}

app({
  id: 'roomstext', n: 'Rooms in text', fam: 'Themed', is: 'An adventure drawn with letters, with a plain log beside it',
  p: ['Frost: 1a1c20 23272e dadfe8 8fb0de d5a267', 'Lantern: 1a1a19 242422 dcd9cf dcab58 8aa3b5', 'Cellar: 191c1a 222724 d7dfd9 85b98f d08a63', 'Light: f1efe8 ffffff 1a1a19 8a5b0a 345d7a'],
  fd: 'VT323|400|monospace', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
font-size:19px;line-height:20px;
.m{position:absolute;left:22px;top:20px;white-space:pre;font:400 21px/19px var(--fd);color:var(--mb)}.m b{font-weight:400;color:var(--at)}.m i{font-style:normal;color:color-mix(in srgb,var(--ac2) 92%,var(--ib))}.m u{text-decoration:none;color:var(--ib)}
.l{position:absolute;left:378px;right:20px;top:18px;bottom:80px;display:flex;flex-direction:column}.l .wc{margin-left:auto;color:var(--mb);flex:none}.l p{margin-top:9px;color:var(--mb)}.l p:last-child{color:var(--ib)}.l p:first-of-type{margin-top:auto}
.f{position:absolute;left:0;right:0;bottom:0;height:64px;background:var(--sf);display:flex;align-items:center;gap:26px;padding:0 22px;color:var(--mut)}.f b{font-weight:400;color:var(--ink)}.f span{display:flex;gap:3px;align-items:center}.f span i{width:9px;height:16px;background:var(--ln)}.f span i.a{background:var(--ac)}.f span b{margin-right:7px}.f em{font-style:normal;margin-left:auto}`,
  html: `
<pre class="m" style="margin:0">  #########          ######
  #.......#          #....#
  #.<i>*</i>.....+####      #..<i>k</i>.#
  #.......#   #      #....#
  ####+####   ########+####
     #<u>.</u>#
     #<u>.</u>########
   ###<u>.</u>###....#
   #<u>.......</u>...<i>?</i>#
   #<u>...</u><b>@</b><u>...</u>#....#
   #<u>.......</u>######
   #<u>..</u><i>r</i><u>....</u>#
   #######+#</pre>
<aside class="l">${wc('bars')}<p>You find a dry match.</p><p>The door to the north sticks, then gives.</p><p>A rat looks at you and doesn’t move. It has something shiny.</p></aside>
<footer class="f"><span><b>Health</b>${rep(8, i => `<i class="${i < 6 ? 'a' : ''}"></i>`)}</span><span><b>Light</b>${rep(8, i => `<i class="${i < 3 ? 'a' : ''}"></i>`)}</span><em><b>I</b> bag, <b>E</b> touch, <b>?</b> help</em></footer>`,
  do: ['The map is characters only. What your light reaches is bright, the rest is muted.', 'Things you can touch use the second accent.', 'Bars are eight blocks each.'],
  no: 'No green on black, no blinking cursor.',
});

app({
  id: 'tapesum', n: 'Tape sum', fam: 'Themed', is: 'A calculator with a paper roll that keeps every line',
  p: ['Bakelite: 1b1918 2a2624 ece7df cf7f55 8aa39a', 'Office blue: 1a1c1f 282c31 eaecee 789fc9 d2a25d', 'Moss: 1a1c19 282b26 ebece6 8fae72 cd8a80', 'Light: cfcbc4 f8f6f1 1b1918 a9481a 38604f'],
  fd: 'Cutive Mono|400|monospace', fb: 'Josefin Sans|400;600;700', v: { r: '50%', rb: '14px', bw: '0px', sh: '0 3px 0 rgb(0 0 0/.35)', sp: '8px' },
  css: `
.t{position:absolute;left:28px;top:0;width:206px;height:330px;background:var(--ink);color:var(--bg);font:400 17px/25px var(--fd);padding:14px 20px 0;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:18px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}.t p{display:flex;justify-content:space-between;white-space:pre}.t p.r{color:color-mix(in srgb,var(--ac) 62%,black)}.t p.s2{border-top:1.5px solid var(--bg);margin-top:4px;padding-top:4px}.t p span{font:400 13.5px/27px var(--fb)}
.b{position:absolute;left:14px;top:330px;width:234px;height:42px;background:var(--sf);border-radius:0 0 var(--rb) var(--rb)}.b::before{content:"";position:absolute;left:0;right:0;top:0;height:7px;background:var(--mut)}.b p{position:absolute;left:16px;top:17px;color:var(--mut);font-size:14px}
.k{position:absolute;right:28px;bottom:22px;display:grid;grid-template-columns:repeat(5,54px);grid-auto-rows:54px;gap:9px}.k button{border-radius:var(--r);background:var(--sf);color:var(--ink);font:600 21px/56px var(--fb);box-shadow:var(--sh);text-align:center;padding-top:3px;transition:.08s}.k button:active{translate:0 3px;box-shadow:none}.k .o{background:var(--ln)}.k .a{background:var(--ac);color:var(--on);grid-row:span 2;border-radius:27px;padding-top:32px}.k .c{background:var(--ac2);color:var(--on2)}.k .w{grid-column:span 2;border-radius:27px}
.h{position:absolute;right:28px;top:16px;width:306px;display:flex;align-items:center}.h b{font:400 42px/1 var(--fd);letter-spacing:-.08em}.h .wc{margin-left:auto;color:var(--mb);align-self:start}`,
  html: `
<section class="t"><p><span>rent</span>1,240.00 +</p><p><span>power</span>86.40 +</p><p><span>water</span>31.15 +</p><p class="r"><span>refund</span>18.00 -</p><p class="s2"><span>so far</span>1,339.55</p><p>&nbsp;</p><p><span>split by 3</span>446.52</p><p><span>food</span>212.80 +</p></section><div class="b"><p>Tear off</p></div>
<header class="h"><b>659.32</b>${wc('x')}</header>
<section class="k">${each([['7'], ['8'], ['9'], ['÷', 'o'], ['C', 'c'], ['4'], ['5'], ['6'], ['×', 'o'], ['%', 'o'], ['1'], ['2'], ['3'], ['−', 'o'], ['+', 'a'], ['0', 'w'], ['.'], ['=', 'o']], ([t, c]) => `<button class="${c || ''}">${t}</button>`)}</section>`,
  do: ['Every line stays on the roll and can have a word beside it.', 'Keys are 54px discs with a 3px hard shadow that vanishes when pressed.', 'Plus is a double-height pill, because you press it most.'],
  no: 'No glossy keys, no torn-paper texture.',
});

app({
  id: 'carriage', n: 'Carriage', fam: 'Themed', is: 'A writing app that types onto paper behind a roller',
  p: ['Ribbon: 1b1a19 292725 ebe7df c65f50 8b9f8a', 'Navy ribbon: 1a1b20 282a31 e8e9ec 7d95d6 cda566', 'Forest: 1a1c1a 272a27 e9ebe5 79a678 cf8c66', 'Light: d5d1c9 faf8f3 1b1a19 a03527 3f5d42'],
  fd: 'Special Elite|400', fb: 'Courier Prime|400;700|monospace', v: { r: '50%', rb: '20px', bw: '2px', sh: '0 6px 18px rgb(0 0 0/.4)', sp: '27px' },
  css: `
.p{position:absolute;left:84px;top:0;width:432px;height:252px;background:var(--ink);color:var(--bg);box-shadow:var(--sh);font:400 17.5px/27px var(--fd);padding:26px 44px 0;overflow:hidden}.p p{white-space:nowrap}.p i{font-style:normal;position:relative;top:var(--y);display:inline-block}.p u{text-decoration:none;color:color-mix(in srgb,var(--ac) 72%,black)}.p s{text-decoration-thickness:2px}
.r{position:absolute;left:36px;right:36px;top:252px;height:46px;background:var(--sf);border-radius:23px;box-shadow:0 -2px 0 var(--bg)}.r::before,.r::after{content:"";position:absolute;top:3px;width:18px;height:40px;background:repeating-linear-gradient(0deg,var(--mut) 0 2px,var(--ln) 2px 5px)}.r::before{left:-24px;border-radius:5px 0 0 5px}.r::after{right:-24px;border-radius:0 5px 5px 0}.r b{position:absolute;left:50%;top:-12px;width:46px;height:20px;margin-left:21px;background:var(--mut);clip-path:polygon(0 100%,18% 0,40% 0,40% 60%,60% 60%,60% 0,82% 0,100% 100%)}
.r svg{position:absolute;left:48px;top:13px}
.f{position:absolute;left:36px;right:36px;bottom:16px;display:flex;align-items:center;gap:22px;height:48px;color:var(--mb);font-size:14px}.f a{display:flex;align-items:center;gap:8px}.f a i{width:22px;height:22px;border-radius:50%;background:var(--k)}.f a.on i{outline:2px solid var(--ib);outline-offset:3px}.f .wc{margin-left:auto}.f b{font-weight:700;color:var(--ib)}
.w{position:absolute}`,
  html: `
<section class="p"><p>Dear Mr Hallam,</p><p>&nbsp;</p><p>Thank you for the <i style="--y:-1.500px">c</i>hair. It arrived on</p><p>Thursday with three legs, whi<i style="--y:1.500px">c</i>h is one</p><p><s>less then</s> fewer than we agreed.</p><p>&nbsp;</p><p><u>Please send the other one.</u> I am</p><p>sitting very care</p></section>
<div class="r">${svg(432, 20, `${rep(44, i => `<path d="M${4 + i * 9.8} 20v-${i % 5 ? 7 : 14}" stroke="var(--mut)" stroke-width="1.500"/>`)}<path d="M204 0l6 10h-12z" fill="var(--ac)"/>`)}<b></b></div>
<footer class="f"><a class="on"><i style="--k:var(--ink)"></i>Black</a><a><i style="--k:var(--ac)"></i>Red</a><span><b>41</b> words, no going back</span>${wc('line')}</footer>`,
  do: ['The page rises from behind a 46px roller with a ruled margin scale.', 'A few letters sit 1.5px off the line. Mistakes are struck through, never deleted.', 'Ink colour is the only setting.'],
  no: 'No paper texture, no key sounds panel, no brass.',
});

app({
  id: 'ringbinder', n: 'Ring binder', fam: 'Themed', is: 'A notebook with rings down the middle and tabs on the edge',
  p: ['School: 1b1c1e 2a2c2f ebecea cf7762 7f9ec0', 'Field: 1a1c19 282b26 eaece5 9cb069 c98a6b', 'Lab: 191d1d 272c2c e8ecec 62aca4 d3a35d', 'Light: c9ccd0 fbfbf9 1b1c1e ad4531 2f5c8a'],
  fd: 'Patrick Hand|400|cursive', fb: 'Sarabun|400;500;600', v: { r: '10px', rb: '0 8px 8px 0', bw: '7px', sh: '0 10px 26px rgb(0 0 0/.35)', sp: '26px' },
  css: `
.b{position:absolute;top:22px;bottom:22px;background:var(--sf);color:var(--ink)}.b.l{left:22px;width:254px;border-radius:var(--r) 3px 3px var(--r);padding:20px 40px 0 24px}.b.r{left:282px;width:262px;border-radius:3px 0 0 3px;padding:20px 22px 0 42px}
.b h1{font:400 28px/1.1 var(--fd);margin-bottom:6px}.b p{font:400 17.5px/26px var(--fd)}.b p.m{color:var(--mut)}.b.r{background:repeating-linear-gradient(transparent 0 25px,var(--ln) 25px 26px) 0 54px no-repeat,var(--sf)}.b.r p{height:26px}
.b li{display:flex;gap:10px;align-items:center;height:32px;font:400 17.5px/1 var(--fd)}.b li::before{content:"";width:16px;height:16px;border:2px solid var(--mut);border-radius:3px}.b li.d{color:var(--mut)}.b li.d::before{background:var(--ac);border-color:var(--ac)}
.h{position:absolute;left:262px;top:46px;bottom:46px;width:34px;display:flex;flex-direction:column;justify-content:space-between}.h i{height:11px;border-radius:6px;background:var(--mut);box-shadow:0 2px 0 var(--bg)}.h i::before,.h i::after{content:"";position:absolute;width:13px;height:13px;border-radius:50%;background:var(--bg);margin:-1px 0 0 -6px;z-index:-1}.h i::after{margin-left:27px}
.t{position:absolute;left:544px;top:40px;display:grid;gap:5px}.t a{width:34px;height:62px;border-radius:var(--rb);background:var(--k);color:var(--tx);writing-mode:vertical-rl;text-align:center;line-height:34px;font-weight:600;transition:width .2s;cursor:pointer}.t a.on,.t a:hover{width:42px}
.w{position:absolute;right:16px;top:8px;color:var(--mb)}`,
  html: `
<section class="b l"><h1>Things to pack</h1><ul><li class="d">Two jumpers</li><li class="d">Charger, the long one</li><li>Torch</li><li>Book for the evening</li><li>Spare key for Lou</li></ul><p class="m" style="margin-top:14px">Leave by ten at the latest.</p></section>
<section class="b r"><h1>Meeting, Tuesday</h1><p>Marta thinks we should start</p><p>with the small room first.</p><p>Cheaper, and just as warm.</p><p>&nbsp;</p><p>Ask about: the floor, the</p><p>window that won’t shut, who</p><p>has the plans.</p></section>
<div class="h"><i></i><i></i><i></i><i></i><i></i></div><div class="w">${wc('x')}</div>
<nav class="t">${each([['Home', 'ac', 'on', 'on'], ['Work', 'sf', 'ink'], ['Ideas', 'ac2', 'on2'], ['Lists', 'sf', 'ink']], ([t, k, x, c]) => `<a class="${c || ''}" style="--k:var(--${k});--tx:var(--${x})">${t}</a>`)}</nav>`,
  do: ['Five 11px bars join the pages, each ending in a punched hole.', 'Tabs stick out from the right edge. The open one is 8px longer.', 'Ruled lines are 26px and match the handwriting.'],
  no: 'No leather, no page shadow gradients, no doodles.',
});

{
  const S = 27, H = S * Math.sqrt(3) / 2;
  const cen = (q, r) => [44 + q * S * 1.5, 46 + r * H * 2 + (q % 2 ? H : 0)];
  const hex = (q, r, f, x = '') => { const [a, b] = cen(q, r); return `<path d="M${[0, 1, 2, 3, 4, 5].map(i => `${(a + (S - 1.5) * Math.cos(i * Math.PI / 3)).toFixed(1)} ${(b + (S - 1.5) * Math.sin(i * Math.PI / 3)).toFixed(1)}`).join('L')}z" fill="${f}" ${x}/>`; };
  const M = ['wwwgggmmw', 'wggghgmgw', 'wgfghhggw', 'ggffghmgg', 'wgggggmgw', 'wwgfggwww', 'wwwggwwww'];
  const C = { w: 'var(--bg)', g: 'var(--sf)', f: 'var(--ln)', h: 'color-mix(in srgb,var(--ln) 70%,var(--mut))', m: 'var(--mut)' };
  app({
    id: 'hexfield', n: 'Hex field', fam: 'Themed', is: 'A turn-based map of flat six-sided tiles',
    p: ['Heath: 1a1b1a 282b28 e8eae6 d3a052 7496ab', 'Clay land: 1b1919 2a2726 ebe7e4 d2745b 7fa08e', 'Marsh: 181c1c 252b2b e5eaea 6fb0a0 d2935c', 'Light: dfe3e0 c6ccc6 1a1b1a 98570a 2b5872'],
    fd: 'Marcellus|400|serif', fb: 'Mukta|400;500;600', v: { r: '0px', rb: '4px', bw: '3px', sh: 'none', sp: '3px' },
    css: `
svg.m{position:absolute;left:0;top:0}svg.m path.t{cursor:pointer;transition:opacity .15s}svg.m path.t:hover{opacity:.75}
.r{position:absolute;left:426px;right:22px;top:18px;bottom:22px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mb)}.r h1{font:400 29px/1.05 var(--fd);margin:26px 0 4px;letter-spacing:-.01em}.r p{color:var(--mb);line-height:1.4}.r dl{margin:14px 0 0}.r dl div{display:flex;justify-content:space-between;border-top:1px solid var(--ln);line-height:32px}.r dd{margin:0;font-weight:600}.r button{margin-top:auto;height:44px;background:var(--ac);color:var(--on);font:400 17px/1 var(--fd);clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%);text-align:center}`,
    html: `
${svg(420, 390, M.map((row, r) => [...row].map((c, q) => hex(q, r, C[c], c === 'w' ? 'stroke="var(--ln)" stroke-width="1"' : 'class="t"')).join('')).join('') + [[4, 2], [5, 1], [5, 2], [3, 2], [3, 1]].map(([q, r]) => hex(q, r, 'var(--ac)', 'opacity=".3"')).join('') + hex(4, 2, 'none', 'stroke="var(--ac)" stroke-width="3"') + (() => { const g = (q, r, d, c) => { const [x, y] = cen(q, r); return `<path transform="translate(${x} ${y})" d="${d}" fill="var(--${c})"/>`; }; const house = 'M-11 10V-3L0-13 11-3v13z', unit = 'M0-11L10 8H-10z', tree = 'M-7 6l5-12 5 12zM2 8l4-10 4 10z', tower = 'M-7 11V-10h4v4h2v-4h2v4h2v-4h4v21z'; return g(4, 2, unit, 'ac') + g(2, 1, house, 'ink') + g(2, 4, house, 'ink') + g(7, 3, tower, 'ac2') + g(5, 4, unit, 'ac2') + g(2, 2, tree, 'mut') + g(3, 3, tree, 'mut') + g(2, 3, tree, 'mut') + g(3, 5, tree, 'mut'); })(), 'class="m"')}
<aside class="r">${wc('dia')}<h1>Scouts</h1><p>Two steps left this turn. Hills cost both.</p><dl><div><dt>Strength</dt><dd>3 of 4</dd></div><div><dt>Food</dt><dd>5 turns</dd></div><div><dt>Turn</dt><dd>18</dd></div></dl><button>End turn</button></aside>`,
    do: ['Tiles are 27px hexagons with 3px gaps. Land gets lighter as it gets higher.', 'Pieces are single shapes: triangle, house, tower.', 'Where you can move is tinted at 30%.'],
    no: 'No parchment, no painted terrain, no gold frames.',
  });
}

app({
  id: 'negstrips', n: 'Negative strips', fam: 'Themed', is: 'Photo picks on film strips with pencil rings and frame numbers',
  p: ['Grease pencil: 1a1a1a 262626 e9e8e6 df8a4f 8c9aa3', 'Red pencil: 1a1919 272525 ebe8e7 d66a5c 8d9d8e', 'Yellow pencil: 1a1b1c 25282a e7e9ea d9b851 8a95ad', 'Light: d8d8d6 1f1f1f e9e8e6 df8a4f 8c9aa3'],
  fd: 'Barlow Condensed|500;600', v: { r: '1px', rb: '1px', bw: '3px', sh: 'none', sp: '10px' },
  css: `
font-size:15px;
.f{position:absolute;left:0;width:640px;height:98px;background:var(--sf);color:var(--ink)}.f::before,.f::after{content:"";position:absolute;left:0;right:0;height:7px;background:repeating-linear-gradient(90deg,var(--bg) 0 9px,transparent 9px 20px);top:4px}.f::after{top:auto;bottom:4px}
.f i{position:absolute;top:15px;width:98px;height:68px;overflow:hidden;cursor:pointer}.f i svg{position:absolute;inset:0}.f span{position:absolute;z-index:1;bottom:0;font-weight:600;font-size:12px;line-height:14px;color:var(--ac);background:var(--sf);padding:0 5px}
svg.k{position:absolute;inset:0;pointer-events:none}
.h{position:absolute;left:22px;right:20px;top:0;height:44px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:21px;letter-spacing:-.01em}.h em{font-style:normal;color:var(--mb)}.h .wc{margin-left:auto;color:var(--mb)}`,
  html: (() => { const c = ['ink', 'mut', 'ac2', 'ln', 'bg']; const pic = s => { const r = rnd(s * 37 + 5), k = [0, 1, 3, 2, 4, 1, 2, 0, 3, 4, 1, 0, 2, 3, 1, 4, 0, 2, 3][s], a = c[s * 2 % 3], b = c[3 + s % 2]; const x = 20 + r() * 40; return svg(98, 68, `<path d="M0 0h98v68H0z" fill="var(--${a})"/>` + [`<path d="M0 68V44l${x} -22 24 20 20-10 ${54 - x} 18v18z" fill="var(--${b})"/>`, `<circle cx="${x + 8}" cy="26" r="13" fill="var(--${b})"/><path d="M${x - 20} 68a28 26 0 0 1 56 0z" fill="var(--${b})"/>`, `<path d="M0 50h98v18H0z" fill="var(--${b})"/><path d="M${x} 50V22h30v28z" fill="var(--${b})"/>`, `<path d="M${x + 6} 68V34h6v34z" fill="var(--${b})"/><circle cx="${x + 9}" cy="28" r="17" fill="var(--${b})"/>`, `<path d="M0 0h${x}v68H0zM${x + 26} 0h20v68h-20z" fill="var(--${b})"/>`][k]); }; const strip = (y, o, n) => `<div class="f" data-bleed style="top:${y}px;left:${o}px">${rep(6, i => `<i style="left:${8 + i * 106}px">${pic(n + i)}</i><span style="left:${14 + i * 106}px">${n + i}</span>`)}</div>`; return `
<header class="h"><b>Roll 12, the pier</b><em>18 frames, 3 picked</em>${wc('sq')}</header>${strip(48, -14, 1)}${strip(158, -30, 7)}${strip(268, -6, 13)}
${svg(600, 390, '<g fill="none" stroke="var(--ac)" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M262 66c-42-6-66 12-62 40s34 38 66 34 54-22 48-46-30-30-60-30"/><path d="M432 178c-40-4-58 14-56 38s30 36 58 32 48-20 44-42-24-30-52-30"/><path d="M118 290c-38-2-54 14-52 36s28 36 56 32 46-18 42-42-26-28-54-26"/><path d="M516 82l62 48M576 80l-58 52M334 292l70 56"/></g>', 'class="k"')}`; })(),
  do: ['Strips run off both edges, each starting at a slightly different place.', 'Picks are loose 3.5px loops, rejects are a slash. Both in one accent.', 'Frame numbers sit in the film’s edge.'],
  no: 'No scratches, no light leaks, no rounded photos.',
});

app({
  id: 'cuecaller', n: 'Cue caller', fam: 'Themed', is: 'A running order where the next thing fills half the window',
  p: ['Green room: 191c1a 242825 e6eae7 7fb586 d6a35b', 'Stage: 1a1a1b 252527 e9e9ea d9905a 87a1bd', 'Velvet: 1c191b 282427 ebe7ea c9788f 93a6c4', 'Light: e8e8ea ffffff 1a1a1b a8531b 305d8c'],
  fd: 'League Gothic|400', fb: 'Archivo|400;500;600', v: { r: '0px', rb: '10px', bw: '0px', sh: 'none', sp: '14px' },
  css: `
.x{position:absolute;left:0;top:0;right:0;height:204px;background:var(--ac);color:var(--on)}.x b{position:absolute;left:24px;top:14px;font:400 150px/1 var(--fd);letter-spacing:-.02em}.x h1{position:absolute;left:196px;top:30px;font:400 58px/.95 var(--fd);width:260px}.x p{position:absolute;left:198px;bottom:22px;font-weight:500;font-size:14px}.x .wc{position:absolute;right:20px;top:18px}
.x button{position:absolute;right:20px;bottom:20px;width:100px;height:100px;border-radius:var(--rb);background:var(--on);color:var(--ac);font:400 52px/104px var(--fd);text-align:center;letter-spacing:.01em}.x button:active{scale:.96}
.l{position:absolute;left:0;right:0;top:204px}.l p{display:grid;grid-template-columns:60px 1fr 130px 76px;align-items:center;height:46px;padding:0 24px;border-bottom:1px solid var(--ln);font-weight:500;font-size:14px}.l p b{font:400 30px/1 var(--fd)}.l p span{color:var(--mut);font-weight:400}.l p em{font-style:normal;text-align:right;color:var(--mut);font-weight:400}.l p.w b{color:color-mix(in srgb,var(--ac2) 92%,var(--ink))}.l p:hover{background:var(--sf)}`,
  html: `
<section class="x"><b>14</b><h1>Lights down, speaker walks</h1><p>Wait for the doors to close</p>${wc('line')}<button>GO</button></section>
<section class="l">${each([['15', 'Slides up, title only', 'Kim', 'on 14'], ['16', 'Music fades over five seconds', 'Sound', '0:05', 'w'], ['17', 'Side lights to half', 'Ola', '1:10'], ['18', 'Film, two minutes', 'Kim', '4:30']], ([n, t, w, d, c]) => `<p class="${c || ''}"><b>${n}</b>${t}<span>${w}</span><em>${d}</em></p>`)}</section>`,
  do: ['The next cue takes 204px in solid accent, number at 150px.', 'GO is a 100px square you can hit without looking.', 'Later cues are a plain list with condensed numbers.'],
  no: 'No spotlights, no curtains, no status lights.',
});

app({
  id: 'stripbay', n: 'Strip bay', fam: 'Themed', is: 'Work as paper strips that slide down through three bays',
  p: ['Tower: 1b1d1e 292c2e e6e8e6 7da7b8 d7a052', 'Field: 1b1c19 292b25 e8e9e1 9db068 cf8468', 'Rust: 1c1a19 2a2725 ebe7e3 d07c57 8aa5a4', 'Light: d2d5d5 f7f8f6 1b1d1e 29657c 8a560e'],
  fd: 'Overpass Mono|400;600;700|monospace', v: { r: '2px', rb: '4px', bw: '1px', sh: '0 2px 0 rgb(0 0 0/.3)', sp: '4px' },
  css: `
font-size:12.5px;
.b{position:absolute;top:0;bottom:0;padding:44px 9px 0;border-right:1px solid var(--ln)}.b h2{position:absolute;left:12px;top:15px;font-weight:600;font-size:14px;color:var(--ib)}.b h2 span{color:var(--mb);font-weight:400;margin-left:6px}
.k{display:grid;grid-template-columns:34px 1fr 40px;height:46px;margin-bottom:5px;background:var(--ink);color:var(--bg);border-radius:var(--r);box-shadow:var(--sh);line-height:1.25;transition:translate .2s;cursor:grab;border-left:0}.k:hover{translate:5px 0}.k>*{padding:6px 7px;border-right:1px solid color-mix(in srgb,var(--bg) 25%,var(--ink))}.k>*:last-child{border:0;text-align:right}.k b{background:var(--ac);color:var(--on);font-weight:700;display:grid;place-items:center;padding:0;border-radius:var(--r) 0 0 var(--r)}.k.h b{background:var(--ac2);color:var(--on2)}.k.o{translate:9px 0}.k p{font-weight:600;white-space:nowrap;overflow:hidden}.k p span{display:block;font-weight:400}
.s2{background:repeating-linear-gradient(0deg,transparent 0 50px,var(--ln) 50px 51px) 0 43px}.w{position:absolute;right:16px;top:15px;color:var(--mb)}`,
  html: (() => { const K = (n, t, s, m, c) => `<div class="k ${c || ''}"><b>${n}</b><p>${t}<span>${s}</span></p><i style="font-style:normal">${m}</i></div>`; return `
<section class="b s2" style="left:0;width:200px"><h2>Waiting<span>4</span></h2>${K(41, 'Table 9 lamp', 'Ade', '20')}${K(42, 'Boots return', 'Mei', '10')}${K(43, 'Lost parcel', 'nobody', '30', 'h')}${K(44, 'Gift wrap', 'Ade', '05')}</section>
<section class="b s2" style="left:200px;width:200px"><h2>Doing<span>3</span></h2>${K(38, 'Sofa, call', 'Mei', '15', 'o')}${K(39, 'Refund desk', 'Jon', '10')}${K(37, 'Broken door', 'Jon', '45', 'h')}</section>
<section class="b s2" style="left:400px;width:200px;border:0"><h2>Done<span>12</span></h2>${K(36, 'Stock count', 'Ade', '60')}${K(35, 'New signs', 'Mei', '25')}${K(34, 'Post run', 'Jon', '20')}${K(33, 'Key cut', 'Mei', '10')}${K(32, 'Window', 'Ade', '40')}</section><div class="w">${wc('x')}</div>`; })(),
  do: ['Each job is one 46px paper strip with three ruled boxes: number, what, minutes.', 'A strip pushed 9px out of line needs attention.', 'The second accent is only for late jobs.'],
  no: 'No aviation words, no cards with shadows, no tags.',
});

app({
  id: 'ticketrail', n: 'Ticket rail', fam: 'Themed', is: 'Orders hanging from a rail, longer when there’s more to make',
  p: ['Steel: 1b1c1d 282a2c ececea de8551 86a5a9', 'Sage: 1a1c1a 272a27 ebece7 93b277 cf8a6e', 'Mustard: 1c1b17 2a2822 eeebe0 d8a948 8ea3b8', 'Light: cbcdce 9a9d9f 1b1c1d a94c17 2c5b60'],
  fd: 'Nanum Gothic Coding|400;700|monospace', fb: 'Gabarito|400;500;600', v: { r: '0px', rb: '8px', bw: '14px', sh: '0 8px 16px rgb(0 0 0/.3)', sp: '12px' },
  css: `
.b{position:absolute;left:0;right:0;top:44px;height:16px;background:var(--mb);box-shadow:0 3px 0 var(--sf);z-index:2}
.h{position:absolute;left:22px;right:20px;top:0;height:44px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:16px}.h span{color:var(--mb)}.h .wc{margin-left:auto;color:var(--mb)}
.k{position:absolute;top:50px;width:128px;background:#eceae6;background:color-mix(in srgb,var(--ib) 95%,var(--bg));color:var(--bg);box-shadow:var(--sh);font:400 14.5px/21px var(--fd);padding:22px 12px 20px;transform-origin:50% 0;rotate:var(--a);transition:rotate .3s;clip-path:polygon(0 0,100% 0,100% 100%,92% calc(100% - 6px),84% 100%,76% calc(100% - 6px),68% 100%,60% calc(100% - 6px),52% 100%,44% calc(100% - 6px),36% 100%,28% calc(100% - 6px),20% 100%,12% calc(100% - 6px),0 100%)}.k:hover{rotate:0deg}.k h2{font:600 25px/1 var(--fb);letter-spacing:-.03em;display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid var(--bg);padding-bottom:7px;margin-bottom:6px}.k h2 span{font:500 13px/1 var(--fb);letter-spacing:0}.k p.d{text-decoration:line-through;opacity:.62}.k p.n{padding-left:16px}
.k.l{background:var(--ac);color:var(--on)}.k.l h2{border-color:var(--on)}
.f{position:absolute;left:22px;right:20px;bottom:18px;display:flex;gap:9px;align-items:center;font-size:14px;color:var(--mb)}.f button{height:38px;padding:0 17px;background:var(--ac2);color:var(--on2);border-radius:var(--rb);font-weight:600;margin-left:auto}`,
  html: `
<header class="h"><b>4 orders up</b><span>about 14 minutes behind</span>${wc('half')}</header><i class="b"></i>
${each([[22, -1.2, 'l', '7', '19 min', ['2 soup', '1 toast', 'n:no butter', '1 pie', '1 leaves', '2 tea']], [164, .8, '', '3', '11 min', ['d:1 soup', 'd:1 fish', '1 pie']], [306, -.6, '', '12', '8 min', ['4 toast', '2 egg', 'n:one hard', '1 fish', '4 coffee', '1 juice', '1 tea']], [448, 1.4, '', '5', '2 min', ['1 pie', '1 leaves']]], ([x, a, c, t, m, L]) => `<div class="k ${c}" style="left:${x}px;--a:${a}deg"><h2>${t}<span>${m}</span></h2>${L.map(l => l.startsWith('d:') ? `<p class="d">${l.slice(2)}</p>` : l.startsWith('n:') ? `<p class="n">${l.slice(2)}</p>` : `<p>${l}</p>`).join('')}</div>`)}
<footer class="f">Pie is on three tickets, two left in the oven<button>Table 7 is ready</button></footer>`,
  do: ['Tickets hang from a 16px rail at up to 1.4 degrees and straighten on hover.', 'Length comes from the order, so big ones are obvious from across the room.', 'The late ticket is the only one in colour.'],
  no: 'No receipt texture, no clips, no food pictures.',
});

{
  const cube = (c, s = 40, x = 0, y = 0) => `<g transform="translate(${x} ${y}) scale(${s / 40})"><path d="M20 2l17 9-17 9-17-9z" fill="color-mix(in srgb,var(--${c}) 86%,white)"/><path d="M3 11l17 9v18L3 29z" fill="var(--${c})"/><path d="M37 11l-17 9v18l17-9z" fill="color-mix(in srgb,var(--${c}) 68%,black)"/></g>`;
  const it = { w: cube('ac'), s: cube('mut'), g: cube('ac2'), l: cube('ln'), p: '<path d="M8 4h24v5H8zM17 9h6v27h-6z" fill="var(--ink)"/><path d="M4 8h5v6H4zM31 8h5v6h-5z" fill="var(--ink)"/>', k: '<path d="M17 4h6v32h-6z" fill="var(--ac)"/>', d: '<path d="M8 4h24v32H8z" fill="var(--ac)"/><path d="M12 8h7v9h-7zM21 8h7v9h-7zM12 20h7v12h-7zM21 20h7v12h-7z" fill="color-mix(in srgb,var(--ac) 68%,black)"/>' };
  const S = (k, n, c) => `<i class="${c || ''}">${k ? svg(40, 40, it[k]) : ''}${n ? `<b>${n}</b>` : ''}</i>`;
  app({
    id: 'blockbench', n: 'Block bench', fam: 'Themed', is: 'A crafting screen with square slots and three-tone cubes',
    p: ['Timber: 1b1b1a 2a2a28 e9e8e4 c98f57 7fa06c', 'Slate: 1a1c1f 272b30 e7e9ed 7f9cc8 b8a06a', 'Brick: 1c1a19 2b2725 ebe7e4 c7705a 8a9da6', 'Light: d9d8d4 f6f5f2 1b1b1a a4632a 4f7a3a'],
    fd: 'Silkscreen|400;700', fb: 'Jersey 10|400', v: { r: '0px', rb: '0px', bw: '3px', sh: 'inset 3px 3px 0 rgb(0 0 0/.28)', sp: '3px' },
    css: `
font-size:19px;line-height:1.1;
.h{position:absolute;left:24px;right:20px;top:16px;display:flex;align-items:center}.h b{font:400 19px/1 var(--fd);letter-spacing:-.05em}.h .wc{margin-left:auto;color:var(--mb)}
.g{position:absolute;display:grid;gap:3px}.g i{width:50px;height:50px;background:var(--sf);box-shadow:var(--sh);display:grid;place-items:center;position:relative;font-style:normal;cursor:pointer}.g i:hover{background:var(--ln)}.g i b{position:absolute;right:4px;bottom:1px;font:400 19px/1 var(--fb);color:var(--ink);text-shadow:2px 2px 0 var(--bg)}.g i.on{outline:3px solid var(--ib);outline-offset:-1px;z-index:1}
.o{position:absolute;left:300px;top:78px;width:104px;height:104px;background:var(--sf);box-shadow:var(--sh);display:grid;place-items:center}
.a{position:absolute;left:214px;top:104px}
.r{position:absolute;left:424px;top:78px;width:156px;color:var(--mb)}.r h1{font:400 21px/1 var(--fd);letter-spacing:-.06em;color:var(--ib);margin-bottom:8px}.r button{margin-top:13px;height:42px;padding:0 18px;background:var(--ac);color:var(--on);font:400 22px/1 var(--fb);box-shadow:inset -3px -3px 0 rgb(0 0 0/.25),inset 3px 3px 0 rgb(255 255 255/.18)}`,
    html: `
<header class="h"><b>Workbench</b>${wc('plus')}</header>
<section class="g" style="left:24px;top:52px;grid-template-columns:repeat(3,50px)">${S('w', '')}${S('w', '')}${S()}${S('w', '')}${S('w', '')}${S()}${S('w', '')}${S('w', '')}${S()}</section>
<svg class="a" width="66" height="50" viewBox="0 0 66 50"><path d="M4 18h34V6h8v6h8v6h8v14h-8v6h-8v6h-8V32H4z" fill="var(--mut)" shape-rendering="crispEdges"/></svg><div class="o">${svg(80, 80, `<g transform="scale(2)">${it.d}</g>`)}</div>
<aside class="r"><h1>Door</h1><p>Six planks make three. Opens by hand.</p><button>Make 3</button></aside>
<section class="g" style="left:24px;top:226px;grid-template-columns:repeat(10,50px)">${S('w', 42, 'on')}${S('s', 64)}${S('g', 18)}${S('l', 7)}${S('k', 12)}${S('p')}${rep(4, () => S())}${S('s', 64)}${S('s', 31)}${S()}${S('g', 5)}${rep(6, () => S())}</section><p style="position:absolute;left:24px;bottom:16px;color:var(--mb)">Planks, 42. Click a slot to place one, hold to spread them.</p>`,
    do: ['Slots are 50px squares with a 3px hard inner shadow and 3px gaps.', 'Blocks are cubes in three flat tones of one colour.', 'Counts sit bottom right with a 2px drop shadow.'],
    no: 'No textures, no stone frame, no copied pixel art.',
  });
}

{
  const pat = [['a', 4, '<path d="M0 0h2v2H0zM2 2h2v2H2z"/>'], ['b', 4, '<path d="M0 0h2v2H0z"/>'], ['c', 4, '<path d="M0 0h4v2H0z"/>'], ['d', 8, '<path d="M0 0h2v2H0zM2 2h2v2H2zM4 4h2v2H4zM6 6h2v2H6z"/>'], ['e', 8, '<path d="M0 0h8v2H0zM0 2h2v6H0z"/>'], ['f', 8, '<path d="M2 2h4v4H2z"/>']];
  const defs = `<defs>${pat.map(([k, s, d]) => `<pattern id="ob${k}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><g fill="var(--ink)">${d}</g></pattern>`).join('')}</defs>`;
  app({
    id: 'onebitpaint', n: 'One-bit paint', fam: 'Themed', is: 'A drawing app with two tones and patterns instead of greys',
    p: ['Chalk: 1c1c1c 1c1c1c e8e7e3 d99257', 'Blueprint: 1b2130 1b2130 dfe6f2 8fb0ea', 'Bottle: 18211d 18211d dfeae3 86c29f', 'Light: ecebe6 ecebe6 1c1c1c a8511a'],
    fd: 'Handjet|400;500;600', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '0px' },
    css: `
font-size:18px;line-height:1;
.h{position:absolute;left:0;right:0;top:0;height:34px;border-bottom:2px solid var(--ib);display:flex;align-items:center;gap:20px;padding:0 14px}.h b{font-weight:600}.h a.on{background:var(--ib);color:var(--bg);padding:8px 9px 9px;margin:0 -9px}.h .wc{margin-left:auto}
.t{position:absolute;left:14px;top:48px;width:80px;display:grid;grid-template-columns:1fr 1fr;border:2px solid var(--ib);gap:2px;background:var(--ib)}.t button{height:37px;background:var(--bg);color:var(--ib);display:grid;place-items:center}.t .on{background:var(--ib);color:var(--bg)}
.w{position:absolute;left:112px;top:48px;width:474px;height:274px;border:2px solid var(--ib);box-shadow:4px 4px 0 var(--ib)}.w header{height:24px;border-bottom:2px solid var(--ib);display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(0deg,var(--ib) 0 2px,transparent 2px 4px) 0 3px/100% 16px no-repeat}.w header span{background:var(--bg);padding:0 12px;font-weight:500}.w>svg{display:block}
.p{position:absolute;left:112px;bottom:14px;display:flex;height:36px;border:2px solid var(--ib);gap:2px;background:var(--ib)}.p svg{background:var(--bg);display:block;cursor:pointer}.p .on{outline:3px solid var(--ac);z-index:1}.z{position:absolute;right:14px;bottom:24px}`,
    html: `
<header class="h"><b>Paint</b><a>File</a><a class="on">Edit</a><a>Shape</a><a>Pattern</a>${wc('sq')}</header>
<nav class="t">${each(['M2 2h2v2h2v2h2v2h2v2h2v2H8v2H6v-2H4V8H2z', 'M10 2h4v4h-2v2h-2v2H8v2H6v2H2v-4h2V8h2V6h2V4h2z', 'M2 4h12v8H2zM4 6v4h8V6z', 'M4 4h8v2h2v4h-2v2H4v-2H2V6h2zM4 6v4h8V6z', 'M6 2h4v4h4v4h-4v4H6v-4H2V6h4z', 'M2 12h2v-2h2V8h2V6h2V4h2V2h2v2h-2v2h-2v2H8v2H6v2H4v2H2z', 'M3 3h10v3H9v7H7V6H3z', 'M2 8h6V2h6v6H8v6H2z'], (d, i) => `<button class="${i === 1 ? 'on' : ''}"><svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges"><path d="${d}"/></svg></button>`)}</nav>
<section class="w"><header><span>Hill house</span></header>${svg(470, 246, `${defs}<g shape-rendering="crispEdges"><path d="M0 0h470v110H0z" fill="url(#obb)"/><circle cx="372" cy="62" r="34" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M0 170L110 84l70 54 90-74 200 116v66H0z" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M110 84l70 54-20 40H20zM270 64l200 116v66H330z" fill="url(#obd)"/><path d="M0 206h470v40H0z" fill="url(#oba)" stroke="var(--ink)" stroke-width="2"/><path d="M190 206v-62h86v62z" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M178 146l55-40 55 40z" fill="var(--ink)"/><path d="M222 206v-34h22v34z" fill="var(--ink)"/><path d="M200 158h14v14h-14zM252 158h14v14h-14z" fill="var(--ac)"/><path d="M60 206v-30h6v30zM40 176h46l-23-48z" fill="url(#obc)" stroke="var(--ink)" stroke-width="2"/></g>`)}</section>
<nav class="p">${each(['var(--ink)', 'var(--bg)', 'url(#oba)', 'url(#obb)', 'url(#obc)', 'url(#obd)', 'url(#obe)', 'url(#obf)'], (f, i) => svg(42, 32, `<path d="M0 0h42v32H0z" fill="${f}" shape-rendering="crispEdges"/>`, i === 2 ? 'class="on"' : ''))}</nav><p class="z">Checks, brush 2</p>`,
    do: ['Two tones only. Shading is six 2px patterns.', 'Windows have 2px lines and a hard 4px shadow with no blur.', 'One accent is allowed, for lit windows and the chosen pattern.'],
    no: 'No greys, no curves on the chrome, no fake wear.',
  });
}

{
  const reel = (x, r) => `<g class="rl" style="transform-origin:${x}px 78px"><circle cx="${x}" cy="78" r="${r}" fill="var(--mut)"/><circle cx="${x}" cy="78" r="19" fill="var(--ink)"/>${rep(6, i => { const [a, b] = polar(x, 78, 19, i * 60), [c, d] = polar(x, 78, 12, i * 60); return `<path d="M${a} ${b}L${c} ${d}" stroke="var(--bg)" stroke-width="4"/>`; })}<circle cx="${x}" cy="78" r="8" fill="var(--bg)"/></g>`;
  app({
    id: 'twinreels', n: 'Twin reels', fam: 'Themed', is: 'A voice recorder with turning reels that show what’s left',
    p: ['Violet label: 1b1a1f 29272e eae8ee a08ed2 c9a263', 'Label: 1b1b1c 2a2a2b eae9e7 da7f58 87a3b2', 'Mint label: 1a1c1b 272b29 e7ebe9 77b79a d2a05f', 'Light: d6d5d3 f7f6f4 1b1b1c b04a1f 335d72'],
    fd: 'Krona One|400', fb: 'Questrial|400', v: { r: '14px', rb: '6px', bw: '2px', sh: 'none', sp: '4px' },
    css: `
font-size:14.5px;
.c{position:absolute;left:24px;top:22px;width:356px;height:232px;background:var(--sf);border-radius:var(--r);overflow:hidden}.c>svg{position:absolute;inset:0}.c .rl{animation:rl 5s linear infinite}@keyframes rl{to{transform:rotate(-360deg)}}.c h1{position:absolute;left:36px;top:26px;font:400 17px/1 var(--fd);letter-spacing:-.06em;color:var(--on)}.c h1+p{position:absolute;right:36px;top:26px;color:var(--on)}
.k{position:absolute;left:24px;bottom:22px;width:356px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px}.k button{height:84px;background:var(--sf);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:3px;box-shadow:0 5px 0 var(--ln);transition:.1s}.k button:first-child{border-radius:var(--rb) 3px 3px var(--rb)}.k button:last-child{border-radius:3px var(--rb) var(--rb) 3px}.k button.on,.k button:active{translate:0 5px;box-shadow:none;background:var(--ac);color:var(--on)}
.l{position:absolute;left:406px;right:22px;top:20px;bottom:18px;display:flex;flex-direction:column}.l .wc{margin-left:auto;color:var(--mb);margin-bottom:16px}.l a{display:block;padding:10px 0;border-top:1px solid var(--ln);line-height:1.3}.l a span{display:flex;justify-content:space-between;color:var(--mb);font-size:13px}.l a.on{color:var(--at)}.l p{margin-top:auto;color:var(--mb)}`,
    html: `
<section class="c">${svg(356, 232, `<rect x="22" y="16" width="312" height="150" rx="8" fill="var(--ac)"/><path d="M22 118h312v14H22z" fill="var(--ac2)"/><g transform="translate(0 0)"><rect x="82" y="48" width="192" height="60" rx="30" fill="var(--sf)"/><clipPath id="trw"><rect x="82" y="48" width="192" height="60" rx="30"/></clipPath><g clip-path="url(#trw)">${reel(116, 46)}${reel(240, 27)}</g></g><path d="M70 232l14-46h188l14 46z" fill="var(--ln)"/><g fill="var(--bg)"><circle cx="112" cy="212" r="6"/><circle cx="244" cy="212" r="6"/><circle cx="178" cy="206" r="4"/><circle cx="24" cy="214" r="4"/><circle cx="332" cy="214" r="4"/></g>`)}<h1>Side A</h1><p>18 min left</p></section>
<nav class="k">${each([['M8 3.500a4.500 4.500 0 1 0 .1 0', 'Record', 'on'], ['M13 3L6 8l7 5zM3 3h2v10H3z', 'Back'], ['M4 2.500l9 5.500-9 5.500z', 'Play'], ['M3 3l7 5-7 5zM11 3h2v10h-2z', 'On'], ['M3.500 3.500h9v9h-9z', 'Stop']], ([d, t, c]) => `<button class="${c || ''}">${solid(d, 20)}${t}</button>`)}</nav>
<aside class="l">${wc('ring')}<a class="on">Talking to Gran<span>now<b style="font-weight:400">11:52</b></span></a><a>Idea for the ending<span>Tuesday<b style="font-weight:400">1:08</b></span></a><a>Rain on the van<span>Sunday<b style="font-weight:400">6:30</b></span></a><p>Next side turns itself over</p></aside>`,
    do: ['The left reel is large and the right one small. They swap as time passes.', 'The key in use sits 5px lower and loses its hard shadow.', 'The label has one stripe in the second accent.'],
    no: 'No screws, no brand stripes, no level needles.',
  });
}

{
  const PC = { p: 'M12 5a4 4 0 0 1 2.600 7l2.400 7H7l2.400-7A4 4 0 0 1 12 5z', r: 'M6 5h3v2h1.500V5h3v2H15V5h3v5h-2v6l2 3H6l2-3v-6H6z', b: 'M12 3c4 4 5 7 3 11l2 5H7l2-5c-2-4-1-7 3-11z', n: 'M7 19c0-5 4-6 3.500-9L7 12l-1.500-2.500L10 5V3l3 2c4 1 5 6 4 14z', q: 'M4 6l4 5 1-7 3 6 3-6 1 7 4-5-3 13H7z', k: 'M11 2h2v2h2v2h-2v2c4 0 6 2 5 6l-2 5H8l-2-5c-1-4 1-6 5-6V6H9V4h2z' };
  const B = ['r-bq-rk-', 'pp--bppp', '--n-pn--', '---p----', '--BP----', '--N-PN--', 'PP---PPP', 'R-BQ-RK-'];
  app({
    id: 'chessroom', n: 'Chess room', fam: 'Themed', is: 'A chess board with solid pieces and moves read as sentences',
    p: ['Walnut: 1b1a19 292624 ece8e1 c58b5a 86a295', 'Slate: 1a1c1f 272b2f e9ebee 7c9ab8 cfa35f', 'Moss: 1a1c19 272a25 eaece4 8ba36a c9846c', 'Light: e9e6df fbfaf6 1b1a19 8f5226 3c6353'],
    fd: 'Gupter|400;500|serif', fb: 'Catamaran|400;500;600', v: { r: '0px', rb: '6px', bw: '0px', sh: 'none', sp: '43px' },
    css: `
font-size:14.5px;
.b{position:absolute;left:23px;top:23px;width:344px;height:344px;display:grid;grid-template-columns:repeat(8,43px)}.b i{height:43px;background:var(--ln);display:grid;place-items:center;position:relative}.b i.d{background:var(--sf)}.b i.f{background:color-mix(in srgb,var(--ac) 50%,var(--sf))}.b i.t{background:var(--ac)}.b i.c::before{content:"";position:absolute;width:11px;height:11px;border-radius:50%;background:var(--mut)}.b i.o{box-shadow:inset 0 0 0 2.5px var(--ink)}.b svg{width:37px;height:37px;position:relative}.b svg path{stroke-width:.9;stroke-linejoin:round}.b .w path{fill:var(--ink);stroke:var(--bg)}.b .k path{fill:var(--ac2);stroke:var(--bg)}
.r{position:absolute;left:394px;right:20px;top:20px;bottom:22px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mb)}.r h1{font:400 28px/1.05 var(--fd);letter-spacing:-.02em;margin:18px 0 4px}.r>p{color:var(--mb);line-height:1.35}.r ol{margin:14px 0 0;padding:0;list-style:none}.r li{display:flex;justify-content:space-between;border-top:1px solid var(--ln);line-height:31px}.r li span{color:var(--mb)}.r div{margin-top:auto;display:flex;justify-content:space-between;align-items:baseline;font:400 34px/1 var(--fd);letter-spacing:-.03em}.r div span{color:var(--mb);font-size:20px}`,
    html: `
<section class="b">${B.map((row, y) => [...row].map((c, x) => { const k = c.toLowerCase(), h = `${y},${x}`; const cl = [(x + y) % 2 ? 'd' : '', h === '3,3' ? 't' : h === '1,3' ? 'f' : '', ['5,1', '5,3', '6,4', '3,1', '2,0'].includes(h) ? 'c' : h === '4,2' ? 'o' : ''].join(' '); return `<i class="${cl}">${c === '-' ? '' : `<svg viewBox="0 0 24 24" class="${c === k ? 'k' : 'w'}"><path d="${PC[k]}"/></svg>`}</i>`; }).join('')).join('')}</section>
<aside class="r">${wc('thin')}<h1>Your move, Ines</h1><p>Teo pushed the middle pawn. Your bishop has to move or trade.</p><ol><li>Pawn to d5<span>9</span></li><li>Pawn to e3<span>9</span></li><li>Both castled<span>8</span></li></ol><div>6:14<span>Teo 4:50</span></div></aside>`,
    do: ['Pieces are single solid shapes: one side in the text colour, the other in the second accent.', 'The last move is two tints of the accent. Squares you can reach get an 11px dot.', 'Moves are written out in words.'],
    no: 'No wood grain, no 3D pieces, no evaluation bar.',
  });
}
}

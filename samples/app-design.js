/* Desktop apps: design tools */
{
app({
  id: 'sheetstack', n: 'Sheet stack', fam: 'Design', is: 'A design canvas with its layers drawn as tilted sheets',
  p: ['Iris: 1b1b1f 26262c e9e9ed 9199e2 d9a05c', 'Clay: 1c1a19 272422 ebe7e4 dc815e 86a9b2', 'Pine: 1a1d1b 242826 e6eae7 74b795 cf9468', 'Light: ebebef ffffff 1b1b1f 474fb5 94570f'],
  fd: 'Mona Sans|400;500;600', v: { r: '12px', rb: '7px', bw: '1.5px', sh: '0 14px 34px rgb(0 0 0/.3)', sp: '12px' },
  css: `
.l{position:absolute;left:0;top:0;bottom:0;width:216px;background:var(--sf)}.l .wc{position:absolute;left:18px;top:17px;color:var(--mut)}.l svg.x{position:absolute;left:10px;top:42px}.l text{font:500 13px/1 var(--fd);fill:var(--mut)}.l text.on{fill:var(--ink);font-weight:600}.l g{transition:translate .2s}.l g.k:hover{translate:0 -5px}
.a{position:absolute;left:290px;top:36px;width:236px;height:268px;background:var(--ink);color:var(--bg);box-shadow:var(--sh);border-radius:var(--r);overflow:hidden}.a h2{font-weight:600;font-size:21px;line-height:1.1;letter-spacing:-.035em;position:absolute;left:18px;top:142px}.a p{position:absolute;left:18px;top:171px;width:190px;line-height:1.35;font-size:12.5px}.a b{position:absolute;left:18px;bottom:16px;width:112px;height:34px;border-radius:99px;background:var(--ac);color:var(--on);font-weight:600;line-height:34px;text-align:center}
.h{position:absolute;left:305px;top:251px;width:118px;height:40px;border:1.5px solid var(--ac2)}.h i{position:absolute;width:7px;height:7px;background:var(--bg);border:1.5px solid var(--ac2);margin:-4px}.h span{position:absolute;left:calc(100% + 9px);top:10px;background:var(--ac2);color:var(--on2);font-weight:600;font-size:12px;padding:1px 7px;border-radius:4px;white-space:nowrap}
.f{position:absolute;left:216px;right:0;bottom:0;height:56px;display:flex;align-items:center;gap:20px;padding:0 22px;color:var(--mb)}.f b{font-weight:600;color:var(--ib);margin-right:auto}.f span{white-space:nowrap}.f em{font-style:normal;color:var(--ib);font-weight:500;margin-left:6px;font-variant-numeric:tabular-nums}`,
  html: (() => { const L = [['Button', '<rect x="8" y="42" width="30" height="11" rx="5" fill="var(--ac)"/>', 1], ['Words', '<path d="M8 34h34v4H8zM8 26h40v5H8z" fill="var(--ink)"/>'], ['Picture', '<rect width="62" height="32" fill="var(--mut)"/>'], ['Card', '<rect width="62" height="62" fill="var(--ink)" opacity=".85"/>'], ['Page', '<path d="M0 0h62v62H0z" fill="var(--bg)"/>']]; return `
<nav class="l">${wc('line')}${svg(206, 340, L.map(([n, d, on], i) => { const y = 6 + (4 - i); return ''; }).join('') + L.slice().reverse().map(([n, d, on], j) => { const y = 270 - j * 64; return `<g class="k"><g transform="matrix(.9 .42 -.9 .42 64 ${y})"><rect width="62" height="62" fill="${on ? 'color-mix(in srgb,var(--ac) 22%,var(--sf))' : 'color-mix(in srgb,var(--ln) 55%,var(--sf))'}" stroke="var(--${on ? 'ac' : 'mut'})" stroke-width="${on ? 2 : 1}"/>${d}</g><text class="${on ? 'on' : ''}" x="134" y="${y + 31}">${n}</text></g>`; }).join(''), 'class="x"')}</nav>
<section class="a">${svg(236, 130, '<path d="M0 0h236v130H0z" fill="var(--mut)"/><path d="M0 130V88l58-38 52 34 40-22 86 46v22z" fill="var(--bg)"/><circle cx="178" cy="38" r="17" fill="var(--ac2)"/>')}<h2>Sunday paper</h2><p>One long read, sent at eight.</p><b>Get it</b></section>
<div class="h"><i style="left:0;top:0"></i><i style="left:100%;top:0"></i><i style="left:0;top:100%"></i><i style="left:100%;top:100%"></i><span>112 by 34</span></div>
<footer class="f"><b>Button</b><span>Left<em>18</em></span><span>Bottom<em>16</em></span><span>Corner<em>round</em></span></footer>`; })(),
  do: ['Layers are 62px squares drawn in isometric, spaced 64px apart, each with its own content on it.', 'The selected sheet is tinted and outlined in the first accent.', 'Selection on the canvas uses the second accent so it never blends with the design.'],
  no: 'No nested tree, no eye and lock icons on every row.',
});

app({
  id: 'penpoints', n: 'Pen points', fam: 'Design', is: 'A vector tool with one shape, its points and three kinds of corner',
  p: ['Pear: 1b1c19 262823 e9eae4 a8b45f d98a63', 'Plum: 1c1a1d 28252a ebe8ec b48cc4 9db06d', 'Slate: 1a1c1f 25282c e7e9ec 7ea3cf d6a35e', 'Light: f3f3ee ffffff 1b1c19 677217 a44b1f'],
  fd: 'Radio Canada Big|400;500;600', v: { r: '99px', rb: '9px', bw: '1.5px', sh: '0 8px 24px rgb(0 0 0/.28)', sp: '6px' },
  css: `
svg.c{position:absolute;inset:0}
.t{position:absolute;left:18px;top:50%;translate:0 -50%;background:var(--sf);border-radius:var(--r);padding:6px;display:grid;gap:4px;box-shadow:var(--sh)}.t button{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;color:var(--mut)}.t button:hover{color:var(--ink)}.t .on{background:var(--ac);color:var(--on)}.t .on:hover{color:var(--on)}
.h{position:absolute;left:22px;right:20px;top:18px;display:flex;align-items:center;gap:9px}.h b{font-weight:600;font-size:15px}.h span{color:var(--mb)}.h .wc{margin-left:auto;color:var(--mb)}
.p{position:absolute;right:20px;top:112px;width:112px}.p p{font-weight:500;margin-bottom:8px}.p a{display:flex;align-items:center;gap:10px;height:46px;color:var(--mb)}.p a svg{background:var(--sf);border-radius:var(--rb);flex:none}.p a.on{color:var(--ib);font-weight:600}.p a.on svg{background:var(--ink);color:var(--bg)}
.f{position:absolute;left:0;right:0;bottom:16px;text-align:center;color:var(--mb)}`,
  html: `
${svg(600, 390, `<path d="M0 60h600M0 336h600" stroke="var(--ln)" stroke-dasharray="3 5"/><path d="M290 60C330 60 342 96 342 130C342 170 400 190 400 250C400 310 350 336 290 336C230 336 180 310 180 250C180 190 238 170 238 130C238 96 250 60 290 60z" fill="var(--ac)" stroke="var(--ink)" stroke-width="2"/><path d="M292 60c0-18 10-28 26-32" fill="none" stroke="var(--ac2)" stroke-width="7" stroke-linecap="round"/><path d="M342 74v128" stroke="var(--ink)" stroke-width="1.500"/><circle cx="342" cy="74" r="4.500" fill="var(--ink)"/><circle cx="342" cy="202" r="4.500" fill="var(--ink)"/>${[[290, 60], [400, 250], [290, 336], [180, 250], [238, 130]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`).join('')}<rect x="335" y="123" width="14" height="14" fill="var(--ac2)" stroke="var(--ink)" stroke-width="2"/>`, 'class="c"')}
<header class="h"><b>Pear</b><span>6 points</span>${wc('chev')}</header>
<nav class="t"><button>${ic('M4 2.500l8.500 5.500-4 1L6.500 13z', 19)}</button><button class="on">${ic('M8 2l3.500 6L9.500 13h-3L4.500 8zM8 2v6M8 8.500v.1', 19)}</button><button>${ic('M8 2.500a5.500 5.500 0 1 0 .1 0', 19)}</button><button>${ic('M3 13L13 3', 19)}</button><button>${ic('M3 5l5-2.500L13 5M8 2.500V13M3 13h10', 19)}</button></nav>
<aside class="p"><p>This point is</p>${each([['Sharp', 'M6 26L18 8l12 18', ''], ['Smooth', 'M4 24C10 6 26 6 32 24', 'on'], ['Uneven', 'M4 26C6 10 16 8 18 10L32 26', '']], ([n, d, c]) => `<a class="${c}">${svg(36, 34, `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`)}${n}</a>`)}</aside><p class="f">Drag a handle to bend it. Hold Alt to bend one side.</p>`,
  do: ['Points are 10px squares. The active one is larger and in the second accent.', 'Kinds of corner are shown as three small curves.', 'The canvas runs under everything. Only the tool pill has a surface.'],
  no: 'No property panel, no rulers, no checkerboard.',
});

{
  const PX = `
................
......aa........
.....aaaa..aa...
..aa.aada.aaaa..
.aaaa.ad..adaa..
.aada.d..daaa...
..aad.d.dd......
....ddddd.......
......d.........
......d.........
...iiiiiiiii....
...mbbbbbbbm....
....bbbbbbb.....
....bbbbbbb.....
.....bbbbb......
................`.trim().split('\n');
  const K = { a: 'ac', b: 'ac2', i: 'ink', m: 'mut', d: 'ln' };
  const spr = (u, sh = 0) => svg(16 * u, 16 * u, PX.map((r, y) => [...r].map((c, x) => c === '.' ? '' : `<rect x="${(x + (y < 8 ? sh : 0)) * u}" y="${y * u}" width="${u + (u < 3 ? .1 : 0)}" height="${u + (u < 3 ? .1 : 0)}" fill="var(--${K[c]})"/>`).join('')).join(''), 'shape-rendering="crispEdges"');
  app({
    id: 'pixeldesk', n: 'Pixel desk', fam: 'Design', is: 'A pixel editor with the drawing shown at every size',
    p: ['Houseplant: 1b1d1b 272a27 e8ebe7 86b26a cf7d55', 'Berry: 1c1a1d 29262b ece8ec c47f9f 7f97c9', 'Pool: 191d1f 25292c e6eaeb 5fb0bb d9a65b', 'Light: e8eae6 ffffff 1b1d1b 4d7a30 b0522a'],
    fd: 'Pixelify Sans|400;500;600', fb: 'Chivo Mono|400;500|monospace', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '4px' },
    css: `
font-size:12.5px;
.g{position:absolute;left:76px;top:20px;width:320px;height:320px;background:linear-gradient(var(--ln) 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,var(--ln) 1px,transparent 1px) 0 0/20px 20px,var(--sf);outline:2px solid var(--ln)}.g i{position:absolute;left:240px;top:120px;width:20px;height:20px;outline:2px solid var(--ink);background:var(--ac)}
.t{position:absolute;left:16px;top:20px;display:grid;gap:6px}.t button{width:42px;height:42px;background:var(--sf);display:grid;place-items:center;color:var(--mut)}.t button:hover{color:var(--ink)}.t .on{background:var(--ink);color:var(--bg)}
.r{position:absolute;left:416px;right:18px;top:18px}.r .wc{color:var(--mb);margin-left:auto}.r h1{font:500 27px/1 var(--fd);margin:12px 0 14px}.r div{display:flex;align-items:flex-end;gap:14px;background:var(--sf);padding:12px;height:102px}
.r p{margin:16px 0 7px;color:var(--mb)}.c{display:grid!important;grid-template-columns:repeat(5,1fr);gap:4px!important;padding:0!important;background:none!important;height:auto!important}.c i{height:28px;background:var(--k);cursor:pointer}.c i.on{outline:2px solid var(--ink);outline-offset:2px}
.f{position:absolute;left:416px;bottom:20px;display:flex;gap:6px}.f i{width:50px;height:50px;background:var(--sf);display:grid;place-items:center}.f i.on{outline:2px solid var(--ac)}.b{position:absolute;left:76px;bottom:18px;color:var(--mb)}`,
    html: `
<nav class="t">${each(['M10 2h2v2h2v2h-2v2h-2v2H8v2H6v2H2v-4h2V8h2V6h2V4h2z', 'M8 2h6v6h-2v2h-2v2H8v2H2V8h2V6h2V4h2z', 'M2 8h2V6h2V4h2V2h2v2h2v2h2v4h-2v2h-2v2H6v-2H4v-2H2z', 'M2 2h12v12H2zM4 4v8h8V4z'], (d, i) => `<button class="${i ? '' : 'on'}"><svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges"><path d="${d}"/></svg></button>`)}</nav>
<section class="g">${spr(20)}<i></i></section><p class="b">Column 13, row 7</p>
<aside class="r">${wc('sq')}<h1>Fern in pot</h1><div>${spr(4.5)}${spr(2)}${spr(1)}</div><p>Five colours</p><div class="c">${each(['ac', 'ac2', 'ink', 'mut', 'ln'], (c, i) => `<i class="${i ? '' : 'on'}" style="--k:var(--${c})"></i>`)}</div></aside><nav class="f"><i class="on">${spr(2.5)}</i><i>${spr(2.5, .8)}</i><i>${spr(2.5, -.8)}</i></nav>`,
    do: ['Everything sits on a 20px grid with no rounded corners. Tool icons are pixel drawings too.', 'The drawing is shown large, at 4.5, 2 and 1 pixels per square.', 'Only five colours are allowed, and they’re the palette.'],
    no: 'No smooth icons, no soft shadows.',
  });
}

app({
  id: 'typeproof', n: 'Type proof', fam: 'Design', is: 'A font tester with metric lines and one paragraph of sliders',
  p: ['Violet: 1c1b1f 27262b ebeaee a694d9 c8a45f', 'Proof: 1b1b1a 262625 eae9e6 d5825c 85a4b8', 'Bottle: 1a1d1b 242926 e7ebe8 79b38e d29c5c', 'Light: fcfcfa f0f0ec 1b1b1a b04a1f 315f7a'],
  fd: 'Brygada 1918|400;500;700|serif', fb: 'Chivo|400;500', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.w{position:absolute;left:0;right:0;top:0;height:216px}.w svg{position:absolute;inset:0}.w h1{position:absolute;left:18px;top:8px;font:400 176px/190px var(--fd);letter-spacing:-.045em;white-space:nowrap}.w text{font:400 12px/1 var(--fb);fill:var(--mb)}.w .wc{position:absolute;inset:10px 18px auto auto;color:var(--mb)}
.a{position:absolute;left:24px;top:234px;width:218px}.a p{display:grid;grid-template-columns:68px 1fr 30px;align-items:center;height:32px}.a p em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}.a p span{color:var(--mut)}.a i{height:1px;background:var(--mut);position:relative}.a i::before{content:"";position:absolute;left:0;top:-1px;height:3px;width:var(--v);background:var(--ac)}.a i::after{content:"";position:absolute;left:var(--v);top:-8px;width:3px;height:17px;background:var(--ink)}
.p{position:absolute;left:0;right:0;top:216px;bottom:0;background:var(--sf);color:var(--ink)}.f{position:absolute;left:276px;right:24px;top:230px}.f p{font-family:var(--fd);white-space:nowrap;overflow:hidden;border-bottom:1px solid var(--ln)}
.b{position:absolute;left:24px;bottom:16px;display:flex;gap:16px;font-weight:500}.b a{color:var(--mut)}.b a.on{color:var(--at)}`,
  html: `
<section class="w">${svg(600, 216, `${[[43, 'Capital'], [79, 'Small letter'], [160, 'Base'], [202, 'Descender']].map(([y, t], i) => `<path d="M0 ${y}h600" stroke="var(--${i === 2 ? 'ac' : 'ln'})"/><text x="514" y="${y - 5}">${t}</text>`).join('')}`)}<h1>Fjords</h1>${wc('thin')}</section><i class="p"></i>
<section class="a">${each([['Weight', '32%', '420'], ['Size', '70%', '176'], ['Tracking', '40%', '-45']], ([n, v, t]) => `<p><span>${n}</span><i style="--v:${v}"></i><em>${t}</em></p>`)}</section><nav class="b"><a class="on">Upright</a><a>Slanted</a><a>Old figures</a></nav>
<section class="f" data-bleed>${each([[31, 42], [24, 34], [18, 27], [14, 23], [11.500, 20]], ([s, h]) => `<p style="font-size:${s}px;line-height:${h}px">Six wizards quickly jumped over a very lazy bank clerk</p>`)}</section>`,
  do: ['Metric lines cross the whole window. The baseline is the accent.', 'Sliders are a hairline, a 3px fill and a 17px upright as the handle.', 'Five sizes of one sentence, cut off at the margin rather than wrapped.'],
  no: 'No card per weight, no pangram about foxes.',
});

app({
  id: 'pourbands', n: 'Pour bands', fam: 'Design', is: 'A palette builder that shows how much of each colour you use',
  p: ['Orchard: 1a1c19 282b26 e8eae4 98ab5d c98a96', 'House: 1a1a1a 292928 e9e8e5 d07850 6f97a8', 'Harbour: 191c1f 262a2e e6e9ec 6c9ed2 d5a65d', 'Light: f6f5f2 e2e0da 1a1a1a b14e22 2f6377'],
  fd: 'Familjen Grotesk|400;500;600;700', v: { r: '0px', rb: '99px', bw: '0px', sh: 'none', sp: '0px' },
  css: `
.b{position:absolute;left:0;top:0;bottom:0;width:372px;display:flex}.b i{flex:var(--n);background:var(--k);color:var(--t);font-style:normal;padding:0 0 16px 12px;display:flex;flex-direction:column;justify-content:flex-end;font-weight:600;line-height:1.25;transition:flex .35s;position:relative;cursor:ew-resize}.b i span{font-weight:400}.b i:hover{flex:calc(var(--n) + 6)}.b i b{font:600 34px/1 var(--fd);letter-spacing:-.05em;margin-bottom:6px}.b .v{padding:0;align-items:center}.b .v p{writing-mode:vertical-rl;rotate:180deg;margin-bottom:16px;white-space:nowrap}
.b i+i::before{content:"";position:absolute;left:-2px;top:50%;height:34px;width:4px;margin-top:-17px;background:var(--mut);border-radius:2px}
.r{position:absolute;left:396px;right:20px;top:18px;bottom:18px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mut)}.r h1{font-weight:600;font-size:22px;line-height:1.1;letter-spacing:-.03em;margin:14px 0 14px}
.m{height:166px;background:var(--sf);position:relative;overflow:hidden}.m svg{position:absolute;inset:0}
.r p.n{margin-top:12px;color:var(--mut);line-height:1.4}.r div.k{margin-top:auto;display:flex;gap:7px}.r button{height:34px;padding:0 14px;border-radius:var(--rb);font-weight:600;background:var(--sf);color:var(--ink)}.r button:first-child{background:var(--ac);color:var(--on)}`,
  html: `
<section class="b"><i style="--n:46;--k:var(--bg);--t:var(--ib);box-shadow:inset -1px 0 var(--ln)"><b>54</b>Page<span>the quiet part</span></i><i style="--n:24;--k:var(--sf);--t:var(--ink)"><b>24</b>Panels</i><i style="--n:14;--k:var(--ink);--t:var(--bg)"><b>12</b>Words</i><i class="v" style="--n:9;--k:var(--ac);--t:var(--on)"><p>7 Buttons</p></i><i class="v" style="--n:7;--k:var(--ac2);--t:var(--on2)"><p>3 Marks</p></i></section>
<aside class="r">${wc('half')}<h1>Out of every hundred</h1><div class="m">${svg(184, 166, '<path d="M12 12h160v142H12z" fill="var(--bg)"/><path d="M12 12h44v142H12z" fill="color-mix(in srgb,var(--sf) 60%,var(--bg))"/><path d="M68 26h72v9H68zM68 42h52v5H68zM22 26h22v4H22zM22 38h16v4H22zM22 50h24v4H22z" fill="var(--ib)"/><path d="M68 58h92v52H68z" fill="var(--sf)"/><path d="M68 110l30-26 20 16 16-12 26 22z" fill="var(--ac2)"/><rect x="68" y="122" width="44" height="17" rx="8.500" fill="var(--ac)"/>')}</div><p class="n">The first accent only shows up on things you can press.</p><div class="k"><button>Copy it</button><button>Swap marks</button></div></aside>`,
  do: ['Bands fill the window from top to bottom. Width is how much of the page each colour covers.', 'Drag handles are 4px bars on the joins.', 'A tiny page on the right is redrawn with the same shares.'],
  no: 'No colour wheel, no rows of hex codes, no swatch cards.',
});

app({
  id: 'gridmaker', n: 'Grid maker', fam: 'Design', is: 'A page grid tool you set up by editing a sentence',
  p: ['Rose line: 1b1b1c 262628 e9e9ea dc8791 8aa8c4', 'Cyan line: 1a1d1f 24292c e6eaec 6cb5c8 d59d62', 'Gold line: 1c1b18 272520 ebe9e0 d2aa53 91a9a0', 'Light: ffffff f1f1f3 1b1b1c b5394a 2f5f8a'],
  fd: 'Libre Franklin|400;500;600', v: { r: '0px', rb: '6px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.q{position:absolute;left:26px;right:20px;top:18px;font-weight:400;font-size:20px;line-height:1.55;letter-spacing:-.025em;color:var(--mut);padding-right:90px}.q b{font-weight:500;color:var(--ink);border-bottom:2px solid var(--ac);cursor:ew-resize;padding:0 2px}.q .wc{position:absolute;right:0;top:6px}
.p{position:absolute;left:26px;right:26px;top:102px;bottom:0;background:var(--sf);overflow:hidden}.p .m{position:absolute;top:0;bottom:0;width:26px;background:repeating-linear-gradient(135deg,var(--ln) 0 1px,transparent 1px 6px)}
.p .c{position:absolute;top:0;bottom:0;width:32px;background:color-mix(in srgb,var(--ac) 17%,transparent);border:solid color-mix(in srgb,var(--ac) 55%,transparent);border-width:0 1px}
.p .k{position:absolute;background:color-mix(in srgb,var(--ink) 88%,transparent);color:var(--bg);padding:10px 12px;font-weight:600;line-height:1.2;display:flex;justify-content:space-between;align-items:flex-end;transition:translate .2s}.p .k span{font-weight:400;font-size:12.5px}.p .k:hover{translate:0 -3px}.p .k.a{background:var(--ac2);color:var(--on2)}
.p .d{position:absolute;top:8px;font-size:12px;font-weight:600;color:var(--at);text-align:center;width:32px}`,
  html: (() => { const X = i => 26 + i * 42, W = n => n * 42 - 10; return `
<header class="q"><b>12</b> columns, <b>10</b> apart, with <b>26</b> at each edge.<br>Rows sit <b>24</b> below each other.${wc('corner')}</header>
<section class="p" data-bleed><i class="m" style="left:0"></i><i class="m" style="right:0"></i>${rep(12, i => `<i class="c" style="left:${X(i)}px"></i><span class="d" style="left:${X(i)}px">${i + 1}</span>`)}
${each([[0, 7, 36, 116, 'Lead story', '7'], [7, 5, 36, 52, 'Side', '5'], [7, 5, 100, 52, 'Side', '5'], [0, 3, 176, 88, 'Small', '3'], [3, 3, 176, 88, 'Small', '3'], [6, 6, 176, 88, 'Sign up', '6', 'a'], [0, 12, 276, 40, 'Foot', '12']], ([x, n, y, h, t, s, c]) => `<div class="k ${c || ''}" style="left:${X(x)}px;width:${W(n)}px;top:${y}px;height:${h}px">${t}<span>${s}</span></div>`)}</section>`; })(),
  do: ['Settings are a sentence. Numbers you can drag are underlined in the accent.', 'Columns are 32px strips at 17% tint with 1px edges, visible over everything.', 'Margins are hatched so they read as off limits.'],
  no: 'No form fields, no preset list.',
});

{
  const P = (x, y, z) => [262 + (x - y) * 26, 196 + (x + y) * 13 - z * 30].map(n => n.toFixed(1)).join(' ');
  const box = (x, y, z, w, d, h, c) => `<path d="M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}z" fill="color-mix(in srgb,var(--${c}) 84%,white)"/><path d="M${P(x, y + d, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x, y + d, z)}z" fill="var(--${c})"/><path d="M${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x + w, y, z)}z" fill="color-mix(in srgb,var(--${c}) 66%,black)"/>`;
  app({
    id: 'turntable', n: 'Turntable', fam: 'Design', is: 'A 3D scene in three flat tones with a tray of solids',
    p: ['Plaster and jade: 191c1b 262a28 e6e9e7 63a98d cd9b63', 'Plaster and rust: 1a1a1b 272728 e8e7e5 cf7350 7d95a4', 'Plaster and blue: 1a1b1f 27292e e8e9ed 6f90d6 d2a052', 'Light: dcdcda f7f7f5 1a1a1b ab4c2a 5d7a8c'],
    fd: 'Lexend Deca|400;500;600', v: { r: '16px', rb: '99px', bw: '2px', sh: '0 10px 28px rgb(0 0 0/.3)', sp: '8px' },
    css: `
svg.v{position:absolute;inset:0}.n{position:absolute;left:22px;top:20px}.n b{font-weight:500;font-size:20px;letter-spacing:-.035em}.n p{color:var(--mb)}
.w{position:absolute;right:20px;top:20px;color:var(--mb)}
.t{position:absolute;left:50%;translate:-50%;bottom:16px;display:flex;background:var(--sf);border-radius:var(--r);padding:6px;gap:2px;box-shadow:var(--sh)}.t a{width:54px;height:50px;border-radius:11px;display:grid;place-items:center;transition:.15s}.t a:hover{background:var(--ln)}.t a.on{background:var(--ink)}
.s1{position:absolute;right:20px;top:122px;width:92px;color:var(--mb)}.s1 p{display:flex;justify-content:space-between;line-height:27px}.s1 b{font-weight:500;color:var(--ib)}.s1 p:first-child{font-weight:600;color:var(--at)}`,
    html: `
${svg(600, 390, `<g stroke="var(--ln)">${rep(11, i => `<path d="M${P(i - 4, -4, 0)}L${P(i - 4, 6, 0)}M${P(-4, i - 4, 0)}L${P(6, i - 4, 0)}"/>`)}</g><path d="M${P(1, 5, 0)}L${P(5, 5, 0)}L${P(6, 6, 0)}L${P(2, 6, 0)}z" fill="var(--bg)" opacity=".5"/>${box(-3, -3, 0, 2, 2, 3.200, 'mut')}${box(0, -3, 0, 4, 1, 1, 'ink')}${box(0, -2, 0, 1, 3, 3, 'ink')}${box(1, -2, 0, 1, 3, 2.25, 'ink')}${box(2, -2, 0, 1, 3, 1.5, 'ink')}${box(3, -2, 0, 1, 3, .75, 'ink')}${box(-3, 1, 0, 2, 3, .8, 'ac2')}${box(-2.700, 1.500, .8, 1.400, 1.400, 1.400, 'mut')}${box(1, 2, 0, 2, 2, 2, 'ac')}<path d="M${P(1, 4, 0)}L${P(1, 4, 2)}L${P(1, 2, 2)}L${P(3, 2, 2)}L${P(3, 2, 0)}L${P(3, 4, 0)}z" fill="none" stroke="var(--ib)" stroke-width="2" stroke-linejoin="round"/><path d="M${P(2, 3, 2)}L${P(2, 3, 3.200)}" stroke="var(--bg)" stroke-width="2.500"/><circle cx="236" cy="${196 + 65 - 96}" r="6" fill="var(--ac)" stroke="var(--bg)" stroke-width="2.500"/>`, 'class="v"')}
<header class="n"><b>Steps study</b><p>7 solids</p></header><div class="w">${wc('dia')}</div><aside class="s1"><p>Cube</p><p>Wide<b>2</b></p><p>Deep<b>2</b></p><p>Tall<b>2</b></p></aside>
<nav class="t">${each(['<path d="M16 4l12 6v12l-12 6-12-6V10z" fill="C"/><path d="M4 10l12 6 12-6M16 16v12" fill="none" stroke="B" stroke-width="1.500"/>', '<path d="M6 8a10 4 0 0 1 20 0v16a10 4 0 0 1-20 0z" fill="C"/><path d="M6 8a10 4 0 0 0 20 0" fill="none" stroke="B" stroke-width="1.500"/>', '<path d="M16 3l11 20a11 4.500 0 0 1-22 0z" fill="C"/>', '<circle cx="16" cy="16" r="12" fill="C"/><path d="M4 16a12 4.500 0 0 0 24 0" fill="none" stroke="B" stroke-width="1.500"/>', '<path d="M4 26V8a12 9 0 0 1 24 0v18h-7V12a5 5 0 0 0-10 0v14z" fill="C"/>'], (d, i) => `<a class="${i ? '' : 'on'}">${svg(32, 32, d.replace(/"C"/g, i ? '"var(--mut)"' : '"var(--ac)"').replace(/"B"/g, i ? '"var(--sf)"' : '"var(--ink)"'))}</a>`)}</nav>`,
    do: ['Each solid has three flat tones: top 84%, front full, side 66%. No gradients.', 'The ground is a plain 10 by 10 grid that fades into the window.', 'Solids to add sit in a tray, drawn the same way.'],
    no: 'No glossy render, no axis colours, no floating panels.',
  });
}

app({
  id: 'easecurve', n: 'Ease curve', fam: 'Design', is: 'A motion editor that shows speed as spacing',
  p: ['Lime grey: 1b1c18 272922 e9ebe2 b2be63 c98fa5', 'Rust: 1b1a1a 262424 eae7e6 dc7d5b 82a5b4', 'Sky: 1a1c1f 25282d e7eaed 7cb0dd d9a05b', 'Light: f8f7f6 ffffff 1b1a1a ae461f 2d6176'],
  fd: 'Sen|400;500;600;700', v: { r: '12px', rb: '99px', bw: '4px', sh: 'none', sp: '14px' },
  css: `
.e{position:absolute;left:22px;top:22px;width:258px;height:258px;background:var(--sf);border-radius:var(--r)}
.r{position:absolute;left:304px;right:22px;top:20px}.r .wc{margin-left:auto;color:var(--mut)}.r h1{font-weight:600;font-size:27px;line-height:1.1;letter-spacing:-.045em;margin:12px 0 4px}.r p{color:var(--mut);font-size:14px;line-height:1.45}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:18px}.k a{height:58px;border-radius:9px;background:var(--sf);display:grid;place-items:center;color:var(--mut);cursor:pointer}.k a:hover{color:var(--ink)}.k a.on{background:var(--ink);color:var(--bg)}
.t{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:14px}.t b{font-weight:600}.t i{flex:1;height:4px;background:linear-gradient(90deg,var(--ac) 42%,var(--ln) 0);border-radius:2px}
.g{position:absolute;left:0;right:0;bottom:0;height:88px;border-top:1px solid var(--ln)}.g svg{position:absolute;inset:0}.g .m{position:absolute;left:22px;top:26px;width:36px;height:36px;border-radius:50%;background:var(--ac);animation:mv 2.600s cubic-bezier(.7,0,.12,1) infinite alternate}@keyframes mv{0%,12%{translate:0}88%,100%{translate:520px 0}}`,
  html: (() => { const bez = t => { const u = 1 - t; return [3 * u * u * t * .7 + 3 * u * t * t * .12 + t ** 3, 3 * u * t * t + t ** 3]; }; const at = x => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; bez(m)[0] < x ? a = m : b = m; } return bez(a)[1]; }; return `
<section class="e">${svg(258, 258, `<path d="M34 34h190v190H34zM34 129h190M129 34v190" fill="none" stroke="var(--ln)"/><path d="M34 224H167M224 34H57" stroke="var(--ac2)" stroke-width="2"/><path d="M34 224C167 224 57 34 224 34" fill="none" stroke="var(--ac)" stroke-width="4" stroke-linecap="round"/><circle cx="167" cy="224" r="8" fill="var(--ac2)"/><circle cx="57" cy="34" r="8" fill="var(--ac2)"/><path d="M29 219h10v10H29zM219 29h10v10h-10z" fill="var(--ink)"/>`)}</section>
<aside class="r">${wc('pills')}<h1>Slow, quick, settle</h1><p>Good for things that cross the screen.</p><nav class="k">${each(['M6 30L34 6', 'M6 30C22 30 34 22 34 6', 'M6 30C6 14 18 6 34 6', 'M6 30C28 30 10 6 34 6'], (d, i) => `<a class="${i === 3 ? 'on' : ''}">${svg(40, 36, `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/>`)}</a>`)}</nav><p class="t">Lasts<i></i><b>420 ms</b></p></aside>
<section class="g">${svg(600, 88, `${rep(17, i => `<circle cx="${(40 + at(i / 16) * 520).toFixed(1)}" cy="44" r="18" fill="none" stroke="var(--mut)" opacity=".55"/>`)}`)}<i class="m"></i></section>`; })(),
  do: ['Ghost circles are drawn at equal time steps, so close together means slow.', 'Presets are four small curves with no names.', 'Handles are 8px dots in the second accent, ends are squares.'],
  no: 'No timeline full of diamonds, no number fields for the curve.',
});

app({
  id: 'screenflow', n: 'Screen flow', fam: 'Design', is: 'Screens joined by square-cornered lines with the reason written on them',
  p: ['Sapphire: 1a1c20 262930 e7e9ee 6f97e2 d8955c', 'Fern: 1a1d1a 252a26 e6ebe7 77b481 cd8d9b', 'Copper: 1c1a18 292521 ece7e2 d08850 7fa7ad', 'Light: eceef2 ffffff 1a1c20 2952b3 a14f12'],
  fd: 'Wix Madefor Display|400;500;600;700', v: { r: '8px', rb: '99px', bw: '2px', sh: 'none', sp: '16px' },
  css: `
background:radial-gradient(var(--ln) 1px,transparent 1.300px) 6px 6px/24px 24px,var(--bg);
svg.f{position:absolute;inset:0}.k{position:absolute;width:var(--w,96px);height:var(--h,124px);background:var(--sf);border-radius:var(--r);overflow:hidden;transition:translate .2s}.k svg{position:absolute;inset:0;width:100%;height:100%}.k.on{outline:2.5px solid var(--ac);outline-offset:3px}.k:hover{translate:0 -3px}
.n{position:absolute;font-weight:600;font-size:12.5px;white-space:nowrap}
.r{position:absolute;background:var(--bg);color:var(--ib);font-size:12.5px;padding:2px 8px;white-space:nowrap;border:1.5px solid var(--mut);border-radius:var(--rb)}.r.a{background:var(--ac);border-color:var(--ac);color:var(--on);font-weight:600}.r.b{background:var(--ac2);border-color:var(--ac2);color:var(--on2);font-weight:600}
.h{position:absolute;left:24px;right:20px;top:16px;display:flex;align-items:center;gap:10px}.h b{font-weight:600;font-size:16px;letter-spacing:-.02em}.h span{color:var(--mb)}.h .wc{margin-left:auto;color:var(--mb)}`,
  html: `
<header class="h"><b>Getting in</b><span>5 screens, one dead end</span>${wc('ring')}</header>
${svg(600, 390, '<g fill="none" stroke-width="2.500"><path d="M120 160H190" stroke="var(--ac)"/><path d="M286 130h50V118h64" stroke="var(--ac)"/><path d="M448 176v0M496 118h36v104h-22" stroke="var(--ac)"/><path d="M238 222v88h26" stroke="var(--ac2)"/><path d="M370 310h10" stroke="var(--ac2)"/></g><g fill="var(--ac)"><path d="M186 153l10 7-10 7zM396 111l10 7-10 7zM514 215l-10 7 10 7z"/></g><path d="M262 303l10 7-10 7z" fill="var(--ac2)"/><path d="M383 303l14 14M397 303l-14 14" stroke="var(--ac2)" stroke-width="3"/>', 'class="f"')}
${each([[24, 98, 'Email', '<path d="M12 22h56v8H12zM12 36h40v4H12z" fill="var(--ink)"/><path d="M12 58h72v16H12z" fill="var(--ln)"/><rect x="12" y="84" width="72" height="18" rx="9" fill="var(--ac)"/>'], [198, 98, 'Code', '<path d="M12 22h46v8H12z" fill="var(--ink)"/><path d="M12 52h15v22H12zM31 52h15v22H31zM50 52h15v22H50zM69 52h15v22H69z" fill="var(--ln)"/><path d="M12 88h36v4H12z" fill="var(--mut)"/>', 'on'], [408, 62, 'Name', '<circle cx="48" cy="44" r="20" fill="var(--mut)"/><path d="M12 78h72v14H12z" fill="var(--ln)"/><rect x="12" y="100" width="72" height="14" rx="7" fill="var(--ac)"/>'], [274, 248, 'Too many tries', '<path d="M12 22h60v8H12zM12 38h70v4H12zM12 48h50v4H12z" fill="var(--ink)"/><path d="M12 72h40v14H12z" fill="var(--ac2)"/>'], [408, 212, 'Home', '<path d="M0 0h26v124H0z" fill="var(--ln)"/><path d="M36 14h40v7H36zM36 30h50v34H36zM36 72h22v34H36zM64 72h22v34H64z" fill="var(--mut)"/>']], ([x, y, n, d, c]) => `<div class="k ${c || ''}" style="left:${x}px;top:${y}px">${svg(96, 124, d)}</div>`)}
<span class="n" style="left:24px;top:228px">Email</span><span class="n" style="left:154px;top:228px">Code</span><span class="n" style="left:512px;top:66px">Name</span><span class="n" style="left:512px;top:300px">Home</span><span class="n" style="left:168px;top:352px">Too many tries</span>
<span class="r a" style="left:304px;top:92px">right code</span><span class="r b" style="left:188px;top:262px">5 wrong</span>`,
  do: ['Connectors only turn at right angles, 2.5px thick, with solid heads.', 'The reason for a jump sits on the line in a pill.', 'A dead end is a cross in the second accent, so gaps in the flow stand out.'],
  no: 'No curvy spaghetti lines, no phone frames.',
});

app({
  id: 'tokentable', n: 'Token table', fam: 'Design', is: 'Design tokens where each row previews itself',
  p: ['Moss: 1b1c1a 262825 e9eae6 9db56a c98d6d', 'Clay: 1c1b1a 282523 ebe8e5 d97f5b 83a3ae', 'Sea: 1a1d1f 25292c e7eaec 69afc0 d3a061', 'Light: fafaf8 f0f1ed 1b1c1a 56701d 9c4d25'],
  fd: 'Commissioner|400;500;600', fm: 'Sono|400;500|monospace', v: { r: '9px', rb: '6px', bw: '1px', sh: '0 3px 9px rgb(0 0 0/.4)', sp: '16px' },
  css: `
.h{position:absolute;left:24px;right:20px;top:0;height:54px;display:flex;align-items:center;gap:18px;color:var(--mut)}.h b{font-weight:600;font-size:18px;letter-spacing:-.03em;color:var(--ink);margin-right:8px}.h a.on{color:var(--at);font-weight:500}.h .wc{margin-left:auto}
.t{position:absolute;left:0;right:0;top:54px}.t p{display:grid;grid-template-columns:72px 146px 136px 1fr;align-items:center;height:42px;padding:0 24px;border-top:1px solid var(--ln)}.t p b{font:400 13px/1 var(--fm)}.t p span{color:var(--mut)}.t p em{font-style:normal}.t p:hover,.t p.on{background:var(--sf)}.t p u{text-decoration:none;font:400 13px/1 var(--fm);background:var(--ln);border-radius:var(--rb);padding:4px 8px}
.t .c{width:44px;height:24px;border-radius:5px;background:var(--k)}.t .d{width:44px;height:26px;border:solid var(--ink);border-width:2px 0 0 2px;border-radius:9px 0 0 0;height:22px}.t .g{display:flex;gap:16px}.t .g::before,.t .g::after{content:"";width:9px;height:24px;background:var(--ac2)}.t .g{background:linear-gradient(var(--mut),var(--mut)) 9px 50%/16px 1px no-repeat}.t .s1{width:36px;height:22px;border-radius:5px;background:var(--ln);box-shadow:var(--sh)}.t .y{font-weight:600;font-size:23px;letter-spacing:-.04em;line-height:1;font-style:normal}
.f{position:absolute;left:0;right:0;bottom:0;height:42px;padding:0 24px;display:flex;align-items:center;background:var(--ac);color:var(--on);font-weight:500}.f button{margin-left:auto;font-weight:600;text-decoration:underline;text-underline-offset:3px}`,
  html: `
<header class="h"><b>Tokens</b><a class="on">All 38</a><a>Colour</a><a>Space</a><a>Type</a>${wc('plus')}</header>
<section class="t">${each([['<i class="c" style="--k:var(--ac)"></i>', 'action', '<u>moss.60</u>', 'Buttons, links, 24 places', 'on'], ['<i class="c" style="--k:var(--ac2)"></i>', 'notice', '<u>clay.50</u>', 'Warnings, 6 places'], ['<i class="d"></i>', 'corner.card', '9 px', 'Cards, menus, 11 places'], ['<i class="g"></i>', 'gap.4', '16 px', 'Almost everywhere'], ['<i class="s1"></i>', 'lift.menu', '3 down, 9 soft', 'Menus only'], ['<i class="y">Aa</i>', 'type.title', '23 semibold', 'Page titles, 9 places'], ['<i class="c" style="--k:var(--ln)"></i>', 'line', '<u>grey.30</u>', 'Not used yet']], ([d, n, v, u, c]) => `<p class="${c || ''}">${d}<b>${n}</b><em>${v}</em><span>${u}</span></p>`)}</section>
<footer class="f">2 names changed since Friday<button>See what breaks</button></footer>`,
  do: ['The first column draws the token itself: a swatch, a corner, a gap, a lift, a letter.', 'Values that point at another token sit in a small tag. Raw values don’t.', 'Every row says where it’s used, in words.'],
  no: 'No JSON on screen, no grouped accordions.',
});
}

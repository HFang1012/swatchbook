/* Desktop apps: files and system */
{
app({
  id: 'millercols', n: 'Column files', fam: 'System', is: 'A file browser with columns that dim as you go deeper',
  p: ['Steel: 1b1c1e 242629 e7e8eb 86a6d8 d3a05a', 'Clay: 1c1a19 272422 ebe7e4 d8835e 8aafa6', 'Lichen: 1b1c18 25271f e8eadf adb667 86a6bd', 'Light: f3f4f6 ffffff 1b1c1e 2f5da8 8a5710'],
  fd: 'Inclusive Sans|400;500;600', v: { r: '6px', rb: '6px', bw: '1px', sh: 'none', sp: '2px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:46px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:15px;letter-spacing:-.02em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.c{position:absolute;top:46px;bottom:0;padding:8px 6px;overflow:hidden}.c a{display:flex;align-items:center;gap:9px;height:28px;padding:0 9px;border-radius:var(--r);white-space:nowrap}.c a svg{flex:none;color:var(--mut)}.c a.d::after{content:"";width:5px;height:5px;border:solid var(--mut);border-width:1.5px 1.5px 0 0;rotate:45deg;margin-left:auto}.c a:hover{background:var(--ln)}.c a.p{background:var(--ln)}.c a.on{background:var(--ac);color:var(--on)}.c a.on svg{color:var(--on)}
.c1{left:0;width:134px;color:var(--mut)}.c2{left:134px;width:148px;background:color-mix(in srgb,var(--sf) 50%,var(--bg))}.c3{left:282px;width:156px;background:var(--sf)}
.v{position:absolute;left:438px;right:0;top:46px;bottom:0;background:color-mix(in srgb,var(--sf) 88%,var(--ink));padding:20px 18px;color:var(--ink)}.v svg{margin-bottom:14px}.v b{font-weight:600;font-size:15px;line-height:1.25;display:block}.v p{color:color-mix(in srgb,var(--ink) 74%,var(--sf));line-height:1.5}.v button{position:absolute;left:18px;right:18px;bottom:18px;height:34px;border-radius:var(--rb);background:var(--bg);color:var(--ib);font-weight:500;text-align:center}`,
  html: (() => { const F = ic('M1.500 4.500a1 1 0 0 1 1-1h3.500l1.500 1.500h6a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z', 16, 1.3), D = ic('M3.500 2h6l3 3v9h-9zM9.500 2v3h3', 16, 1.3); const C = (n, k, l) => `<div class="c c${n}">${l.map(([t, s, d]) => `<a class="${s || ''} ${d ? 'd' : ''}">${d ? F : D}${t}</a>`).join('')}</div>`; return `
<header class="h"><b>Posters</b><span>5 things, 48 MB</span>${wc('line')}</header>
${C(1, 0, [['Desktop', '', 1], ['Work', 'p', 1], ['Family', '', 1], ['Scans', '', 1], ['Old laptop', '', 1]])}${C(2, 0, [['Clients', '', 1], ['Print', 'p', 1], ['Invoices', '', 1], ['Rates.txt'], ['Fonts I like.txt']])}${C(3, 0, [['Archive', '', 1], ['Fair, final.pdf', 'on'], ['Fair, final 2.pdf'], ['Jazz night.pdf'], ['Sizes.txt']])}
<aside class="v">${svg(96, 128, '<path d="M0 0h96v128H0z" fill="var(--bg)"/><circle cx="48" cy="50" r="32" fill="var(--ac2)"/><path d="M16 50h64a32 32 0 0 1-64 0z" fill="var(--ac)"/><path d="M12 98h50v8H12zM12 112h32v5H12z" fill="var(--ib)"/>')}<b>Fair, final</b><p>PDF, 11 MB<br>Tuesday, 16:20</p><button>Open</button></aside>`; })(),
  do: ['Each column to the right is one step lighter, so depth reads as brightness.', 'The path you took is a grey bar in every column. Only the file itself is accent.', 'The preview is a drawing of the file, not an icon.'],
  no: 'No blue folders, no sidebar of favourites.',
});

app({
  id: 'keyfirst', n: 'Key first', fam: 'System', is: 'A launcher where the shortcut letters are the design',
  p: ['Lime grey: 1b1c1a 272826 e9eae7 b7c46c', 'Clay: 1c1b1a 292725 ebe8e4 da855e', 'Sky: 1a1c1f 262a2e e7eaed 7fb4de', 'Light: dfe0dc fcfcfa 1b1c1a 5a6a12'],
  fd: 'Geist|400;500;600', fm: 'Geist Mono|400;500|monospace', v: { r: '16px', rb: '7px', bw: '1.5px', sh: '0 26px 60px rgb(0 0 0/.45)', sp: '6px' },
  css: `
background:radial-gradient(circle at 50% 50%,transparent 0 120px,var(--ln) 120px 121px,transparent 121px 190px,var(--ln) 190px 191px,transparent 191px 270px,var(--ln) 270px 271px,transparent 271px),var(--bg);
.p{position:absolute;left:84px;right:84px;top:42px;bottom:42px;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh);padding:0 10px 10px;display:flex;flex-direction:column}
.q{height:56px;display:flex;align-items:center;padding:0 10px;font-size:20px;letter-spacing:-.02em}.q i{width:2px;height:22px;background:var(--ac);margin-left:1px}.q span{margin-left:auto;color:var(--mut)}
.p>a{display:flex;align-items:center;gap:13px;height:40px;padding:0 12px 0 8px;border-radius:10px;font-size:14.5px}.p>a:hover,.p>a.on{background:var(--bg);color:var(--ib)}.p>a kbd{width:26px;height:26px;border-radius:var(--rb);border:1.5px solid var(--ln);border-bottom-width:3px;font:500 13px/21px var(--fm);text-align:center;color:var(--mut)}.p>a.on kbd{background:var(--ac);border-color:var(--ac);color:var(--on);line-height:20px}.p>a span{margin-left:auto;color:var(--mut);font-size:13px}.p>a.on span{color:var(--mb)}
.p footer{margin-top:auto;display:flex;gap:16px;padding:0 10px;color:var(--mut);font-size:12.5px}.p footer b{font-weight:500;color:var(--ink)}.p footer .r{margin-left:auto}`,
  html: `
<section class="p"><div class="q">re<i></i><span>${wc('x')}</span></div>${each([['R', 'Resize picture', 'on the clipboard', 'on'], ['E', 'Resume timer', 'Drawings, 1:24'], ['M', 'Reminders', 'App'], ['N', 'Rename 12 files', 'in Scans'], ['S', 'Restart', '']], ([k, t, s, c]) => `<a class="${c || ''}"><kbd>${k}</kbd>${t}<span>${s}</span></a>`)}<footer><span>Hold <b>Alt</b> and press a letter</span><span class="r">5 of 212</span></footer></section>`,
  do: ['Each result has its own letter in a 26px key cap. The chosen one is filled.', 'The panel sits over thin rings that spread from the middle of the screen.', 'Results describe what they’d act on right now.'],
  no: 'No search icon, no app-icon grid, no blur.',
});

app({
  id: 'loadmeters', n: 'Load meters', fam: 'System', is: 'A system monitor with cores as columns and apps as shares',
  p: ['Aqua: 1a1d1f 232729 e5e9eb 70b5c9 dc9159', 'Moss: 1b1d1a 252823 e8ebe5 98b873 cf8d9d', 'Amber: 1c1b18 272520 ebe8df d9a551 84a7bd', 'Light: f1f4f5 ffffff 1a1d1f 1b6378 9e4c10'],
  fd: 'Sometype Mono|400;500;600|monospace', fb: 'Archivo Narrow|400;500;600', v: { r: '0px', rb: '5px', bw: '0px', sh: 'none', sp: '4px' },
  css: `
font-size:14.5px;
.c{position:absolute;left:20px;top:18px;width:330px;height:206px;display:flex;align-items:flex-end;gap:4px}.c div{flex:1;height:100%;background:repeating-linear-gradient(0deg,var(--sf) 0 8px,transparent 8px 11px);position:relative}.c div::before{content:"";position:absolute;left:0;right:0;bottom:0;height:calc(var(--h)*11px);background:repeating-linear-gradient(0deg,var(--ac) 0 8px,transparent 8px 11px);transition:height .4s}.c .e::before{background:repeating-linear-gradient(0deg,var(--ac2) 0 8px,transparent 8px 11px)}
.t{position:absolute;left:372px;right:18px;top:16px;height:210px}.t .wc{margin-left:auto;color:var(--mut)}.t b{font:500 52px/1 var(--fd);letter-spacing:-.07em;display:block;margin-top:8px}.t p{color:var(--mut);margin-bottom:12px}.t dl{margin:0}.t dl div{display:flex;justify-content:space-between;border-top:1px solid var(--ln);line-height:29px}.t dt{color:var(--mut)}.t dd{margin:0}
.m{position:absolute;left:0;right:0;bottom:0;height:148px;background:var(--sf);padding:14px 20px}.m header{display:flex;justify-content:space-between;color:var(--mut);margin-bottom:9px}.m header b{font-weight:600;color:var(--ink)}
.b{display:flex;gap:2px;height:46px}.b i{flex:var(--w);background:var(--c);font-style:normal;color:var(--k);padding:5px 8px;font-weight:600;line-height:1.2;overflow:hidden;white-space:nowrap;cursor:pointer;transition:flex .3s}.b i span{display:block;font-weight:400}.b i:hover{flex:calc(var(--w) + 1)}
.a{display:flex;align-items:center;gap:12px;margin-top:11px}.a button{margin-left:auto;padding:6px 14px;background:var(--ac2);color:var(--on2);border-radius:var(--rb);font-weight:600}`,
  html: `
<section class="c">${each([12, 9, 14, 11, 18, 16, 6, 5, 3, 2], (h, i) => `<div class="${h > 15 ? 'e' : ''}" style="--h:${h}"></div>`)}</section>
<aside class="t">${wc('sq')}<b>46%</b><p>busy, across ten cores</p><dl><div><dt>Heat</dt><dd>61 degrees</dd></div><div><dt>Fan</dt><dd>2,100 a minute</dd></div><div><dt>Battery</dt><dd>3 h at this rate</dd></div></dl></aside>
<section class="m"><header><b>Memory</b><span>11.8 of 16 GB</span></header><div class="b">${each([[4.2, 'Browser', '4.2 GB', 'ac2', 'on2'], [2.6, 'Photos', '2.6 GB', 'ac', 'on'], [1.9, 'System', '1.9 GB', 'mut', 'bg'], [1.6, 'Music', '1.6', 'ln', 'ink'], [1.5, 'Rest', '1.5', 'ln', 'ink'], [4.2, 'Free', '4.2 GB', 'bg', 'ib']], ([w, n, v, c, k]) => `<i style="--w:${w};--c:var(--${c});--k:var(--${k})">${n}<span>${v}</span></i>`)}</div><div class="a">Browser has 61 tabs open. 40 haven’t been looked at today.<button>Put 40 to sleep</button></div></section>`,
  do: ['Cores are columns of 8px blocks. Any core above three quarters uses the second accent.', 'Memory is one bar split by app, so everything adds up to the whole.', 'The foot turns the numbers into one thing you can do.'],
  no: 'No line graphs scrolling, no gauges, no glow.',
});

app({
  id: 'snapline', n: 'Snap line', fam: 'System', is: 'A backup app where going back in time shrinks the past',
  p: ['Night green: 1a1d1c 242826 e6eae8 7bb99c d4a35f', 'Rose brown: 1c1a1a 272424 ebe7e7 cf8a87 8fb0b5', 'Blue: 1a1c20 24272d e6e9ee 7ea2dd cf9a5e', 'Light: e4e8e6 fdfefd 1a1d1c 25694b 8a560e'],
  fd: 'Hanken Grotesk|400;500;600', v: { r: '10px', rb: '99px', bw: '1px', sh: '0 -2px 14px rgb(0 0 0/.25)', sp: '22px' },
  css: `
.k{position:absolute;left:50%;translate:-50%;border-radius:var(--r);background:var(--sf);border:1px solid var(--ln);box-shadow:var(--sh);transition:top .3s}
.k.o{color:var(--mb);font-size:12.5px;text-align:center;line-height:20px}
.m{left:40px;right:40px;translate:none;top:112px;bottom:78px;padding:15px 20px;color:var(--ink)}.m header{display:flex;align-items:baseline;gap:9px;margin-bottom:11px}.m header b{font-weight:600;font-size:16px}.m header span{color:var(--mut)}
.f{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.f div{height:106px;border-radius:7px;background:var(--bg);color:var(--ib);padding:9px 11px;display:flex;flex-direction:column;justify-content:space-between;line-height:1.3;font-weight:500}.f div span{font-weight:400;font-size:12.5px;color:var(--mb)}.f .g{background:none;border:1.5px dashed var(--ac);color:var(--at)}.f .g span{color:var(--at)}.f .c{background:var(--ac2);color:var(--on2)}.f .c span{color:var(--on2)}
.b{position:absolute;left:40px;right:40px;bottom:18px;display:flex;align-items:center;gap:8px}.b svg.r{margin-right:auto}.b button{height:38px;padding:0 17px;border-radius:var(--rb);font-weight:600;background:var(--sf);color:var(--ink)}.b button:last-child{background:var(--ac);color:var(--on)}
.w{position:absolute;right:18px;top:16px;color:var(--mb)}`,
  html: `
<div class="k o" style="top:22px;width:350px;height:60px">Last week</div><div class="k o" style="top:46px;width:396px;height:60px">Sunday</div><div class="k o" style="top:70px;width:446px;height:60px">Yesterday, 18:00</div><div class="w">${wc('x')}</div>
<section class="k m"><header><b>Today, 9:00</b><span>Reports folder, 3 hours ago</span></header><div class="f"><div>Plan.doc<span>same as now</span></div><div class="c">Costs.xls<span>changed since, 41 rows</span></div><div class="g">Photos<span>gone now, 212 files</span></div><div>Notes.txt<span>same as now</span></div></div></section>
<footer class="b">${svg(236, 30, `<path d="M0 22h236" stroke="var(--ln)" stroke-width="2"/>${[4, 38, 66, 90, 112, 132, 150, 166, 181, 195, 208, 220, 231].map((x, i) => `<path d="M${x} 22v-${i === 9 ? 18 : i % 4 ? 7 : 12}" stroke="var(--${i === 9 ? 'ac' : 'mb'})" stroke-width="${i === 9 ? 3 : 2}"/>`).join('')}`, 'class="r"')}<button>Look around</button><button>Bring Photos back</button></footer>`,
  do: ['Older copies are sheets behind, each 22px higher and 50px narrower.', 'Things are described against now: same, changed or gone.', 'Time marks get closer together as they approach today.'],
  no: 'No outer space, no tunnel, no restore wizard.',
});

app({
  id: 'disktiles', n: 'Disk tiles', fam: 'System', is: 'Disk space as a floor of tiles you can empty',
  p: ['Indigo grey: 1b1c20 26282e e8e9ee 8a98d8 cf9360', 'Ochre: 1b1a18 262421 eae7e0 d49e4e 739fa8', 'Fern: 1a1d1a 242825 e7eae6 85b07c c97f6a', 'Light: f3f1ec ffffff 1b1a18 875506 26606b'],
  fd: 'Darker Grotesque|500;600;700;800', v: { r: '3px', rb: '99px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
font-size:17px;line-height:1.15;
.g{position:absolute;left:14px;top:62px;width:572px;height:314px}.g i{position:absolute;left:calc(var(--x)*1px);top:calc(var(--y)*1px);width:calc(var(--w)*1px - 3px);height:calc(var(--h)*1px - 3px);background:var(--c);color:var(--k);border-radius:var(--r);padding:7px 11px;font-style:normal;font-weight:700;overflow:hidden;transition:filter .15s;cursor:pointer}.g i span{display:block;font-weight:500}.g i:hover{filter:brightness(1.12)}.g i.on{outline:2.5px solid var(--ink);outline-offset:-2.5px}.g .big{font-size:29px;letter-spacing:-.03em;line-height:.9}.g .big span{font-size:18px;letter-spacing:0;margin-top:5px}
.g .h{background:repeating-linear-gradient(135deg,var(--c) 0 5px,color-mix(in srgb,var(--c) 70%,var(--bg)) 5px 10px)}
.t{position:absolute;left:18px;right:18px;top:12px;display:flex;align-items:center;gap:12px}.t b{font-weight:700;font-size:31px;letter-spacing:-.04em}.t span{color:var(--mut);margin-top:6px}.t button{margin-left:auto;background:var(--ink);color:var(--bg);padding:6px 15px 9px;border-radius:var(--rb);font-weight:700}.t button:hover{background:var(--ac);color:var(--on)}.t .wc{color:var(--mut)}`,
  html: `
<header class="t"><b>38 GB left</b><span>of 512, was 61 last month</span><button>Clear 27 GB</button>${wc('half')}</header>
<section class="g">${each([[0, 0, 236, 200, 'ac', 'on', 'Videos', '148 GB', 'big'], [0, 200, 150, 114, 'ac', 'on', 'Holiday 2024', '52 GB', ''], [150, 200, 86, 114, 'ac', 'on', 'Clips', '29 GB', ''], [236, 0, 190, 130, 'ac2', 'on2', 'Photos', '94 GB', 'big'], [426, 0, 146, 130, 'mut', 'bg', 'System', '61 GB', ''], [236, 130, 118, 96, 'ln', 'ink', 'Games', '34 GB', ''], [354, 130, 106, 96, 'ln', 'ink', 'Music', '22 GB', ''], [460, 130, 112, 96, 'ln', 'ink', 'Downloads', '19 GB', 'on h'], [236, 226, 150, 88, 'sf', 'ink', 'Work', '17 GB', ''], [386, 226, 74, 88, 'sf', 'ink', 'Mail', '6 GB', ''], [460, 226, 60, 88, 'sf', 'ink', 'Bin', '8 GB', 'h'], [520, 226, 52, 44, 'sf', 'ink', 'Apps', '', ''], [520, 270, 52, 44, 'sf', 'ink', '', '', '']], ([x, y, w, h, c, k, n, s, z]) => `<i class="${z}" style="--x:${x};--y:${y};--w:${w};--h:${h};--c:var(--${c});--k:var(--${k})">${n}<span>${s}</span></i>`)}</section>`,
  do: ['Tiles share edges with 3px gaps and fill the window. Area is size on disk.', 'Hatched tiles are safe to clear. The button adds them up.', 'Names are heavy and tight. The two biggest are set at 29px.'],
  no: 'No sunburst, no donut, no scan animation.',
});

app({
  id: 'prefpanes', n: 'Preference panes', fam: 'System', is: 'Settings written as sentences with controls inside them',
  p: ['Clay: 1c1b1a 272523 ebe8e3 d67f59 87a7b3', 'Aqua: 1a1d1e 242829 e6eaeb 6fb4ba d39d5c', 'Mauve: 1c1b1e 27252a ebe9ed ad93cc 95b27b', 'Light: f6f4f1 ffffff 1c1b1a a84a1f 2f5f72'],
  fd: 'Figtree|400;500;600', v: { r: '10px', rb: '99px', bw: '1px', sh: 'none', sp: '12px' },
  css: `
.n{position:absolute;left:0;right:0;top:0;height:52px;display:flex;align-items:center;gap:20px;padding:0 20px 0 26px;color:var(--mut)}.n a.on{color:var(--ink);font-weight:600}.n a:hover{color:var(--ink)}.n .wc{margin-left:auto}
.s1{position:absolute;left:26px;right:26px;top:60px}.s1 h1{font-weight:500;font-size:29px;letter-spacing:-.04em;margin-bottom:14px}
.r{border-top:1px solid var(--ln);display:flex;align-items:center;gap:8px;height:53px;font-size:15px}.r>:last-child{margin-left:auto}.r em{font-style:normal;font-weight:500;padding:4px 11px;border-radius:8px;background:var(--sf);cursor:pointer;display:inline-flex;gap:8px;align-items:center}.r em::after{content:"";width:6px;height:6px;border:solid var(--mut);border-width:0 1.5px 1.5px 0;rotate:45deg;margin-top:-3px}.r em:hover{background:var(--ln)}
.sw{width:48px;height:28px;border-radius:var(--rb);background:var(--ln);position:relative;flex:none;transition:.2s}.sw::after{content:"";position:absolute;left:4px;top:4px;width:20px;height:20px;border-radius:50%;background:var(--mut);transition:.2s}.sw.on{background:var(--ac)}.sw.on::after{left:24px;background:var(--on)}
.sl{width:190px;height:28px;position:relative}.sl::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--ac) 58%,var(--sf) 0);clip-path:polygon(0 60%,100% 0,100% 100%,0 100%)}.sl::after{content:"";position:absolute;left:58%;top:-3px;bottom:-3px;width:5px;margin-left:-2px;border-radius:3px;background:var(--ink);outline:3px solid var(--bg)}
.th{display:flex;gap:8px}.th i{width:50px;height:34px;border-radius:7px;background:linear-gradient(90deg,var(--a) 34%,var(--b) 0);cursor:pointer;box-shadow:inset 0 0 0 1px var(--ln)}.th i.on{outline:2px solid var(--ac);outline-offset:2px}`,
  html: `
<nav class="n"><a>You</a><a class="on">Look and sound</a><a>Network</a><a>Keys</a><a>Privacy</a><a>Updates</a>${wc('plus')}</nav>
<section class="s1"><h1>Look and sound</h1><div class="r">Use the<em>dark</em>look, and turn it off<em>at sunrise</em><span class="sw on"></span></div><div class="r">Windows look like this<span class="th"><i style="--a:var(--sf);--b:var(--bg)"></i><i class="on" style="--a:var(--ac);--b:var(--sf)"></i><i style="--a:var(--ac2);--b:var(--sf)"></i><i style="--a:var(--mut);--b:var(--ink)"></i></span></div><div class="r">Text is<em>a little larger</em>than normal<span></span></div><div class="r">Sounds play at about half<span class="sl"></span></div><div class="r">Stay quiet from<em>22:00</em>to<em>7:00</em><span class="sw"></span></div></section>`,
  do: ['Every setting is a sentence. The parts you can change sit inside it as soft chips.', 'The volume control is a wedge, because louder should look bigger.', 'Tabs across the top, no sidebar, one column of rows.'],
  no: 'No icon in a coloured square per row, no cards.',
});

app({
  id: 'clipstack', n: 'Clip stack', fam: 'System', is: 'Clipboard history as a fan of clippings of any kind',
  p: ['Teal: 1a1d1d 262a2a e6eaea 6bb5a9 d78f63', 'Marigold: 1b1b1a 282826 eae9e6 dea54a 7ca3c9', 'Pink: 1c1b1c 292729 ece9eb da8ba4 8fa9d0', 'Light: dedddb fdfdfc 1b1b1a c98a22 295f8e'],
  fd: 'Outfit|400;500;600', fm: 'Fragment Mono|400|monospace', v: { r: '10px', rb: '8px', bw: '0px', sh: '0 10px 28px rgb(0 0 0/.35)', sp: '14px' },
  css: `
h1{position:absolute;left:26px;top:22px;font:500 25px/1.1 var(--fd);letter-spacing:-.04em}h1+p{position:absolute;left:26px;top:54px;color:var(--mb);font-size:14px}.w{position:absolute;right:20px;top:20px;color:var(--mb)}
.k{position:absolute;bottom:-12px;width:158px;height:240px;border-radius:var(--r);background:var(--sf);color:var(--ink);box-shadow:var(--sh);padding:14px 15px;transform-origin:50% 190%;rotate:var(--a);transition:translate .25s;line-height:1.4;font-size:14px;cursor:pointer}.k:hover,.k.on{translate:0 -26px}.k span{position:absolute;left:15px;bottom:40px;color:inherit;font-size:12.5px;opacity:.8}.k.on{z-index:3}
.k code{font:400 12.5px/1.55 var(--fm);display:block}.k.c{background:var(--ac);color:var(--on)}.k.c b{font:500 26px/1 var(--fm);letter-spacing:-.06em;font-weight:400}.k.l{background:var(--ac2);color:var(--on2)}.k.p{padding:0;overflow:hidden}.k.p svg{position:absolute;inset:0}.k.p span{color:var(--bg);opacity:1;font-weight:500}
.t{position:absolute;right:20px;top:62px;display:flex;gap:7px}.t kbd{font:500 12.5px/1 var(--fd);padding:5px 9px;border-radius:6px;background:var(--sf);color:var(--ink)}`,
  html: `
<h1>Last things you copied</h1><p>Press a number to paste it</p><div class="w">${wc('ring')}</div>
<div class="k" style="left:56px;--a:-6deg"><code>npm run<br>build<br>--watch</code><span>5, terminal</span></div>
<div class="k c" style="left:140px;--a:-3deg"><b>Aa</b><p style="margin:10px 54px 0 0">A colour. Paste it as hex or a name.</p><span>4, drawing</span></div>
<div class="k p on" style="left:221px;--a:0deg">${svg(158, 240, '<rect width="158" height="240" fill="var(--ink)"/><path d="M0 150L52 86l40 46 26-30 40 48v90H0z" fill="var(--mut)"/><circle cx="116" cy="52" r="20" fill="var(--ac)"/>')}<span>1, a screen picture</span></div>
<div class="k" style="left:302px;--a:3deg;z-index:2;padding-left:66px">Gate code is 4471, then hold.<span style="left:66px">2, chat</span></div>
<div class="k l" style="left:386px;--a:6deg;padding-left:66px">Tide times, north pier<span style="left:66px">3, a link</span></div>`,
  do: ['Clippings fan from a point under the window at 3 degree steps. The newest is in the middle, raised.', 'Each kind looks like itself: code in mono, a colour as a swatch, a picture full-bleed.', 'Numbers say what key pastes it.'],
  no: 'No list rows, no type icons.',
});

app({
  id: 'vaultlist', n: 'Vault list', fam: 'System', is: 'A password app that draws strength as notches on a key',
  p: ['Brass: 1b1a18 272521 e9e6de cfa556 7fa79f', 'Graphite blue: 1a1c1f 25282c e6e9ec 87a9cf d38f66', 'Plum: 1c1a1d 28252a ebe8ec ab8cbe a0b273', 'Light: f2f0ea ffffff 1b1a18 805808 28635a'],
  fd: 'Hepta Slab|400;500', fb: 'Mulish|400;600;700', fm: 'Red Hat Mono|400;500|monospace', v: { r: '8px', rb: '8px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
.l{position:absolute;left:0;top:0;bottom:0;width:218px;padding:16px 0 0 14px}.l .wc{color:var(--mut);margin:0 0 16px 8px}.l a{display:grid;grid-template-columns:34px 1fr;gap:0 11px;align-items:center;height:47px;padding:0 9px;border-radius:var(--r) 0 0 var(--r)}.l a i{width:34px;height:34px;border-radius:50%;border:2px solid var(--ln);grid-row:span 2;font:500 15px/29px var(--fd);text-align:center;color:var(--mut)}.l a b{font-weight:700;line-height:1;align-self:end;margin-bottom:3px}.l a span{color:var(--mut);font-size:12.5px;line-height:1;align-self:start;margin-top:3px}.l a.on{background:var(--sf)}.l a.on i{background:var(--ac);border-color:var(--ac);color:var(--on)}.l a:hover i{border-color:var(--mut)}
.v{position:absolute;left:218px;right:0;top:0;bottom:0;background:var(--sf);padding:26px 28px}.v h1{font:400 30px/1.05 var(--fd);letter-spacing:-.045em}.v h1+p{color:var(--mut);margin:5px 0 12px}
.v dl{margin:14px 0 0}.v dl div{display:grid;grid-template-columns:82px 1fr auto;align-items:center;border-top:1px solid var(--ln);height:42px}.v dt{color:var(--mut)}.v dd{margin:0;font:400 14px/1 var(--fm)}.v dl button{font-weight:700;color:var(--at)}
.v .w{position:absolute;left:28px;right:28px;bottom:24px;display:flex;align-items:center;gap:12px;line-height:1.35}.v .w button{margin-left:auto;background:var(--ac2);color:var(--on2);height:36px;padding:0 15px;border-radius:var(--rb);font-weight:700}`,
  html: `
<nav class="l">${wc('bars')}${each([['H', 'Harbour Bank', 'ines.k'], ['L', 'Library', 'card 20931', 1], ['M', 'Mill Water', 'ines@fieldwork.co'], ['P', 'Post Office', 'ines@fieldwork.co'], ['R', 'Router', 'admin'], ['S', 'School portal', 'parent 118']], ([i, n, u, o]) => `<a class="${o ? 'on' : ''}"><i>${i}</i><b>${n}</b><span>${u}</span></a>`)}</nav>
<main class="v"><h1>Library</h1><p>Used on Sunday to renew two books</p>${svg(326, 66, '<g fill="none" stroke="var(--ac)" stroke-width="3" stroke-linejoin="round"><circle cx="34" cy="33" r="29"/><circle cx="24" cy="33" r="8"/><path d="M62 24H318l6 9-8 14h-14V36h-14v14h-16V36h-12v9h-18V36h-16v14h-14V36H62"/></g>')}<dl><div><dt>Card</dt><dd>20931 4470 18</dd><button>Copy</button></div><div><dt>Password</dt><dd>plum-canoe-${'•'.repeat(6)}</dd><button>Show</button></div></dl><div class="w"><span>You use this password at<br>Router as well.</span><button>Make a new one</button></div></main>`,
  do: ['The key’s teeth are drawn from the password, so every entry has its own key.', 'Letters in rings stand in for logos.', 'Problems are said plainly with the fix beside them.'],
  no: 'No padlocks, no shields, no red strength bar.',
});

app({
  id: 'snapzones', n: 'Snap zones', fam: 'System', is: 'Window layouts drawn as little rooms you drop into',
  p: ['Slate blue: 1a1c20 262930 e7e9ee 7d9de0', 'Clay: 1c1b1a 292725 ebe8e4 d98561', 'Sage: 1b1d1b 272a27 e8ebe7 93b98b', 'Light: d9dce3 fcfcfd 1a1c20 3458b0'],
  fd: 'Reddit Sans|400;500;600', v: { r: '8px', rb: '6px', bw: '2px', sh: '0 18px 44px rgb(0 0 0/.4)', sp: '5px' },
  css: `
.z{position:absolute;border-radius:var(--r);border:2px solid var(--ln);display:grid;place-items:center;color:var(--mb);font-weight:500;font-size:15px;transition:.2s}.z.on{background:color-mix(in srgb,var(--ac) 22%,var(--bg));border-color:var(--ac);color:var(--ib)}
.p{position:absolute;left:50%;top:18px;translate:-50%;background:var(--sf);color:var(--ink);border-radius:14px;box-shadow:var(--sh);padding:12px;display:flex;gap:12px;z-index:2}.p div{display:grid;gap:4px;width:86px;height:56px}.p div i{background:var(--ln);border-radius:4px;transition:.15s;cursor:pointer}.p div i:hover{background:var(--mut)}.p div i.on{background:var(--ac)}
.d{position:absolute;left:196px;top:150px;width:218px;height:146px;border-radius:var(--r);background:var(--ink);color:var(--bg);box-shadow:var(--sh);rotate:2.500deg;z-index:1;padding:11px 14px;opacity:.96}.d header{display:flex;justify-content:space-between;font-weight:600;margin-bottom:12px}.d i{display:block;height:7px;background:var(--bg);opacity:.2;border-radius:2px;margin-bottom:8px;width:calc(var(--w)*1%)}
.d svg.c{position:absolute;left:104px;top:4px;color:var(--bg)}
.f{position:absolute;left:0;right:0;bottom:14px;text-align:center;color:var(--mb)}.f b{font-weight:500;color:var(--ib)}`,
  html: `
<section class="p"><div style="grid-template-columns:1fr 1fr"><i></i><i></i></div><div style="grid-template-columns:1.700fr 1fr;grid-template-rows:1fr 1fr"><i style="grid-row:span 2"></i><i class="on"></i><i></i></div><div style="grid-template-columns:repeat(3,1fr)"><i></i><i></i><i></i></div><div style="padding:0 14px"><i></i></div></section>
<div class="z" style="left:14px;top:14px;width:352px;height:332px;place-items:end start;padding:12px 16px">Browser</div><div class="z on" style="left:376px;top:14px;width:210px;height:161px"></div><div class="z" style="left:376px;top:185px;width:210px;height:161px">Music</div>
<div class="d"><header>Notes${wc('thin')}</header>${each([80, 92, 64, 88, 40], w => `<i style="--w:${w}"></i>`)}</div><p class="f">Let go to put <b>Notes</b> top right. Hold Shift for smaller rooms.</p>`,
  do: ['The screen shows its zones as 2px outlines. The target fills with a tint.', 'Four layouts hang from the top as small drawings you can drop on.', 'The window being moved tilts 2.5 degrees.'],
  no: 'No menu of layout names, no arrows.',
});

app({
  id: 'netpaths', n: 'Net paths', fam: 'System', is: 'Your home network as paths from one box, thick where it’s busy',
  p: ['Turquoise: 1a1d1e 242829 e6eaeb 66b8b5 dc9455', 'Periwinkle: 1b1c20 26272d e8e9ee 919de2 90b87f', 'Clay: 1c1a19 272423 ebe7e5 dc7f5f 88a9b8', 'Light: f4f6f6 ffffff 1a1d1e 1b6664 97500f'],
  fd: 'Rethink Sans|400;500;600;700', v: { r: '99px', rb: '99px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
svg.n{position:absolute;inset:0}.n text{font:600 14px/1 var(--fd);fill:var(--ink)}.n text.m{font-weight:400;font-size:12.5px;fill:var(--mut)}
.h{position:absolute;left:24px;top:20px}.h h1{font:600 23px/1.1 var(--fd);letter-spacing:-.04em}.h p{color:var(--mut);margin-top:3px}
.w{position:absolute;right:18px;top:18px;color:var(--mut)}
.f{position:absolute;left:24px;bottom:22px;width:176px;color:var(--mut);line-height:1.4}.f b{font-weight:600;color:var(--ink);display:block}.f button{margin-top:9px;height:34px;padding:0 15px;border-radius:var(--rb);background:var(--ac2);color:var(--on2);font-weight:600}`,
  html: `
${svg(600, 390, `<g fill="none" stroke-linecap="round"><path d="M150 180C250 180 260 60 372 60" stroke="var(--ln)" stroke-width="3"/><path d="M150 180C250 180 262 120 372 120" stroke="var(--ac)" stroke-width="15"/><path d="M150 180C250 180 270 180 372 180" stroke="var(--ac)" stroke-width="6"/><path d="M150 180C250 180 262 240 372 240" stroke="var(--ac2)" stroke-width="22"/><path d="M150 180C250 180 260 300 372 300" stroke="var(--ln)" stroke-width="3"/><path d="M150 180C240 180 250 352 372 352" stroke="var(--ln)" stroke-width="2" stroke-dasharray="2 8"/></g><rect x="66" y="142" width="108" height="76" rx="16" fill="var(--ink)"/><g fill="var(--bg)"><rect x="82" y="190" width="9" height="12" rx="2"/><rect x="96" y="190" width="9" height="12" rx="2"/><rect x="110" y="190" width="9" height="12" rx="2"/></g><text x="82" y="170" style="fill:var(--bg)">The box</text>
${[[60, 'Kitchen speaker', 'asleep', 'ln'], [120, 'Work laptop', '48 Mb a second', 'ac'], [180, 'Mia’s phone', '9', 'ac'], [240, 'TV', '112, updating', 'ac2'], [300, 'Printer', 'asleep', 'ln'], [352, 'Someone new', 'wants to join', 'mut']].map(([y, n, s, c], i) => `<circle cx="378" cy="${y}" r="${i === 3 ? 17 : i === 1 ? 14 : 10}" fill="var(--${c})"/><text x="404" y="${y - 2}">${n}</text><text x="404" y="${y + 14}" class="m">${s}</text>`).join('')}`, 'class="n"')}
<header class="h"><h1>Everything’s online</h1><p>169 of 300 Mb in use</p></header><div class="w">${wc('dia')}</div><footer class="f"><b>The TV is taking two thirds</b>It’s an update, about 8 minutes.<br><button>Slow it down</button></footer>`,
  do: ['Path thickness is speed, from 2px for asleep to 22px for the busiest.', 'Names sit straight on the window beside their end.', 'Unknown devices are dashed until you let them in.'],
  no: 'No device icons, no radar, no mesh.',
});

app({
  id: 'renamegrid', n: 'Rename grid', fam: 'System', is: 'A batch renamer with before and after on facing sides',
  p: ['Sage: 1b1d1b 252825 e8ebe7 8ebb93 cf94a4', 'Papaya: 1c1b19 272522 ebe8e1 df9355 7fa7ac', 'Blue: 1a1c1f 25282d e7eaee 82a8df d4a159', 'Light: f7f5f1 ffffff 1c1b19 984d0c 275f66'],
  fd: 'Atkinson Hyperlegible Mono|400;500;600|monospace', fb: 'Atkinson Hyperlegible Next|400;500;600', v: { r: '6px', rb: '7px', bw: '1.5px', sh: 'none', sp: '6px' },
  css: `
.b{position:absolute;left:20px;right:20px;top:16px;height:44px;display:flex;align-items:center;gap:6px}.b span{height:38px;border-radius:var(--r);background:var(--sf);display:flex;align-items:center;padding:0 13px;font:500 14px/1 var(--fd)}.b span.a{background:var(--ac);color:var(--on)}.b span.c{background:var(--ac2);color:var(--on2)}.b span.p{background:none;border:1.5px dashed var(--mut);color:var(--mut);font-family:var(--fb)}.b .wc{margin-left:auto;color:var(--mut)}
.g{position:absolute;left:0;right:0;top:74px;bottom:58px;display:grid;grid-template-columns:1fr 1.150fr;font:400 13px/29px var(--fd)}.g div{padding:7px 0 0 20px;overflow:hidden}.g div+div{background:var(--sf);padding-left:22px}.g p{white-space:nowrap;height:29px}.g div:first-child p{color:var(--mut)}.g b{font-weight:500;color:var(--at)}.g u{text-decoration:none;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.g p.k{text-decoration:none;color:var(--ink)}.g s{text-decoration-color:var(--ac)}
.f{position:absolute;left:0;right:0;bottom:0;height:58px;display:flex;align-items:center;gap:14px;padding:0 20px;color:var(--mut)}.f button{margin-left:auto;height:38px;padding:0 18px;border-radius:var(--rb);background:var(--ink);color:var(--bg);font-weight:600;font-size:14px}.f button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<header class="b"><span class="a">Day taken</span><span>garden</span><span class="c">1, 2, 3</span><span class="p">Add a part</span>${wc('corner')}</header>
<section class="g"><div>${each(['IMG_4410.HEIC', 'IMG_4411.HEIC', 'IMG_4415 (1).HEIC', 'photo.jpg', 'IMG_4420.HEIC', 'IMG_4421.HEIC', 'Screen Shot at 9.12.png', 'IMG_4432.HEIC'], t => `<p>${t}</p>`)}</div><div>${each([['2026-05-02', '01', 'heic'], ['2026-05-02', '02', 'heic'], ['2026-05-02', '03', 'heic'], ['2026-05-03', '04', 'jpg'], ['2026-05-03', '05', 'heic'], ['2026-05-03', '06', 'heic'], ['', '', ''], ['2026-05-09', '07', 'heic']], ([d, n, e]) => d ? `<p><b>${d}</b> garden <u>${n}</u>.${e}</p>` : `<p style="color:var(--mut);font-family:var(--fb)">Left alone, it has no date</p>`)}</div></section>
<footer class="f">7 will change, 1 won’t. You can undo this later.<button>Rename 7 files</button></footer>`,
  do: ['The new name is built from solid blocks. Each part keeps its colour in every row.', 'Before is muted on the left, after is bright on a raised right half.', 'Files that can’t be renamed say why in place.'],
  no: 'No pattern codes like %Y, no modal.',
});

app({
  id: 'setupsteps', n: 'Setup steps', fam: 'System', is: 'An installer that fills the window from the bottom as it works',
  p: ['Seaweed: 1a1d1b 252a27 e7ebe8 6fae89', 'Copper: 1c1a19 292523 ebe7e4 cf7d57', 'Dusk: 1b1b20 27282f e9e9ef 8b93d4', 'Light: f1f4f2 ffffff 1a1d1b 2c7049'],
  fd: 'Gloock|400|serif', fb: 'Karla|400;500;700', v: { r: '0px', rb: '99px', bw: '0px', sh: 'none', sp: '16px' },
  css: `
.f{position:absolute;left:0;right:0;bottom:0;height:214px;background:var(--ac);transition:height 1s}.f svg{position:absolute;left:0;top:-15px;width:1200px;color:var(--ac);animation:wv 9s linear infinite}@keyframes wv{to{translate:-600px 0}}
h1{position:absolute;left:34px;top:32px;font:400 47px/1 var(--fd);letter-spacing:-.025em}h1+p{position:absolute;left:36px;top:88px;font-size:15.5px;color:var(--mut)}
.w{position:absolute;right:20px;top:18px;color:var(--mut)}
.l{position:absolute;left:36px;bottom:30px;color:var(--on);font-size:16px}.l li{display:flex;gap:11px;line-height:29px;font-weight:500}.l li.on{font-weight:700}.l li svg{margin-top:6px}.l li.n{opacity:.82}
.t{position:absolute;right:34px;bottom:30px;text-align:right;color:var(--on);font-size:15px}.t b{display:block;font:400 78px/.9 var(--fd);letter-spacing:-.05em}.t button{margin-top:16px;height:38px;padding:0 18px;border-radius:var(--rb);background:var(--on);color:var(--ac);font-weight:700}`,
  html: `
<h1>Putting Fernlog in</h1><p>You can keep working. It’ll open when it’s ready.</p><div class="w">${wc('line')}</div>
<section class="f">${svg(1200, 16, `<path d="M0 8${rep(12, i => `c25 -9 25 -9 50 0s25 9 50 0`)}V16H0z" fill="currentColor"/>`)}</section>
<ul class="l"><li>${ic('M3 8.500l3.500 3.500L13 4.500', 17, 2)}Checked the download</li><li>${ic('M3 8.500l3.500 3.500L13 4.500', 17, 2)}Made room, 380 MB</li><li class="on">${ic('M3 8h10M9 4l4 4-4 4', 17, 2)}Copying files</li><li class="n">${ic('M5 8h6', 17, 2)}Tidying up after itself</li></ul>
<div class="t"><b>55</b>of 100, about a minute<br><button>Stop</button></div>`,
  do: ['Progress is the water level of the whole window, with a slow 100px wave on top.', 'The steps are written in the past tense once they’re done.', 'One serif headline above the line, everything else in the fill.'],
  no: 'No progress bar, no next-next-finish, no licence box.',
});
}

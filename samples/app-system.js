/* Desktop apps: files and system */
{
app({
  id: 'nestfolders', n: 'Folder in folder', fam: 'System', is: 'File browser drawn as folders standing inside each other',
  p: ['Manila: 1d1c1a 55493a efece6 d9b375', 'Slate: 0a0c0e 2f3a43 e9eef1 9dbdd6', 'Moss: 2a2c29 4b5344 f0f2ed b4c99a', 'Light: ffffff f1dfc6 1d1c1a cf9147'],
  fd: 'Inclusive Sans|400;500;600', v: { r: '9px', rb: '9px 9px 0 0', bw: '0px', sh: 'none', sp: '10px' },
  css: `
.d{position:absolute;bottom:0;left:calc(14px + var(--i)*15px);right:calc(14px + var(--i)*15px);top:calc(46px + var(--i)*34px);background:var(--g);border-radius:0 var(--r) 0 0;color:var(--k)}.d>a{position:absolute;left:calc(var(--i)*96px);bottom:100%;margin-bottom:-1px;height:27px;width:104px;padding:0 13px;background:var(--g);border-radius:var(--rb);font-weight:500;font-size:14px;line-height:28px}.d:first-of-type,.d{border-top-left-radius:calc(min(1,var(--i))*9px)}
.d>span{position:absolute;right:14px;top:8px;font-size:13px;opacity:.86}.h{position:absolute;right:18px;top:15px;color:var(--mb)}
.f{position:absolute;left:62px;right:62px;top:164px;display:flex;gap:13px}.f a{flex:1;font-size:13px;text-align:center;color:var(--ib);line-height:1.25}.f svg{margin:0 auto 8px;background:var(--ib)}.f a:hover svg{translate:0 -4px}.f a.o{font-weight:600}.f a.o svg{box-shadow:0 0 0 3px var(--bg),0 0 0 6px var(--ac)}
.b{position:absolute;left:0;right:0;bottom:0;height:52px;background:var(--bg);display:flex;align-items:center;padding-left:28px;gap:18px;font-size:14.5px}.b span{color:var(--mb)}.b button{margin-left:auto;margin-right:28px;align-self:flex-end;height:42px;padding:0 24px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:600}.b button:hover{height:47px}`,
  html: (() => { const g = n => `color-mix(in srgb,var(--ac) ${n}%,var(--bg))`; const P = b => svg(82, 104, b); return `
<div class="h">${wc('thin')}</div>${each([['Work', 74, '214 things', 'var(--on)'], ['Print', 45, '31', 'var(--ib)'], ['Fair', 0, '5, all this week', 'var(--ink)']], ([t, m, c, k], i) => `<div class="d" style="--i:${i};--g:${m ? g(m) : 'var(--sf)'};--k:${k}"><a>${t}</a><span>${c}</span></div>`)}
<div class="f">${each([['Poster, final', '<circle cx="41" cy="43" r="25" fill="var(--ac)"/><path d="M12 82h36M12 91h22" stroke="var(--bg)" stroke-width="5"/>', 1], ['Poster, final 2', '<path d="M0 104V52l41-34 41 34v52z" fill="var(--ac)"/><path d="M12 91h22" stroke="var(--bg)" stroke-width="5"/>'], ['Sizes', `<path d="${rep(9, i => `M12 ${16 + i * 9}h${[58, 50, 58, 30, 0, 58, 46, 58, 22][i]}`)}" stroke="var(--bg)" stroke-width="2.5" opacity=".6"/>`], ['Prices', `<path d="M12 14h58v76H12zM12 29h58M12 44h58M12 59h58M12 74h58M40 14v76" stroke="var(--bg)" stroke-width="2" fill="none" opacity=".7"/><path d="M41 45h28v13H41z" fill="var(--ac)"/>`], ['Lettering', '<text x="41" y="66" text-anchor="middle" font-size="44" font-weight="600" fill="var(--bg)" font-family="Inclusive Sans">Aa</text>']], ([t, d, o]) => `<a class="${o ? 'o' : ''}">${P(d)}${t}</a>`)}</div>
<footer class="b"><b>Poster, final</b><span>11 MB, changed Tuesday at 16:20</span><button>Open</button></footer>`; })(),
  do: ['Where you are is drawn: each folder stands inside the last, its tab one step to the right.', 'Folders are tints of a single colour that deepen towards the front.', 'The button is a folder tab too, rising from the bottom edge.'],
  no: 'No columns, no path bar, no sidebar of places.',
});

app({
  id: 'radialkeys', n: 'Command ring', fam: 'System', is: 'Launcher you flick through instead of scrolling',
  p: ['Lime: 3a3b38 23241f f0f1ea c3d07c', 'Sky: 08090b 20242a e9edf2 8bbde8', 'Rust: 252221 3a3534 f3eeeb e6956f', 'Light: d6d9d9 ffffff 1c1d1a 55670f'],
  fd: 'Prompt|300;400;500', v: { r: '50%', rb: '50%', bw: '0px', sh: '0 12px 40px rgb(0 0 0/.22)', sp: '4px' },
  css: `
svg.r{position:absolute;left:125px;top:20px;overflow:visible}.r path{fill:var(--sf);cursor:pointer;transition:transform .15s;transform-origin:175px 175px}.r path:hover{fill:color-mix(in srgb,var(--sf) 86%,var(--ink))}.r path.o{fill:var(--ac);transform:scale(1.06)}
.k{position:absolute;width:90px;margin:-20px 0 0 -45px;text-align:center;line-height:1.2;color:var(--ink);font-size:14.5px;pointer-events:none;left:calc(var(--x)*1px);top:calc(var(--y)*1px)}.k span{display:block;font-size:13px;color:var(--mut)}.k.o{color:var(--on);font-weight:500}.k.o span{color:var(--on)}
.c{position:absolute;left:230px;top:160px;width:140px;text-align:center;font:300 40px/1 var(--fd)}.c i{display:inline-block;width:2px;height:34px;background:var(--ac);vertical-align:-5px;margin-left:3px}.c p{font:400 13px/1 var(--fd);color:var(--mb);margin-top:10px}
.a{position:absolute;font-size:14px;line-height:1.45;color:var(--mb)}.a b{display:block;color:var(--ib);font-weight:500;font-size:15.5px}.wc{position:absolute;left:22px;top:20px;color:var(--mb)}`,
  html: (() => { const N = ['Resize', 'Resume', 'Reply', 'Rename', 'Record', 'Restart', 'Remind', 'Reopen'], K = 'EUPNCSMO'; const seg = i => { const a = i * 45 - 21.4, b = i * 45 + 21.4, p = (r, d) => polar(175, 175, r, d).join(' '); return `M${p(172, a)}A172 172 0 0 1 ${p(172, b)}L${p(84, b - 2)}A84 84 0 0 0 ${p(84, a + 2)}z`; }; return `
${wc('ring')}${svg(350, 350, rep(8, i => `<path class="${i === 1 ? 'o' : ''}" d="${seg(i)}"/>`), 'class="r"')}
${each(N, (t, i) => { const [x, y] = polar(300, 195, i === 1 ? 137 : 129, i * 45); return `<div class="k ${i === 1 ? 'o' : ''}" style="--x:${x};--y:${y}">${t}<span>${K[i]}</span></div>`; })}
<div class="c">re<i></i><p>8 left</p></div><p class="a" style="right:22px;top:20px;text-align:right"><b>Resume timer</b>Drawings, 1:24</p><p class="a" style="left:22px;bottom:18px">Flick towards one<br>or press its letter</p>`; })(),
  do: ['Typing narrows the ring to eight. The eight never move, so the hand learns them.', 'The slice under the pointer grows 6% and takes the accent.', 'What you typed sits in the hole at 40px, weight 300.'],
  no: 'No results list, no icons, no search box outline.',
});

app({
  id: 'loadmeters', n: 'Load meters', fam: 'System', is: 'A system monitor with cores as columns and apps as shares',
  p: ['Aqua: 050708 191c1e e5e9eb 58b8d2 dc9159', 'Moss: 0a0c09 383a37 e8ebe5 98b873 cf8d9d', 'Amber: 2f2e2a 3f3e3b ebe8df e0a234 84a7bd', 'Light: ffffff ebecec 1a1d1f 1b6378 9e4c10'],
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
  p: ['Night green: 090c0b 373a39 e6eae8 7bb99c d4a35f', 'Rose brown: 403e3e 504e4e ebe7e7 e08986 8fb0b5', 'Blue: 2c2e32 3c3e43 e6e9ee b7d2ff cf9a5e', 'Light: f4f4f2 dcdedc 1a1d1c 25694b 8a560e'],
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
  p: ['Indigo grey: 060609 1b1c20 e8e9ee c3ceff cf9360', 'Ochre: 2f2e2b 3f3e3c eae7e0 f2ca93 739fa8', 'Fern: 090c09 373a37 e7eae6 85b07c c97f6a', 'Light: d4ebf0 ffffff 1b1a18 875506 26606b'],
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
  p: ['Clay: 2f2e2c 3f3e3d ebe8e3 d67f59 87a7b3', 'Aqua: 333637 151819 e6eaeb 6fb4ba d39d5c', 'Mauve: 3f3e41 4f4e51 ebe9ed b493db 95b27b', 'Light: dfe1e0 ffffff 1c1b1a a84a1f 2f5f72'],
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
  p: ['Teal: 333636 151818 e6eaea 6bb5a9 d78f63', 'Marigold: 0b0b0a 393938 eae9e6 e4a22f 7ca3c9', 'Pink: 070607 1c1b1c ece9eb fabecf 8fa9d0', 'Light: c9cdce f3f5f5 1b1b1a c98a22 295f8e'],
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
  p: ['Brass: 3a2a1c 4c3b2c e9e6de cfa556 7fa79f', 'Graphite blue: 3c3f42 4c4f52 e6e9ec b7d4f5 d38f66', 'Plum: 373438 181619 ebe8ec ab8cbe a0b273', 'Light: ffffff ebecec 1b1a18 805808 28635a'],
  fd: 'Hepta Slab|400;500', fb: 'Mulish|400;600;700', fm: 'Red Hat Mono|400;500|monospace', v: { r: '8px', rb: '8px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
.l{position:absolute;left:0;top:0;bottom:0;width:218px;padding:16px 0 0 14px}.l .wc{color:var(--mut);margin:0 0 16px 8px}.l a{display:grid;grid-template-columns:34px 1fr;gap:0 11px;align-items:center;height:47px;padding:0 9px;border-radius:var(--r) 0 0 var(--r)}.l a i{width:34px;height:34px;border-radius:50%;border:2px solid var(--ln);grid-row:span 2;font:500 15px/29px var(--fd);text-align:center;color:var(--mut)}.l a b{font-weight:700;line-height:1;align-self:end;margin-bottom:3px}.l a span{color:var(--mut);font-size:12.5px;line-height:1;align-self:start;margin-top:3px}.l a.on{background:var(--sf)}.l a.on i{background:var(--ac);border-color:var(--ac);color:var(--on)}.l a:hover i{border-color:var(--mut)}
.v{position:absolute;left:218px;right:0;top:0;bottom:0;background:var(--sf);padding:26px 28px}.v h1{font:400 30px/1.05 var(--fd);letter-spacing:-.045em}.v h1+p{color:var(--mut);margin:5px 0 12px}
.v dl{margin:14px 0 0}.v dl div{display:grid;grid-template-columns:82px 1fr auto;align-items:center;border-top:1px solid var(--ln);height:42px}.v dt{color:var(--mut)}.v dd{margin:0;font:400 14px/1 var(--fm)}.v dl button{font-weight:700;color:var(--at)}
.v .w{position:absolute;left:28px;right:28px;bottom:24px;display:flex;align-items:center;gap:12px;line-height:1.35}.v .w button{margin-left:auto;background:var(--ac2);color:var(--on2);height:38px;padding:0 15px 0 38px;border-radius:19px 4px 4px 19px;font-weight:700;position:relative}.v .w button::before{content:"";position:absolute;left:12px;top:12px;width:14px;height:14px;border-radius:50%;background:var(--sf)}.v .w button:hover{padding-left:44px}`,
  html: `
<nav class="l">${wc('bars')}${each([['H', 'Harbour Bank', 'ines.k'], ['L', 'Library', 'card 20931', 1], ['M', 'Mill Water', 'ines@fieldwork.co'], ['P', 'Post Office', 'ines@fieldwork.co'], ['R', 'Router', 'admin'], ['S', 'School portal', 'parent 118']], ([i, n, u, o]) => `<a class="${o ? 'on' : ''}"><i>${i}</i><b>${n}</b><span>${u}</span></a>`)}</nav>
<main class="v"><h1>Library</h1><p>Used on Sunday to renew two books</p>${svg(326, 66, '<g fill="none" stroke="var(--ac)" stroke-width="3" stroke-linejoin="round"><circle cx="34" cy="33" r="29"/><circle cx="24" cy="33" r="8"/><path d="M62 24H318l6 9-8 14h-14V36h-14v14h-16V36h-12v9h-18V36h-16v14h-14V36H62"/></g>')}<dl><div><dt>Card</dt><dd>20931 4470 18</dd><button>Copy</button></div><div><dt>Password</dt><dd>plum-canoe-${'•'.repeat(6)}</dd><button>Show</button></div></dl><div class="w"><span>You use this password at<br>Router as well.</span><button>Make a new one</button></div></main>`,
  do: ['The key’s teeth are drawn from the password, so every entry has its own key.', 'Letters in rings stand in for logos.', 'Problems are said plainly with the fix beside them.'],
  no: 'No padlocks, no shields, no red strength bar.',
});

app({
  id: 'snapzones', n: 'Snap zones', fam: 'System', is: 'Window layouts drawn as little rooms you drop into',
  p: ['Slate blue: 242e3f 353f51 e7e9ee bbd1ff', 'Clay: 070606 1c1b1a ebe8e4 d98561', 'Sage: 0a0c0a 383a38 e8ebe7 8bbc81', 'Light: f4f4f2 dcdedc 1a1c20 3458b0'],
  fd: 'Reddit Sans|400;500;600', v: { r: '8px', rb: '6px', bw: '2px', sh: '0 18px 44px rgb(0 0 0/.4)', sp: '5px' },
  css: `
.z{position:absolute;border-radius:var(--r);border:2px solid var(--ln);display:grid;place-items:center;color:var(--mb);font-weight:500;font-size:15px;transition:.2s}.z.on{background:color-mix(in srgb,var(--ac) 22%,var(--bg));border-color:var(--ac);color:var(--ib)}
.p{position:absolute;left:50%;top:18px;translate:-50%;background:var(--sf);color:var(--ink);border-radius:14px;box-shadow:var(--sh);padding:12px;display:flex;gap:12px;z-index:2}.p div{display:grid;gap:4px;width:86px;height:56px}.p div i{background:var(--ln);border-radius:4px;transition:.15s;cursor:pointer}.p div i:hover{background:var(--mut)}.p div i.on{background:var(--ac)}
.d{position:absolute;left:196px;top:150px;width:218px;height:146px;border-radius:var(--r);background:var(--ink);color:var(--bg);box-shadow:var(--sh);rotate:2.5deg;z-index:1;padding:11px 14px;opacity:.96}.d header{display:flex;justify-content:space-between;font-weight:600;margin-bottom:12px}.d i{display:block;height:7px;background:var(--bg);opacity:.2;border-radius:2px;margin-bottom:8px;width:calc(var(--w)*1%)}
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
  p: ['Turquoise: 010905 0d2017 e6eaeb 49bcb9 dc9455', 'Periwinkle: 34353a 16171b e8e9ee 909df1 90b87f', 'Clay: 403e3d 504e4d ebe7e5 fec0ab 88a9b8', 'Light: f5e2d6 ffffff 1a1d1e 1b6664 97500f'],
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
  p: ['Sage: 3d3f3d 4d4f4d e8ebe7 8ebb93 cf94a4', 'Papaya: 363533 181715 ebe8e1 fdc498 7fa7ac', 'Blue: 050709 1a1c1f e7eaee 82a8df d4a159', 'Light: dfe1e0 ffffff 1c1b19 984d0c 275f66'],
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
  p: ['Seaweed: 050706 1a1d1b e7ebe8 66b98a', 'Copper: 403e3d 504e4d ebe7e4 cf7d57', 'Dusk: 353539 17171b e9e9ef 949dee', 'Light: c9cdce f3f5f5 1a1d1b 2c7049'],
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
<ul class="l"><li>${ic('M3 8.5l3.5 3.5L13 4.5', 17, 2)}Checked the download</li><li>${ic('M3 8.5l3.5 3.5L13 4.5', 17, 2)}Made room, 380 MB</li><li class="on">${ic('M3 8h10M9 4l4 4-4 4', 17, 2)}Copying files</li><li class="n">${ic('M5 8h6', 17, 2)}Tidying up after itself</li></ul>
<div class="t"><b>55</b>of 100, about a minute<br><button>Stop</button></div>`,
  do: ['Progress is the water level of the whole window, with a slow 100px wave on top.', 'The steps are written in the past tense once they’re done.', 'One serif headline above the line, everything else in the fill.'],
  no: 'No progress bar, no next-next-finish, no licence box.',
});
}

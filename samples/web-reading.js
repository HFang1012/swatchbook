/* Websites: reading and media */
{
web({
  id: 'lengthlist', n: 'Length list', fam: 'Reading', is: 'A blog index where longer reads get bigger titles',
  p: ['Fog: 2c2e31 3c3f42 e9ebee 8fb1d0', 'Clay: 0c0b09 3a3937 eeeae2 e88858', 'Hay: 070704 1c1c18 edecdf e2d197', 'Light: f4f4f2 dcdedc 1e1d1b a8461b'],
  fd: 'Spectral|300;400;500|serif', fb: 'Nunito Sans|400;600;700', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '9px' },
  css: `
.top{position:absolute;left:30px;right:30px;top:20px;display:flex;gap:18px;font-size:13px;color:var(--mut)}.top b{font-weight:700;color:var(--ink);font-size:15px;margin-right:auto}
.l{position:absolute;left:30px;right:30px;top:58px;bottom:18px;display:flex;flex-direction:column;justify-content:space-between}
.l a{display:grid;grid-template-columns:1fr 60px;align-items:baseline;border-top:1px solid var(--ln);padding-top:7px;transition:padding .25s}.l a:hover{padding-left:16px;color:var(--at)}
.l h2{font:400 calc(var(--k)*1px)/1.02 var(--fd);letter-spacing:-.03em}.l span{text-align:right;color:var(--mut);font-size:13px}
.l i{display:block;height:3px;background:var(--ac);width:calc(var(--w)*1px);margin-top:7px}`,
  html: `
<nav class="top"><b>Marginal</b><a>Essays</a><a>Short</a><a>About</a></nav>
<section class="l">${each([['How a small town kept its cinema', 47, 24, 190], ['The case for boring tools', 33, 11, 88], ['Notes from a slow month', 25, 6, 48], ['What I got wrong about lists', 20, 4, 32], ['A better way to say no', 17, 2, 16]], ([t, k, m, w]) => `<a style="--k:${k};--w:${w}"><div><h2>${t}</h2><i></i></div><span>${m} min</span></a>`)}</section>`,
  do: ['Title size follows reading time, from 17px for two minutes to 47px for twenty four.', 'A 3px bar under each title is 8px long for every minute.', 'Light serif titles, one sans for everything else.'],
  no: 'No cover images, no category pills, no author photos.',
});

web({
  id: 'sidenotes', n: 'Side notes', fam: 'Reading', is: 'An essay with notes tied to the line by a thin rule',
  p: ['Lamp: 3a2a1c 4c3b2c eae4d8 d1a055', 'Slate: 3b3f42 4b4f52 e4e7ea b1d7f2', 'Moss: 333632 151815 e5e9e1 a5bb82', 'Paper: fbfaf7 f0eee8 26231f 8d5614'],
  fd: 'Crimson Pro|400;500;600|serif', fb: 'Crimson Pro|400;500;600|serif', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
font-size:17px;
.pr{position:absolute;left:0;top:0;height:3px;width:38%;background:var(--ac)}
.a{position:absolute;left:46px;top:30px;width:322px}
h1{font:500 36px/1 var(--fd);letter-spacing:-.03em;margin-bottom:6px;white-space:nowrap}.by{color:var(--mut);margin-bottom:16px;font-size:16px}
.a p{line-height:25px}.a p:last-child{text-indent:20px}
.dc{float:left;font:500 73px/56px var(--fd);padding:4px 8px 0 0;color:var(--at)}
.a u{text-decoration:none;border-bottom:1px solid var(--ac)}
.n{position:absolute;left:408px;width:158px;font-size:15px;line-height:19px;color:var(--mut)}.n::before{content:"";position:absolute;right:166px;top:9px;width:var(--w);height:1px;background:var(--ac)}.n:hover{color:var(--ink)}
.f{position:absolute;left:46px;right:34px;bottom:0;height:46px;background:var(--bg);border-top:1px solid var(--ln);display:flex;justify-content:space-between;align-items:center;font-size:16px;color:var(--mut)}.f b{font-weight:500;color:var(--ink)}`,
  html: `
<i class="pr"></i><article class="a"><h1>On keeping a door open</h1><p class="by">Ruth Alder, 9 minutes</p>
<p><span class="dc">M</span>y grandfather never locked the workshop. Neighbours came for <u>a hinge or a clamp</u>, and left a note on the bench. In forty years he lost <u>two chisels and a ladder</u>.</p><p>The ladder came back. It had been repainted, badly, in the green of the school gates, and nobody ever said who had done it.</p></article>
<p class="n" style="top:138px;--w:56px">The notes are still there, in a biscuit tin.</p><p class="n" style="top:190px;--w:32px">He counted one of the chisels as a gift.</p>
<footer class="f"><span>Next<b> The green gates</b></span><span>5 minutes left</span></footer>`,
  do: ['Text is one 322px column on a 25px line. Notes start level with the words they belong to.', 'A 1px accent rule runs from the underlined words to the note.', 'One typeface in three weights. The drop cap spans two and a half lines.'],
  no: 'No hero image, no share buttons, no boxes around notes.',
});

web({
  id: 'centrewave', n: 'Centre wave', fam: 'Reading', is: 'Podcast page with the sound running down the middle',
  p: ['Coral: 141315 262428 f0edf0 ec8f7a', 'Mist: 3b3f42 4a4f53 eff2f3 a4cfd6', 'Citron: 0a0b08 20221b eef0e6 ccd07a', 'Light: f4f4f2 dcdedc 1b1a1d b23f28'],
  fd: 'Syne|500;600;700', fb: 'Cabin|400;500;600', v: { r: '99px', rb: '99px', bw: '0px', sh: 'none', sp: '8px' },
  css: `
svg.w{position:absolute;left:220px;top:0}.w path{stroke:color-mix(in srgb,var(--ib) 26%,var(--bg));stroke-width:2.6}.w path+path{stroke:var(--ac)}
p,h1{position:absolute}.a{right:392px;text-align:right}.z{left:392px}h1{top:24px;width:190px;font:700 25px/1.08 var(--fd);letter-spacing:-.03em}.e{top:27px;font-size:14px;color:var(--mb)}.e b{display:block;color:var(--ib);font-weight:600}
.t{width:178px;font-size:15px;line-height:21px;color:var(--mb)}.t.n{color:var(--ib);font-size:17px;line-height:23px;font-weight:500}
button{position:absolute;left:272px;top:178px;width:56px;height:56px;border-radius:50%;background:var(--ib);color:var(--bg);display:grid;place-items:center;box-shadow:0 0 0 9px var(--bg)}button:hover{background:var(--ac);color:var(--on)}
.m{position:absolute;left:28px;bottom:22px;font-size:13.5px;color:var(--mb)}.m+.m{left:auto;right:28px}`,
  html: `
${svg(160, 390, (() => { const r = rnd(29), f = (a, b) => { let d = ''; for (let y = a; y < b; y += 6) { if (y > 166 && y < 246) { r(); continue; } const w = 8 + (Math.abs(Math.sin(y / 27)) * .7 + r() * .5) * 56; d += `M${(80 - w).toFixed(1)} ${y}h${(w * 2).toFixed(1)}`; } return d; }; return `<path d="${f(207, 392)}"/><path d="${f(3, 206)}"/>`; })(), 'class="w"')}
<h1 class="a">The man who records empty rooms</h1><p class="z e"><b>Room Tone</b>Episode 48</p>
<p class="z t" style="top:88px">I went at four in the morning. A church still hums when nobody is in it.</p>
<p class="a t n" style="top:183px">What does it<br>sound like?</p><p class="z t" style="top:226px">Like a held breath, and then a radiator.</p><p class="a t" style="top:282px">And people buy that?</p><p class="z t" style="top:304px">Film crews do. Silence always comes from somewhere.</p>
<button aria-label="Pause">${ic('M5.5 3v10M10.5 3v10', 20, 3)}</button><p class="m">14:20 of 41:07</p>`,
  do: ['The waveform is vertical and centred. Time runs down the page.', 'One voice sits left of it, set right-aligned. The other sits right, set left-aligned.', 'Pause is a 56px disc on the wave itself, exactly where the sound is now.'],
  no: 'No player bar, no cover picture, no list of platforms.',
});

web({
  id: 'quotecut', n: 'Cut quote', fam: 'Reading', is: 'An interview page led by quote marks as solid shapes',
  p: ['Brick: 0e0404 291516 f0ebe4 f0815d', 'Petrol: 323638 14181a e7ecee 58b3ca', 'Pear: 3e3f3a 4e4f4a edeee2 d2d794', 'Light: c9cdce f3f5f5 1d1b1a b0401f'],
  fd: 'Gloock|400|serif', fb: 'Work Sans|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '14px' },
  css: `
.q{position:absolute;left:0;top:0;width:214px;height:390px;background:var(--ac)}.q svg{position:absolute;left:30px;top:40px;color:var(--bg)}
.q p{position:absolute;left:30px;bottom:26px;color:var(--on);font-weight:500;font-size:14.5px;line-height:1.35}
h1{position:absolute;left:246px;right:28px;top:38px;font:400 35px/1.09 var(--fd);letter-spacing:-.015em}
.a{position:absolute;left:246px;right:30px;bottom:26px;display:grid;grid-template-columns:1fr 1fr;gap:20px;font-size:13px;line-height:1.5}.a b{display:block;font-weight:600}.a p{color:var(--mut)}
.m{position:absolute;left:246px;right:30px;top:248px;display:flex;justify-content:space-between;border-top:1px solid var(--ln);padding-top:9px;font-weight:500}.m a:hover{color:var(--at)}`,
  html: `
<aside class="q">${svg(154, 118, '<path d="M0 118V62C0 26 22 4 62 0v24C44 28 36 38 36 54h30v64zM88 118V62c0-36 22-58 62-62v24c-18 4-26 14-26 30h30v64z" fill="currentColor"/>')}<p>Hana Okafor<br>makes chairs in Leith</p></aside>
<h1>I stopped drawing chairs and started asking who was tired.</h1>
<nav class="m"><a>Read the interview</a><a>Listen, 32 min</a></nav>
<section class="a"><p><b>What changed?</b>I watched my mother get up from a sofa. It took three tries.</p><p><b>And then?</b>I raised the seat by four centimetres and binned the sketchbook.</p></section>`,
  do: ['Two quote marks are drawn as one 154px shape cut out of a solid accent panel.', 'The quote runs at 35px in a heavy serif with no marks of its own.', 'Questions are bold, answers are muted, with no names repeated.'],
  no: 'No portrait circle, no italics, no carousel.',
});

web({
  id: 'spinesweb', n: 'Book spines', fam: 'Reading', is: 'A library shelf with titles set along the spines',
  p: ['Sea shelf: 3c3f41 4b4f51 e8ecee 7da9bf c4a066', 'Shelf: 363534 181716 ece7dd fac3a6 7c94a0', 'Moss shelf: 060705 1b1c19 eaebe2 93a874 c08163', 'Light: ffffff ebecec 1b1a19 a94c22 3f5f70'],
  fd: 'Faustina|400;500;600|serif', fb: 'Cabin|400;500;600', v: { r: '2px', rb: '6px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
.sh{position:absolute;left:0;right:0;top:86px;height:228px;display:flex;align-items:flex-end;gap:3px;padding:0 28px;border-bottom:7px solid var(--sf)}
.b{height:calc(var(--h)*1px);flex:var(--w) 0 0;background:var(--c);color:var(--t);border-radius:var(--r) var(--r) 0 0;position:relative;transition:translate .25s;cursor:pointer}.b:hover{translate:0 -14px}
.b span{position:absolute;left:50%;top:14px;writing-mode:vertical-rl;translate:-50%;font:500 calc(var(--f,15)*1px)/1 var(--fd);white-space:nowrap}
.b::after{content:"";position:absolute;left:0;right:0;bottom:16px;height:var(--b,3px);background:currentColor;opacity:.55}
.b.o{rotate:7deg;transform-origin:0 100%;margin-right:26px}
.top{position:absolute;left:28px;right:28px;top:22px;display:flex;align-items:center;gap:18px}.top h1{font:500 27px/1 var(--fd);letter-spacing:-.02em;margin-right:auto}.top a{color:var(--mb)}.top a:hover{color:var(--ib)}.top button{background:var(--sf);color:var(--ink);padding:7px 13px;border-radius:var(--rb);font-weight:600}
.f{position:absolute;left:28px;right:28px;bottom:20px;display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--mb)}.f b{color:var(--ib);font:500 17px/1 var(--fd)}`,
  html: `
<header class="top"><h1>Your shelf</h1><a>To read</a><a>Lent out</a><button>Add a book</button></header>
<section class="sh">${each([['The Salt Path Home', 182, 34, 'ac', 'on', 16], ['Quiet Engines', 160, 26, 'sf', 'ink'], ['Small Gods of Leeds', 205, 42, 'ink', 'bg', 19, '9px'], ['Tide Tables', 142, 22, 'ac2', 'on2', 14], ['A History of Rope', 188, 38, 'sf', 'ink', 18], ['Winter Bees', 150, 28, 'ac2', 'on2'], ['Unfinished Bridges', 196, 34, 'ac', 'on', 17, '9px'], ['North', 170, 56, 'ink', 'bg', 34], ['Dust and Lemons', 176, 28, 'sf', 'ink'], ['The Long Table', 200, 36, 'ac2', 'on2', 18], ['Ladder Year', 154, 24, 'ink', 'bg'], ['Letters to a Lathe', 168, 30, 'ac', 'on', 15, '3px', 'o']], ([t, h, w, c, k, f = 15, b = '3px', o = '']) => `<a class="b ${o}" style="--h:${h};--w:${w};--c:var(--${c});--t:var(--${k});--f:${f};--b:${b}"><span>${t}</span></a>`)}</section>
<footer class="f"><b>12 of 30 books this year</b>Lena has “Quiet Engines” until Friday</footer>`,
  do: ['Books are plain rectangles from 22 to 56px wide standing on a 7px shelf.', 'Titles run down the spine. Each has one band near the foot.', 'One book leans 7 degrees at the end of the row. Pointing at a book lifts it 14px.'],
  no: 'No cover thumbnails, no wood texture.',
});

web({
  id: 'onefield', n: 'One field', fam: 'Reading', is: 'A newsletter page where the email field is the headline',
  p: ['Butter: 2e301b 3f402b efeddf deb138', 'Coral: 413d3d 514d4d f0eaea e08775', 'Teal: 323636 141818 e7eded 5fbab3', 'Light: f4f4f2 dcdedc 1c1b17 7d5b06'],
  fd: 'Bitter|300;400;500|serif', fb: 'Bitter|300;400;500|serif', v: { r: '0px', rb: '0px', bw: '3px', sh: 'none', sp: '14px' },
  css: `
.t{position:absolute;left:34px;right:34px;top:24px;display:flex;justify-content:space-between;color:var(--mut);font-size:14px}.t b{font-weight:500;color:var(--ink)}
.p{position:absolute;left:34px;top:76px;width:400px;font-size:18px;line-height:1.5}
.f{position:absolute;left:34px;right:0;top:172px;height:92px;border-bottom:3px solid var(--ink);display:flex;align-items:center;font:300 54px/1 var(--fd);letter-spacing:-.05em;white-space:nowrap}
.f i{width:3px;height:56px;background:var(--ac);margin-left:3px}.f span{color:var(--mut)}
.f button{position:absolute;right:0;bottom:-3px;width:92px;height:95px;background:var(--ac);color:var(--on);display:grid;place-items:center;transition:width .2s}.f button:hover{width:112px}
.l{position:absolute;left:34px;right:34px;bottom:26px;display:flex;gap:26px;font-size:14px;color:var(--mut)}.l a{border-bottom:1px solid var(--ln);padding-bottom:2px}.l a:hover{color:var(--ink);border-color:var(--ac)}`,
  html: `
<header class="t"><b>Second Draft</b>Issue 112 goes out Sunday</header>
<p class="p">One useful idea about writing, every Sunday, short enough to read before the kettle boils.</p>
<div class="f">dana@mail<i></i><span>.com</span><button>${ic('M2 8h12M9 3l5 5-5 5', 30, 1)}</button></div>
<nav class="l">Recent <a>Cut the first line</a><a>Verbs before nouns</a><a>When to stop</a></nav>`,
  do: ['The email field is 54px tall type on a 3px rule. It replaces the headline.', 'Submit is a square block standing on the same rule at the page edge.', 'The likely ending is suggested in the line colour.'],
  no: 'No “join 10,000 readers”, no input box, no mock envelope.',
});

web({
  id: 'bridgetext', n: 'Bridged text', fam: 'Reading', is: 'Two languages side by side with the matching lines joined',
  p: ['Blue: 333539 15171a e9ebee 86aede', 'Rust: 080605 1e1b19 eee8e2 e68a5c', 'Sage: 0a0c09 383a37 eaece8 c2dab5', 'Light: dae8f8 ffffff 1b1d20 2561a0'],
  fd: 'Noto Serif|400;500|serif', fb: 'Noto Sans|400;500;600', v: { r: '6px', rb: '6px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.t{height:50px;display:grid;grid-template-columns:1fr 1fr;align-items:center;font-weight:600;padding:0 28px;border-bottom:1px solid var(--ln)}.t span{display:flex;gap:9px;align-items:center}.t span+span{padding-left:32px}.t a{margin-left:auto;font-weight:400;color:var(--mut)}
.c{position:absolute;top:66px;width:242px;font:400 15.5px/26px var(--fd)}.c p{padding:3px 9px;margin-bottom:8px;border-radius:var(--r);transition:background .2s}.c p.on{background:var(--ac);color:var(--on)}.c p:not(.on):hover{background:var(--sf)}
svg.j{position:absolute;left:261px;top:0}
.b{position:absolute;left:28px;right:28px;bottom:16px;height:42px;background:var(--sf);border-radius:var(--r);display:flex;align-items:center;gap:20px;padding:0 14px;color:var(--mut)}.b b{font-weight:500;color:var(--ink)}.b button{margin-left:auto;color:var(--ink);font-weight:600}`,
  html: `
<header class="t"><span>Português</span><span>English<a>Swap</a></span></header>
<section class="c" style="left:19px"><p>A casa ficava no fim da rua.</p><p class="on">Tinha uma janela que nunca fechava, nem no inverno.</p><p>Minha avó dizia que era para o vento ter por onde sair.</p><p>Eu acreditei nela durante anos.</p></section>
<svg class="j" width="78" height="390" viewBox="0 0 78 390"><path d="M0 106C40 106 38 132 78 132V184C38 184 40 164 0 164z" fill="var(--ac)"/></svg>
<section class="c" style="left:339px"><p>The house was at the end of the street, past the bakery.</p><p class="on">It had a window that never closed, not even in winter.</p><p>My grandmother said the wind needed a way out.</p></section>
<footer class="b"><b>janela</b>window, also a gap in a day’s plans<button>Save word</button></footer>`,
  do: ['The matching sentences are joined by one curved ribbon, so three shapes read as one.', 'Both columns share a 26px line. No line between them.', 'The word you tapped is explained in a single bar at the foot.'],
  no: 'No flags, no two boxes with a swap icon between.',
});

web({
  id: 'chapterbars', n: 'Chapter bars', fam: 'Reading', is: 'A lesson video with chapters as a skyline of attention',
  p: ['Amber: 353535 171717 ecebe7 d99f4f', 'Sky: 2b2e31 3b3f42 e8ebee b2d6f5', 'Fuchsia grey: 413d3f 514d4f eeeaec c886a6', 'Light: dfe1e0 ffffff 1a1a1a 8a5408'],
  fd: 'Sen|400;500;600;700', v: { r: '8px', rb: '50%', bw: '0px', sh: 'none', sp: '2px' },
  css: `
.v{position:absolute;left:0;top:0;right:0;height:290px;background:var(--sf);overflow:hidden}
.v svg{position:absolute;right:46px;top:36px}
.v .h{position:absolute;left:28px;top:22px;font-weight:700;font-size:15px}.v h1{position:absolute;left:28px;top:62px;width:250px;font:600 32px/1.04 var(--fd);letter-spacing:-.05em}
.pl{position:absolute;left:28px;bottom:54px;width:48px;height:48px;border-radius:50%;background:var(--ac);color:var(--on);display:grid;place-items:center}.pl:hover{scale:1.07}
.pl+span{position:absolute;left:90px;bottom:68px;color:var(--mut)}
.k{position:absolute;left:0;right:0;top:252px;height:38px;display:flex;align-items:flex-end;gap:2px}.k i{flex:var(--w);height:calc(var(--h)*1px);background:var(--mut);opacity:.55;transition:height .2s}.k i.d{background:var(--ac);opacity:1}.k i:hover{height:38px;opacity:1}
.c{position:absolute;left:0;right:0;top:290px;bottom:0;display:flex;gap:2px}.c div{flex:var(--w);padding:14px 10px 0 12px;font-weight:500;font-size:13.5px;line-height:1.3;color:var(--mut)}.c div:first-child{padding-left:28px}.c span{display:block;font-weight:400;font-size:12.5px;margin-bottom:3px}.c .on{color:var(--ink);background:linear-gradient(var(--sf),var(--sf))}`,
  html: `
<section class="v">${svg(260, 188, '<circle cx="130" cy="94" r="93" fill="var(--bg)"/><path d="M130 94V14M130 94l70 42" stroke="var(--ink)" stroke-width="3"/><path d="M130 94V22a72 72 0 0 1 62 109z" fill="var(--ac)" opacity=".9"/><circle cx="130" cy="94" r="7" fill="var(--ink)"/>')}<b class="h">Workings</b><h1>Why the hour has sixty minutes</h1><button class="pl"><svg style="position:static" width="16" height="18" viewBox="0 0 16 18"><path d="M2 1l13 8-13 8z" fill="currentColor"/></svg></button><span>4:12 of 11:30</span>
<div class="k">${each([[10, 12, 1], [11, 20, 1], [9, 30, 1], [8, 26, 1], [9, 17], [12, 14], [10, 24], [9, 34], [8, 28], [7, 19], [7, 9]], ([w, h, d]) => `<i class="${d ? 'd' : ''}" style="--w:${w};--h:${h}"></i>`)}</div></section>
<nav class="c">${each([['0:00', 'Counting on knuckles', 21], ['2:31', 'Base sixty', 17, 1], ['5:04', 'Water clocks', 21], ['8:40', 'Why not a hundred?', 24], ['10:20', 'Try it', 14]], ([t, n, w, o]) => `<div class="${o ? 'on' : ''}" style="--w:${w}"><span>${t}</span>${n}</div>`)}</nav>`,
  do: ['The scrub bar is a row of blocks. Height shows which parts people replay.', 'Chapter names hang below at the same widths as the blocks above.', 'The poster is the lesson’s own diagram, drawn in three shapes.'],
  no: 'No big centred play triangle, no thumbnail grid.',
});
}

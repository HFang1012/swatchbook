/* Websites: studios and portfolios */
{
web({
  id: 'peekindex', n: 'Peek index', fam: 'Studio', is: 'A portfolio list with one large drawn preview',
  p: ['Ink and clay: 3e3e3f 4e4e4f ebebe8 d57f58 8298ab', 'Olive: 353632 171814 ebece3 ced89f c7845f', 'Night blue: 050609 1a1c20 e8eaee 7a9fd6 c9a465', 'Light: d8e9f7 ffffff 1a1a1b b34a1f 3a5a74'],
  fd: 'Darker Grotesque|400;500;600;700', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
.p{position:absolute;right:0;top:0;width:270px;height:390px;background:var(--sf)}.p svg{position:absolute;inset:0}
.t{position:absolute;left:28px;top:18px;width:286px;display:flex;justify-content:space-between;font-size:17px;font-weight:500;color:var(--mut)}.t b{font-weight:700;color:var(--ink)}
.l{position:absolute;left:28px;bottom:20px;width:286px}
.l a{display:flex;align-items:baseline;font:500 41px/39px var(--fd);letter-spacing:-.045em;color:var(--mut);transition:.2s}.l a span{margin-left:auto;font-size:17px;line-height:1;letter-spacing:0}.l a.on,.l a:hover{color:var(--ink);padding-left:14px}.l a.on span{color:var(--at)}
.k{position:absolute;right:18px;bottom:14px;font-weight:600;font-size:17px;color:var(--ink)}`,
  html: `
<header class="t"><b>Osei Lund</b><a>About</a><a>Write to us</a></header>
<nav class="l">${each([['Tidewater', 26], ['Form 8', 26], ['Kite Radio', 25, 1], ['Halfpenny', 25], ['Ostrich', 24], ['Plain Bread', 24], ['Room 12', 23]], ([a, b, o]) => `<a class="${o ? 'on' : ''}">${a}<span>20${b}</span></a>`)}</nav>
<div class="p">${svg(270, 390, '<path d="M135 34L236 176 135 318 34 176z" fill="var(--ac)"/><path d="M135 34v284M34 176h202" stroke="var(--sf)" stroke-width="3"/><path d="M135 34L236 176H135z" fill="var(--ac2)"/><path d="M135 318c0 34-44 20-44 52M135 318l-14 22 30 6-26 20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>')}<span class="k">40 stations</span></div>`,
  do: ['Names are set tight at 41px on a 39px line and fill the left column to the bottom.', 'The open project is bright and shifts 14px. The rest are muted.', 'The preview is a full-height panel with one drawing.'],
  no: 'No thumbnails grid, no “selected works” label, no numbering.',
});

web({
  id: 'areacase', n: 'Area compare', fam: 'Studio', is: 'A case study told with two squares at true scale',
  p: ['Fern: 050705 1a1d1a e8ece7 80b671', 'Clay: 403e3d 504e4d efe9e3 d8825b', 'Iris: 353539 17171b ebebf1 989cec', 'Light: dfe1e0 ffffff 1c1a19 ab451b'],
  fd: 'Hubot Sans|400;500;600;700', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '12px' },
  css: `
.b{position:absolute;right:0;bottom:0;width:316px;height:316px;background:var(--sf);padding:16px 18px;font-size:14px;color:var(--mut)}.b b{display:block;color:var(--ink);font:600 30px/1 var(--fd);letter-spacing:-.04em;word-spacing:.12em}
.a{position:absolute;right:0;bottom:0;width:134px;height:134px;background:var(--ac);color:var(--on);padding:14px;font-size:14px}.a b{display:block;font:600 30px/1 var(--fd);letter-spacing:-.04em;word-spacing:.12em}
.t{position:absolute;left:28px;top:22px;right:28px;display:flex;justify-content:space-between;color:var(--mut)}.t b{color:var(--ink);font-weight:700}
h1{position:absolute;left:28px;top:80px;width:236px;font:600 36px/1.03 var(--fd);letter-spacing:-.045em;word-spacing:.06em}
.p{position:absolute;left:28px;bottom:26px;width:210px;font-size:14px;line-height:1.5;color:var(--mut)}.p a{display:inline-block;margin-top:10px;color:var(--ink);font-weight:600;border-bottom:1px solid var(--ac)}`,
  html: `
<header class="t"><b>Weft Studio</b><span>Work for Marlow Clinics</span></header><h1>The form went from eleven pages to two</h1>
<p class="p">We watched nine people fill it in, then removed every question nobody used.<br><a>How we did it</a></p>
<div class="b"><b>11 min</b>before</div><div class="a"><b>2 min</b>after</div>`,
  do: ['Both squares are drawn at the true ratio by area, sharing the bottom right corner.', 'The headline is the result, in words. The numbers live inside the shapes.', 'Everything else is one size of text.'],
  no: 'No stat cards, no laptop mock-up, no client logo.',
});

web({
  id: 'glyphlines', n: 'Glyph lines', fam: 'Studio', is: 'A type specimen with construction lines',
  p: ['Brass: 2e301b 3f402b edeae0 eacd93', 'Vermilion grey: 060606 1c1c1c ecebe8 f0815c', 'Cobalt: 0a0b0f 38393d e9eaee bcd1fe', 'Light: c9cdce f3f5f5 1b1b1b b8431c'],
  fd: 'Brygada 1918|400;500;600;700|serif', fb: 'Anek Latin|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.g{position:absolute;left:0;top:0;width:356px;height:390px;border-right:1px solid var(--ln);overflow:hidden}.g p{position:absolute;left:88px;top:48px;font:400 215px/1.1 var(--fd);letter-spacing:-.05em;white-space:nowrap}
.g i{position:absolute;left:0;right:0;height:1px;background:var(--ac)}.g i::after{content:attr(data-t);position:absolute;left:14px;bottom:2px;font:500 12px/1.2 var(--fb);color:var(--at)}
.r{position:absolute;left:380px;right:26px;top:22px;bottom:22px;display:flex;flex-direction:column}
.r h1{font:600 30px/1 var(--fd);letter-spacing:-.02em}.r>p{color:var(--mut);font-size:14px;line-height:1.4;margin:6px 0 16px}
.w a{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--ln);font:var(--w) 21px/37px var(--fd)}.w a span{font:400 13px/1 var(--fb);color:var(--mut)}.w a.on{color:var(--at)}.w a:hover{color:var(--at)}
.r button{margin-top:auto;height:42px;background:var(--ink);color:var(--bg);font-weight:600;font-size:14.5px;display:flex;justify-content:space-between;align-items:center;padding:2px 15px 0}.r button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<section class="g"><p data-bleed>Rg</p><i style="top:94px" data-t="Cap height"></i><i style="top:138px" data-t="x-height"></i><i style="top:237px" data-t="Baseline"></i><i style="top:297px" data-t="Descender"></i></section>
<section class="r"><h1>Orlando</h1><p>A sturdy text face for small sizes and rough paper.</p><nav class="w"><a style="--w:400">Regular<span>Text</span></a><a class="on" style="--w:500">Medium<span>Text</span></a><a style="--w:600">Semibold<span>Heads</span></a><a style="--w:700">Bold<span>Heads</span></a></nav><button>Buy the family<span>$140</span></button></section>`,
  do: ['Two letters at 215px fill the left panel. Metric lines cross them in the accent.', 'Each weight is shown as its own name.', 'Labels sit on their lines, not in a legend.'],
  no: 'No alphabet dump, no gradients in letters.',
});

web({
  id: 'rampcols', n: 'Ramp columns', fam: 'Studio', is: 'A colour tool that fills the page with stepped columns',
  p: ['Teal and amber: 191c1c 252929 e8ebea 5fa39b cf9d4d', 'Clay and slate: 212121 353535 ebebe9 fdc1a8 7793ab', 'Moss and plum: 1c1e1b 31332f eaebe6 91a96c a97f9c', 'Light: ffffff ebecec 1a1a1a b0481f 335a78'],
  fd: 'Wix Madefor Display|400;500;600', v: { r: '0px', rb: '8px', bw: '0px', sh: '0 10px 30px rgb(0 0 0/.35)', sp: '0px' },
  css: `
.c{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(9,1fr)}.c i{background:color-mix(in srgb,var(--c) var(--k),var(--m));display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-style:normal;font-weight:500;font-size:12px;color:var(--t);transition:padding .2s;cursor:copy}.c i:hover{padding:0 14px 0 26px}
.w{position:absolute;left:0;bottom:0;width:316px;height:174px;background:var(--bg);border-radius:0 14px 0 0;box-shadow:var(--sh);padding:20px 22px}h1{font:600 24px/1.1 var(--fd);letter-spacing:-.045em}.w p{color:var(--mut);margin:5px 0 14px}
.w div{display:flex;gap:8px}.w span{flex:1;height:36px;border:1px solid var(--ln);border-radius:var(--rb);display:flex;align-items:center;gap:8px;padding:0 9px;font-weight:500}.w span::before{content:"";width:16px;height:16px;border-radius:4px;background:var(--ac)}.w button{height:36px;padding:0 14px 6px;border-radius:var(--rb);background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 30%,var(--bg)) 25%,color-mix(in srgb,var(--ac) 65%,var(--bg)) 0 50%,var(--ac) 0 75%,color-mix(in srgb,var(--ac) 60%,var(--ib)) 0) 0 100%/100% 7px no-repeat,var(--ink);color:var(--sf);font-weight:600}.w button:hover{background-size:100% 11px,auto}`,
  html: `
<section class="c">${rep(9, r => each(['ac', 'ac2', 'mut'], c => { const k = [18, 34, 52, 72, 100, 58, 44, 30, 17][r]; return `<i style="--c:var(--${c});--k:${k}%;--m:var(--${r < 4 ? 'ink' : 'bg'});--t:var(--${r < 4 ? 'bg' : r > 4 ? 'ink' : c === 'ac' ? 'on' : c === 'ac2' ? 'on2' : 'bg'})">${r > 4 && c !== 'mut' ? '' : `<span>${(r + 1) * 100}</span>`}</i>`; }))}</section>
<section class="w"><h1>One colour in, a whole scale out</h1><p>Even steps for the eye, not the numbers.</p><div><span>Your colour</span><button>Make a scale</button></div></section>`,
  do: ['Three nine-step ramps cover the whole page with no gaps.', 'The tool floats in one corner as the only rounded thing.', 'Middle step is the picked colour. Lighter steps mix toward text, darker toward background.'],
  no: 'No circles of swatches, no hex codes until you point.',
});

web({
  id: 'keylines', n: 'Icon keylines', fam: 'Studio', is: 'An icon library with one icon blown up on its grid',
  p: ['Sky: 242e3f 353f51 ebebed afd6fa', 'Clay: 0c0b0a 3b3938 efeae5 dd865f', 'Lime grey: 060704 1b1c18 ecede5 b5c155', 'Light: f4f4f2 dcdedc 1b1c1e 1c62a3'],
  fd: 'Onest|400;500;600', v: { r: '9px', rb: '9px', bw: '1.5px', sh: 'none', sp: '6px' },
  css: `
.b{position:absolute;left:24px;top:24px;width:254px;height:254px;background:linear-gradient(var(--ln) 1px,transparent 1px) 0 0/15.875px 15.875px,linear-gradient(90deg,var(--ln) 1px,transparent 1px) 0 0/15.875px 15.875px,var(--sf);outline:1px solid var(--ln)}.b svg{position:absolute;inset:0;color:var(--ink)}
.f{position:absolute;left:24px;top:292px;width:254px}.f b{font-weight:600;font-size:18px;letter-spacing:-.03em}.f p{display:flex;justify-content:space-between;color:var(--mut)}.f div{display:flex;gap:6px;margin-top:10px}.f button{flex:1;height:32px;border:1.5px dashed var(--mb);font-weight:500;text-align:center;color:var(--ib)}.f button:nth-child(2){border:1.5px solid var(--ib);border-radius:var(--rb)}.f button:nth-child(3){border:0;border-radius:var(--rb);background:var(--ac);color:var(--on)}.f button:hover{translate:0 -2px}
.g{position:absolute;left:304px;right:22px;top:72px;bottom:0;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:52px;gap:3px;overflow:hidden}.g a{display:grid;place-items:center;border-radius:var(--r);color:var(--mut);transition:.15s}.g a:hover{background:var(--sf);color:var(--ink)}.g .on{background:var(--sf);color:var(--at)}
.q{position:absolute;left:304px;right:24px;top:24px;height:36px;border-bottom:1.5px solid var(--mut);display:flex;align-items:center;font-size:16px}.q span{margin-left:auto;color:var(--mut);font-size:13px}`,
  html: (() => { const I = ['M3 7.5L8 3l5 4.5V13H3z', 'M8 2.5a5.5 5.5 0 1 0 .1 0M8 5v3.5L10.5 10', 'M2.5 4.5h11v8h-11zM2.5 5l5.5 4 5.5-4', 'M3 8.5l3.5 3.5L13 4.5', 'M4 2.5h8v11L8 10.5 4 13.5z', 'M7 2.5a4.5 4.5 0 1 0 .1 0M10.5 10.5L14 14', 'M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13h10', 'M3 4.5h10M3 8h7M3 11.5h10', 'M5 7V5a3 3 0 0 1 6 0v2M3.5 7h9v6.5h-9z', 'M8 13S2.5 9.8 2.5 6.2A2.8 2.8 0 0 1 8 5a2.8 2.8 0 0 1 5.5 1.2C13.5 9.8 8 13 8 13z', 'M4 13V9M8 13V3M12 13V6.5', 'M2.5 11.5l4-7 3 4.5 1.5-2 2.5 4.5z', 'M8 8.5a3 3 0 1 0-.1 0M2.5 14a5.5 5.5 0 0 1 11 0', 'M13.5 8A5.5 5.5 0 1 1 11.6 3.8M12 1.5v3H9', 'M6.5 9.5l3-3M7.5 4.5l1-1a2.8 2.8 0 0 1 4 4l-1 1M8.5 11.5l-1 1a2.8 2.8 0 0 1-4-4l1-1', 'M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z', 'M4.5 6.5a3.5 3.5 0 0 1 7 0c0 3.5 1.5 4.5 1.5 4.5H3s1.5-1 1.5-4.5M7 13.5h2', 'M2.5 5.5h2.7L6.5 3.5h3l1.3 2h2.7v7h-11zM8 7a2 2 0 1 0 .1 0', 'M3 3l10 10M13 3L3 13', 'M8 2.5L9.7 6.3l4 .4-3 2.7.9 4L8 11.3l-3.6 2.1.9-4-3-2.7 4-.4z', 'M3 13.5V2.5M3 3.5h9l-2 3 2 3H3', 'M11 2.5l2.5 2.5-8 8-3 .5.5-3z', 'M5.5 2.5v11M2.5 5.5h11', 'M8 3v10M3 8h10', 'M4 6l4 4 4-4', 'M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M8 5.2a2.8 2.8 0 1 0 .1 0', 'M12.5 9.5A5.2 5.2 0 1 1 6.5 3.5a4.2 4.2 0 0 0 6 6z', 'M2.5 8S4.5 4 8 4s5.5 4 5.5 4-2 4-5.5 4-5.5-4-5.5-4zM8 6.5a1.5 1.5 0 1 0 .1 0', 'M4.5 3l8 5-8 5z', 'M5.5 3v10M10.5 3v10']; return `
<section class="b">${svg(254, 254, `<g fill="none" stroke="var(--ac)" stroke-dasharray="4 4"><circle cx="127" cy="127" r="111"/><rect x="31.750" y="31.750" width="190.5" height="190.5"/><path d="M0 0l254 254M254 0L0 254"/></g><path transform="scale(15.875)" d="${I[16]}" fill="none" stroke="currentColor" stroke-width="1.5"/>`)}</section>
<section class="f"><b>Bell</b><p>Alerts and reminders<span>16 grid</span></p><div><button>Copy</button><button>Outline</button><button>Solid</button></div></section>
<div class="q">Search<span>640 icons, one weight</span></div><section class="g">${I.map((d, i) => `<a class="${i === 16 ? 'on' : ''}">${ic(d, 22, 1.5)}</a>`).join('')}</section>`; })(),
  do: ['The chosen icon is drawn at 16 times its size over a real 16 unit grid with dashed keylines.', 'All icons share one stroke weight and a 22px size.', 'Icons are bare until you point at one.'],
  no: 'No boxes round each icon, no category sidebar.',
});

web({
  id: 'shapewall', n: 'Shape wall', fam: 'Studio', is: 'A gallery of uneven tiles with a caption that follows the open one',
  p: ['Clay and stone: 060606 1c1c1c e9e6df ea875a 8a8f8c', 'Blue and sand: 3c3f42 4c4f52 e7eaed 72a8e6 b9a67d', 'Sage and rust: 343634 161816 e8eae4 c1dab7 c0714d', 'Light: d7ece2 ffffff 181818 b04a22 5b615e'],
  fd: 'Marcellus|400|serif', fb: 'Red Hat Text|400;500', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '5px' },
  css: `
.g{position:absolute;inset:0 0 46px;display:grid;grid-template-columns:1.2fr 1fr .7fr 1.1fr;grid-template-rows:repeat(6,1fr);gap:5px}.g div{overflow:hidden;background:var(--sf)}.g svg{width:100%;height:100%;transition:scale .5s}.g div:hover svg{scale:1.07}
.f{position:absolute;left:24px;right:24px;bottom:0;height:46px;display:flex;align-items:center;gap:20px;color:var(--mut)}.f b{font:400 21px/1 var(--fd);color:var(--ink);letter-spacing:-.01em}.f a:first-of-type{margin-left:auto}.f a:hover{color:var(--ink)}`,
  html: (() => { const T = (r, w, h, b) => `<div style="grid-row:${r}">${svg(w, h, b, 'preserveAspectRatio="xMidYMid slice"')}</div>`; return `
<section class="g">
${T('1/5', 180, 226, '<rect width="180" height="226" fill="var(--ac)"/><path d="M0 226V120a90 90 0 0 1 180 0v106z" fill="var(--bg)"/><path d="M34 226V126a56 56 0 0 1 112 0v100z" fill="var(--ink)"/>')}
${T('1/3', 150, 112, '<path d="M0 112L75 12l75 100z" fill="var(--ac2)"/><path d="M75 12l75 100H75z" fill="var(--ink)"/>')}
${T('1/4', 104, 170, `${rep(8, i => `<path d="M0 ${i * 22 + 4}h104v${2 + i * 2.2}H0z" fill="var(--ink)"/>`)}`)}
${T('1/3', 164, 112, '<rect width="164" height="112" fill="var(--ink)"/><circle cx="82" cy="112" r="70" fill="var(--ac)"/><circle cx="82" cy="112" r="38" fill="var(--bg)"/>')}
${T('3/7', 150, 228, '<circle cx="75" cy="114" r="62" fill="none" stroke="var(--ac)" stroke-width="20"/><path d="M75 0v228" stroke="var(--sf)" stroke-width="14"/><circle cx="75" cy="114" r="20" fill="var(--ink)"/>')}
${T('3/6', 164, 170, '<rect width="164" height="170" fill="var(--ac2)"/><path d="M0 0h82v85H0zM82 85h82v85H82z" fill="var(--bg)"/><circle cx="82" cy="85" r="42" fill="var(--sf)"/>')}
${T('4/7', 104, 170, '<rect width="104" height="170" fill="var(--ac)"/><path d="M20 170V60a32 32 0 0 1 64 0v110z" fill="var(--sf)"/>')}
${T('5/7', 180, 112, '<path d="M0 112C40 20 80 20 90 66s60 46 90-40v86z" fill="var(--ink)"/>')}
${T('6/7', 164, 54, '<path d="M-10 60L40-6h30L20 60zM54 60l50-66h30L84 60zM118 60l50-66h30l-50 66z" fill="var(--ink)"/>')}</section>
<footer class="f"><b>Ada Winther</b><span>Cut paper, 2019 to now</span><a>Prints</a><a>Shows</a><a>Contact</a></footer>`; })(),
  do: ['Tiles meet the page edges on three sides with 5px gaps. Four column widths, six row steps.', 'Each piece uses at most three shapes and the same five colours.', 'One caption line at the foot is the only text.'],
  no: 'No captions on tiles, no rounded corners, no hover overlays.',
});

web({
  id: 'wipeline', n: 'Wipe line', fam: 'Studio', is: 'Before and after split by a line you can drag',
  p: ['Copper: 1b1a19 2a2827 ede9e3 d6845a 96a3a8', 'Ocean: 050708 191c1e e8ecee add8ef b8a98a', 'Leaf: 343633 161815 e9ebe5 93b46f a9a39a', 'Light: dfe1e0 ffffff 1b1a19 b04a1e 57666c'],
  fd: 'Ysabeau|400;500;600;700', v: { r: '0px', rb: '99px', bw: '3px', sh: 'none', sp: '12px' },
  css: `
.h{position:absolute;inset:0}.h svg{position:absolute;inset:0}.h.b{clip-path:inset(0 0 0 58%)}
.ln{position:absolute;left:58%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:var(--ink)}.ln button{position:absolute;left:50%;top:206px;translate:-50%;width:58px;height:34px;border-radius:var(--rb);background:var(--ink);color:var(--bg);display:grid;place-items:center;cursor:ew-resize}.ln button:hover{background:var(--ac);color:var(--on)}
h1{position:absolute;left:28px;top:20px;font:600 33px/1 var(--fd);letter-spacing:-.04em}.n{position:absolute;right:28px;top:26px;display:flex;gap:18px;font-size:16px;font-weight:500}
.c{position:absolute;bottom:20px;font-weight:600;font-size:17px}`,
  html: (() => { const R = (w, a, b, c, f, l) => svg(600, 390, `<rect width="600" height="390" fill="var(--${w})"/><path d="M0 318h600v72H0z" fill="var(--${f})"/><path d="M60 92h150v120H60z" fill="var(--${a})"/><path d="M132 92v120M60 152h150" stroke="var(--${w})" stroke-width="7"/><path d="M196 262a24 24 0 0 1 24-24h180a24 24 0 0 1 24 24v62H196z" fill="var(--${b})"/><path d="M180 278a14 14 0 0 1 28 0v46h-28zM412 278a14 14 0 0 1 28 0v46h-28zM208 292h204v32H208z" fill="var(--${b})" stroke="var(--${w})" stroke-width="3"/><path d="M500 324V172" stroke="var(--${l})" stroke-width="5"/><path d="M462 176a38 52 0 0 1 76 0z" fill="var(--${c})"/><path d="M478 318h44v8h-44z" fill="var(--${l})"/>`); return `
<div class="h">${R('bg', 'sf', 'ln', 'sf', 'sf', 'ln')}</div><div class="h b">${R('sf', 'ink', 'ac', 'ac2', 'bg', 'ink')}</div>
<div class="ln"><button>${ic('M5 4L1 8l4 4M11 4l4 4-4 4', 18, 1.8)}</button></div>
<h1>Same room, new light</h1><nav class="n"><a>Homes</a><a>Costs</a><a>Call us</a></nav><p class="c" style="left:28px">Before</p><p class="c" style="right:28px">After 9 days</p>`; })(),
  do: ['Both halves share one drawing. Only the fills change across the line.', 'The divider is 3px with a 58 by 34px pill as its handle.', 'The scene is the page. Text sits in the corners.'],
  no: 'No photo pair, no labels in boxes.',
});

web({
  id: 'recordside', n: 'Record side', fam: 'Studio', is: 'An album page with tracks drawn as grooves by length',
  p: ['Midnight: 0a040c 221725 e8e9ef c4cefd', 'Sienna: 363534 181716 ede8e0 d07b52', 'Pine: 3c3f3d 4c4f4d e6ebe8 68b890', 'Light: c9cdce f3f5f5 1a1918 ab4419'],
  fd: 'Bodoni Moda|400;500;600|serif', fb: 'Jost|400;500', v: { r: '50%', rb: '0px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
svg.r{position:absolute;left:-132px;top:-32px;animation:sp 40s linear infinite}@keyframes sp{to{rotate:360deg}}
.i{position:absolute;left:350px;right:28px;top:24px;bottom:24px;display:flex;flex-direction:column}
h1{font:500 45px/.95 var(--fd);letter-spacing:-.035em}.i>p{color:var(--mut);margin:7px 0 auto;font-size:15px}
.t a{display:grid;grid-template-columns:1fr auto;font-size:15.5px;line-height:28px;border-top:1px solid var(--ln);transition:padding .2s}.t a span{color:var(--mut)}.t a.on{color:var(--at)}.t a:hover{padding-left:9px}
.b{display:flex;gap:18px;margin-top:16px;font-weight:500;font-size:15px}.b button{padding-bottom:3px;border-bottom:1px solid var(--mut)}.b button:hover{border-color:var(--ac)}`,
  html: (() => { let r = 214; const L = [4.1, 3.2, 5.6, 2.4, 4.8]; const g = L.map((l, i) => { const w = l * 6.2, s = rep(Math.round(w / 3), k => `<circle cx="227" cy="227" r="${r - k * 3}" fill="none" stroke="var(--${i === 2 ? 'ac' : 'mut'})" stroke-width="1" opacity="${i === 2 ? 1 : .55}"/>`); r -= w + 7; return s; }).join(''); return `
${svg(454, 454, `<circle cx="227" cy="227" r="226" fill="var(--sf)"/>${g}<circle cx="227" cy="227" r="72" fill="var(--ac)"/><path d="M227 155a72 72 0 0 1 0 144z" fill="var(--ink)"/><circle cx="227" cy="227" r="7" fill="var(--bg)"/>`, 'class="r"')}
<section class="i"><h1>Low Tide Radio</h1><p>Mara Voss, five songs</p><nav class="t">${each([['Harbour', '4:06'], ['Salt', '3:12'], ['The Long Field', '5:36', 1], ['Radio, Off', '2:24'], ['Home by Six', '4:48']], ([a, b, o]) => `<a class="${o ? 'on' : ''}">${a}<span>${b}</span></a>`)}</nav><div class="b"><button>Listen</button><button>Buy the record, $24</button></div></section>`; })(),
  do: ['Five bands of grooves, each as wide as its song is long. The playing one is accent.', 'The record is cropped by the left edge and turns once every 40 seconds.', 'High-contrast serif for the title only.'],
  no: 'No sleeve mock-up, no streaming logos.',
});

web({
  id: 'stepcorner', n: 'Stepped corners', fam: 'Studio', is: 'Panels with staircase corners that interlock',
  p: ['Violet grey: 070609 1c1b1f ecebef d7c8f6 c9956e', 'Rust: 0b0b0b 393939 ecebe7 ed8451 85999f', 'Kelp: 2b2f2e 3c3f3e e8ecea b4dcc3 c79d5a', 'Light: ffffff ebecec 1a1a1a b1451a 3f5a63'],
  fd: 'Kode Mono|500;600;700|monospace', fb: 'Chivo|400;500;700', v: { r: '0px', rb: '0px', bw: '0px', sh: 'none', sp: '10px' },
  css: `
.k{position:absolute;padding:20px 22px;transition:translate .25s;--s:14px}.k:hover{translate:0 -4px}
.tr{clip-path:polygon(0 0,calc(100% - 3*var(--s)) 0,calc(100% - 3*var(--s)) var(--s),calc(100% - 2*var(--s)) var(--s),calc(100% - 2*var(--s)) calc(2*var(--s)),calc(100% - var(--s)) calc(2*var(--s)),calc(100% - var(--s)) calc(3*var(--s)),100% calc(3*var(--s)),100% 100%,0 100%)}
.bl{clip-path:polygon(0 0,100% 0,100% 100%,calc(3*var(--s)) 100%,calc(3*var(--s)) calc(100% - var(--s)),calc(2*var(--s)) calc(100% - var(--s)),calc(2*var(--s)) calc(100% - 2*var(--s)),var(--s) calc(100% - 2*var(--s)),var(--s) calc(100% - 3*var(--s)),0 calc(100% - 3*var(--s)))}
h1{font:600 43px/1 var(--fd);letter-spacing:-.075em}h2{font:600 18px/1.15 var(--fd);letter-spacing:-.05em;margin-bottom:5px}.k p{font-size:13.5px;line-height:1.45}
.k nav{position:absolute;left:22px;bottom:20px;display:flex;gap:16px;font-weight:500}.k button{position:absolute;right:20px;bottom:18px;font:600 15px/1 var(--fd);letter-spacing:-.04em;border-bottom:2px solid;padding-bottom:4px}`,
  html: `
<section class="k tr" style="left:12px;top:12px;width:378px;height:222px;background:var(--sf);color:var(--ink)"><h1>We build<br>odd tools<br>for teams</h1><nav><a>Work</a><a>Prices</a><a>Journal</a></nav></section>
<section class="k bl" style="right:12px;top:12px;width:188px;height:266px;background:var(--ac);color:var(--on)"><h2>Now booking March</h2><p>One team, one problem, three weeks.</p><button>Ask us</button></section>
<section class="k tr" style="left:12px;bottom:12px;width:184px;height:134px;background:var(--ac2);color:var(--on2)"><h2>Pocket Till</h2><p>A shop that runs on one screen.</p></section>
<section class="k" style="left:206px;bottom:12px;width:184px;height:134px;background:var(--sf);color:var(--ink)"><h2>Bus Clock</h2><p>Tells drivers when to breathe.</p></section>
<section class="k bl" style="right:12px;bottom:12px;width:188px;height:90px;background:var(--ink);color:var(--bg)"><h2 style="text-align:right">26 tools</h2><p style="text-align:right">All still in use</p></section>`,
  do: ['Corners step in three 14px stairs, cut with clip-path. Only some corners step.', 'Panels are solid colour with 10px gaps and different sizes.', 'A pixel-flavoured mono for headings, a plain grotesque for text.'],
  no: 'No borders, no shadows, no equal grid.',
});

web({
  id: 'fitlines', n: 'Fitted lines', fam: 'Studio', is: 'Every line of the headline stretched to the same width',
  p: ['Steel: 050709 1a1c1f e7eaee 7aaad9', 'Bone: 3e3e3d 4e4e4d ebe9e2 ffc1a3', 'Moss: 343632 161814 e9ebe2 a8b46d', 'Light: f4f4f2 dcdedc 1a1a19 b0461a'],
  fd: 'Anybody|wdth,wght@50..150,400..900', fb: 'Archivo|400;500;600', v: { r: '0px', rb: '0px', bw: '0px', sh: 'none', sp: '0px' },
  css: `
.f{position:absolute;left:22px;top:-2px;width:556px}.f svg{overflow:visible}.f text{font-family:var(--fd);fill:var(--ink);transition:font-variation-settings .4s,fill .3s}.f text:hover{fill:var(--ac)}
.b{position:absolute;left:24px;right:24px;bottom:20px;display:grid;grid-template-columns:1fr 1fr 1fr auto;font-weight:500;line-height:1.4}.b span{color:var(--mut);display:block}.b button{background:var(--ac);color:var(--on);font-weight:600;font-size:14px;padding:0 20px;height:40px}.b button:hover{background:var(--ink);color:var(--bg)}`,
  html: `
<h1 class="f">${svg(556, 296, `${each([['WE MAKE', 92, 84, 700, 108], ['SIGNS', 170, 82, 850, 150], ['FOR PLACES THAT', 218, 48, 600, 92], ['MATTER', 294, 84, 850, 128]], ([t, y, s, w, d]) => `<text x="0" y="${y}" textLength="556" lengthAdjust="spacingAndGlyphs" style="font-size:${s}px;font-weight:${w};font-variation-settings:'wdth' ${d},'wght' ${w}">${t}</text>`)}`)}</h1>
<footer class="b"><p>Hollis &amp; Roe<span>Leeds, since 1988</span></p><p>Shops, schools<span>and one lighthouse</span></p><p>0113 496 0000<span>Weekdays, 8 to 4</span></p><button>Get a price</button></footer>`,
  do: ['Four lines, one width. Size, weight and the font’s width axis all change to fit.', 'Lines are packed with about 10px between them.', 'Everything else is a single 13px row at the foot.'],
  no: 'No outline type, no marquee, no second accent.',
});
}

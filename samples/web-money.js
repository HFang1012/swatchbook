/* Websites: money */
{
web({
  id: 'cardpocket', n: 'Card pockets', fam: 'Money', is: 'Bank cards tucked into stitched wallet slots',
  p: ['Fern and sand: 010905 0d2017 e9ede8 bcdbb9 d0ab70', 'Clay and slate: 3f3e3d 4f4e4d efeae3 d48560 7b93a6', 'Blue and grey: 33353a 15171b e8ebef 74a8e5 9da3ab', 'Light: c9cdce f3f5f5 1c1b1a b14c22 3c5a70'],
  fd: 'Urbanist|400;500;600;700', v: { r: '14px', rb: '99px', bw: '1.5px', sh: '0 -4px 14px rgb(0 0 0/.25)', sp: '12px' },
  css: `
.w{position:absolute;right:30px;top:34px;width:264px;height:322px;background:var(--sf);border-radius:20px;overflow:hidden}
.c{position:absolute;left:18px;right:18px;height:140px;border-radius:var(--r);padding:13px 16px;font-weight:600;font-size:14px;display:flex;justify-content:space-between;transition:translate .25s}.c:hover{translate:0 -10px}
.p{position:absolute;left:0;right:0;bottom:0;background:var(--sf);box-shadow:var(--sh)}.p::before{content:"";position:absolute;left:10px;right:10px;top:6px;border-top:1.5px dashed var(--mut)}
.p p{padding:22px 20px;display:flex;justify-content:space-between;font-weight:500;color:var(--mut)}.p p b{color:var(--ink);font-weight:600}
.t{position:absolute;left:30px;top:28px;bottom:30px;width:240px;display:flex;flex-direction:column}.t>b{font-weight:700;font-size:16px}
.a{font:500 54px/1 var(--fd);letter-spacing:-.05em;margin:auto 0 6px}.a span{color:var(--mut)}.t p{color:var(--mut);font-size:14.5px;line-height:1.45}
.t div{display:flex;gap:9px;margin-top:20px}.t button{height:42px;padding:0 19px;border-radius:var(--rb);font-weight:700;font-size:14px;background:var(--sf)}.t button:first-child{background:var(--ink);color:var(--bg)}.t button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<div class="t"><b>Pocketbook</b><h1 class="a">$3,184<span>.20</span></h1><p>Safe to spend until payday on the 28th. Rent and bills are already set aside.</p><div><button>Send</button><button>Add money</button></div></div>
<section class="w"><div class="c" style="top:22px;background:var(--ac2);color:var(--on2)">Shared<span>4471</span></div><div class="p" style="height:252px"><p></p></div>
<div class="c" style="top:98px;background:var(--ac);color:var(--on)">Everyday<span>0926</span></div><div class="p" style="height:172px"><p></p></div>
<div class="c" style="top:180px;background:var(--ink);color:var(--sf)">Savings<span>7310</span></div><div class="p" style="height:92px"><p>Set aside<b>$1,260</b></p></div></section>`,
  do: ['Each pocket overlaps the card above it, with a soft upward shadow and one dashed stitch line.', 'Only the top 45px of a card shows, so the name and last four digits live there.', 'Cents are muted. The sentence under the balance says what the number means.'],
  no: 'No card chips or logos, no gradients on cards, no charts.',
});

web({
  id: 'stairplans', n: 'Stair plans', fam: 'Money', is: 'Pricing as steps, each taller and wider than the last',
  p: ['Ochre: 3f3e3b 4f4e4b eeebe2 d5a04a', 'Steel: 050709 1a1c1f e9ebee 78a9de', 'Mulberry: 383437 1a1619 efe9ee efc2d9', 'Light: ffffff ebecec 1c1b17 875708'],
  fd: 'Kumbh Sans|400;500;600;700', v: { r: '0px', rb: '6px', bw: '1px', sh: 'none', sp: '16px' },
  css: `
.s1{position:absolute;bottom:0;padding:16px 18px;background:var(--c);color:var(--t)}
.s1 h2{font-weight:600;font-size:15px}.s1 .n{font:600 40px/1 var(--fd);letter-spacing:-.055em;margin:6px 0 10px}.s1 .n span{font-size:14px;letter-spacing:0;font-weight:500;margin-left:5px}
.s1 li{font-size:13px;line-height:1.75}.s1 button{position:absolute;left:18px;right:18px;bottom:18px;height:40px;border-radius:var(--rb);font-weight:700;text-align:center;background:var(--ink);color:var(--bg)}.s1 button:hover{filter:brightness(1.1)}
.s1.x button{background:var(--on);color:var(--ac)}
h1{position:absolute;left:30px;top:26px;font:600 33px/1.03 var(--fd);letter-spacing:-.05em;width:250px}.p{position:absolute;left:30px;top:106px;width:170px;color:var(--mut);font-size:14px}`,
  html: `
<h1>Pay for the step you’re on</h1><p class="p">Move up or down any day. We only bill the difference.</p>
<section class="s1" style="left:30px;width:156px;height:212px;--c:var(--bg);--t:var(--ink);border:1px solid var(--ln);border-bottom:0;border-right:0"><h2>Starter</h2><p class="n">$0</p><ul><li>One project</li><li>A week of history</li></ul><button style="background:none;color:var(--ink);border:1px solid var(--mut)">Start here</button></section>
<section class="s1" style="left:186px;width:182px;height:252px;--c:var(--sf);--t:var(--ink)"><h2>Studio</h2><p class="n">$18<span>a month</span></p><ul><li>Ten projects</li><li>A year of history</li><li>Your own domain</li></ul><button>Try 14 days</button></section>
<section class="s1 x" style="left:368px;width:232px;height:338px;--c:var(--ac);--t:var(--on)"><h2>Company</h2><p class="n">$64<span>a month</span></p><ul><li>Everything in Studio</li><li>No limits on projects</li><li>History that never expires</li><li>Sign in with your directory</li><li>A person who answers in an hour</li></ul><button>Talk to us</button></section>`,
  do: ['Plans are steps that share a floor. Height and width both grow with the plan.', 'The tone climbs too: outline, surface, full accent.', 'The headline fills the space left above the lower steps.'],
  no: 'No “most popular” flag, no tick icons, no toggle for yearly.',
});

web({
  id: 'usageruler', n: 'Usage ruler', fam: 'Money', is: 'A giant ruler you drag to see the price',
  p: ['Teal: 183238 284349 e8edec 54b8ae', 'Coral: 363535 181717 eeebe9 fec0af', 'Straw: 3f3f3a 4f4f4a edecdf ccb35c', 'Light: f4f4f2 dcdedc 1b1b1b b2402a'],
  fd: 'Readex Pro|300;400;500', v: { r: '2px', rb: '2px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
.top{position:absolute;left:30px;right:30px;top:22px;display:flex;gap:18px;color:var(--mut)}.top b{font-weight:500;color:var(--ink);font-size:15px;margin-right:auto}
.q{position:absolute;left:30px;top:78px;font:300 22px/1.3 var(--fd);letter-spacing:-.03em;color:var(--mut)}.q b{font-weight:400;color:var(--ink)}
.n{position:absolute;right:30px;top:62px;font:300 104px/.9 var(--fd);letter-spacing:-.08em}.n sup{font-size:38px;vertical-align:44px;letter-spacing:0;margin-right:4px}
.r{position:absolute;left:0;right:0;top:196px;height:118px;overflow:hidden;background:linear-gradient(90deg,var(--ac) 384px,transparent 0) 0 0/100% 6px no-repeat,var(--sf)}
.r svg{position:absolute;left:0;top:6px}.r text{font:400 12.5px/1 var(--fd);fill:var(--mut)}
.h{position:absolute;left:375px;top:180px;width:20px;height:134px;cursor:ew-resize}.h::before{content:"";position:absolute;left:8px;top:0;bottom:0;width:3px;background:var(--ink)}.h i{position:absolute;left:0;top:0;width:19px;height:30px;background:var(--ink);clip-path:polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)}.h:hover i{background:var(--ac)}
.b{position:absolute;left:30px;right:30px;bottom:22px;display:flex;justify-content:space-between;align-items:center;color:var(--mut)}.b button{color:var(--ink);font-weight:500;border-top:2px solid var(--ib);padding:9px 14px 16px;background:repeating-linear-gradient(90deg,var(--ib) 0 1.5px,transparent 1.5px 10px) 0 100%/100% 7px no-repeat}.b button:hover{color:var(--at);border-color:var(--ac)}`,
  html: `
<nav class="top"><b>Metric</b><a>Product</a><a>Docs</a><a>Pricing</a></nav>
<p class="q">If you send<br><b>32,000 messages</b><br>you pay</p><p class="n"><sup>$</sup>24</p>
<div class="r">${svg(600, 112, `<path d="${rep(101, i => `M${i * 6 + .75} 0V${i % 10 ? (i % 5 ? 14 : 26) : 44}`)}" stroke="var(--mut)" stroke-width="1.5"/>${rep(9, i => `<text x="${(i + 1) * 60}" y="66" text-anchor="middle">${(i + 1) * 5}k</text>`)}<text x="30" y="96" style="fill:var(--ink)">First 5k free</text><text x="420" y="96">After 50k, ask us</text>`)}</div><div class="h"><i></i></div>
<footer class="b">Unused messages roll over for a year.<button>Start sending</button></footer>`,
  do: ['The slider is a ruler that spans the page edge to edge with three heights of tick.', 'The handle is a 3px line under a cut plate. Spent range is a 6px accent strip on top.', 'The page reads as one sentence that ends in the price.'],
  no: 'No plan cards, no rounded slider thumb.',
});

web({
  id: 'ratesboard', n: 'Type converter', fam: 'Money', is: 'Currency exchange as two huge editable numbers',
  p: ['Mint: 050706 191c1b e8ecea 74c19f', 'Sand: 0d0b08 3b3935 eee9df cfa873', 'Sky: 2c2e31 3c3f42 e9ebee 7baeeb', 'Light: d8ece1 ffffff 191c1a 24664a'],
  fd: 'Sofia Sans Semi Condensed|300;400;500;600', v: { r: '0px', rb: '50%', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.x{position:absolute;left:0;right:0;height:126px;padding:14px 28px}.x.a{top:0}.x.b{top:126px;background:var(--sf)}
.x p{display:flex;justify-content:space-between;font-size:16px;color:var(--mut)}.x p b{font-weight:500;color:var(--ink)}
.x h1,.x h2{font:300 88px/.95 var(--fd);letter-spacing:-.045em;white-space:nowrap}.x.b h2{color:var(--at)}.x h1 i{display:inline-block;width:3px;height:62px;background:var(--ac);vertical-align:-4px;margin-left:5px}
.sw{position:absolute;left:366px;top:102px;width:48px;height:48px;border-radius:var(--rb);background:var(--ac);color:var(--on);display:grid;place-items:center;transition:rotate .3s;z-index:1}.sw:hover{rotate:180deg}
.t{position:absolute;left:0;right:0;top:252px;bottom:0;display:grid;grid-template-columns:repeat(4,1fr)}.t div{padding:14px 0 0 28px;font-size:16px;font-weight:500;position:relative}.t div+div{border-left:1px solid var(--ln);padding-left:16px}.t span{display:block;color:var(--mut);font-weight:400}.t svg{position:absolute;left:0;bottom:16px;color:var(--mut)}.t div:hover svg{color:var(--ac)}`,
  html: (() => { const r = rnd(3), L = () => { let y = 26; return `M0 26${rep(18, i => `L${(i + 1) * 8} ${(y = Math.max(4, Math.min(44, y + (r() - .52) * 15))).toFixed(1)}`)}`; }; return `
<section class="x a"><p><b>Pounds</b>You send</p><h1>1,250.00<i></i></h1></section><button class="sw">${ic('M5 2v11M2 10l3 3.5L8 10M11 14V3M8 6l3-3.5L14 6', 22, 1.4)}</button>
<section class="x b"><p><b>Yen</b>They get, by tomorrow</p><h2>259,875</h2></section>
<section class="t">${each([['Euro', '1.142'], ['Dollar', '1.336'], ['Yen', '207.9'], ['Krona', '12.61']], ([a, b]) => `<div>${a}<span>${b}</span>${svg(144, 50, `<path d="${L()}" fill="none" stroke="currentColor" stroke-width="1.5"/>`)}</div>`)}</section>`; })(),
  do: ['Two 126px bands hold two 88px numbers. The numbers are the form.', 'The swap button is a circle sitting exactly on the line between the bands, and turns over on hover.', 'Trends below are single 1.5px lines, muted until you point at them.'],
  no: 'No flags, no green up arrows, no input boxes.',
});

web({
  id: 'spendribbon', n: 'Spend ribbon', fam: 'Money', is: 'A month of money splitting like a river',
  p: ['Rose and teal: 413d3e 514d4e efe9ea cf8390 71a5a2', 'Clay and blue: 0b0b0c 39393a ebeae7 e88857 7c9cba', 'Sage and gold: 2c2f2b 3d3f3c ebede7 c2dab5 d1a65a', 'Light: dfe1e0 ffffff 1b1b1c b0481f 2d5d86'],
  fd: 'Be Vietnam Pro|400;500;600', v: { r: '0px', rb: '7px', bw: '0px', sh: 'none', sp: '6px' },
  css: `
.top{position:absolute;left:28px;right:28px;top:20px;display:flex;align-items:baseline;gap:14px}h1{font:600 27px/1 var(--fd);letter-spacing:-.055em;white-space:nowrap}.top span{color:var(--mut)}.top button{margin-left:auto;font-weight:600;background:var(--sf);padding:7px 13px;border-radius:var(--rb)}.top button:hover{background:var(--ac);color:var(--on)}
svg{position:absolute;left:0;top:70px}svg path{transition:opacity .2s}svg:hover path{opacity:.45}svg path:hover{opacity:1}
svg text{font:500 13px/1 var(--fd);fill:var(--ink)}svg .m{fill:var(--mut);font-weight:400}`,
  html: (() => { const out = [['Rent', '$1,240', 84, 'var(--ac)'], ['Food', '$486', 40, 'var(--ac2)'], ['Travel', '$210', 22, 'var(--mut)'], ['Fun', '$164', 17, 'var(--mut)'], ['Saved', '$700', 53, 'var(--ink)']]; let a = 58, b = 6; const paths = out.map(([n, v, h, c]) => { const t = `<path d="M116 ${a}C260 ${a} 270 ${b} 432 ${b}V${b + h}C270 ${b + h} 260 ${a + h} 116 ${a + h}z" fill="${c}" opacity="${c === 'var(--mut)' ? .7 : .92}"/><rect x="432" y="${b}" width="10" height="${h}" fill="${c}"/><text x="454" y="${b + h / 2 - 2}">${n}</text><text class="m" x="454" y="${b + h / 2 + 14}">${v}</text>`; a += h; b += h + 19; return t; }).join(''); return `
<header class="top"><h1>Where December went</h1><span>1 to 26 Dec</span><button>See November</button></header>
${svg(600, 312, `<rect x="106" y="58" width="10" height="216" fill="var(--ink)"/>${paths}<text x="28" y="150">In</text><text class="m" x="28" y="168">$2,800</text>`)}`; })(),
  do: ['One 216px stream splits into five bands. Thickness is money, at the same scale on both sides.', 'Accent for the largest band, second accent for the one you can change, greys for the rest.', 'Labels sit at the end of each band, so there is no legend.'],
  no: 'No donut, no cards of totals, no gradient bands.',
});

web({
  id: 'fillline', n: 'Fill line', fam: 'Money', is: 'A fundraiser that fills the page, flipping text colour at the line',
  p: ['Sage: 050705 1a1d1a e8ede6 8ebb7c', 'Clay: 302d2c 413e3c f0e9e4 fdc1aa', 'Sea: 090b0e 363a3d e7ecef 78aec9', 'Light: c9cdce f3f5f5 1a1d19 3f7434'],
  fd: 'Archivo|400;500;600;700;800', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '10px' },
  css: `
.k{position:absolute;inset:0;padding:22px 28px}.k.o{background:var(--ac);color:var(--on);clip-path:inset(148px 0 0 0)}
.k header{display:flex;justify-content:space-between;font-weight:700;font-size:15px}.k header span{font-weight:400}
.k h1{font:800 84px/.86 var(--fd);letter-spacing:-.06em;margin-top:48px}
.k p{font-size:15px;line-height:1.45;width:270px;margin-top:22px}
.m{position:absolute;right:0;top:148px;height:2px;width:100%;background:var(--ink)}
.m b{position:absolute;right:28px;bottom:9px;font-weight:700;font-size:15px}.m span{position:absolute;right:28px;top:11px;color:var(--on);font-size:14px}
.b{position:absolute;right:28px;bottom:26px;display:flex}.b button{height:50px;padding:0 17px;border:2px solid var(--on);color:var(--on);font-weight:700;font-size:16px;margin-left:-2px}.b button:hover,.b .on{background:var(--on);color:var(--ac)}`,
  html: `${each(['', 'o'], c => `<div class="k ${c}" ${c ? '' : 'aria-hidden="true" data-bleed'}><header>Roof Fund<span>Ends 31 January</span></header><h1>Keep the<br>rain out</h1><p>The library roof leaks in four places. Slate, felt and nine days of work will fix it for sixty years.</p></div>`)}
<div class="m"><b>$24,800 of $40,000</b><span>62% there, 811 people</span></div>
<div class="b"><button>$10</button><button class="on">$25</button><button>$60</button><button>Other</button></div>`,
  do: ['The accent fills the page from the bottom to the real percentage.', 'Text is drawn twice and clipped at the line, so letters flip colour half way through.', 'Amounts are one joined strip of square buttons with a 2px border.'],
  no: 'No progress bar component, no photo, no avatars of donors.',
});

web({
  id: 'wedges', n: 'Pulled wedges', fam: 'Money', is: 'A bill as a circle, with your share pulled out',
  p: ['Lavender: 363539 17161a eceaf0 d4caf2 cfa76c', 'Tangerine and sky: 2e2e2f 3e3e3f ececea dc8850 7fa5c4', 'Lichen and rose: 3d3f3d 4d4f4d ebedea a1bb6a cb8a95', 'Light: ffffff ebecec 1c1c1d a84a12 2d5f88'],
  fd: 'Afacad|400;500;600;700', v: { r: '10px', rb: '10px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
svg{position:absolute;left:8px;top:32px}svg g{transition:translate .3s}svg text{font:600 17px/1 var(--fd);text-anchor:middle}
svg g:hover{translate:var(--dx) var(--dy)}
.r{position:absolute;left:356px;right:28px;top:24px;bottom:26px;display:flex;flex-direction:column}
.r>b{font-weight:700;font-size:17px}h1{font:600 40px/.95 var(--fd);letter-spacing:-.045em;margin:26px 0 16px}
.r p{display:flex;justify-content:space-between;font-size:16px;line-height:31px;border-bottom:1px solid var(--ln)}.r p span{color:var(--mut)}.r p.me{font-weight:700}.r p.me span{color:var(--at)}
.r button{margin-top:auto;height:46px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:700;font-size:16.5px;text-align:center}.r button:hover{filter:brightness(1.08)}`,
  html: (() => { const W = (a0, a1, f, t, tc, d = 0, r = 148) => { const m = (a0 + a1) / 2, [dx, dy] = polar(0, 0, d, m), [tx, ty] = polar(166, 166, 94, m), [hx, hy] = polar(0, 0, 9, m); return `<g style="--dx:${hx}px;--dy:${hy}px"><path transform="translate(${dx} ${dy})" d="M166 166L${polar(166, 166, r, a0).join(' ')}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${polar(166, 166, r, a1).join(' ')}z" fill="${f}" stroke="var(--bg)" stroke-width="4"/><text x="${tx + dx}" y="${ty + dy + 5}" fill="${tc}">${t}</text></g>`; }; return `
${svg(340, 334, W(20, 112, 'var(--ac)', 'You', 'var(--on)', 20) + W(112, 206, 'var(--sf)', 'Rafa', 'var(--ink)') + W(206, 300, 'var(--ac2)', 'Mei', 'var(--on2)') + W(300, 380, 'var(--sf)', 'Joss', 'var(--ink)'))}
<section class="r"><b>Halfsies</b><h1>Your slice is $31.40</h1><p class="me">You<span>$31.40</span></p><p>Rafa<span>$32.10</span></p><p>Mei, paid<span>$32.10</span></p><p>Joss<span>$27.40</span></p><button>Pay Rafa</button></section>`; })(),
  do: ['The bill is a full circle with 4px gaps. Your wedge is accent and pulled 20px out.', 'Names are printed inside the wedges. Pointing at one nudges it 9px.', 'The list repeats the numbers in the same order as the slices.'],
  no: 'No donut hole, no percentages, no avatars.',
});
}

/* Websites: AI */
{
const up = ic('M8 13V3M3.5 7.5L8 3l4.5 4.5', 15, 1.8);
web({
  id: 'composer', n: 'Composer', fam: 'AI', is: 'A calm greeting over one large message box',
  p: ['Clay and sky: 2e2e2c 3e3e3c f5f3ec d97c5a 7fabd0', 'Moss: 0a0c09 373a36 eff1ea a1ba5a 86a8b8', 'Slate: 050709 191c1f ebeff2 b2d6f3 d99a6c', 'Paper: f4f3ef ffffff 23221f b9532f 2f6690'],
  fd: 'Source Serif 4|400|serif', fb: 'Figtree|400;500;600', v: { r: '20px', rb: '9px', bw: '1px', sh: '0 6px 22px rgb(0 0 0/.16)', sp: '8px' },
  css: `
.rail{position:absolute;left:0;top:0;bottom:0;width:46px;padding:15px 0;display:flex;flex-direction:column;align-items:center;gap:19px;color:var(--mut);border-right:1px solid var(--ln)}
.rail a:hover{color:var(--ink)}
.rail a:last-child{margin-top:auto;width:24px;height:24px;border-radius:50%;background:var(--ac2);color:var(--on2);font:600 11px/24px var(--fb);text-align:center}
.mid{position:absolute;left:46px;right:0;top:82px;display:grid;justify-items:center}
h1{font:400 36px/1.1 var(--fd);letter-spacing:-.02em;display:flex;align-items:center;gap:13px}
h1 svg{color:var(--ac)}
.box{width:436px;margin-top:24px;background:var(--sf);border:1px solid var(--ln);border-radius:var(--r);box-shadow:var(--sh);padding:16px 14px 12px 18px;transition:border-color .2s}
.box:hover{border-color:var(--mut)}
.box p{font-size:15px;color:var(--mut);height:42px}
.row{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--mut)}
.row>a{height:30px;padding:0 9px;border-radius:var(--rb);display:flex;align-items:center;gap:6px}
.row>a:hover{background:var(--ln);color:var(--ink)}
.row .on{color:var(--ac2)}
.row span{margin-left:auto}
.send{width:31px;height:31px;border-radius:var(--rb);background:var(--ac);color:var(--on);display:grid;place-items:center;margin-left:5px}
.send:hover{filter:brightness(1.1)}
.tips{display:flex;gap:8px;margin-top:15px;font-size:13px}
.tips a{padding:7px 13px;border:1px solid var(--ln);border-radius:var(--rb);color:var(--mut)}.tips a:hover{color:var(--ink);background:var(--sf)}`,
  html: `
<nav class="rail"><a>${ic('M8 3v10M3 8h10')}</a><a>${ic('M2.5 4h11M2.5 8h11M2.5 12h7')}</a><a>${ic('M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z')}</a><a>N</a></nav>
<main class="mid"><h1>${svg(30, 30, `<path d="${ticks(15, 15, 4, 14, 0, 324, 9)}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`)}Evening, Noor</h1>
<div class="box"><p>What are we working on?</p><div class="row"><a>${ic('M8 3v10M3 8h10')}</a><a class="on">${ic('M8 2a6 6 0 1 0 .1 0M2 8h12M8 2c-3 4-3 8 0 12M8 2c3 4 3 8 0 12', 15, 1.2)}Search</a><span>Large, thinking</span><button class="send">${up}</button></div></div>
<div class="tips"><a>Draft a reply</a><a>Explain a file</a><a>Plan my week</a></div></main>`,
  do: ['One rounded box (20px) holds the whole task. Controls inside it use a smaller 9px corner.', 'A light serif greets; a plain sans does everything else.', 'The first accent is only for the mark and Send. The second marks a tool that is switched on.'],
  no: 'No gradient halo around the box, no sparkle icons.',
});

web({
  id: 'tugbar', n: 'Tug bar', fam: 'AI', is: 'Compare two answers and vote by pulling a bar',
  p: ['Blue and clay: 1c1e22 2b2f36 eceef1 8fb4dd df8d6d', 'Sage and lilac: 323633 414642 eef1ee 9fc7a2 b7a6e0', 'Sand and teal: 0a0a09 1f1e1b f0ede5 dcb778 74bdb8', 'Light: e3e5e6 ffffff 1a1d21 2f64a8 b04c2a'],
  fd: 'Anek Latin|200;400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.q{position:absolute;left:0;right:0;top:0;height:74px;display:grid;grid-template-columns:110px 1fr 110px;align-items:center;padding:0 26px;font-size:13px}
.q b{font-weight:600;font-size:16px}.q h1{font:500 24px/1 var(--fd);text-align:center}.q a{text-align:right;color:var(--mb)}.q a:hover{color:var(--ib)}
.h{position:absolute;top:74px;bottom:74px;width:300px;padding:10px 28px 0;font-size:14.5px;line-height:20px;color:var(--ink)}.h.l{left:0;background:var(--sf)}.h.r{right:0;border-top:1px solid var(--ln);color:var(--ib)}
.h div{display:flex;justify-content:space-between;align-items:flex-start;color:var(--mut)}.h i{font:200 126px/118px var(--fd);margin-left:-5px;color:var(--ac)}.h.r i{color:var(--ac2)}.h.r div{color:var(--mb)}
.v{position:absolute;left:0;right:0;bottom:0;height:74px;display:flex;font-weight:600;font-size:17px}.v button{padding:0 28px}.v .y{width:62%;background:var(--ac);color:var(--on)}.v .z{flex:1;background:var(--ac2);color:var(--on2);text-align:right}
.v .y:hover{background:color-mix(in srgb,var(--ac) 86%,var(--ib))}.v .z:hover{background:color-mix(in srgb,var(--ac2) 86%,var(--ib))}
.k{position:absolute;left:62%;bottom:-6px;width:30px;height:98px;margin-left:-15px;background:var(--ib);color:var(--bg);border-radius:4px;display:grid;place-items:center;cursor:ew-resize}
.t{position:absolute;left:300px;bottom:74px;width:1px;height:12px;background:var(--ib)}`,
  html: `
<div class="q"><b>Versus</b><h1>How do I start decluttering?</h1><a>Leaderboard</a></div>
<section class="h l"><div><i>A</i>1.4 s</div><p>Start with the smallest room. Empty one shelf, wipe it, and only put back what you used this year.</p></section>
<section class="h r"><div><i>B</i>2.1 s</div><p>Make three piles: keep, give, bin. Finish by taking the bin pile outside before you sit down.</p></section>
<div class="v"><button class="y">A is better</button><button class="z">B is better</button></div><i class="t"></i><button class="k" aria-label="Pull towards the better answer">${ic('M5 3v10M8 3v10M11 3v10', 16, 1.4)}</button>`,
  do: ['The vote is one full-width bar. Its handle stands 24px taller than the bar and slides to any point.', 'Each side owns one colour, used for its letter and its half of the bar.', 'Answer letters are 126px at weight 200, everything else stays under 24px.'],
  no: 'No cards, no radio buttons, no gap between the two halves.',
});

web({
  id: 'struckrun', n: 'Struck run', fam: 'AI', is: 'A running job as large lines that cross themselves out',
  p: ['Amber: 3a3b3a 484a48 f1f1ec e3b066', 'Ice: 0b0d0f 1d2125 e9eef1 a9cbe0', 'Coral: 262324 353133 f2ecec e58f7c', 'Light: f4f4f2 dcdedc 1d1f1d 8a5a10'],
  fd: 'Zen Kaku Gothic New|300;400;500;700', v: { r: '0px', rb: '0 0 0 14px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.t{position:absolute;left:28px;right:28px;top:20px;display:flex;justify-content:space-between;font-size:13px;color:var(--mb)}.t b{font-weight:700;color:var(--ib)}
ol{position:absolute;left:0;right:0;top:49px;font:300 24px/36px var(--fd)}li{padding:0 28px;display:flex;justify-content:space-between;align-items:baseline;color:var(--mb)}li small{font:400 13px/1 var(--fd)}
li.x span{text-decoration:line-through;text-decoration-thickness:1.5px;text-decoration-color:var(--ac)}
li.n{background:var(--ac);color:var(--on);height:80px;position:relative;font-weight:500;font-size:32px;align-items:flex-start;padding-top:10px;margin:9px 0}
.g{position:absolute;left:28px;bottom:13px;display:flex;gap:4px}.g i{width:15px;height:7px;background:var(--on);opacity:.25}.g i.d{opacity:1}
.n button{position:absolute;right:0;top:0;height:52px;padding:0 22px 0 24px;background:var(--bg);color:var(--ib);font:500 14px/1 var(--fd);border-radius:var(--rb)}.n button:hover{color:var(--at)}
.f{position:absolute;left:28px;right:28px;bottom:20px;font-size:14px;color:var(--mb)}.f a{color:var(--ib);border-bottom:1px solid var(--ac);font-weight:500}.f a:hover{color:var(--at)}`,
  html: `
<div class="t"><b>Refund late orders</b><span>Step 4 of 6, three minutes in</span></div>
<ol><li class="x"><span>Read the request</span><small>2 s</small></li><li class="x"><span>Find orders over 14 days late</span><small>41 s</small></li><li class="x"><span>Drop the ones already refunded</span><small>9 s</small></li>
<li class="n">Refund 18 customers<div class="g">${rep(18, i => `<i class="${i < 7 ? 'd' : ''}"></i>`)}</div><button>Stop here</button></li>
<li><span>Ask before anything over $100</span></li><li><span>Post a summary in chat</span></li></ol>
<p class="f">Underling does the boring half. <a>Hand it a chore</a>, <a>see prices</a> or <a>read a log</a>.</p>`,
  do: ['Every step is a 24px line at weight 300. Finished ones stay readable with a thin accent strike.', 'The running step becomes a full-width accent band, 80px tall, with one small block per item.', 'Stop is cut out of the band’s top right corner in the page colour.'],
  no: 'No tick icons, no sidebar, no menu bar: the links sit in the closing sentence.',
});

web({
  id: 'raisedcol', n: 'Raised column', fam: 'AI', is: 'Comparison table where one column stands proud',
  p: ['Clay: 363533 181715 f2eee5 dc8259', 'Steel: 3b3f42 4b4f52 e9edef b2d6f3', 'Fern: 2b2f2c 3b403c e9efea 8fbd93', 'Light: f4f4f2 dcdedc 1d1d1b b24a22'],
  fd: 'Hanken Grotesk|400;500;700', v: { r: '16px', rb: '8px', bw: '1px', sh: '0 10px 26px rgb(0 0 0/.24)', sp: '8px' },
  css: `
.top{display:flex;gap:20px;padding:15px 28px;font-size:12.5px;color:var(--mut)}.top b{font-weight:700;font-size:15px;color:var(--ink);margin-right:auto}
h1{font:700 29px/1.05 var(--fd);letter-spacing:-.035em;position:absolute;left:28px;top:74px;width:170px}
.lead{position:absolute;left:28px;bottom:26px;width:150px;color:var(--mut);font-size:12.5px}
.t{position:absolute;left:28px;right:28px;top:64px;display:grid;grid-template-columns:180px 1fr 134px 1fr}
.c{padding:14px 0;text-align:center}
.c>*{height:35px;display:grid;place-items:center;font-size:13px}
.c h2{font-weight:700;font-size:15px;height:56px;align-content:center}
.c h2 span{font-weight:400;font-size:12px;color:var(--mut)}
.c p+p,.lab p+p{border-top:1px solid var(--ln)}
.lab{padding:70px 0 0;color:var(--mut);align-self:start}.lab p{height:35px;line-height:35px}
.lab{margin-top:0}
.up{background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);margin:-14px 0 -20px;padding:28px 12px 14px}
.up button{margin-top:9px;width:100%;background:var(--ac);color:var(--on);font-weight:700;border-radius:var(--rb);height:36px}
.up button:hover{filter:brightness(1.1)}`,
  html: `
<nav class="top"><b>Triplet</b><a>Models</a><a>Docs</a><a>Pricing</a></nav>
<section class="t"><div class="lab" style="padding-top:105px">${each(['Best at', 'Reads up to', 'Replies in', 'Per million words'], t => `<p>${t}</p>`)}</div>
${each([['Small', 'for bulk jobs', ['Sorting', '100 pages', '0.4 s', '$0.60'], ''], ['Medium', 'start here', ['Most things', '400 pages', '1.1 s', '$4.00'], 'up'], ['Large', 'for hard ones', ['Reasoning', '400 pages', '3.2 s', '$18.00'], '']], ([n, s, r, u]) => `<div class="c ${u}"><h2>${n}<span>${s}</span></h2><p></p>${each(r, x => `<p>${x}</p>`)}${u ? '<button>Use Medium</button>' : ''}</div>`)}</section>
<h1>Three sizes. Take the middle one.</h1>`,
  do: ['The recommended column is the only surface on the page. It extends 14px above and 20px below the table.', 'Rows are 35px with hairlines that stop at each column edge.', 'The headline sits in the empty top left cell of the table.'],
  no: 'No badges, no tick and cross icons, no equal cards.',
});

web({
  id: 'voicering', n: 'Voice ring', fam: 'AI', is: 'Radial bars around a silent centre',
  p: ['Ember: 0c0501 26180b f3ece6 ee8457 8f9fb0', 'Ice: 2a2e32 3b3f42 e8eef1 8cc0d9 c2a27c', 'Sage: 090c0a 363a37 eaf0eb 92c798 b7a27a', 'Light: dae8f7 ffffff 211d1b b04e2b 4e6379'],
  fd: 'Gantari|400;500;600', v: { r: '50%', rb: '50%', bw: '3px', sh: 'none', sp: '12px' },
  css: `
.top{display:flex;justify-content:space-between;padding:17px 26px;font-weight:600;font-size:14px}.top span{color:var(--mut);font-weight:400}
svg.ring{position:absolute;left:175px;top:22px;color:var(--ac)}
.ring path{stroke-linecap:round}
h1{position:absolute;left:0;right:0;top:122px;text-align:center;font:500 23px/1.2 var(--fd);letter-spacing:-.02em}
h1 small{display:block;font:400 13px/1.5 var(--fd);color:var(--mut);letter-spacing:0}
.say{position:absolute;left:96px;right:96px;bottom:78px;text-align:center;font-size:16px;line-height:1.35}
.say span{color:var(--mut)}
.ctl{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;align-items:center;gap:14px}
.ctl button{width:42px;height:42px;border-radius:50%;background:var(--sf);display:grid;place-items:center}
.ctl button:hover{background:var(--ln)}
.ctl .m{width:auto;padding:0 20px;border-radius:21px;background:var(--ac);color:var(--on);font-weight:600}.ctl .m:hover{background:var(--ac);filter:brightness(1.1)}`,
  html: (() => { const r = rnd(9); const b = rep(72, i => { const a = i * 5, e = 12 + 26 * Math.abs(Math.sin(i * .37)) * (0.4 + r() * .6); const [x, y] = polar(125, 125, 74, a), [p, q] = polar(125, 125, 74 + e * .86, a); return `<path d="M${x} ${y}L${p} ${q}" stroke="${i > 44 ? 'var(--ln)' : 'currentColor'}"/>`; }); return `
<nav class="top">Murmur<span>Notes stay on this device</span></nav>
${svg(250, 250, `<g stroke-width="3" fill="none">${b}</g>`, 'class="ring"')}
<h1>Listening<small>0:24</small></h1>
<p class="say">Remind me to call the plumber, and move Thursday <span>to the week after…</span></p>
<div class="ctl"><button>${ic('M5 3v10M11 3v10', 16, 2.5)}</button><button class="m">Finish and tidy up</button><button>${ic('M4 4l8 8M12 4l-8 8')}</button></div>`; })(),
  do: ['Seventy-two rounded bars radiate from an empty circle. Bars ahead of the current moment drop to the line colour.', 'The centre holds one word and a timer, nothing else.', 'All controls are circles except the main action, which is the same height stretched into a pill.'],
  no: 'No blob, no glow, no microphone illustration.',
});

web({
  id: 'sourceslips', n: 'Source slips', fam: 'AI', is: 'An answer with its sources poking up from the bottom edge',
  p: ['Brass: 34302e f0ede8 211e1c d9ab62', 'Mint: 0c100f e8edeb 18201d 85c4a9', 'Sky: 262b31 e9edf1 1a1f25 93bce4', 'Light: d6d9d8 ffffff 1b1f1e 1f6a55'],
  fd: 'Besley|400;500;600', fb: 'Assistant|400;600', v: { r: '5px 5px 0 0', rb: '0px', bw: '0px', sh: '0 -6px 18px rgb(0 0 0/.18)', sp: '10px' },
  css: `
.q{position:absolute;left:0;right:0;top:24px;text-align:center;font-size:14.5px;color:var(--mb)}
h1{position:absolute;left:62px;right:62px;top:58px;font:400 23.5px/35px var(--fd);text-align:center;color:var(--ib);text-wrap:balance}h1 mark{color:inherit;background:none;border-bottom:2px solid color-mix(in srgb,var(--ib) 34%,transparent);padding-bottom:1px}h1 mark.o{border-color:var(--ac)}
.a{position:absolute;left:0;right:0;top:222px;text-align:center;font-weight:600;font-size:14px;color:var(--ib)}.a a{border-bottom:1px solid;padding-bottom:1px}.a a:hover{color:var(--ac)}
.s2{position:absolute;left:28px;right:28px;bottom:0;display:flex;align-items:flex-end;gap:9px}.s2 a{flex:1;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh);padding:11px 11px 0;font-size:12.5px;line-height:1.3;height:var(--h);transition:height .18s}
.s2 a:hover{height:calc(var(--h) + 9px)}.s2 b{display:block;font:500 24px/1 var(--fd);margin-bottom:6px}.s2 .o{background:var(--ac);color:var(--on)}`,
  html: `
<p class="q">Why does bread go stale faster in the fridge?</p>
<h1>Cold makes starch harden sooner. As a loaf cools, its starch <mark>turns back into crystals</mark> and squeezes out water, and that <mark class="o">runs quickest just above freezing</mark>.</h1>
<p class="a"><a>Ask what to do instead</a></p>
<nav class="s2">${each([[1, 'Starch, explained', 96], [2, 'Why fridges ruin bread', 126], [3, 'Freezing baked goods', 84], [4, 'Six loaves', 76], [5, 'A baker’s handbook', 62]], ([n, t, h], i) => `<a class="${i === 1 ? 'o' : ''}" style="--h:${h}px"><b>${n}</b>${h > 70 ? t : ''}</a>`)}</nav>`,
  do: ['Sources are paper slips along the bottom edge. The more an answer leans on one, the higher it stands.', 'The slip in use takes the accent, and so does the underline it supports.', 'The answer is the headline: one centred paragraph at 23.5px in a sturdy slab.'],
  no: 'No numbered chips inside the sentence, no side column, no chat bubbles.',
});

web({
  id: 'mosaicprompt', n: 'Mosaic', fam: 'AI', is: 'Four results meet at the prompt bar in the middle',
  p: ['Rose and fog: 0a040c 221725 f0ebee cf8a99 8f9bab', 'Clay and slate: 343537 161718 efece5 ed8456 7596ad', 'Sage and gold: 3d3f3d 4d4f4d edefe8 c0dab7 d4a95a', 'Light: dfe1e0 ffffff 1c1c1a bd5630 4d7085'],
  fd: 'Rethink Sans|400;600;700', v: { r: '0px', rb: '10px', bw: '6px', sh: '0 8px 24px rgb(0 0 0/.35)', sp: '6px' },
  css: `
.g{position:absolute;inset:0;display:grid;grid-template-columns:1.18fr 1fr;grid-template-rows:1fr 1fr;gap:6px}
.g>div{position:relative;overflow:hidden;background:var(--sf)}
.g svg{width:100%;height:100%;transition:scale .5s}.g>div:hover svg{scale:1.05}
.bar{position:absolute;left:50%;top:50%;translate:-50% -50%;width:446px;height:56px;background:var(--bg);border-radius:16px;box-shadow:var(--sh);display:flex;align-items:center;padding:0 8px 0 18px;font-size:14px}
.bar button{margin-left:auto;background:var(--ink);color:var(--bg);font-weight:700;padding:0 16px;height:40px;border-radius:var(--rb)}.bar button:hover{background:var(--ac);color:var(--on)}
.name{position:absolute;left:20px;top:16px;font:700 17px/1 var(--fd);color:var(--ink)}
.t{position:absolute;right:0;top:0;height:44px;padding:0 20px;display:flex;align-items:center;gap:16px;font-weight:600;background:var(--bg);border-radius:0 0 0 14px}
.k{position:absolute;left:0;bottom:0;padding:10px 18px 11px 20px;font-size:12.5px;background:var(--bg);border-radius:0 14px 0 0}`,
  html: `
<div class="g"><div>${svg(320, 192, '<rect width="320" height="192" fill="var(--sf)"/><circle cx="214" cy="150" r="96" fill="var(--ac)"/><path d="M0 150h320v42H0z" fill="var(--ac2)"/><path d="M118 150a96 96 0 0 1 192 0z" fill="var(--ac)"/>', 'preserveAspectRatio="xMidYMid slice"')}</div>
<div>${svg(280, 192, `<rect width="280" height="192" fill="var(--ac2)"/>${rep(7, i => `<path d="M${i * 44 - 10} 192V${120 - (i * 37) % 80}a22 22 0 0 1 44 0V192z" fill="${i % 2 ? 'var(--bg)' : 'var(--sf)'}"/>`)}`, 'preserveAspectRatio="xMidYMid slice"')}</div>
<div>${svg(320, 192, `<rect width="320" height="192" fill="var(--bg)"/>${rep(9, i => `<path d="M0 ${38 + i * 20}q80 ${-34 + i * 4} 160 0t160 0" fill="none" stroke="${i === 4 ? 'var(--ac)' : 'var(--ac2)'}" stroke-width="${i === 4 ? 9 : 5}"/>`)}`, 'preserveAspectRatio="xMidYMid slice"')}</div>
<div>${svg(280, 192, '<rect width="280" height="192" fill="var(--sf)"/><path d="M60 192L140 40l80 152z" fill="var(--ac)"/><path d="M140 40l80 152h-46L140 40z" fill="var(--bg)"/><path d="M0 192L70 96l52 96z" fill="var(--ac2)"/>', 'preserveAspectRatio="xMidYMid slice"')}</div></div>
<span class="name">Paintbox</span><nav class="t"><a>Gallery</a><a>Pricing</a></nav>
<div class="bar">hills at dusk, cut paper, two colours<button>Make four</button></div><p class="k">One prompt, four takes</p>`,
  do: ['The page is four images with 6px gaps, no margins and square corners.', 'The prompt bar sits exactly on the point where all four meet.', 'Navigation and caption sit in notches cut from the corners, in the page colour.'],
  no: 'No rounded image corners, no captions on tiles, no hero headline.',
});

web({
  id: 'tokens', n: 'Token view', fam: 'AI', is: 'Each word is a tile shaded by how sure the model was',
  p: ['Amber: 3a2a1c 4c3b2c eeece3 d9a84e', 'Blue: 090b0f 36393d e8ecf0 b0d6f8', 'Clay: 080605 1e1b1a f1eae5 dc8061', 'Light: c9cdce f3f5f5 1b1b19 9a6a10'],
  fd: 'Martian Mono|400;600|monospace', fb: 'Golos Text|400;500', v: { r: '3px', rb: '3px', bw: '1px', sh: '0 6px 18px rgb(0 0 0/.3)', sp: '4px' },
  css: `
.top{display:flex;gap:20px;padding:16px 26px;font-size:12.5px}.top b{font:600 13px/1.4 var(--fd);margin-right:auto}.top a{color:var(--mut)}
.out{padding:16px 26px 0;font:400 19px/40px var(--fd);letter-spacing:-.05em}
.out i{font-style:normal;padding:5px 5px 6px;margin-right:3px;border-radius:var(--r);background:color-mix(in srgb,var(--ac) calc(var(--u)*1%),var(--sf));white-space:nowrap}
.out i.h{color:var(--on);outline:2px solid var(--ac);outline-offset:1px}
.pop{position:absolute;left:300px;top:192px;width:236px;background:var(--sf);border:1px solid var(--ln);border-radius:var(--r);box-shadow:var(--sh);padding:11px 13px;font-size:12px}
.pop div{display:grid;grid-template-columns:78px 1fr 34px;align-items:center;gap:8px;height:22px;font:400 11px/1 var(--fd)}
.pop s{height:6px;background:var(--ln);display:block;text-decoration:none}.pop s::before{content:"";display:block;height:6px;width:calc(var(--w)*1%);background:var(--ac)}
.pop p{color:var(--mut);margin-bottom:5px}
.l{position:absolute;left:26px;bottom:24px;width:246px}
h1{font:500 22px/1.15 var(--fb);letter-spacing:-.025em;margin-bottom:12px}
.l button{padding:8px 0;font-weight:500}.l button::before{content:"[";color:var(--at);margin-right:9px;font-weight:700}.l button::after{content:"]";color:var(--at);margin-left:9px;font-weight:700}.l button:hover::before,.l button:hover::after{margin-inline:4px 14px}.l button:hover::after{margin-inline:14px 4px}
.key{position:absolute;right:26px;bottom:26px;display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mut)}
.key u{width:78px;height:9px;background:linear-gradient(90deg,var(--sf),var(--ac));display:block}`,
  html: `
<nav class="top"><b>logprob</b><a>Playground</a><a>Docs</a><a>Pricing</a></nav>
<p class="out">${each([['The', 4], ['meeting', 8], ['moved', 14], ['to', 3], ['Thursday', 100, 1], ['because', 20], ['the', 2], ['room', 34], ['was', 5], ['double', 44], ['booked.', 6]], ([t, u, h]) => `<i class="${h ? 'h' : ''}" style="--u:${u}">${t}</i> `)}</p>
<div class="pop"><p>Other words it considered</p>${each([['Thursday', 38], ['Friday', 31], ['Monday', 18], ['noon', 7]], ([t, w]) => `<div>${t}<s style="--w:${w}"></s>${w}%</div>`)}</div>
<div class="l"><h1>See where the model was guessing</h1><button>Paste an answer</button></div>
<div class="key">sure<u></u>unsure</div>`,
  do: ['Words are tiles on a 40px line. Shade alone carries the value, from surface to full accent.', 'The selected tile gets a 2px outline offset by 1px, and the detail panel lines up under it.', 'Mono for anything the model wrote, sans for anything we wrote.'],
  no: 'No legends with many colours, no tooltips with arrows.',
});

web({
  id: 'constellation', n: 'Linked circles', fam: 'AI', is: 'A knowledge map made of sized circles and thin links',
  p: ['Teal: 00080b 062024 e8edec 74b5ae d69a63', 'Clay: 403e3d 504e4d f1ece6 d98662 8aa6bb', 'Straw: 363631 171714 eeecdf d6b64d 8fa886', 'Light: ffffff ebecec 1a2021 1c6f69 a35a1e'],
  fd: 'Albert Sans|400;500;600', v: { r: '50%', rb: '8px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
svg.m{position:absolute;inset:0}
.m text{font:500 12px/1 var(--fd);text-anchor:middle;fill:var(--ink)}
.m g:hover circle{stroke:var(--ac);stroke-width:2}
.top{position:absolute;left:26px;top:18px;font-weight:600;font-size:15px}
h1{position:absolute;left:26px;top:56px;width:216px;font:600 30px/1.05 var(--fd);letter-spacing:-.035em}
.p{position:absolute;left:26px;top:160px;width:180px;color:var(--mut)}
.bar{position:absolute;left:26px;bottom:24px;display:flex}
.bar a{position:relative;padding-top:22px;min-width:64px;font-weight:500;color:var(--mb);font-size:13px}.bar a::before{content:"";position:absolute;left:0;top:2px;width:11px;height:11px;border-radius:50%;border:1.5px solid var(--mb)}.bar a:not(:last-child)::after{content:"";position:absolute;left:17px;right:3px;top:8px;height:1.5px;background:var(--ln)}.bar a:hover{color:var(--ib)}.bar a.on{color:var(--ib)}.bar a.on::before{background:var(--ac);border-color:var(--ac)}`,
  html: (() => { const N = { a: [402, 196, 62, 'ac'], b: [292, 270, 34, 'sf'], c: [504, 108, 40, 'sf'], d: [530, 258, 46, 'sf'], e: [320, 92, 30, 'sf'], f: [420, 340, 30, 'ac2'], g: [430, 52, 20, 'sf'], h: [248, 206, 15, 'sf'] }, L = { a: 'Kitchen', b: 'Tiles', c: 'Budget', d: 'Builders', e: 'Colours', f: 'Snags', g: '', h: '' }, E = ['ab', 'ac', 'ad', 'ae', 'af', 'cg', 'eg', 'bh', 'df', 'cd']; return `
<svg class="m" width="600" height="390" viewBox="0 0 600 390"><g stroke="var(--ln)" stroke-width="1.5">${each(E, ([p, q]) => `<path d="M${N[p][0]} ${N[p][1]}L${N[q][0]} ${N[q][1]}"/>`)}</g>
${each(Object.entries(N), ([k, [x, y, r, c]]) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})" stroke="var(--bg)" stroke-width="5"/><text x="${x}" y="${y + 4}" style="${c === 'ac' ? 'fill:var(--on);font-size:15px;font-weight:600' : c === 'ac2' ? 'fill:var(--on2)' : ''}">${L[k]}</text></g>`)}</svg>
<b class="top">Recall</b><h1>Your notes already know each other</h1><p class="p">Write anywhere. Recall links what belongs together.</p>
<nav class="bar"><a class="on">Map</a><a>List</a><a>Timeline</a></nav>`; })(),
  do: ['Circle size is the number of notes. The page background shows as a 5px ring where links meet a circle.', 'One circle is accent (where you are) and one is the second accent (needs attention).', 'Links are straight 1.5px lines in the line colour, always behind.'],
  no: 'No particles, no curved links, no animation on load.',
});
}

/* Websites: AI */
{
const up = ic('M8 13V3M3.5 7.5L8 3l4.5 4.5', 15, 1.8);
web({
  id: 'composer', n: 'Composer', fam: 'AI', is: 'A calm greeting over one large message box',
  p: ['Clay and sky: 262624 30302e f5f3ec d97c5a 7fabd0', 'Moss: 20231f 2b2f29 eff1ea a3b86c 86a8b8', 'Slate: 1f2327 2a2f34 ebeff2 82b1d6 d99a6c', 'Paper: f4f3ef ffffff 23221f b9532f 2f6690'],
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
  id: 'twinpanes', n: 'Twin panes', fam: 'AI', is: 'Two answers share a seam, with the vote bar across it',
  p: ['Cool: 1a1e22 252b31 e7ecef 7fb7c9 d88a7a', 'Graphite: 1c1d1f 27292c eceae4 d98b5a 6fa3c7', 'Warm: 23211e 2f2c28 f1ece2 c9a14e 9fae7a', 'Light: eceeed ffffff 1c1f20 a8481f 1f5f86'],
  fd: 'Geologica|400;500;600', v: { r: '12px', rb: '99px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.top{display:flex;align-items:center;gap:18px;padding:14px 22px;font-size:12.5px;color:var(--mut)}.top b{color:var(--ink);font-weight:600;font-size:15px;margin-right:auto}
h1{font:500 25px/1.15 var(--fd);letter-spacing:-.03em;padding:4px 22px 14px}
.panes{position:relative;margin:0 22px;display:grid;grid-template-columns:1fr 1fr;height:226px;background:var(--sf);border-radius:var(--r)}
.panes>div{padding:15px 18px;font-size:12.5px;line-height:1.55}
.panes>div+div{border-left:1px solid var(--bg)}
.tag{display:flex;align-items:center;gap:8px;font-weight:600;margin-bottom:8px}
.tag i{width:22px;height:22px;border-radius:7px;background:var(--ac);color:var(--on);font:600 12px/22px var(--fd);text-align:center}
.tag.b i{background:var(--ac2);color:var(--on2)}
.tag span{margin-left:auto;font-weight:400;color:var(--mut)}
.vote{position:absolute;left:50%;bottom:-18px;translate:-50%;padding:4px!important;display:flex;background:var(--bg);border:1px solid var(--ln)!important;border-radius:var(--rb);white-space:nowrap}
.vote button{padding:7px 15px;border-radius:var(--rb);font-weight:500;font-size:12.5px;color:var(--mut)}
.vote button:hover{color:var(--ink)}
.vote .a{background:var(--ac);color:var(--on)!important}
.foot{position:absolute;left:22px;bottom:16px;font-size:12px;color:var(--mut)}.foot+.foot{left:auto;right:22px}`,
  html: `
<nav class="top"><b>Versus</b><a>Compare</a><a>Leaderboard</a><a>About</a></nav>
<h1>Same question, two models. Pick one.</h1>
<section class="panes"><div><p class="tag"><i>A</i>Model A<span>1.4 s</span></p>Start with the smallest room. Empty one shelf, wipe it, and only put back what you used this year. Twenty minutes is enough for a first pass.<br><br>Repeat with the next shelf tomorrow. Stop before you are tired.</div><div><p class="tag b"><i>B</i>Model B<span>2.1 s</span></p>Make three piles: keep, give, bin. Do not open old letters until the end, or the afternoon is gone. Finish by taking the bin pile outside.<br><br>Give the second pile a deadline, such as Sunday.</div>
<div class="vote"><button class="a">A is better</button><button>Tie</button><button>Neither</button><button>B is better</button></div></section>
<p class="foot">“How do I start decluttering?”</p><p class="foot">Names show after you vote</p>`,
  do: ['One surface split by a 1px seam. The two halves are never separate cards.', 'The decision bar is a pill centred on the seam and hanging half outside the panel.', 'Each side owns one accent, shown only on its letter tile and its vote.'],
  no: 'No versus graphic, no score meters, no coloured panel backgrounds.',
});

web({
  id: 'elbows', n: 'Elbow steps', fam: 'AI', is: 'An agent run drawn as nested steps with elbow lines',
  p: ['Olive and rust: 1e1f1c 292a26 ecebe2 b7c077 d07a55', 'Sky and sand: 1b1f23 262c32 e9edf0 8ab6d8 d6b27a', 'Rose: 221e20 2e292c f1ebed d892a2 93a9bd', 'Light: f0f0ec ffffff 1f201c 5c6b1c a94a24'],
  fd: 'Onest|400;500;600', fm: 'Red Hat Mono|400|monospace', v: { r: '6px', rb: '6px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
.l{position:absolute;left:26px;top:22px;bottom:24px;width:208px;display:flex;flex-direction:column}
.l b{font-weight:600;font-size:15px}
h1{font:500 31px/1.06 var(--fd);letter-spacing:-.04em;margin:auto 0 12px}
.l p{color:var(--mut);margin-bottom:18px}
.l button{align-self:flex-start;background:var(--ink);color:var(--bg);font-weight:600;padding:10px 15px;border-radius:var(--rb)}
.l button:hover{background:var(--ac);color:var(--on)}
.run{position:absolute;left:262px;right:0;top:0;bottom:0;background:var(--sf);padding:21px 24px;font-size:12.5px}
.run h2{display:flex;justify-content:space-between;font-weight:500;padding-bottom:12px;border-bottom:1px solid var(--ln);margin-bottom:12px}
.run h2 span{color:var(--mut)}
.st{position:relative;height:31px;display:flex;align-items:center;gap:10px;padding-left:calc(var(--d,0)*24px)}
.st i{width:11px;height:11px;border:1.5px solid var(--mut);border-radius:3px;flex:none;z-index:1;background:var(--sf)}
.st.y i{background:var(--ac);border-color:var(--ac)}.st.n i{border-color:var(--ac2);background:linear-gradient(90deg,var(--ac2) 50%,transparent 50%)}
.st.w{color:var(--mut)}
.st span{margin-left:auto;font:400 11.5px/1 var(--fm);color:var(--mut)}
.st[style]::before{content:"";position:absolute;left:calc(var(--d)*24px - 19px);bottom:15px;height:var(--h,31px);width:15px;border:solid var(--ln);border-width:0 0 1.5px 1.5px;border-radius:0 0 0 6px}
.st:hover{color:var(--ink)}
code{font:400 11.5px/1 var(--fm);background:var(--bg);padding:4px 6px;border-radius:4px}`,
  html: `
<div class="l"><b>Underling</b><h1>Hand it the boring half</h1><p>Give it a chore with ten steps. Watch each one, stop it any time.</p><button>Assign a chore</button></div>
<section class="run"><h2>Refund late orders<span>3 min 12 s</span></h2>
<div class="st y"><i></i>Read the request<span>2 s</span></div><div class="st y"><i></i>Find orders over 14 days late<span>41 s</span></div>
<div class="st y" style="--d:1"><i></i>Search <code>orders</code><span>212 rows</span></div><div class="st y" style="--d:1;--h:46px"><i></i>Drop the ones already refunded<span>18 left</span></div>
<div class="st n"><i></i>Refund 18 customers<span>7 of 18</span></div><div class="st n" style="--d:1"><i></i>Write to each of them<span>now</span></div>
<div class="st w" style="--d:2"><i></i>Ask before sending over $100<span>waits</span></div><div class="st w"><i></i>Post a summary in chat<span></span></div></section>`,
  do: ['Child steps hang from their parent on a 1.5px elbow with a 6px bend.', 'Status is a small square: filled is done, half filled is running, hollow is waiting.', 'Text and panel share the page edge to edge. There is no outer card.'],
  no: 'No spinners, no tick icons, no coloured text for status.',
});

web({
  id: 'raisedcol', n: 'Raised column', fam: 'AI', is: 'Comparison table where one column stands proud',
  p: ['Clay: 201f1d 2e2c29 f2eee5 dc8259', 'Steel: 1b1e21 282d32 e9edef 9db7cc', 'Fern: 1b1f1c 272d29 e9efea 8fbd93', 'Light: eeeeea ffffff 1d1d1b b24a22'],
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
  p: ['Ember: 1d1b1a 2a2725 f3ece6 dd845f 8f9fb0', 'Ice: 181d21 242b31 e8eef1 8cc0d9 c2a27c', 'Sage: 1a1e1b 262c28 eaf0eb 9cc3a0 b7a27a', 'Light: f1efec ffffff 211d1b b04e2b 4e6379'],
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
  id: 'footnotes', n: 'Footnotes', fam: 'AI', is: 'A written answer with numbered sources in the margin',
  p: ['Ink blue: 1d1f22 282b2f ebe9e2 86add0', 'Clay: 232120 2e2b29 f2ede5 dc8b68', 'Lichen: 1d201c 282c26 ecefe6 b0bf7d', 'Light: f6f5f1 ffffff 222120 2a5f8a'],
  fd: 'Literata|400;500|serif', fb: 'Schibsted Grotesk|400;500;700', v: { r: '5px', rb: '5px', bw: '1px', sh: 'none', sp: '7px' },
  css: `
.q{display:flex;align-items:center;gap:14px;height:52px;padding:0 26px;border-bottom:1px solid var(--ln);font-size:13px}.q b{font-weight:700}.q span{margin-left:auto;color:var(--mut)}
.ans{position:absolute;left:26px;top:74px;width:338px}
h1{font:500 25px/1.16 var(--fd);letter-spacing:-.02em;margin-bottom:12px}
.ans p{font:400 14.5px/1.62 var(--fd);margin-bottom:10px}
sup{font:700 10.5px/15px var(--fb);background:var(--ln);color:var(--at);min-width:15px;height:15px;display:inline-block;text-align:center;border-radius:4px;vertical-align:4px;margin:0 1px}
.src{position:absolute;left:396px;right:26px;top:78px}
.src li{position:relative;padding:0 0 15px 26px;font-size:12.5px;line-height:1.35;cursor:pointer}
.src li b{position:absolute;left:0;top:1px;font-weight:700;color:var(--at)}
.src li span{display:block;color:var(--mut)}
.src li:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--ac)}
.ask{position:absolute;left:0;right:0;bottom:0;height:50px;border-top:1px solid var(--ln);background:var(--bg);display:flex;align-items:center;padding:0 26px;color:var(--mut)}
.ask button{margin-left:auto;color:var(--at);font-weight:700}`,
  html: `
<header class="q"><b>Plainly</b>Why does bread go stale faster in the fridge?<span>5 sources</span></header>
<article class="ans"><h1>Cold makes starch harden sooner</h1><p>Stale bread is not dry bread. As a loaf cools, its starch slowly turns back into crystals and squeezes out water.<sup>1</sup> That happens quickest just above freezing.<sup>2</sup></p><p>A bread box keeps a loaf soft for about three days. A freezer all but stops the clock.<sup>3</sup><sup>4</sup></p></article>
<ol class="src">${each([['Starch retrogradation, explained', 'Cereal Chemistry'], ['Why fridges ruin bread', 'Kitchen Notebook'], ['Freezing baked goods', 'Food Standards guide'], ['Six loaves, six days', 'The Crumb Test'], ['On staling', 'Baker’s handbook, ch. 7']], ([a, b], i) => `<li><b>${i + 1}</b>${a}<span>${b}</span></li>`)}</ol>
<div class="ask">Ask something else<button>Ask</button></div>`,
  do: ['Answer in a reading serif on the left; sources in a narrow sans column on the right, level with the headline.', 'Citations are 15px square tiles set into the line of text.', 'The question bar and the follow-up bar are full-width rules, not floating boxes.'],
  no: 'No source logos, no cards, no icons beside the answer.',
});

web({
  id: 'mosaicprompt', n: 'Mosaic', fam: 'AI', is: 'Four results meet at the prompt bar in the middle',
  p: ['Rose and fog: 1c1a1c 2f2b2f f0ebee cf8a99 8f9bab', 'Clay and slate: 191a1b 2a2c2e efece5 d67f59 7596ad', 'Sage and gold: 1a1c1a 2a2e2a edefe8 90ad87 d4a95a', 'Light: e6e6e3 ffffff 1c1c1a bd5630 4d7085'],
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
  p: ['Amber: 1c1c1a 282825 eeece3 d9a84e', 'Blue: 1a1d21 252a30 e8ecf0 7aaedb', 'Clay: 201d1c 2c2826 f1eae5 dc8061', 'Light: f3f3f0 ffffff 1b1b19 9a6a10'],
  fd: 'Martian Mono|400;600|monospace', fb: 'Golos Text|400;500', v: { r: '3px', rb: '3px', bw: '1px', sh: '0 6px 18px rgb(0 0 0/.3)', sp: '4px' },
  css: `
.top{display:flex;gap:20px;padding:16px 26px;font-size:12.5px}.top b{font:600 13px/1.4 var(--fd);margin-right:auto}.top a{color:var(--mut)}
.out{padding:16px 26px 0;font:400 19px/40px var(--fd);letter-spacing:-.05em}
.out i{font-style:normal;padding:5px 5px 6px;margin-right:3px;border-radius:var(--r);background:color-mix(in srgb,var(--ac) calc(var(--u)*1%),var(--sf));white-space:nowrap}
.out i.h{outline:2px solid var(--ac);outline-offset:1px}
.pop{position:absolute;left:300px;top:192px;width:236px;background:var(--sf);border:1px solid var(--ln);border-radius:var(--r);box-shadow:var(--sh);padding:11px 13px;font-size:12px}
.pop div{display:grid;grid-template-columns:78px 1fr 34px;align-items:center;gap:8px;height:22px;font:400 11px/1 var(--fd)}
.pop s{height:6px;background:var(--ln);display:block;text-decoration:none}.pop s::before{content:"";display:block;height:6px;width:calc(var(--w)*1%);background:var(--ac)}
.pop p{color:var(--mut);margin-bottom:5px}
.l{position:absolute;left:26px;bottom:24px;width:246px}
h1{font:500 22px/1.15 var(--fb);letter-spacing:-.025em;margin-bottom:12px}
.l button{border:1px solid var(--ink);padding:8px 13px;border-radius:var(--rb);font-weight:500}.l button:hover{background:var(--ink);color:var(--bg)}
.key{position:absolute;right:26px;bottom:26px;display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mut)}
.key u{width:78px;height:9px;background:linear-gradient(90deg,var(--sf),var(--ac));display:block}`,
  html: `
<nav class="top"><b>logprob</b><a>Playground</a><a>Docs</a><a>Pricing</a></nav>
<p class="out">${each([['The', 4], ['meeting', 8], ['moved', 14], ['to', 3], ['Thursday', 62, 1], ['because', 20], ['the', 2], ['room', 34], ['was', 5], ['double', 44], ['booked.', 6]], ([t, u, h]) => `<i class="${h ? 'h' : ''}" style="--u:${u}">${t}</i> `)}</p>
<div class="pop"><p>Other words it considered</p>${each([['Thursday', 38], ['Friday', 31], ['Monday', 18], ['noon', 7]], ([t, w]) => `<div>${t}<s style="--w:${w}"></s>${w}%</div>`)}</div>
<div class="l"><h1>See where the model was guessing</h1><button>Paste an answer</button></div>
<div class="key">sure<u></u>unsure</div>`,
  do: ['Words are tiles on a 40px line. Shade alone carries the value, from surface to full accent.', 'The selected tile gets a 2px outline offset by 1px, and the detail panel lines up under it.', 'Mono for anything the model wrote, sans for anything we wrote.'],
  no: 'No legends with many colours, no tooltips with arrows.',
});

web({
  id: 'constellation', n: 'Linked circles', fam: 'AI', is: 'A knowledge map made of sized circles and thin links',
  p: ['Teal: 1a1e1f 262c2d e8edec 74b5ae d69a63', 'Clay: 211f1e 2d2a28 f1ece6 d98662 8aa6bb', 'Straw: 1e1e1a 2a2a24 eeecdf d1b765 8fa886', 'Light: eff1f0 ffffff 1a2021 1c6f69 a35a1e'],
  fd: 'Albert Sans|400;500;600', v: { r: '50%', rb: '8px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
svg.m{position:absolute;inset:0}
.m text{font:500 12px/1 var(--fd);text-anchor:middle;fill:var(--ink)}
.m g:hover circle{stroke:var(--ac);stroke-width:2}
.top{position:absolute;left:26px;top:18px;font-weight:600;font-size:15px}
h1{position:absolute;left:26px;top:56px;width:216px;font:600 30px/1.05 var(--fd);letter-spacing:-.035em}
.p{position:absolute;left:26px;top:160px;width:180px;color:var(--mut)}
.bar{position:absolute;left:26px;bottom:24px;display:flex;background:var(--sf);border-radius:10px;padding:4px}
.bar a{padding:8px 14px;border-radius:7px;font-weight:500;color:var(--mut);font-size:12.5px}.bar a:hover{color:var(--ink)}.bar a.on{background:var(--ac);color:var(--on)}`,
  html: (() => { const N = { a: [402, 196, 62, 'ac'], b: [292, 270, 34, 'sf'], c: [504, 108, 40, 'sf'], d: [530, 258, 46, 'sf'], e: [320, 92, 30, 'sf'], f: [420, 340, 30, 'ac2'], g: [430, 52, 20, 'sf'], h: [248, 206, 15, 'sf'] }, L = { a: 'Kitchen', b: 'Tiles', c: 'Budget', d: 'Builders', e: 'Colours', f: 'Snags', g: '', h: '' }, E = ['ab', 'ac', 'ad', 'ae', 'af', 'cg', 'eg', 'bh', 'df', 'cd']; return `
<svg class="m" width="600" height="390" viewBox="0 0 600 390"><g stroke="var(--ln)" stroke-width="1.5">${each(E, ([p, q]) => `<path d="M${N[p][0]} ${N[p][1]}L${N[q][0]} ${N[q][1]}"/>`)}</g>
${each(Object.entries(N), ([k, [x, y, r, c]]) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})" stroke="var(--bg)" stroke-width="5"/><text x="${x}" y="${y + 4}" style="${c === 'ac' ? 'fill:var(--on);font-size:15px;font-weight:600' : c === 'ac2' ? 'fill:var(--on2)' : ''}">${L[k]}</text></g>`)}</svg>
<b class="top">Recall</b><h1>Your notes already know each other</h1><p class="p">Write anywhere. Recall links what belongs together.</p>
<nav class="bar"><a class="on">Map</a><a>List</a><a>Timeline</a></nav>`; })(),
  do: ['Circle size is the number of notes. The page background shows as a 5px ring where links meet a circle.', 'One circle is accent (where you are) and one is the second accent (needs attention).', 'Links are straight 1.5px lines in the line colour, always behind.'],
  no: 'No particles, no curved links, no animation on load.',
});
}

/* Websites with a theme: a physical idea carried by shape, on neutral dark ground */
{
const flap = (t, n, c = '') => `<span class="w ${c}">${each([...t.padEnd(n)], c => `<i>${c === ' ' ? '' : c}</i>`)}</span>`;
web({
  id: 'splitflap', n: 'Split-flap', fam: 'Themed', is: 'Live list on a mechanical flap board, for launches, queues or schedules',
  p: ['Charcoal: 1d1e1f 2c2d2f f0eee7 e0a94a', 'Clay: 262624 343431 f5f3ec d97f5c', 'Daylight: d9dad6 fbfbf8 1a1c1b b23a22', 'Slate: 1f2429 2d343b eaeef0 86b3d4'],
  fd: 'Sofia Sans Extra Condensed|600;800', fb: 'Sofia Sans|400;600',
  v: { r: '2px', bw: '1px', sh: 'inset 0 -1px 0 rgb(0 0 0/.35), 0 1px 0 rgb(0 0 0/.25)', sp: '6px' },
  css: `
.top{display:flex;gap:18px;align-items:center;padding:14px 22px 0;font-size:12.5px}
.top b{font:800 22px/1 var(--fd);margin-right:auto;letter-spacing:.01em}
.top a:last-child{color:var(--at);font-weight:600}
h1{font:600 43px/.95 var(--fd);padding:22px 22px 18px;width:370px}
.board{margin:0 14px;padding:9px 8px 10px;background:color-mix(in srgb,var(--bg) 55%,#000);border-radius:4px}
.row{display:flex;gap:11px;padding:3px 0;cursor:pointer}
.head{font:600 12px/1 var(--fb);color:#cfcfca;padding:1px 0 6px}
.head span{width:var(--w)}
.w{display:flex;gap:1px}
.w i{width:17.4px;height:27px;border-radius:var(--r);background:linear-gradient(var(--sf) 48%,color-mix(in srgb,var(--bg) 40%,#000) 48% 51%,color-mix(in srgb,var(--sf) 90%,#000) 51%);box-shadow:var(--sh);font:600 22px/27px var(--fd);text-align:center;font-style:normal}
.hot i{color:var(--at)}
.row:hover .w i{animation:flip .28s steps(3) both}
.row:hover .w i:nth-child(3n){animation-delay:.07s}.row:hover .w i:nth-child(3n+1){animation-delay:.13s}
@keyframes flip{from{transform:scaleY(.1)}to{transform:none}}
.foot{display:flex;align-items:center;gap:20px;padding:13px 22px}
.foot button{background:var(--ac);color:var(--on);font:800 19px/1 var(--fd);padding:9px 16px 8px;border-radius:var(--r);margin-left:auto}
.foot button:hover{filter:brightness(1.1)}
.foot p{color:var(--mut);font-size:12.5px}`,
  html: `
<nav class="top"><b>Dispatch</b><a>Product</a><a>Changelog</a><a>Pricing</a><a>Sign in</a></nav>
<h1>See everything your team ships today</h1>
<div class="board">
  <div class="row head"><span style="--w:91px">Time</span><span style="--w:220px">What</span><span style="--w:47px">Team</span><span>Status</span></div>
  ${each([['09:30', 'NEW CHECKOUT', '4', 'SHIPPED'], ['11:00', 'DARK MODE', '7', 'SHIPPED'], ['14:15', 'CSV EXPORT', '11', 'NEXT UP'], ['16:40', 'SEARCH V2', '2', 'WAITING']],
    ([t, d, p, s]) => `<div class="row">${flap(t, 5)}${flap(d, 12)}${flap(p.padStart(2), 2)}${flap(s, 7, s === 'NEXT UP' ? 'hot' : '')}</div>`)}
</div>
<div class="foot"><p>Updates itself. Put it on the office TV.</p><button>Start a board</button></div>`,
  do: ['Every value that can change sits in its own flap cell, 17 by 27, with a dark hinge line across the middle.', 'Cells butt together with a 1px gap; words are separated by a wider gap, never by a rule.', 'Condensed type at one size inside the board. Hierarchy comes from which cells turn accent, not from size.', 'On hover the row re-flips in three hard steps with a slight stagger.'],
  no: 'No rounded cards, no soft shadows, no colour outside the one amber state.',
});

web({
  id: 'nightline', n: 'Phosphor', fam: 'Themed', is: 'Dial-up style message board on one phosphor colour',
  p: ['Warm grey: 1b1b19 272724 dcd8cc e0a45c', 'Cool grey: 181b1e 23272b cfd8dd 8bb8d8', 'Pine: 111915 1b2620 b5d6c0 d8f0de', 'Paper: e9ebe6 ffffff 20241f 20241f'],
  fd: 'VT323|400|monospace', v: { r: '0px', bw: '3px', sh: 'none', sp: '18px' },
  css: `
font:400 18px/18px var(--fd);padding:22px 20px
;&::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(transparent 0 2px,rgb(0 0 0/.1) 2px 3px);pointer-events:none}
.box{border:var(--bw) double;position:relative}
.ttl,.node{position:absolute;top:-11px;left:18px;background:var(--ink);color:var(--bg);padding:1px 9px}
.node{left:auto;right:18px;background:var(--bg);color:var(--at)}
h1{font:400 54px/40px var(--fd);color:var(--at);padding:20px 16px 8px}
.box>p{padding:0 16px}.box>.dim{color:var(--mut);padding-bottom:16px}
.cols{display:grid;grid-template-columns:182px 1fr;border:solid;border-width:1px 0}
.cols>div{padding:9px 16px}.cols>div+div{border-left:1px solid}
.cols a{display:flex;height:22px;align-items:center;white-space:pre;gap:9px}
.cols a i{margin-left:auto;font-style:normal}
b{font-weight:400;background:var(--ink);color:var(--bg);padding:0 5px}
a:hover{background:var(--ink);color:var(--bg)}
.who{color:var(--mut);width:76px}a:hover .who{color:inherit}
.new{padding:9px 16px!important}
.cmd{padding:16px 2px}
.cur{display:inline-block;width:9px;height:16px;background:var(--at);vertical-align:-3px;animation:blink 1.1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}`,
  html: `
<div class="box"><span class="ttl">NIGHTLINE</span><span class="node">node 2 of 4</span>
<h1>Still up?</h1><p>A message board for people who are awake too late.</p><p class="dim">Two hundred regulars, no feed, closes at sunrise.</p>
<div class="cols"><div>${each([['M', 'Messages', 14], ['F', 'Files', 3], ['W', 'Who is on', 27], ['G', 'Door games', 6]], ([k, t, n]) => `<a><b>${k}</b>${t}<i>${n}</i></a>`)}</div>
<div>${each([['shiftwork', 'Anyone else on nights this week?'], ['odette', 'Re: the diner on 5th is gone'], ['moth_man', 'Found the hum. It was the fridge.'], ['pilar', 'Soup, 3am edition']], ([w, t]) => `<a><span class="who">${w}</span>${t}</a>`)}</div></div>
<p class="new">New here? Type <b>NEW</b> and pick a handle.</p></div>
<p class="cmd">Your choice: <span class="cur"></span></p>`,
  do: ['One bitmap typeface on an 18px line grid. The headline is the same face at exactly three times the size.', 'Outer frames are double lines, inner divisions single. Titles are cut into the top edge in inverse video.', 'Emphasis is inverse video, never bold or colour. Hovered links invert too.', 'Keys are single letters in inverse blocks, listed in the order people use them.'],
  no: 'No window shadows, no icons, no second hue. The tube only has one phosphor.',
});

const px = (rows, s = 4) => { const m = { a: 'var(--ac)', b: 'color-mix(in srgb,var(--ac) 62%,#000)', w: 'var(--ink)', g: 'var(--mut)', d: 'color-mix(in srgb,var(--mut) 55%,#000)', t: 'var(--ac2)', u: 'color-mix(in srgb,var(--ac2) 62%,#000)' }; return svg(rows[0].length * s, rows.length * s, each(rows, (r, y) => each([...r], (c, x) => c === '.' ? '' : `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${m[c]}"/>`)), 'shape-rendering="crispEdges"'); };
const ART = {
  pick: ['..ggg...', '.gwwwd..', '....gwd.', '...t.gwd', '..tu..gd', '.tu...gd', 'tu......', 'u.......'],
  block: ['aaaaaaaa', 'abaaabaa', 'babbabab', 'tttttttt', 'ttuttttt', 'tttttutt', 'tuttttut', 'tttttttt'],
  torch: ['...ww...', '...aa...', '...tt...', '...tu...', '...tu...', '...tu...', '...tu...', '........'],
  chest: ['uuuuuuuu', 'uttttttu', 'uttttttu', 'uuuwwuuu', 'uttwwttu', 'uttttttu', 'uttttttu', 'uuuuuuuu'],
  sword: ['......ww', '.....wgw', '....wgw.', 'd..wgw..', 'ddwgw...', '.ddw....', '.tdd....', 'tu..dd..'],
  heart: ['.aa..aa.', 'awwaaaab', 'awaaaaab', 'aaaaaaab', '.aaaaab.', '..aaab..', '...ab...', '........'],
};
web({
  id: 'cobble', n: 'Voxel', fam: 'Themed', is: 'Bevelled block slabs with a hotbar for navigation',
  p: ['Stone: 252627 404243 f1f1ed 7fae55 a9744a', 'Deep slate: 1e2024 34373d eceef2 5fb7a8 8d7a66', 'Copper: 242220 3f3b37 f3efe8 d6804f 6f9a8c', 'Sandstone: d8cda8 f1e9cd 2f2a1c a8521f 7d8a4a'],
  fd: 'Jersey 15|400', fb: 'Golos Text|400;600',
  v: { r: '0px', bw: '3px', sh: 'inset 3px 3px 0 rgb(255 255 255/.22), inset -3px -3px 0 rgb(0 0 0/.35)', sp: '4px' },
  css: `
.sky{position:absolute;inset:0 0 118px;background:linear-gradient(color-mix(in srgb,var(--bg) 88%,var(--ink)),var(--bg))}
.ground{position:absolute;left:0;right:0;bottom:0;height:118px;background:conic-gradient(from 90deg at 3px 3px,transparent 90deg,rgb(0 0 0/.16) 0) 0 0/36px 36px,var(--sf);box-shadow:inset 0 9px 0 var(--ac),inset 0 12px 0 rgb(0 0 0/.3)}
.top{position:relative;display:flex;align-items:center;gap:16px;padding:16px 24px;font-weight:600;font-size:12.5px}
.top b{font:400 27px/1 var(--fd);margin-right:auto}
h1{position:relative;font:400 54px/.86 var(--fd);padding:10px 24px 12px;width:370px;text-shadow:3px 3px 0 rgb(0 0 0/.32)}
p{position:relative;padding-left:24px;width:330px;color:color-mix(in srgb,var(--ink) 84%,var(--bg))}
.slab{box-shadow:var(--sh);background:var(--sf)}
.cta{position:absolute;left:24px;top:220px;font:400 23px/1 var(--fd);padding:11px 18px 10px;background:var(--ac);color:var(--on)}
.cta:hover{filter:brightness(1.12)}.cta:active{box-shadow:inset -3px -3px 0 rgb(255 255 255/.22),inset 3px 3px 0 rgb(0 0 0/.35)}
.plan{position:absolute;right:24px;top:74px;width:186px;padding:14px}
.plan h2{font:400 21px/1 var(--fd);margin-bottom:9px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2px}
.slot{aspect-ratio:1;background:rgb(0 0 0/.28);box-shadow:inset 2px 2px 0 rgb(0 0 0/.35),inset -2px -2px 0 rgb(255 255 255/.16);display:grid;place-items:center;position:relative}
.slot em{position:absolute;right:3px;bottom:0;font:400 15px/15px var(--fd);color:#fff;text-shadow:1px 1px 0 #000}
.plan p{padding:10px 0 0;width:auto;font-size:12px;line-height:1.35}
.bar{position:absolute;left:50%;bottom:17px;transform:translateX(-50%);display:flex;padding:4px;gap:0}
.bar a{width:84px;height:66px;display:grid;place-items:center;align-content:center;gap:5px;font:400 16px/1 var(--fd);background:rgb(0 0 0/.3);box-shadow:inset 2px 2px 0 rgb(0 0 0/.35),inset -2px -2px 0 rgb(255 255 255/.16);color:#fff}
.bar a.on{outline:4px solid var(--ink);z-index:1}
.bar a:hover svg{transform:translateY(-3px)}.bar svg{transition:transform .12s}`,
  html: `
<div class="sky"></div><div class="ground"></div>
<nav class="top"><b>Cobble</b><a>Status</a><a>Sign in</a></nav>
<h1>Build it block by block</h1>
<p>A site builder where every part snaps into place.</p>
<button class="cta slab">Start building</button>
<aside class="plan slab"><h2>Starter kit</h2><div class="grid">${each([['chest', 20], ['block', 64], ['torch', 12], ['heart', ''], ['sword', ''], ['pick', ''], ['', ''], ['', '']], ([k, q]) => `<div class="slot">${k ? px(ART[k]) : ''}<em>${q}</em></div>`)}</div><p>20 pages, 64 blocks and your own domain, $4 a month</p></aside>
<div class="bar slab">${each([['pick', 'Build'], ['chest', 'Plans'], ['sword', 'Tools'], ['torch', 'Guides'], ['heart', 'Friends']], ([k, t], i) => `<a class="${i ? '' : 'on'}">${px(ART[k])}${t}</a>`)}</div>`,
  do: ['Raised things get a 3px light top-left and dark bottom-right inset. Sunken slots flip it.', 'The page has a horizon: open sky above, a block ground below with one accent strip of turf.', 'Navigation is a hotbar of square slots. The current page gets a thick outline, not a colour.', 'Icons are 8 by 8 pixel grids drawn as rects, always on whole pixels.'],
  no: 'No curves, no blur, no gradients on controls. Corners are always square.',
});

web({
  id: 'tearoff', n: 'Tear-off', fam: 'Themed', is: 'Ticket with a perforated stub, for bookings, events or orders',
  p: ['Ink: 191d22 272d34 e9eef1 7fb0d6', 'Graphite: 1c1d1f 2b2d30 f0eee8 db8059', 'Moss: 1c1f1b 2b302a edefe7 a9bd6c', 'Paper: d5d9d6 fbfbf9 16211d c23a26'],
  fd: 'B612|400;700', fm: 'B612 Mono|400|monospace',
  v: { r: '14px', bw: '1px', sh: '0 10px 0 -4px rgb(0 0 0/.12)', sp: '8px' },
  css: `
--card:var(--sf)
;.top{display:flex;align-items:center;gap:20px;padding:15px 24px}
.top b{font:700 16px/1 var(--fd);margin-right:auto;display:flex;gap:9px;align-items:center}
h1{padding:8px 24px 16px;font:700 27px/1.1 var(--fd);letter-spacing:-.02em}
.pass{color:var(--ink);margin:0 24px;height:238px;display:grid;grid-template-columns:1fr 150px;background:radial-gradient(circle at 402px 0,transparent 9px,var(--card) 9.5px) top/100% 51% no-repeat,radial-gradient(circle at 402px 100%,transparent 9px,var(--card) 9.5px) bottom/100% 51% no-repeat;border-radius:var(--r);filter:drop-shadow(0 5px 0 rgb(0 0 0/.14));transition:transform .25s}
.pass:hover .stub{transform:rotate(2.5deg) translateX(3px)}
.main{padding:18px 20px;display:flex;flex-direction:column}
.route{display:flex;align-items:center;gap:14px;font:700 50px/1 var(--fd);letter-spacing:-.04em}
.route svg{flex:1;color:var(--at)}
.city{display:flex;justify-content:space-between;color:var(--mut);font-size:12px;margin-top:3px}
.data{display:grid;grid-template-columns:1.6fr 1fr .8fr .8fr;gap:0;margin-top:auto;border-top:1px solid var(--ln)}
.data div{padding:9px 0 0}
.data span{display:block;font-size:11px;color:var(--mut)}
.data b{font:400 15px/1.3 var(--fm)}
.bars{height:30px;margin-top:13px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 3px,var(--ink) 3px 4px,transparent 4px 7px,var(--ink) 7px 10px,transparent 10px 12px)}
.stub{border-left:2px dashed var(--ln);padding:18px 16px;display:flex;flex-direction:column;transform-origin:0 100%;transition:transform .25s;background:var(--card);border-radius:0 var(--r) var(--r) 0;margin:12px 0}
.stub span{font-size:11px;color:var(--mut)}
.stub strong{font:700 42px/1 var(--fd);letter-spacing:-.03em;margin:2px 0 8px}
.stub button{margin-top:auto;background:var(--ac);color:var(--on);font:700 13px/1 var(--fd);padding:12px 0;text-align:center;border-radius:6px}
.stub button:hover{filter:brightness(1.1)}
.note{padding:15px 24px;font-size:12px;color:var(--mb)}`,
  html: `
<nav class="top"><b>${svg(20, 14, '<path d="M0 0h20L12 14H8z" fill="currentColor"/>')}Fieldday</b><a>Workshops</a><a>Teachers</a><a>Gift one</a></nav>
<h1>Spend one day getting better at something</h1>
<section class="pass">
  <div class="main">
    <div class="route">9:30${svg(120, 14, '<path d="M0 7h112" stroke="currentColor" stroke-width="2" stroke-dasharray="2 6"/><path d="M108 1l12 6-12 6z" fill="currentColor"/>')}4:00</div>
    <div class="city"><span>Coffee and hello</span><span>Take your work home</span></div>
    <div class="data"><div><span>Workshop</span><b>Letterpress</b></div><div><span>Date</span><b>14 June</b></div><div><span>Room</span><b>2B</b></div><div><span>Level</span><b>New</b></div></div>
    <div class="bars"></div>
  </div>
  <div class="stub"><span>One seat</span><strong>$85</strong><span>Lunch and paper included</span><button>Book it</button></div>
</section>
<p class="note">Six seats left. Free to cancel until the Monday before.</p>`,
  do: ['The primary form is a ticket: one wide body, one stub, a dashed tear line and two half-circle notches cut where they meet.', 'The action always lives on the stub. Hovering tilts the stub away from the body as if it could tear.', 'Two short values joined by a dotted line are the largest type. Everything else supports them.', 'Labels sit above values in small muted text; values use the mono.'],
  no: 'No extra cards around the ticket. It is the only raised object.',
});

web({
  id: 'receipt', n: 'Receipt', fam: 'Themed', is: 'Thermal paper roll that itemises a plan, bill or summary',
  p: ['Dark roll: 1a1b1c 292b2c eceae3 87add0', 'Clay: 232220 32312e f2eee5 dd8b66', 'White roll: 26292b f3f3ee 1c1f20 1c1f20', 'Counter: 2f5d50 fdfdfa 1e2220 2f5d50'],
  fd: 'Sometype Mono|400;700|monospace', fb: 'Sometype Mono|400;700|monospace',
  v: { r: '0px', bw: '1px', sh: '0 3px 14px rgb(0 0 0/.22)', sp: '7px' },
  css: `
.side{position:absolute;left:28px;top:26px;width:236px}
.side b{font:700 19px/1 var(--fd)}
h1{font:700 33px/1.02 var(--fd);letter-spacing:-.06em;margin:46px 0 14px}
.side p{font-size:12.5px;color:var(--mb)}
.side button{margin-top:20px;border:1.5px solid;padding:10px 14px;font-weight:700}
.side button:hover{background:var(--ib);color:var(--bg)}
.menu{position:absolute;left:28px;bottom:24px;display:flex;gap:18px;font-size:12px;text-decoration:underline;text-underline-offset:4px}
.roll{position:absolute;right:46px;top:-8px;width:252px;height:372px;background:var(--sf);color:var(--ink);padding:28px 20px 0;filter:drop-shadow(0 3px 10px rgb(0 0 0/.28));transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.roll:hover{transform:translateY(8px)}
.roll::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:6.5px;background:conic-gradient(from -45deg at bottom,var(--sf) 90deg,transparent 0) 0 0/12px 6px}
.roll h2{text-align:center;font:700 16px/1.2 var(--fd)}
.roll .c{text-align:center;font-size:11.5px;color:var(--mut);margin-bottom:9px}
.l{display:flex;font-size:12px;line-height:20px}
.l::before{content:attr(data-a);order:0}
.l::after{content:attr(data-b);order:2}
.l i{order:1;flex:1;border-bottom:1.5px dotted var(--mut);margin:0 5px 6px}
hr{border:0;border-top:1.5px dashed var(--mut);margin:8px 0}
.tot{display:flex;justify-content:space-between;font:700 25px/1.2 var(--fd);letter-spacing:-.05em}
.up{color:var(--at);font-weight:700}
.code{height:38px;margin:13px 12px 0;background:repeating-linear-gradient(90deg,var(--ink) 0 1px,transparent 1px 3px,var(--ink) 3px 6px,transparent 6px 8px,var(--ink) 8px 10px,transparent 10px 11px)}`,
  html: `
<div class="side"><b>Till</b><h1>Know where the money went</h1><p>One short summary of what your company spent, every Friday at five.</p><button>Try it for free</button></div>
<nav class="menu"><a>How it works</a><a>Prices</a><a>Sign in</a></nav>
<div class="roll"><h2>This week</h2><p class="c">Printed Friday 17:00</p>
${each([['Contractors', '412.60'], ['Software', '238.15'], ['Office', '190.00'], ['Travel', '31.40']], ([a, b]) => `<div class="l" data-a="${a}" data-b="${b}"><i></i></div>`)}
<hr><div class="l" data-a="Refunds" data-b="-9.81"><i></i></div><div class="l" data-a="Discounts" data-b="-61.02"><i></i></div><hr>
<div class="tot"><span>Spent</span><span>801.32</span></div><p class="up" style="font-size:12px">64.10 less than last week</p>
<div class="code"></div><p class="c" style="margin-top:7px">See you next Friday</p></div>`,
  do: ['The product shows itself as a receipt that hangs from the top edge and ends in a torn zigzag.', 'Leader dots join each label to its amount. Sections break with dashed rules.', 'One mono face throughout; only the total and the headline get larger.', 'The counter colour fills the page; the paper is the only light surface.'],
  no: 'No chart, no card grid. If a number matters it gets a line on the receipt.',
});

web({
  id: 'linemap', n: 'Line map', fam: 'Themed', is: 'Thick route lines carry the navigation and the steps',
  p: ['Rose line: 211e20 2f2b2e f1ecee d98196 8fa3b5', 'Two lines: 1d1f21 2a2d30 eeede8 dc7f55 77a5cc', 'Moss line: 1b1e1b 292d28 ecefe6 a5bf68 8b9490', 'Daylight: f0f1ef ffffff 16181a d6322c 16181a'],
  fd: 'Red Hat Display|500;800', fb: 'Red Hat Text|400;600',
  v: { r: '99px', bw: '9px', sh: 'none', sp: '9px' },
  css: `
svg.map{position:absolute;inset:0}
.st{position:absolute;font:600 13px/1.15 var(--fb);white-space:nowrap}
.st small{display:block;font:400 11.5px/1.3 var(--fb);color:var(--mut)}
.st:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
h1{position:absolute;left:212px;top:92px;font:800 37px/1 var(--fd);letter-spacing:-.04em;width:360px}
.go{position:absolute;left:212px;top:198px;display:flex;background:var(--sf);border:3px solid var(--ink);border-radius:var(--r);padding:4px 4px 4px 18px;width:346px;align-items:center;gap:10px;font-size:14px}
.go span{color:var(--mut)}
.go i{width:12px;height:12px;border:3px solid var(--ink);border-radius:50%;flex:none}
.go button{margin-left:auto;background:var(--ink);color:var(--bg);border-radius:var(--r);font:800 13px/1 var(--fd);padding:11px 16px}
.go button:hover{background:var(--ac);color:var(--on)}
.badge{position:absolute;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:800 14px/1 var(--fd)}
.svc{position:absolute;left:330px;top:300px;display:flex;gap:26px}`,
  html: `
<svg class="map" width="600" height="390" viewBox="0 0 600 390" fill="none" stroke-width="9" stroke-linejoin="round">
<path stroke="var(--ac2)" d="M600 34H198a40 40 0 0 0-28 12L108 108a40 40 0 0 0-12 28V390"/>
<path stroke="var(--ac)" d="M0 34h58a40 40 0 0 1 28 12l0 0L108 68M108 68V68" opacity="0"/>
<path stroke="var(--ac)" d="M46 0V230a40 40 0 0 0 12 28l40 40a40 40 0 0 0 28 12H300l0 0h300"/>
${each([[250, 34], [342, 34], [436, 34], [530, 34], [46, 96], [46, 168], [230, 310], [472, 310]], ([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="var(--sf)" stroke="var(--ink)" stroke-width="3"/>`)}
<rect x="83" y="296" width="26" height="28" rx="13" fill="var(--sf)" stroke="var(--ink)" stroke-width="3"/></svg>
<a class="st" style="left:236px;top:49px">Product</a><a class="st" style="left:328px;top:49px">Pricing</a><a class="st" style="left:420px;top:49px">Guides</a><a class="st" style="left:504px;top:49px">Contact</a>
<h1>Idea to launch, in three stops</h1>
<div class="go"><i></i><span>you@company.com</span><button>Get on board</button></div>
<a class="st" style="left:122px;top:328px">Plan<small>Everyone starts here</small></a>
<a class="st" style="left:206px;top:268px;">Build<small>Tasks, files, reviews</small></a><a class="st" style="left:440px;top:328px">Launch<small>One button, one page</small></a>
<span class="badge" style="left:552px;top:297px;background:var(--ac);color:var(--on)">2</span><span class="badge" style="left:83px;top:354px;background:var(--ac2);color:var(--on2)">7</span>`,
  do: ['Two 9px lines run through the page at 0, 45 and 90 degrees only, with 40px bends.', 'Nav items are stations: a white dot with a dark ring and a name beside it.', 'Where lines cross, the marker stretches into a pill. Use it for the step where paths split.', 'The search field borrows the station marker: a full pill with a 3px dark outline.'],
  no: 'No boxes around content and no diagonal text. Colour only appears on the lines.',
});

web({
  id: 'wayfinding', n: 'Wayfinding', fam: 'Themed', is: 'Flat sign panels and heavy arrows, good for help pages and menus',
  p: ['Signal: 1b1c1d 2a2b2d f3f1e9 e3b23f', 'Clay: 242321 34332f f4f1e8 dd835d', 'Sky: 1a1e22 283037 ebeff2 82b4da', 'Yellow panel: f4c51c e5b70f 1a1a18 1a1a18'],
  fd: 'Overpass|600;800', v: { r: '0px', bw: '6px', sh: 'none', sp: '12px' },
  css: `
--panel:var(--ac);--pt:var(--on);font-weight:600
;.strip{display:flex;height:46px;align-items:center;padding:0 22px;gap:24px;background:var(--sf);font-size:14px}
.strip b{font:800 19px/1 var(--fd);margin-right:auto;letter-spacing:-.02em}
.big{display:grid;grid-template-columns:150px 1fr;height:188px;align-items:center;padding-left:22px}
.gate{width:126px;height:126px;background:var(--panel);color:var(--pt);font:800 96px/134px var(--fd);text-align:center;letter-spacing:-.05em}
h1{font:800 42px/1 var(--fd);letter-spacing:-.03em}
.big p{font-size:16px;margin-top:8px}
.rows{border-top:var(--bw) solid var(--ac)}
.dir{display:grid;grid-template-columns:52px 1fr auto;align-items:center;height:50px;padding:0 22px;border-bottom:2px solid var(--ln);font:600 21px/1 var(--fd);letter-spacing:-.01em}
.dir svg{transition:transform .2s}
.dir:hover{background:var(--panel);color:var(--pt)}
.dir:hover svg{transform:translateX(4px)}
.dir small{font:600 14px/1 var(--fb)}`,
  html: (() => { const ar = r => `<svg width="30" height="30" viewBox="0 0 30 30" style="rotate:${r}deg"><path d="M2 12.500h16L10.500 5H17l10 10-10 10h-6.500L18 17.500H2z" fill="currentColor"/></svg>`; return `
<nav class="strip"><b>Help desk</b><a>Guides</a><a>Billing</a><a>Status</a><a>Contact</a></nav>
<section class="big"><div class="gate">?</div><div><h1>Tell us where you got stuck</h1><p>Most answers are one page away.</p></div></section>
<div class="rows"><a class="dir">${ar(-45)}Set up your account<small>6 guides</small></a><a class="dir">${ar(0)}Invite your team<small>4 guides</small></a><a class="dir">${ar(90)}Get a refund<small>1 form</small></a></div>`; })(),
  do: ['One accent panel per view. Hovering a row fills it with the same accent.', 'Arrows are heavy, cut at 45 degrees, and always sit before the words they apply to.', 'One big character in a square says where you are. Everything else says where to go.', 'Rows are full width with a 2px rule and a count on the right.'],
  no: 'No icons besides arrows, no buttons with outlines, no second accent.',
});

web({
  id: 'onebit', n: 'One bit', fam: 'Themed', is: 'Overlapping windows drawn in two tones and dither',
  p: ['Night: 1a1a1a 1a1a1a e4e2da e4e2da', 'Slate: 171c22 171c22 cfdbe4 cfdbe4', 'Clay: 211d1b 211d1b eec3a8 eec3a8', 'Ink: ffffff ffffff 000000 000000'],
  fd: 'Pixelify Sans|400;600', v: { r: '0px', bw: '1px', sh: '2px 2px 0 var(--ink)', sp: '4px' },
  css: `
background:conic-gradient(var(--ink) 25%,var(--bg) 0 50%,var(--ink) 0 75%,var(--bg) 0) 0 0/2px 2px;font:400 14px/1.35 var(--fd)
;.menu{display:flex;gap:18px;background:var(--bg);border-bottom:1px solid;padding:4px 14px;height:28px;color:var(--ink)}
.menu a{padding:0 4px}.menu a:hover{background:var(--ink);color:var(--bg)}
.menu span{margin-left:auto}
.win{position:absolute;background:var(--sf);border:1px solid;box-shadow:var(--sh);color:var(--ink)}
.bar{height:21px;border-bottom:1px solid;margin:0 2px;background:repeating-linear-gradient(var(--ink) 0 1px,transparent 1px 3px) 0 4px/100% 13px no-repeat;display:flex;justify-content:center;position:relative}
.bar b{background:var(--sf);padding:0 9px;font-weight:600;line-height:20px}
.bar i{position:absolute;left:8px;top:4px;width:13px;height:13px;border:1px solid;background:var(--sf);box-shadow:0 0 0 2px var(--sf)}
.main{left:26px;top:50px;width:356px;height:266px}
.main h1{font:600 34px/.95 var(--fd);padding:18px 18px 8px}
.main p{padding:0 18px;width:290px}
.btn{position:absolute;left:18px;bottom:18px;border:1px solid;border-radius:9px;padding:6px 18px;font-weight:600;outline:3px solid;outline-offset:2px}
.btn:hover,.btn:active{background:var(--ink);color:var(--sf)}
.scroll{position:absolute;right:0;top:21px;bottom:0;width:17px;border-left:1px solid;background:conic-gradient(var(--ink) 25%,var(--sf) 0) 0 0/2px 2px}
.scroll i{position:absolute;left:-1px;width:17px;height:17px;border:1px solid;background:var(--sf);display:grid;place-items:center}
.files{left:352px;top:122px;width:222px;height:216px}
.files li{display:flex;align-items:center;gap:9px;padding:4px 10px}
.files li span{margin-left:auto}
.files li:hover,.files li.on{background:var(--ink);color:var(--sf)}
.files .n{display:flex;justify-content:space-between;border-bottom:1px solid;padding:3px 10px}
.note{left:120px;top:330px;width:206px;height:42px;padding:9px 12px;border-radius:0}`,
  html: `
<nav class="menu"><b>One Bit Club</b><a>Files</a><a>Authors</a><a>Send yours</a><span>9:41</span></nav>
<section class="win main"><div class="bar"><i></i><b>Welcome</b></div><h1>Small software, kept alive</h1><p>4,118 programs from 1984 to 1996. Each one still runs, right here in the page.</p><button class="btn">Open the archive</button>
<div class="scroll"><i style="top:-1px">${svg(9, 9, '<path d="M4.500 0L9 5H6v4H3V5H0z" fill="currentColor"/>')}</i><i style="top:52px"></i><i style="bottom:-1px">${svg(9, 9, '<path d="M4.500 9L9 4H6V0H3v4H0z" fill="currentColor"/>')}</i></div></section>
<section class="win files"><div class="bar"><i></i><b>New this week</b></div><div class="n"><span>6 items</span><span>212K used</span></div><ul>${each([['Star Miner', '48K'], ['Paint Can', '31K'], ['Tide Table', '12K'], ['Mah Tiles', '66K'], ['Label Maker', '22K'], ['Moon Phase', '33K']], ([a, b], i) => `<li class="${i === 1 ? 'on' : ''}">${svg(12, 14, '<path d="M.5.5h7l4 4v9H.5zM7.500.5v4h4" fill="none" stroke="currentColor"/>')}${a}<span>${b}</span></li>`)}</ul></section>
<div class="win note">Drop a disk image here</div>`,
  do: ['Two values exist. Every grey is a checker or line pattern made of whole pixels.', 'Title bars are filled with horizontal pinstripes that break around a centred title and one square close box.', 'Windows overlap freely with a 2px solid shadow down and right.', 'The default button has a second, thicker outline around it. Selection inverts the row.'],
  no: 'No greys, no opacity, no anti-aliased curves, no accent colour.',
});

web({
  id: 'teletext', n: 'Teletext', fam: 'Themed', is: 'News and listings on a coarse block grid',
  p: ['Studio: 161718 26282a ecebe5 dcb455 74a8c2', 'Clay: 1f1e1c 302e2b f0ece3 db8159 8fa889', 'Moss: 171a17 272c27 e9ede4 b3c46d 7f9fb0', 'Test card: f1f1ee ffffff 141414 c22a1f 1c5c8a'],
  fd: 'DotGothic16|400', v: { r: '0px', bw: '0px', sh: 'none', sp: '15px' },
  css: `
font:400 15px/20px var(--fd);padding:10px 15px
;.r{display:flex;gap:15px;height:20px;white-space:nowrap}
.r i{margin-left:auto;font-style:normal}
.y{color:var(--at)}
.band{display:flex;background:var(--ac);color:var(--on);margin:4px 0 9px;padding:9px 12px;height:70px;align-items:center;justify-content:space-between}
.dh{font:400 21px/22px var(--fd);transform:scaleY(1.9);transform-origin:0 50%;white-space:nowrap}
.cols{display:grid;grid-template-columns:1fr 176px;gap:15px}
.lead{font-size:17px;line-height:20px;padding:0 0 10px;border-bottom:5px dotted var(--at)}
li{display:flex;height:20px;gap:8px}li i{margin-left:auto;font-style:normal;color:var(--at)}
li:hover{background:var(--ink);color:var(--bg)}li:hover i{color:inherit}
ul{padding-top:10px}
.wx{background:var(--ac2);color:var(--on2);padding:10px 12px 8px;height:190px}
.keys{position:absolute;left:15px;right:15px;bottom:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:5px;text-align:center}
.keys a{height:30px;line-height:30px;background:var(--sf);color:var(--ink)}
.keys a:nth-child(1){background:var(--ac);color:var(--on)}.keys a:nth-child(4){background:var(--ac2);color:var(--on2)}
.keys a:hover{background:var(--ink);color:var(--bg)}`,
  html: (() => { const g = ['...##....', '..####.##', '.########', '#########', '.#..#..#.', '#..#..#..']; return `
<div class="r"><span>P302</span><span class="y">Harbour Text</span><span>Sat 14 Nov</span><i class="y">18:22:07</i></div>
<div class="band"><h1 class="dh">Bridge opens after 11 years</h1>${svg(78, 44, '<path d="M0 28h78v8H0zM12 4h8v40h-8zM58 4h8v40h-8zM20 12h8v8h-8zM28 18h22v6H28zM50 12h8v8h-8zM0 18h12v6H0zM66 18h12v6H66z" fill="currentColor"/>')}</div>
<div class="cols"><div><p class="lead">First cars crossed at noon. The ferry will keep running until March.</p>
<ul>${each([['Market moves to Quay St', 303], ['Rovers 2, Athletic 2', 340], ['School meals: your letters', 317], ['Lost: grey cat, one ear', 362], ['Tonight on channel 4', 601]], ([a, b]) => `<li>${a}<i>${b}</i></li>`)}</ul></div>
<div class="wx">Sunday${svg(99, 66, each(g, (r, y) => each([...r], (c, x) => c === '#' ? `<rect x="${x * 11}" y="${y * 11}" width="10" height="10" fill="currentColor"/>` : '')), 'style="margin:12px 0 10px"')}Rain by lunch<br>9 degrees<br>Wind SW 24</div></div>
<nav class="keys"><a>News</a><a>Sport</a><a>Weather</a><a>Index</a></nav>`; })(),
  do: ['Everything sits on a 20px line grid. Big text is the same face stretched to double height, never a larger size.', 'Pictures are mosaics of 10px blocks with 1px gaps.', 'Page numbers on the right are the links. Four coloured keys along the bottom are the main navigation.', 'Areas are separated by flat colour bands that run edge to edge.'],
  no: 'No borders, no shadows, no proportional headline font.',
});

web({
  id: 'circuit', n: 'Circuit board', fam: 'Themed', is: 'Copper traces join a chip to everything it connects',
  p: ['Matte black: 1b1d1c 262a28 eef0ea d2a052', 'Slate: 1a1e23 262c33 e9edf0 86b2d6', 'Clay: 232120 312f2c f2eee7 dd8660', 'White mask: eceeec ffffff 1c211e 8f6212'],
  fd: 'Sono|400;700|monospace', v: { r: '4px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
svg.tr{position:absolute;inset:0;color:var(--ac)}
.top{position:relative;display:flex;gap:22px;padding:17px 46px;font-size:12.5px}
.top b{font-weight:700;font-size:16px;margin-right:auto}
h1{position:absolute;left:46px;top:88px;font:700 32px/1.04 var(--fd);letter-spacing:-.07em;width:260px}
.p{position:absolute;left:46px;top:192px;width:226px}
.btn{position:absolute;left:46px;top:282px;background:var(--ac);color:var(--on);font-weight:700;padding:12px 18px;border-radius:var(--r)}
.btn:hover{filter:brightness(1.12)}
.chip{position:absolute;left:352px;top:112px;width:104px;height:166px;background:#121312;color:#eceee8;border-radius:3px;padding:30px 14px 0;font-size:11.5px}
.chip::before{content:"";position:absolute;left:50%;top:0;width:20px;height:10px;translate:-50%;background:var(--bg);border-radius:0 0 10px 10px}
.chip b{font-size:17px;line-height:1.1;display:block;margin-bottom:6px}
.legs{position:absolute;top:127px;width:11px;height:137px;background:repeating-linear-gradient(#c9ccc8 0 7px,transparent 7px 26px)}
.part{position:absolute;left:512px;width:66px;height:30px;border:var(--bw) solid var(--mut);border-radius:2px;font-size:11.5px;display:grid;place-items:center;background:var(--bg)}
.part:hover{border-color:var(--at);background:var(--sf)}
.ref{position:absolute;font-size:10px;color:var(--mut)}
.foot{position:absolute;left:46px;bottom:21px;font-size:11.5px;color:var(--mut)}`,
  html: `
<svg class="tr" width="600" height="390" viewBox="0 0 600 390" fill="none" stroke="currentColor" stroke-width="3">
<path d="M467 131h13l28-39M467 157h20l21-17M467 183h41M467 209h14l27 27M467 235h8l33 50M341 131h-8l-32-75H0M341 157h-20l-38-91H0M341 183h-14l-20 20v63l-37 36h-94M341 209h-8l-10 10v171M341 235v155"/>
<g fill="var(--bg)" stroke-width="5"><circle cx="18" cy="18" r="8"/><circle cx="582" cy="18" r="8"/><circle cx="18" cy="372" r="8"/><circle cx="582" cy="372" r="8"/></g></svg>
<nav class="top"><b>Solder</b><a>Integrations</a><a>Docs</a><a>Pricing</a></nav>
<h1>Wire your tools together once</h1><p class="p">Forms, invoices and chat stay in step. No scripts to look after.</p><button class="btn">Connect two apps</button>
<i class="legs" style="left:341px"></i><i class="legs" style="left:456px"></i>
<div class="chip"><b>Solder</b>5 apps in<br>5 apps out<br>1.2k runs today</div><span class="ref" style="left:352px;top:96px">U1</span>
${each([['Forms', 77], ['Email', 125], ['Sheets', 168], ['Chat', 221], ['Billing', 270]], ([t, y]) => `<a class="part" style="top:${y}px">${t}</a>`)}
<p class="foot">Free for your first 100 runs each month</p>`,
  do: ['Traces run between real things: the nav, the chip, the button, the parts. They turn at odd angles only once and end square.', 'The product is a chip with a notch and legs. It is the only solid black block.', 'Connected items are thin outlined footprints with the name inside. A tiny reference label sits beside the chip.', 'Copper is the one accent and is shared by traces and the main button.'],
  no: 'No glowing lines, no animated current, no hexagons.',
});

const knob = (x, y, r, a, l) => `<g transform="translate(${x} ${y})"><path d="${ticks(0, 0, r + 5, r + 10, -140, 140, 10)}" stroke="var(--mut)" stroke-width="1.500"/><circle r="${r}" fill="var(--ink)"/><circle r="${r * .74}" fill="color-mix(in srgb,var(--ink) 84%,var(--sf))"/><path d="M0 ${-r * .3}V${-r + 1}" transform="rotate(${a})" stroke="var(--ac)" stroke-width="3.500"/><text y="${r + 23}" text-anchor="middle" font-size="11" fill="var(--ink)">${l}</text></g>`;
web({
  id: 'knobs', n: 'Front panel', fam: 'Themed', is: 'Knobs, keycaps and screws, for settings and configurators',
  p: ['Graphite: 1f2021 2e3031 eeede8 dd7d4f', 'Slate: 1c2025 2a3037 eaeef1 88b4d8', 'Moss: 1e201c 2d302a eef0e8 a9bd68', 'Putty: c9cbc4 dcded7 1b1d1c c43d17'],
  fd: 'Aldrich|400', fb: 'Hanken Grotesk|400;600', v: { r: '5px', bw: '1px', sh: 'inset 0 1px 0 rgb(255 255 255/.35), 0 2px 0 rgb(0 0 0/.25)', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:14px 26px;font-size:12.5px;font-weight:600}
.top b{font:400 15px/1.2 var(--fd);margin-right:auto}
.panel{position:absolute;left:18px;right:18px;top:50px;bottom:18px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);color:var(--ink)}
.scr{position:absolute;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#e3e4e0,#8d908c);box-shadow:inset 0 0 0 1px rgb(0 0 0/.3)}
.scr::after{content:"";position:absolute;left:1px;right:1px;top:5px;height:2px;background:rgb(0 0 0/.55);rotate:var(--a,30deg)}
h1{position:absolute;left:34px;top:30px;font:400 32px/1.06 var(--fd);width:270px}
.say{position:absolute;left:34px;top:112px;width:236px}
svg.k{position:absolute;left:0;top:0}
.keys{position:absolute;left:34px;bottom:24px;display:flex;gap:6px}
.keys button{width:44px;height:44px;background:color-mix(in srgb,var(--sf) 88%,#fff);box-shadow:inset 0 -4px 0 rgb(0 0 0/.18),0 0 0 1px rgb(0 0 0/.35);border-radius:3px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:9px;font-size:11px;font-weight:600;color:var(--ink)}
.keys button:active{box-shadow:inset 0 2px 0 rgb(0 0 0/.25),0 0 0 1px rgb(0 0 0/.35);padding-bottom:6px}
.keys button.buy{width:118px;background:var(--ac);color:var(--on);font-size:13.5px}
.pr{position:absolute;right:34px;bottom:24px;text-align:right;font:400 22px/1.1 var(--fd)}
.pr small{display:block;font:400 12px/1.4 var(--fb);color:var(--mut)}`,
  html: `
<nav class="top"><b>Halden Cloud</b><a>Product</a><a>Docs</a><a>Sign in</a></nav>
<section class="panel"><i class="scr" style="left:9px;top:9px"></i><i class="scr" style="right:9px;top:9px;--a:80deg"></i><i class="scr" style="left:9px;bottom:9px;--a:120deg"></i><i class="scr" style="right:9px;bottom:9px;--a:10deg"></i>
<svg class="k" width="564" height="322" viewBox="0 0 564 322" font-family="Hanken Grotesk" font-weight="600">
<path d="M318 26v218" stroke="var(--ln)"/>${knob(420, 82, 40, -52, 'People')}${knob(508, 56, 17, 40, 'Storage')}${knob(508, 134, 17, -96, 'Backups')}${knob(356, 184, 17, 110, 'Regions')}${knob(432, 184, 17, 12, 'Speed')}
<g><circle cx="350" cy="56" r="10" fill="#111"/><circle cx="350" cy="56" r="10" fill="none" stroke="#b9bcb8" stroke-width="4"/><circle cx="350" cy="110" r="10" fill="#111"/><circle cx="350" cy="110" r="10" fill="none" stroke="#b9bcb8" stroke-width="4"/><path d="M350 56c-26 6-26 48 0 54" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round"/></g></svg>
<h1>Turn it until it fits</h1><p class="say">Five controls set your whole plan. Move one and the price follows.</p>
<div class="keys"><button>S</button><button>M</button><button>L</button><button class="buy">Choose this</button></div>
<div class="pr">$64<small>a month for 12 people</small></div></section>`,
  do: ['One big knob, four small ones. Size tells you which control matters.', 'Every knob has eleven tick marks from minus 140 to plus 140 degrees and a coloured pointer line.', 'Buttons are keycaps with a dark bottom lip that flattens when pressed. The purchase is just a wider key.', 'Four slotted screws hold the panel. Each slot is turned to a different angle.'],
  no: 'No neon, no glowing LEDs, no fake wood texture.',
});

web({
  id: 'redline', n: 'Rev counter', fam: 'Themed', is: 'One huge dial, for speed, usage or any single number',
  p: ['Slate: 181c20 22282d eaeef0 7fb2da', 'Cluster: 1a1b1c 242627 f2f1ed e0683f', 'Amber: 1c1b18 282722 f2efe6 e0aa45', 'White dial: eeeeea ffffff 161616 c9271a'],
  fd: 'Saira Extra Condensed|500;800', fb: 'Saira|400;600', v: { r: '3px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
svg.g{position:absolute;left:-62px;top:18px}
.top{position:absolute;left:0;right:0;display:flex;gap:20px;padding:16px 26px;font-size:12.5px;font-weight:600;z-index:1}
.top b{font:800 24px/1 var(--fd);margin-right:auto;font-style:italic}
.txt{position:absolute;left:372px;top:62px;width:204px}
h1{font:800 47px/.9 var(--fd);letter-spacing:-.01em}
.txt p{margin:10px 0 14px;color:var(--mut)}
.btn{background:var(--ac);color:var(--on);font:800 21px/1 var(--fd);padding:11px 20px 11px 16px;clip-path:polygon(0 0,100% 0,calc(100% - 11px) 100%,0 100%)}
.btn:hover{filter:brightness(1.12)}
.odo{position:absolute;left:372px;bottom:28px;display:flex;gap:18px}
.odo div{font:500 25px/1 var(--fd)}
.odo span{display:block;font:400 11.5px/1.5 var(--fb);color:var(--mut)}
.needle{transform-origin:210px 210px;transform:rotate(58deg);transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
&:hover .needle{transform:rotate(96deg)}`,
  html: `
<nav class="top"><b>Redline</b><a>Product</a><a>Pricing</a><a>Docs</a></nav>
<svg class="g" width="420" height="420" viewBox="0 0 420 420" fill="none">
<circle cx="210" cy="210" r="196" fill="var(--sf)"/><path d="${ticks(210, 210, 172, 186, -120, 120, 45)}" stroke="var(--mut)" stroke-width="2"/><path d="${ticks(210, 210, 160, 186, -120, 120, 9)}" stroke="var(--ink)" stroke-width="5"/>
<path d="${arc(210, 210, 179, 80, 120)}" stroke="var(--ac)" stroke-width="14"/>
${rep(10, i => { const [x, y] = polar(210, 210, 134, -120 + i * 26.67); return `<text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Saira Extra Condensed" font-weight="800" font-size="42" fill="${i > 7 ? 'var(--at)' : 'var(--ink)'}">${i}</text>`; })}
<g class="needle"><path d="M205 244L208 44h4l3 200z" fill="var(--ac)"/></g><circle cx="210" cy="210" r="26" fill="var(--ink)"/><circle cx="210" cy="210" r="9" fill="var(--sf)"/>
<text x="210" y="290" text-anchor="middle" font-family="Saira" font-size="13" fill="var(--mut)">requests x 1000</text><text x="210" y="318" text-anchor="middle" font-family="Saira Extra Condensed" font-weight="500" font-size="26" fill="var(--ink)">Live</text></svg>
<div class="txt"><h1>Find what slows you down</h1><p>Load-test your site before your customers do it for you.</p><button class="btn">Run a test</button></div>
<div class="odo"><div>6,820<span>Per second</span></div><div>84 ms<span>Typical</span></div><div>0.2%<span>Failed</span></div></div>`,
  do: ['A single dial fills the left half and runs off the edge. It is the picture, the chart and the brand.', 'Ticks come in two weights only: thin every 200 and thick every 1000.', 'The accent marks the red zone, the needle and the action. Nothing else gets it.', 'Hovering the page swings the needle into the red with a small overshoot.'],
  no: 'No carbon-fibre texture, no lens flare, no italic body text.',
});

web({
  id: 'sixdials', n: 'Six dials', fam: 'Themed', is: 'A grid of round cockpit gauges, for status and dashboards',
  p: ['Graphite: 232527 131415 edece7 dd8d50', 'Slate: 20262b 11151a e8edf0 85b5dc', 'Moss: 232621 131512 ebeee6 adc06a', 'Hangar: d3d6d4 1e2222 f4f5f2 e6b429'],
  fd: 'Barlow Semi Condensed|400;600;700', v: { r: '50%', bw: '3px', sh: 'inset 0 0 0 3px rgb(0 0 0/.55), inset 0 6px 10px rgb(0 0 0/.5)', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:15px 26px;font-size:13.5px;font-weight:600}
.top b{font:700 19px/1.1 var(--fd);margin-right:auto}
h1{position:absolute;left:26px;top:74px;width:180px;font:700 41px/.95 var(--fd);letter-spacing:-.02em}
.say{position:absolute;left:26px;top:206px;width:170px;font-size:14.5px;line-height:1.35;color:var(--mb)}
.btn{position:absolute;left:26px;bottom:32px;border:2px solid;border-radius:99px;font-weight:700;font-size:15px;padding:8px 18px}
.btn:hover{background:var(--ib);color:var(--bg)}
.six{position:absolute;right:22px;top:58px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 10px;width:352px}
.d{position:relative;text-align:center;font-size:12.5px;font-weight:600;color:var(--ib)}
.d svg{border-radius:50%;background:var(--sf);box-shadow:var(--sh);margin:0 auto 5px;color:var(--ink)}
.d:hover .n{transform:rotate(var(--h,20deg))}.n{transform-origin:55px 55px;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}`,
  html: (() => { const face = (inner, l, h = 20) => `<div class="d" style="--h:${h}deg">${svg(110, 110, inner)}${l}</div>`, T = (n = 12, a = -150, b = 150) => `<path d="${ticks(55, 55, 41, 49, a, b, n)}" stroke="currentColor" stroke-width="2"/>`, N = a => `<g class="n"><path d="M53 66L54.500 12h1L57 66z" fill="var(--ac)" transform="rotate(${a} 55 55)"/></g><circle cx="55" cy="55" r="6" fill="currentColor"/>`, L = (t, y = 82, s = 15) => `<text x="55" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" font-family="Barlow Semi Condensed" fill="currentColor">${t}</text>`; return `
<nav class="top"><b>Steadyhand</b><a>Monitors</a><a>Alerts</a><a>Log</a></nav>
<h1>Is everything running?</h1><p class="say">Six dials for the six things that break. Look once, get back to work.</p><button class="btn">Watch my site</button>
<div class="six">${face(T(10) + N(-64) + L('38%'), 'Load')}
${face(`<clipPath id="ah"><circle cx="55" cy="55" r="48"/></clipPath><g clip-path="url(${'#'}ah)"><g transform="rotate(-9 55 55)"><path d="M-10 58h130v70H-10z" fill="var(--ac)"/><path d="M-10 58h130M40 44h30M45 34h20M40 72h30" stroke="currentColor" stroke-width="2"/></g></g><path d="M20 56h22l6 6M90 56H68l-6 6" stroke="currentColor" stroke-width="3.500" fill="none"/>`, 'Balance')}
${face(T(9) + N(110) + L('410', 38), 'Visitors', -30)}
${face(`<path d="${ticks(55, 55, 42, 49, 0, 350, 35)}" stroke="currentColor" stroke-width="1.500"/><path d="M55 16l9 30h-4v42H50V46h-4z" fill="var(--ac)" transform="rotate(38 55 55)"/>` + each([['N', 0], ['E', 90], ['S', 180], ['W', 270]], ([t, a]) => { const [x, y] = polar(55, 55, 33, a); return `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${t}</text>`; }), 'Traffic from', 12)}
${face(T(8) + `<path d="${arc(55, 55, 45, 90, 150)}" stroke="var(--ac)" stroke-width="7" fill="none"/>` + N(-20) + L('0.2%'), 'Errors')}
${face(T(6, -90, 90) + N(52) + L('84 ms'), 'Response', -24)}</div>`; })(),
  do: ['Six equal round dials in a 3 by 2 grid. They are the only circles and the only dark objects.', 'Each dial has a recessed double rim, white ticks and one accent needle.', 'Values are printed on the dial face, names go underneath.', 'Hovering a dial makes its needle drift and settle.'],
  no: 'No square cards behind the dials, no percent rings, no traffic-light colours.',
});

web({
  id: 'gridposter', n: 'Grid poster', fam: 'Themed', is: 'International-style layout with cropped, turned type',
  p: ['Graphite: 1c1d1e 1c1d1e ecebe5 db7852', 'Slate: 1a1f24 1a1f24 e8edf0 82b0d6', 'Moss: 1d1f1b 1d1f1b eceee5 b2c46c', 'Vermilion: ee4a2f ee4a2f 120d0b ffffff'],
  fd: 'Schibsted Grotesk|400;700;900', v: { r: '0px', bw: '1px', sh: 'none', sp: '20px' },
  css: `
display:grid;grid-template-columns:repeat(6,1fr);column-gap:16px;padding:18px 22px;font-size:12px;line-height:1.35
;.huge{position:absolute;left:-14px;bottom:-73px;font:900 392px/.8 var(--fd);letter-spacing:-.08em;color:var(--ac);pointer-events:none}
.side{position:absolute;right:20px;bottom:22px;writing-mode:vertical-rl;rotate:180deg;font:900 63px/.88 var(--fd);letter-spacing:-.045em;height:300px;z-index:1}
b{font-weight:700}
.a{grid-column:1/3}.b{grid-column:3/4}.c{grid-column:4/5}
.b a,.c a{display:block}.b a:hover,.c a:hover{text-decoration:underline;text-underline-offset:3px}
.txt{position:absolute;left:300px;top:168px;width:128px}
.txt button{margin-top:14px;font-weight:700;border-bottom:3px solid;padding-bottom:3px}
.txt button:hover{border-color:var(--ac)}
hr{position:absolute;border:0;height:1px;background:currentColor;left:300px;width:128px;top:158px}`,
  html: `
<div class="huge" data-bleed>9</div>
<div class="a"><b>Studio Verhoeven</b><br>Identity, books and exhibitions<br>since 2008</div>
<nav class="b"><a>Work</a><a>Studio</a><a>Writing</a><a>Contact</a></nav>
<div class="c">Keizer 41<br>Floor two<br>Bell broken,<br>please shout</div>
<hr><div class="txt">We take nine projects a year and finish all of them. There are two places left for spring.<br><button>Tell us about yours</button></div>
<h1 class="side">Nine projects at a time</h1>`,
  do: ['A six-column grid with every text block hung from a column edge. Nothing is centred.', 'One character at 390px, cropped by the left and bottom edges, does the work of an image.', 'The headline is turned 90 degrees and reads up the right side.', 'All other text is one size. Weight is the only change.'],
  no: 'No boxes, no icons, no second type size for navigation.',
});

const Q = (x, y, k, c) => { const s = 58, X = x * s, Y = y * s, d = { q1: `M${X} ${Y}h${s}a${s} ${s} 0 0 1-${s} ${s}z`, q2: `M${X + s} ${Y}v${s}a${s} ${s} 0 0 1-${s}-${s}z`, q3: `M${X + s} ${Y + s}h-${s}a${s} ${s} 0 0 1 ${s}-${s}z`, q4: `M${X} ${Y + s}v-${s}a${s} ${s} 0 0 1 ${s} ${s}z`, o: `M${X + s / 2} ${Y}a${s / 2} ${s / 2} 0 1 1-.1 0z`, t: `M${X} ${Y + s}L${X + s / 2} ${Y}L${X + s} ${Y + s}z`, h: `M${X} ${Y + s / 2}a${s / 2} ${s / 2} 0 0 1 ${s} 0z`, s: `M${X} ${Y}h${s}v${s}h-${s}z` }[k]; return `<path d="${d}" fill="var(--${c})"/>`; };
web({
  id: 'primary', n: 'Primary shapes', fam: 'Themed', is: 'Circle, square and triangle tiles beside lowercase type',
  p: ['Clay and sky: 1d1d1e 29292b ebe8df d47c55 7ea6c8', 'Ochre and moss: 1e1e1b 2a2a26 ece9dd d6a54a 8a9d6c', 'Two greys: 1b1c1d 27292a e6e6e2 a5a8a8 6e7273', 'Workshop: e4e3de d4d3cd 191919 c03526 e2ae2c'],
  fd: 'Jost|400;500;600', v: { r: '0px', bw: '4px', sh: 'none', sp: '14px' },
  css: `
.art{position:absolute;right:0;top:0;width:290px;height:390px;background:var(--sf)}
.art path{transition:transform .5s}
.bar{position:absolute;left:0;top:0;width:14px;height:390px;background:var(--ink)}
.l{position:absolute;left:38px;top:22px;width:256px;bottom:24px;display:flex;flex-direction:column}
.l b{font:600 17px/1 var(--fd);margin-bottom:18px}
h1{font:500 47px/.94 var(--fd);letter-spacing:-.045em;margin:auto 0 12px}
.l p{font-size:15px;line-height:1.35;width:236px;margin-bottom:16px}
.l nav{display:flex;gap:16px;font-size:14.5px;border-top:4px solid;padding-top:10px;margin-right:16px}
.l nav a:hover{color:var(--at)}
button{align-self:flex-start;background:var(--ac);color:var(--on);font:600 15px/1 var(--fd);flex:none;height:46px;padding:0 26px 0 20px;border-radius:0 23px 23px 0;margin-bottom:24px}
button:hover{padding-right:36px}button{transition:padding .2s}`,
  html: `
<i class="bar"></i><div class="art">${svg(290, 390, [[0, 0, 'q1', 'ink'], [1, 0, 'o', 'ac'], [2, 0, 's', 'ac2'], [3, 0, 'q2', 'ink'], [4, 0, 't', 'ink'], [0, 1, 't', 'ac2'], [1, 1, 's', 'ink'], [2, 1, 'q4', 'ac'], [3, 1, 'q3', 'ac'], [4, 1, 'h', 'ink'], [0, 2, 's', 'ink'], [1, 2, 'q2', 'ac'], [2, 2, 'o', 'ink'], [3, 2, 't', 'ac2'], [4, 2, 'q1', 'ac'], [0, 3, 'h', 'ac'], [1, 3, 'q3', 'ink'], [2, 3, 't', 'ink'], [3, 3, 's', 'ink'], [4, 3, 'o', 'ac2'], [0, 4, 'o', 'ink'], [1, 4, 's', 'ac2'], [2, 4, 'q1', 'ink'], [3, 4, 'o', 'ac'], [4, 4, 'q3', 'ink'], [0, 5, 'q4', 'ac'], [1, 5, 't', 'ink'], [2, 5, 'h', 'ac2'], [3, 5, 'q2', 'ink'], [4, 5, 's', 'ac'], [0, 6, 's', 'ink'], [1, 6, 'q1', 'ac'], [2, 6, 's', 'ink'], [3, 6, 't', 'ink'], [4, 6, 'q4', 'ink']].map(a => Q(...a)).join(''))}</div>
<div class="l"><b>form school</b><h1>learn by making things</h1><p>Evening classes in wood, print and light. Twelve people, one long table.</p><button>see the spring term</button><nav><a>courses</a><a>teachers</a><a>open days</a></nav></div>`,
  do: ['A tile field on a 58px module. Each tile holds one shape: quarter circle, full circle, half circle, triangle or square.', 'Text is lowercase geometric sans, left aligned, tight.', 'The button is a square on the left and a half circle on the right, the same two shapes as the tiles.', 'Black carries most tiles; the two accents fill about a third.'],
  no: 'No outlines on shapes, no rotation, no gradients.',
});

web({
  id: 'diagonal', n: 'Diagonal', fam: 'Themed', is: 'Everything tilts to one angle and a wedge drives in',
  p: ['Clay: 1d1d1c 2a2a28 ece8de d9734c', 'Slate: 1a1e22 262c31 e8edf0 7dafd8', 'Moss: 1c1e1a 292c26 ebeee3 a9bd63', 'Red wedge: e8e2d4 f3efe4 181614 c0271b'],
  fd: 'Oswald|500;700', fb: 'Archivo Narrow|400;700', v: { r: '0px', bw: '10px', sh: 'none', sp: '12px' },
  css: `
.rot{position:absolute;left:-60px;top:-70px;width:740px;height:540px;rotate:-14deg}
.wedge{position:absolute;right:-30px;top:150px;width:0;height:0;border:solid transparent;border-width:120px 0 120px 400px;border-left-color:var(--ac);rotate:180deg}
.disc{position:absolute;left:366px;top:170px;width:200px;height:200px;border-radius:50%;background:var(--ink)}
.bar{position:absolute;background:var(--ink)}
h1{position:absolute;left:98px;top:186px;font:700 70px/.92 var(--fd);letter-spacing:-.03em;text-transform:uppercase;width:380px}
.sub{position:absolute;left:100px;top:338px;font:700 16px/1.25 var(--fb);width:250px}
.btn{position:absolute;left:392px;top:392px;white-space:nowrap;background:var(--ink);color:var(--bg);font:700 22px/1 var(--fd);padding:13px 22px 14px;text-transform:uppercase}
.btn:hover{background:var(--ac);color:var(--on)}
.top{position:absolute;left:24px;right:24px;top:16px;display:flex;gap:20px;font:700 14px/1.3 var(--fb);z-index:2}
.top b{font:700 19px/1.1 var(--fd);margin-right:auto}`,
  html: `
<div class="rot"><i class="disc"></i><i class="wedge"></i><i class="bar" style="left:0;top:448px;width:740px;height:8px"></i><i class="bar" style="left:0;top:464px;width:740px;height:30px"></i><h1>Fewer<br>meetings<br>now</h1><button class="btn">Cancel one today</button></div>
<nav class="top"><b>Gavel</b><a>How it works</a><a>For managers</a><a>Pricing</a></nav>`,
  do: ['One angle, minus 14 degrees, applied to the whole composition. Only the navigation stays level.', 'A single accent wedge points at a black disc. That tension is the hero.', 'Headline is three short stacked lines in heavy condensed capitals.', 'Thick parallel bars of two different weights anchor the bottom.'],
  no: 'No second angle, no curves besides the one disc, no texture.',
});

web({
  id: 'indexcards', n: 'Index cards', fam: 'Themed', is: 'Tabbed ruled cards for docs, FAQs and reference',
  p: ['Slate: 14181c 242a30 e7ecef 82b2d9', 'Graphite: 161718 27292b ebe9e2 dc8560', 'Moss: 151714 262a24 eaede3 a9bd6a', 'Oak drawer: 5a4a3a fbfaf4 22201c b0382a'],
  fd: 'Cousine|400;700|monospace', v: { r: '5px', bw: '1px', sh: '0 -1px 3px rgb(0 0 0/.3)', sp: '21px' },
  css: `
font:400 13px/21px var(--fd)
;.top{display:flex;gap:20px;padding:13px 26px;color:var(--ib)}.top b{margin-right:auto;font-size:15px}
.find{position:absolute;right:26px;top:48px;width:188px;height:29px;border:1px solid var(--ib);border-radius:3px;padding:3px 10px;color:var(--mb)}
h1{position:absolute;left:26px;top:46px;font:700 25px/32px var(--fd);letter-spacing:-.06em}
.c{position:absolute;left:26px;right:26px;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--sf) 86%,#fff),var(--sh);transition:translate .22s}
.c>span{position:absolute;top:-22px;height:24px;padding:3px 14px 0;background:var(--sf);border-radius:6px 6px 0 0;font-weight:700;font-size:12px;line-height:19px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--sf) 80%,#fff),0 -1px 2px rgb(0 0 0/.22);clip-path:inset(-4px -4px 2px -4px)}
.c:hover:not(.front){translate:0 -8px}
.front{top:182px;height:230px;padding:9px 20px;background:linear-gradient(var(--ac) 0 0) 0 34px/100% 1.500px no-repeat,repeating-linear-gradient(transparent 0 20px,color-mix(in srgb,var(--ink) 20%,var(--sf)) 20px 21px) 0 35px,var(--sf)}
.front h2{font-weight:700;display:flex;justify-content:space-between;margin-bottom:7px}
.front p{width:470px}
.front a{text-decoration:underline;text-underline-offset:3px;font-weight:700}
.hole{position:absolute;left:50%;bottom:30px;width:19px;height:19px;border-radius:50%;background:var(--bg);box-shadow:inset 0 2px 3px rgb(0 0 0/.45)}`,
  html: `
<nav class="top"><b>Cardinal</b><a>Docs</a><a>API</a><a>Community</a></nav><h1>Look it up</h1><div class="find">Search 212 cards</div>
<div class="c" style="top:116px;height:200px"><span style="left:18px">Accounts</span></div><div class="c" style="top:138px;height:200px"><span style="left:136px">Billing</span></div><div class="c" style="top:160px;height:200px"><span style="left:246px">Exports</span></div>
<article class="c front"><span style="left:356px">Webhooks</span><h2>What happens if my server is down?<i style="font-style:normal">W-14</i></h2><p>We try again after 1, 5 and 30 minutes, then once an hour for a day. Nothing is lost: missed events wait in <a>Deliveries</a>.</p><p>See also <a>W-09 Signatures</a>, <a>W-21 Replays</a></p><i class="hole"></i></article>`,
  do: ['Cards overlap like a file drawer. Only the tabs of the cards behind show, each one step further right.', 'Text sits on 21px ruled lines, with one accent rule under the title.', 'Hovering a card behind lifts it 8px.', 'Every card has a short code in its top right corner that other cards link to.'],
  no: 'No icons on tabs, no rounded pill tabs, no shadows pointing down.',
});

web({
  id: 'greenbar', n: 'Green bar', fam: 'Themed', is: 'Continuous computer paper for tables, reports and prices',
  p: ['Night run: 1a1b1c 252728 e6e7e2 9dc3a4 303634', 'Slate run: 171b1f 22282d e4eaee 8db8da 2c353d', 'Clay run: 1e1c1b 292725 efeae2 dd9068 38322e', 'Green bar: c9cbc7 fbfcf8 1b231d 1b231d b9dcc0'],
  fd: 'Nanum Gothic Coding|400;700|monospace', v: { r: '0px', bw: '1px', sh: '0 2px 6px rgb(0 0 0/.2)', sp: '20px' },
  css: `
font:400 13.5px/20px var(--fd)
;.sheet{position:absolute;left:24px;right:24px;top:-4px;bottom:-4px;background:repeating-linear-gradient(transparent 0 40px,var(--ac2) 40px 80px) 34px 4px/calc(100% - 68px) 100% no-repeat,var(--sf);color:var(--ink);box-shadow:var(--sh);padding:4px 48px}
.sheet::before,.sheet::after{content:"";position:absolute;top:0;bottom:0;width:34px;background:radial-gradient(circle,var(--bg) 4.500px,transparent 5px) 0 0/34px 20px;border:dashed color-mix(in srgb,var(--ink) 35%,transparent)}
.sheet::before{left:0;border-width:0 1px 0 0}.sheet::after{right:0;border-width:0 0 0 1px}
.r{display:grid;grid-template-columns:1fr 74px 92px 84px;height:20px;white-space:pre}
.r>:not(:first-child){text-align:right}
.b{font-weight:700}
h1{font:700 27px/40px var(--fd);letter-spacing:-.05em}
.top{display:flex;gap:22px;height:40px;align-items:center}.top b{margin-right:auto}
.r.k:hover{background:var(--ink);color:var(--sf)}
.go{display:flex;height:40px;align-items:center;gap:18px}
.go button{border:1px solid;padding:3px 14px;font-weight:700;background:var(--sf)}.go button:hover{background:var(--ink);color:var(--sf)}`,
  html: `
<div class="sheet"><nav class="top"><b>RUNSHEET</b><a>Features</a><a>Prices</a><a>Log in</a></nav>
<h1>Reports that print themselves</h1><p style="height:40px">Point it at a spreadsheet. Every Monday the totals arrive.</p>
<div class="r b"><span>Region</span><span>Orders</span><span>Revenue</span><span>Change</span></div><div class="r"><span>${'-'.repeat(24)}</span><span>------</span><span>---------</span><span>------</span></div>
${each([['North', '1,204', '48,160.00', '+4.1%'], ['Coast', '988', '41,496.50', '+0.8%'], ['Midlands', '1,530', '59,670.25', '-2.6%'], ['Islands', '212', '9,116.00', '+12.0%'], ['Online', '3,871', '150,969.75', '+6.4%']], r => `<div class="r k">${each(r, c => `<span>${c}</span>`)}</div>`)}
<div class="r"><span></span><span>======</span><span>==========</span><span></span></div><div class="r b"><span>Total</span><span>7,805</span><span>309,412.50</span><span>+4.3%</span></div>
<div class="go" style="margin-top:20px"><button>Run one now</button><span>Page 1 of 1</span></div></div>`,
  do: ['The page is continuous paper: 40px tinted bands, sprocket holes every 20px down both edges, a dashed tear line beside them.', 'One mono face on a strict 20px line. Rules are typed with hyphens and equals signs.', 'Numbers align right in fixed columns. Hovering a row inverts it.', 'Headings take exactly two lines of the grid so the bands never drift.'],
  no: 'No table borders, no cards, no proportional type.',
});

web({
  id: 'frontpage', n: 'Front page', fam: 'Themed', is: 'Five-column newspaper with a blackletter masthead',
  p: ['Night edition: 1b1c1d 28292a e9e7e0 d98560', 'Slate edition: 191d21 262c31 e6ebee 88b3d6', 'Newsprint: e6e6e1 dcdcd6 161616 161616', 'Salmon edition: f3d9c6 ecccb5 231a16 8d1f1a'],
  fd: 'UnifrakturMaguntia|400|serif', fb: 'Old Standard TT|400;700|serif', v: { r: '0px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
font:400 11.5px/1.34 var(--fb);padding:12px 22px
;.mast{display:grid;grid-template-columns:96px 1fr 96px;align-items:center;gap:6px;text-align:center}
.ear{border:1px solid;padding:6px 6px 5px;font-size:11.5px;line-height:1.25}
.name{font:400 50px/1 var(--fd);white-space:nowrap}
.date{display:flex;justify-content:space-between;border:solid;border-width:3px 0 1px;padding:4px 2px;margin:7px 0 10px;font-size:12px}
.date a:hover{text-decoration:underline}
.cols{display:grid;grid-template-columns:repeat(5,1fr);column-gap:21px}
.cols>*{position:relative}.cols>*+*::before{content:"";position:absolute;left:-11px;top:0;bottom:0;border-left:1px solid}
.lead{grid-column:span 3}
h1{font:700 37px/.98 var(--fb);letter-spacing:-.025em;text-align:center;margin-bottom:7px}
.deck{text-align:center;font-size:14.5px;line-height:1.25;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid}
.two{columns:2;column-gap:20px;text-align:justify;hyphens:auto;height:108px;overflow:hidden}
.two::first-letter{font:700 41px/31px var(--fb);float:left;padding:3px 5px 0 0;color:var(--at)}
h2{font:700 16.5px/1.08 var(--fb);margin-bottom:5px}
h2+p{text-align:justify;hyphens:auto}
.cut{height:78px;margin-bottom:8px;border:1px solid;background:radial-gradient(circle,var(--ink) 30%,transparent 34%) 0 0/4px 4px,radial-gradient(circle at 30% 120%,var(--ink) 40%,transparent 41%),linear-gradient(var(--sf),var(--sf))}
.box{border:3px double;padding:9px 8px;text-align:center;margin-top:9px}
.box button{border:1px solid;padding:4px 10px;margin-top:6px;font-weight:700}.box button:hover{background:var(--ac);color:var(--on)}
.sep{border-top:1px solid;margin:8px 0}`,
  html: `
<header class="mast"><div class="ear">Free to read, paid for by readers</div><div class="name">The Slow Letter</div><div class="ear">Out every Sunday before breakfast</div></header>
<nav class="date"><span>No. 118</span><a>Essays</a><a>Interviews</a><a>Letters</a><a>Archive</a><span>Sunday 9 March</span></nav>
<main class="cols"><article class="lead"><h1>Nobody misses the open-plan office</h1><p class="deck">We asked four hundred people where they do their best thinking. Not one said their desk.</p><p class="two" lang="en">For twenty years the answer to every workplace question was fewer walls. Companies took out the doors, then the partitions, then the phones. The people we spoke to describe the same day: a morning of being looked at, an afternoon of catching up, and the real work after supper, at a kitchen table, with the door shut.</p></article>
<article><div class="cut"></div><h2>Why paper calendars came back</h2><p lang="en">Sales have doubled in five years. The reason is simpler than nostalgia: they never ring.</p></article>
<article><h2>In praise of the short email</h2><p lang="en">Three lines is plenty. The fourth is where you apologise for the first three.</p><div class="box">Get the next one<br><button>Subscribe</button></div></article></main>`,
  do: ['Five equal columns with hairline rules between them. The lead story spans three.', 'Only the masthead is blackletter. Headlines are the bold cut of the body serif, centred over justified text.', 'A thick and thin rule pair sits under the masthead and holds the navigation.', 'Pictures are black dot screens. Calls to action sit in a double-ruled box, like a notice.'],
  no: 'No cards, no buttons that look like web buttons, no text larger than the masthead.',
});

}

/* Signs and transport */
{
const flap = (t, n, c = '') => `<span class="w ${c}">${each([...t.padEnd(n)], c => `<i>${c === ' ' ? '' : c}</i>`)}</span>`;
web({
  id: 'splitflap', n: 'Split-flap', fam: 'Signs', is: 'Live list on a mechanical flap board, for launches, queues or schedules',
  p: ['Charcoal: 1d1e1f 2c2d2f f3f1ea f2b632', 'Daylight: d9dad6 fbfbf8 1a1c1b c8371f', 'Olive: 23261c 34382a eef0de d8e04a', 'Oxblood: 2a1517 3f2023 f7e9e4 ff9d7a'],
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
  id: 'nightline', n: 'Phosphor', fam: 'Retro computer', is: 'Dial-up style message board on one phosphor colour',
  p: ['Amber tube: 170f04 241805 ffbf5e ffe2ad', 'Paper white: e9ebe6 ffffff 20241f 20241f', 'Pine: 071410 0d211a a5e8c0 eafff2', 'Rose tube: 1b0b10 2a1219 ff9fb2 ffe3e8'],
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
  id: 'cobble', n: 'Voxel', fam: 'Games', is: 'Bevelled block slabs with a hotbar for navigation',
  p: ['Stone: 2b2c2c 4a4b4b f4f4f1 7fb24a a9744a', 'Sandstone: d8cda8 f1e9cd 2f2a1c a8521f 7d8a4a', 'Deep slate: 1e2024 34373d eceef2 58c4b0 8d7a66', 'Nether brick: 261517 43262a f7e8e2 f0852d 8a4a3f'],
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
  id: 'tearoff', n: 'Tear-off', fam: 'Print', is: 'Ticket with a perforated stub, for bookings, events or orders',
  p: ['Carbon copy: d5d9d6 fbfbf9 16211d d3412b', 'Navy desk: 1f2937 f4f2ea 1b2430 e2a33a f4f2ea', 'Tarmac: 9a9c9b ffffff 141414 141414 f2d13a', 'Sage: a9b8a4 fcfdf8 1d2a1f 2f6a45'],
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
  id: 'receipt', n: 'Receipt', fam: 'Shop', is: 'Thermal paper roll that itemises a plan, bill or summary',
  p: ['Counter: 2f5d50 fdfdfa 1e2220 2f5d50', 'Kraft: b99a6b fffdf6 2a2118 a03a1e', 'Slate counter: 3c4146 f7f8f8 1c1f22 1c1f22', 'Plum: 5a3346 fffafa 2b1721 b3345f'],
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
  id: 'linemap', n: 'Line map', fam: 'Signs', is: 'Thick route lines carry the navigation and the steps',
  p: ['Two lines: f0f1ef ffffff 16181a d6322c 16181a', 'Harbour: 16232b 20313b eef4f3 f3c13a 6fb7ad', 'Clay line: e6e3dc fbfaf7 27211c a4502f 7a8b6f', 'Mint: e3efe8 fafffc 12251c 0f7a52 12251c'],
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
  id: 'wayfinding', n: 'Wayfinding', fam: 'Signs', is: 'Flat sign panels and heavy arrows, good for help pages and menus',
  p: ['Signal yellow: f4c51c f4c51c 1a1a18 1a1a18', 'White panel: f2f3f1 f2f3f1 17191a d8261c', 'Night panel: 17191a 17191a f5f5f0 f6d64b', 'Heath green: 1f4a38 1f4a38 f3f0df f3f0df'],
  fd: 'Overpass|600;800', v: { r: '0px', bw: '6px', sh: 'none', sp: '12px' },
  css: `
--panel:var(--ink);--pt:var(--bg);font-weight:600
;.strip{display:flex;height:46px;align-items:center;padding:0 22px;gap:24px;background:var(--panel);color:var(--pt);font-size:14px}
.strip b{font:800 19px/1 var(--fd);margin-right:auto;letter-spacing:-.02em}
.big{display:grid;grid-template-columns:150px 1fr;height:188px;align-items:center;padding-left:22px}
.gate{width:126px;height:126px;background:var(--panel);color:var(--pt);font:800 96px/134px var(--fd);text-align:center;letter-spacing:-.05em}
h1{font:800 42px/1 var(--fd);letter-spacing:-.03em}
.big p{font-size:16px;margin-top:8px}
.rows{border-top:var(--bw) solid var(--panel)}
.dir{display:grid;grid-template-columns:52px 1fr auto;align-items:center;height:50px;padding:0 22px;border-bottom:2px solid var(--panel);font:600 21px/1 var(--fd);letter-spacing:-.01em}
.dir svg{transition:transform .2s}
.dir:hover{background:var(--panel);color:var(--pt)}
.dir:hover svg{transform:translateX(4px)}
.dir small{font:600 14px/1 var(--fb)}`,
  html: (() => { const ar = r => `<svg width="30" height="30" viewBox="0 0 30 30" style="rotate:${r}deg"><path d="M2 12.500h16L10.500 5H17l10 10-10 10h-6.500L18 17.500H2z" fill="currentColor"/></svg>`; return `
<nav class="strip"><b>Help desk</b><a>Guides</a><a>Billing</a><a>Status</a><a>Contact</a></nav>
<section class="big"><div class="gate">?</div><div><h1>Tell us where you got stuck</h1><p>Most answers are one page away.</p></div></section>
<div class="rows"><a class="dir">${ar(-45)}Set up your account<small>6 guides</small></a><a class="dir">${ar(0)}Invite your team<small>4 guides</small></a><a class="dir">${ar(90)}Get a refund<small>1 form</small></a></div>`; })(),
  do: ['Two flat values only: panel and ground. Hovering a row swaps them.', 'Arrows are heavy, cut at 45 degrees, and always sit before the words they apply to.', 'One big character in a square says where you are. Everything else says where to go.', 'Rows are full width with a 2px rule and a count on the right.'],
  no: 'No icons besides arrows, no buttons with outlines, no third colour.',
});

web({
  id: 'signpost', n: 'Signpost', fam: 'Signs', is: 'Enamel panels with an inset keyline, mounted on posts',
  p: ['Forest sign: dfe3e0 1c5b41 f7faf6 f2b93b', 'Brown heritage: e6dfd4 5d3a22 fdf7ee f0c060', 'Works orange: d9dadb 1d1d1d fafafa f28a1a', 'Night drive: 14181b 224b46 f0f6f3 f3d25c'],
  fd: 'Overpass|600;800;900', v: { r: '12px', bw: '3px', sh: 'none', sp: '10px' },
  css: `
.post{position:absolute;top:120px;bottom:0;width:9px;background:color-mix(in srgb,var(--bg) 60%,#555);box-shadow:inset -3px 0 0 rgb(0 0 0/.2)}
.top{display:flex;gap:18px;padding:16px 24px;font:600 13px/1.3 var(--fd)}
.top b{font:900 18px/1.1 var(--fd);margin-right:auto}
.sign{position:absolute;background:var(--sf);color:var(--ink);border-radius:var(--r);padding:18px 20px;box-shadow:inset 0 0 0 4px var(--sf),inset 0 0 0 6.500px var(--ink)}
.a{left:24px;top:86px;width:350px;height:186px}
.b{left:388px;top:86px;width:188px;height:186px;display:flex;flex-direction:column}
h1{font:800 32px/1.04 var(--fd);letter-spacing:-.025em;margin-top:6px}
.a p{font:600 14px/1.35 var(--fd);margin-top:10px;width:250px}
.exit{position:absolute;right:-1px;top:-28px;background:var(--sf);border-radius:8px;padding:9px 14px 7px;font:800 14px/1 var(--fd);box-shadow:inset 0 0 0 3px var(--sf),inset 0 0 0 5px var(--ink)}
.shield{width:54px;height:54px}
.b h2{font:800 24px/1.05 var(--fd);margin:8px 0 2px}
.b span{font:600 14px/1.3 var(--fd)}
.go{position:absolute;left:24px;top:288px;width:350px;text-align:center;background:var(--ac);color:var(--on);font:800 17px/1 var(--fd);padding:15px 26px 12px;border-radius:8px;box-shadow:inset 0 0 0 3px var(--ac),inset 0 0 0 5px var(--on)}
.go:hover{filter:brightness(1.08)}`,
  html: `
${each([64, 325, 422, 533], x => `<i class="post" style="left:${x}px"></i>`)}<nav class="top"><b>Milepost</b><a>Features</a><a>Pricing</a><a>Support</a></nav>
<section class="sign a"><span class="exit">New</span><h1>Goals you can read from across the room</h1><p>Put up one number. Take it down when you get there.</p></section>
<section class="sign b">${svg(54, 54, '<path d="M4 8c8 3 16 1 23-5 7 6 15 8 23 5 1 8 0 11 1 18 1 14-11 20-24 26C14 46 2 40 3 26c1-7 0-10 1-18z" fill="var(--ink)"/><text x="27" y="36" font-size="21" font-weight="900" text-anchor="middle" fill="var(--sf)" font-family="Overpass">49</text>', 'class="shield"')}<h2>Team plan</h2><span>$49 a month,<br>up to 20 people</span></section>
<button class="go">Put up your first goal</button>`,
  do: ['Panels are road signs: a solid field, a 12px corner and a thin keyline set 4px in from the edge.', 'Panels stand on two grey posts that run off the bottom of the page. A small tab clips to the upper right corner.', 'One fact per panel, set large and tight in highway type.', 'The single action is the one panel in the warning colour, mounted below the main one.'],
  no: 'No drop shadows on signs. Depth comes from the posts.',
});
}

/* Websites: developer */
{
web({
  id: 'splitdiff', n: 'Split diff', fam: 'Developer', is: 'A two-sided diff fills the page, the pitch sits in its gutter',
  p: ['Clay and sky: 1e1f21 282a2d eae8e2 d98a66 78a9cf', 'Fern: 1c1f1d 262b28 e8ece8 d08d72 8fbf96', 'Plum: 201e22 2a272d ece8ee d6a35c a892cc', 'Light: f1f1ee ffffff 1d1e1f a8452a 1f6391'],
  fd: 'Host Grotesk|400;500;600', fm: 'JetBrains Mono|400|monospace', v: { r: '0px', rb: '7px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.top{display:flex;align-items:center;gap:20px;height:50px;padding:0 24px;font-size:13px;color:var(--mut)}.top b{font-weight:600;color:var(--ink);font-size:15px;margin-right:auto}.top button{color:var(--ink);font-weight:500}
h1{padding:16px 24px 0;font:500 34px/1.05 var(--fd);letter-spacing:-.045em}
.sub{padding:9px 24px 0;color:var(--mut);font-size:14px;display:flex;justify-content:space-between;align-items:center}
.sub button{background:var(--ink);color:var(--bg);font-weight:600;font-size:13px;padding:9px 15px;border-radius:var(--rb);margin-top:-16px}.sub button:hover{background:var(--ac2);color:var(--on2)}
.d{position:absolute;left:0;right:0;bottom:0;height:224px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));background:var(--sf);font:400 11.5px/22px var(--fm)}
.d>div{padding-top:11px;border-top:1px solid var(--ln)}.d>div+div{border-left:1px solid var(--ln)}
.d p{white-space:pre;overflow:hidden;height:22px}
.d p::before{content:attr(data-n);display:inline-block;width:42px;text-align:right;padding-right:14px;color:var(--mut)}
.d .m{background:color-mix(in srgb,var(--ac) 17%,var(--sf))}.d .a{background:color-mix(in srgb,var(--ac2) 17%,var(--sf))}
.d u{text-decoration:none;background:color-mix(in srgb,var(--ac) 42%,var(--sf));border-radius:3px}.d .a u{background:color-mix(in srgb,var(--ac2) 42%,var(--sf))}
.d .v{background:repeating-linear-gradient(-45deg,transparent 0 5px,var(--ln) 5px 6px)}`,
  html: `
<nav class="top"><b>Sidelong</b><a>Product</a><a>Docs</a><a>Pricing</a><button>Sign in</button></nav>
<h1>Review the change, not the file</h1><div class="sub">Moves, renames and reformatting fold away on their own.<button>Connect a repo</button></div>
<section class="d"><div><p data-n="41">export function total(cart) {</p><p class="m" data-n="42">  let sum <u>= 0</u></p><p class="m" data-n="43">  <u>for (const i of cart)</u></p><p class="m" data-n="44">    sum += i.price * i.qty</p><p class="m" data-n="45">  return sum</p><p data-n="46">}</p><p data-n=""> </p><p data-n="48">export const tax = 0.2</p><p class="v"> </p></div>
<div><p data-n="41">export function total(cart) {</p><p class="a" data-n="42">  return cart.reduce(</p><p class="a" data-n="43">    (t, i) => <u>t + i.price * i.qty</u></p><p class="a" data-n="44">    0)</p><p class="v"> </p><p data-n="45">}</p><p data-n=""> </p><p data-n="47">export const tax = 0.2</p><p class="a" data-n="48">export const <u>free = 60</u></p></div></section>`,
  do: ['The diff runs edge to edge along the bottom and is the only panel.', 'Removed and added lines tint the full row at 17%. The changed words inside go to 42%.', 'Rows that exist on one side only are filled with thin diagonal hatching on the other.'],
  no: 'No fake window frame around the code, no red and green.',
});

web({
  id: 'crossmarks', n: 'Cross marks', fam: 'Developer', is: 'Hairline cells with small plus marks where the lines meet',
  p: ['Steel: 1a1c1f 212429 e9ebee 8fb6d9', 'Clay: 1d1b1a 262321 f0ebe5 dd8a63', 'Moss: 1a1d1a 222622 eaeeea a3bf7f', 'Light: f4f5f5 ffffff 17191b 245f94'],
  fd: 'Funnel Display|400;500;600', fb: 'Funnel Sans|400;500', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '12px' },
  css: `
.g{position:absolute;inset:0 30px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:54px 176px 1fr;border:solid var(--ln);border-width:0 1px}
.g>*{border-bottom:1px solid var(--ln);position:relative}
.g>.c{border-bottom:0;padding:18px;display:flex;flex-direction:column}.g>.c+.c{border-left:1px solid var(--ln)}
.top{grid-column:1/-1;display:flex;align-items:center;gap:20px;padding:0 18px;color:var(--mut)}.top b{font:600 16px/1 var(--fd);color:var(--ink);margin-right:auto}
.hero{grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr;align-items:end;padding:0 0 18px 18px}
h1{font:500 38px/1 var(--fd);letter-spacing:-.04em}
.hero button{justify-self:end;margin-right:18px;background:var(--ac);color:var(--on);font-weight:500;padding:12px 18px}
.hero button:hover{filter:brightness(1.1)}
.x::after,.x::before{content:"";position:absolute;width:11px;height:11px;bottom:-6px;background:linear-gradient(var(--ink),var(--ink)) 50%/11px 1px no-repeat,linear-gradient(var(--ink),var(--ink)) 50%/1px 11px no-repeat}
.x::before{left:-6px}.x::after{right:-6px}
.i{position:absolute;bottom:-6px;width:11px;height:11px;background:linear-gradient(var(--ink),var(--ink)) 50%/11px 1px no-repeat,linear-gradient(var(--ink),var(--ink)) 50%/1px 11px no-repeat}
.c svg{color:var(--ac);margin-bottom:auto}
h2{font:500 15px/1.2 var(--fd);margin-bottom:3px}.c p{color:var(--mut);font-size:12.5px;line-height:1.4}
.c{transition:background .2s}.c:hover{background:var(--sf)}`,
  html: `
<div class="g"><nav class="top x"><b>Lattice</b><a>Compute</a><a>Storage</a><a>Docs</a><a>Pricing</a></nav>
<header class="hero x"><h1>Servers that sit<br>near your users</h1><button>Deploy a server</button><i class="i" style="left:calc(33.33% - 6px)"></i><i class="i" style="left:calc(66.66% - 6px)"></i></header>
<div class="c">${svg(64, 44, `<path d="M1 43V29h14v14zM17 43V15h14v28zM33 43V1h14v42zM49 43V22h14v21z" fill="none" stroke="currentColor"/>`)}<h2>Grows by itself</h2><p>Adds machines at 70% load and drops them after.</p></div>
<div class="c">${svg(64, 44, `<path d="M1 22h18M45 22h18M32 1v10M32 33v10M19 11h26v22H19z" fill="none" stroke="currentColor"/><path d="M27 18h10v8H27z" fill="currentColor"/>`)}<h2>Private by default</h2><p>No public address until you ask for one.</p></div>
<div class="c">${svg(64, 44, `<circle cx="22" cy="22" r="21" fill="none" stroke="currentColor"/><path d="M1 22h42M22 1c-14 12-14 30 0 42M22 1c14 12 14 30 0 42M48 8h15M50 22h13M48 36h15" fill="none" stroke="currentColor"/>`)}<h2>34 cities</h2><p>Pick one or let traffic decide.</p></div></div>`,
  do: ['One 1px grid holds the whole page, inset 30px from the sides.', 'An 11px plus mark sits on each junction, drawn in the text colour so it reads brighter than the lines.', 'Drawings are 1px outlines with at most one filled shape.'],
  no: 'No dotted backgrounds, no rounded cards inside the cells.',
});

web({
  id: 'docsrail', n: 'Docs rail', fam: 'Developer', is: 'Documentation with a sliding marker on the page outline',
  p: ['Sky: 1c1e20 26292c e8eaec 7db4de', 'Rust: 1f1d1b 2a2725 eee9e3 d98d63', 'Mint: 1a1e1d 242a28 e7eeeb 7dc0a4', 'Light: ffffff f1f3f4 1b1d1f 1d6296'],
  fd: 'Wix Madefor Text|400;500;600;700', fm: 'Spline Sans Mono|400|monospace', v: { r: '8px', rb: '6px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
.top{height:48px;display:flex;align-items:center;gap:16px;padding:0 22px;border-bottom:1px solid var(--ln);font-size:12.5px}.top b{font-weight:700;font-size:14px}
.find{margin-left:auto;width:186px;height:29px;display:flex;align-items:center;gap:8px;padding:0 9px;background:var(--sf);border-radius:var(--rb);color:var(--mut)}.find kbd{margin-left:auto;font:400 11px/1 var(--fm)}
.nav{position:absolute;left:22px;top:66px;width:118px;font-size:12.5px;line-height:26px;color:var(--mut)}
.nav h2{font-weight:700;color:var(--ink);font-size:12.5px}.nav h2+a{margin-top:0}.nav a{display:block}.nav h2:not(:first-child){margin-top:10px}
.nav .on{color:var(--at);font-weight:600}.nav a:hover{color:var(--ink)}
article{position:absolute;left:162px;top:68px;width:300px}
h1{font:600 27px/1.1 var(--fd);letter-spacing:-.035em;margin-bottom:8px}
article p{font-size:13.5px;line-height:1.6}
code{font:400 12px/1 var(--fm);background:var(--sf);padding:2px 5px;border-radius:4px}
pre{font:400 12px/20px var(--fm);background:var(--sf);border-radius:var(--r);padding:12px 14px;margin:12px 0 14px;position:relative}
pre em{font-style:normal;color:var(--at)}pre button{position:absolute;right:8px;top:8px;padding:5px;color:var(--mut)}pre button:hover{color:var(--ink)}
h3{font-weight:700;font-size:15px;margin-bottom:3px}
.out{position:absolute;right:22px;top:72px;width:94px;font-size:12px;line-height:26px;color:var(--mut);border-left:2px solid var(--ln);padding-left:12px}
.out::before{content:"";position:absolute;left:-2px;top:30px;width:2px;height:48px;background:var(--ac)}.out a{display:block}.out a:nth-child(2),.out a:nth-child(3){color:var(--ink)}`,
  html: `
<header class="top"><b>Ferry</b><a>Guides</a><a>Reference</a><div class="find">${ic('M7 2.500a4.500 4.500 0 1 0 .1 0M10.500 10.500L14 14', 13)}Search<kbd>/</kbd></div></header>
<nav class="nav"><h2>Start</h2><a>Install</a><a class="on">First queue</a><a>Concepts</a><h2>Running it</h2><a>Retries</a><a>Schedules</a><a>Rate limits</a><a>Dashboard</a></nav>
<article><h1>Your first queue</h1><p>A queue holds work until a worker is free. Name it, give it a function, and push to it from anywhere.</p>
<pre><em>const</em> emails = queue(<em>'emails'</em>, send)
<em>await</em> emails.push({ to: user.id })<button>${ic('M5.500 5.500h8v8h-8zM10.500 5.500v-3h-8v8h3', 14, 1.3)}</button></pre>
<h3>When something fails</h3><p>Ferry tries again after 10 seconds, then backs off. Change that with <code>retry</code>.</p></article>
<nav class="out"><a>Overview</a><a>Make one</a><a>When it fails</a><a>Limits</a><a>Next</a></nav>`,
  do: ['Three plain columns: 118px nav, 300px text, 94px outline. Only code has a background.', 'A 2px track runs beside the outline. The accent segment is as long as the sections in view.', 'Headings are heavier, not larger, below the page title.'],
  no: 'No callout boxes, no icons in the navigation.',
});

web({
  id: 'apisplit', n: 'Request and reply', fam: 'Developer', is: 'API reference with parameters on the left, a live call on the right',
  p: ['Sage: 1d1f1e 272a28 ebeee9 93bfa0 d9a066', 'Sky: 1b1e21 252a2e e8ecef 82b3db d99a78', 'Sand: 201e1a 2b2823 f0ece2 d2b06c 85a9bd', 'Light: f5f6f4 ffffff 1b1d1c 23694a 9c4f16'],
  fd: 'Atkinson Hyperlegible Next|400;500;700', fm: 'Atkinson Hyperlegible Mono|400;500|monospace', v: { r: '10px', rb: '6px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.l{position:absolute;left:28px;top:24px;width:256px}
.ep{display:flex;align-items:center;gap:9px;font:500 13px/1 var(--fm);margin-bottom:14px}.ep i{font-style:normal;background:var(--ac);color:var(--on);padding:5px 7px;border-radius:5px}
h1{font:700 27px/1.05 var(--fd);letter-spacing:-.03em;margin-bottom:7px}
.l>p{color:var(--mut);font-size:13.5px;margin-bottom:12px}
.f{padding:10px 0;border-top:1px solid var(--ln);display:grid;grid-template-columns:auto 1fr auto;gap:2px 9px;align-items:baseline}
.f b{font:500 13px/1.3 var(--fm)}.f span{color:var(--mut);font-size:12.5px}.f em{font-style:normal;font-size:12.5px;color:var(--ac2)}
.f p{grid-column:1/-1;color:var(--mut);font-size:12.5px;line-height:1.4}
.r{position:absolute;left:312px;right:0;top:0;bottom:0;background:var(--sf);font:400 12px/20px var(--fm)}
.tabs{display:flex;gap:18px;padding:0 22px;height:44px;align-items:center;border-bottom:1px solid var(--ln);font:500 12.5px/44px var(--fd);color:var(--mut)}.tabs .on{color:var(--ink);box-shadow:inset 0 -2px var(--ac)}.tabs button{margin-left:auto;background:var(--ink);color:var(--sf);border-radius:var(--rb);padding:0 13px;line-height:26px;font-weight:700}.tabs button:hover{background:var(--ac);color:var(--on)}
pre{font:inherit;padding:14px 22px;white-space:pre-wrap}pre em{font-style:normal;color:var(--at)}pre u{text-decoration:none;color:var(--ac2)}
.st{display:flex;justify-content:space-between;padding:0 22px;border-top:1px solid var(--ln);height:36px;align-items:center;color:var(--mut)}.st b{font-weight:500;color:var(--at)}`,
  html: `
<section class="l"><p class="ep"><i>POST</i>/v1/invoices</p><h1>Create an invoice</h1><p>Drafts stay hidden from the customer until you send them.</p>
<div class="f"><b>customer</b><span>string</span><em>required</em><p>Who pays. Starts with cus_.</p></div><div class="f"><b>due_in</b><span>days</span><em></em><p>Defaults to 30. Use 0 for due today.</p></div><div class="f"><b>lines</b><span>array</span><em>required</em><p>At least one item with an amount.</p></div></section>
<section class="r"><nav class="tabs"><a class="on">Curl</a><a>Node</a><a>Python</a><button>Run</button></nav>
<pre>curl api.tally.dev/v1/invoices \\
  -d customer=<em>cus_9rk2</em> \\
  -d due_in=<u>14</u></pre><p class="st"><b>201 Created</b>84 ms</p><pre>{
  "id": <em>"inv_4471"</em>,
  "status": <em>"draft"</em>,
  "total": <u>12800</u>,
  "due": <em>"2027-01-09"</em>
}</pre></section>`,
  do: ['The right half is one flat surface from edge to edge, with request and reply split by a single status row.', 'Strings take the first accent and numbers the second. Nothing else is coloured.', 'Parameters are separated by hairlines, with the type and “required” as words.'],
  no: 'No rainbow syntax colours, no pill for every label.',
});

web({
  id: 'spine', n: 'Changelog spine', fam: 'Developer', is: 'Release notes hung on a thick line that changes weight',
  p: ['Ochre: 1e1d1b 292724 efebe2 dba75a', 'Blue: 1a1d21 24292e e8ebef 82aede', 'Rose: 201c1e 2b2628 f0eaec dc8f9d', 'Light: f6f5f2 ffffff 1f1d1a 8f5a0e'],
  fd: 'Bricolage Grotesque|400;500;700', fb: 'Bricolage Grotesque|400;500;700', v: { r: '6px', rb: '99px', bw: '10px', sh: 'none', sp: '10px' },
  css: `
h1{position:absolute;left:28px;top:22px;font:700 60px/.86 var(--fd);letter-spacing:-.065em}
.meta{position:absolute;left:28px;bottom:26px;width:130px;color:var(--mut);font-size:13px}.meta button{display:block;color:var(--ink);font-weight:500;border-bottom:2px solid var(--ac);margin-top:9px;padding-bottom:2px}
.sp{position:absolute;left:300px;top:0;bottom:0}.sp i{position:absolute;left:-5px;width:10px;background:var(--ln)}.sp .n{background:var(--ac);width:22px;left:-11px}.sp .t{width:4px;left:-2px}
.e{position:absolute;left:334px;right:28px}.e h2{font:700 19px/1.15 var(--fd);letter-spacing:-.025em;margin-bottom:4px}
.e p{color:var(--mut);font-size:13px}.e li{padding-left:15px;position:relative;font-size:13px;line-height:1.6}.e li::before{content:"";position:absolute;left:0;top:9px;width:7px;height:2px;background:var(--ac)}
.d{position:absolute;right:320px;text-align:right;font-weight:500;white-space:nowrap}.d span{display:block;color:var(--mut);font-weight:400}`,
  html: `
<h1>What<br>changed</h1><div class="meta">Every Tuesday, since 2019.<button>Get it by email</button></div>
<div class="sp"><i style="top:0;height:28px" class="t"></i><i class="n" style="top:28px;height:120px"></i><i style="top:154px;height:92px"></i><i class="t" style="top:252px;height:44px"></i><i style="top:302px;height:88px"></i></div>
<p class="d" style="top:28px">4.2<span>Today</span></p><section class="e" style="top:26px"><h2>Undo works everywhere</h2><ul><li>Reverses settings, not only text</li><li>Goes back 30 days</li><li>Shows who changed what</li></ul></section>
<p class="d" style="top:154px">4.1<span>16 Dec</span></p><section class="e" style="top:152px"><h2>Faster search</h2><p>Results in 40 ms on projects with a million rows. It also forgives typos now.</p></section>
<p class="d" style="top:252px">4.0.3<span>9 Dec</span></p><section class="e" style="top:252px"><p>Fixed pasted tables losing their first row.</p></section>
<p class="d" style="top:302px">4.0<span>2 Dec</span></p><section class="e" style="top:300px"><h2>Shared drafts</h2><p>Send a link before you publish. Comments stay with the draft.</p></section>`,
  do: ['A vertical spine carries the size of each release: 22px for new, 10px for a feature, 4px for a fix.', 'Version and date hang to the left of the spine, right aligned. Notes hang to the right.', 'Segments have a 6px gap and square ends.'],
  no: 'No dots on a line, no tags for “new” or “improved”.',
});

web({
  id: 'uptime', n: 'Ninety bars', fam: 'Developer', is: 'Status page where every service is a row of thin day bars',
  p: ['Moss and clay: 1c1e1b 272a26 ebede6 9dba7e d9825c', 'Sky and ochre: 1a1e22 252a2f e8ecef 7fb0d6 d9a555', 'Grey and rose: 1e1e1f 29292b ebeaea a9adb3 db7f86', 'Light: f6f7f4 ffffff 1a1c19 3c6b2a b5451d'],
  fd: 'Reddit Sans|400;500;700', v: { r: '2px', rb: '8px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
padding:22px 30px;
.top{display:flex;font-size:13px;color:var(--mut);gap:18px}.top b{font-weight:700;color:var(--ink);margin-right:auto;font-size:14px}
h1{font:700 32px/1.05 var(--fd);letter-spacing:-.04em;margin:24px 0 4px}h1+p{color:var(--mut);margin-bottom:20px;font-size:14px}
.row{padding-bottom:15px}
.row p{display:flex;justify-content:space-between;font-weight:500;margin-bottom:7px}.row p span{font-weight:400;color:var(--mut)}
.bars{display:flex;gap:3px;height:27px;align-items:flex-end}
.bars i{flex:1;height:100%;border-radius:var(--r);background:var(--ac);transition:height .15s}
.bars i.d{background:linear-gradient(var(--ac2) var(--k),var(--ac) var(--k))}
.bars i.o{background:var(--ln)}
.bars:hover i{height:70%}.bars i:hover{height:100%!important}
.ft{position:absolute;left:30px;right:30px;bottom:20px;display:flex;justify-content:space-between;color:var(--mut);font-size:12.5px}`,
  html: `
<nav class="top"><b>Harbour status</b><a>History</a><a>Subscribe</a></nav><h1>Everything is running</h1><p>Last problem was 11 days ago and lasted 8 minutes.</p>
${each([['API', '99.98%', { 61: 40, 78: 18 }, 0], ['Dashboard', '100%', {}, 0], ['Webhooks', '99.91%', { 20: 65, 21: 30, 78: 25 }, 0]], ([n, u, d]) => `<div class="row"><p>${n}<span>${u}</span></p><div class="bars">${rep(90, i => d[i] ? `<i class="d" style="--k:${d[i]}%"></i>` : '<i></i>')}</div></div>`)}
<p class="ft">90 days ago<span>Today</span></p>`,
  do: ['Ninety bars per service, one per day, 3px apart and spanning the full width.', 'A bad day fills from the top with the second accent in proportion to the minutes lost.', 'The state of things is said in one sentence as the headline.'],
  no: 'No status dots, no green tick banner, no card per service.',
});

web({
  id: 'oneline', n: 'One big line', fam: 'Developer', is: 'The install command is the headline',
  p: ['Amber: 1f1e1c 2a2826 efece5 dfa95c', 'Lilac grey: 1e1e22 29292f ecebf0 a9a5d6', 'Aqua: 1a1f20 242b2c e6eded 77bcc4', 'Light: f0f1ef ffffff 1c1d1c 86530a'],
  fd: 'Geist Mono|300;400;500|monospace', fb: 'Geist|400;500', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:20px 30px;color:var(--mut)}.top b{font-weight:500;color:var(--ink);margin-right:auto;font-size:14px}
.cmd{position:absolute;left:30px;top:94px;font:300 57px/62px var(--fd);letter-spacing:-.075em;white-space:pre}
.cmd span{color:var(--mut)}.cmd i{display:inline-block;width:27px;height:49px;background:var(--ac);vertical-align:-8px;margin-left:8px;animation:bk 1.1s steps(1) infinite}
.sub{position:absolute;left:30px;top:234px;font-size:15px;width:330px;color:var(--mut)}
.copy{position:absolute;right:30px;top:236px;width:96px;height:44px;border:2px solid var(--ink);display:grid;place-items:center;font-weight:500;font-size:14px}.copy:hover{background:var(--ink);color:var(--bg)}
.os{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);border-top:2px solid var(--ln)}
.os a{padding:15px 0 17px 30px;color:var(--mut);position:relative}.os a+a{padding-left:16px}.os a.on{color:var(--ink)}.os a.on::before{content:"";position:absolute;left:0;right:0;top:-2px;height:2px;background:var(--ac)}.os b{display:block;font:400 13px/1.5 var(--fd)}
.os a:hover{color:var(--ink)}
@keyframes bk{50%{opacity:0}}`,
  html: `
<nav class="top"><b>Kiln</b><a>Docs</a><a>Source</a><a>4.1.0</a></nav>
<h1 class="cmd"><span>$</span> brew install
  kiln<i></i></h1><p class="sub">Builds your site in under a second. One file, no config, works offline.</p><button class="copy">Copy</button>
<nav class="os"><a class="on">macOS<b>brew</b></a><a>Linux<b>curl</b></a><a>Windows<b>winget</b></a><a>From source<b>make</b></a></nav>`,
  do: ['The command is set at 57px in a light mono. There is no other headline.', 'The caret is the largest patch of accent on the page.', 'Platforms share one 2px rule, and the chosen one colours its part of it.'],
  no: 'No terminal window drawing, no syntax colours.',
});

web({
  id: 'schema', n: 'Table links', fam: 'Developer', is: 'Database tables joined by right-angled lines',
  p: ['Teal: 1a1e1e 252b2b e7edec 6fbab0 d9a15f', 'Clay: 1f1d1c 2b2826 efeae5 dd8961 82aac6', 'Grey blue: 1c1e22 272a30 e9ebef 90addb c9a86a', 'Light: eceeed ffffff 1a1d1d 17675c 9a5412'],
  fd: 'Sora|400;500;600', fb: 'Sora|400;500', fm: 'DM Mono|400;500|monospace', v: { r: '7px', rb: '7px', bw: '1.5px', sh: '0 1px 0 rgb(0 0 0/.3)', sp: '6px' },
  css: `
.top{position:absolute;left:26px;right:26px;top:18px;display:flex;gap:18px;font-size:12.5px;color:var(--mut)}.top b{font-weight:600;font-size:14px;color:var(--ink);margin-right:auto}
h1{position:absolute;left:26px;top:214px;width:176px;font:500 24px/1.15 var(--fd);letter-spacing:-.045em}
.go{position:absolute;left:26px;bottom:28px;background:var(--ac);color:var(--on);font-weight:600;font-size:12.5px;padding:10px 15px;border-radius:var(--rb)}.go:hover{filter:brightness(1.1)}
svg.w{position:absolute;inset:0;color:var(--mut)}
.t{position:absolute;width:148px;background:var(--sf);border-radius:var(--r);font:400 11.5px/25px var(--fm);box-shadow:var(--sh)}
.t h2{font:600 12px/29px var(--fd);padding:0 11px;border-bottom:1px solid var(--ln)}
.t p{display:flex;justify-content:space-between;padding:0 11px}.t p span{color:var(--mut)}.t p.k{color:var(--at)}.t p.f{color:var(--ac2)}
.t p:hover{background:var(--ln)}.t p:last-child{border-radius:0 0 7px 7px}`,
  html: (() => { const T = (x, y, n, r) => `<div class="t" style="left:${x}px;top:${y}px"><h2>${n}</h2>${each(r, ([a, b, c]) => `<p class="${c || ''}">${a}<span>${b}</span></p>`)}</div>`; return `
<nav class="top"><b>Rowhouse</b><a>Docs</a><a>Pricing</a><a>Sign in</a></nav>
<svg class="w" width="600" height="390" viewBox="0 0 600 390" fill="none" stroke="currentColor" stroke-width="1.500"><path d="M174 104H212V160H250M398 135H500V212M398 185H412V278H374"/><g fill="var(--bg)"><circle cx="177" cy="104" r="4"/><circle cx="247" cy="160" r="4"/><circle cx="401" cy="135" r="4"/><circle cx="500" cy="209" r="4"/><circle cx="401" cy="185" r="4"/><circle cx="377" cy="278" r="4"/></g></svg>
${T(26, 62, 'users', [['id', 'uuid', 'k'], ['email', 'text'], ['joined', 'date'], ['plan', 'enum']])}${T(250, 92, 'orders', [['id', 'uuid', 'k'], ['user_id', 'uuid', 'f'], ['item_id', 'uuid', 'f'], ['paid', 'bool']])}${T(426, 212, 'refunds', [['order_id', 'uuid', 'f'], ['amount', 'int'], ['reason', 'text']])}${T(226, 252, 'items', [['id', 'uuid', 'k'], ['name', 'text'], ['stock', 'int']])}
<h1>Draw the tables. Get the database.</h1><button class="go">Start with a blank one</button>`; })(),
  do: ['Lines are 1.5px, turn only at right angles and end in small hollow circles.', 'Keys use the first accent and foreign keys the second. Everything else is text or muted.', 'The page itself is the canvas. The headline takes a free corner.'],
  no: 'No curved connectors, no screenshot in a frame.',
});

web({
  id: 'tail', n: 'Live tail', fam: 'Developer', is: 'Dense log rows with a volume strip along the top',
  p: ['Stone and clay: 1b1c1d 252729 e6e6e3 8fa7bf db8159', 'Green grey: 1a1d1b 242826 e5e9e6 86b397 d9a25a', 'Warm: 1f1d1b 2a2725 ece8e1 c9b07c d4766a', 'Light: f7f7f5 ffffff 1c1d1e 3b5f80 b0431c'],
  fd: 'Sometype Mono|400;700|monospace', fb: 'IBM Plex Sans|400;500;600', v: { r: '0px', rb: '5px', bw: '1px', sh: 'none', sp: '5px' },
  css: `
.top{height:46px;display:flex;align-items:center;gap:10px;padding:0 20px}.top b{font-weight:600;font-size:14px;margin-right:12px}
.q{flex:1;height:28px;border:1px solid var(--ln);border-radius:var(--rb);display:flex;align-items:center;gap:7px;padding:0 4px;font:400 12px/1 var(--fd)}.q i{font-style:normal;background:var(--ln);padding:4px 7px;border-radius:3px}.q span{color:var(--mut);padding-left:4px}
.top button{height:28px;padding:0 12px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;font-size:12.5px}
.vol{display:flex;align-items:flex-end;gap:2px;height:58px;padding:0 20px;border-bottom:1px solid var(--ln)}.vol i{flex:1;height:calc(var(--h)*1px);background:linear-gradient(var(--ac2) calc(var(--e)*1px),var(--ac) 0)}.vol i:hover{filter:brightness(1.3)}
.r{display:grid;grid-template-columns:66px 40px 74px 1fr auto;gap:12px;height:22px;align-items:center;padding:0 20px;font:400 12px/22px var(--fd);white-space:nowrap}
.r>:first-child,.r>:last-child{color:var(--mut)}.r:hover{background:var(--sf)}
.r.e{background:color-mix(in srgb,var(--ac2) 15%,var(--bg))}.r.e>:nth-child(2){color:var(--ac2);font-weight:700}
.x{background:var(--sf);padding:7px 20px 9px 158px;font:400 12px/19px var(--fd);color:var(--mut)}.x b{color:var(--ink);font-weight:400}`,
  html: (() => { const r = rnd(5); const L = (t, l, s, m, d, c = '') => `<div class="r ${c}"><span>${t}</span><span>${l}</span><span>${s}</span><span>${m}</span><span>${d}</span></div>`; return `
<header class="top"><b>Tailgate</b><div class="q"><i>service:api</i><i>level≥info</i><span>filter</span></div><button>Pause</button></header>
<div class="vol">${rep(74, i => { const h = 12 + r() * 20 + (i > 50 && i < 60 ? 14 : 0); return `<i style="--h:${h.toFixed()};--e:${(i > 50 && i < 60 ? h * .45 : r() > .86 ? 4 : 0).toFixed()}"></i>`; })}</div>
<div style="padding-top:7px">${L('14:02:51', 'info', 'api', 'GET /v2/projects', '18 ms')}${L('14:02:51', 'info', 'api', 'GET /v2/projects/81/files', '42 ms')}${L('14:02:52', 'info', 'worker', 'resized 3 previews', '310 ms')}${L('14:02:52', 'fail', 'api', 'POST /v2/uploads timed out', '5.0 s', 'e')}<div class="x">storage did not answer <b>bucket eu-2</b><br>tried <b>3 times</b>, user saw <b>“Try again”</b></div>${L('14:02:53', 'info', 'api', 'POST /v2/uploads', '640 ms')}${L('14:02:53', 'info', 'auth', 'signed in with a passkey', '27 ms')}${L('14:02:54', 'info', 'api', 'PATCH /v2/projects/81', '33 ms')}${L('14:02:55', 'warn', 'mail', 'queue is 40 behind', '')}${L('14:02:55', 'info', 'api', 'GET /v2/me', '9 ms')}${L('14:02:56', 'info', 'worker', 'indexed 212 rows', '88 ms')}</div>`; })(),
  do: ['Rows are 22px with no dividers. Columns line up on a fixed grid.', 'The strip above shows volume, with failures stacked at the top of each bar in the second accent.', 'A failing row tints and opens in place, indented to the message column.'],
  no: 'No coloured level badges, no card around the log.',
});

web({
  id: 'latency', n: 'Range plot', fam: 'Developer', is: 'Speed by region drawn as range bars on a shared scale',
  p: ['Blue: 1b1d20 26292d e9eaec 7ea9dc', 'Copper: 1f1c1a 2a2623 efe9e3 d98e5f', 'Celadon: 1a1e1c 242a27 e7ece9 88c0a5', 'Light: f3f4f4 ffffff 191b1d 24599a'],
  fd: 'Public Sans|300;400;600', v: { r: '99px', rb: '6px', bw: '8px', sh: 'none', sp: '8px' },
  css: `
.big{position:absolute;left:30px;top:26px;font:300 104px/.8 var(--fd);letter-spacing:-.07em}.big span{font-size:30px;letter-spacing:-.03em;color:var(--mut);margin-left:8px}
.txt{position:absolute;left:326px;top:28px;right:30px;font-size:15px;line-height:1.45}.txt button{display:block;margin-top:9px;font-weight:600;font-size:13px;text-decoration:underline;text-decoration-color:var(--ac);text-decoration-thickness:2px;text-underline-offset:4px}
.pl{position:absolute;left:30px;right:64px;top:148px;bottom:44px;background:repeating-linear-gradient(90deg,var(--ln) 0 1px,transparent 1px calc((100% - 1px)/5)) 90px 0/calc(100% - 90px) 100% no-repeat}
.r{height:33px;display:grid;grid-template-columns:90px 1fr;align-items:center;font-size:13px}
.r div{position:relative;height:8px}.r i{position:absolute;height:8px;top:0;border-radius:var(--r);background:var(--ln);left:calc(var(--a)*1%);right:calc(100% - var(--b)*1%)}
.r b{position:absolute;top:-4px;width:16px;height:16px;border-radius:50%;background:var(--ac);left:calc(var(--m)*1% - 8px);border:3px solid var(--bg);transition:scale .2s}.r:hover b{scale:1.4}
.ax{position:absolute;left:120px;right:64px;bottom:20px;display:flex;justify-content:space-between;color:var(--mut);font-size:12px}.ax span{width:0;white-space:nowrap}
.nm{position:absolute;left:30px;bottom:20px;font-weight:600}`,
  html: `
<p class="big">31<span>ms</span></p><div class="txt">Half of all requests finish faster than this. Pick a region near your users and it drops further.<button>Run it from your browser</button></div>
<section class="pl">${each([['Frankfurt', 6, 20, 11], ['Virginia', 9, 31, 17], ['São Paulo', 18, 58, 33], ['Tokyo', 12, 40, 22], ['Mumbai', 24, 74, 44], ['Sydney', 20, 63, 36]], ([n, a, b, m]) => `<div class="r">${n}<div><i style="--a:${a};--b:${b}"></i><b style="--m:${m}"></b></div></div>`)}</section>
<b class="nm">Edgewise</b><p class="ax"><span>0</span><span>50</span><span>100</span><span>150</span><span>200</span><span>250 ms</span></p>`,
  do: ['Each region is an 8px track from fastest to slowest with a 16px dot on the median.', 'The dot has a 3px ring in the page colour so it cuts out of the track.', 'One huge light number, then a sentence that says what it means.'],
  no: 'No legend, no stat row of three numbers.',
});
}

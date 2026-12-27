/* Websites: developer */
{
web({
  id: 'seamdiff', n: 'Seam', fam: 'Developer', is: 'Before above, after below, the pitch in between',
  p: ['Teal and rose: 101214 1d2124 eaeef0 78bfb6 d98791', 'Blue and sand: 35383d 43474d eef0f3 95bcea d8b27c', 'Lime and grey: 1c1e1a 2c2f29 eff1ea bccb7c a3a89e', 'Light: ffffff eceeed 191c1b 17695e a83a4b'],
  fd: 'Spline Sans|400;500;600', fm: 'Spline Sans Mono|400;500', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.c{position:absolute;left:0;right:0;font:400 13px/23px var(--fm);white-space:pre;color:var(--ib)}.c.u{top:0;height:128px;padding-top:26px;background:color-mix(in srgb,var(--ac2) 17%,var(--bg))}.c.w{bottom:0;height:126px;padding-top:36px;background:color-mix(in srgb,var(--ac) 17%,var(--bg))}
.c span{display:block;padding-left:30px}.c em{font-style:normal;color:var(--ac2);margin-right:16px}.c.w em{color:var(--at)}.c i{position:absolute;right:26px;top:26px;font:500 13px/23px var(--fb);color:var(--ib);display:flex;gap:18px;white-space:nowrap}.c.w i{top:auto;bottom:16px}
.m{position:absolute;z-index:1;left:0;right:0;top:128px;height:136px;text-align:center;padding-top:22px}.m h1{font:500 35px/1 var(--fd);letter-spacing:-.035em}.m p{color:var(--mb);font-size:14px;margin-top:12px}
.m button{position:absolute;left:50%;bottom:-23px;translate:-50%;height:46px;padding:0 24px;border-radius:var(--rb);background:var(--ib);color:var(--bg);font-weight:600;font-size:14px;box-shadow:0 0 0 7px var(--bg)}.m button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<pre class="c u"><span><em>-</em>let sum = 0</span><span><em>-</em>for (const i of cart)</span><span><em>-</em>  sum += i.price * i.qty</span><i><b>Sidelong</b></i></pre>
<section class="m"><h1>Review the change, not the file</h1><p>Moves, renames and tidying fold away on their own.</p><button>Connect a repo</button></section>
<pre class="c w"><span><em>+</em>return cart.reduce((t, i) =></span><span><em>+</em>  t + i.price * i.qty, 0)</span><i><a>Docs</a><a>Pricing</a><a>Sign in</a></i></pre>`,
  do: ['Old code runs along the top edge, new code along the bottom, both full width and tinted at 17%.', 'The headline sits in the plain strip between them, centred.', 'The button straddles the lower seam with a 7px ring of page colour around it.'],
  no: 'No fake editor window, no line numbers, no top menu.',
});

web({
  id: 'rackunits', n: 'Rack units', fam: 'Developer', is: 'Hosting page built like a server rack',
  p: ['Signal green: 17191a 2a2d2f eceff0 8ccf9a', 'Amber: 3c3e40 1f2122 eef0f1 e6b563', 'Pilot blue: 0a0b0d 1b1f25 e8ecf2 84aee6', 'Light: c9cdce f3f5f5 1a1d1f 1d6b34'],
  fd: 'Pathway Extreme|400;500;600;700', v: { r: '3px', rb: '3px', bw: '1px', sh: 'inset 0 1px 0 rgb(255 255 255/.06)', sp: '4px' },
  css: `
.r{position:absolute;top:0;bottom:0;width:26px;background:radial-gradient(circle,var(--bg) 3.6px,transparent 4.2px) 50% 9px/26px 22px,var(--sf)}.r.a{left:0}.r.z{right:0}
.u{position:absolute;left:32px;right:32px;height:43px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);display:flex;align-items:center;padding:0 16px;gap:14px;color:var(--ink);font-size:13px}.u>b{width:118px;font-weight:600;font-size:14px}.u>small{margin-left:auto;font-size:12.5px;color:var(--mut)}
.u:first-of-type a{color:var(--mut)}.u a:hover{color:var(--ink)}.l{width:8px;height:8px;background:var(--ac);border-radius:1px;flex:none}.l.o{background:var(--ln)}
.h{height:136px;display:block;padding:21px 22px}.h h1{font:500 35px/38px var(--fd);letter-spacing:-.04em}.h button{position:absolute;right:0;top:0;bottom:0;width:132px;background:var(--ac);color:var(--on);font-weight:700;font-size:14px;border-radius:0 3px 3px 0;text-align:center;padding-top:62px}.h button::before{content:"";position:absolute;left:28px;right:28px;top:30px;height:20px;border:3px solid;border-bottom:0;border-radius:9px 9px 0 0}.h button:hover::before{top:24px;height:26px}
.vt{flex:1;height:19px;background:repeating-linear-gradient(90deg,var(--bg) 0 4px,transparent 4px 9px)}.d{display:flex;gap:4px;flex:1}.d i{height:23px;flex:1;background:var(--bg);border-radius:2px;position:relative}.d i::after{content:"";position:absolute;left:4px;right:4px;bottom:4px;height:3px;background:var(--ln)}.d i.n::after{background:var(--ac)}
.q{display:flex;gap:6px;flex:1}.q i{width:17px;height:14px;border:2px solid var(--mut);border-top-width:5px;border-radius:2px}.q i.n{border-color:var(--ac)}.g{display:flex;gap:5px;flex:1}`,
  html: `
<i class="r a"></i><i class="r z"></i>
<div class="u" style="top:6px"><b>Lattice</b><a>Compute</a><a>Storage</a><a>Docs</a><a>Prices</a><small>Sign in</small></div>
<section class="u h" style="top:53px"><h1>Servers that sit<br>near your users</h1><button>Rent one</button></section>
<div class="u" style="top:193px"><i class="l"></i><b>Compute</b><i class="vt"></i><small>from $4 a month</small></div>
<div class="u" style="top:240px"><i class="l"></i><b>Storage</b><div class="d">${rep(9, i => `<i class="${i < 6 ? 'n' : ''}"></i>`)}</div><small>6 of 9 in use</small></div>
<div class="u" style="top:287px"><i class="l"></i><b>Private network</b><div class="q">${rep(10, i => `<i class="${[0, 1, 4, 5, 6].includes(i) ? 'n' : ''}"></i>`)}</div><small>off the internet</small></div>
<div class="u" style="top:334px;height:50px"><i class="l o"></i><b>34 cities</b><div class="g">${rep(17, i => `<i class="l ${i === 5 || i === 11 ? 'o' : ''}"></i>`)}</div><small>2 being moved</small></div>`,
  do: ['Everything lives in full-width units between two drilled rails. The menu is just the top unit.', 'Each unit shows its own hardware: vents, drive bays, ports, lights.', 'The button is the right end of the headline unit, drawn with a pull handle.'],
  no: 'No feature cards, no icons in boxes, no floating menu.',
});

web({
  id: 'docsband', n: 'Marked-up call', fam: 'Developer', is: 'Docs page where notes point at the code itself',
  p: ['Butter: 2b2d30 393c40 eef0f2 e2c27c', 'Aqua: 0a0c0d 1d2224 e8eef0 7cc3cf', 'Pink: 3a3638 4a4548 f3eef1 e4a5b8', 'Light: f4f4f2 dfe2e1 1b1e1f 7a5208'],
  fd: 'Ubuntu Sans|300;400;500;700', fm: 'Ubuntu Sans Mono|400;500', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
h1{position:absolute;left:30px;top:26px;font:300 45px/1 var(--fd);letter-spacing:-.03em}.p{position:absolute;left:300px;top:29px;width:270px;font-size:14px;color:var(--mb)}
.b{position:absolute;left:0;right:0;top:112px;height:92px;background:var(--sf);color:var(--ink);font:400 19.5px/92px var(--fm);white-space:pre;padding-left:30px}.b u{text-decoration:none;color:var(--ac);font-weight:500}
.b button{position:absolute;right:0;top:0;bottom:0;width:78px;border-left:1px solid var(--bg);font:500 14px/92px var(--fb);text-align:center}.b button:hover{background:var(--ac);color:var(--on)}
.n{position:absolute;top:186px;font:400 19.5px/1 var(--fm);left:calc(30px + var(--c)*1ch)}.n::before{content:"";position:absolute;left:0;top:0;width:calc(var(--w)*1ch);height:2px;background:var(--ac)}.n::after{content:"";position:absolute;left:0;top:0;width:1px;height:56px;background:var(--ac)}
.n span{position:absolute;left:0;top:64px;width:110px;font:400 13px/1.42 var(--fb);color:var(--mb)}.n b{display:block;font-weight:700;color:var(--ib)}
.f{position:absolute;left:0;right:0;bottom:0;height:64px;border-top:1px solid var(--ln);display:grid;grid-template-columns:1fr 130px 1fr;align-items:center;font-size:15px;font-weight:500;padding:0 30px}.f a{display:flex;gap:12px;align-items:center}.f a:last-child{justify-content:flex-end}.f a:hover{color:var(--at)}
.t{display:flex;gap:5px;justify-content:center}.t i{width:3px;height:12px;background:var(--ln)}.t i.o{background:var(--ac);height:22px;margin-top:-5px}`,
  html: `
<h1>Retry a job</h1><p class="p">Jobs fail for boring reasons. Ferry waits, tries again, and only bothers you when it gives up.</p>
<div class="b">ferry.retry(<u>job</u>, { <u>after</u>: 10, <u>times</u>: 5 })<button>Copy</button></div>
<div class="n" style="--c:12;--w:3"><span style="left:-132px;width:122px;text-align:right;top:34px"><b>job</b>Anything with an id</span></div><div class="n" style="--c:19;--w:5"><span><b>after</b>Seconds before the first retry</span></div><div class="n" style="--c:30;--w:5"><span style="width:180px"><b>times</b>Then it moves to the failed list and emails you</span></div>
<nav class="f"><a>${ic('M10 3L5 8l5 5', 16, 1.6)}Your first queue</a><span class="t">${rep(14, i => `<i class="${i === 5 ? 'o' : ''}"></i>`)}</span><a>Rate limits${ic('M6 3l5 5-5 5', 16, 1.6)}</a></nav>`,
  do: ['One call runs full width at 19.5px. Each argument is underlined and has a hairline down to its note.', 'Notes line up by character count, so they always sit under the right word.', 'Paging is the menu: two names and one tick for every page in the chapter.'],
  no: 'No three-column docs layout, no search box, no copy icon floating in a corner.',
});

web({
  id: 'apisplit', n: 'Request and reply', fam: 'Developer', is: 'API reference with parameters on the left, a live call on the right',
  p: ['Sage: 0a0c0b 383a39 ebeee9 93bfa0 d9a066', 'Sky: 2b2e31 3b3f42 e8ecef b2d6f4 d99a78', 'Sand: 403e3a 504e4a f0ece2 d2b06c 85a9bd', 'Light: f5e2d7 ffffff 1b1d1c 23694a 9c4f16'],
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
.tabs{display:flex;gap:18px;padding:0 0 0 22px;height:44px;align-items:center;border-bottom:1px solid var(--ln);font:500 12.5px/44px var(--fd);color:var(--mut)}.tabs .on{color:var(--ink);box-shadow:inset 0 -2px var(--ac)}.tabs button{margin-left:auto;background:var(--ink);color:var(--sf);padding:0 24px;line-height:44px;font-weight:700}.tabs button:hover{background:var(--ac);color:var(--on)}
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
  p: ['Ochre: 363533 181715 efebe2 dba75a', 'Blue: 090b0f 36393d e8ebef 82aede', 'Rose: 080607 1e1a1c f0eaec e6889a', 'Light: dfe1e0 ffffff 1f1d1a 8f5a0e'],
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
  id: 'strata', n: 'Strata', fam: 'Developer', is: 'Status page with one layered column per service',
  p: ['Lichen: 1f211e 2f322d edf0e9 a9c08a df8a5f', 'Slate: 08090a 1c1f22 e8ecef 8fa9c4 e0c069', 'Plum: 383338 474147 f1ecf1 bda3c6 e39a6e', 'Light: ffffff ebecec 1a1c19 4e6a2c b8481c'],
  fd: 'Big Shoulders Display|700;800', fb: 'Assistant|400;600', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '6px' },
  css: `
b.w{position:absolute;left:28px;top:24px;font-weight:600;font-size:15px}h1{position:absolute;left:27px;top:62px;font:800 66px/58px var(--fd);letter-spacing:-.015em;white-space:nowrap}
.p{position:absolute;left:28px;bottom:78px;width:150px;font-size:14px;color:var(--mb)}.p i{display:inline-block;width:18px;height:5px;background:var(--ac2);margin-right:7px;vertical-align:3px}
button{position:absolute;left:28px;bottom:26px;font-weight:600;font-size:14.5px;height:36px;padding:0 0 0 2px;border-top:var(--bw) solid var(--ib);border-bottom:var(--bw) solid var(--ib);width:142px}button:hover{border-color:var(--ac);color:var(--at)}
.c{position:absolute;top:-3px;bottom:0;left:calc(208px + var(--i)*95px);width:84px;display:flex;flex-direction:column;align-items:center;gap:5px}.c i{height:5px;width:calc(var(--w)*1%);background:var(--ac);flex:none}.c i.x{background:var(--ac2)}.c i:hover{background:var(--ib)}
.c span{position:absolute;left:0;right:0;bottom:0;height:46px;background:var(--bg);text-align:center;font-weight:600;font-size:14px;line-height:40px}`,
  html: `
<b class="w">Harbour status</b><h1>All four<br>are up</h1><p class="p"><i></i>8 minutes down on 15 December, when a disk filled up.</p><button>Tell me next time</button>
${each([['API', 7], ['Dashboard', 21], ['Webhooks', 33], ['Email', 54]], ([n, k], i) => { const r = rnd(k); let w = 60; return `<div class="c" style="--i:${i}">${rep(35, j => { w = Math.max(30, Math.min(100, w + (r() - .5) * 34)); const x = i === 2 && j === 23; return `<i class="${x ? 'x' : ''}" style="--w:${x ? 14 : w.toFixed(0)}"></i>`; })}<span>${n}</span></div>`; })}`,
  do: ['One 5px line per day, newest at the bottom. Its width is how busy the day was.', 'A bad day is short and takes the second accent, so the column visibly pinches.', 'The answer is four words at 66px in heavy condensed type.'],
  no: 'No green ticks, no percentages to three decimals, no row of status pills.',
});

web({
  id: 'oneline', n: 'One big line', fam: 'Developer', is: 'The install command is the headline',
  p: ['Amber: 070605 1d1c1a efece5 dfa95c', 'Lilac grey: 2d2d32 3e3e42 ecebf0 cfccf4', 'Aqua: 080c0d 353a3b e6eded 77bcc4', 'Light: ffffff ebecec 1c1d1c 86530a'],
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
  p: ['Teal: 183238 284349 e7edec 6fbab0 d9a15f', 'Clay: 373534 191716 efeae5 dd8961 82aac6', 'Grey blue: 3c3e43 4c4e53 e9ebef 87ade9 c9a86a', 'Light: f4f4f2 dcdedc 1a1d1d 17675c 9a5412'],
  fd: 'Sora|400;500;600', fb: 'Sora|400;500', fm: 'DM Mono|400;500|monospace', v: { r: '7px', rb: '7px', bw: '1.5px', sh: '0 1px 0 rgb(0 0 0/.3)', sp: '6px' },
  css: `
.top{position:absolute;left:26px;right:26px;top:18px;display:flex;gap:18px;font-size:12.5px;color:var(--mut)}.top b{font-weight:600;font-size:14px;color:var(--ink);margin-right:auto}
h1{position:absolute;left:26px;top:214px;width:176px;font:500 24px/1.15 var(--fd);letter-spacing:-.045em}
.go{position:absolute;left:26px;bottom:0;background:var(--ac);color:var(--on);font-weight:600;font-size:12.5px;padding:13px 18px 15px;border-radius:var(--rb) var(--rb) 0 0}.go:hover{padding-bottom:20px}
svg.w{position:absolute;inset:0;color:var(--mut)}
.t{position:absolute;width:148px;background:var(--sf);border-radius:var(--r);font:400 11.5px/25px var(--fm);box-shadow:var(--sh)}
.t h2{font:600 12px/29px var(--fd);padding:0 11px;border-bottom:1px solid var(--ln)}
.t p{display:flex;justify-content:space-between;padding:0 11px}.t p span{color:var(--mut)}.t p.k{color:var(--at)}.t p.f{color:var(--ac2)}
.t p:hover{background:var(--ln)}.t p:last-child{border-radius:0 0 7px 7px}`,
  html: (() => { const T = (x, y, n, r) => `<div class="t" style="left:${x}px;top:${y}px"><h2>${n}</h2>${each(r, ([a, b, c]) => `<p class="${c || ''}">${a}<span>${b}</span></p>`)}</div>`; return `
<nav class="top"><b>Rowhouse</b><a>Docs</a><a>Pricing</a><a>Sign in</a></nav>
<svg class="w" width="600" height="390" viewBox="0 0 600 390" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M174 104H212V160H250M398 135H500V212M398 185H412V278H374"/><g fill="var(--bg)"><circle cx="177" cy="104" r="4"/><circle cx="247" cy="160" r="4"/><circle cx="401" cy="135" r="4"/><circle cx="500" cy="209" r="4"/><circle cx="401" cy="185" r="4"/><circle cx="377" cy="278" r="4"/></g></svg>
${T(26, 62, 'users', [['id', 'uuid', 'k'], ['email', 'text'], ['joined', 'date'], ['plan', 'enum']])}${T(250, 92, 'orders', [['id', 'uuid', 'k'], ['user_id', 'uuid', 'f'], ['item_id', 'uuid', 'f'], ['paid', 'bool']])}${T(426, 212, 'refunds', [['order_id', 'uuid', 'f'], ['amount', 'int'], ['reason', 'text']])}${T(226, 252, 'items', [['id', 'uuid', 'k'], ['name', 'text'], ['stock', 'int']])}
<h1>Draw the tables. Get the database.</h1><button class="go">Start with a blank one</button>`; })(),
  do: ['Lines are 1.5px, turn only at right angles and end in small hollow circles.', 'Keys use the first accent and foreign keys the second. Everything else is text or muted.', 'The page itself is the canvas. The headline takes a free corner.'],
  no: 'No curved connectors, no screenshot in a frame.',
});

web({
  id: 'tail', n: 'Live tail', fam: 'Developer', is: 'Dense log rows with a volume strip along the top',
  p: ['Stone and clay: 060707 1b1c1d e6e6e3 8fa7bf db8159', 'Green grey: 090c0a 373a38 e5e9e6 78b791 d9a25a', 'Warm: 2f2d2b 403e3c ece8e1 e2cfa8 d4766a', 'Light: f7e1da ffffff 1c1d1e 3b5f80 b0431c'],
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
  p: ['Blue: 050709 1a1c1f e9eaec 73a9e9', 'Copper: 413e3b 514e4b efe9e3 fcc3a1', 'Celadon: 323734 141816 e7ece9 88c0a5', 'Light: dfe1e0 ffffff 191b1d 24599a'],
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

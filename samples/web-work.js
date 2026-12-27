/* Websites: work tools */
{
web({
  id: 'issuecrop', n: 'Cropped list', fam: 'Work', is: 'A task list that runs off the right and bottom edges',
  p: ['Graphite and gold: 1b1c1e 26272a e9e9eb d6a856 7f9fc4', 'Clay: 1f1d1b 2a2825 efebe4 dc8660 8fa694', 'Pine: 1a1d1c 252a28 e8edea 86bb9e d0a566', 'Light: f1f1f2 ffffff 1c1d20 8a5a08 36618f'],
  fd: 'Manrope|400;500;600;700', v: { r: '10px', rb: '7px', bw: '1px', sh: '0 18px 50px rgb(0 0 0/.35)', sp: '8px' },
  css: `
.top{display:flex;gap:18px;padding:18px 28px;font-size:13px;color:var(--mut)}.top b{color:var(--ink);font-weight:700;font-size:15px;margin-right:auto}.top button{color:var(--ink);font-weight:600}
h1{padding:10px 28px 0;font:600 37px/1.03 var(--fd);letter-spacing:-.05em}
.h{position:absolute;right:28px;top:66px;width:180px;color:var(--mut);font-size:13px}.h button{color:var(--ink);font-weight:600;margin-top:6px}.h button::after{content:"";display:block;height:2px;background:var(--ac);margin-top:2px}
.w{position:absolute;left:28px;top:168px;width:640px;height:260px;background:var(--sf);border-radius:var(--r) 0 0 0;box-shadow:var(--sh);display:grid;grid-template-columns:132px 1fr}
.sd{padding:14px 10px;font-size:12.5px;line-height:28px;color:var(--mut);border-right:1px solid var(--ln)}.sd a{display:block;padding:0 9px;border-radius:var(--rb)}.sd .on{background:var(--ln);color:var(--ink);font-weight:500}
.li{padding-top:6px}.g{height:34px;display:flex;align-items:center;gap:8px;padding:0 16px;font-weight:600;font-size:12.5px}.g span{color:var(--mut);font-weight:400}
.r{height:35px;display:grid;grid-template-columns:18px 54px 1fr;gap:9px;align-items:center;padding:0 16px;font-size:13px;white-space:nowrap}.r span{color:var(--mut)}.r:hover{background:var(--ln)}
.r i{width:13px;height:13px;border-radius:50%;border:1.5px solid var(--mut);background:conic-gradient(var(--c) var(--k),transparent 0);background-clip:content-box;padding:1.5px}.r[data-a] i{border-color:var(--c)}`,
  html: `
<nav class="top"><b>Handrail</b><a>Features</a><a>Customers</a><a>Pricing</a><button>Log in</button></nav>
<h1>The shortest path<br>from idea to done</h1><div class="h">Plan, build and ship in one list that never needs tidying.<button>Start free</button></div>
<section class="w" data-bleed><nav class="sd"><a>Inbox</a><a class="on">This week</a><a>Backlog</a><a>Bugs</a><a>Archive</a><a>Members</a></nav><div class="li">
<p class="g">In progress<span>3</span></p>${each([['WEB-81', 'Keep the cart when someone signs in', 60, 'ac'], ['WEB-77', 'Search should ignore accents', 30, 'ac'], ['APP-12', 'Larger tap targets in settings', 80, 'ac']], ([a, b, k, c]) => `<div class="r" data-a style="--k:${k}%;--c:var(--${c})"><i></i><span>${a}</span>${b}</div>`)}
<p class="g">In review<span>2</span></p>${each([['API-40', 'Return the total in the invoice list', 100, 'ac2'], ['WEB-79', 'New empty states', 100, 'ac2']], ([a, b, k, c]) => `<div class="r" data-a style="--k:${k}%;--c:var(--${c})"><i></i><span>${a}</span>${b}</div>`)}</div></section>`,
  do: ['The product panel is wider than the page, so it leaves through the right and bottom edges with one rounded corner showing.', 'Progress is a 13px pie inside a ring.', 'Headline and explanation sit on one line, far apart.'],
  no: 'No centred screenshot with a glow behind it.',
});

web({
  id: 'launcherweb', n: 'Key caps', fam: 'Work', is: 'A search launcher with real key shapes',
  p: ['Steel: 1c1f22 292d31 e8ecef 8ab4d3', 'Clay: 201f1d 2e2c29 efece6 dd8a64', 'Olive: 1d1f1a 2a2d25 ebeee4 b3bd70', 'Light: e7e7e4 ffffff 1c1c1a a9461f'],
  fd: 'Onest|400;500;600;700', v: { r: '14px', rb: '6px', bw: '1px', sh: '0 22px 50px rgb(0 0 0/.38)', sp: '6px' },
  css: `
.box{position:absolute;left:50%;top:26px;translate:-50%;width:420px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);overflow:hidden}
.in{height:52px;display:flex;align-items:center;padding:0 18px;font-size:17px;border-bottom:1px solid var(--ln)}.in i{width:2px;height:21px;background:var(--ac);margin-left:2px}
.r{height:39px;margin:0 6px;padding:0 12px;border-radius:8px;display:flex;align-items:center;gap:11px;font-size:13.5px}.r span{color:var(--mut)}.r svg{color:var(--mut)}.r.on{background:var(--ln)}.r.on span{color:color-mix(in srgb,var(--ink) 78%,var(--ln))}.r.on svg{color:var(--at)}
.r div{margin-left:auto;display:flex;gap:4px}
kbd{min-width:23px;height:23px;padding:0 6px;border-radius:var(--rb);background:var(--sf);border:1px solid var(--ln);box-shadow:inset 0 -2px var(--ln);font:500 11.5px/21px var(--fd);text-align:center;color:var(--ink)}.on kbd{background:var(--bg)}
.l{padding:6px 0}
.b{position:absolute;left:34px;right:34px;bottom:28px;display:flex;align-items:flex-end;justify-content:space-between}
h1{font:700 32px/1.02 var(--fd);letter-spacing:-.045em}
.keys{display:flex;gap:7px}.keys button{height:52px;padding:0 17px;border-radius:10px;background:var(--sf);border:1px solid var(--ln);box-shadow:inset 0 -5px var(--ln);font-weight:600;font-size:14px;line-height:44px;transition:.08s}.keys button:active,.keys button:hover{box-shadow:inset 0 -2px var(--ln);padding-top:3px}
.keys .a{background:var(--ac);color:var(--on);border-color:var(--ac);box-shadow:inset 0 -5px rgb(0 0 0/.22)}`,
  html: `
<section class="box"><p class="in">send inv<i></i></p><div class="l">
<div class="r on">${ic('M3 2.5h10v11l-2-1.5-1.5 1.5L8 12l-1.5 1.5L5 12l-2 1.5zM5.5 6h5M5.5 8.5h3')}Send an invoice<span>to Northgate</span><div><kbd>Enter</kbd></div></div>
<div class="r">${ic('M2 4h12v8.5H2zM2 4.5l6 4.5 6-4.5')}Send invite<span>by email</span><div><kbd>Ctrl</kbd><kbd>I</kbd></div></div>
<div class="r">${ic('M3 13V3h6l4 4v6zM9 3v4h4')}Open “Invoices 2026”<div><kbd>Ctrl</kbd><kbd>O</kbd></div></div></div></section>
<footer class="b"><h1>Two keys away<br>from anything</h1><div class="keys"><button>Ctrl</button><button class="a">Space to download</button></div></footer>`,
  do: ['Keys are drawn as caps: a border, a 5px lower lip and a press that shortens the lip.', 'The launcher floats at the top, headline at the bottom left, large keys at the bottom right.', 'One highlighted row. The accent is only on its icon, the caret and the main key.'],
  no: 'No blur, no coloured icon squares.',
});

web({
  id: 'handles', n: 'Selection handles', fam: 'Work', is: 'The headline is a selected object on a design canvas',
  p: ['Sky: 1d1e20 2a2b2e ebebec 72aee6 e08b60', 'Coral: 1f1d1d 2c2929 efebea e57f6c 86a7c4', 'Leaf: 1b1e1b 272b27 ebeeea 88c07e d1a45e', 'Light: ededed ffffff 1b1c1e 1767a8 b5491d'],
  fd: 'Bricolage Grotesque|400;500;600', fb: 'Schibsted Grotesk|400;500;600', v: { r: '8px', rb: '6px', bw: '1.5px', sh: '0 4px 16px rgb(0 0 0/.28)', sp: '8px' },
  css: `
.rl{position:absolute;left:0;right:0;top:0;height:18px;background:var(--sf);color:var(--mut);font-size:9.5px;line-height:12px}.rl span{position:absolute;padding-left:3px;border-left:1px solid var(--mut);height:18px}
.sel{position:absolute;left:62px;top:94px;border:1.5px solid var(--ac);padding:12px 16px 16px;cursor:move}
.sel i{position:absolute;width:9px;height:9px;background:var(--bg);border:1.5px solid var(--ac)}
h1{font:600 54px/.95 var(--fd);letter-spacing:-.055em}
.dim{position:absolute;left:50%;bottom:-27px;translate:-50%;background:var(--ac);color:var(--on);font-weight:600;font-size:11px;padding:2px 7px;border-radius:4px;white-space:nowrap}
.cur{position:absolute;color:var(--ac2)}.cur b{display:inline-block;background:var(--ac2);color:var(--on2);font-weight:600;font-size:12px;padding:3px 9px 4px;border-radius:3px 10px 10px;margin:-3px 0 0 13px}
.gd{position:absolute;background:var(--ac2)}
.tb{position:absolute;left:50%;bottom:20px;translate:-50%;height:42px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);display:flex;align-items:center;gap:2px;padding:0 5px}
.tb a{width:33px;height:33px;border-radius:var(--rb);display:grid;place-items:center;color:var(--mut)}.tb a:hover{color:var(--ink)}.tb .on{background:var(--ac);color:var(--on)!important}.tb button{white-space:nowrap;height:32px;padding:0 13px;font-weight:600;margin-left:6px;border-left:1px solid var(--ln)}
.sub{position:absolute;left:78px;top:264px;width:250px;color:var(--mut);font-size:14px}
.sh{position:absolute;right:52px;top:210px}`,
  html: `
<div class="rl">${rep(12, i => `<span style="left:${i * 50 + 12}px">${i * 50}</span>`)}</div>
<i class="gd" style="left:62px;top:18px;width:1px;height:372px;opacity:.55"></i>
<div class="sel"><h1>Drag it until<br>it’s right</h1><i style="left:-5px;top:-5px"></i><i style="right:-5px;top:-5px"></i><i style="left:-5px;bottom:-5px"></i><i style="right:-5px;bottom:-5px"></i><span class="dim">297 by 133</span></div>
<p class="sub">Draw, share and hand over from one canvas. Up to three people free.</p>
<div class="sh">${svg(120, 96, '<rect x="1" y="26" width="69" height="69" fill="var(--sf)"/><circle cx="83" cy="37" r="36" fill="var(--ac2)"/>')}</div>
<div class="cur" style="left:432px;top:158px"><svg width="16" height="18" viewBox="0 0 16 18"><path d="M1 1l14 6-6 2.5L6 16z" fill="currentColor"/></svg><b>Mina</b></div>
<nav class="tb"><a class="on"><svg width="14" height="16" viewBox="0 0 16 18"><path d="M1 1l14 6-6 2.5L6 16z" fill="currentColor"/></svg></a><a>${ic('M3 3h10v10H3z')}</a><a>${ic('M8 2.5a5.5 5.5 0 1 0 .1 0')}</a><a>${ic('M3 13L13 3')}</a><a>${ic('M3 4V3h10v1M8 3v10M6 13h4')}</a><button>Open the canvas</button></nav>`,
  do: ['The headline wears a 1.5px selection box with four square handles and a size label.', 'A ruler replaces the header. Navigation is the floating tool bar.', 'The second accent belongs to the other person: cursor, name and guide line.'],
  no: 'No confetti of cursors, no sticky notes.',
});

web({
  id: 'notchnav', n: 'Notched bar', fam: 'Work', is: 'Navigation cut into the panel with inverse rounded corners',
  p: ['Terracotta: 1a1a1a 2b2b2a eeece7 d97f58', 'Sea: 16191b 262c2f e7ecee 77b3c7', 'Straw: 1a1a17 2b2b26 eeece1 d3bb6b', 'Light: dfe0dd ffffff 1a1a1a a6431b'],
  fd: 'Outfit|300;400;500;600', v: { r: '22px', rb: '99px', bw: '0px', sh: 'none', sp: '12px' },
  css: `
.p{position:absolute;inset:12px;background:var(--sf);border-radius:var(--r);overflow:hidden}
.n{position:absolute;top:0;left:50%;translate:-50%;height:42px;background:var(--bg);border-radius:0 0 var(--r) var(--r);display:flex;align-items:center;gap:20px;padding:0 22px 8px;font-size:13px;color:var(--mut)}
.n::before,.n::after,.c::before,.c::after{content:"";position:absolute;width:20px;height:20px;background:radial-gradient(circle at var(--x) var(--y),transparent 19.5px,var(--bg) 20px)}
.n::before{left:-20px;top:0;--x:0;--y:100%}.n::after{right:-20px;top:0;--x:100%;--y:100%}
.n a:hover{color:var(--ink)}
.lg{position:absolute;left:24px;top:16px;font-weight:600;font-size:17px;letter-spacing:-.03em}.si{position:absolute;right:24px;top:17px}
h1{position:absolute;left:24px;top:92px;font:400 52px/.98 var(--fd);letter-spacing:-.05em}
.a{position:absolute;right:0;top:78px;width:240px;height:200px}
.t{position:absolute;left:24px;bottom:24px;width:230px;color:var(--mut);font-size:14.5px;line-height:1.4}
.c{position:absolute;right:0;bottom:0;background:var(--bg);border-radius:var(--r) 0 0 0;padding:12px 0 0 12px}
.c::before{right:0;top:-20px;--x:0;--y:0}.c::after{left:-20px;bottom:0;--x:0;--y:0}
.c button{height:54px;padding:0 26px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:500;font-size:16px;transition:padding .2s}.c button:hover{padding:0 34px}`,
  html: `
<div class="p"><nav class="n"><a>Rooms</a><a>Plans</a><a>Help</a></nav><b class="lg">Meetwell</b><a class="si">Sign in</a>
<h1>Fewer meetings,<br>better ones</h1><div class="a">${svg(240, 200, `<g fill="none" stroke="var(--ac)" stroke-width="22"><path d="M240 40H150a34 34 0 0 0 0 68h90" /></g><g fill="none" stroke="var(--ln)" stroke-width="22"><path d="M240 84h-66M240 152H120"/></g>`)}</div>
<p class="t">It finds the shortest slot everyone can make, and says no when nobody needs to talk.</p><div class="c"><button>Try it on one week</button></div></div>`,
  do: ['The page is one panel with a 12px frame. The menu and the button are cut out of it.', 'Every cut has inverse corners made from a 20px radial mask, so the frame seems to flow in.', 'Pill button inside the notch leaves exactly 12px on each side.'],
  no: 'No second panel, no shadow. The cuts do the work.',
});

web({
  id: 'weekstripes', n: 'Week stripes', fam: 'Work', is: 'Seven columns with solid blocks of time',
  p: ['Plum and grey: 1f1c20 2b272c eee9ee b996c4 9aa3a8', 'Clay and sage: 1d1c1b 292826 eeeae3 d98a64 93ab8c', 'Blue and sand: 1b1d21 26292e e9ebee 7da7d9 cfae76', 'Light: f4f3ef ffffff 1d1c1a b14d22 3f6a46'],
  fd: 'Figtree|400;500;600;700', v: { r: '6px', rb: '6px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
.top{display:flex;align-items:baseline;padding:22px 26px 0}.top h1{font:700 28px/1 var(--fd);letter-spacing:-.045em;white-space:nowrap}.top p{white-space:nowrap;margin-left:14px;color:var(--mut);font-size:14px}.top button{white-space:nowrap;margin-left:auto;font-weight:600;padding:9px 15px;border-radius:var(--rb);background:var(--ink);color:var(--bg);align-self:center}.top button:hover{background:var(--ac);color:var(--on)}
.w{position:absolute;left:26px;right:0;top:76px;bottom:0;display:grid;grid-template-columns:34px repeat(5,1fr) 26px}
.h{font-size:11px;color:var(--mut);position:relative}.h span{position:absolute;top:calc(28px + var(--t)*38px - 7px)}
.d{position:relative;border-left:1px solid var(--ln);background:repeating-linear-gradient(transparent 0 37px,var(--ln) 37px 38px) 0 28px no-repeat}
.d>p{height:28px;padding-left:8px;font-weight:600;font-size:13px}.d>p span{color:var(--mut);font-weight:400;margin-left:4px}.d.on>p{color:var(--at)}
.b{position:absolute;left:2px;right:3px;top:calc(28px + var(--t)*38px + 1px);height:calc(var(--l)*38px - 3px);border-radius:var(--r);padding:5px 8px;font-size:12px;line-height:1.25;font-weight:600;overflow:hidden;background:var(--sf)}
.b span{display:block;font-weight:400}.b.a{background:var(--ac);color:var(--on)}.b.c{background:var(--ac2);color:var(--on2)}.b.f{background:repeating-linear-gradient(-45deg,var(--sf) 0 6px,transparent 6px 10px);color:var(--mut)}
.b:hover{filter:brightness(1.12)}
.now{position:absolute;left:-1px;right:0;height:2px;background:var(--ink);top:192px}`,
  html: `
<header class="top"><h1>Your week, with room in it</h1><button>Try a week</button></header>
<section class="w"><div class="h">${rep(8, i => `<span style="--t:${i}">${9 + i > 12 ? i - 3 : 9 + i}</span>`)}</div>
${each([['Mon', 7, [[0, 1, 'Plan'], [1, 2, 'Deep work', 'a', '10 to 12'], [4, 1.5, 'Hiring', '', '1:00'], [6, 1, 'Email']]], ['Tue', 8, [[.5, 1.5, 'Design review', 'c', '9:30'], [3, 2, 'Deep work', 'a', '12 to 2'], [6, 2, 'Held', 'f']]], ['Wed', 9, [[1, 2, 'Deep work', 'a', '10 to 12'], [4.5, 1, 'Lunch, Tom'], [6, 1.5, 'Demo', 'c', '3:00']], 1], ['Thu', 10, [[0, .7, 'Stand-up'], [1, 1.5, 'Budget', '', '10:00'], [4, 2, 'Deep work', 'a', '1 to 3']]], ['Fri', 11, [[1, 2, 'Deep work', 'a', '10 to 12'], [4, 4, 'Held for rest', 'f']]]], ([d, n, e, on]) => `<div class="d ${on ? 'on' : ''}"><p>${d}<span>${n}</span></p>${each(e, ([t, l, x, c, s]) => `<div class="b ${c || ''}" style="--t:${t};--l:${l}">${x}${s ? `<span>${s}</span>` : ''}</div>`)}${on ? '<i class="now"></i>' : ''}</div>`)}<div class="d"></div></section>`,
  do: ['Blocks are solid fills with a 3px gap, sized by the clock at 38px per hour.', 'Protected time is the accent. Held time is diagonal stripes with no fill.', 'The grid runs off the bottom so the day reads as longer than the page.'],
  no: 'No tinted cards with coloured left edges.',
});

web({
  id: 'lanes', n: 'Sliding lanes', fam: 'Work', is: 'A board whose lanes start at different heights',
  p: ['Slate blue: 1b1d20 282b30 e9ebee 87abd6', 'Rust: 1f1c1a 2c2825 efeae4 d88359', 'Jade: 191d1b 262b29 e8edea 79b796', 'Light: e9eaeb ffffff 1b1d20 28609c'],
  fd: 'Red Hat Display|500;600;700', fb: 'Red Hat Text|400;500', v: { r: '9px', rb: '9px', bw: '1px', sh: '0 1px 2px rgb(0 0 0/.25)', sp: '8px' },
  css: `
.t{position:absolute;left:26px;top:22px;width:290px}.t b{font:700 15px/1 var(--fd)}h1{font:600 35px/1 var(--fd);letter-spacing:-.045em;margin:34px 0 12px}.t p{color:var(--mut);font-size:14px;width:200px}
.go{position:absolute;left:26px;bottom:26px;background:var(--ac);color:var(--on);padding:11px 17px;border-radius:var(--rb);font:700 14px/1 var(--fd)}.go:hover{filter:brightness(1.1)}
.l{position:absolute;width:118px;bottom:0;border-left:1px solid var(--ln);padding:0 0 0 10px}.l h2{font:600 14px/1 var(--fd);display:flex;justify-content:space-between;padding-bottom:10px}.l h2 span{color:var(--mut);font-weight:500}
.k{background:var(--sf);border-radius:var(--r);padding:10px 11px;margin-bottom:8px;font-size:12.5px;line-height:1.35;box-shadow:var(--sh);transition:translate .2s}.k:hover{translate:0 -3px}
.k p{color:var(--mut);font-size:11.5px;margin-top:6px}.k.a{background:var(--ac);color:var(--on)}.k.a p{color:var(--on)}
.k.x{rotate:-3deg;translate:-58px 0;box-shadow:0 12px 24px rgb(0 0 0/.35);position:relative;z-index:2}
.gap{height:58px;border:1px dashed var(--mut);border-radius:var(--r);margin-bottom:8px}`,
  html: `
<div class="t"><b>Shoreline</b><h1>Move work along</h1><p>Drag a card. Everyone it affects hears about it.</p></div><button class="go">Make a board</button>
<section class="l" data-bleed style="left:230px;top:222px"><h2>To do<span>4</span></h2><div class="k">Write the help page<p>Ana, Friday</p></div><div class="k">Pick a date for launch<p>No one yet</p></div></section>
<section class="l" data-bleed style="left:352px;top:116px"><h2>Doing<span>2</span></h2><div class="k">Fix the slow export<p>Jun, today</p></div><div class="gap"></div><div class="k">New sign-up email<p>Ola, Monday</p></div><div class="k">Trim the settings page</div></section>
<section class="l" style="left:474px;top:24px"><h2>Done<span>11</span></h2><div class="k">Dark mode<p>Kit</p></div><div class="k">Export to CSV<p>Jun</p></div><div class="k a x">Shorter checkout<p>Moving to Done</p></div><div class="k">Faster start-up<p>Ola</p></div><div class="k">Paste as plain text</div></section>`,
  do: ['Each lane starts 90 to 100px higher than the last, so the board climbs toward Done.', 'The card in motion is the only accent. It tilts 3 degrees and leaves a dashed gap behind.', 'Lanes are a single left hairline, not boxes.'],
  no: 'No lane backgrounds, no coloured tags, no avatars.',
});

web({
  id: 'nodeflow', n: 'Node flow', fam: 'Work', is: 'Automation steps joined by soft cables across the page',
  p: ['Violet grey: 1d1c21 2a2930 ecebf0 a79bdb d9a368', 'Clay: 1f1d1c 2c2927 f0ebe6 dc8a65 87a9c0', 'Mint: 1a1e1d 262b2a e8eeec 7cc0aa d0a062', 'Light: ebebee ffffff 1c1b20 5747a3 9c5413'],
  fd: 'Plus Jakarta Sans|400;500;600;700', v: { r: '12px', rb: '10px', bw: '2px', sh: '0 6px 18px rgb(0 0 0/.22)', sp: '10px' },
  css: `
svg.w{position:absolute;inset:0}.w path{fill:none;stroke:var(--mut);stroke-width:2}.w .l{stroke:var(--ac);stroke-dasharray:5 7;animation:fl 1s linear infinite}@keyframes fl{to{stroke-dashoffset:-12}}
.n{position:absolute;background:var(--sf);border-radius:var(--r);padding:11px 13px;font-size:13px;font-weight:600;box-shadow:var(--sh);line-height:1.35}.n span{display:block;font-weight:400;font-size:12px;color:var(--mut)}
.n::before,.n::after{content:"";position:absolute;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--mut);top:50%;margin-top:-6px}.n::before{left:-6px}.n::after{right:-6px}
.n.s1::before,.n.e::after{display:none}.n.a{background:var(--ac);color:var(--on)}.n.a span{color:var(--on)}.n.a::after,.n.a::before{border-color:var(--ac)}
.d{position:absolute;width:62px;height:62px;rotate:45deg;background:var(--ac2);color:var(--on2);border-radius:10px;display:grid;place-items:center}.d span{rotate:-45deg;font-weight:700;font-size:12px}
.t{position:absolute;left:28px;bottom:26px;right:28px;display:flex;justify-content:space-between;align-items:flex-end}h1{font:700 35px/1.02 var(--fd);letter-spacing:-.05em}.t button{border:2px solid var(--ink);border-radius:var(--rb);padding:10px 16px;font-weight:700}.t button:hover{background:var(--ink);color:var(--bg)}
b.lg{position:absolute;left:28px;top:20px;font-size:15px;font-weight:700}`,
  html: `
<svg class="w" width="600" height="390" viewBox="0 0 600 390"><path class="l" d="M154 116C196 116 196 116 226 116"/><path d="M308 100C350 80 350 62 398 62"/><path class="l" d="M308 132C350 160 350 176 398 176"/><path d="M548 176C600 176 590 230 640 230M548 62h60"/></svg>
<b class="lg">Relay</b>
<div class="n s1" style="left:28px;top:88px;width:126px">New order<span>from the shop</span></div><div class="d" style="left:236px;top:85px"><span>If</span></div>
<div class="n" style="left:398px;top:33px;width:150px">Add to the sheet<span>under $200</span></div><div class="n a" style="left:398px;top:146px;width:150px">Tell the team<span>$200 and over</span></div>
<div class="t"><h1>When this happens,<br>do that</h1><button>Build a flow</button></div>`,
  do: ['Steps are rounded blocks, decisions are a 45 degree square. Shape alone tells them apart.', 'Ports are 12px rings half outside the block. Cables are smooth 2px curves.', 'The live path is dashed and moves. Everything else is still.'],
  no: 'No app logos in circles, no dotted canvas.',
});

web({
  id: 'cellgrid', n: 'Cell grid', fam: 'Work', is: 'The whole site laid out inside spreadsheet cells',
  p: ['Moss: 1b1d1b 262926 e9ece8 94b886', 'Slate: 1c1e21 282b2f e9ebed 86aed0', 'Amber: 1e1d1a 2a2824 eeebe2 d5a652', 'Light: ffffff f1f3f0 1b1d1b 2f6a2b'],
  fd: 'Golos Text|400;500;600', fm: 'Azeret Mono|400;500|monospace', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '30px' },
  css: `
.f{height:36px;display:flex;align-items:center;font:400 12.5px/36px var(--fm);border-bottom:1px solid var(--ln)}.f b{width:64px;text-align:center;border-right:1px solid var(--ln);font-weight:500}.f span{padding-left:14px;color:var(--mut)}.f em{font-style:normal;color:var(--at)}
.g{display:grid;grid-template-columns:34px 142px repeat(4,106px);grid-auto-rows:29.5px}
.g>*{border:solid var(--ln);border-width:0 1px 1px 0;padding:0 9px;line-height:29px;white-space:nowrap;font-size:13px}
.g .h{background:var(--sf);color:var(--mut);text-align:center;font-size:11.5px;padding:0}.g .h.on{color:var(--on);background:var(--ac)}
.g .n{text-align:right;font:400 12px/29px var(--fm)}
.big{grid-column:2/6;grid-row:3/6;font:600 41px/42px var(--fd)!important;letter-spacing:-.05em;padding-top:2px!important;white-space:normal!important;position:relative;outline:2px solid var(--ac);outline-offset:-1px;z-index:1}
.big::after{content:"";position:absolute;right:-4px;bottom:-4px;width:8px;height:8px;background:var(--ac);border:1px solid var(--bg)}
.btn{background:var(--ac);color:var(--on);font-weight:600;text-align:center;cursor:pointer}.btn:hover{filter:brightness(1.1)}
.s2{grid-column:2/5;color:var(--mut)}
.bar{padding:9px!important}.bar i{display:block;height:100%;background:var(--ac);width:var(--w)}
.b{font-weight:600}`,
  html: `
<p class="f"><b>B3</b><span>=<em>CONCAT</em>(“Numbers you can”, “read out loud”)</span></p>
<div class="g"><i class="h"></i>${each(['A', 'B', 'C', 'D', 'E'], (c) => `<i class="h ${c < 'E' ? '' : ''}">${c}</i>`)}
<i class="h">1</i><p class="b">Tabular</p><p>Templates</p><p>Functions</p><p>Pricing</p><p>Sign in</p>
<i class="h on">2</i><h1 class="big">Numbers you can read out loud</h1><p></p><i class="h on">3</i><p></p><i class="h on">4</i><p></p>
<i class="h">5</i><p class="s2">A spreadsheet that names its own formulas.</p><p class="btn">Open a sheet</p><p></p>
<i class="h">6</i><p></p><p></p><p></p><p></p><p></p>
<i class="h">7</i><p class="b">Plan</p><p class="b">People</p><p class="b">Rows</p><p class="b">A month</p><p class="b">Share</p>
<i class="h">8</i><p>Solo</p><p class="n">1</p><p class="n">10,000</p><p class="n">0</p><p class="bar"><i style="--w:62%"></i></p>
<i class="h">9</i><p>Team</p><p class="n">25</p><p class="n">1,000,000</p><p class="n">9</p><p class="bar"><i style="--w:30%"></i></p>
<i class="h">10</i><p>Company</p><p class="n">any</p><p class="n">any</p><p class="n">24</p><p class="bar"><i style="--w:8%"></i></p>
<i class="h">11</i><p></p><p></p><p></p><p></p><p></p></div>`,
  do: ['Every element sits in a cell of one 1px grid with 29px rows, including the navigation.', 'The headline is a merged, selected cell with a 2px outline and a fill handle.', 'The formula bar shows how the headline was made.'],
  no: 'No padding outside the grid, no shadows.',
});

web({
  id: 'blockedit', n: 'Block editor', fam: 'Work', is: 'A writing page with grab handles in the margin',
  p: ['Sage: 20231f 2c302a ebeee8 a0b97b', 'Warm: 232220 2f2d2a efece6 d9905f', 'Cool: 1f2224 2b2f32 e9edef 84b2cf', 'Paper: ffffff f3f2ef 24221f a44a1c'],
  fd: 'Newsreader|400;500|serif', fb: 'Albert Sans|400;500;600', v: { r: '6px', rb: '6px', bw: '1px', sh: '0 10px 30px rgb(0 0 0/.3)', sp: '6px' },
  css: `
.top{display:flex;padding:15px 24px;font-size:12.5px;color:var(--mut);gap:6px}.top b{color:var(--ink);font-weight:500}.top button{margin-left:auto;font-weight:600;color:var(--ink)}
.d{position:absolute;left:112px;top:54px;width:392px}
h1{font:500 37px/1.08 var(--fd);letter-spacing:-.025em;margin-bottom:11px}
.p{font:400 16px/1.5 var(--fd);margin:0 -10px;padding:5px 10px;border-radius:var(--r);position:relative}
.p.on{background:var(--sf)}.p .hd{position:absolute;left:-46px;top:7px;display:flex;gap:4px;color:var(--mut)}
mark{background:color-mix(in srgb,var(--ac) 34%,transparent);color:inherit;border-radius:2px}
.k{display:flex;align-items:center;gap:10px;font:400 14px/27px var(--fb)}.k i{width:15px;height:15px;border:1.5px solid var(--mut);border-radius:4px}.k.y i{background:var(--ac);border-color:var(--ac)}.k.y{color:var(--mut);text-decoration:line-through}
.m{position:absolute;left:140px;top:266px;width:216px;background:var(--sf);border:1px solid var(--ln);border-radius:9px;box-shadow:var(--sh);padding:5px}
.m p{height:32px;display:flex;align-items:center;gap:10px;padding:0 9px;border-radius:5px;font-weight:500}.m p span{margin-left:auto;color:var(--mut);font-weight:400}.m p:first-child{background:var(--ln)}.m p:first-child span{color:color-mix(in srgb,var(--ink) 78%,var(--ln))}.m p:hover{background:var(--ln)}
.sl{position:absolute;left:112px;top:238px;font:400 16px/1.5 var(--fd)}.sl i{display:inline-block;width:1.5px;height:18px;background:var(--ac);vertical-align:-3px}`,
  html: `
<header class="top">Handbook<span>/</span><b>How we write</b><button>Share</button></header>
<article class="d"><h1>How we write</h1><p class="p">Short sentences win. If a word can go, <mark>let it go</mark>.</p>
<div class="p on"><span class="hd">${ic('M8 3v10M3 8h10', 14)}<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor"><path d="M2 3h3v3H2zM7 3h3v3H7zM2 7h3v3H2zM7 7h3v3H7zM2 11h3v3H2zM7 11h3v3H7z"/></svg></span><p class="k y"><i></i>Say what it does first</p><p class="k"><i></i>Read it out loud before you send it</p></div></article>
<p class="sl">/he<i></i></p><div class="m"><p>Heading<span>large</span></p><p>Heading<span>small</span></p><p>Help note<span>indented</span></p></div>`,
  do: ['One 392px column. Handles and the plus sign live in the empty left margin.', 'The block being edited gets a soft fill that extends 10px past the text on both sides.', 'Writing is in a reading serif; the tool’s own words are in a sans.'],
  no: 'No toolbar across the top, no emoji page icon.',
});

web({
  id: 'inboxstack', n: 'Stacked mail', fam: 'Work', is: 'Email as a leaning stack with one open letter',
  p: ['Copper: 1c1b1a 2b2927 efebe5 d88758', 'Blue: 1a1c1f 282c31 e8ebee 7faad8', 'Ash: 1c1c1c 2b2b2a ecebe8 c9c2a8', 'Light: dddeda ffffff 1c1b1a a5461a'],
  fd: 'Gabarito|400;500;600', fb: 'Hanken Grotesk|400;500;600', v: { r: '12px', rb: '8px', bw: '1px', sh: '0 -8px 24px rgb(0 0 0/.2)', sp: '26px' },
  css: `
.top{display:flex;align-items:center;padding:18px 28px;gap:18px;color:var(--mut)}.top b{font:600 18px/1 var(--fd);color:var(--ink);margin-right:auto}
.m{position:absolute;background:var(--sf);border-radius:var(--r) var(--r) 0 0;box-shadow:var(--sh),inset 0 1px 0 var(--ln);height:300px;padding:10px 18px;font-size:13px;display:flex;align-items:flex-start;gap:10px;color:var(--mut);transition:translate .25s}.m b{font-weight:600;color:var(--ink)}.m span{margin-left:auto}.m:hover{translate:0 -8px}
.o{position:absolute;left:44px;right:44px;top:196px;bottom:0;background:var(--sf);border-radius:var(--r) var(--r) 0 0;box-shadow:var(--sh),inset 0 1px 0 var(--ln);padding:20px 24px}
.o h2{font:600 21px/1.1 var(--fd);letter-spacing:-.02em;margin-bottom:3px}.o p{font-size:14px;line-height:1.5}.o .f{color:var(--mut);font-size:13px;margin-bottom:9px;display:flex;justify-content:space-between}
.o footer{display:flex;gap:8px;margin-top:14px}.o button{padding:9px 14px;border-radius:var(--rb);font-weight:600;background:var(--ln)}.o button:first-child{background:var(--ac);color:var(--on)}.o button:hover{filter:brightness(1.1)}
h1{position:absolute;left:28px;top:60px;font:600 26px/1 var(--fd);letter-spacing:-.03em}`,
  html: `
<nav class="top"><b>Pigeon</b><a>How it works</a><a>Pricing</a><a>Sign in</a></nav><h1>One letter at a time</h1>
<div class="m" style="left:104px;right:104px;top:104px"><b>Payroll</b>Your December payslip<span>Fri</span></div><div class="m" style="left:84px;right:84px;top:135px"><b>Lena Fischer</b>Photos from the weekend<span>08:12</span></div><div class="m" style="left:64px;right:64px;top:166px"><b>Building office</b>Lift repair on Tuesday<span>09:40</span></div>
<article class="o"><h2>Can we move Thursday?</h2><p class="f">Tomas Reyes<span>10:26</span></p><p>I have a clash at two. Would four work, or Friday morning? The room is free both times and I can bring the drawings.</p><footer><button>Four works</button><button>Friday morning</button><button>Write back</button></footer></article>`,
  do: ['Waiting messages stack behind the open one, each 20px narrower per side and 31px higher.', 'Only top corners are rounded because the stack goes through the floor.', 'Suggested replies are the words you would send.'],
  no: 'No three-pane inbox, no unread badges.',
});

web({
  id: 'verttabs', n: 'Side tabs', fam: 'Work', is: 'Page tabs turned on their side, the open one joined to the page',
  p: ['Sky and clay: 191b1d 27292c eaebec 86b2d8 d98b64', 'Wheat: 1c1b18 2a2824 eeeae0 d2b064 8ca894', 'Orchid grey: 1c1a1d 2a272b ede9ee c293b6 90a4b8', 'Light: d9dbdc ffffff 1a1b1d 245f92 a9481d'],
  fd: 'Rethink Sans|400;500;600;700', v: { r: '14px', rb: '8px', bw: '0px', sh: 'none', sp: '10px' },
  css: `
.r{position:absolute;left:0;top:0;bottom:0;width:62px;padding:16px 0 0 14px;display:flex;flex-direction:column;gap:4px}
.r a{writing-mode:vertical-rl;rotate:180deg;width:48px;padding:15px 0;display:flex;justify-content:center;border-radius:0 12px 12px 0;font-weight:500;font-size:13.5px;color:var(--mb);text-align:center;line-height:48px}
.r a:hover{color:var(--ib)}.r a.on{background:var(--sf);color:var(--ink);font-weight:700}
.p{position:absolute;left:62px;top:0;right:0;bottom:0;background:var(--sf);color:var(--ink);padding:26px 32px}
.p b.l{font-weight:700;font-size:15px}
h1{font:600 43px/1 var(--fd);letter-spacing:-.05em;margin:52px 0 14px;width:380px}.p>p{color:var(--mut);font-size:15px;width:300px}
.f{position:absolute;left:32px;right:0;bottom:0;height:112px;display:grid;grid-template-columns:repeat(3,1fr) 34px;border-top:1px solid var(--ln)}.f div{padding:16px 12px 0 0;font-weight:600;font-size:14px;line-height:1.3}.f div+div{border-left:1px solid var(--ln);padding-left:14px}.f span{display:block;font-weight:400;font-size:12.5px;color:var(--mut);margin-top:3px}
.sq{position:absolute;right:34px;top:26px}
.sq a{display:inline-block;padding:9px 14px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:700;font-size:13px}.sq a:hover{filter:brightness(1.1)}
.art{position:absolute;right:34px;top:88px}`,
  html: `
<nav class="r"><a class="on">Overview</a><a>Reports</a><a>Pricing</a><a>Help</a></nav>
<main class="p"><b class="l">Plumb</b><div class="sq"><a>Book a call</a></div><h1>Books that close themselves</h1><p>Month end in an afternoon. Your accountant gets a clean file, not a folder.</p>
<div class="art">${svg(84, 128, `${rep(6, i => `<path d="M0 ${i * 22 + 4}h${[84, 62, 74, 40, 84, 52][i]}v10H0z" fill="var(--${i === 3 ? 'ac2' : 'ln'})"/>`)}`)}</div>
<footer class="f"><div>Matches receipts<span>to card payments</span></div><div>Flags the odd ones<span>before they cost you</span></div><div>Files on time<span>in 21 countries</span></div><div></div></footer></main>`,
  do: ['Tabs run vertically down the left edge. The open tab shares its colour with the page and has no seam.', 'The frame is darker than the page, and shows only on the left.', 'Three facts sit on the bottom rule, divided by hairlines.'],
  no: 'No icons in the tabs, no header bar.',
});
}

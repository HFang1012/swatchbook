/* Websites: work tools */
{
web({
  id: 'openrow', n: 'Open row', fam: 'Work', is: 'A landing page that is one long list with a row opened',
  p: ['Honey: 232528 33363b eef0f2 e4b45e', 'Violet: 090a0c 1c1d23 ebebf2 a99fe6', 'Fern: 383c3a 474c49 eef2ef 98cfa8', 'Light: ffffff e9ecec 191c1e 7c5206'],
  fd: 'Pontano Sans|400;500;600;700', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.r{height:33px;display:grid;grid-template-columns:78px 1fr auto;align-items:center;padding:0 26px;border-bottom:1px solid var(--ln);font-size:14px;color:var(--mb);cursor:pointer}.r b{color:var(--ib);font-weight:600}.r:hover b{color:var(--at)}.r span{font-size:13px}.r del{text-decoration-color:var(--ac)}
.h{height:192px;background:var(--sf);color:var(--ink);position:relative;padding:25px 26px}.h>span{color:var(--mut);font-size:14px}.h h1{position:absolute;left:104px;top:20px;font:500 41px/43px var(--fd);letter-spacing:-.04em}
.h dl{position:absolute;left:104px;bottom:20px;display:flex;gap:28px;font-size:13.5px}.h dt{color:var(--mut)}.h dd{margin:0;font-weight:600}
.h button{position:absolute;right:0;top:0;bottom:0;width:92px;background:var(--ac);color:var(--on);font-weight:700;font-size:16px;writing-mode:vertical-rl;text-align:center}.h button:hover{width:102px}`,
  html: `
<div class="r"><b>Handrail</b><span>Plan, build and ship from one list</span><span>Sign in</span></div>
<div class="r"><span>HR-1</span><del>Stop using four tools for this</del><span>Done</span></div>
<section class="h"><span>HR-2</span><h1>The shortest path<br>from idea to done</h1><dl><div><dt>Who</dt><dd>Your team</dd></div><div><dt>Due</dt><dd>This week</dd></div><div><dt>Size</dt><dd>Two minutes</dd></div></dl><button>Start free</button></section>
${each([['HR-3', 'Features', 'Everything it does, one page'], ['HR-4', 'Customers', 'Ask any of these 40 teams'], ['HR-5', 'Prices', 'Free up to ten people'], ['HR-6', 'Changes', 'Last one on Thursday']], ([a, b, c]) => `<div class="r"><span>${a}</span><b>${b}</b><span>${c}</span></div>`)}`,
  do: ['The page is a task list. The headline is the title of the row that happens to be open.', 'Menu links are ordinary rows, 33px tall, with ids and notes.', 'The button is the open row’s last cell: full height, text turned on its side.'],
  no: 'No screenshot of the product, no hero centred above it, no top menu.',
});

web({
  id: 'launcherweb', n: 'Key caps', fam: 'Work', is: 'A search launcher with real key shapes',
  p: ['Steel: 242e3f 353f51 e8ecef b1d6f2', 'Clay: 070605 1d1c1a efece6 dd8a64', 'Olive: 0a0c08 383a36 ebeee4 b3be5d', 'Light: c9cdce f3f5f5 1c1c1a a9461f'],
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
  p: ['Sky: 3d3e41 4d4e51 ebebec 72aee6 e08b60', 'Coral: 2f2d2d 403e3e efebea f17f6a 86a7c4', 'Leaf: 090c09 373a37 ebeeea b6deae d1a45e', 'Light: ffffff ebecec 1b1c1e 1767a8 b5491d'],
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
  p: ['Terracotta: 3e3e3e 4e4e4e eeece7 ee8354', 'Sea: 333638 15181a e7ecee aadaeb', 'Straw: 070705 1c1c19 eeece1 d3bb6b', 'Light: f4f4f2 dcdedc 1a1a1a a6431b'],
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
  id: 'freespace', n: 'Free space', fam: 'Work', is: 'A calendar that draws the gaps instead of the meetings',
  p: ['Lilac: 35353a ebeaf0 1d1c22 bba7e8', 'Moss: 0d0e0c e9ebe4 1a1c17 a8c07a', 'Peach: 26292b eceae8 1c1b1a eaa47e', 'Light: d9dcdc ffffff 1a1c1d 6a4bb4'],
  fd: 'Kanit|300;400;500', v: { r: '3px', rb: '3px', bw: '0px', sh: 'none', sp: '4px' },
  css: `
h1{position:absolute;left:24px;top:18px;font:300 30px/1.1 var(--fd);color:var(--ib)}.p{position:absolute;right:24px;top:27px;font-size:14px;color:var(--mb);font-weight:300}
.c{position:absolute;top:70px;height:288px;width:108px;left:calc(24px + var(--d)*111px)}.c>*{position:absolute;left:0;right:0;top:calc(var(--a)*36px);height:calc(var(--n)*36px - 3px)}
.c span{color:var(--mb);font-size:12px;font-weight:300;padding:3px 10px;border-top:1px solid color-mix(in srgb,var(--ib) 22%,transparent)}
.c a{background:var(--sf);color:var(--ink);border-radius:var(--r);font-size:14.5px;padding:0 10px;display:flex;align-items:center;line-height:1}.c a.t{font-size:11.5px}.c a.w{align-items:flex-start;padding-top:9px;font-size:17px}.c a:hover{background:var(--ac);color:var(--on)}
.c button{background:var(--ac);color:var(--on);border-radius:var(--r);padding:10px;font-weight:400;font-size:14px;line-height:1.25;white-space:normal;text-align:left;display:flex;flex-direction:column;justify-content:space-between}.c button b{font:300 44px/.9 var(--fd)}.c button:hover{box-shadow:0 0 0 3px var(--ib)}
.f{position:absolute;left:24px;bottom:8px;display:flex;font-size:13px;color:var(--ib)}.f span{width:111px;padding-left:10px}`,
  html: `
<h1>Ten free hours this week</h1><p class="p">Only Friday has room to think.</p>
${each([[[0, 1, '', '1 h'], [1, 2.5, 'Planning'], [3.5, .75, '', '45 min'], [4.25, 3.75, 'Interviews']], [[0, 2, 'Design review'], [2, 1.5, '', '1 h 30'], [3.5, 2.5, 'Budget'], [6, .5, '', '30 min'], [6.5, 1.5, 'Email']], [[0, 4, 'Workshop'], [4, 1, '', '1 h'], [5, 3, 'Support']], [[0, .5, '', '30 min'], [.5, 2.5, 'Hiring'], [3, 1, '', '1 h'], [4, 4, 'Site visit']], [[0, 2, 'Release'], [2, 3, 'go'], [5, 2, 'Demo'], [7, 1, '', '1 h']]], (c, d) => `<div class="c" style="--d:${d}">${each(c, ([a, n, b, t]) => b === 'go' ? `<button style="--a:${a};--n:${n}"><b>3 h</b>Hold it for yourself</button>` : b ? `<span style="--a:${a};--n:${n}">${b}</span>` : `<a class="${n > 1.2 ? 'w' : n < .7 ? 't' : ''}" style="--a:${a};--n:${n}">${t}</a>`)}</div>`)}
<div class="f">${each(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], d => `<span>${d}</span>`)}</div>`,
  do: ['Free time is solid and light. Meetings are only a hairline and a quiet name.', 'Blocks state their length, not their start time, and are drawn to scale at 36px an hour.', 'The longest gap is the button.'],
  no: 'No coloured event cards, no hour lines, no toolbar.',
});

web({
  id: 'lanes', n: 'Sliding lanes', fam: 'Work', is: 'A board whose lanes start at different heights',
  p: ['Slate blue: 333539 15171a e9ebee 87abd6', 'Rust: 413e3b 514e4b efeae4 d88359', 'Jade: 2b2f2d 3b403d e8edea 68bb91', 'Light: dae8f8 ffffff 1b1d20 28609c'],
  fd: 'Red Hat Display|500;600;700', fb: 'Red Hat Text|400;500', v: { r: '9px', rb: '9px', bw: '1px', sh: '0 1px 2px rgb(0 0 0/.25)', sp: '8px' },
  css: `
.t{position:absolute;left:26px;top:22px;width:290px}.t b{font:700 15px/1 var(--fd)}h1{font:600 35px/1 var(--fd);letter-spacing:-.045em;margin:34px 0 12px}.t p{color:var(--mut);font-size:14px;width:200px}
.go{position:absolute;left:26px;bottom:26px;border:1.5px dashed var(--ac);color:var(--at);padding:15px 22px;border-radius:var(--rb);font:700 14px/1 var(--fd)}.go:hover{background:var(--ac);color:var(--on);rotate:-3deg}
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
  p: ['Violet grey: 352839 46394a ecebf0 a79bdb d9a368', 'Clay: 080606 1d1b1a f0ebe6 e9875a 87a9c0', 'Mint: 080c0b 363a39 e8eeec adddcd d0a062', 'Light: dfe1e0 ffffff 1c1b20 5747a3 9c5413'],
  fd: 'Plus Jakarta Sans|400;500;600;700', v: { r: '12px', rb: '10px', bw: '2px', sh: '0 6px 18px rgb(0 0 0/.22)', sp: '10px' },
  css: `
svg.w{position:absolute;inset:0}.w path{fill:none;stroke:var(--mut);stroke-width:2}.w .l{stroke:var(--ac);stroke-dasharray:5 7;animation:fl 1s linear infinite}@keyframes fl{to{stroke-dashoffset:-12}}
.n{position:absolute;background:var(--sf);border-radius:var(--r);padding:11px 13px;font-size:13px;font-weight:600;box-shadow:var(--sh);line-height:1.35}.n span{display:block;font-weight:400;font-size:12px;color:var(--mut)}
.n::before,.n::after{content:"";position:absolute;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--mut);top:50%;margin-top:-6px}.n::before{left:-6px}.n::after{right:-6px}
.n.s1::before,.n.e::after{display:none}.n.a{background:var(--ac);color:var(--on)}.n.a span{color:var(--on)}.n.a::after,.n.a::before{border-color:var(--ac)}
.d{position:absolute;width:62px;height:62px;rotate:45deg;background:var(--ac2);color:var(--on2);border-radius:10px;display:grid;place-items:center}.d span{rotate:-45deg;font-weight:700;font-size:12px}
.t{position:absolute;left:28px;bottom:26px;right:28px;display:flex;justify-content:space-between;align-items:flex-end}h1{font:700 35px/1.02 var(--fd);letter-spacing:-.05em}.t button{background:var(--ib);color:var(--bg);padding:12px 28px;font-weight:700;clip-path:polygon(17px 0,calc(100% - 17px) 0,100% 50%,calc(100% - 17px) 100%,17px 100%,0 50%)}.t button:hover{background:var(--ac);color:var(--on)}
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
  p: ['Moss: 1e3329 2e4439 e9ece8 94b886', 'Slate: 333539 15171a e9ebed b3d6f3', 'Amber: 3f3e3b 4f4e4b eeebe2 d5a652', 'Light: c9cdce f3f5f5 1b1d1b 2f6a2b'],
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
  id: 'typeladder', n: 'Type ladder', fam: 'Work', is: 'Writing tool with its text styles wired to the page',
  p: ['Rust: 242423 efeee9 1f1e1b dd8a62', 'Sea: 3b4043 eef1f2 1b2022 8cc7cd', 'Leaf: 0b0c0a eceee7 1b1d17 b3c97f', 'Light: dfe1e0 ffffff 1c1d1c a5431c'],
  fd: 'Roboto Serif|300;400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: '0 0 40px rgb(0 0 0/.22)', sp: '10px' },
  css: `
.l a{position:absolute;right:348px;color:var(--mb);white-space:nowrap;line-height:1;translate:0 -50%}.l a:hover{color:var(--ib)}.l .o{color:var(--ib)}
svg.w{position:absolute;left:0;top:0;pointer-events:none}.w path{fill:none;stroke:color-mix(in srgb,var(--ib) 30%,transparent)}.w .o{stroke:var(--ac);stroke-width:2.5}
.d{position:absolute;left:318px;top:26px;right:0;bottom:0;background:var(--sf);color:var(--ink);box-shadow:var(--sh);padding:32px 34px 0 30px}
.d h1{font:500 24px/1.1 var(--fd);letter-spacing:-.02em}.d .e{font-weight:300;font-size:16px;line-height:1.45;margin-top:12px}.d p{font-size:12.5px;line-height:1.6;margin-top:12px}.d h2{font-weight:600;font-size:17px;margin:15px 0 0;box-shadow:0 0 0 5px var(--sf),0 0 0 7px var(--ac);width:max-content}.d small{display:block;font-size:11px;color:var(--mut);margin-top:16px}
.d button{position:absolute;right:0;top:0;width:58px;height:58px;background:linear-gradient(225deg,var(--bg) 50%,var(--ac) 50.5%);color:var(--on)}.d button svg{position:absolute;left:9px;bottom:9px}.d button:hover{width:68px;height:68px}
.b{position:absolute;left:30px;bottom:24px;font-size:13px;color:var(--mb)}.b b{color:var(--ib);font-weight:600}`,
  html: `
<nav class="l">${each([['Title', 58, 50, 300], ['Lead', 122, 26, 300], ['Text', 171, 18, 400], ['Heading', 221, 31, 600], ['Note', 270, 14, 400]], ([t, y, s, w], i) => `<a class="${i === 3 ? 'o' : ''}" style="top:${y}px;font-size:${s}px;font-weight:${w}">${t}</a>`)}</nav>
${svg(600, 390, each([[58, 73], [122, 132], [171, 196], [221, 250], [270, 352]], ([a, b], i) => `<path class="${i === 3 ? 'o' : ''}" d="M262 ${a}C292 ${a} 292 ${b} 324 ${b}h16"/>`), 'class="w"')}
<article class="d"><h1>How we write</h1><p class="e">Short sentences win. If a word can go, let it go.</p><p>Say what a thing does before you say how it works. Read it out loud once, then send it.</p><h2>When it is bad news</h2><p>Put it first. Say what happens next, and who to ask.</p><small>Changed by Mina on Tuesday</small><button aria-label="Turn the page">${ic('M8 3v10M3 8h10', 15, 1.8)}</button></article>
<p class="b"><b>Margin</b>, a place to write it down</p>`,
  do: ['The style menu is five words set in their own style, each wired to where the page uses it.', 'The style under the cursor gets the accent wire and a 2px frame on the page.', 'New page is the folded top corner of the sheet.'],
  no: 'No floating toolbar, no slash menu, no block handles.',
});

web({
  id: 'inboxstack', n: 'Stacked mail', fam: 'Work', is: 'Email as a leaning stack with one open letter',
  p: ['Copper: 363534 181716 efebe5 d88758', 'Blue: 090b0e 37393d e8ebee 7faad8', 'Ash: 060606 1c1c1c ecebe8 cec297', 'Light: ffffff ebecec 1c1b1a a5461a'],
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
  id: 'stairindex', n: 'Stair index', fam: 'Work', is: 'Company page with menu tabs that step outward',
  p: ['Marigold: 0c0d0e 2a2c2f eff0f1 e5ae4e 8aa4bd', 'Rose: 3a3939 232222 f2eff0 dd94a1 a5b3a0', 'Glacier: 1b2023 323a3f ebf0f2 9fcbd8 d8a87c', 'Light: c9cdce f3f5f5 191c1d 855608 3a5f80'],
  fd: 'Unbounded|300;400;500', fb: 'Hind Madurai|400;500;600', v: { r: '0px', rb: '0px', bw: '0px', sh: '6px 0 18px rgb(0 0 0/.22)', sp: '10px' },
  css: `
.p{position:absolute;left:0;top:0;width:436px;bottom:62px;background:var(--sf);color:var(--ink);padding:26px 30px;box-shadow:var(--sh)}.p>b{font:500 14px/1 var(--fd)}.p h1{font:300 34px/42px var(--fd);letter-spacing:-.05em;margin-top:34px}
.p dl{position:absolute;left:30px;bottom:24px;display:flex;gap:30px}.p dt{font:400 22px/1.3 var(--fd);letter-spacing:-.04em}.p dd{margin:0;font-size:14px;color:var(--mut);line-height:1.3}
nav a{position:absolute;left:436px;width:var(--w);height:66px;top:calc(var(--i)*65.6px);padding:0 0 0 18px;font-weight:500;font-size:15.5px;display:flex;align-items:center;background:var(--g);color:var(--k)}nav a:hover{width:calc(var(--w) + 8px)}
.c{position:absolute;left:0;right:0;bottom:0;height:62px;background:var(--ac);color:var(--on);font:400 17px/62px var(--fd);letter-spacing:-.03em;padding:0 30px;display:flex;justify-content:space-between}.c span{font:500 15px/62px var(--fb);letter-spacing:0}.c:hover{background:color-mix(in srgb,var(--ac) 86%,var(--ib))}`,
  html: `
<nav>${each([['Overview', 96, 'var(--sf)', 'var(--ink)'], ['Reports', 113, 'color-mix(in srgb,var(--sf) 84%,var(--ib))', 'var(--ink)'], ['Prices', 130, 'color-mix(in srgb,var(--sf) 60%,var(--bg))', 'var(--ink)'], ['People', 147, 'color-mix(in srgb,var(--sf) 32%,var(--bg))', 'var(--ib)'], ['Help', 164, 'var(--ac2)', 'var(--on2)']], ([t, w, g, k], i) => `<a style="--i:${i};--w:${w}px;--g:${g};--k:${k}">${t}</a>`)}</nav>
<section class="p"><b>Plumb</b><h1>Books that close themselves</h1><dl><div><dt>3 hours</dt><dd>for month end, was three days</dd></div><div><dt>21</dt><dd>countries filed on time</dd></div></dl></section>
<button class="c">Book a call<span>Twenty minutes, no slides</span></button>`,
  do: ['Menu tabs grow by 17px each step, so the right edge is a staircase.', 'The first tab shares the page colour and joins it. The rest fade back, and Help keeps the second accent.', 'The button is the whole bottom edge, 62px tall, with a second line at its far end.'],
  no: 'No rounded tabs, no line under the active item, no button shorter than the page.',
});
}

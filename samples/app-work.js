/* Desktop apps: everyday work */
{
const TK = 'M3 8.500l3.500 3.500L13 4.500', PL = 'M8 3v10M3 8h10', MAG = 'M7 2.500a4.500 4.500 0 1 0 .1 0M10.500 10.500L14 14';

app({
  id: 'issuerows', n: 'Issue rows', fam: 'Work', is: 'A fast issue list with status drawn as filling pies',
  p: ['Graphite: 1b1c1e 242628 e7e8ea 8b9fe0 d9a457', 'Clay: 1c1b1a 272523 ebe8e4 d9845f 8fae9f', 'Pine: 1a1d1b 242826 e7ebe8 77b892 cf9c63', 'Light: fbfbfb f1f1f3 1b1c1e 4657b0 8f5a0a'],
  fd: 'SUSE|400;500;600', v: { r: '8px', rb: '6px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.l{position:absolute;left:0;top:0;bottom:0;width:52px;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:14px;color:var(--mut)}.l a{width:34px;height:34px;border-radius:var(--r);display:grid;place-items:center}.l a:hover{color:var(--ink)}.l a.on{background:var(--sf);color:var(--ink)}.l b{width:26px;height:26px;border-radius:7px;background:var(--ac);color:var(--on);font-weight:600;font-size:14px;line-height:26px;text-align:center;margin-bottom:10px}
.h{position:absolute;left:62px;right:18px;top:0;height:52px;display:flex;align-items:center;gap:6px}.h h1{font-weight:600;font-size:17px;letter-spacing:-.02em;margin-right:12px}.h a{padding:4px 10px;border-radius:var(--rb);color:var(--mut)}.h a.on{color:var(--ink);background:var(--sf)}.h .wc{margin-left:auto;color:var(--mut)}
.g{position:absolute;left:62px;right:0;top:52px}.g h2{height:30px;display:flex;align-items:center;gap:8px;padding:0 12px;background:var(--sf);border-radius:var(--rb) 0 0 var(--rb);font-weight:500}.g h2 span{color:var(--mut);font-weight:400}
.g p{height:34px;display:flex;align-items:center;gap:11px;padding:0 18px 0 12px;border-radius:var(--rb) 0 0 var(--rb);white-space:nowrap}.g p>span{color:var(--mut);width:46px}.g p em{margin-left:auto;font-style:normal;color:var(--mut)}.g p i{font-style:normal;color:var(--mut);width:56px;text-align:right}.g p:hover{background:var(--sf)}.g p.on{box-shadow:inset 0 0 0 1px var(--ac)}.g p.d{color:var(--mut);text-decoration:line-through;text-decoration-color:var(--ln)}`,
  html: (() => { const P = v => svg(16, 16, `<circle cx="8" cy="8" r="6.250" fill="none" stroke="var(--${v ? v === 4 ? 'mut' : 'ac' : 'mut'})" stroke-width="1.500" ${v ? '' : 'stroke-dasharray="2.200 2.100"'}/>${v === 4 ? '<circle cx="8" cy="8" r="6.500" fill="var(--mut)"/><path d="M5 8.200l2.200 2.200L11 6" fill="none" stroke="var(--bg)" stroke-width="1.500"/>' : v ? `<path d="M8 8V4.500${v === 1 ? 'a3.500 3.500 0 0 1 3.500 3.500' : v === 2 ? 'a3.500 3.500 0 0 1 0 7' : 'a3.500 3.500 0 1 1-3.500 3.500'}z" fill="var(--ac)"/>` : ''}`); const R = (id, t, v, who, d, c) => `<p class="${c || ''}">${P(v)}<span>${id}</span>${t}<em>${who}</em><i>${d}</i></p>`; return `
<nav class="l"><b>H</b><a>${ic('M2.500 8.500h3l1 2h3l1-2h3M2.500 8.500L4.500 3h7l2 5.500V13h-11z', 18)}</a><a class="on">${ic('M3 4.500h10M3 8h10M3 11.500h10', 18)}</a><a>${ic('M8 2l6 3-6 3-6-3zM2 8.500l6 3 6-3', 18)}</a><a>${ic(MAG, 18)}</a></nav>
<header class="h"><h1>Checkout</h1><a class="on">This week</a><a>Next</a><a>Everything</a>${wc('thin')}</header>
<section class="g"><h2>${P(2)}Being worked on<span>3</span></h2>${R('CH-88', 'Card form loses the postcode', 3, 'Amir', 'today', 'on')}${R('CH-91', 'Show the total before the last step', 2, 'Lise', 'Fri')}${R('CH-93', 'Slow on old laptops', 1, 'Amir', 'Fri')}<h2>${P(0)}Not started<span>2</span></h2>${R('CH-95', 'Let people pay in two goes', 0, 'Nobody', '')}${R('CH-96', 'Receipt email in Polish', 0, 'Kasia', '9 Jan')}<h2>${P(4)}Finished<span>12</span></h2>${R('CH-84', 'Wrong tax for Jersey', 4, 'Lise', 'Mon', 'd')}</section>`; })(),
  do: ['Status is a 16px pie that fills by quarters. Not started is a dashed ring.', 'Group headings are 30px bands that run off the right edge.', 'The focused row gets a 1px accent outline, never a fill.'],
  no: 'No coloured priority tags, no avatars in every row.',
});

app({
  id: 'threepane', n: 'Three-pane mail', fam: 'Work', is: 'Mail with unread marked by weight and one open letter',
  p: ['Paper blue: 1a1c1f 23262a e7eaed 7fb0dd d59a5f', 'Sand: 1c1b19 272522 ece9e2 d6a35c 87a8b4', 'Heather: 1c1b1e 27252a ebe9ed b093c9 9fb57c', 'Light: eef0f2 ffffff 1a1c1f 1f609c 94520f'],
  fd: 'Albert Sans|400;500;600;700', v: { r: '12px', rb: '8px', bw: '0px', sh: '0 4px 18px rgb(0 0 0/.22)', sp: '6px' },
  css: `
.n{position:absolute;left:16px;top:16px;width:92px}.n .wc{color:var(--mut);margin-bottom:22px}.n a{display:flex;justify-content:space-between;line-height:30px;color:var(--mut)}.n a.on{color:var(--ink);font-weight:600}.n a b{font-weight:500;color:var(--at)}
.w{position:absolute;left:16px;bottom:16px;height:34px;padding:0 14px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:600}
.l{position:absolute;left:124px;top:12px;width:186px}.l a{display:block;padding:9px 12px;border-radius:9px;color:var(--mut);line-height:1.35}.l a b{display:flex;justify-content:space-between;font-weight:500}.l a span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l a i{font-style:normal;font-weight:400;font-size:12px}.l a.u b{color:var(--ink);font-weight:700}.l a.u span{color:var(--ink)}.l a.on{background:var(--sf)}.l a:hover{background:var(--sf)}
.m{position:absolute;left:322px;right:12px;top:12px;bottom:12px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);padding:20px 22px;display:flex;flex-direction:column}.m h1{font-weight:600;font-size:21px;line-height:1.2;letter-spacing:-.03em}.m h1+p{color:var(--mut);margin:5px 0 15px}.m p{line-height:1.55;margin-bottom:9px;font-size:13.5px}
.t{border-top:1px solid var(--ln);border-bottom:1px solid var(--ln);display:flex;justify-content:space-between;padding:8px 0;margin-top:3px}.t span{color:var(--mut)}
.r{margin-top:auto;display:flex;gap:16px;font-weight:600}.r button:first-child{color:var(--at)}`,
  html: `
<nav class="n">${wc('line')}<a class="on">Inbox<b>4</b></a><a>Later<b></b></a><a>Sent</a><a>Bills<b>1</b></a><a>Old</a></nav><button class="w">Write</button>
<section class="l">${each([['Grace Lin', '9:12', 'Keys for the new office', 'u on'], ['Oak & Sons', '8:40', 'Your quote, with two options', 'u'], ['Dev team', 'Tue', 'Friday’s release moved to noon', ''], ['Ravi', 'Tue', 'Lunch? I found the place', 'u'], ['City Water', 'Mon', 'Reading due by the 30th', ''], ['Mum', 'Sun', 'Photos from the garden', '']], ([a, d, t, c]) => `<a class="${c}"><b>${a}<i>${d}</i></b><span>${t}</span></a>`)}</section>
<article class="m"><h1>Keys for the new office</h1><p>Grace Lin to you and Ravi</p><p>Three sets are at the front desk under your name. The back door sticks in the cold, so lift and then turn.</p><p>I’ve attached the alarm steps. Please don’t forward them.</p><p class="t">Alarm steps<span>1 page</span></p><div class="r"><button>Reply</button><button>Put away</button><button>Remind me</button></div></article>`,
  do: ['Only the open letter has a surface. Folders and list sit straight on the window.', 'Unread is bold, read is muted. No dots.', 'Actions are words at the foot of the letter.'],
  no: 'No avatars, no checkbox column, no toolbar of twelve icons.',
});

app({
  id: 'weekslab', n: 'Week slab', fam: 'Work', is: 'A calendar week where past hours are shaded and free time is clear',
  p: ['Marine: 1a1c20 23262b e7e9ee 7a9fe0 d8935c', 'Olive: 1b1c18 262821 e9eae0 b0b663 7fa8b2', 'Brick: 1c1a19 282423 ece7e4 d5785c 91a7b6', 'Light: ffffff f0f2f6 1a1c20 2b55a5 9a480f'],
  fd: 'Be Vietnam Pro|400;500;600', v: { r: '6px', rb: '99px', bw: '2px', sh: 'none', sp: '4px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:50px;display:flex;align-items:center;gap:10px}.h h1{font-weight:500;font-size:20px;letter-spacing:-.04em}.h h1 span{color:var(--mut)}.h button{padding:5px 13px;border-radius:var(--rb);background:var(--sf);font-weight:500}.h .wc{margin-left:auto;color:var(--mut)}
.d{position:absolute;left:52px;right:0;top:50px;height:30px;display:grid;grid-template-columns:repeat(5,1fr)}.d span{color:var(--mut);padding-left:8px}.d span.on{color:var(--ink);font-weight:600}
.g{position:absolute;left:52px;right:0;top:80px;bottom:0;background:linear-gradient(var(--ln) 1px,transparent 1px) 0 0/100% 34.400px,var(--bg)}
.g .p{position:absolute;left:0;top:0;bottom:0;width:20%;background:repeating-linear-gradient(135deg,var(--ln) 0 1px,transparent 1px 7px);opacity:.7}.g .p+.p{left:20%;bottom:auto;height:112px}
.t{position:absolute;left:0;width:42px;text-align:right;font-size:12px;color:var(--mut);top:73px;line-height:14px}.t span{display:block;height:34.400px}
.e{position:absolute;left:calc(var(--d)*20% + 2px);width:calc(20% - 6px);top:calc(var(--a)*34.400px + 2px);height:calc(var(--l)*34.400px - 3px);background:var(--sf);border-radius:var(--r);padding:5px 8px;font-weight:500;font-size:12.5px;line-height:1.3;transition:.15s;box-shadow:inset 0 0 0 1px var(--ln)}.e span{display:block;font-weight:400;color:var(--mut)}.e:hover{filter:brightness(1.15)}.e.a{background:var(--ac);color:var(--on)}.e.a span{color:var(--on)}.e.b{background:var(--ac2);color:var(--on2)}.e.b span{color:var(--on2)}
.w{position:absolute;left:20%;width:20%;top:112px;height:2px;background:var(--ink)}.w::before{content:"";position:absolute;left:0;top:-5px;width:3px;height:12px;background:var(--ink)}`,
  html: `
<header class="h"><h1>January <span>week 2</span></h1><button>Today</button>${wc('half')}</header><p class="d"><span>Mon 5</span><span class="on">Tue 6</span><span>Wed 7</span><span>Thu 8</span><span>Fri 9</span></p>
<p class="t">${each(['9', '10', '11', '12', '1', '2', '3', '4', '5'], h => `<span>${h}</span>`)}</p>
<section class="g"><i class="p"></i><i class="p"></i>${each([[0, 0, 1, 'Standup'], [0, 2, 2, 'Budget review', 'with Joan'], [1, 1, 1.500, 'Hiring call'], [1, 4, 2, 'Write the plan', 'no calls', 'a'], [1, 7, 1, 'Dentist', '', 'b'], [2, 0, 1, 'Standup'], [2, 2, 3, 'Workshop', 'Room 2, bring a laptop'], [3, 1, 2, 'Write the plan', 'no calls', 'a'], [3, 5, 1, 'Coffee, Sam', '', 'b'], [4, 0, 1, 'Standup'], [4, 4, 3, 'Release', 'nothing else']], ([d, a, l, t, s, c]) => `<div class="e ${c || ''}" style="--d:${d};--a:${a};--l:${l}">${t}${s ? `<span>${s}</span>` : ''}</div>`)}<i class="w"></i></section>`,
  do: ['Time that has passed is hatched with 1px lines, so what’s left is obvious.', 'Work you protect is the first accent, life is the second, meetings are grey.', 'The now line only crosses today, with a 12px tick at its start.'],
  no: 'No rainbow calendars, no month sidebar.',
});

app({
  id: 'roomchat', n: 'Room chat', fam: 'Work', is: 'Team chat with messages grouped into quiet rooms',
  p: ['Lagoon: 1a1d1e 242829 e6ebec 6bb4b8 dd8f66', 'Lilac: 1c1b1f 27262b ebe9ee aa9adb 8fb589', 'Straw: 1c1b18 272520 ebe9df d0ac58 7fa5bd', 'Light: f2f5f5 ffffff 1a1d1e 1b676b a5481a'],
  fd: 'Nunito Sans|400;600;700', v: { r: '18px', rb: '99px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
.n{position:absolute;left:0;top:0;bottom:0;width:134px;padding:16px 0 0 16px}.n .wc{color:var(--mut);margin-bottom:18px}.n a{display:flex;align-items:center;gap:8px;height:31px;color:var(--mut)}.n a.u{color:var(--ink);font-weight:700}.n a.on{color:var(--ink);font-weight:600}.n a.on::before{content:"";width:16px;height:8px;border-radius:0 9px 9px 0;background:var(--ac);margin-left:-16px}.n p{color:var(--mut);font-size:12px;margin:12px 0 2px}.n i{font-style:normal;margin-left:auto;margin-right:14px;background:var(--ac2);color:var(--on2);border-radius:9px;font-size:12px;line-height:18px;padding:0 7px}
.m{position:absolute;left:134px;right:0;top:0;bottom:0;background:var(--sf);border-radius:var(--r) 0 0 var(--r);padding:16px 22px}.m header{display:flex;align-items:baseline;gap:10px;margin-bottom:15px}.m header b{font-weight:700;font-size:16px;letter-spacing:-.02em}.m header span{color:var(--mut)}
.g{display:grid;grid-template-columns:32px 1fr;gap:0 11px;margin-bottom:12px}.g>i{width:32px;height:32px;background:var(--c);grid-row:span 3}.g>b{font-weight:700;line-height:17px;font-size:13px}.g>b span{font-weight:400;color:var(--mut);margin-left:7px;font-size:12px}.g p{line-height:1.45;font-size:13.5px}
.g .r{display:flex;gap:6px;margin-top:5px}.g .r span{height:24px;padding:0 9px;border-radius:var(--rb);background:var(--bg);color:var(--ib);font-size:12px;line-height:24px}.g .r .me{background:var(--ac);color:var(--on);font-weight:600}
.i{position:absolute;left:16px;right:16px;bottom:16px;height:42px;border-radius:var(--rb);background:var(--bg);display:flex;align-items:center;padding:0 5px 0 17px;color:var(--mb)}.i button{margin-left:auto;width:32px;height:32px;border-radius:50%;background:var(--ac);color:var(--on);display:grid;place-items:center}`,
  html: `
<nav class="n">${wc('x')}<a>Everyone</a><a class="on">Launch</a><a class="u">Support<i>3</i></a><a>Design</a><p>People</p><a class="u">Bea<i>1</i></a><a>Omar</a><a>Tess and Lee</a></nav>
<main class="m"><header><b>Launch</b><span>6 people, 9 January</span></header>
<div class="g"><i style="--c:var(--ac2);border-radius:50% 50% 50% 4px"></i><b>Bea<span>10:02</span></b><p>The new page is up on the test site. The price table still wraps on small screens.</p><div class="r"><span class="me">Seen, 4</span><span>On it, 1</span></div></div>
<div class="g"><i style="--c:var(--ac);border-radius:10px"></i><b>Omar<span>10:09</span></b><p>Fixed. Refresh twice, the first one is cached.</p><p>Also the footer said 2025.</p></div>
<div class="g"><i style="--c:var(--mut);clip-path:polygon(50% 0,100% 100%,0 100%)"></i><b>Tess<span>10:15</span></b><p>Then we only need the email. I’ll have it by three.</p></div>
<div class="i">Say something to Launch<button>${ic('M3 8h10M9 4l4 4-4 4', 16, 1.7)}</button></div></main>`,
  do: ['People are shapes: a drop, a square, a triangle. Each keeps its colour.', 'The current room has a tab poking in from the window edge.', 'Replies like “Seen” are words with counts.'],
  no: 'No emoji reactions, no photos, no purple sidebar.',
});

app({
  id: 'cardlanes', n: 'Card lanes', fam: 'Work', is: 'A board where lanes are as wide as the work in them',
  p: ['Citrus: 1b1b1a 252523 eae9e5 dcab4c 7ba6c4', 'Mint: 1a1d1c 242827 e6ebe9 72bd9f d98d62', 'Blush: 1d1b1b 282525 eee9e8 dc8d86 90aeb4', 'Light: ececea ffffff 1b1b1a 865a06 2a5f80'],
  fd: 'Gabarito|400;500;600', fb: 'Figtree|400;500;600', v: { r: '7px', rb: '7px', bw: '1px', sh: '0 1px 2px rgb(0 0 0/.3)', sp: '6px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:50px;display:flex;align-items:center;gap:12px}.h h1{font:500 21px/1 var(--fd);letter-spacing:-.02em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.bd{position:absolute;left:12px;right:12px;top:50px;bottom:0;display:flex;gap:6px}
.l{display:flex;flex-direction:column;min-width:0}.l h2{font-weight:600;padding:0 8px 8px;display:flex;justify-content:space-between}.l h2 span{color:var(--mut);font-weight:400}.l h2::before{content:"";position:absolute}
.l>div{flex:1;border-radius:var(--r) var(--r) 0 0;background:repeating-linear-gradient(0deg,transparent 0 55px,var(--ln) 55px 56px);padding:0;display:grid;gap:6px;align-content:start;grid-template-columns:repeat(var(--n),1fr)}
.k{background:var(--sf);border-radius:var(--rb);box-shadow:var(--sh);padding:9px 11px;line-height:1.35;font-weight:500;min-height:62px;transition:translate .15s;position:relative}.k:hover{translate:0 -2px}.k span{display:block;font-weight:400;color:var(--mut);font-size:12px;margin-top:3px}
.k.a{background:var(--ac);color:var(--on)}.k.a span{color:var(--on)}.k.b{background:var(--ac2);color:var(--on2)}.k.b span{color:var(--on2)}.k.t{min-height:92px}
.c{width:34px;align-items:center}.c h2{writing-mode:vertical-rl;padding:4px 0;gap:10px}.c>div{width:100%;background:var(--sf);opacity:.7}`,
  html: (() => { const K = (t, s, c) => `<div class="k ${c || ''}">${t}<span>${s}</span></div>`; return `
<header class="h"><h1>Spring shop</h1><span>9 cards, 2 due today</span>${wc('sq')}</header>
<section class="bd"><div class="l c"><h2>Ideas<span>14</span></h2><div></div></div>
<div class="l" style="flex:1"><h2>Next<span>2</span></h2><div style="--n:1">${K('Pick three lamps', 'Joel')}${K('Ask about the van', 'Nadia, by Monday')}</div></div>
<div class="l" style="flex:2.100"><h2>Doing<span>5 of 5</span></h2><div style="--n:2">${K('Paint the back wall', 'Nadia and Joel, due today', 'a t')}${K('Window letters', 'Files sent to the printer', 't')}${K('Till training', 'Two of four people done')}${K('Order bags', 'Due today', 'a')}${K('Card reader', 'Waiting for the bank, day 3', 'b')}</div></div>
<div class="l" style="flex:1"><h2>Done<span>31</span></h2><div style="--n:1">${K('Sign the lease', 'Friday')}${K('Fire check', 'Thursday')}</div></div></section>`; })(),
  do: ['The lane with the most work is twice as wide and holds cards in two columns.', 'Empty or parked lanes fold to a 34px strip with vertical text.', 'Accent means due today. Second accent means stuck.'],
  no: 'No tag chips, no cover images, no equal columns.',
});

app({
  id: 'plainnotes', n: 'Plain notes', fam: 'Work', is: 'A notes app where the list is just first lines',
  p: ['Fir: 1a1c1a 232623 e8eae5 a9c08a cf8f64', 'Ink: 1b1c1f 25272b e9eaed 90a9d6 d1a062', 'Umber: 1d1a17 28241f ede8df d59a56 90ab9e', 'Light: fdfdfb f1f2ee 1a1c1a 4a6a22 9c4a18'],
  fd: 'Alegreya|400;500;700|serif', fb: 'Alegreya Sans|400;500;700', v: { r: '0px', rb: '4px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
font-size:15px;
.l{position:absolute;left:0;top:0;bottom:0;width:204px;padding:16px 0 0 22px}.l .wc{color:var(--mut);margin-bottom:20px}.l p{font:400 17px/1.3 var(--fd);color:var(--mut);padding:7px 14px 7px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:.15s}.l p:hover{color:var(--ink)}.l p.on{color:var(--ink);font-size:21px;line-height:1.2;white-space:normal;padding:9px 14px 9px 0}.l h2{color:var(--mut);font-weight:500;font-size:13px;margin-top:7px}
.p{position:absolute;left:204px;right:0;top:0;bottom:0;background:var(--sf);padding:44px 54px 0 40px;font:400 18px/1.5 var(--fd)}.p h1{font:500 32px/1.1 var(--fd);letter-spacing:-.02em;margin-bottom:12px}.p p{margin-bottom:10px}.p b{font-weight:500;box-shadow:inset 0 -8px color-mix(in srgb,var(--ac) 34%,transparent)}
.p li{display:flex;gap:11px;align-items:center;line-height:29px}.p li::before{content:"";width:13px;height:13px;border:1.5px solid var(--mut);border-radius:50%}.p li.d{color:var(--mut)}.p li.d::before{background:var(--ac);border-color:var(--ac)}
.p>span{position:absolute;right:20px;top:18px;font:400 14px/1 var(--fb);color:var(--mut)}.p>i{position:absolute;left:-1px;top:49px;width:3px;height:27px;background:var(--ac)}
.n{position:absolute;left:22px;bottom:18px;font-weight:700;color:var(--at)}`,
  html: `
<nav class="l">${wc('thin')}<h2>Today</h2><p class="on">What to ask the builder</p><p>Soup, but with the good beans</p><h2>This week</h2><p>Names for the boat</p><p>Read: how paper is made</p><p>Tessa’s birthday, 14 March</p></nav><button class="n">New note</button>
<article class="p"><i></i><span>Saved 9:41</span><h1>What to ask the builder</h1><p>He starts on the 12th. We <b>can’t lose the kitchen</b> for more than four days.</p><ul><li class="d">Is the wall holding anything up?</li><li class="d">Who moves the boiler?</li><li>Dust. Where does it go?</li><li>What happens if it rains</li></ul></article>`,
  do: ['The list has no previews or dates. The open note’s title is larger and wraps.', 'Highlights are an 8px underlay, like a marker.', 'One serif family for writing, its sans partner for the interface.'],
  no: 'No folders tree, no tags, no formatting toolbar.',
});

app({
  id: 'outlinezoom', n: 'Outline zoom', fam: 'Work', is: 'An outliner that shows depth by size and tone',
  p: ['Glacier: 1b1d1f 26292c e8ebed 86b6d3 d3a16a', 'Fern: 1b1d1a 262925 e8ebe5 8dba78 cd8a9b', 'Rust: 1c1a19 282523 ece8e4 d87f55 86a5ae', 'Light: f6f7f8 ffffff 1b1d1f 1f6285 8d5514'],
  fd: 'Kumbh Sans|400;500;600;700', v: { r: '50%', rb: '7px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
.h{position:absolute;left:26px;right:18px;top:16px;display:flex;gap:7px;color:var(--mut);font-size:13.5px}.h b{font-weight:500;color:var(--ink)}.h .wc{margin-left:auto}
.o{position:absolute;left:26px;right:0;top:54px}
.o p{position:relative;display:flex;align-items:center;padding-left:calc(var(--d)*27px + 20px)}.o p::before{content:"";position:absolute;left:calc(var(--d)*27px + 3px);top:50%;margin-top:-3px;width:6px;height:6px;border-radius:50%;background:var(--mut)}
.o .a{font-weight:600;font-size:24px;letter-spacing:-.035em;height:43px}.o .a::before{width:9px;height:9px;margin-top:-4px;left:0;background:var(--ac)}.o .b{font-weight:500;font-size:16px;height:31px}.o .c{height:26px;font-size:13.5px;color:var(--mut)}.o .f::before{background:var(--bg);outline:4px solid var(--ln);outline-offset:0}.o .f em{font-style:normal;color:var(--mut);font-weight:400;font-size:13px;margin-left:10px}
.o .x{background:var(--sf);border-radius:var(--rb) 0 0 var(--rb);margin-left:-10px;padding-left:calc(var(--d)*27px + 30px)}.o .x::before{left:calc(var(--d)*27px + 13px);background:var(--ac)}.o .x::after{content:"";width:2px;height:17px;background:var(--ac);margin-left:2px}
.o .d{text-decoration:line-through;text-decoration-color:var(--mut)}
.k{position:absolute;left:0;right:0;bottom:0;height:42px;display:flex;align-items:center;gap:22px;padding:0 26px;color:var(--mut);border-top:1px solid var(--ln)}.k b{font-weight:600;color:var(--ink);margin-right:6px}`,
  html: `
<header class="h">Home / Work / <b>Book</b>${wc('plus')}</header>
<section class="o"><p class="a" style="--d:0">Part one: the river</p><p class="b" style="--d:1">She arrives in the wrong month</p><p class="c" style="--d:2">Ferry timetable from 1974, check the archive</p><p class="c x" style="--d:2">The landlord already knows her name</p><p class="c d" style="--d:2">Dream scene</p><p class="b f" style="--d:1">The bakery at night<em>7 inside</em></p><p class="b" style="--d:1">First flood</p><p class="c" style="--d:2">Sandbags, the piano, the dog on the stairs</p><p class="a f" style="--d:0">Part two: the hill<em>23 inside</em></p></section>
<footer class="k"><span><b>Tab</b>move in</span><span><b>Enter</b>new line</span><span><b>Click a dot</b>open only that</span></footer>`,
  do: ['Three levels: 24px bold, 16px medium, 13.5px muted. Depth is read before indent.', 'Folded items have a halo round the dot and say how many are inside.', 'The keys you need are written at the foot in plain words.'],
  no: 'No connecting lines, no sidebar.',
});

app({
  id: 'cellsheet', n: 'Cell sheet', fam: 'Work', is: 'A spreadsheet with charts drawn inside the cells',
  p: ['Leaf: 1a1c1a 232623 e6e9e5 86b97a 7fa6c0', 'Clay: 1c1b1a 272422 ebe7e3 d9875f 8ab09a', 'Violet: 1b1a1e 26252b eae9ee a18fd8 d0a55c', 'Light: ffffff f1f4f0 1a1c1a 32701f 24618c'],
  fd: 'Roboto Flex|400;500;600', v: { r: '2px', rb: '5px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
.h{position:absolute;left:0;right:0;top:0;height:46px;display:flex;align-items:center;gap:4px;padding:0 14px 0 10px}.h a{height:30px;padding:0 13px;line-height:30px;border-radius:var(--rb);color:var(--mut)}.h a.on{background:var(--sf);color:var(--ink);font-weight:500}.h .wc{margin-left:auto;color:var(--mut)}
.f{position:absolute;left:0;right:0;top:46px;height:32px;background:var(--sf);display:flex;align-items:center;padding:0 14px;gap:14px}.f b{font-weight:600;color:var(--at)}.f u{text-decoration:none;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}
table{position:absolute;left:0;top:78px;width:600px;table-layout:fixed}th{height:22px;text-align:center;font-size:12px;color:var(--mut)}td{height:32px;border-top:1px solid var(--ln);border-left:1px solid var(--ln);padding:0 9px;text-align:right;white-space:nowrap}td:first-child{border-left:0;text-align:center;color:var(--mut);font-size:12px;padding:0}td:nth-child(2){text-align:left}tr.t td{font-weight:600}tr.k td{font-weight:500;color:var(--mut)}td.sel{box-shadow:inset 0 0 0 2px var(--ac);position:relative}td.sel::after{content:"";position:absolute;right:-3px;bottom:-3px;width:7px;height:7px;background:var(--ac);outline:2px solid var(--bg)}td.r{background:color-mix(in srgb,var(--ac2) 18%,var(--bg))}td i{display:block;height:12px;background:var(--ac);width:calc(var(--w)*1%);border-radius:var(--r)}td.l{color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}
.s2{position:absolute;right:14px;bottom:10px;color:var(--mut);background:var(--bg);padding:2px 0 2px 10px}.s2 b{font-weight:500;color:var(--ink);margin-left:4px}`,
  html: (() => { const L = [2, 5, 4, 7, 6, 9, 8, 11]; const sp = (s) => svg(86, 20, `<path d="M${L.map((v, i) => `${i * 12 + 1} ${18 - ((v * s) % 13) * 1.250}`).join('L')}" fill="none" stroke="var(--mut)" stroke-width="1.500"/>`); return `
<header class="h"><a class="on">Bakery</a><a>Rent</a><a>Staff</a><a>Add a sheet</a>${wc('corner')}</header><p class="f"><b>D7</b><span>= sum(<u>D2:D6</u>)</span></p>
<table><colgroup><col width="32"><col width="140"><col width="78"><col width="88"><col width="112"><col></colgroup><tr>${each(['', 'A', 'B', 'D', 'E', 'F'], x => `<th>${x}</th>`)}</tr>
${each([['1', 'Item', 'Sold', 'Made', 'Eight weeks', 'Share', 'k'], ['2', 'Rye loaf', '212', '1,060', 1, 78], ['3', 'Buns, six', '340', '1,190', 3, 88], ['4', 'Seed bar', '96', '288', 7, 22], ['5', 'Almond cake', '58', '1,334', 5, 98], ['6', 'Coffee', '410', '1,025', 2, 75], ['7', 'Total', '1,116', '4,897', 0, 0, 't'], ['8', '', '', '', 0, 0]], ([n, a, b, c, l, w, k]) => `<tr class="${k || ''}"><td>${n}</td><td>${a}</td><td>${b}</td><td class="${n === '7' ? 'sel' : +n > 1 && +n < 7 ? 'r' : ''}">${c}</td><td>${typeof l === 'string' ? l : l ? sp(l) : ''}</td><td>${typeof w === 'string' ? `<span style="display:block;text-align:left">${w}</span>` : w ? `<i style="--w:${w}"></i>` : ''}</td></tr>`)}</table>
<p class="s2">Average<b>979</b></p>`; })(),
  do: ['Bars and lines are drawn in cells, at cell height, with no axes.', 'The cells a formula reads are tinted in the colour of its reference.', 'Sheet tabs are at the top, where the title would be.'],
  no: 'No ribbon, no green header bar.',
});

app({
  id: 'slidestrip', n: 'Slide strip', fam: 'Work', is: 'A deck editor with one big slide and a strip of tiny ones',
  p: ['Azure: 1a1c1f 24272b e7e9ed 6fa3dc d98c6a', 'Persimmon: 1b1a1a 262424 ebe8e6 df7e54 7d9fb5', 'Spruce: 1a1c1b 242726 e7eae8 69ad90 d8a75c', 'Light: e7e5e3 ffffff 1b1a1a b34a1f 2f5b75'],
  fd: 'Bricolage Grotesque|500;600;700', fb: 'Onest|400;500;600', v: { r: '0px', rb: '8px', bw: '3px', sh: '0 10px 30px rgb(0 0 0/.35)', sp: '8px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:14px;display:flex;align-items:center;gap:12px}.h b{font-weight:600}.h span{color:var(--mut)}.h button{margin-left:auto;padding:6px 14px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:600}.h .wc{color:var(--mut);order:-1}
.v{position:absolute;left:18px;top:56px;width:428px;height:241px;background:var(--ink);color:var(--bg);overflow:hidden;box-shadow:var(--sh)}.v h1{position:absolute;left:26px;top:24px;font:600 38px/1 var(--fd);letter-spacing:-.045em;width:260px}.v p{position:absolute;left:26px;bottom:22px;width:170px;font-size:13.5px;line-height:1.4}.v svg{position:absolute;right:0;bottom:0}
.v .b{position:absolute;left:20px;top:18px;width:262px;height:90px;outline:1.5px solid var(--ac)}.v .b::after{content:"";position:absolute;right:-5px;bottom:-5px;width:8px;height:8px;background:var(--ac)}
.p{position:absolute;left:464px;right:18px;top:56px}.p h2{color:var(--mut);margin-bottom:7px}.p div{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:16px}.p div i{height:38px;background:var(--sf);border-radius:4px;position:relative;cursor:pointer}.p div i.on{outline:2px solid var(--ac)}.p div i svg{position:absolute;inset:0;width:100%;height:100%}
.s2{position:absolute;left:18px;right:0;bottom:18px;display:flex;gap:8px}.s2 i{width:76px;height:43px;flex:none;background:var(--sf);position:relative;overflow:hidden;cursor:pointer;transition:translate .2s}.s2 i:hover{translate:0 -4px}.s2 i.on{outline:3px solid var(--ac);outline-offset:2px}.s2 svg{width:76px;height:43px}`,
  html: `
<header class="h">${wc('chev')}<b>Board, January</b><span>4 of 11</span><button>Present</button></header>
<section class="v"><div class="b"></div><h1>Repairs beat new sales</h1><p>For the first time, fixing bikes made more than selling them.</p>${svg(230, 200, '<path d="M20 200v-44h48v44zM82 200v-70h48v70z" fill="var(--mut)"/><path d="M144 200V34h66v166z" fill="var(--ac)"/><path d="M144 34l33-24 33 24z" fill="var(--ac2)"/>')}</section>
<aside class="p"><h2>Layout</h2><div>${each(['<path d="M6 9h26v5H6zM6 18h18v3H6zM36 8h18v22H36z"/>', '<path d="M6 8h48v14H6zM6 26h30v3H6z"/>', '<path d="M6 8h22v22H6zM32 8h22v22H32z"/>', '<path d="M14 15h32v8H14z"/>'], (d, i) => `<i>${svg(60, 38, `<g fill="var(--mut)">${d}</g>`)}</i>`).replace('<i>', '<i class="on">')}</div><h2>Numbers shown</h2><div style="grid-template-columns:repeat(3,1fr)">${each(['<path d="M8 28V18h6v10zM18 28V8h6v20z"/>', '<path d="M6 26l8-10 7 5 7-13" fill="none" stroke="var(--mut)" stroke-width="3"/>', '<path d="M16 8a10 10 0 1 0 10 10H16z"/>'], d => `<i>${svg(32, 38, `<g fill="var(--mut)">${d}</g>`)}</i>`).replace('<i>', '<i class="on">')}</div></aside>
<nav class="s2">${each(['<rect width="76" height="43" fill="var(--ac)"/><path d="M8 28h34v7H8z" fill="var(--on)"/>', '<path d="M8 9h26v5H8zM8 20h44v2H8zM8 26h38v2H8zM8 32h42v2H8z" fill="var(--mut)"/>', '<rect width="76" height="43" fill="var(--ac2)"/><circle cx="54" cy="22" r="13" fill="var(--ink)"/>', '<rect width="76" height="43" fill="var(--ink)"/><path d="M42 43V30h8v13zM52 43V24h8v19z" fill="var(--mut)"/><path d="M62 43V8h10v35z" fill="var(--ac)"/><path d="M5 8h28v5H5z" fill="var(--bg)"/>', '<path d="M0 0h38v43H0z" fill="var(--mut)"/><path d="M46 10h20v4H46zM46 19h24v2H46zM46 25h20v2H46z" fill="var(--mut)"/>', '<path d="M8 18h60v7H8z" fill="var(--ink)"/>', '<rect width="76" height="43" fill="var(--ac)"/>'], (d, i) => `<i class="${d.includes('62 43V8') ? 'on' : ''}">${svg(76, 43, d)}</i>`)}</nav>`,
  do: ['Slides in the strip are the same shapes, redrawn at 76px. The current one has a 3px ring.', 'Layouts are pictured, not named.', 'The slide has no frame, only a soft shadow.'],
  no: 'No ribbon, no template gallery, no speaker notes box in view.',
});

app({
  id: 'hourblocks', n: 'Hour blocks', fam: 'Work', is: 'A time tracker that builds the day as one stacked column',
  p: ['Peony: 1c1a1c 272427 ece8eb d180a0 8fae84', 'Harvest: 1b1a18 262420 eae7de d99c4c 78a599', 'Cobalt: 1a1b20 24262d e7e8ee 7c93df d79a62', 'Light: f1efe9 ffffff 1b1a18 8a5206 25645a'],
  fd: 'Sora|400;500;600', v: { r: '4px', rb: '99px', bw: '0px', sh: 'none', sp: '2px' },
  css: `
.t{position:absolute;left:26px;top:20px;width:290px;bottom:22px;display:flex;flex-direction:column}.t .wc{color:var(--mut)}.t h1{font:500 72px/.9 var(--fd);letter-spacing:-.085em;margin:auto 0 8px -4px}.t h1 span{color:var(--mut)}.t h1+p{font-size:17px;letter-spacing:-.02em}.t h1+p+p{color:var(--mut)}
.t div{display:flex;gap:8px;margin-top:18px}.t button{height:42px;border-radius:var(--rb);padding:0 20px;font-weight:600;background:var(--sf)}.t button:first-child{background:var(--ac);color:var(--on)}
.d{position:absolute;right:96px;top:20px;bottom:20px;width:112px;display:flex;flex-direction:column;gap:2px}.d i{flex:var(--h);background:var(--c);border-radius:var(--r);font-style:normal;font-weight:500;color:var(--k);padding:6px 10px;font-size:12.5px;line-height:1.2;transition:scale .2s;transform-origin:right}.d i:hover{scale:1.05 1}.d .g{background:none;border:1.5px dashed var(--ln);color:var(--mut);display:flex;align-items:center}
.k{position:absolute;right:26px;top:20px;bottom:20px;width:58px;font-size:12px;color:var(--mut)}.k span{position:absolute;left:0;line-height:12px}`,
  html: `
<section class="t">${wc('bars')}<h1>1:24<span>:09</span></h1><p>Drawings for Hart &amp; Co</p><p>$96 so far today, 11 hours left on the job</p><div><button>Stop</button><button>Switch to</button></div></section>
<section class="d"><i style="--h:50;--c:var(--ln);--k:var(--ink)">Email</i><i style="--h:110;--c:var(--ac2);--k:var(--on2)">Site visit<br>Mill Lane</i><i class="g" style="--h:36">lunch</i><i style="--h:44;--c:var(--ln);--k:var(--ink)">Invoices</i><i style="--h:84;--c:var(--ac);--k:var(--on)">Drawings</i><i class="g" style="--h:62;align-items:flex-end">2 h free</i></section>
<p class="k"><span style="top:0">9:00</span><span style="top:43px">10:10</span><span style="top:145px">12:30</span><span style="top:180px">1:15</span><span style="top:222px">2:10</span><span style="top:299px">3:34</span><span style="bottom:0">5:30</span></p>`,
  do: ['The day is one 112px column. Each job is as tall as the time it took.', 'Gaps are dashed and named, so breaks count too.', 'The running time is the only big thing.'],
  no: 'No start-stop table, no pie chart of projects.',
});

app({
  id: 'dealfunnel', n: 'Deal funnel', fam: 'Work', is: 'Customers in stages whose width is the money in them',
  p: ['Petrol: 1a1d1e 232829 e5eaeb 64a9b0 dba355', 'Clay: 1c1a19 272423 ebe7e4 d77f5a 8fa3b8', 'Moss: 1b1c19 252823 e8eae3 9cb36c c98a63', 'Light: f0f3f3 ffffff 1a1d1e 1c5f66 8d580c'],
  fd: 'Red Hat Display|500;600;700', fb: 'Red Hat Text|400;500;600', v: { r: '0px', rb: '6px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
.h{position:absolute;left:22px;right:20px;top:16px;display:flex;align-items:baseline;gap:12px}.h b{font:600 26px/1 var(--fd);letter-spacing:-.04em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut);align-self:center}
svg.f{position:absolute;left:0;top:58px}
.n{position:absolute;left:0;right:0;top:58px;height:112px;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;text-align:center;font-weight:600}.n span{display:block;font-weight:400;font-size:12.5px}
.l{position:absolute;left:0;right:0;top:186px;bottom:0;display:grid;grid-template-columns:repeat(4,1fr)}.l div{padding:0 14px 0 16px;border-left:1px solid var(--ln)}.l div:first-child{border:0}.l p{padding:8px 0;line-height:1.3;border-bottom:1px solid var(--ln);display:flex;justify-content:space-between;gap:6px}.l p b{font-weight:500}.l p span{color:var(--mut)}.l p.q b{color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.l p:hover b{color:var(--at)}
.x{position:absolute;left:0;right:0;bottom:0;height:56px;background:var(--ac2);color:var(--on2);display:flex;align-items:center;padding:0 20px;gap:10px}.x b{font-weight:600}.x button{margin-left:auto;background:var(--on2);color:var(--ac2);padding:8px 14px;border-radius:var(--rb);font-weight:600}`,
  html: `
<header class="h"><b>$184k in play</b><span>14 customers, about $61k likely this month</span>${wc('pills')}</header>
${svg(600, 112, '<path d="M0 0h148v112H0z" fill="var(--ln)"/><path d="M151 0C215 0 235 14 298 14V98c-63 0-83 14-147 14z" fill="color-mix(in srgb,var(--ac) 45%,var(--ln))"/><path d="M301 14c64 0 84 18 148 18v48c-64 0-84 18-148 18z" fill="color-mix(in srgb,var(--ac) 74%,var(--ln))"/><path d="M452 32c64 0 84 8 148 8v32c-64 0-84 8-148 8z" fill="var(--ac)"/>', 'class="f"')}
<p class="n"><span style="color:var(--ink)"><b style="font-weight:600;font-size:14px;display:block">Said hello</b>$81k</span><span style="color:var(--ink)"><b style="font-weight:600;font-size:14px;display:block">Had a call</b>$54k</span><span style="color:var(--bg)"><b style="font-weight:600;font-size:14px;display:block">Sent a price</b>$31k</span><span style="color:var(--on)"><b style="font-weight:600;font-size:14px;display:block">Agreed</b>$18k</span></p>
<section class="l">${each([[['Dunmore', '32k'], ['Peak Gyms', '21k'], ['Vela', '14k']], [['Orchard', '30k'], ['Tarn & Co', '24k']], [['Birch', '19k', 'q'], ['Lowell', '12k']], [['Finch', '18k']]], c => `<div>${c.map(([a, b, q]) => `<p class="${q || ''}"><b>${a}</b><span>${b}</span></p>`).join('')}</div>`)}</section>
<footer class="x"><b>Birch has had your price for nine days.</b>They open emails on Mondays.<button>Write to them</button></footer>`,
  do: ['The funnel is drawn with four shapes whose height is the money at that stage.', 'Names sit in columns directly beneath their stage.', 'One nudge at the foot, in the second accent, with a reason.'],
  no: 'No cards, no drag handles, no traffic-light scores.',
});

{
  const bust = (h, b, c, k) => svg(200, 170, `<path d="M20 170a80 62 0 0 1 160 0z" fill="var(--${c})"/><path d="M80 96h40v30H80z" fill="var(--${b})" opacity=".85"/><path d="M62 46h76v34a38 38 0 0 1-76 0z" fill="var(--${b})"/>${k === 0 ? `<path d="M56 60a44 44 0 0 1 88 0v44h-14V60H70v44H56z" fill="var(--${h})"/>` : k === 1 ? `<path d="M58 54V26h84v28z" fill="var(--${h})"/>` : `<path d="M56 56a44 40 0 0 1 88 0z" fill="var(--${h})"/><circle cx="100" cy="14" r="14" fill="var(--${h})"/>`}<path d="M84 66v7M116 66v7" stroke="var(--bg)" stroke-width="5"/><path d="M90 90h20" stroke="var(--bg)" stroke-width="4"/>`, 'preserveAspectRatio="xMidYMax meet"');
  app({
    id: 'callstage', n: 'Call stage', fam: 'Work', is: 'A video call with the speaker large and the rest in a column',
    p: ['Terracotta: 1b1b1c 282829 ebe9e6 d08058 6d95a6', 'Mustard: 1b1b18 292822 ebeadf d2a94f 74988a', 'Orchid: 1c1b1d 29272b ece9ed bd8bb8 8ba3c6', 'Light: ececea ffffff 1b1b1c b4562b 34677c'],
    fd: 'Lexend|400;500;600', v: { r: '14px', rb: '99px', bw: '0px', sh: 'none', sp: '6px' },
    css: `
.m{position:absolute;left:10px;top:10px;width:426px;height:310px;border-radius:var(--r);background:var(--ac2);overflow:hidden}.m svg{position:absolute;left:0;bottom:-46px;width:426px;height:350px}
.o{position:absolute;right:10px;top:10px;width:148px;height:310px;display:grid;gap:6px}.o div{border-radius:var(--r);background:var(--sf);overflow:hidden;position:relative}.o svg{position:absolute;inset:auto 0 0;width:100%;height:88px}
.k{position:absolute;left:10px;bottom:9px;font-weight:500;font-size:12.5px;padding:3px 9px;background:var(--bg);color:var(--ib);border-radius:var(--rb);z-index:1}.m .k{left:14px;bottom:14px}
.m p{position:absolute;left:0;right:0;bottom:14px;text-align:center;z-index:1}.m p span{background:var(--bg);color:var(--ib);padding:6px 12px;border-radius:8px;font-size:14px}
.b{position:absolute;left:18px;right:18px;bottom:0;height:70px;display:flex;align-items:center;gap:8px}.b button{width:44px;height:44px;border-radius:50%;background:var(--sf);color:var(--ink);display:grid;place-items:center;transition:.15s}.b button:hover{background:var(--ln)}.b .off{background:var(--ink);color:var(--bg)}.b .e{width:auto;padding:0 20px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;margin-left:6px}.b p{margin-right:auto;color:var(--mb)}.b p b{display:block;font-weight:500;color:var(--ib);line-height:1.3}.b .wc{color:var(--mb);margin-left:14px}`,
    html: `
<section class="m">${bust('bg', 'ac', 'ink', 0)}<p><span>So the lift goes in before the stairs?</span></p></section>
<aside class="o"><div><span class="k">Paulo</span>${bust('ink', 'mut', 'ac', 1)}</div><div style="background:var(--ink)"><span class="k">Hana</span>${bust('ac', 'mut', 'ac2', 2)}</div><div style="background:var(--ac)"><span class="k">You</span>${bust('bg', 'ink', 'mut', 1)}</div></aside>
<footer class="b"><p><b>Mill Lane plans</b>Rosa is talking, 18 min in</p><button class="off">${ic('M8 2.500a2 2 0 0 0-2 2V8a2 2 0 0 0 4 0V4.500a2 2 0 0 0-2-2M4 7.500a4 4 0 0 0 8 0M8 11.500V14M2.500 2.500l11 11', 20)}</button><button>${ic('M2 4.500h8v7H2zM10 7l4-2.500v7L10 9', 20)}</button><button>${ic('M2 3.500h12v8H2zM5.500 14h5M8 6v3.500', 20)}</button><button class="e">Leave</button>${wc('x')}</footer>`,
    do: ['Whoever is talking fills 70% of the window. Everyone else shares one column.', 'Captions sit on the picture in a dark pill.', 'Muted is an inverted button, so it’s obvious at a glance.'],
    no: 'No equal grid of faces, no red hang-up circle.',
  });
}

app({
  id: 'loosewall', n: 'Loose wall', fam: 'Work', is: 'A whiteboard with notes, a hand-drawn loop and one tool dock',
  p: ['Butter: 1c1c1b 282826 ecebe6 e0bd68 7fa8c9', 'Coral: 1d1b1b 292626 ede9e8 e28f79 89b0a4', 'Pistachio: 1b1d1a 272a25 e9ece4 a9c47c c891a7', 'Light: f4f4f2 ffffff 1c1c1b dcae3e 2b638b'],
  fd: 'Shantell Sans|400;500;600', fb: 'Figtree|400;500;600', v: { r: '2px', rb: '10px', bw: '3px', sh: '0 6px 14px rgb(0 0 0/.28)', sp: '6px' },
  css: `
background:radial-gradient(var(--ln) 1px,transparent 1.300px) 0 0/20px 20px,var(--bg);
.n{position:absolute;width:112px;min-height:96px;background:var(--c);color:var(--k);padding:11px 12px;font:500 14.5px/1.25 var(--fd);border-radius:var(--r);box-shadow:var(--sh);rotate:var(--a);transition:rotate .25s,scale .25s;cursor:grab}.n:hover{rotate:0deg;scale:1.05}
svg.d{position:absolute;inset:0;pointer-events:none}
h1{position:absolute;left:26px;top:20px;font:600 27px/1.05 var(--fd);letter-spacing:-.02em}
.t{position:absolute;left:50%;translate:-50%;bottom:16px;background:var(--sf);border-radius:14px;box-shadow:var(--sh);display:flex;align-items:flex-end;padding:0 10px;height:50px;gap:7px;overflow:hidden}.t i{width:20px;height:36px;border-radius:10px 10px 0 0;background:var(--c);position:relative;cursor:pointer;transition:height .2s}.t i::before{content:"";position:absolute;left:7px;top:-6px;width:6px;height:8px;border-radius:3px 3px 0 0;background:var(--c)}.t i:hover,.t i.on{height:42px}.t button{width:32px;height:32px;margin-bottom:9px;display:grid;place-items:center;border-radius:8px;color:var(--mut)}.t button:hover{color:var(--ink)}.t b{width:26px;height:26px;margin:0 0 12px 4px;background:var(--ac);border-radius:3px}
.w{position:absolute;right:18px;top:18px;color:var(--mut)}
.c{position:absolute;font-weight:600;font-size:12px;background:var(--ac2);color:var(--on2);padding:2px 8px;border-radius:2px 9px 9px 9px}`,
  html: `
<h1>Why do people<br>leave the queue?</h1><div class="w">${wc('ring')}</div>
<div class="n" style="left:40px;top:112px;--a:-3deg;--c:var(--ac);--k:var(--on)">Can’t see how long is left</div><div class="n" style="left:168px;top:142px;--a:2deg;--c:var(--ac);--k:var(--on)">Signs point the wrong way</div><div class="n" style="left:58px;top:222px;--a:1.500deg;--c:var(--ink);--k:var(--bg)">One till open at lunch</div>
<div class="n" style="left:398px;top:92px;--a:-1.500deg;--c:var(--ac2);--k:var(--on2)">Try a number on a screen</div><div class="n" style="left:446px;top:208px;--a:3deg;--c:var(--ink);--k:var(--bg)">Order by phone, skip it all</div>
${svg(600, 390, '<path d="M150 104C70 88 14 128 24 214S64 336 160 334s146-60 140-138-66-88-150-92c-20-1-40 0-54 4" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><path d="M304 196c30-18 52-28 84-34M374 150l16 11-11 16" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', 'class="d"')}
<span class="c" style="left:532px;top:180px">Ida</span>
<nav class="t"><button>${ic('M4 2.500l8.500 5.500-4 1L6.500 13z', 18)}</button><i class="on" style="--c:var(--ink)"></i><i style="--c:var(--ac)"></i><i style="--c:var(--ac2)"></i><b></b><button>${ic('M3 4V3h10v1M8 3v10M6 13h4', 18)}</button></nav>`,
  do: ['Notes are 112px squares, tilted up to 3 degrees, and straighten when you point at them.', 'Pens stand in the dock as shapes in their own colour. The one in use stands taller.', 'Loops and arrows are single 3px strokes with round ends.'],
  no: 'No sticky-note texture, no eight note colours.',
});

app({
  id: 'todaylist', n: 'Today list', fam: 'Work', is: 'A to-do list where the next thing is much larger than the rest',
  p: ['Seafoam: 1a1d1c 242827 e7ebea 7cc0ae', 'Coral: 1c1a1a 272424 ece8e7 e2826c', 'Sun: 1c1b17 27251f ebe9de dfb350', 'Light: ffffff f4f2f1 1c1a1a b5402a'],
  fd: 'Bricolage Grotesque|400;500;600', v: { r: '50%', rb: '99px', bw: '2px', sh: 'none', sp: '12px' },
  css: `
.w{position:absolute;right:20px;top:18px;color:var(--mut)}
.a{position:absolute;left:28px;top:20px;color:var(--mut);font-size:14px}
.x{position:absolute;left:28px;right:28px;top:56px;display:flex;gap:22px;align-items:flex-start}.x i{flex:none;width:54px;height:54px;border-radius:50%;border:3px solid var(--ac);margin-top:4px;transition:.2s;cursor:pointer}.x i:hover{background:var(--ac)}.x h1{font:500 42px/1.02 var(--fd);letter-spacing:-.045em;width:360px}.x p{color:var(--mut);margin-top:8px;font-size:15px}
.l{position:absolute;left:28px;right:28px;top:204px}.l li{display:flex;align-items:center;gap:14px;height:33px;font-size:16px;letter-spacing:-.015em}.l li::before{content:"";width:17px;height:17px;border-radius:50%;border:1.5px solid var(--mut);margin:0 1px 0 18px}.l li span{color:var(--mut);margin-left:auto;font-size:14px}.l li:hover::before{border-color:var(--ac)}.l li.d{color:var(--mut)}.l li.d::before{background:var(--mut)}
.f{position:absolute;left:0;right:0;bottom:0;height:46px;background:var(--sf);display:flex;align-items:center;padding:0 28px;color:var(--mut);font-size:14.5px}.f b{font-weight:500;color:var(--ink);margin-left:auto}`,
  html: `
<p class="a">Tuesday, five things</p><div class="w">${wc('line')}</div>
<section class="x"><i></i><div><h1>Call the school about the bus</h1><p>They answer until 3:30. The number is 0117 496 0140.</p></div></section>
<ul class="l"><li>Pay the plumber<span>$140</span></li><li>Send Ana the two photos</li><li>Find the drill</li><li class="d">Water the tomatoes<span>8:20</span></li></ul>
<footer class="f">Add something, like “bins on Thursday”<b>4 tomorrow</b></footer>`,
  do: ['The next task is 42px with a 54px circle. The rest are 16px.', 'Finishing one promotes the next to the big slot.', 'Useful details, like the phone number, sit under the task.'],
  no: 'No projects, no priorities, no streaks.',
});

app({
  id: 'marginmarks', n: 'Margin marks', fam: 'Work', is: 'A PDF reader with notes tied to the line by a coloured edge',
  p: ['Pink: 1c1b1c 292729 ebe8ea dc8ba0 8bb39c', 'Marker: 1c1c1d 28282a e9e9e7 d8b24f 7da4cb', 'Green: 1b1d1c 272a28 e8ebe9 86bf92 d79c63', 'Light: dcdcda ffffff 1c1c1d d4a531 2a6096'],
  fd: 'Source Sans 3|400;600', fb: 'Source Sans 3|400;600', v: { r: '3px', rb: '7px', bw: '1px', sh: '0 6px 22px rgb(0 0 0/.3)', sp: '8px' },
  css: `
font-size:14px;
.p{position:absolute;left:92px;top:16px;width:314px;bottom:0;background:var(--sf);color:var(--ink);box-shadow:var(--sh);padding:28px 32px;font-size:13.5px;line-height:21px}.p h1{font-weight:600;font-size:19px;line-height:1.2;letter-spacing:-.015em;margin-bottom:10px}.p p+p{margin-top:9px}.p mark{background:color-mix(in srgb,var(--ac) 38%,var(--sf));color:var(--ink);padding:2px 0}.p mark.b{background:color-mix(in srgb,var(--ac2) 38%,var(--sf))}.p table{width:100%;margin-top:11px}.p td{border-top:1px solid var(--ln);line-height:23px}.p td:last-child{text-align:right;font-weight:600}
.n{position:absolute;right:16px;width:162px;background:var(--c);color:var(--k);padding:9px 11px;border-radius:0 var(--r) var(--r) 0;line-height:1.35;font-size:13.5px;clip-path:polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%);padding-left:19px}.n b{display:block;font-weight:600}
.t{position:absolute;left:18px;top:52px;display:grid;gap:8px}.t i{width:42px;height:54px;background:var(--sf);border-radius:2px;position:relative;cursor:pointer}.t i.on{outline:2px solid var(--ac);outline-offset:2px}.t i::after{content:"";position:absolute;left:8px;right:8px;top:9px;height:var(--h,30px);background:repeating-linear-gradient(var(--mut) 0 1.500px,transparent 1.500px 5px);opacity:.6}.t i.m::before{content:"";position:absolute;right:-5px;top:16px;width:5px;height:10px;background:var(--ac)}
.w{position:absolute;left:18px;top:18px;color:var(--mb)}.g{position:absolute;right:16px;bottom:16px;width:162px;color:var(--mb);line-height:1.35}`,
  html: `
<div class="w">${wc('x')}</div><nav class="t"><i class="m"></i><i class="on m"></i><i style="--h:16px"></i><i></i><i style="--h:22px"></i></nav>
<article class="p"><h1>4. Ending the lease</h1><p>Either side may end this agreement by giving <mark>two months’ notice in writing</mark>. Email counts as writing.</p><p>The deposit is returned within ten days, <mark class="b">less the cost of any repair above fair wear</mark>, shown with receipts.</p><table><tr><td>Deposit held</td><td>$1,850</td></tr><tr><td>Held by</td><td>Safe Deposits Ltd</td></tr></table><p>Keys must be handed back in person on the last day.</p></article>
<div class="n" style="top:72px;--c:var(--ac);--k:var(--on)"><b>You</b>So by 1 May at the latest</div><div class="n" style="top:158px;--c:var(--ac2);--k:var(--on2)"><b>Lena</b>Ask what “fair wear” means here</div><p class="g">Page 2 of 5, two notes on it</p>`,
  do: ['Notes are solid colour with a point cut into the edge that aims at the line.', 'Each reader has one accent, used for both highlight and note.', 'Page thumbnails show a small tab where notes are.'],
  no: 'No toolbar of stamps, no yellow comment icons.',
});
}

/* Desktop apps: everyday work */
{
const TK = 'M3 8.5l3.5 3.5L13 4.5', PL = 'M8 3v10M3 8h10', MAG = 'M7 2.5a4.5 4.5 0 1 0 .1 0M10.5 10.5L14 14';

app({
  id: 'sidegroups', n: 'Side groups', fam: 'Work', is: 'Task tracker with the stages printed up the side',
  p: ['Periwinkle: 3a3b3f 2a2b2f eeeff3 a3b1f0', 'Tomato: 0c0b0b 1f1d1d f1ecea ea8468', 'Pistachio: 282b27 363a35 eef1ea b5cc8d', 'Light: dfe1e0 ffffff 1a1b1f 3f4fb0'],
  fd: 'Mukta|400;500;600;700', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:50px;display:flex;align-items:center;font-size:16px;color:var(--mb);gap:6px}.h a{color:var(--ib);font-weight:600;border-bottom:2px dotted color-mix(in srgb,var(--ib) 45%,transparent);line-height:1.25}.h a:hover{border-color:var(--ac)}.h .wc{margin-left:auto}
.g{position:absolute;left:0;right:0;top:calc(var(--y)*1px);display:flex}.g h2{width:48px;flex:none;writing-mode:vertical-rl;rotate:180deg;text-align:center;font-weight:600;font-size:15px;line-height:48px;background:var(--sf);color:var(--ink)}.g.a h2{background:var(--ac);color:var(--on)}.g.c h2{background:none;color:var(--mb);border:1px solid var(--ln);border-right:0}
.g>div{flex:1}.r{height:35px;display:grid;grid-template-columns:22px 1fr 62px 58px;gap:12px;align-items:center;padding:0 18px 0 16px;font-size:15px;cursor:pointer}.r span{color:var(--mb);font-size:13.5px}.r:hover{background:color-mix(in srgb,var(--sf) 55%,var(--bg))}
.q{display:grid;grid-template-columns:8px 8px;gap:2px}.q i{height:8px;border:1px solid var(--mb)}.q i.f{background:var(--ac);border-color:var(--ac)}
.o{background:var(--sf);height:106px;color:var(--ink);position:relative}.o .r{height:38px;font-weight:600;font-size:16px}.o .r:hover{background:none}.o .r span{color:var(--mut);font-weight:400}.o p{padding-left:50px;color:var(--mut);font-size:14px;line-height:1.35;margin-top:-3px}
.o nav{position:absolute;left:50px;bottom:8px;display:flex;gap:20px;font-size:13.5px;font-weight:500}.o nav b{color:var(--at);font-weight:700}.o nav a:hover{color:var(--at)}`,
  html: (() => { const R = (f, t, w, d) => `<div class="r"><div class="q">${rep(4, i => `<i class="${i < f ? 'f' : ''}"></i>`)}</div>${t}<span>${w}</span><span>${d}</span></div>`; return `
<header class="h"><a>Checkout</a>for<a>this week</a>and<a>everyone</a>${wc('bars')}</header>
<section class="g a" style="--y:50"><h2>Doing</h2><div>${R(3, 'Show the total before the last step', 'Lise', 'Friday')}<div class="o">${R(2, 'Card form loses the postcode', 'Amir', 'Today')}<p>Only when you go back from the delivery page.</p><nav><a><b>S</b> Move on</a><a><b>A</b> Hand over</a><a><b>C</b> Write a note</a></nav></div>${R(1, 'Slow on old laptops', 'Amir', 'Friday')}</div></section>
<section class="g" style="--y:232"><h2>Next</h2><div>${R(0, 'Let people pay in two goes', 'Nobody', '')}${R(0, 'Receipt email in Polish', 'Kasia', '9 Jan')}</div></section>
<section class="g c" style="--y:308"><h2>Done</h2><div>${R(4, 'Wrong tax for Jersey', 'Lise', 'Monday')}${R(4, 'Basket forgets the gift note', 'Kasia', 'Sunday')}</div></section>`; })(),
  do: ['Stages run up the left edge as 48px blocks as tall as the work inside them.', 'Progress is four small squares that fill in, never a ring.', 'The open task widens in place and shows three single-key actions.'],
  no: 'No icon rail, no coloured labels, no group header rows.',
});

app({
  id: 'sentenceinbox', n: 'Sentence inbox', fam: 'Work', is: 'Mail app that sums itself up in one sentence',
  p: ['Powder: 24272c edeff2 1b1e22 9dbfe0', 'Olive: 3a3b36 eeeee8 1f201b c2c77f', 'Clay: 0d0c0b efebe7 211d1a e09a78', 'Light: d9dcdc ffffff 1b1d20 24598c'],
  fd: 'Rokkitt|300;400;500;600', fb: 'Cabin|400;500;600;700', v: { r: '0px', rb: '0 0 9px 9px', bw: '1px', sh: '0 10px 30px rgb(0 0 0/.22)', sp: '8px' },
  css: `
h1{position:absolute;left:26px;top:20px;width:470px;font:300 31px/37px var(--fd);color:var(--mb)}h1 a{color:var(--ib);font-weight:500;border-bottom:2px solid var(--ac)}h1 a:hover{color:var(--ac)}.wc{position:absolute;right:20px;top:24px;color:var(--mb)}
.r{position:absolute;left:26px;right:24px;top:calc(var(--y)*1px);height:34px;display:grid;grid-template-columns:118px 1fr auto;align-items:center;font-size:15px;color:var(--mb);border-top:1px solid color-mix(in srgb,var(--ib) 22%,var(--bg));cursor:pointer}.r b{color:var(--ib);font-weight:600}.r:hover{color:var(--ib)}
.l{position:absolute;left:62px;right:0;top:186px;height:112px;background:var(--sf);color:var(--ink);box-shadow:var(--sh);padding:17px 26px 0 24px;font-size:14.5px;line-height:1.45}.l h2{font:500 23px/1 var(--fd);display:flex;justify-content:space-between;margin-bottom:9px}.l h2 span{font:400 13.5px/22px var(--fb);color:var(--mut)}
.t{position:absolute;left:86px;top:298px;display:flex;gap:4px}.t button{height:32px;padding:0 16px;background:var(--sf);color:var(--ink);border-radius:var(--rb);font-weight:600;font-size:14px}.t button:first-child{background:var(--ac);color:var(--on)}.t button:hover{height:37px}`,
  html: `
<h1>You have <a>four new letters</a>, two people <a>waiting on you</a> and <a>one bill</a>.</h1>${wc('tri')}
<div class="r" style="--y:112"><b>Oak & Sons</b>Your quote, with two options<span>8:40</span></div><div class="r" style="--y:147"><b>Grace Lin</b>Keys for the new office<span>9:12</span></div>
<article class="l"><h2>Keys for the new office<span>to you and Ravi</span></h2><p>Three sets are at the front desk under your name. The back door sticks in the cold, so lift and then turn. Please don’t send the alarm code on.</p></article>
<nav class="t"><button>Reply</button><button>Put away</button><button>Remind me at five</button></nav>
<div class="r" style="--y:348"><b>City Water</b>Reading due by the 30th<span>Mon</span></div>`,
  do: ['A 31px sentence replaces folders. Its underlined parts are the filters.', 'An opened letter is a light sheet that runs off the right edge, in place in the list.', 'Actions hang from the bottom of the sheet as tabs and drop 5px on hover.'],
  no: 'No folder list, no reading pane, no unread dots.',
});

app({
  id: 'bigdates', n: 'Big dates', fam: 'Work', is: 'Calendar that rolls past as giant numerals',
  p: ['Cornflower: 0b0c0e 1f2226 eceef1 8fb2ec', 'Papaya: 383a3b 484b4c f2f1ef eda56c', 'Mint: 1f2422 2e3532 ecf1ef 8fcdb0', 'Light: ffffff e4e7e8 191b1d 2b5cab'],
  fd: 'Smooch Sans|200;500;700', fb: 'Cabin|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.m{position:absolute;left:24px;right:20px;top:0;height:46px;display:flex;align-items:center;gap:16px;font-size:14.5px}.m b{font-weight:600;width:126px}.m div{display:flex;gap:7px;align-items:center;flex:1}.m i{width:3px;height:9px;background:var(--ln)}.m i.w{height:4px}.m i.o{height:22px;background:var(--ac)}.wc{color:var(--mb)}
.d{position:absolute;left:0;right:0;height:var(--h);top:var(--y);cursor:pointer}.d>b{position:absolute;left:20px;top:50%;translate:0 -52%;font:200 138px/88px var(--fd);letter-spacing:-.04em}.d.o{background:var(--sf);color:var(--ink)}.d.o>b{font-weight:700;font-size:158px;color:var(--ac)}
.d>div{position:absolute;left:166px;right:24px;top:0;bottom:0;border-top:1px solid var(--ln);padding-top:13px}.d.o>div{border-color:transparent}h2{font-weight:600;font-size:16px;margin-bottom:5px}ul{display:grid;grid-template-columns:1fr 1fr;gap:1px 20px;font-size:14px;color:var(--mb)}.o ul{color:var(--ink)}li{white-space:nowrap}
.q{position:absolute;left:0;right:0;bottom:13px;height:5px;background:var(--ln)}.o .q{height:9px}.q i{position:absolute;top:0;bottom:0;left:calc(var(--a)*11.11%);width:calc(var(--n)*11.11% - 2px);background:var(--mb)}.o .q i{background:var(--ac)}
.t{position:absolute;right:0;top:0;height:40px;padding:0 24px 0 18px;font-weight:600;font-size:14px;color:var(--at)}.t:hover{background:var(--ac);color:var(--on)}`,
  html: `
<div class="m"><b>January 2027</b><div>${rep(31, i => `<i class="${i === 5 ? 'o' : [1, 2, 8, 9, 15, 16, 22, 23, 29, 30].includes(i) ? 'w' : ''}"></i>`)}</div>${wc('pills')}</div>
${each([[6, 'Wednesday', '46px', '132px', [['10:00', 'Hiring call'], ['11:30', 'Workshop, room 2'], ['3:00', 'Write the plan'], ['5:15', 'Dentist']], [[1, 1], [2.5, 2], [6, 2], [8.25, .75]], 1], [7, 'Thursday', '178px', '106px', [['9:00', 'Stand-up'], ['2:00', 'Coffee with Sam']], [[0, .5], [5, 1]]], [8, 'Friday', '284px', '106px', [['1:00', 'Release, nothing else']], [[4, 3]]]], ([n, t, y, h, e, q, o]) => `<section class="d ${o ? 'o' : ''}" style="--y:${y};--h:${h}"><b data-bleed>${n}</b><div><h2>${t}</h2><ul>${each(e, x => `<li>${x[0]} ${x[1]}</li>`)}</ul><div class="q">${each(q, x => `<i style="--a:${x[0]};--n:${x[1]}"></i>`)}</div></div>${o ? '<button class="t">Add something</button>' : ''}</section>`)}`,
  do: ['Dates are 138px condensed numerals: hairline for other days, bold accent for today.', 'Each day carries one thin bar from nine to six that shows how full it is.', 'The month is a strip of 31 ticks. Weekends are shorter.'],
  no: 'No grid of days, no event cards, no hour labels.',
});

app({
  id: 'foottabs', n: 'Foot tabs', fam: 'Work', is: 'Team chat with rooms hanging along the bottom',
  p: ['Wine: 1d1517 382a2d f3ecec e3a58f', 'Steel: 0b0d0f 23282d e9edf0 8ec0c6', 'Stone: 262625 403f3d f0efeb d8bd78', 'Light: c9cdce f6f7f7 1d1a1b 9a3d28'],
  fd: 'Hind Siliguri|400;500;600;700', v: { r: '0 0 12px 12px', rb: '0px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
.p{position:absolute;left:0;right:0;top:0;height:334px;background:var(--sf);color:var(--ink)}.wc{position:absolute;right:18px;top:16px;color:var(--mut);z-index:1}
.m{display:grid;grid-template-columns:104px 1fr;gap:20px;padding-right:86px;margin-bottom:12px;font-size:15px;line-height:21px}.m b{text-align:right;font-weight:600}.m b span{display:block;font-weight:400;color:var(--mut);font-size:13px;line-height:16px}.m a{color:var(--at);font-weight:600}
.w{padding-top:20px}.n{height:2px;background:var(--ac);margin:4px 0 14px;position:relative}.n span{position:absolute;right:18px;top:-11px;background:var(--ac);color:var(--on);font-weight:600;font-size:13px;line-height:22px;padding:0 10px}
.i{position:absolute;left:124px;right:24px;bottom:16px;height:42px;border-bottom:var(--bw) solid var(--ink);display:flex;align-items:center;justify-content:space-between;color:var(--mut);font-size:16px}.i button{font-weight:600;color:var(--ink);font-size:15px}.i button:hover{color:var(--at)}
nav{position:absolute;left:16px;top:334px;display:flex;gap:3px;font-weight:500;font-size:15px}nav a{height:38px;padding:0 16px;line-height:38px;border-radius:var(--r);background:color-mix(in srgb,var(--sf) 42%,var(--bg));color:var(--ib)}nav a:hover{height:43px}nav .o{background:var(--sf);color:var(--ink);height:46px;font-weight:700;line-height:44px}nav .u{background:var(--ac);color:var(--on)}`,
  html: `
${wc('corner')}<section class="p"><div class="w"><div class="m"><b>Bea<span>10:02</span></b><p>The new page is up on the test site. The price table still wraps on small screens.</p></div>
<div class="m"><b>Omar<span>10:09</span></b><p>Fixed. Refresh twice, the first one is an old copy. Also the footer said 2025.</p></div><div class="n"><span>New since ten</span></div>
<div class="m"><b>Tess<span>10:15</span></b><p>Then we only need the email. I’ll have it by three. <a>2 replies</a></p></div></div><label class="i">Write to Launch<button>Send</button></label></section>
<nav><a class="o">Launch</a><a class="u">Support 3</a><a>Design</a><a class="u">Bea 1</a><a>Omar</a><a>More</a></nav>`,
  do: ['Rooms hang from the bottom of the page like divider tabs. Unread ones are solid accent.', 'Names sit right-aligned in a 104px gutter, words left-aligned beside them.', 'The new-messages line runs edge to edge.'],
  no: 'No avatars, no channel list, no hash signs, no bubbles.',
});

app({
  id: 'cardlanes', n: 'Card lanes', fam: 'Work', is: 'A board where lanes are as wide as the work in them',
  p: ['Citrus: 3e3e3d 4e4e4d eae9e5 dcab4c 7ba6c4', 'Mint: 050706 191c1b e6ebe9 72bd9f d98d62', 'Blush: 373535 191717 eee9e8 e7867f 90aeb4', 'Light: ffffff ebecec 1b1b1a 865a06 2a5f80'],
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
  id: 'slidenotes', n: 'Sliding notes', fam: 'Work', is: 'Linked notes that slide over each other',
  p: ['Fern: 1c1f1c 3a403a edf1ec a3cc98', 'Ochre: 242321 45423d f1eee7 e0b867', 'Ice: 060708 272d32 e9eef1 9cc9dd', 'Light: c9cdce ffffff 1c1f1c 2d6b28'],
  fd: 'Literata|400;500;600', fb: 'Cabin|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: '-10px 0 24px rgb(0 0 0/.24)', sp: '10px' },
  css: `
section,.k{position:absolute;top:0;bottom:0;background:color-mix(in srgb,var(--sf) var(--m),var(--bg));color:var(--ib);box-shadow:var(--sh)}
.k{width:42px;left:calc(var(--i)*42px);cursor:pointer}.k span{writing-mode:vertical-rl;font:500 15px/42px var(--fd);padding-top:24px}.k:hover{background:color-mix(in srgb,var(--sf) 80%,var(--bg))}
.a{left:84px;width:236px;padding:24px 22px;font:400 14.5px/24px var(--fd)}.b{left:320px;right:0;padding:24px 24px;font:400 14.5px/24px var(--fd);color:var(--ink)}
h2{font:500 21px/1.2 var(--fd);margin-bottom:10px;letter-spacing:-.01em}.b h2{font-size:27px;margin-top:22px}p+p{margin-top:10px}u{text-decoration-color:var(--mb);text-underline-offset:4px;cursor:pointer}.o{background:var(--ac);color:var(--on);text-decoration:none;padding:2px 5px;margin:0 -2px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.wc{position:absolute;right:18px;top:18px;color:var(--mut)}.f{position:absolute;left:24px;right:24px;bottom:18px;font:400 13.5px/1.5 var(--fb);color:var(--mut);border-top:1px solid var(--ln);padding-top:10px}.f a{color:var(--at);font-weight:600}
.b li{padding-left:22px;position:relative}.b li::before{content:"";position:absolute;left:0;top:10px;width:11px;height:4px;background:var(--ac)}`,
  html: `
<a class="k" style="--i:0;--m:14%"><span>Moving house</span></a><a class="k" style="--i:1;--m:34%"><span>People to ring</span></a>
<section class="a" style="--m:60%"><h2>The kitchen</h2><p>Ripped out on the 12th. We can live without it for four days, not five.</p><p>Before then, <span class="o">what to ask the builder</span> and find the <u>old plans</u>.</p></section>
<section class="b" style="--m:100%">${wc('sq')}<h2>What to ask the builder</h2><ul><li>Is the wall holding anything up?</li><li>Who moves the boiler?</li><li>Dust. Where does it go?</li><li>What happens if it rains</li></ul><p class="f">Also linked from <a>Money, spring</a> and <a>Monday</a></p></section>`,
  do: ['Following a link slides a new page in from the right. Pages you came from narrow to a 42px spine.', 'Each page is one step lighter than the one it covers.', 'The link that opened the front page stays filled with the accent.'],
  no: 'No note list, no folders, no toolbar.',
});

app({
  id: 'depthbands', n: 'Depth bands', fam: 'Work', is: 'Outliner where nested points sit on raised ground',
  p: ['Contour: 232629 373b3f eceff1 a9c4dc', 'Moor: 3a3935 4c4b46 f1efe8 d5c17a', 'Dusk: 0c0b0e 232127 eeebf2 c3a6dd', 'Light: ffffff e8e9ea 1b1e20 2f5f8c'],
  fd: 'Martel Sans|300;400;600;700', v: { r: '16px', rb: '0px', bw: '0px', sh: 'none', sp: '6px' },
  css: `
.h{position:absolute;left:26px;right:20px;top:15px;display:flex;justify-content:space-between;font-size:13px;color:var(--mb)}.h b{color:var(--ib);font-weight:600}
.q{position:absolute;left:26px;right:0;top:44px;bottom:0;background:color-mix(in srgb,var(--ib) 5%,var(--bg));border-radius:var(--r) 0 0 0;padding:14px 0 0 22px}.q div{background:color-mix(in srgb,var(--ib) var(--m),var(--bg));border-radius:var(--r) 0 0 var(--r);padding:9px 0 9px 20px;margin:7px 0 9px 6px}
.q p{font-size:14px;line-height:25px;font-weight:300}.q h2{font-size:21px;line-height:30px;font-weight:600;letter-spacing:-.02em}.q h3{font-size:16px;line-height:26px;font-weight:600}.q p.o{color:var(--at);font-weight:600}.q p.o i{display:inline-block;width:2px;height:16px;background:var(--ac);vertical-align:-3px;margin-left:2px}
.c{display:flex;align-items:center;gap:14px}.c span{display:flex;gap:4px}.c i{width:3px;height:15px;background:var(--mb)}.c:hover i{background:var(--ac)}p.x{text-decoration:line-through;color:var(--mb)}`,
  html: `
<header class="h"><span>Book, <b>part one</b></span>${wc('plus')}</header>
<section class="q"><h2>The river</h2><div style="background:var(--sf)"><h3>She arrives in the wrong month</h3><div style="--m:17%"><p>Ferry times from 1974, check the archive</p><div style="--m:25%"><p class="o">The landlord already knows her name<i></i></p><p>He pretends he doesn’t</p></div><p class="x">Dream scene</p></div><h3 class="c">The bakery at night<span aria-label="7 points folded inside">${rep(7, () => '<i></i>')}</span></h3></div><h2 class="c">The hill<span aria-label="23 points folded inside">${rep(23, () => '<i></i>')}</span></h2></section>`,
  do: ['Every level deeper stands on ground one step lighter, like contours on a map.', 'Bands run off the right edge, only their left corners are round.', 'A folded branch shows one tally mark for each point hidden inside it.'],
  no: 'No bullets, no indent guides, no fold arrows.',
});

app({
  id: 'cellsheet', n: 'Cell sheet', fam: 'Work', is: 'A spreadsheet with charts drawn inside the cells',
  p: ['Leaf: 1e3329 2e4439 e6e9e5 b8deaf 7fa6c0', 'Clay: 363534 181716 ebe7e3 e98756 8ab09a', 'Violet: 3f3e42 4f4e52 eae9ee d4c8ff d0a55c', 'Light: f4f4f2 dcdedc 1a1c1a 32701f 24618c'],
  fd: 'Roboto Flex|400;500;600', v: { r: '2px', rb: '5px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
.h{position:absolute;left:0;right:0;top:0;height:46px;display:flex;align-items:center;gap:4px;padding:0 14px 0 10px}.h a{height:30px;padding:0 13px;line-height:30px;border-radius:var(--rb);color:var(--mut)}.h a.on{background:var(--sf);color:var(--ink);font-weight:500}.h .wc{margin-left:auto;color:var(--mut)}
.f{position:absolute;left:0;right:0;top:46px;height:32px;background:var(--sf);display:flex;align-items:center;padding:0 14px;gap:14px}.f b{font-weight:600;color:var(--at)}.f u{text-decoration:none;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}
table{position:absolute;left:0;top:78px;width:600px;table-layout:fixed}th{height:22px;text-align:center;font-size:12px;color:var(--mut)}td{height:32px;border-top:1px solid var(--ln);border-left:1px solid var(--ln);padding:0 9px;text-align:right;white-space:nowrap}td:first-child{border-left:0;text-align:center;color:var(--mut);font-size:12px;padding:0}td:nth-child(2){text-align:left}tr.t td{font-weight:600}tr.k td{font-weight:500;color:var(--mut)}td.sel{box-shadow:inset 0 0 0 2px var(--ac);position:relative}td.sel::after{content:"";position:absolute;right:-3px;bottom:-3px;width:7px;height:7px;background:var(--ac);outline:2px solid var(--bg)}td.r{background:color-mix(in srgb,var(--ac2) 18%,var(--bg))}td i{display:block;height:12px;background:var(--ac);width:calc(var(--w)*1%);border-radius:var(--r)}td.l{color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}
.s2{position:absolute;right:14px;bottom:10px;color:var(--mut);background:var(--bg);padding:2px 0 2px 10px}.s2 b{font-weight:500;color:var(--ink);margin-left:4px}`,
  html: (() => { const L = [2, 5, 4, 7, 6, 9, 8, 11]; const sp = (s) => svg(86, 20, `<path d="M${L.map((v, i) => `${i * 12 + 1} ${18 - ((v * s) % 13) * 1.250}`).join('L')}" fill="none" stroke="var(--mut)" stroke-width="1.5"/>`); return `
<header class="h"><a class="on">Bakery</a><a>Rent</a><a>Staff</a><a>Add a sheet</a>${wc('corner')}</header><p class="f"><b>D7</b><span>= sum(<u>D2:D6</u>)</span></p>
<table><colgroup><col width="32"><col width="140"><col width="78"><col width="88"><col width="112"><col></colgroup><tr>${each(['', 'A', 'B', 'D', 'E', 'F'], x => `<th>${x}</th>`)}</tr>
${each([['1', 'Item', 'Sold', 'Made', 'Eight weeks', 'Share', 'k'], ['2', 'Rye loaf', '212', '1,060', 1, 78], ['3', 'Buns, six', '340', '1,190', 3, 88], ['4', 'Seed bar', '96', '288', 7, 22], ['5', 'Almond cake', '58', '1,334', 5, 98], ['6', 'Coffee', '410', '1,025', 2, 75], ['7', 'Total', '1,116', '4,897', 0, 0, 't'], ['8', '', '', '', 0, 0]], ([n, a, b, c, l, w, k]) => `<tr class="${k || ''}"><td>${n}</td><td>${a}</td><td>${b}</td><td class="${n === '7' ? 'sel' : +n > 1 && +n < 7 ? 'r' : ''}">${c}</td><td>${typeof l === 'string' ? l : l ? sp(l) : ''}</td><td>${typeof w === 'string' ? `<span style="display:block;text-align:left">${w}</span>` : w ? `<i style="--w:${w}"></i>` : ''}</td></tr>`)}</table>
<p class="s2">Average<b>979</b></p>`; })(),
  do: ['Bars and lines are drawn in cells, at cell height, with no axes.', 'The cells a formula reads are tinted in the colour of its reference.', 'Sheet tabs are at the top, where the title would be.'],
  no: 'No ribbon, no green header bar.',
});

app({
  id: 'slidestrip', n: 'Slide strip', fam: 'Work', is: 'A deck editor with one big slide and a strip of tiny ones',
  p: ['Azure: 333539 15171a e7e9ed 6fa3dc d98c6a', 'Persimmon: 0c0b0b 3a3939 ebe8e6 ffc1a7 7d9fb5', 'Spruce: 060706 1a1c1b e7eae8 69ad90 d8a75c', 'Light: d7e9f6 ffffff 1b1a1a b34a1f 2f5b75'],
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
  p: ['Peony: 0a040c 221725 ece8eb fbbdd3 8fae84', 'Harvest: 3f3e3c 4f4e4c eae7de d99c4c 78a599', 'Cobalt: 34353a 16171b e7e8ee 849ffb d79a62', 'Light: dfe1e0 ffffff 1b1a18 8a5206 25645a'],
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
  p: ['Petrol: 183238 284349 e5eaeb 53b6bf dba355', 'Clay: 080606 1d1b1a ebe7e4 ed8457 8fa3b8', 'Moss: 0b0c09 393a36 e8eae3 c8d9a6 c98a63', 'Light: c9cdce f3f5f5 1a1d1e 1c5f66 8d580c'],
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
    p: ['Terracotta: 060607 1c1c1d ebe9e6 d08058 6d95a6', 'Mustard: 363632 171714 ebeadf ebcd90 74988a', 'Orchid: 3f3e40 4f4e50 ece9ed bd8bb8 8ba3c6', 'Light: ffffff ebecec 1b1b1c b4562b 34677c'],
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
<footer class="b"><p><b>Mill Lane plans</b>Rosa is talking, 18 min in</p><button class="off">${ic('M8 2.5a2 2 0 0 0-2 2V8a2 2 0 0 0 4 0V4.5a2 2 0 0 0-2-2M4 7.5a4 4 0 0 0 8 0M8 11.5V14M2.5 2.5l11 11', 20)}</button><button>${ic('M2 4.5h8v7H2zM10 7l4-2.5v7L10 9', 20)}</button><button>${ic('M2 3.5h12v8H2zM5.5 14h5M8 6v3.5', 20)}</button><button class="e">Leave</button>${wc('x')}</footer>`,
    do: ['Whoever is talking fills 70% of the window. Everyone else shares one column.', 'Captions sit on the picture in a dark pill.', 'Muted is an inverted button, so it’s obvious at a glance.'],
    no: 'No equal grid of faces, no red hang-up circle.',
  });
}

app({
  id: 'loosewall', n: 'Loose wall', fam: 'Work', is: 'A whiteboard with notes, a hand-drawn loop and one tool dock',
  p: ['Butter: 1e3329 2e4439 ecebe6 e0bd68 7fa8c9', 'Coral: 0c0b0b 3b3939 ede9e8 e28f79 89b0a4', 'Pistachio: 060705 1a1c19 e9ece4 a6c66c c891a7', 'Light: f4f4f2 dcdedc 1c1c1b dcae3e 2b638b'],
  fd: 'Shantell Sans|400;500;600', fb: 'Figtree|400;500;600', v: { r: '2px', rb: '10px', bw: '3px', sh: '0 6px 14px rgb(0 0 0/.28)', sp: '6px' },
  css: `
background:radial-gradient(var(--ln) 1px,transparent 1.3px) 0 0/20px 20px,var(--bg);
.n{position:absolute;width:112px;min-height:96px;background:var(--c);color:var(--k);padding:11px 12px;font:500 14.5px/1.25 var(--fd);border-radius:var(--r);box-shadow:var(--sh);rotate:var(--a);transition:rotate .25s,scale .25s;cursor:grab}.n:hover{rotate:0deg;scale:1.05}
svg.d{position:absolute;inset:0;pointer-events:none}
h1{position:absolute;left:26px;top:20px;font:600 27px/1.05 var(--fd);letter-spacing:-.02em}
.t{position:absolute;left:50%;translate:-50%;bottom:16px;background:var(--sf);border-radius:14px;box-shadow:var(--sh);display:flex;align-items:flex-end;padding:0 10px;height:50px;gap:7px;overflow:hidden}.t i{width:20px;height:36px;border-radius:10px 10px 0 0;background:var(--c);position:relative;cursor:pointer;transition:height .2s}.t i::before{content:"";position:absolute;left:7px;top:-6px;width:6px;height:8px;border-radius:3px 3px 0 0;background:var(--c)}.t i:hover,.t i.on{height:42px}.t button{width:32px;height:32px;margin-bottom:9px;display:grid;place-items:center;border-radius:8px;color:var(--mut)}.t button:hover{color:var(--ink)}.t b{width:26px;height:26px;margin:0 0 12px 4px;background:var(--ac);border-radius:3px}
.w{position:absolute;right:18px;top:18px;color:var(--mut)}
.c{position:absolute;font-weight:600;font-size:12px;background:var(--ac2);color:var(--on2);padding:2px 8px;border-radius:2px 9px 9px 9px}`,
  html: `
<h1>Why do people<br>leave the queue?</h1><div class="w">${wc('ring')}</div>
<div class="n" style="left:40px;top:112px;--a:-3deg;--c:var(--ac);--k:var(--on)">Can’t see how long is left</div><div class="n" style="left:168px;top:142px;--a:2deg;--c:var(--ac);--k:var(--on)">Signs point the wrong way</div><div class="n" style="left:58px;top:222px;--a:1.5deg;--c:var(--ink);--k:var(--bg)">One till open at lunch</div>
<div class="n" style="left:398px;top:92px;--a:-1.5deg;--c:var(--ac2);--k:var(--on2)">Try a number on a screen</div><div class="n" style="left:446px;top:208px;--a:3deg;--c:var(--ink);--k:var(--bg)">Order by phone, skip it all</div>
${svg(600, 390, '<path d="M150 104C70 88 14 128 24 214S64 336 160 334s146-60 140-138-66-88-150-92c-20-1-40 0-54 4" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><path d="M304 196c30-18 52-28 84-34M374 150l16 11-11 16" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', 'class="d"')}
<span class="c" style="left:532px;top:180px">Ida</span>
<nav class="t"><button>${ic('M4 2.5l8.5 5.5-4 1L6.5 13z', 18)}</button><i class="on" style="--c:var(--ink)"></i><i style="--c:var(--ac)"></i><i style="--c:var(--ac2)"></i><b></b><button>${ic('M3 4V3h10v1M8 3v10M6 13h4', 18)}</button></nav>`,
  do: ['Notes are 112px squares, tilted up to 3 degrees, and straighten when you point at them.', 'Pens stand in the dock as shapes in their own colour. The one in use stands taller.', 'Loops and arrows are single 3px strokes with round ends.'],
  no: 'No sticky-note texture, no eight note colours.',
});

app({
  id: 'blackout', n: 'Blacked out', fam: 'Work', is: 'A to-do list where finished lines are covered over',
  p: ['Jade: 2f3232 454949 eef2f0 7fcfae', 'Mustard: 0b0b09 23231f f1efe6 e2bd55', 'Brick: 262120 3b3534 f3edeb e8846c', 'Light: f4f4f2 dcdedc 161817 136a4c'],
  fd: 'Archivo Narrow|400;500;600;700', v: { r: '0px', rb: '0px', bw: '0px', sh: 'none', sp: '12px' },
  css: `
.h{position:absolute;left:28px;right:22px;top:20px;display:flex;justify-content:space-between;font-size:15px;color:var(--mb)}.h b{color:var(--ib);font-weight:600}
ol{position:absolute;left:28px;right:28px;top:52px;font:500 39px/50px var(--fd);letter-spacing:-.025em}li{display:flex;align-items:center;justify-content:space-between;height:50px;cursor:pointer}li small{font:400 15px/1 var(--fd);letter-spacing:0;color:var(--mb)}
li i{height:33px;width:calc(var(--w)*1px);background:var(--ib)}li i.l{background:var(--ac)}li:hover span{box-shadow:inset 0 -5px 0 var(--ac)}li.a{color:var(--mb)}li.a::after{content:"";width:3px;height:36px;background:var(--ac);margin-right:auto;margin-left:8px}
.f{position:absolute;left:28px;right:0;bottom:0;height:34px;display:flex;justify-content:space-between;font-size:14.5px;color:var(--mb);align-items:center}`,
  html: `
<header class="h"><span><b>Tuesday</b>, two gone and three to go</span>${wc('line')}</header>
<ol><li><i style="--w:312"></i><small>8:20</small></li><li><i class="l" style="--w:236"></i><small>just now</small></li><li><span>Call the school about the bus</span><small>before 3:30</small></li><li><span>Send Ana the two photos</span></li><li><span>Find the drill</span></li><li class="a">Add a line</li></ol>
<p class="f">Click a line to cover it. Hold a cover to read what was there.</p>`,
  do: ['Tasks are 39px lines of narrow type, one per row, with nothing beside them.', 'Finishing one lays a solid bar over it, exactly as wide as the words.', 'The newest cover keeps the accent until the next one goes down.'],
  no: 'No checkboxes, no circles, no greyed-out text with a strike.',
});

app({
  id: 'marginmarks', n: 'Margin marks', fam: 'Work', is: 'A PDF reader with notes tied to the line by a coloured edge',
  p: ['Pink: 3f3e3f 4f4e4f ebe8ea dc8ba0 8bb39c', 'Marker: 0b0b0c 39393a e9e9e7 ddb131 7da4cb', 'Green: 2c2e2d 3d3f3e e8ebe9 b4ddbc d79c63', 'Light: dae8f8 ffffff 1c1c1d d4a531 2a6096'],
  fd: 'Source Sans 3|400;600', fb: 'Source Sans 3|400;600', v: { r: '3px', rb: '7px', bw: '1px', sh: '0 6px 22px rgb(0 0 0/.3)', sp: '8px' },
  css: `
font-size:14px;
.p{position:absolute;left:92px;top:16px;width:314px;bottom:0;background:var(--sf);color:var(--ink);box-shadow:var(--sh);padding:28px 32px;font-size:13.5px;line-height:21px}.p h1{font-weight:600;font-size:19px;line-height:1.2;letter-spacing:-.015em;margin-bottom:10px}.p p+p{margin-top:9px}.p mark{background:color-mix(in srgb,var(--ac) 38%,var(--sf));color:var(--ink);padding:2px 0}.p mark.b{background:color-mix(in srgb,var(--ac2) 38%,var(--sf))}.p table{width:100%;margin-top:11px}.p td{border-top:1px solid var(--ln);line-height:23px}.p td:last-child{text-align:right;font-weight:600}
.n{position:absolute;right:16px;width:162px;background:var(--c);color:var(--k);padding:9px 11px;border-radius:0 var(--r) var(--r) 0;line-height:1.35;font-size:13.5px;clip-path:polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%);padding-left:19px}.n b{display:block;font-weight:600}
.t{position:absolute;left:18px;top:52px;display:grid;gap:8px}.t i{width:42px;height:54px;background:var(--sf);border-radius:2px;position:relative;cursor:pointer}.t i.on{outline:2px solid var(--ac);outline-offset:2px}.t i::after{content:"";position:absolute;left:8px;right:8px;top:9px;height:var(--h,30px);background:repeating-linear-gradient(var(--mut) 0 1.5px,transparent 1.5px 5px);opacity:.6}.t i.m::before{content:"";position:absolute;right:-5px;top:16px;width:5px;height:10px;background:var(--ac)}
.w{position:absolute;left:18px;top:18px;color:var(--mb)}.g{position:absolute;right:16px;bottom:16px;width:162px;color:var(--mb);line-height:1.35}`,
  html: `
<div class="w">${wc('x')}</div><nav class="t"><i class="m"></i><i class="on m"></i><i style="--h:16px"></i><i></i><i style="--h:22px"></i></nav>
<article class="p"><h1>4. Ending the lease</h1><p>Either side may end this agreement by giving <mark>two months’ notice in writing</mark>. Email counts as writing.</p><p>The deposit is returned within ten days, <mark class="b">less the cost of any repair above fair wear</mark>, shown with receipts.</p><table><tr><td>Deposit held</td><td>$1,850</td></tr><tr><td>Held by</td><td>Safe Deposits Ltd</td></tr></table><p>Keys must be handed back in person on the last day.</p></article>
<div class="n" style="top:72px;--c:var(--ac);--k:var(--on)"><b>You</b>So by 1 May at the latest</div><div class="n" style="top:158px;--c:var(--ac2);--k:var(--on2)"><b>Lena</b>Ask what “fair wear” means here</div><p class="g">Page 2 of 5, two notes on it</p>`,
  do: ['Notes are solid colour with a point cut into the edge that aims at the line.', 'Each reader has one accent, used for both highlight and note.', 'Page thumbnails show a small tab where notes are.'],
  no: 'No toolbar of stamps, no yellow comment icons.',
});
}

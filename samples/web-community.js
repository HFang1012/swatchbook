/* Websites: community */
{
web({
  id: 'brackets', n: 'Bracket threads', fam: 'Community', is: 'A discussion where replies hang inside nested brackets',
  p: ['Blue: 3c3f42 4c4f52 e8eaed 82abda c9a56b', 'Clay: 363534 181716 ebe7e0 d68c64 86a3b5', 'Green: 060706 1a1c1a e8ebe6 8cb97a cc8c74', 'Light: c9cdce f3f5f5 1c1b1a a5481f 33607a'],
  fd: 'Radio Canada Big|400;500;600;700', v: { r: '10px', rb: '6px', bw: '2px', sh: 'none', sp: '14px' },
  css: `
.h{position:absolute;left:28px;right:28px;top:20px}h1{font:600 24px/1.15 var(--fd);letter-spacing:-.04em}.h p{color:var(--mut);margin-top:4px}
.t{position:absolute;left:28px;right:28px;top:92px}
.c{position:relative;padding:0 0 12px 22px}.c::before{content:"";position:absolute;left:0;top:4px;bottom:12px;width:11px;border:2px solid var(--ln);border-right:0;border-radius:var(--r) 0 0 var(--r);transition:border-color .2s}
.c:hover::before{border-color:var(--mut)}.c.op::before{border-color:var(--ac)}.c.b::before{border-color:var(--ac2)}
.c .c{padding-bottom:0;margin-top:11px}.c .c::before{bottom:0}
.n{display:flex;gap:9px;font-size:12.5px;color:var(--mut)}.n b{color:var(--ink);font-weight:600}.n span:last-child{margin-left:auto}
.c>p{font-size:14px;line-height:1.45}
.r{position:absolute;left:0;right:0;bottom:0;height:52px;background:var(--sf);display:flex;align-items:center;padding:0 28px;gap:12px;color:var(--mut)}.r button{margin-left:auto;border:2px solid var(--ac);border-right:0;border-radius:10px 0 0 10px;color:var(--ink);font-weight:600;padding:6px 4px 6px 14px}.r button:hover{color:var(--at);padding-left:20px}`,
  html: `
<header class="h"><h1>Is a standing desk worth it?</h1><p>Asked by Priya in Home office, 31 replies</p></header>
<section class="t"><div class="c b"><p class="n"><b>Oskar</b>2 h<span>48 agree</span></p><p>Worth it if you change position often. Mine moves four times a day and my back stopped complaining.</p>
<div class="c op"><p class="n"><b>Priya</b>1 h<span>12 agree</span></p><p>Do you use presets or just hold the button?</p><div class="c"><p class="n"><b>Oskar</b>54 min<span>9 agree</span></p><p>Presets. Two buttons, never think about it.</p></div></div></div>
<div class="c"><p class="n"><b>Tamsin</b>40 min<span>21 agree</span></p><p>Try a shelf on your current desk for a week first. It’s free.</p></div></section>
<footer class="r">Add what you know<button>Reply</button></footer>`,
  do: ['Every reply is held by a 2px bracket with a 10px corner. Nested replies get their own bracket.', 'The person who asked is the first accent. The most agreed reply is the second.', 'Agreement is counted in words at the end of the name line.'],
  no: 'No avatars, no vote arrows, no boxes around comments.',
});

web({
  id: 'roomsgrid', n: 'Rooms by hour', fam: 'Community', is: 'An event programme where talks span rooms and hours',
  p: ['Gold: 070605 1d1c1a eeeae1 dda33f 80939c', 'Blue: 3c3f43 4c4f53 e8ecf0 69a9eb a99a7c', 'Coral: 383434 191616 f0eae9 fdc0b4 8899a0', 'Light: ffffff ebecec 1b1a18 895a0a 3d5661'],
  fd: 'Encode Sans Semi Condensed|500;600;700', fb: 'Encode Sans|400;500;600', v: { r: '0px', rb: '0px', bw: '2px', sh: 'none', sp: '2px' },
  css: `
.g{position:absolute;inset:0;display:grid;grid-template-columns:104px repeat(3,1fr);grid-template-rows:88px 28px repeat(4,1fr);gap:2px}
.g>*{padding:10px 13px}
.h{grid-column:1/-1;display:flex;align-items:flex-end;gap:16px;padding:0 20px 12px 16px!important}h1{font:700 48px/.85 var(--fd);letter-spacing:-.04em}.h p{color:var(--mb);line-height:1.35;white-space:nowrap}.h button{margin-left:auto;background:var(--ac);color:var(--on);font-weight:600;padding:10px 19px;white-space:nowrap;-webkit-mask:radial-gradient(circle at 0 50%,transparent 7px,#000 7.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 7px,#000 7.5px) 100% 0/51% 100% no-repeat;mask:radial-gradient(circle at 0 50%,transparent 7px,#000 7.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 7px,#000 7.5px) 100% 0/51% 100% no-repeat}.h button:hover{background:var(--ib);color:var(--bg)}
.r{font-weight:600;font-size:12.5px;padding:5px 13px!important;color:var(--mb)}
.t{font:600 19px/1 var(--fd);padding-left:16px!important}
.k{background:var(--sf);color:var(--ink);font-weight:600;font-size:14px;line-height:1.25;transition:background .2s;cursor:pointer}.k span{display:block;font-weight:400;font-size:12.5px;color:var(--mut);margin-top:2px}.k:hover{background:var(--ln)}
.k.a{background:var(--ac);color:var(--on)}.k.a span{color:var(--on)}.k.b{background:var(--ac2);color:var(--on2)}.k.b span{color:var(--on2)}
.k.br{background:repeating-linear-gradient(135deg,var(--sf) 0 2px,transparent 2px 8px);color:var(--ib)}`,
  html: `
<div class="g"><header class="h"><h1>Loose Ends</h1><p>A day for people who finish things<br>Saturday 6 March, Old Mill</p><button>Get a ticket</button></header>
<i></i><p class="r">Hall</p><p class="r">Loft</p><p class="r">Yard</p>
<p class="t">9:30</p><div class="k a" style="grid-column:2/5">Opening: the last ten percent<span>Noor Haddad</span></div>
<p class="t">11:00</p><div class="k" style="grid-row:4/6;grid-column:2">Ship it small<span>Kofi Mensah, with a live repair of something you bring</span></div><div class="k">Saying no kindly<span>Elif Kaya</span></div><div class="k b" style="grid-row:4/6;grid-column:4">Mending table<span>Drop in any time. Tools are there.</span></div>
<p class="t" style="grid-row:5;grid-column:1">12:30</p><div class="k" style="grid-row:5;grid-column:3">Old code, new eyes<span>Jo Lindqvist</span></div>
<p class="t">2:00</p><div class="k br" style="grid-column:2/4">Long lunch</div><div class="k">Closing walk<span>Meet by the gate</span></div></div>`,
  do: ['The grid is the poster: 2px gaps, no margins, square corners.', 'Talks span as many rooms and hours as they need. Size is information.', 'Breaks are hatched and have no fill.'],
  no: 'No speaker headshots, no countdown, no sponsor strip.',
});

{
  /* Faces made only from circles, half circles and rectangles. */
  const face = i => {
    const r = rnd(i * 37 + 11), c = ['ac', 'ac2', 'ink', 'mut'], b = c[Math.floor(r() * 4)], h = c.filter(x => x !== b)[Math.floor(r() * 3)], k = Math.floor(r() * 5), e = Math.floor(r() * 3);
    const hair = ['<path d="M18 46a32 32 0 0 1 64 0z"/>', '<path d="M18 74V46a32 32 0 0 1 64 0v28H70V46H30v28z"/>', '<path d="M18 46V22h64v24z"/>', '<circle cx="50" cy="17" r="13"/><path d="M20 44a30 30 0 0 1 60 0z"/>', '<path d="M18 46a32 32 0 0 1 64 0L50 30z"/>'][k];
    const eyes = ['<path d="M38 54v6M62 54v6" stroke="var(--bg)" stroke-width="4"/>', '<circle cx="38" cy="57" r="8"/><circle cx="62" cy="57" r="8"/><path d="M46 57h8" stroke="var(--bg)" stroke-width="3"/>', '<path d="M33 58h10M57 58h10" stroke="var(--bg)" stroke-width="4"/>'][e];
    return svg(100, 100, `<path d="M8 100a42 30 0 0 1 84 0z" fill="var(--${h})"/><path d="M22 40h56v24a28 28 0 0 1-56 0z" fill="var(--${b})"/><g fill="var(--${h})">${hair}</g><g fill="var(--bg)">${eyes}<path d="M42 72h16a8 8 0 0 1-16 0z"/></g>`, 'preserveAspectRatio="xMidYMax meet"');
  };
  web({
    id: 'shapefaces', n: 'Shape faces', fam: 'Community', is: 'A people directory with portraits built from circles and squares',
    p: ['Terracotta and teal: 352839 46394a ebe7e1 d1845f 74a09f', 'Mustard and blue: 060608 1b1c1e e9eaec ebcd94 7d9fc6', 'Rose and moss: 0c0b0c 3a393a ede9ea cb8593 91a877', 'Light: f4f4f2 dcdedc 1c1b1b b34f26 2c6a68'],
    fd: 'Parkinsans|400;500;600;700', v: { r: '16px', rb: '99px', bw: '0px', sh: 'none', sp: '8px' },
    css: `
.g{position:absolute;left:26px;right:26px;top:94px;bottom:22px;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(2,1fr);gap:8px}
.g>a{background:var(--sf);border-radius:var(--r);position:relative;overflow:hidden;padding:10px 10px 0;font-weight:500;font-size:12.5px;line-height:1.2}.g>a svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:82px;transition:translate .25s}.g>a:hover svg{translate:0 -6px}
.g .w{grid-column:span 2;background:var(--ac);color:var(--on);font-weight:600;font-size:15px}.g .w span{display:block;font-weight:400;font-size:12.5px;margin-top:3px;width:120px;line-height:1.35}.g .w svg{left:auto;width:100px;height:92px;right:4px}
.t{position:absolute;left:26px;right:26px;top:22px;display:flex;align-items:center;gap:7px}h1{font:600 31px/1 var(--fd);letter-spacing:-.05em;margin-right:auto}
.t a{padding:7px 13px;border-radius:var(--rb);background:var(--sf);color:var(--mut);font-weight:500}.t a:hover{color:var(--ink)}.t .on{background:var(--ink);color:var(--bg)!important}`,
    html: `
<header class="t"><h1>Who to ask</h1><a class="on">Everyone</a><a>Design</a><a>Support</a><a>Money</a></header>
<section class="g">${['Amara', 'Bo', 'Celeste'].map((n, i) => `<a>${n}${face(i + 2)}</a>`).join('')}<a class="w">Dario<span>Knows where every contract is. Free now.</span>${face(41).replace(/var\(--ac\)/g, 'var(--sf)')}</a>${['Esme', 'Farid', 'Gwen', 'Hiro', 'Inez', 'Jonah', 'Kaya'].map((n, i) => `<a>${n}${face([14, 19, 23, 8, 31, 12, 27][i])}</a>`).join('')}</section>`,
    do: ['Portraits use only circles, half circles and rectangles in the two accents and two greys.', 'Heads are cropped by the bottom of a 16px tile and rise 6px on hover.', 'One tile is two wide for the person who can help now.'],
    no: 'No photos, no job titles in small caps, no social icons.',
  });
}

web({
  id: 'payrange', n: 'Pay ranges', fam: 'Community', is: 'Job rows with salary drawn on one shared scale',
  p: ['Jade: 010905 0d2017 e8ebe9 73b394', 'Amber: 363532 181714 edeae2 d3a34f', 'Blue: 3c3f42 4c4f52 e9eaee 7ca8ea', 'Light: d8ece0 ffffff 1a1c1b 1f6b4a'],
  fd: 'SUSE|400;500;600;700', v: { r: '99px', rb: '8px', bw: '6px', sh: 'none', sp: '12px' },
  css: `
.t{position:absolute;left:28px;right:28px;top:22px;display:flex;align-items:flex-end;justify-content:space-between}h1{font:600 34px/.95 var(--fd);letter-spacing:-.045em}.t p{color:var(--mut);font-size:14px}
.ax{position:absolute;left:302px;right:28px;top:98px;display:flex;justify-content:space-between;font-size:12px;color:var(--mut)}
.l{position:absolute;left:0;right:0;top:120px}
.j{display:grid;grid-template-columns:246px 1fr;gap:0 28px;padding:0 28px;height:50px;align-items:center;border-top:1px solid var(--ln);transition:background .2s}.j b{font-weight:600;font-size:15px;display:block;line-height:1.3}.j span{color:var(--mut);font-size:13px}.j:hover{background:var(--sf)}
.b{position:relative;height:6px;border-radius:var(--r);background:var(--ln)}.b i{position:absolute;top:0;height:6px;left:calc(var(--a)*1%);right:calc(100% - var(--b)*1%);background:var(--ink);border-radius:var(--r)}
.o{background:var(--sf);height:118px;grid-template-rows:50px 1fr}.o .b i{background:var(--ac);height:14px;top:-4px}.o p{font-size:13.5px;color:var(--mut);align-self:start;line-height:1.45;margin-top:-3px}.o div:last-child{display:flex;align-items:center;gap:14px;align-self:start;font-weight:500}
.o button{background:var(--ac);color:var(--on);font-weight:700;padding:9px 16px;border-radius:var(--rb)}.o button:hover{filter:brightness(1.1)}`,
  html: `
<header class="t"><h1>Jobs that say<br>what they pay</h1><p>112 open today, 40 remote</p></header><p class="ax"><span>$40k</span><span>$80k</span><span>$120k</span><span>$160k</span></p>
<section class="l"><div class="j"><div><b>Kitchen designer</b><span>Oakline, Bristol</span></div><div class="b"><i style="--a:8;--b:30"></i></div></div>
<div class="j o"><div><b>Support lead</b><span>Ferry, anywhere in Europe</span></div><div class="b"><i style="--a:34;--b:62"></i></div><p>Four people, no night shifts, two weeks to try it before you both decide.</p><div><button>Apply in two minutes</button>$82k to $115k</div></div>
<div class="j"><div><b>Field engineer</b><span>Northgrid, Leeds</span></div><div class="b"><i style="--a:26;--b:48"></i></div></div><div class="j"><div><b>Staff engineer</b><span>Lattice, remote</span></div><div class="b"><i style="--a:70;--b:97"></i></div></div></section>`,
  do: ['Every row draws its pay on the same axis, so rows compare without reading numbers.', 'The open row grows to 118px and its bar thickens from 6px to 14px in the accent.', 'Rows run to the page edges with hairlines between.'],
  no: 'No company logos, no tag pills, no “urgent” badges.',
});

web({
  id: 'pollfill', n: 'Poll fill', fam: 'Community', is: 'Answers as full-width bands you can read from across a room',
  p: ['Mint: 333635 151817 e8eeeb 6ec69f', 'Apricot: 0c0b0a 3b3938 f0ebe4 ea915b', 'Cornflower: 060609 1b1c20 eaebf0 bdd1fd', 'Light: dfe1e0 ffffff 1d1b1a a8481c'],
  fd: 'Mona Sans|500;600;700', v: { r: '0px', rb: '0px', bw: '0px', sh: 'none', sp: '4px' },
  css: `
.q{position:absolute;left:28px;right:28px;top:22px;display:flex;justify-content:space-between;align-items:flex-start}h1{font:700 33px/1.02 var(--fd);letter-spacing:-.05em;width:400px}.q p{text-align:right;color:var(--mut);line-height:1.4}
.a{position:absolute;left:0;right:0;top:112px;bottom:0;display:grid;gap:4px}
.a button{position:relative;overflow:hidden;background:var(--sf);display:flex;align-items:center;padding:0 28px;font-weight:600;font-size:19px;letter-spacing:-.02em}.a button b{margin-left:auto;font-weight:700;font-size:26px;letter-spacing:-.05em}
.a button::before{content:"";position:absolute;inset:0 auto 0 0;width:calc(var(--v)*1%);background:var(--ln);transition:width .5s}.a button>*{position:relative}.a button.w::before{background:var(--ac)}.a .w span{color:var(--on)}.a button:hover::before{filter:brightness(1.15)}
.a em{font-style:normal;font-weight:500;font-size:13px;letter-spacing:0;margin-left:12px}`,
  html: `
<header class="q"><h1>Where should the next meetup be?</h1><p>214 votes<br>Closes at 6 pm</p></header>
<section class="a">${each([['The bakery on Finn Street', 46, 'w'], ['Riverside, if it’s dry', 27, '', 'your vote'], ['Someone’s living room', 18], ['Online again', 9]], ([t, v, c, m]) => `<button class="${c || ''}" style="--v:${v}"><span>${t}</span>${m ? `<em>${m}</em>` : ''}<b>${v}</b></button>`)}</section>`,
  do: ['Bands split the remaining height equally with 4px gaps and touch both page edges.', 'The fill is the result. Only the leader gets the accent.', 'Numbers have no percent sign because they add up to a hundred in plain view.'],
  no: 'No rounded progress bars, no charts, no confetti.',
});

web({
  id: 'floorseats', n: 'Floor plan', fam: 'Community', is: 'Pick a desk from a top-down office drawing',
  p: ['Moss and clay: 3d3f3d 4d4f4d e8ebe5 8fb37c d58a66', 'Slate and gold: 090b0e 37393d e8ebee b6d5f4 d2a457', 'Mauve and mint: 2f2d30 403d41 ece8ed b594c4 7fb39d', 'Light: c9cdce f3f5f5 1b1d1b 3f7029 a84a1e'],
  fd: 'Signika|400;500;600', v: { r: '5px', rb: '99px', bw: '2px', sh: 'none', sp: '10px' },
  css: `
svg.m{position:absolute;left:206px;top:18px}.m .d{cursor:pointer;transition:fill .15s}.m .d:hover{fill:var(--mut)}.m text{font:500 12px/1 var(--fd);fill:var(--mut)}
.l{position:absolute;left:26px;top:24px;bottom:24px;width:164px;display:flex;flex-direction:column}h1{font:600 30px/1 var(--fd);letter-spacing:-.035em;margin-bottom:14px}
.d7{display:flex;justify-content:space-between;margin-bottom:auto}.d7 a{width:28px;text-align:center;font-weight:500;font-size:14px;line-height:28px;border-radius:50%;color:var(--mut)}.d7 a:hover{color:var(--ink)}.d7 a.on{background:var(--ink);color:var(--bg)}.d7 a span{display:block;font-weight:400;font-size:11.5px;line-height:15px}
.l p{font-size:14px;line-height:1.45;color:var(--mut)}.l p b{display:block;color:var(--ink);font-weight:600;font-size:17px;letter-spacing:-.02em;white-space:nowrap}.l button{margin-top:13px;height:42px;background:var(--ac);color:var(--on);font-weight:600;font-size:15px;border-radius:var(--rb);text-align:center}.l button:hover{filter:brightness(1.1)}`,
  html: (() => { const D = (x, y, s = 'sf', f = 0) => `<g class="d" fill="var(--${s})"><rect x="${x}" y="${y}" width="46" height="24" rx="4"/><rect x="${x + 14}" y="${f ? y - 13 : y + 27}" width="18" height="10" rx="5"/></g>`; const T = ['sf', 'ln', 'sf', 'ln', 'ac2', 'sf', 'ac', 'ln', 'sf', 'ln', 'sf', 'sf']; return `
<section class="l"><h1>Sit near someone</h1><nav class="d7">${each([['M', 4], ['T', 5], ['W', 6, 1], ['T', 7], ['F', 8]], ([a, b, o]) => `<a class="${o ? 'on' : ''}">${b}</a>`)}</nav><p><b>Desk 7, by the window</b>Next to Mei until four. Two screens, one good chair.</p><button>Take it for Wednesday</button></section>
${svg(376, 354, `<path d="M2 2h372v350H252v-70H150v70H2z" fill="none" stroke="var(--mut)" stroke-width="4"/><path d="M152 352h98" stroke="var(--ln)" stroke-width="4" stroke-dasharray="6 6"/><path d="M250 2v112M250 150v20M250 170h124" stroke="var(--mut)" stroke-width="3" fill="none"/><path d="M250 114a36 36 0 0 0 36 36h-36z" fill="var(--sf)"/>
${T.map((s, i) => D(26 + (i % 4) * 50, 40 + Math.floor(i / 4) * 86 + 0, s, 0)).join('')}<path d="M24 66h202M24 152h202M24 238h202" stroke="none"/>
<rect x="282" y="36" width="60" height="92" rx="30" fill="var(--sf)"/><text x="312" y="86" text-anchor="middle">Quiet room</text>
<circle cx="292" cy="218" r="20" fill="var(--sf)"/><circle cx="340" cy="244" r="15" fill="var(--sf)"/><text x="314" y="196" text-anchor="middle">Kitchen</text><path d="M352 276v60h-72" fill="none" stroke="var(--ln)" stroke-width="10"/><text x="201" y="332" text-anchor="middle">Way in</text><circle cx="149" cy="138" r="16" fill="none" stroke="var(--ac)" stroke-width="2"/>`.replace('<circle cx="149" cy="138" r="16" fill="none" stroke="var(--ac)" stroke-width="2"/>', ''), 'class="m"')}`; })(),
  do: ['The plan is drawn with one 4px wall line. Desks are 46 by 24px with a pill for the chair.', 'Yours is the first accent, your teammate the second, taken desks are the line colour.', 'The sentence on the left explains the selected desk in human terms.'],
  no: 'No legend box, no pins, no zoom controls.',
});

web({
  id: 'dayarc', n: 'Day arc', fam: 'Community', is: 'Booking times placed along the arc of the day',
  p: ['Honey: 242e3f 353f51 eeeadf dba94f', 'Coral: 080606 1e1b1b f0e9e8 e0836f', 'Ice: 090b0e 37393d e8ecef 73bbe4', 'Light: ffffff ebecec 1c1b18 875708'],
  fd: 'Maven Pro|400;500;600', v: { r: '50%', rb: '99px', bw: '2px', sh: 'none', sp: '12px' },
  css: `
svg{position:absolute;left:0;top:0}
.s1{position:absolute;width:56px;height:56px;margin:-28px;border-radius:50%;background:var(--sf);font-weight:500;font-size:14px;text-align:center;transition:scale .2s}.s1:hover{scale:1.12}.s1.no{background:var(--bg);color:var(--mut);text-decoration:line-through}.s1.on{background:var(--ac);color:var(--on);font-weight:600;font-size:17px;width:76px;height:76px;margin:-38px}
.c{position:absolute;left:170px;right:170px;top:184px;text-align:center}h1{font:500 32px/1.05 var(--fd);letter-spacing:-.045em;margin-bottom:8px}.c p{color:var(--mut);font-size:14px}.c button{margin-top:16px;height:44px;padding:0 24px;border-radius:var(--rb);background:var(--ink);color:var(--bg);font-weight:600;font-size:14.5px}.c button:hover{background:var(--ac);color:var(--on)}
.b{position:absolute;bottom:22px;color:var(--mut)}`,
  html: `
${svg(600, 390, `<path d="${arc(300, 330, 250, -90, 90)}" stroke="var(--ln)" stroke-width="2" fill="none"/><path d="${arc(300, 330, 250, -90, 2)}" stroke="var(--ac)" stroke-width="2" fill="none"/><path d="M0 330h600" stroke="var(--ln)" stroke-width="2"/>`)}
${each([['9:00', -74], ['10:00', -53, 'no'], ['11:30', -28], ['1:00', 2, 'on'], ['2:30', 31, 'no'], ['4:00', 54], ['5:30', 75]], ([t, a, c]) => { const [x, y] = polar(300, 330, 250, a); return `<button class="s1 ${c || ''}" style="left:${x}px;top:${y}px">${t}</button>`; })}
<section class="c"><h1>Thursday at one</h1><p>Forty minutes with Ines, in person</p><button>Hold this time</button></section>
<p class="b" style="left:28px">Sunrise 7:58</p><p class="b" style="right:28px">Sunset 4:02</p>`,
  do: ['Times are 56px circles spaced along a 250px arc from sunrise to sunset.', 'The chosen time grows to 76px and the arc is coloured up to it.', 'The choice is written out as a sentence in the middle.'],
  no: 'No month grid, no time zone dropdown in view.',
});

web({
  id: 'guestlist', n: 'Guest paragraph', fam: 'Community', is: 'An invitation where the guest list is the typography',
  p: ['Rose: 3d2727 4f3738 efe9e9 fbbfc4', 'Brass: 363532 181714 ece8dc d4a23c', 'Fir: 3c3f3d 4c4f4d e6ebe7 b4dcc3', 'Light: f4f4f2 dcdedc 1d1b1c a83e4c'],
  fd: 'Petrona|400;500;600|serif', fb: 'Petrona|400;500;600|serif', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
.n{position:absolute;left:30px;right:26px;top:22px;font:400 33px/40px var(--fd);letter-spacing:-.03em;color:var(--mut)}.n b{font-weight:500;color:var(--ink)}.n i{font-style:normal;color:var(--on);background:var(--ac);border-radius:20px;padding:0 14px 3px;margin:0 2px}.n s{text-decoration-thickness:2px;text-decoration-color:var(--ac)}.n span:hover,.n b:hover{color:var(--at)}
.f{position:absolute;left:30px;right:30px;bottom:24px;display:grid;grid-template-columns:auto auto 1fr auto;gap:16px;align-items:end;border-top:1px solid var(--ln);padding-top:16px;font-size:16px;line-height:1.35;white-space:nowrap}.f span{display:block;color:var(--mut)}.f button{justify-self:end;height:42px;padding:0 17px;border-radius:var(--rb);border:1px solid var(--ink);font-weight:600;font-size:15px}.f button:hover{background:var(--ink);color:var(--bg)}.f .y{background:var(--ink);color:var(--bg)}`,
  html: `
<p class="n"><b>Alma, Benedikt, Chidi,</b> <span>Dara,</span> <b>Emilia, Femi,</b> <s>Greta,</s> <b>Hugo, Ilse,</b> <span>Jasper,</span> <b>Kemi, Lars, Mina,</b> <i>you?</i> <b>Nell, Omar,</b> <span>Petra, Quinn,</span> <b>Rosa, Sven</b> and <b>Tilda</b> are having supper.</p>
<footer class="f"><p>Friday 15 January<span>from seven</span></p><p>4 Orchard Lane<span>bring a chair</span></p><button>Can’t this time</button><button class="y">I’ll be there</button></footer>`,
  do: ['Everyone invited is set in one 33px paragraph. Coming is bright, undecided is muted, declined is struck through.', 'Your own place is an accent pill in alphabetical order.', 'Two facts and two buttons sit on a single rule at the foot.'],
  no: 'No event banner, no map tile, no row of faces.',
});
}

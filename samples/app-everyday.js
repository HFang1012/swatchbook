/* Desktop apps: everyday life */
{
app({
  id: 'envelopes', n: 'Envelopes', fam: 'Everyday', is: 'A budget where money left sticks out of each envelope',
  p: ['Kraft: 2e301b 3f402b ebe7de cfa066 79a08f', 'Airmail: 050609 1a1c20 e8eaef 7da4ef dc8068', 'Heather: 0b0a0e 39383d ebe9ee d9c8f3 9db26f', 'Light: ffffff ebecec 1c1b18 885a1c 2c614c'],
  fd: 'Parkinsans|400;500;600', v: { r: '3px', rb: '99px', bw: '1.5px', sh: 'none', sp: '18px' },
  css: `
.l{position:absolute;left:24px;top:20px;bottom:22px;width:152px;display:flex;flex-direction:column}.l .wc{color:var(--mut)}.l b{font-weight:500;font-size:44px;line-height:1;letter-spacing:-.06em;margin-top:auto}.l p{color:var(--mut);margin:6px 0 16px;line-height:1.4}.l button{height:38px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;text-align:center}
.g{position:absolute;left:204px;right:22px;top:20px;bottom:18px;display:grid;grid-template-columns:repeat(2,1fr);gap:12px 18px}.g svg{overflow:visible;cursor:pointer}.g .n{font:600 14px/1 var(--fd);fill:var(--ink)}.g .a{font:500 13px/1 var(--fd);fill:var(--bg)}.g .p{transition:translate .25s}.g svg:hover .p{translate:0 -4px}`,
  html: `
<aside class="l">${wc('line')}<b>$412</b><p>left for eleven days, across six envelopes</p><button>Move some</button></aside>
<section class="g">${each([['Food', '$164', 36], ['Going out', '$38', 22], ['Clothes', '$90', 30], ['Bus and train', '$24', 20], ['Presents', '$96', 32], ['House', 'empty', 0]], ([n, a, h]) => svg(178, 108, `${h ? `<g class="p"><path d="M12 ${42 - h}h154v70H12z" fill="var(--ink)"/><text class="a" x="22" y="${59 - h}">${a}</text></g>` : ''}<path d="M0 34h178v74H0z" fill="var(--${h ? 'sf' : 'ac2'})" ${h ? '' : 'opacity="1"'} style="${h ? 'clip-path:polygon(0 0,50% 48%,100% 0,100% 100%,0 100%)' : ''}"/><path d="M0 34l89 36 89-36" fill="none" stroke="var(--${h ? 'mut' : 'on2'})" stroke-width="1.5"/><path d="M0 108l66-46M178 108l-66-46" stroke="var(--${h ? 'ln' : 'on2'})" stroke-width="1.5" opacity="${h ? 1 : .35}"/><text class="n" x="89" y="97" text-anchor="middle" style="${h ? '' : 'fill:var(--on2)'}">${n}${h ? '' : ', empty'}</text>`))}</section>`,
  do: ['Each envelope is a rectangle with a V fold. The slip rises by how much is left.', 'An empty envelope turns the second accent and says so.', 'One total, one sentence, one button.'],
  no: 'No pie chart, no categories list, no red numbers.',
});

app({
  id: 'pricewatch', n: 'Price watch', fam: 'Everyday', is: 'Prices you follow, shaded where they dip under your limit',
  p: ['Mint: 183238 284349 e6eae9 5ac19a d59a60', 'Sand: 363532 181714 ebe8df ebcc9a 82a5b9', 'Blue: 3c3f42 4c4f52 e7eaee 7aa8dd d38a72', 'Light: f4f4f2 dcdedc 1a1d1c 226b4c 96500f'],
  fd: 'Epilogue|400;500;600', v: { r: '0px', rb: '7px', bw: '1px', sh: 'none', sp: '14px' },
  css: `
.h{position:absolute;left:26px;right:20px;top:0;height:62px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:19px;letter-spacing:-.04em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.t{position:absolute;left:0;right:0;top:62px}.t p{display:grid;grid-template-columns:150px 1fr 82px;align-items:center;gap:20px;height:65px;padding:0 26px;border-top:1px solid var(--ln);line-height:1.35}.t p b{font-weight:500;display:block}.t p span{color:var(--mut);font-size:12.5px}.t p em{font-style:normal;text-align:right;font-weight:500;font-size:21px;letter-spacing:-.045em}.t p.on em{background:var(--ac);color:var(--on);border-radius:var(--rb);padding:7px 11px 3px;justify-self:end}.t p:hover{background:var(--sf)}`,
  html: (() => { const line = (seed, lim, dip) => { const r = rnd(seed), pts = []; let v = 18; for (let i = 0; i < 40; i++) { v += (r() - .5) * 13 + (i > 24 ? dip * 1.5 : 0) + (20 - v) * .12; v = Math.max(5, Math.min(47, v)); pts.push([+(i * 6.7).toFixed(1), +v.toFixed(1)]); } const d = pts.map(p => p.join(' ')).join('L'); return svg(270, 52, `<clipPath id="pw${seed}"><path d="M0 ${lim}h270V52H0z"/></clipPath><path d="M0 0V0L${d}V0z" fill="var(--ac)" opacity=".6" clip-path="url(#pw${seed})"/><path d="M0 ${lim}h270" stroke="var(--mut)" stroke-dasharray="2 4"/><path d="M${d}" fill="none" stroke="var(--ink)" stroke-width="1.750" stroke-linejoin="round"/><circle cx="${pts[39][0]}" cy="${pts[39][1]}" r="4" fill="var(--${pts[39][1] > lim ? 'ac' : 'ink'})"/>`); }; return `
<header class="h"><b>5 things you want</b><span>last 90 days</span>${wc('thin')}</header>
<section class="t">${each([['Desk lamp', 'you said under $60', 4, 25, 3, '$52', 'on'], ['Running shoes', 'you said under $90', 11, 38, -.8, '$118'], ['Hand blender', 'you said under $45', 23, 27, 2.6, '$41', 'on'], ['Rain jacket', 'you said under $120', 8, 40, 0, '$149'], ['Wool blanket', 'you said under $70', 31, 34, -.4, '$88']], ([n, s, sd, l, d, p, c]) => `<p class="${c || ''}"><span><b style="color:var(--ink);font-size:14px">${n}</b>${s}</span>${line(sd, l, d)}<em>${p}</em></p>`)}</section>`; })(),
  do: ['Your limit is a dotted line. The part of the price that falls under it is filled.', 'A price you’d buy at becomes a solid tag.', 'Lines share one scale and one width so you can compare down the page.'],
  no: 'No candlesticks, no red and green, no percentages.',
});

app({
  id: 'readpile', n: 'Read pile', fam: 'Everyday', is: 'A feed reader that stacks articles by how long they take',
  p: ['Bookcloth: 3a2a1c 4c3b2c ebe8e3 c96f4f 7c96a0', 'Forest: 0a0c0a 383a38 e8ebe6 7ba06f cfa562', 'Dusk: 060609 1b1b1f e9e9ee 979bed cc8b86', 'Light: d5eaf4 ffffff 1b1a19 a5451f 34596a'],
  fd: 'Spectral|400;500;600|serif', fb: 'Assistant|400;500;600;700', v: { r: '2px', rb: '99px', bw: '0px', sh: 'none', sp: '2px' },
  css: `
font-size:14px;
.p{position:absolute;left:24px;bottom:0;width:334px;display:flex;flex-direction:column;gap:2px;align-items:flex-start}.p a{width:calc(var(--w)*1px);margin-left:calc(var(--x)*1px);height:calc(var(--h)*1px);background:var(--k);color:var(--t);border-radius:var(--r);display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 13px;font:500 calc(12.5px + var(--h)*.09px)/1.1 var(--fd);transition:translate .2s;cursor:pointer}.p a span{font:500 12.5px/1 var(--fb)}.p a:hover,.p a.on{translate:14px 0}
.h{position:absolute;left:24px;top:18px}.h b{font:500 25px/1 var(--fd);letter-spacing:-.03em}.h p{color:var(--mut);margin-top:3px}
.r{position:absolute;left:400px;right:22px;top:18px;bottom:22px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mut)}.r h1{font:500 24px/1.12 var(--fd);letter-spacing:-.025em;margin:28px 0 7px}.r p{color:var(--mut);line-height:1.45}.r p+p{font:400 15.5px/1.45 var(--fd);color:var(--ink);margin-top:12px}.r div{margin-top:auto;display:flex;gap:16px;align-items:center;font-weight:600}.r button:first-child{height:36px;padding:0 18px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:700}`,
  html: `
<header class="h"><b>1 h 24 min of reading</b><p>7 pieces, longest at the bottom</p></header>
<section class="p">${each([[190, 60, 21, 'sf', 'ink', 'Three better pens', 2], [246, 28, 26, 'ln', 'ink', 'Notes on a bad map', 4], [222, 50, 30, 'ac2', 'on2', 'Why doors stick', 6], [290, 12, 36, 'sf', 'ink', 'A year without a car', 9], [262, 40, 42, 'ink', 'bg', 'The colour of old paper', 13], [318, 6, 54, 'ac', 'on', 'How a bridge learns to move', 21], [334, 0, 70, 'ln', 'ink', 'Letters from the salt works', 29]], ([w, x, h, k, t, n, m], i) => `<a class="${i === 5 ? 'on' : ''}" style="--w:${w};--x:${x};--h:${h};--k:var(--${k});--t:var(--${t})">${n}<span>${m}</span></a>`)}</section>
<article class="r">${wc('x')}<h1>How a bridge learns to move</h1><p>Low Season, 21 minutes</p><p>The first thing they tell you is that it was never meant to be still.</p><div><button>Read</button><button>Take it off</button></div></article>`,
  do: ['Each piece is a book lying down. Its height is the minutes it takes.', 'The one you pick slides out 14px.', 'The heading adds up the pile, so you know what you’re in for.'],
  no: 'No unread counts, no thumbnails, no source icons.',
});

app({
  id: 'skybands', n: 'Sky bands', fam: 'Everyday', is: 'A weather day drawn as hour blocks with rain as slanted lines',
  p: ['Overcast: 3c3f41 4c4f51 e7eaec 7fa9c9 dca857', 'Heat: 0d0b09 3b3936 ebe7e1 e68b42 86a4ad', 'Pine: 2c2e2c 3d3f3d e7ebe7 b4dcc3 d6a15f', 'Light: dfe1e0 ffffff 1a1c1e 2b628c 8a5c0c'],
  fd: 'Saira|300;400;500;600', v: { r: '3px', rb: '99px', bw: '2px', sh: 'none', sp: '3px' },
  css: `
.h{position:absolute;left:26px;right:20px;top:18px}.h .wc{position:absolute;right:0;top:0;color:var(--mut)}.h h1{font-weight:300;font-size:37px;line-height:1.08;letter-spacing:-.045em}.h p{color:var(--mut);margin-top:7px;font-size:14px}
.b{position:absolute;left:26px;right:26px;top:140px;bottom:52px;display:flex;align-items:flex-end;gap:3px}.b i{flex:1;height:calc(var(--t)*1%);background:var(--k,var(--sf));border-radius:var(--r) var(--r) 0 0;position:relative;font-style:normal;transition:height .3s}.b i b{position:absolute;left:0;right:0;top:-21px;text-align:center;font-weight:500;font-size:13.5px}.b i::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(112deg,var(--on) 0 2px,transparent 2px calc(12px - var(--w)*1px))}.b i.d::before{display:none}
.x{position:absolute;left:26px;right:26px;bottom:26px;display:flex;gap:3px;color:var(--mut)}.x span{flex:1;text-align:center;font-size:12.5px}.x .on{color:var(--at);font-weight:600}
.n{position:absolute;left:26px;bottom:52px;right:26px;height:2px;background:var(--mut)}`,
  html: `
<header class="h">${wc('line')}<h1>Dry until four.<br>Take the coat anyway.</h1><p>11 degrees now, falling to 4 by midnight</p></header>
<section class="b">${each([[62, 11, 0, 'ac2'], [70, 12, 0, 'ac2'], [78, 13, 0, 'ac2'], [84, 14, 0, 'ac2'], [82, 14, 0, 'mut'], [74, 13, 0, 'mut'], [64, 11, 2, 'ac'], [56, 10, 6, 'ac'], [50, 9, 7, 'ac'], [44, 8, 4, 'ac'], [38, 7, 0, 'ln'], [30, 6, 0, 'ln'], [24, 5, 0, 'ln'], [19, 4, 0, 'ln']], ([t, d, w, k]) => `<i class="${w ? '' : 'd'}" style="--t:${t};--w:${w};--k:var(--${k})"><b>${d}</b></i>`)}</section><i class="n"></i>
<p class="x">${each(['now', 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], (h, i) => `<span class="${i ? '' : 'on'}">${h}</span>`)}</p>`,
  do: ['Each hour is a block as tall as its temperature.', 'Rain is slanted lines cut into the block. Closer lines mean heavier rain.', 'The headline is advice, not a number.'],
  no: 'No sun and cloud icons, no gradient sky, no hourly cards.',
});

app({
  id: 'linediary', n: 'Line diary', fam: 'Everyday', is: 'A diary with the year beside it, one line for each day',
  p: ['Oxblood: 363535 181717 ebe8e6 c5695f 8fa58e', 'Ink blue: 050609 1a1c20 e8eaee bbd1fe cfa469', 'Olive: 0b0c08 393a35 eaebe2 a4aa5e c5847a', 'Light: c9cdce f3f5f5 1b1a1a 973529 44633f'],
  fd: 'Vollkorn|400;500|serif', fb: 'Cabin|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '28px' },
  css: `
.y{position:absolute;left:0;top:0;bottom:0;width:226px;background:var(--sf)}.y svg{position:absolute;left:20px;top:46px}.y text{font:500 12px/1 var(--fb);fill:var(--mut)}.y text.on{fill:var(--at);font-weight:600}.y .wc{position:absolute;left:20px;top:17px;color:var(--mut)}
.p{position:absolute;left:226px;right:0;top:0;bottom:0;padding:40px 44px 0 40px;background:repeating-linear-gradient(transparent 0 27px,var(--ln) 27px 28px) 0 105px no-repeat;font:400 17.5px/28px var(--fd)}.p h1{font:500 32px/1 var(--fd);letter-spacing:-.025em;height:44px}.p h1+p{font:500 13px/1 var(--fb);color:var(--mut);height:24px}.p p.t{margin-bottom:0}.p em{font-style:normal;border-right:2px solid var(--ac);padding-right:1px}
.p footer{position:absolute;left:40px;right:24px;bottom:16px;font:500 13px/1 var(--fb);color:var(--mb);display:flex;justify-content:space-between;background:var(--bg);padding-top:8px}.p footer b{font-weight:600;color:var(--at)}`,
  html: `
<nav class="y">${wc('chev')}${svg(190, 330, (() => { const r = rnd(12); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => `<text class="${i === 9 ? 'on' : ''}" x="0" y="${22 + i * 27}">${m}</text>` + (i > 9 ? `<path d="M34 ${24 + i * 27}h150" stroke="var(--ln)"/>` : Array.from({ length: [31, 28, 31, 30, 31, 30, 31, 31, 30, 17][i] }, (_, d) => { const h = r() < .22 ? 1 : 3 + r() * 18, on = i === 9 && d === 16; return `<path d="M${34 + d * 5} ${24 + i * 27}v-${(on ? 22 : h).toFixed(1)}" stroke="var(--${on ? 'ac' : h < 2 ? 'ln' : 'mut'})" stroke-width="${on ? 3.5 : 2.5}"/>`; }).join(''))).join(''); })())}</nav>
<article class="p"><h1>17 October</h1><p>Saturday, windy, at home</p><p class="t">Dad rang to say the apple tree came down in the night. Nobody hurt, only the shed.</p><p class="t">He sounded more upset about the tree. We planted it the week I was born, so I suppose it was my age exactly.</p><p class="t">I’m driving over tomorrow with the saw<em></em></p><footer>74 words<b>This day in 2021</b></footer></article>`,
  do: ['A year is 12 rows of uprights. Height is how much you wrote that day.', 'The page has ruled lines at 28px, matched to the text.', 'Missed days leave a dot, not a hole.'],
  no: 'No mood faces, no streak, no prompts.',
});

app({
  id: 'floorlights', n: 'Floor lights', fam: 'Everyday', is: 'Home controls on a floor plan where lit rooms are bright',
  p: ['Lamp: 3e3e3d 4e4e4d eae9e5 dfb35f 7e9fb3', 'Hearth: 2f2d2c 403e3d ebe7e4 df8a5e 8ba795', 'Moon: 0a0b0f 38393d e8e9ef 90a2ea c9a267', 'Light: ffffff ebecec 1b1b1a d9a53f 335f79'],
  fd: 'Encode Sans|400;500;600', v: { r: '2px', rb: '99px', bw: '6px', sh: 'none', sp: '0px' },
  css: `
.p{position:absolute;left:20px;top:20px}.p text{font:600 13px/1 var(--fd);fill:var(--ink)}.p text.m{font-weight:400;font-size:12.5px;fill:var(--mut)}.p text.o{fill:var(--on)}.p g.r{cursor:pointer}.p g.r:hover rect{opacity:.85}
.r{position:absolute;left:420px;right:20px;top:18px;bottom:20px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mut)}.r h1{font-weight:500;font-size:25px;line-height:1.1;letter-spacing:-.045em;margin:20px 0 4px}.r p{color:var(--mut)}
.d{position:relative;height:110px;margin:16px 0 14px;background:var(--sf);overflow:hidden;clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)}.d::before{content:"";position:absolute;left:0;right:0;bottom:0;height:64%;background:var(--ac)}.d span{position:absolute;left:0;right:0;bottom:12px;text-align:center;color:var(--on);font-weight:600;font-size:17px}
.r a{display:flex;justify-content:space-between;border-top:1px solid var(--ln);line-height:33px;font-weight:500}.r a span{color:var(--mut);font-weight:400}.r button{margin-top:auto;height:38px;border-radius:var(--rb);background:var(--ink);color:var(--bg);font-weight:600;text-align:center}`,
  html: `
<section class="p">${svg(376, 350, `<g class="r"><rect x="3" y="3" width="214" height="168" fill="var(--ac)"/><text class="o" x="18" y="30">Living room</text><text class="o" x="18" y="48" style="font-weight:400">2 lamps, 64</text></g><g class="r"><rect x="217" y="3" width="156" height="118" fill="color-mix(in srgb,var(--ac) 45%,var(--sf))"/><text x="232" y="30">Kitchen</text><text x="232" y="48" style="font-weight:400">30</text></g><g class="r"><rect x="3" y="171" width="130" height="176" fill="var(--sf)"/><text x="18" y="198">Bedroom</text><text class="m" x="18" y="216">off, 17 degrees</text></g><g class="r"><rect x="133" y="171" width="84" height="176" fill="color-mix(in srgb,var(--ac) 18%,var(--sf))"/><text x="146" y="198">Hall</text><text class="m" x="146" y="216" style="fill:var(--ink)">night light</text></g><g class="r"><rect x="217" y="121" width="156" height="106" fill="var(--sf)"/><text x="232" y="148">Study</text><text class="m" x="232" y="166">off</text></g><g class="r"><rect x="217" y="227" width="156" height="120" fill="var(--ac2)"/><text x="232" y="254" style="fill:var(--on2)">Bathroom</text><text x="232" y="272" style="fill:var(--on2);font-weight:400">fan on, 6 min left</text></g><g fill="none" stroke="var(--ib)" stroke-width="6"><path d="M3 3h370v344H175M135 347H3V3M217 0v70M217 108v80M217 226v32M217 296v52M133 171H60M22 171H3M133 171v64M133 273v74M133 171h20M191 171h26M217 121h40M295 121h78M217 227h156"/></g><g fill="none" stroke="var(--mut)" stroke-width="1.5"><path d="M217 70h-38a38 38 0 0 0 38 38M135 347a40 40 0 0 1 40-40v40"/></g><g fill="none" stroke="var(--on)" stroke-width="1.5" opacity=".6"><rect x="40" y="112" width="96" height="34" rx="4"/><circle cx="152" cy="126" r="17"/></g>`)}</section>
<aside class="r">${wc('ring')}<h1>Living room</h1><p>On since 5:40</p><div class="d"><span>64</span></div><a>Warmth<span>candle</span></a><a>Heating<span>20 degrees</span></a><button>All off</button></aside>`,
  do: ['Rooms are filled by how bright they are, from grey to full accent.', 'Walls are one 6px line with gaps and arcs for doors.', 'The dimmer is a lampshade that fills from the bottom.'],
  no: 'No tiles of devices, no toggles per lamp.',
});

app({
  id: 'onestep', n: 'One step', fam: 'Everyday', is: 'A cooking view that shows one step big enough to read from the hob',
  p: ['Paprika: 080606 1d1b1a ede8e3 ef825a a5ab6e', 'Basil: 0a0c09 383a37 e9ece5 8eb453 d7955a', 'Saffron: 2f2e2a 403e3a edeadf f1cb88 88a0a8', 'Light: f4f4f2 dcdedc 1c1a19 b1451a 5f681f'],
  fd: 'Zilla Slab|400;500;600|serif', fb: 'Overpass|400;600;700', v: { r: '6px', rb: '6px', bw: '0px', sh: 'none', sp: '20px' },
  css: `
.w{position:absolute;right:20px;top:18px;color:var(--mut)}
.b{position:absolute;left:26px;top:20px;display:flex;gap:4px;align-items:center;color:var(--mut)}.b i{width:26px;height:6px;background:var(--ln)}.b i.d{background:var(--mut)}.b i.on{width:52px;background:var(--ac)}.b span{margin-left:9px;margin-top:2px}
h1{position:absolute;left:26px;top:52px;width:530px;font:500 41px/1.1 var(--fd);letter-spacing:-.03em}h1 b{font-weight:500;color:var(--at)}
.i{position:absolute;left:26px;top:206px;display:flex;gap:28px;font-size:15px}.i p b{display:block;font:500 25px/1.1 var(--fd)}.i p{color:var(--mut)}.i p b{color:var(--ink)}
.t{position:absolute;left:0;right:0;bottom:0;height:112px;display:grid;grid-template-columns:1.550fr 1fr 112px;gap:3px}.t div{position:relative;background:var(--sf);overflow:hidden;padding:17px 0 0 26px;font-size:15px;font-weight:600}.t div::before{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--p);background:var(--k)}.t div *{position:relative}.t div b{display:block;font:500 38px/1.15 var(--fd);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.t .a{color:var(--on)}
.t button{background:var(--ink);color:var(--bg);font-weight:700;font-size:16px;text-align:center}.t button svg{display:block;margin:0 auto 5px}`,
  html: `
<div class="w">${wc('bars')}</div><p class="b"><i class="d"></i><i class="d"></i><i class="d"></i><i class="on"></i><i></i><i></i><i></i><span>Tomato rice, step 4 of 7</span></p>
<h1>Tip in the rice and stir until every grain is shiny, <b>about two minutes.</b></h1>
<section class="i"><p><b>300 g</b>rice</p><p><b>1 spoon</b>butter, if it sticks</p><p><b>Medium</b>heat, no lid yet</p></section>
<footer class="t"><div class="a" style="--p:74%;--k:var(--ac)"><span>Stir</span><b>1:29</b></div><div style="--p:0"><span>Stock warming</span><b>6:10</b></div><button>${ic('M3 8h10M9 4l4 4-4 4', 28, 1.6)}Next</button></footer>`,
  do: ['One step at 41px. Only the time is in the accent.', 'Timers are blocks along the foot that drain from left to right.', 'What you need for this step, and nothing else, sits in the middle.'],
  no: 'No food photos, no ratings, no life story.',
});

app({
  id: 'paperinvoice', n: 'Paper invoice', fam: 'Everyday', is: 'An invoice you fill in directly on the page',
  p: ['Ledger: 1b1c1c 292a2a eceae5 6f9a8c c98b5a', 'Navy: 3d3e43 4c4e53 ecedf0 bbd1fe cda15d', 'Brick: 2f2d2c 403e3d eeeae6 c66f55 83a0a8', 'Light: f5e2d6 ffffff 1b1c1c 2c6353 934f17'],
  fd: 'Libre Caslon Text|400;700|serif', fb: 'Asap|400;500;600', v: { r: '1px', rb: '99px', bw: '1px', sh: '0 14px 36px rgb(0 0 0/.35)', sp: '14px' },
  css: `
.p{position:absolute;left:24px;top:22px;width:378px;bottom:-4px;background:var(--ink);color:var(--bg);box-shadow:var(--sh);padding:26px 30px;border-radius:var(--r)}.p header{display:flex;justify-content:space-between;margin-bottom:20px}.p h1{font:400 25px/1 var(--fd);letter-spacing:-.03em}.p header p{text-align:right;line-height:1.45}.p .k{position:absolute;left:0;top:0;width:8px;height:70px;background:var(--ac)}
.p table{width:100%}.p td{padding:8px 0;border-top:1px solid color-mix(in srgb,var(--bg) 24%,var(--ink));font-variant-numeric:tabular-nums}.p td:nth-child(2){text-align:right;width:70px}.p td:last-child{text-align:right;width:84px;font-weight:600}.p tr.on td{background:color-mix(in srgb,var(--ac) 28%,var(--ink));box-shadow:0 0 0 0 transparent}.p tr.on td:first-child{box-shadow:-8px 0 0 color-mix(in srgb,var(--ac) 28%,var(--ink))}.p tr.on td:last-child{box-shadow:8px 0 0 color-mix(in srgb,var(--ac) 28%,var(--ink))}
.p .s1{display:flex;justify-content:space-between;align-items:baseline;border-top:2px solid var(--bg);padding-top:11px;font-weight:600}.p .s1 b{font:400 34px/1 var(--fd);letter-spacing:-.04em}
.r{position:absolute;left:426px;right:20px;top:18px;bottom:22px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mb);margin-bottom:22px}.r a{line-height:1.35;padding:9px 0;border-bottom:1px solid var(--ln)}.r a b{display:block;font-weight:600}.r a{color:var(--mb)}.r a b{color:var(--ib)}.r button{margin-top:auto;height:44px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;font-size:14px;text-align:center}`,
  html: `
<article class="p"><i class="k"></i><header><h1>Nora Finch<br>Joinery</h1><p>Invoice 118<br>26 December 2026<br>due 9 January</p></header><table><tr><td>Oak shelf, fitted</td><td>1</td><td>$640.00</td></tr><tr><td>Sanding, two doors</td><td>2</td><td>$180.00</td></tr><tr class="on"><td>Brass hinges</td><td>6</td><td>$54.00</td></tr><tr><td>Travel</td><td>1</td><td>$30.00</td></tr></table><p class="s1">To pay<b>$904.00</b></p></article>
<aside class="r">${wc('thin')}<a><b>Hart &amp; Co</b>paid the last three on time</a><a><b>Two weeks to pay</b>change</a><a><b>Bank transfer</b>details go at the foot</a><button>Send to Hart</button></aside>`,
  do: ['The invoice itself is the form. The row you’re editing is tinted edge to edge.', 'Paper is the text colour, reversed, and runs off the bottom.', 'The side shows only what affects getting paid.'],
  no: 'No form beside a preview, no template picker, no logo box.',
});

app({
  id: 'quietsquares', n: 'Quiet squares', fam: 'Everyday', is: 'A focus timer made of 25 squares that empty one by one',
  p: ['Clay: 0e0404 291516 ebe8e6 ef8259', 'Slate: 2c2e31 3c3f42 e8eaed 7fa1ce', 'Moss: 0a0c09 383a37 e8ebe5 8fb45d', 'Light: dfe1e0 ffffff 1b1a1a b24d26'],
  fd: 'Jost|300;400;500', v: { r: '5px', rb: '99px', bw: '0px', sh: 'none', sp: '6px' },
  css: `
.g{position:absolute;left:32px;top:36px;display:grid;grid-template-columns:repeat(5,58px);gap:6px}.g i{height:58px;border-radius:var(--r);background:var(--sf);position:relative;overflow:hidden}.g i.f::before,.g i.h::before{content:"";position:absolute;inset:0;background:var(--ac)}.g i.h::before{top:38%}
.r{position:absolute;left:386px;right:24px;top:18px;bottom:34px;display:flex;flex-direction:column}.r .wc{margin-left:auto;color:var(--mut)}.r h1{font-weight:300;font-size:62px;line-height:.95;letter-spacing:-.05em;margin-top:auto}.r h1+p{font-size:18px;letter-spacing:-.01em;margin:4px 0 2px}.r p+p{color:var(--mut);font-size:15px}.r button{margin-top:20px;height:44px;border-radius:var(--rb);background:var(--ink);color:var(--bg);font-weight:500;font-size:16px;text-align:center}.r button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<section class="g">${rep(25, i => `<i class="${i > 9 ? 'f' : i === 9 ? 'h' : ''}"></i>`)}</section>
<aside class="r">${wc('corner')}<h1>15:37</h1><p>Write the opening</p><p>Nothing will ring until then.</p><button>Pause</button></aside>`,
  do: ['25 squares, one for each minute, drain from the top left.', 'One accent. The rest is two greys.', 'The time is light and large, the task is under it.'],
  no: 'No ring, no tomato, no confetti.',
});
}

/* Websites: shops */
{
web({
  id: 'drawngoods', n: 'Drawn goods', fam: 'Shop', is: 'Uneven product tiles with flat geometric objects',
  p: ['Berry: 413d3f 524d4f f0e9ec cd7d92 8fa3ac', 'Clay and sage: 0c0b0a 3a3938 efeae2 e7895b 90a68c', 'Harbour: 2b2e31 3b3f42 e8ecef b4d6f3 d6b06c', 'Light: f4f4f2 dcdedc 1d1c1a b0491f 4c6b48'],
  fd: 'Familjen Grotesk|400;500;600', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
.g{position:absolute;inset:0;display:grid;grid-template-columns:196px 1fr 1fr;grid-template-rows:1fr 1fr;gap:8px;padding:8px}
.g>div{background:var(--sf);position:relative;overflow:hidden}
.g svg{position:absolute;inset:0;width:100%;height:100%;transition:translate .3s}.g>div:hover svg{translate:0 -5px}
.g p{position:absolute;left:12px;right:12px;bottom:10px;display:flex;justify-content:space-between;font-weight:500;font-size:13px}.g p span{color:var(--mut)}
.i{grid-row:1/3;background:none!important;padding:12px 8px 8px 14px;display:flex;flex-direction:column}
.i b{font:600 19px/1 var(--fd);letter-spacing:-.02em}h1{font:500 34px/1.02 var(--fd);letter-spacing:-.045em;margin:auto 0 14px}
.i nav{display:grid;gap:3px;font-size:14px;color:var(--mut)}.i nav a:hover,.i nav .on{color:var(--ink)}.i nav .on::before{content:"";display:inline-block;width:14px;height:8px;background:var(--ac);margin-right:7px;border-radius:0 8px 8px 0;margin-left:-22px}
.i button{align-self:flex-start;margin-top:18px;border:1px solid var(--ink);border-radius:var(--rb);padding:7px 15px;font-weight:500}.i button:hover{background:var(--ink);color:var(--bg)}`,
  html: `
<div class="g"><div class="i"><b>Shelf Life</b><h1>Plain things, made to last</h1><nav><a class="on">Everything</a><a>Lighting</a><a>Table</a><a>Storage</a></nav><button>Bag, 2 items</button></div>
<div>${svg(196, 184, '<path d="M98 0v34" stroke="var(--mut)" stroke-width="2"/><path d="M52 96a46 62 0 0 1 92 0z" fill="var(--ac)"/><circle cx="98" cy="98" r="11" fill="var(--ink)"/>', 'preserveAspectRatio="xMidYMid meet"')}<p>Dome lamp<span>$84</span></p></div>
<div style="grid-row:1/3">${svg(196, 374, '<path d="M70 118h56v30c0 22 30 34 30 88v66H40v-66c0-54 30-66 30-88z" fill="var(--ac2)"/><path d="M98 118C98 60 70 50 62 26M98 118c0-44 22-60 40-74M98 100c-6-26-26-32-46-30" stroke="var(--ink)" stroke-width="2.5" fill="none"/><circle cx="60" cy="24" r="9" fill="var(--ac)"/><circle cx="140" cy="42" r="12" fill="var(--ink)"/><circle cx="50" cy="70" r="7" fill="var(--ink)"/><path d="M40 252h116" stroke="var(--sf)" stroke-width="5"/>', 'preserveAspectRatio="xMidYMid meet"')}<p>Shoulder vase<span>$46</span></p></div>
<div>${svg(196, 184, '<path d="M44 72h108a54 54 0 0 1-108 0z" fill="var(--ink)"/><path d="M78 126h40v8H78z" fill="var(--ink)"/><path d="M58 72a19 19 0 0 1 38 0zM92 72a24 24 0 0 1 48 0z" fill="var(--ac)"/>', 'preserveAspectRatio="xMidYMid meet"')}<p>Foot bowl<span>$32</span></p></div></div>`,
  do: ['Objects are built from circles, half circles and one curve each, in flat fills with no outlines.', 'Tiles are square cornered with an 8px gap that equals the page margin. One tile is double height.', 'Name left, price right, on one line at the foot of each tile.'],
  no: 'No drop shadows under products, no sale stickers, no star ratings.',
});

web({
  id: 'sizebars', n: 'Size bars', fam: 'Shop', is: 'Product options shown as their real proportions',
  p: ['Moss: 343633 161815 ebede7 a2b57c c97f5e', 'Denim: 050609 1a1c20 e9ebef bad3f5 cda56a', 'Brick: 0d0a0a 3c3837 efe9e5 d0765a 8b9daa', 'Light: f6e1d9 ffffff 1c1d1a 55692a a9481f'],
  fd: 'Epilogue|400;500;600;700', v: { r: '4px', rb: '4px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
.a{position:absolute;left:0;top:0;width:282px;bottom:0;background:var(--sf);display:grid;place-items:center}
.i{position:absolute;left:312px;right:30px;top:26px;bottom:26px;display:flex;flex-direction:column}
.i nav{color:var(--mut);font-size:12.5px;display:flex;gap:8px;margin-bottom:14px}
h1{font:600 31px/1.05 var(--fd);letter-spacing:-.05em}.i>p{color:var(--mut);margin:5px 0 13px;font-size:13.5px}
.l{display:flex;justify-content:space-between;font-weight:500;font-size:12.5px;margin-bottom:8px}.l span{color:var(--mut)}
.sz{display:flex;align-items:flex-end;gap:8px;margin-bottom:14px}.sz button{width:calc(24px + var(--k)*9px);height:calc(18px + var(--k)*8px);border:2px solid var(--ln);border-radius:var(--r);font-weight:600;font-size:12px;text-align:center}.sz button:hover{border-color:var(--mut)}.sz .on{border-color:var(--ink);background:var(--ink);color:var(--bg)}
.co{display:flex;height:26px;flex:none;margin-bottom:auto}.co button{flex:1;background:var(--c);transition:flex .25s}.co button:first-child{border-radius:4px 0 0 4px}.co button:last-child{border-radius:0 4px 4px 0}.co .on{flex:3}.co button:hover:not(.on){flex:1.6}
.b{display:flex;align-items:center;justify-content:space-between;background:var(--ac);color:var(--on);font-weight:700;font-size:14.5px;border-radius:var(--rb);height:50px;padding:3px 18px 0}.b:hover{filter:brightness(1.08)}`,
  html: `
<div class="a">${svg(210, 280, '<path d="M72 44V24a33 24 0 0 1 66 0v20" fill="none" stroke="var(--ink)" stroke-width="7"/><path d="M34 92a50 50 0 0 1 50-50h42a50 50 0 0 1 50 50v164H34z" fill="var(--ac)"/><path d="M34 118h142v9H34z" fill="var(--sf)" opacity=".55"/><path d="M54 158h102v74H54z" fill="var(--ac2)"/><path d="M54 176h102" stroke="var(--sf)" stroke-width="4" opacity=".6"/><path d="M98 100h14v44H98z" fill="var(--ink)"/><path d="M22 130h12v96H22a8 8 0 0 1-8-8v-80a8 8 0 0 1 8-8zM176 130h12a8 8 0 0 1 8 8v80a8 8 0 0 1-8 8h-12z" fill="var(--ac)"/>')}</div>
<section class="i"><nav>Bags<span>/</span>Daily</nav><h1>Hold pack</h1><p>Waxed canvas. Mended free, always.</p>
<p class="l">Size<span>18 litres, fits a 14 inch laptop</span></p><div class="sz"><button style="--k:1">12</button><button class="on" style="--k:2.500">18</button><button style="--k:4">26</button><button style="--k:5.500">34</button></div>
<p class="l">Colour<span>Main and pocket</span></p><div class="co"><button class="on" style="--c:var(--ac)"></button><button style="--c:var(--ac2)"></button><button style="--c:var(--ink)"></button><button style="--c:var(--mut)"></button><button style="--c:var(--ln)"></button></div>
<button class="b">Add to bag<span>$118</span></button></section>`,
  do: ['Size buttons grow with the size they stand for, all sitting on one baseline.', 'Colours are one joined strip. The chosen colour takes three shares of the width.', 'The price sits inside the buy button at the far right.'],
  no: 'No round swatches, no quantity stepper, no trust badges.',
});

web({
  id: 'bagdrawer', n: 'Bag drawer', fam: 'Shop', is: 'A cart that slides over giant cropped type',
  p: ['Ochre: 21201d ebe9e5 1e1d1a d6a24e', 'Rose clay: 231f1f ede8e8 201c1c d98479', 'Lake: 040708 181c1e e8edee 64b5cd', 'Light: dfe1e0 ffffff 1c1b18 8a5a0c'],
  fd: 'Anybody|400;500;700;800', fb: 'Karla|400;500;700', v: { r: '16px', rb: '99px', bw: '1px', sh: '-20px 0 50px rgb(0 0 0/.3)', sp: '10px' },
  css: `
.big{position:absolute;left:18px;top:42px;font:800 172px/.8 var(--fd);letter-spacing:-.07em;color:color-mix(in srgb,var(--ib) 13%,var(--bg));white-space:nowrap}
.top{position:absolute;left:26px;top:22px;font:700 17px/1 var(--fd);color:var(--ib)}.lead{position:absolute;left:26px;bottom:24px;width:180px;color:var(--mb);font-size:14px}
.d{position:absolute;right:0;top:0;bottom:0;width:330px;background:var(--sf);color:var(--ink);border-radius:var(--r) 0 0 var(--r);box-shadow:var(--sh);padding:22px 24px;display:flex;flex-direction:column}
.d h2{font:700 21px/1 var(--fd);letter-spacing:-.03em;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.pr{height:26px;border-radius:13px;background:var(--bg);position:relative;overflow:hidden;font-size:12.5px;font-weight:500;margin-bottom:8px;flex:none;color:var(--ib)}.pr i{position:absolute;inset:0 26% 0 0;background:var(--ac);border-radius:13px}.pr span{position:relative;line-height:26px;padding-left:12px;color:var(--on)}
.r{display:grid;grid-template-columns:52px 1fr auto;gap:13px;padding:5px 0;border-bottom:1px solid var(--ln);align-items:center}.r svg{background:var(--bg);border-radius:9px}.r b{font-weight:700;font-size:14px;display:block}.r span{color:var(--mut);font-size:12.5px}
.q{display:inline-flex;gap:9px;align-items:center;margin-top:3px;font-weight:500}.q button{width:17px;height:17px;border-radius:50%;background:var(--ln);display:grid;place-items:center}.q button:hover{background:var(--ac);color:var(--on)}
.t{display:flex;justify-content:space-between;margin-top:auto;font:700 18px/1 var(--fd)}.go{height:42px;border-radius:var(--rb);background:var(--ink);color:var(--sf);font-weight:700;font-size:15px;margin-top:13px;text-align:center}.go:hover{background:var(--ac);color:var(--on)}`,
  html: `
<p class="big" data-bleed aria-hidden="true">soap<br>soap</p><b class="top">Lather</b><p class="lead">Six bars. No bottles. Refills by post.</p>
<aside class="d"><h2>Your bag<button>${ic('M3.5 3.5l9 9M12.5 3.5l-9 9', 18, 1.8)}</button></h2><div class="pr"><i></i><span>$9 more for free delivery</span></div>
${each([['Oat and salt', '110 g bar', '$8', 1, '<rect x="9" y="15" width="34" height="22" rx="7" fill="var(--ib)"/><path d="M17 26h18" stroke="var(--bg)" stroke-width="2"/>'], ['Charcoal', '110 g bar', '$16', 2, '<rect x="9" y="19" width="34" height="19" rx="6" fill="var(--mut)"/><rect x="13" y="12" width="26" height="9" rx="4" fill="var(--ac)"/>'], ['Draining dish', 'Ash wood', '$12', 1, '<path d="M8 24h36v5H8zM12 31h5v7h-5zM35 31h5v7h-5zM12 16h28v4H12z" fill="var(--ac)"/>']], ([a, b, c, n, s]) => `<div class="r">${svg(52, 52, s)}<div><b>${a}</b><span class="q"><button>${ic('M4 8h8', 11, 2)}</button>${n}<button>${ic('M4 8h8M8 4v8', 11, 2)}</button>${b}</span></div>${c}</div>`)}
<p class="t">Total<span>$36</span></p><button class="go">Check out</button></aside>`,
  do: ['The drawer rounds only its two left corners and runs the full height.', 'Free delivery is a 26px bar with the sentence printed inside it.', 'Behind the drawer, one word repeats at 172px, a shade above the page.'],
  no: 'No overlay blur, no “you may also like” strip.',
});

web({
  id: 'sentenceform', n: 'Sentence form', fam: 'Shop', is: 'Checkout written as a sentence with fields inside it',
  p: ['Sky: 242e3f 353f51 ebecee b5d5f6', 'Peach: 0d0b09 3c3836 f0ebe5 ea9563', 'Reed: 060704 1b1c18 edeee6 cfd7a5', 'Light: c9cdce f3f5f5 1b1c1e 1e5f9c'],
  fd: 'Gelasio|400;500|serif', fb: 'Mulish|400;500;600;700', v: { r: '4px', rb: '4px', bw: '2px', sh: 'none', sp: '6px' },
  css: `
.top{position:absolute;left:30px;right:30px;top:22px;display:flex;justify-content:space-between;font-weight:700;font-size:14px}.top span{font-weight:400;color:var(--mut);font-size:13px}
.s1{position:absolute;left:30px;top:66px;width:352px;font:400 26px/44px var(--fd);letter-spacing:-.01em}
.s1 i{font-style:normal;color:var(--at);border-bottom:2px solid var(--ac);padding:0 3px 1px;white-space:nowrap;cursor:text;transition:background .2s}.s1 i:hover{background:var(--sf)}
.s1 i.e{color:var(--mut);border-color:var(--ln)}.s1 i.f{background:var(--sf);border-radius:4px 4px 0 0}.s1 i.f::after{content:"";display:inline-block;width:2px;height:24px;background:var(--ink);vertical-align:-4px;margin-left:2px}
.o{position:absolute;right:0;top:66px;bottom:0;width:178px;background:var(--sf);border-radius:14px 0 0 0;padding:20px 22px}
.o p{display:flex;justify-content:space-between;line-height:27px}.o .t{border-top:1px solid var(--ln);margin-top:10px;padding-top:9px;font-weight:700;font-size:16px}.o .m{color:var(--mut)}
.o button{position:absolute;left:22px;right:22px;bottom:22px;height:44px;background:var(--ac);color:var(--on);border-radius:var(--rb);font-weight:700;text-align:center}.o button:hover{filter:brightness(1.08)}
.h{position:absolute;left:30px;bottom:24px;color:var(--mut);font-size:12.5px}`,
  html: `
<header class="top">Postmark &amp; Sons<span>Takes about a minute</span></header>
<p class="s1">Send it to <i>Imani Cole</i> at <i>14 Harbour Row</i> in <i class="f">Bri</i>, and leave it <i class="e">by the door</i> if nobody is home. Email the receipt to <i class="e">you@mail.com</i>.</p>
<p class="h">Tab moves to the next blank</p>
<aside class="o"><p>2 notebooks<span>$28</span></p><p>1 pen<span>$14</span></p><p class="m">Delivery<span>$4</span></p><p class="t">Total<span>$46</span></p><button>Pay $46</button></aside>`,
  do: ['The form is a paragraph at 26px. Fields are underlined words with a 2px rule.', 'Filled answers use the accent, blanks stay muted, and the active blank has a soft fill.', 'The summary is a tab rising from the bottom right corner.'],
  no: 'No boxed inputs, no step numbers, no card logos.',
});

web({
  id: 'leaders', n: 'Leader lines', fam: 'Shop', is: 'A café menu set with dotted leaders and turned headings',
  p: ['Smoke blue: 010905 0d2017 e9ecee b1d7f2', 'Copper: 3f3e3d 4f4e4d efe9e0 fcc3a2', 'Olive: 353631 171814 eeeee2 b4b46c', 'Light: ffffff ebecec 1f1c19 9c4a1c'],
  fd: 'Young Serif|400|serif', fb: 'Sofia Sans|400;500;600', v: { r: '0px', rb: '0px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
.l{position:absolute;left:28px;top:24px;bottom:24px;width:158px;display:flex;flex-direction:column}
h1{font:400 44px/.92 var(--fd);letter-spacing:-.035em}.l p{color:var(--mut);font-size:14.5px;line-height:1.4}.l .h{margin-top:auto;color:var(--ink)}.l .h span{display:flex;justify-content:space-between}
.l button{margin-top:14px;background:var(--ac);color:var(--on);font-weight:600;font-size:15px;height:42px;text-align:center}.l button:hover{filter:brightness(1.1)}
.m{position:absolute;left:216px;right:28px;top:24px;bottom:22px;display:grid;align-content:space-between}
.g{display:grid;grid-template-columns:30px 1fr;border-top:1px solid var(--ln);padding-top:9px}
.g h2{writing-mode:vertical-rl;rotate:180deg;font:400 16px/1 var(--fd);color:var(--at);justify-self:start;text-align:right}
.g p{display:flex;align-items:baseline;gap:7px;font-size:15.5px;line-height:25px}.g p::before{content:"";order:1;flex:1;border-bottom:2px dotted var(--ln)}.g p span{order:2}.g p em{font-style:normal;color:var(--mut);font-size:13.5px}.g p:hover::before{border-color:var(--ac)}`,
  html: `
<div class="l"><h1>Open<br>late,<br>bread<br>early</h1><p class="h"><span>Tue to Sat<b>7 to 23</b></span><span>Sunday<b>8 to 15</b></span></p><button>Book a table</button></div>
<section class="m">${each([['Morning', [['Rye toast, salted butter', '4'], ['Soft eggs, chilli oil', '9'], ['Porridge, baked plum', '7']]], ['Midday', [['Bean soup, green oil', '10'], ['Half chicken, pickles', '18'], ['Leek tart, sharp leaves', '13']]], ['Night', [['Grilled bread, anchovy', '8'], ['Lamb shoulder for two', '42'], ['Burnt cream', '9']]]], ([h, r]) => `<div class="g"><h2>${h}</h2><div>${each(r, ([a, b]) => `<p>${a}<span>${b}</span></p>`)}</div></div>`)}</section>`,
  do: ['Dish and price are joined by a 2px dotted leader that fills whatever space is left.', 'Section names are turned 90 degrees and sit in a 30px gutter.', 'Prices have no currency sign and no decimals.'],
  no: 'No paper texture, no chalkboard, no food drawings.',
});

web({
  id: 'tastescales', n: 'Taste scales', fam: 'Shop', is: 'Three sliders that redraw the label on the pack',
  p: ['Tan: 3a2a1c 4c3b2c eee9e1 d0996a 7d98a3', 'Pine: 050706 1a1d1b e9ede9 87b096 d4a467', 'Plum: 0d0a0d 3b383b efeaee ca8ebe 93a48b', 'Light: f4f4f2 dcdedc 1d1b18 95511c 2f5c6d'],
  fd: 'Lexend|300;400;500;600', v: { r: '99px', rb: '12px', bw: '2px', sh: 'none', sp: '14px' },
  css: `
.pk{position:absolute;left:44px;top:40px}
.i{position:absolute;left:286px;right:34px;top:30px}
h1{font:400 32px/1.08 var(--fd);letter-spacing:-.045em;margin-bottom:22px}
.r{margin-bottom:20px}.r p{display:flex;justify-content:space-between;font-size:13px;color:var(--mut);margin-bottom:9px}.r p b{font-weight:500;color:var(--ink)}
.t{position:relative;height:18px;background:repeating-linear-gradient(90deg,var(--mut) 0 1px,transparent 1px calc((100% - 1px)/20)) 0 5px/100% 8px no-repeat}
.t::before{content:"";position:absolute;left:0;top:8px;height:3px;width:calc(var(--v)*1%);background:var(--ac)}
.t i{position:absolute;left:calc(var(--v)*1% - 7px);top:-3px;width:14px;height:24px;border-radius:4px;background:var(--ink);cursor:ew-resize}.t i:hover{background:var(--ac)}
.b{display:flex;gap:12px;align-items:center;margin-top:26px}.b button{background:var(--ac);color:var(--on);font-weight:500;font-size:14px;height:50px;padding:5px 28px 0;clip-path:polygon(9px 0,calc(100% - 9px) 0,calc(100% - 9px) 7px,100% 100%,0 100%,9px 7px)}.b button:hover{background:var(--ib);color:var(--bg)}.b span{color:var(--mut);font-size:13px}`,
  html: `
<div class="pk">${svg(196, 312, `<path d="M20 34h156l10 278H10z" fill="var(--sf)"/><path d="M20 34L28 6h140l8 28z" fill="var(--ln)"/><path d="M74 14h48v9H74z" fill="var(--ac)"/><g fill="var(--ac)">${rep(6, i => `<path d="M34 ${262 - i * 24}h128v${[15, 13, 10, 7, 4, 2][i]}H34z"/>`)}</g><path d="M34 122h128V66H34z" fill="var(--bg)"/>`)}
<p style="position:absolute;left:44px;top:74px;width:110px;font-weight:500;font-size:16px;line-height:1.2">No. 214<br><span style="font-weight:300">for Dana</span></p></div>
<section class="i"><h1>Coffee, blended<br>to your answer</h1>
${each([['Bright', 'Round', 34], ['Light', 'Dark', 62], ['One a day', 'Six a day', 45]], ([a, b, v]) => `<div class="r"><p><b>${a}</b><b>${b}</b></p><div class="t" style="--v:${v}"><i></i></div></div>`)}
<div class="b"><button>Send the first bag</button><span>$15 a bag</span></div></section>`,
  do: ['Sliders are ruler ticks with a 14 by 24px block for a handle.', 'The pack label is six bars whose thickness follows the sliders.', 'Both ends of a scale are named, so there is no good or bad end.'],
  no: 'No beans, no steam, no quiz with emoji.',
});

web({
  id: 'dimensions', n: 'Dimensions', fam: 'Shop', is: 'One outline drawing with measured lines',
  p: ['Fog: 3d3f40 4c4f50 e8eaeb aed8f0', 'Rust: 2f2d2b 403e3c eee9e3 e48b59', 'Fern: 090c09 373a37 e9ede9 c2dab6', 'Light: d7e9f6 ffffff 1b1c1d 3b5f76'],
  fd: 'Barlow|400;500;600', fb: 'Barlow|400;500;600', v: { r: '0px', rb: '3px', bw: '1.5px', sh: 'none', sp: '10px' },
  css: `
.top{position:absolute;left:28px;right:28px;top:20px;display:flex;gap:20px;font-size:14px;color:var(--mut)}.top b{font-weight:600;color:var(--ink);font-size:16px;margin-right:auto}
svg.f{position:absolute;left:0;top:52px}.f text{font:500 13px/1 var(--fd);fill:var(--ink)}
.b{position:absolute;left:28px;right:28px;bottom:24px;display:grid;grid-template-columns:1fr auto auto;gap:18px;align-items:center}
h1{font:500 38px/1 var(--fd);letter-spacing:-.045em;white-space:nowrap}.b p{font-size:14px;color:var(--mut);line-height:1.4}.b button{background:var(--ink);color:var(--bg);font-weight:600;font-size:15px;height:42px;padding:0 20px;position:relative}.b button::before{content:"";position:absolute;left:0;right:0;top:-13px;height:7px;border:solid var(--ac);border-width:0 1.5px;background:linear-gradient(var(--ac),var(--ac)) 0 50%/100% 1.5px no-repeat}.b button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<nav class="top"><b>Sitwell</b><a>Sofas</a><a>Chairs</a><a>Fabric</a><a>Showrooms</a></nav>
${svg(600, 250, `<g fill="none" stroke="var(--ink)" stroke-width="1.5"><path d="M150 70a14 14 0 0 1 14-14h272a14 14 0 0 1 14 14v64H150z" fill="var(--sf)"/><path d="M300 56v78M118 110a16 16 0 0 1 32 0v72h-32zM450 110a16 16 0 0 1 32 0v72h-32z" fill="var(--sf)"/><path d="M150 134h150v28H150zM300 134h150v28H300z" fill="var(--sf)"/><path d="M150 162h300v20H150zM132 182l-4 24M468 182l4 24M300 182v22"/><path d="M196 78l40 40M236 78l-40 40" stroke="none"/></g><rect x="172" y="84" width="58" height="50" rx="8" fill="var(--ac)" transform="rotate(-9 200 110)"/>
<g stroke="var(--ac)" stroke-width="1.5" fill="none"><path d="M118 28v14M482 28v14M118 35h146M336 35h146M520 56h14M520 206h14M527 56v62M527 144v62M60 134h14M60 206h14M67 134v24M67 184v22"/><path d="M118 44v44M482 44v44" stroke-dasharray="2 4"/></g><text x="300" y="39" text-anchor="middle">218 cm</text><text x="527" y="135" text-anchor="middle">78</text><text x="67" y="175" text-anchor="middle">43</text>`, 'class="f"')}
<footer class="b"><h1>Loaf, two seats</h1><p>Fits a 70 cm door.<br>$1,480, any fabric</p><button>Send swatches</button></footer>`,
  do: ['One 1.5px outline drawing fills the page. A single cushion is solid.', 'Dimension lines use the accent, with short end bars and the number set into a gap.', 'The answer people need most, whether it fits the door, is in plain words by the price.'],
  no: 'No photo frame, no 3D shading, no carousel dots.',
});

web({
  id: 'explode', n: 'Exploded view', fam: 'Shop', is: 'Hardware pulled apart into floating layers with callouts',
  p: ['Signal: 343537 161718 ebebe9 ed8550 8b9197', 'Ice: 090c0d 363a3c e9eef0 add9ee 97a0a5', 'Gold: 070605 1d1c19 efece2 cfac5b 95938a', 'Light: dfe1e0 ffffff 1a1b1c b4481a 5c6166'],
  fd: 'Chivo|400;500;700', v: { r: '3px', rb: '3px', bw: '1px', sh: 'none', sp: '8px' },
  css: `
svg{position:absolute;right:0;top:0}svg g{transition:translate .5s}
&:hover .l1{translate:0 -7px}&:hover .l3{translate:0 7px}&:hover .l4{translate:0 14px}
.t{position:absolute;left:28px;top:24px;width:160px}.t b{font-weight:700;font-size:15px}h1{font:700 33px/1 var(--fd);letter-spacing:-.05em;margin:62px 0 12px}.t p{color:var(--mut);font-size:14px;width:150px}
.b{position:absolute;left:28px;bottom:26px;display:flex;align-items:center;gap:16px;font-weight:700;font-size:15px}.b button{background:var(--ac);color:var(--on);height:38px;padding:0 20px;border-radius:5px;box-shadow:0 7px 0 color-mix(in srgb,var(--ac) 52%,var(--bg));translate:0 -4px;transition:translate .12s,box-shadow .12s}.b button:hover{translate:0 0;box-shadow:0 3px 0 color-mix(in srgb,var(--ac) 52%,var(--bg))}
.c{position:absolute;right:26px;width:96px;font-size:12.5px;line-height:1.3;color:var(--mut)}.c b{display:block;color:var(--ink);font-weight:500}`,
  html: (() => { const P = (y, f, o = '') => `<path d="M160 ${y - 52}L292 ${y}L160 ${y + 52}L28 ${y}z" fill="${f}"/><path d="M28 ${y}L160 ${y + 52}V${y + 62}L28 ${y + 10}z" fill="color-mix(in srgb,${f} 78%,#000)"/><path d="M160 ${y + 52}L292 ${y}V${y + 10}L160 ${y + 62}z" fill="color-mix(in srgb,${f} 60%,#000)"/>${o}`; const iso = (y, u, v) => [160 + (u - v) * 132, y - 52 + (u + v) * 52]; const cell = (y, a, b, d, f) => { const p = [iso(y, a, b), iso(y, a + d, b), iso(y, a + d, b + d), iso(y, a, b + d)]; return `<path d="M${p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L')}z" fill="${f}"/>`; }; return `
${svg(440, 390, `<g class="l4">${P(302, 'var(--ac2)')}</g><g class="l3">${P(232, 'var(--sf)', rep(3, i => rep(3, j => cell(232, .12 + i * .27, .12 + j * .27, .2, 'var(--ac)'))))}</g><g class="l2">${P(162, 'var(--ln)', rep(4, i => rep(4, j => cell(162, .08 + i * .22, .08 + j * .22, .16, 'var(--bg)'))))}</g><g class="l1">${P(82, 'var(--ink)', rep(4, i => rep(4, j => cell(82, .08 + i * .22, .08 + j * .22, .17, i === 3 && j === 3 ? 'var(--ac)' : 'var(--sf)'))))}</g><g stroke="var(--mut)" fill="none"><path d="M292 82h20M292 162h20M292 232h20M292 302h20"/></g>`)}
<div class="t"><b>Fourby</b><h1>Sixteen keys, four screws</h1><p>Take it apart, fix it, put it back.</p></div>
<div class="b"><button>Order one</button>$72</div>
${each([[70, 'Caps', 'swap by hand'], [150, 'Plate', '2 mm steel'], [220, 'Board', 'open files'], [290, 'Case', 'cast alloy']], ([y, a, b]) => `<p class="c" style="top:${y}px"><b>${a}</b>${b}</p>`)}`; })(),
  do: ['Four isometric slabs share one centre line, each with a lit top and two darker sides mixed from the same colour.', 'On hover the layers drift apart by 7px steps.', 'Callouts are a short hairline to two lines of text in a right-hand column.'],
  no: 'No render, no reflections, no spec grid of numbers.',
});
}

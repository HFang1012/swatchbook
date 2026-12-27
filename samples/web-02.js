/* Retro computers and instruments */
{
web({
  id: 'onebit', n: 'One bit', fam: 'Retro computer', is: 'Overlapping windows drawn in two tones and dither',
  p: ['Ink: ffffff ffffff 000000 000000', 'Sepia plate: f3e9d2 fbf5e4 3a2414 3a2414', 'Night shift: 10131a 10131a dfe6ee dfe6ee', 'Moss: dfe6cf eef3e2 1c3a22 1c3a22'],
  fd: 'Pixelify Sans|400;600', v: { r: '0px', bw: '1px', sh: '2px 2px 0 var(--ink)', sp: '4px' },
  css: `
background:conic-gradient(var(--ink) 25%,var(--bg) 0 50%,var(--ink) 0 75%,var(--bg) 0) 0 0/2px 2px;font:400 14px/1.35 var(--fd)
;.menu{display:flex;gap:18px;background:var(--bg);border-bottom:1px solid;padding:4px 14px;height:28px;color:var(--ink)}
.menu a{padding:0 4px}.menu a:hover{background:var(--ink);color:var(--bg)}
.menu span{margin-left:auto}
.win{position:absolute;background:var(--sf);border:1px solid;box-shadow:var(--sh);color:var(--ink)}
.bar{height:21px;border-bottom:1px solid;margin:0 2px;background:repeating-linear-gradient(var(--ink) 0 1px,transparent 1px 3px) 0 4px/100% 13px no-repeat;display:flex;justify-content:center;position:relative}
.bar b{background:var(--sf);padding:0 9px;font-weight:600;line-height:20px}
.bar i{position:absolute;left:8px;top:4px;width:13px;height:13px;border:1px solid;background:var(--sf);box-shadow:0 0 0 2px var(--sf)}
.main{left:26px;top:50px;width:356px;height:266px}
.main h1{font:600 34px/.95 var(--fd);padding:18px 18px 8px}
.main p{padding:0 18px;width:290px}
.btn{position:absolute;left:18px;bottom:18px;border:1px solid;border-radius:9px;padding:6px 18px;font-weight:600;outline:3px solid;outline-offset:2px}
.btn:hover,.btn:active{background:var(--ink);color:var(--sf)}
.scroll{position:absolute;right:0;top:21px;bottom:0;width:17px;border-left:1px solid;background:conic-gradient(var(--ink) 25%,var(--sf) 0) 0 0/2px 2px}
.scroll i{position:absolute;left:-1px;width:17px;height:17px;border:1px solid;background:var(--sf);display:grid;place-items:center}
.files{left:352px;top:122px;width:222px;height:216px}
.files li{display:flex;align-items:center;gap:9px;padding:4px 10px}
.files li span{margin-left:auto}
.files li:hover,.files li.on{background:var(--ink);color:var(--sf)}
.files .n{display:flex;justify-content:space-between;border-bottom:1px solid;padding:3px 10px}
.note{left:120px;top:330px;width:206px;height:42px;padding:9px 12px;border-radius:0}`,
  html: `
<nav class="menu"><b>One Bit Club</b><a>Files</a><a>Authors</a><a>Send yours</a><span>9:41</span></nav>
<section class="win main"><div class="bar"><i></i><b>Welcome</b></div><h1>Small software, kept alive</h1><p>4,118 programs from 1984 to 1996. Each one still runs, right here in the page.</p><button class="btn">Open the archive</button>
<div class="scroll"><i style="top:-1px">${svg(9, 9, '<path d="M4.500 0L9 5H6v4H3V5H0z" fill="currentColor"/>')}</i><i style="top:52px"></i><i style="bottom:-1px">${svg(9, 9, '<path d="M4.500 9L9 4H6V0H3v4H0z" fill="currentColor"/>')}</i></div></section>
<section class="win files"><div class="bar"><i></i><b>New this week</b></div><div class="n"><span>6 items</span><span>212K used</span></div><ul>${each([['Star Miner', '48K'], ['Paint Can', '31K'], ['Tide Table', '12K'], ['Mah Tiles', '66K'], ['Label Maker', '22K'], ['Moon Phase', '33K']], ([a, b], i) => `<li class="${i === 1 ? 'on' : ''}">${svg(12, 14, '<path d="M.5.5h7l4 4v9H.5zM7.500.5v4h4" fill="none" stroke="currentColor"/>')}${a}<span>${b}</span></li>`)}</ul></section>
<div class="win note">Drop a disk image here</div>`,
  do: ['Two values exist. Every grey is a checker or line pattern made of whole pixels.', 'Title bars are filled with horizontal pinstripes that break around a centred title and one square close box.', 'Windows overlap freely with a 2px solid shadow down and right.', 'The default button has a second, thicker outline around it. Selection inverts the row.'],
  no: 'No greys, no opacity, no anti-aliased curves, no accent colour.',
});

web({
  id: 'setup', n: 'Setup Wizard', fam: 'Retro computer', is: 'Landing page inside a bevelled grey installer dialog',
  p: ['Teal desk: 2f7f7c c3c5c2 111211 1f2f6b', 'Plum desk: 5b3a5f cfc8cf 1a121b 5b3a5f', 'Storm: 53606b c9cdd0 12161a 8a2f22', 'Wheat: 8a7440 ddd5bd 221c0c 4a5a1e'],
  fd: 'Arimo|400;700', v: { r: '0px', bw: '2px', sh: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #0a0a0a, inset 2px 2px 0 rgb(255 255 255/.5), inset -2px -2px 0 rgb(0 0 0/.35)', sp: '6px' },
  css: `
font-size:12px
;.dlg{position:absolute;left:52px;top:28px;width:496px;height:300px;background:var(--sf);box-shadow:var(--sh);color:var(--ink);padding:4px}
.cap{height:22px;background:linear-gradient(90deg,var(--ac),color-mix(in srgb,var(--ac) 35%,var(--sf)));color:var(--on);font-weight:700;display:flex;align-items:center;padding:0 3px 0 7px}
.cap i{margin-left:auto;width:17px;height:15px;background:var(--sf);box-shadow:var(--sh);color:var(--ink);display:grid;place-items:center}
.art{position:absolute;left:18px;top:44px;width:138px;height:190px;background:var(--bg);box-shadow:inset 1px 1px 0 rgb(0 0 0/.5),inset -1px -1px 0 #fff;overflow:hidden}
.body{position:absolute;left:174px;top:44px;width:302px}
h1{font:700 21px/1.15 var(--fd);margin-bottom:9px}
.opt{display:flex;gap:8px;margin-top:9px;align-items:flex-start}
.opt i{width:13px;height:13px;flex:none;background:#fff;box-shadow:inset 1px 1px 0 rgb(0 0 0/.55),inset -1px -1px 0 rgb(255 255 255/.9),inset 2px 2px 0 #0a0a0a;border-radius:0;display:grid;place-items:center;color:#000}
.prog{margin-top:14px;height:20px;padding:3px;box-shadow:inset 1px 1px 0 rgb(0 0 0/.55),inset -1px -1px 0 #fff;background:repeating-linear-gradient(90deg,var(--ac) 0 10px,transparent 10px 12px) 3px 3px/62% 14px no-repeat}
.foot{position:absolute;left:18px;right:18px;bottom:14px;border-top:1px solid rgb(0 0 0/.35);box-shadow:inset 0 1px 0 #fff;padding-top:12px;display:flex;justify-content:flex-end;gap:7px}
.b{min-width:78px;height:25px;background:var(--sf);box-shadow:var(--sh);text-align:center}
.b:active{box-shadow:inset 1px 1px 0 #0a0a0a,inset -1px -1px 0 #fff;padding:1px 0 0 1px}
.b.main{outline:1px solid #000;font-weight:700}
.b.main::after{content:"";position:absolute}
.b:hover{text-decoration:underline}
.task{position:absolute;left:0;right:0;bottom:0;height:31px;background:var(--sf);box-shadow:inset 0 1px 0 #fff;color:var(--ink);display:flex;align-items:center;gap:4px;padding:2px 4px 0}
.task a{height:24px;padding:0 11px;box-shadow:var(--sh);display:flex;align-items:center}
.task a.on{box-shadow:inset 1px 1px 0 #0a0a0a,inset -1px -1px 0 #fff;font-weight:700;background:conic-gradient(rgb(255 255 255/.7) 25%,transparent 0 50%,rgb(255 255 255/.7) 0 75%,transparent 0) 0 0/2px 2px}
.task span{margin-left:auto;height:24px;padding:0 10px;display:flex;align-items:center;box-shadow:inset 1px 1px 0 rgb(0 0 0/.4),inset -1px -1px 0 #fff}`,
  html: `
<section class="dlg"><div class="cap">Cardfile 3.1 Setup<i>${ic('M4 4l8 8M12 4l-8 8', 9, 2.5)}</i></div>
<div class="art">${svg(138, 190, '<rect x="24" y="52" width="70" height="88" fill="var(--sf)" stroke="#111"/><rect x="34" y="42" width="70" height="88" fill="var(--sf)" stroke="#111"/><path d="M44 32h34l0 0h36v88H44z" fill="#fff" stroke="#111"/><path d="M44 32h70v14H44z" fill="var(--ac)" stroke="#111"/><path d="M52 58h54M52 68h54M52 78h38M52 88h46" stroke="#111"/><circle cx="96" cy="142" r="27" fill="none" stroke="#111" stroke-width="7"/><circle cx="96" cy="142" r="27" fill="none" stroke="var(--sf)" stroke-width="5"/><path d="M115 161l18 20" stroke="#111" stroke-width="11"/><path d="M115 161l18 20" stroke="var(--ac)" stroke-width="8"/>')}</div>
<div class="body"><h1>The address book that stays yours</h1><p>Setup will copy 1.2 MB of files. Cardfile never needs the internet and never asks you to sign in.</p>
<div class="opt"><i>${ic('M3 8l3.500 4L13 4', 11, 2.5)}</i>Put Cardfile on the desktop</div><div class="opt"><i></i>Import cards from an old phone</div><div class="prog"></div></div>
<div class="foot"><button class="b">Read more</button><button class="b main">Install</button><button class="b">Cancel</button></div></section>
<nav class="task"><a class="on">Cardfile</a><a>Manual</a><a>Older versions</a><a>Guestbook</a><span>4:12 PM</span></nav>`,
  do: ['Raised surfaces: white then pale on the top left, black then dark on the bottom right, one pixel each. Pressed surfaces swap them.', 'The page is one modal dialog. The site navigation is the taskbar.', 'The title bar carries the only colour, fading into the panel grey.', 'Progress is a row of separate blocks, not a smooth fill.'],
  no: 'No rounded corners, no soft shadows, no text above 21px.',
});

web({
  id: 'teletext', n: 'Teletext', fam: 'Retro computer', is: 'News and listings on a coarse block grid',
  p: ['Studio: 0b0b0c 1a1a1c f2f2f2 f5e94b 3fd0d4', 'Paper test card: f1f1ee ffffff 141414 c22a1f 1c5c8a', 'Marine: 0a1a2c 12283f f3f6f8 ffb84d 7fd0c0', 'Beetroot: 2a0c1d 3c152b fbeef4 ff8fb4 f3d36a'],
  fd: 'DotGothic16|400', v: { r: '0px', bw: '0px', sh: 'none', sp: '15px' },
  css: `
font:400 15px/20px var(--fd);padding:10px 15px
;.r{display:flex;gap:15px;height:20px;white-space:nowrap}
.r i{margin-left:auto;font-style:normal}
.y{color:var(--at)}
.band{display:flex;background:var(--ac);color:var(--on);margin:4px 0 9px;padding:9px 12px;height:70px;align-items:center;justify-content:space-between}
.dh{font:400 21px/22px var(--fd);transform:scaleY(1.9);transform-origin:0 50%;white-space:nowrap}
.cols{display:grid;grid-template-columns:1fr 176px;gap:15px}
.lead{font-size:17px;line-height:20px;padding:0 0 10px;border-bottom:5px dotted var(--at)}
li{display:flex;height:20px;gap:8px}li i{margin-left:auto;font-style:normal;color:var(--at)}
li:hover{background:var(--ink);color:var(--bg)}li:hover i{color:inherit}
ul{padding-top:10px}
.wx{background:var(--ac2);color:var(--on2);padding:10px 12px 8px;height:190px}
.keys{position:absolute;left:15px;right:15px;bottom:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:5px;text-align:center}
.keys a{height:30px;line-height:30px;background:var(--sf);color:var(--ink)}
.keys a:nth-child(1){background:var(--ac);color:var(--on)}.keys a:nth-child(4){background:var(--ac2);color:var(--on2)}
.keys a:hover{background:var(--ink);color:var(--bg)}`,
  html: (() => { const g = ['...##....', '..####.##', '.########', '#########', '.#..#..#.', '#..#..#..']; return `
<div class="r"><span>P302</span><span class="y">Harbour Text</span><span>Sat 14 Nov</span><i class="y">18:22:07</i></div>
<div class="band"><h1 class="dh">Bridge opens after 11 years</h1>${svg(78, 44, '<path d="M0 28h78v8H0zM12 4h8v40h-8zM58 4h8v40h-8zM20 12h8v8h-8zM28 18h22v6H28zM50 12h8v8h-8zM0 18h12v6H0zM66 18h12v6H66z" fill="currentColor"/>')}</div>
<div class="cols"><div><p class="lead">First cars crossed at noon. The ferry will keep running until March.</p>
<ul>${each([['Market moves to Quay St', 303], ['Rovers 2, Athletic 2', 340], ['School meals: your letters', 317], ['Lost: grey cat, one ear', 362], ['Tonight on channel 4', 601]], ([a, b]) => `<li>${a}<i>${b}</i></li>`)}</ul></div>
<div class="wx">Sunday${svg(99, 66, each(g, (r, y) => each([...r], (c, x) => c === '#' ? `<rect x="${x * 11}" y="${y * 11}" width="10" height="10" fill="currentColor"/>` : '')), 'style="margin:12px 0 10px"')}Rain by lunch<br>9 degrees<br>Wind SW 24</div></div>
<nav class="keys"><a>News</a><a>Sport</a><a>Weather</a><a>Index</a></nav>`; })(),
  do: ['Everything sits on a 20px line grid. Big text is the same face stretched to double height, never a larger size.', 'Pictures are mosaics of 10px blocks with 1px gaps.', 'Page numbers on the right are the links. Four coloured keys along the bottom are the main navigation.', 'Areas are separated by flat colour bands that run edge to edge.'],
  no: 'No borders, no shadows, no proportional headline font.',
});

const holes = r => { const n = rnd(r); return Array.from({ length: 58 }, () => Math.floor(n() * 14)); };
web({
  id: 'hollerith', n: 'Punch card', fam: 'Retro computer', is: 'Printed digit field with punched holes, for forms and data tools',
  p: ['Manila: 6d7370 e9dbb5 2a2418 b0412b', 'Salmon card: 3c4a4f f0c3ac 33201a 33201a', 'Ledger green: 283a33 cfe0c4 1b2a1f 1b2a1f', 'Bone on black: 151515 e6e6e0 1b1b1b b0412b'],
  fd: 'Cutive Mono|400|monospace', fb: 'Libre Franklin|400;600', v: { r: '8px', bw: '1px', sh: '0 2px 0 rgb(0 0 0/.35)', sp: '9px' },
  css: `
.top{display:flex;gap:20px;padding:15px 26px;font-size:12.5px}
.top b{font-weight:600;font-size:15px;margin-right:auto}
.card{position:absolute;left:22px;top:50px;width:556px;height:274px;background:var(--sf);color:var(--ink);border-radius:var(--r);clip-path:polygon(30px 0,100% 0,100% 100%,0 100%,0 42px)}
.under{position:absolute;left:27px;top:56px;width:556px;height:274px;background:color-mix(in srgb,var(--sf) 72%,#000);border-radius:var(--r);clip-path:polygon(30px 0,100% 0,100% 100%,0 100%,0 42px)}
.typed{position:absolute;left:40px;right:18px;top:7px;font:400 13px/18px var(--fd);display:flex;justify-content:space-between}
.card svg{position:absolute;left:0;top:0}
.say{position:absolute;left:26px;top:70px;background:var(--sf);padding:6px 16px 12px 0;width:330px}
h1{font:400 38px/1 var(--fd);letter-spacing:-.07em}
.say p{margin-top:10px;font-size:13.5px;width:288px}
.foot{position:absolute;left:26px;right:26px;bottom:16px;display:flex;align-items:center;gap:20px;font-size:12.5px}
.foot button{border:1.5px solid;padding:8px 14px;font-weight:600;border-radius:3px}
.foot button:hover{background:var(--ib);color:var(--bg)}
.foot span{color:var(--mb)}
.hole{fill:var(--bg)}.hot{fill:var(--ac)}`,
  html: (() => { const H = holes(77); return `
<nav class="top"><b>Tabula</b><a>Templates</a><a>Panels</a><a>Pricing</a><a>Sign in</a></nav>
<div class="under"></div>
<section class="card"><div class="typed"><span>Q1 HOW MANY PEOPLE LIVE AT THIS ADDRESS</span><span>CARD 0001</span></div>
${svg(556, 280, `<g font-size="7" font-family="Cutive Mono" fill="var(--at)" text-anchor="middle" data-bleed>${rep(10, r => each(H, (h, c) => c < 38 && r > 0 && r < 9 ? '' : `<text x="${26 + c * 8.9}" y="${62 + r * 21.5}" opacity="${h === r ? 0 : .75}">${r}</text>`))}</g>${each(H, (h, c) => h < 10 && !(c < 38 && h > 0 && h < 9) ? `<rect class="hole" x="${23 + c * 8.9}" y="${53 + h * 21.5}" width="5.500" height="13"/>` : h > 9 && h < 12 ? `<rect class="hole" x="${23 + c * 8.9}" y="${31 + (h - 10) * 0}" width="5.500" height="13"/>` : '')}`)}
<div class="say"><h1>Count people, not clicks</h1><p>Field surveys that work with no signal, on paper or on a phone. Answers line up in one table either way.</p></div></section>
<div class="foot"><button>Write a survey</button><span>Free for the first 500 answers</span></div>`; })(),
  do: ['The hero is one card with a single clipped corner, top left. Nothing else on the page has that cut.', 'A field of tiny printed digits covers the card. Data shows as rectangular holes to the desk colour behind.', 'Text blocks sit on patches of plain card, as if the digits were left unprinted there.', 'A typed line runs along the very top edge in the same mono as the headline.'],
  no: 'No charts and no icons. The punched holes are the only illustration.',
});

web({
  id: 'circuit', n: 'Circuit board', fam: 'Instruments', is: 'Copper traces join a chip to everything it connects',
  p: ['Matte black: 1b1d1c 262a28 eef0ea d9a441', 'Bare board: cbb888 dccb9f 2a2413 7a3b12', 'Classic green: 0f4a34 14593f f1f6ea e3c469', 'White mask: eceeec ffffff 1c211e 8f6212'],
  fd: 'Sono|400;700|monospace', v: { r: '4px', bw: '1.5px', sh: 'none', sp: '8px' },
  css: `
svg.tr{position:absolute;inset:0;color:var(--ac)}
.top{position:relative;display:flex;gap:22px;padding:17px 46px;font-size:12.5px}
.top b{font-weight:700;font-size:16px;margin-right:auto}
h1{position:absolute;left:46px;top:88px;font:700 32px/1.04 var(--fd);letter-spacing:-.07em;width:260px}
.p{position:absolute;left:46px;top:192px;width:226px}
.btn{position:absolute;left:46px;top:282px;background:var(--ac);color:var(--on);font-weight:700;padding:12px 18px;border-radius:var(--r)}
.btn:hover{filter:brightness(1.12)}
.chip{position:absolute;left:352px;top:112px;width:104px;height:166px;background:#121312;color:#eceee8;border-radius:3px;padding:30px 14px 0;font-size:11.5px}
.chip::before{content:"";position:absolute;left:50%;top:0;width:20px;height:10px;translate:-50%;background:var(--bg);border-radius:0 0 10px 10px}
.chip b{font-size:17px;line-height:1.1;display:block;margin-bottom:6px}
.legs{position:absolute;top:127px;width:11px;height:137px;background:repeating-linear-gradient(#c9ccc8 0 7px,transparent 7px 26px)}
.part{position:absolute;left:512px;width:66px;height:30px;border:var(--bw) solid var(--mut);border-radius:2px;font-size:11.5px;display:grid;place-items:center;background:var(--bg)}
.part:hover{border-color:var(--at);background:var(--sf)}
.ref{position:absolute;font-size:10px;color:var(--mut)}
.foot{position:absolute;left:46px;bottom:21px;font-size:11.5px;color:var(--mut)}`,
  html: `
<svg class="tr" width="600" height="390" viewBox="0 0 600 390" fill="none" stroke="currentColor" stroke-width="3">
<path d="M467 131h13l28-39M467 157h20l21-17M467 183h41M467 209h14l27 27M467 235h8l33 50M341 131h-8l-32-75H0M341 157h-20l-38-91H0M341 183h-14l-20 20v63l-37 36h-94M341 209h-8l-10 10v171M341 235v155"/>
<g fill="var(--bg)" stroke-width="5"><circle cx="18" cy="18" r="8"/><circle cx="582" cy="18" r="8"/><circle cx="18" cy="372" r="8"/><circle cx="582" cy="372" r="8"/></g></svg>
<nav class="top"><b>Solder</b><a>Integrations</a><a>Docs</a><a>Pricing</a></nav>
<h1>Wire your tools together once</h1><p class="p">Forms, invoices and chat stay in step. No scripts to look after.</p><button class="btn">Connect two apps</button>
<i class="legs" style="left:341px"></i><i class="legs" style="left:456px"></i>
<div class="chip"><b>Solder</b>5 apps in<br>5 apps out<br>1.2k runs today</div><span class="ref" style="left:352px;top:96px">U1</span>
${each([['Forms', 77], ['Email', 125], ['Sheets', 168], ['Chat', 221], ['Billing', 270]], ([t, y]) => `<a class="part" style="top:${y}px">${t}</a>`)}
<p class="foot">Free for your first 100 runs each month</p>`,
  do: ['Traces run between real things: the nav, the chip, the button, the parts. They turn at odd angles only once and end square.', 'The product is a chip with a notch and legs. It is the only solid black block.', 'Connected items are thin outlined footprints with the name inside. A tiny reference label sits beside the chip.', 'Copper is the one accent and is shared by traces and the main button.'],
  no: 'No glowing lines, no animated current, no hexagons.',
});

web({
  id: 'sideb', n: 'Cassette', fam: 'Stage & sound', is: 'Playlist page with a tape shell for the player',
  p: ['Shoebox: e1ddd2 2b2a29 f7f3e8 e4572e', 'Chrome tape: c7ccd0 1c2126 f3f6f8 f0c419', 'Lilac label: ded8e6 332a40 f7f1fb a9e05a', 'Mint case: 1f3b36 e9f3ec 14261f f2795b'],
  fd: 'Gabarito|500;800', fm: 'Reenie Beanie|400|cursive', v: { r: '10px', bw: '2px', sh: '0 6px 0 rgb(0 0 0/.16)', sp: '8px' },
  css: `
.top{display:flex;gap:20px;padding:16px 26px;font-weight:500}
.top b{font:800 18px/1.1 var(--fd);margin-right:auto}
h1{font:800 45px/.95 var(--fd);letter-spacing:-.03em;position:absolute;left:26px;top:66px;width:210px}
.p{position:absolute;left:26px;top:218px;width:200px;color:var(--mb);font-size:13.5px}
.btn{position:absolute;left:26px;top:296px;background:var(--ac);color:var(--on);font:800 15px/1 var(--fd);padding:13px 18px;border-radius:6px}
.btn:hover{translate:0 -2px}
.tape{position:absolute;left:256px;top:70px;width:318px;height:202px;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh)}
.label{position:absolute;left:18px;right:18px;top:15px;height:128px;border-radius:6px;background:#f6f2e6;color:#25211c;overflow:hidden}
.label::before{content:"";position:absolute;left:0;right:0;top:46px;height:52px;background:var(--ac)}
.label p{font:400 31px/30px var(--fm);padding:9px 14px 0 44px}
.label b{position:absolute;left:13px;top:7px;font:800 26px/1 var(--fd)}
.win{position:absolute;left:68px;top:50px;width:146px;height:44px;background:#1a1918;border-radius:22px;display:flex;justify-content:space-between;padding:4px}
.reel{width:36px;height:36px;border-radius:50%;background:#f6f2e6;display:grid;place-items:center;animation:spin 4s linear infinite}
.tape:hover .reel{animation-duration:1.2s}
@keyframes spin{to{rotate:1turn}}
.foot{position:absolute;left:66px;right:66px;bottom:0;height:38px;background:color-mix(in srgb,var(--sf) 82%,var(--ink));clip-path:polygon(5% 0,95% 0,100% 100%,0 100%)}
.scr{position:absolute;width:7px;height:7px;border-radius:50%;background:color-mix(in srgb,var(--sf) 60%,var(--ink))}
.time{position:absolute;right:14px;bottom:4px;font-size:12px;font-weight:500}
ol{position:absolute;left:256px;top:292px;width:318px;font:400 24px/25px var(--fm);columns:2;column-gap:20px}
ol li{border-bottom:1px solid var(--mb);white-space:nowrap}`,
  html: `
<nav class="top"><b>Side B</b><a>Make one</a><a>Swap shelf</a><a>Your tapes</a></nav>
<h1>Make someone a tape</h1><p class="p">Forty-five minutes a side. No skipping, no shuffle, one long letter.</p><button class="btn">Start side A</button>
<div class="tape"><div class="label"><b>B</b><p>for Jun, love M.</p><div class="win">${rep(2, () => `<div class="reel">${svg(24, 24, `<g fill="none" stroke="#1a1918" stroke-width="3"><circle cx="12" cy="12" r="7"/><path d="${ticks(12, 12, 7, 12, 0, 300, 5)}"/></g>`)}</div>`)}</div><span class="time">41:20 of 45:00</span></div><div class="foot"></div>
<i class="scr" style="left:7px;top:7px"></i><i class="scr" style="right:7px;top:7px"></i><i class="scr" style="left:7px;bottom:7px"></i><i class="scr" style="right:7px;bottom:7px"></i></div>
<ol>${each(['Harvest Moon', 'Pink Moon', 'Moonlight Mile', 'River Man', 'Blue Hour', 'This Must Be It'], t => `<li>${t}</li>`)}</ol>`,
  do: ['The cassette is drawn to proportion: shell, paper label, stadium window, trapezoid foot, four screws.', 'Handwriting appears only where a person would have written: the label and the track list.', 'One coloured stripe crosses the label behind the window. The main button repeats that colour.', 'The reels turn slowly and speed up on hover.'],
  no: 'No waveform, no album art squares, no play-button circle.',
});

const knob = (x, y, r, a, l) => `<g transform="translate(${x} ${y})"><path d="${ticks(0, 0, r + 5, r + 10, -140, 140, 10)}" stroke="var(--mut)" stroke-width="1.500"/><circle r="${r}" fill="var(--ink)"/><circle r="${r * .74}" fill="color-mix(in srgb,var(--ink) 84%,var(--sf))"/><path d="M0 ${-r * .3}V${-r + 1}" transform="rotate(${a})" stroke="var(--ac)" stroke-width="3.500"/><text y="${r + 23}" text-anchor="middle" font-size="11" fill="var(--ink)">${l}</text></g>`;
web({
  id: 'knobs', n: 'Front panel', fam: 'Instruments', is: 'Knobs, keycaps and screws, for settings and configurators',
  p: ['Putty: c9cbc4 dcded7 1b1d1c e8542a', 'Graphite: 2a2c2d 37393a eff0ec f0c93b', 'Avocado: 8f9a72 a8b28a 191d10 191d10', 'Cream case: b9b0a0 ece6d8 2b2620 1f6f68'],
  fd: 'Aldrich|400', fb: 'Hanken Grotesk|400;600', v: { r: '5px', bw: '1px', sh: 'inset 0 1px 0 rgb(255 255 255/.35), 0 2px 0 rgb(0 0 0/.25)', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:14px 26px;font-size:12.5px;font-weight:600}
.top b{font:400 15px/1.2 var(--fd);margin-right:auto}
.panel{position:absolute;left:18px;right:18px;top:50px;bottom:18px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);color:var(--ink)}
.scr{position:absolute;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#e3e4e0,#8d908c);box-shadow:inset 0 0 0 1px rgb(0 0 0/.3)}
.scr::after{content:"";position:absolute;left:1px;right:1px;top:5px;height:2px;background:rgb(0 0 0/.55);rotate:var(--a,30deg)}
h1{position:absolute;left:34px;top:30px;font:400 32px/1.06 var(--fd);width:270px}
.say{position:absolute;left:34px;top:112px;width:236px}
svg.k{position:absolute;left:0;top:0}
.keys{position:absolute;left:34px;bottom:24px;display:flex;gap:6px}
.keys button{width:44px;height:44px;background:color-mix(in srgb,var(--sf) 80%,#fff);box-shadow:inset 0 -4px 0 rgb(0 0 0/.18),0 0 0 1px rgb(0 0 0/.35);border-radius:3px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:9px;font-size:11px;font-weight:600;color:#1a1b1a}
.keys button:active{box-shadow:inset 0 2px 0 rgb(0 0 0/.25),0 0 0 1px rgb(0 0 0/.35);padding-bottom:6px}
.keys button.buy{width:118px;background:var(--ac);color:var(--on);font-size:13.5px}
.pr{position:absolute;right:34px;bottom:24px;text-align:right;font:400 22px/1.1 var(--fd)}
.pr small{display:block;font:400 12px/1.4 var(--fb);color:var(--mut)}`,
  html: `
<nav class="top"><b>Halden Cloud</b><a>Product</a><a>Docs</a><a>Sign in</a></nav>
<section class="panel"><i class="scr" style="left:9px;top:9px"></i><i class="scr" style="right:9px;top:9px;--a:80deg"></i><i class="scr" style="left:9px;bottom:9px;--a:120deg"></i><i class="scr" style="right:9px;bottom:9px;--a:10deg"></i>
<svg class="k" width="564" height="322" viewBox="0 0 564 322" font-family="Hanken Grotesk" font-weight="600">
<path d="M318 26v218" stroke="var(--ln)"/>${knob(420, 82, 40, -52, 'People')}${knob(508, 56, 17, 40, 'Storage')}${knob(508, 134, 17, -96, 'Backups')}${knob(356, 184, 17, 110, 'Regions')}${knob(432, 184, 17, 12, 'Speed')}
<g><circle cx="350" cy="56" r="10" fill="#111"/><circle cx="350" cy="56" r="10" fill="none" stroke="#b9bcb8" stroke-width="4"/><circle cx="350" cy="110" r="10" fill="#111"/><circle cx="350" cy="110" r="10" fill="none" stroke="#b9bcb8" stroke-width="4"/><path d="M350 56c-26 6-26 48 0 54" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round"/></g></svg>
<h1>Turn it until it fits</h1><p class="say">Five controls set your whole plan. Move one and the price follows.</p>
<div class="keys"><button>S</button><button>M</button><button>L</button><button class="buy">Choose this</button></div>
<div class="pr">$64<small>a month for 12 people</small></div></section>`,
  do: ['One big knob, four small ones. Size tells you which control matters.', 'Every knob has eleven tick marks from minus 140 to plus 140 degrees and a coloured pointer line.', 'Buttons are keycaps with a dark bottom lip that flattens when pressed. The purchase is just a wider key.', 'Four slotted screws hold the panel. Each slot is turned to a different angle.'],
  no: 'No neon, no glowing LEDs, no fake wood texture.',
});

web({
  id: 'redline', n: 'Rev counter', fam: 'Instruments', is: 'One huge dial, for speed, usage or any single number',
  p: ['Cluster: 141516 1e2022 f4f4f2 ec3f29', 'White dial: eeeeea ffffff 161616 d5281a', 'Racing green: 0f2a1f 173a2c f2efe0 f0b429', 'Silver: b4b8ba c9cccd 121415 121415'],
  fd: 'Saira Extra Condensed|500;800', fb: 'Saira|400;600', v: { r: '3px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
svg.g{position:absolute;left:-62px;top:18px}
.top{position:absolute;left:0;right:0;display:flex;gap:20px;padding:16px 26px;font-size:12.5px;font-weight:600;z-index:1}
.top b{font:800 24px/1 var(--fd);margin-right:auto;font-style:italic}
.txt{position:absolute;left:372px;top:62px;width:204px}
h1{font:800 47px/.9 var(--fd);letter-spacing:-.01em}
.txt p{margin:10px 0 14px;color:var(--mut)}
.btn{background:var(--ac);color:var(--on);font:800 21px/1 var(--fd);padding:11px 20px 11px 16px;clip-path:polygon(0 0,100% 0,calc(100% - 11px) 100%,0 100%)}
.btn:hover{filter:brightness(1.12)}
.odo{position:absolute;left:372px;bottom:28px;display:flex;gap:18px}
.odo div{font:500 25px/1 var(--fd)}
.odo span{display:block;font:400 11.5px/1.5 var(--fb);color:var(--mut)}
.needle{transform-origin:210px 210px;transform:rotate(58deg);transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
&:hover .needle{transform:rotate(96deg)}`,
  html: `
<nav class="top"><b>Redline</b><a>Product</a><a>Pricing</a><a>Docs</a></nav>
<svg class="g" width="420" height="420" viewBox="0 0 420 420" fill="none">
<circle cx="210" cy="210" r="196" fill="var(--sf)"/><path d="${ticks(210, 210, 172, 186, -120, 120, 45)}" stroke="var(--mut)" stroke-width="2"/><path d="${ticks(210, 210, 160, 186, -120, 120, 9)}" stroke="var(--ink)" stroke-width="5"/>
<path d="${arc(210, 210, 179, 80, 120)}" stroke="var(--ac)" stroke-width="14"/>
${rep(10, i => { const [x, y] = polar(210, 210, 134, -120 + i * 26.67); return `<text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Saira Extra Condensed" font-weight="800" font-size="42" fill="${i > 7 ? 'var(--at)' : 'var(--ink)'}">${i}</text>`; })}
<g class="needle"><path d="M205 244L208 44h4l3 200z" fill="var(--ac)"/></g><circle cx="210" cy="210" r="26" fill="var(--ink)"/><circle cx="210" cy="210" r="9" fill="var(--sf)"/>
<text x="210" y="290" text-anchor="middle" font-family="Saira" font-size="13" fill="var(--mut)">requests x 1000</text><text x="210" y="318" text-anchor="middle" font-family="Saira Extra Condensed" font-weight="500" font-size="26" fill="var(--ink)">Live</text></svg>
<div class="txt"><h1>Find what slows you down</h1><p>Load-test your site before your customers do it for you.</p><button class="btn">Run a test</button></div>
<div class="odo"><div>6,820<span>Per second</span></div><div>84 ms<span>Typical</span></div><div>0.2%<span>Failed</span></div></div>`,
  do: ['A single dial fills the left half and runs off the edge. It is the picture, the chart and the brand.', 'Ticks come in two weights only: thin every 200 and thick every 1000.', 'The accent marks the red zone, the needle and the action. Nothing else gets it.', 'Hovering the page swings the needle into the red with a small overshoot.'],
  no: 'No carbon-fibre texture, no lens flare, no italic body text.',
});

web({
  id: 'sixdials', n: 'Six dials', fam: 'Instruments', is: 'A grid of round cockpit gauges, for status and dashboards',
  p: ['Panel grey: 565b5e 191b1c f2f3f1 f2a13a', 'Hangar: d3d6d4 1e2222 f4f5f2 e6c229', 'Desert: b89f7c 241f19 f7f0e4 e96b3c', 'Night flight: 101214 1d2124 e8eceb 7bd0b0'],
  fd: 'Barlow Semi Condensed|400;600;700', v: { r: '50%', bw: '3px', sh: 'inset 0 0 0 3px rgb(0 0 0/.55), inset 0 6px 10px rgb(0 0 0/.5)', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:15px 26px;font-size:13.5px;font-weight:600}
.top b{font:700 19px/1.1 var(--fd);margin-right:auto}
h1{position:absolute;left:26px;top:74px;width:180px;font:700 41px/.95 var(--fd);letter-spacing:-.02em}
.say{position:absolute;left:26px;top:206px;width:170px;font-size:14.5px;line-height:1.35;color:var(--mb)}
.btn{position:absolute;left:26px;bottom:32px;border:2px solid;border-radius:99px;font-weight:700;font-size:15px;padding:8px 18px}
.btn:hover{background:var(--ib);color:var(--bg)}
.six{position:absolute;right:22px;top:58px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 10px;width:352px}
.d{position:relative;text-align:center;font-size:12.5px;font-weight:600;color:var(--ib)}
.d svg{border-radius:50%;background:var(--sf);box-shadow:var(--sh);margin:0 auto 5px;color:var(--ink)}
.d:hover .n{transform:rotate(var(--h,20deg))}.n{transform-origin:55px 55px;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}`,
  html: (() => { const face = (inner, l, h = 20) => `<div class="d" style="--h:${h}deg">${svg(110, 110, inner)}${l}</div>`, T = (n = 12, a = -150, b = 150) => `<path d="${ticks(55, 55, 41, 49, a, b, n)}" stroke="currentColor" stroke-width="2"/>`, N = a => `<g class="n"><path d="M53 66L54.500 12h1L57 66z" fill="var(--ac)" transform="rotate(${a} 55 55)"/></g><circle cx="55" cy="55" r="6" fill="currentColor"/>`, L = (t, y = 82, s = 15) => `<text x="55" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" font-family="Barlow Semi Condensed" fill="currentColor">${t}</text>`; return `
<nav class="top"><b>Steadyhand</b><a>Monitors</a><a>Alerts</a><a>Log</a></nav>
<h1>Is everything running?</h1><p class="say">Six dials for the six things that break. Look once, get back to work.</p><button class="btn">Watch my site</button>
<div class="six">${face(T(10) + N(-64) + L('38%'), 'Load')}
${face(`<clipPath id="ah"><circle cx="55" cy="55" r="48"/></clipPath><g clip-path="url(${'#'}ah)"><g transform="rotate(-9 55 55)"><path d="M-10 58h130v70H-10z" fill="var(--ac)"/><path d="M-10 58h130M40 44h30M45 34h20M40 72h30" stroke="currentColor" stroke-width="2"/></g></g><path d="M20 56h22l6 6M90 56H68l-6 6" stroke="currentColor" stroke-width="3.500" fill="none"/>`, 'Balance')}
${face(T(9) + N(110) + L('410', 38), 'Visitors', -30)}
${face(`<path d="${ticks(55, 55, 42, 49, 0, 350, 35)}" stroke="currentColor" stroke-width="1.500"/><path d="M55 16l9 30h-4v42H50V46h-4z" fill="var(--ac)" transform="rotate(38 55 55)"/>` + each([['N', 0], ['E', 90], ['S', 180], ['W', 270]], ([t, a]) => { const [x, y] = polar(55, 55, 33, a); return `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${t}</text>`; }), 'Traffic from', 12)}
${face(T(8) + `<path d="${arc(55, 55, 45, 90, 150)}" stroke="var(--ac)" stroke-width="7" fill="none"/>` + N(-20) + L('0.2%'), 'Errors')}
${face(T(6, -90, 90) + N(52) + L('84 ms'), 'Response', -24)}</div>`; })(),
  do: ['Six equal round dials in a 3 by 2 grid. They are the only circles and the only dark objects.', 'Each dial has a recessed double rim, white ticks and one accent needle.', 'Values are printed on the dial face, names go underneath.', 'Hovering a dial makes its needle drift and settle.'],
  no: 'No square cards behind the dials, no percent rings, no traffic-light colours.',
});
}

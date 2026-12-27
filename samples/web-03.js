/* Print */
{
web({
  id: 'frontpage', n: 'Front page', fam: 'Print', is: 'Five-column newspaper with a blackletter masthead',
  p: ['Newsprint: e6e6e1 dcdcd6 161616 161616', 'Salmon edition: f3d9c6 ecccb5 231a16 8d1f1a', 'Night edition: 1a1b1d 242628 ecebe6 ecebe6', 'Sea edition: dbe6e4 cddbd8 12221f 0d5a4e'],
  fd: 'UnifrakturMaguntia|400|serif', fb: 'Old Standard TT|400;700|serif', v: { r: '0px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
font:400 11.5px/1.34 var(--fb);padding:12px 22px
;.mast{display:grid;grid-template-columns:104px 1fr 104px;align-items:center;gap:10px;text-align:center}
.ear{border:1px solid;padding:6px 6px 5px;font-size:11.5px;line-height:1.25}
.name{font:400 53px/1 var(--fd)}
.date{display:flex;justify-content:space-between;border:solid;border-width:3px 0 1px;padding:4px 2px;margin:7px 0 10px;font-size:12px}
.date a:hover{text-decoration:underline}
.cols{display:grid;grid-template-columns:repeat(5,1fr);column-gap:21px}
.cols>*{position:relative}.cols>*+*::before{content:"";position:absolute;left:-11px;top:0;bottom:0;border-left:1px solid}
.lead{grid-column:span 3}
h1{font:700 37px/.98 var(--fb);letter-spacing:-.025em;text-align:center;margin-bottom:7px}
.deck{text-align:center;font-size:14.5px;line-height:1.25;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid}
.two{columns:2;column-gap:20px;text-align:justify;hyphens:auto;height:126px;overflow:hidden}
.two::first-letter{font:700 41px/31px var(--fb);float:left;padding:3px 5px 0 0;color:var(--at)}
h2{font:700 16.5px/1.08 var(--fb);margin-bottom:5px}
h2+p{text-align:justify;hyphens:auto}
.cut{height:78px;margin-bottom:8px;border:1px solid;background:radial-gradient(circle,var(--ink) 30%,transparent 34%) 0 0/4px 4px,radial-gradient(circle at 30% 120%,var(--ink) 40%,transparent 41%),linear-gradient(var(--sf),var(--sf))}
.box{border:3px double;padding:9px 8px;text-align:center;margin-top:9px}
.box button{border:1px solid;padding:4px 10px;margin-top:6px;font-weight:700}.box button:hover{background:var(--ac);color:var(--on)}
.sep{border-top:1px solid;margin:8px 0}`,
  html: `
<header class="mast"><div class="ear">Free to read, paid for by readers</div><div class="name">The Slow Letter</div><div class="ear">Out every Sunday before breakfast</div></header>
<nav class="date"><span>No. 118</span><a>Essays</a><a>Interviews</a><a>Letters</a><a>Archive</a><span>Sunday 9 March</span></nav>
<main class="cols"><article class="lead"><h1>Nobody misses the open-plan office</h1><p class="deck">We asked four hundred people where they do their best thinking. Not one said their desk.</p><p class="two" lang="en">For twenty years the answer to every workplace question was fewer walls. Companies took out the doors, then the partitions, then the phones. What they got back was headphones. The people we spoke to describe the same day: a morning of being looked at, an afternoon of catching up, and the real work after supper, at a kitchen table, with the door shut. One of them has rented the same corner of a library since 2016.</p></article>
<article><div class="cut"></div><h2>Why paper calendars came back</h2><p lang="en">Sales have doubled in five years. The reason is simpler than nostalgia: they never ring.</p></article>
<article><h2>In praise of the short email</h2><p lang="en">Three lines is plenty. The fourth is where you apologise for the first three.</p><div class="box">Get the next one by post or by email<br><button>Subscribe</button></div></article></main>`,
  do: ['Five equal columns with hairline rules between them. The lead story spans three.', 'Only the masthead is blackletter. Headlines are the bold cut of the body serif, centred over justified text.', 'A thick and thin rule pair sits under the masthead and holds the navigation.', 'Pictures are black dot screens. Calls to action sit in a double-ruled box, like a notice.'],
  no: 'No cards, no buttons that look like web buttons, no text larger than the masthead.',
});

web({
  id: 'gridposter', n: 'Grid poster', fam: 'Print', is: 'International-style layout with cropped, turned type',
  p: ['Vermilion: ee4a2f ee4a2f 120d0b ffffff', 'White wall: f3f3f1 f3f3f1 111111 ee3a24', 'Straw: e9c33c e9c33c 141208 141208', 'Slate: 2b3338 2b3338 f1f3f3 f2b9a0'],
  fd: 'Schibsted Grotesk|400;700;900', v: { r: '0px', bw: '1px', sh: 'none', sp: '20px' },
  css: `
display:grid;grid-template-columns:repeat(6,1fr);column-gap:16px;padding:18px 22px;font-size:12px;line-height:1.35
;.huge{position:absolute;left:-14px;bottom:-73px;font:900 392px/.8 var(--fd);letter-spacing:-.08em;color:var(--ac);pointer-events:none}
.side{position:absolute;right:20px;bottom:22px;writing-mode:vertical-rl;rotate:180deg;font:900 63px/.88 var(--fd);letter-spacing:-.045em;height:300px;z-index:1}
b{font-weight:700}
.a{grid-column:1/3}.b{grid-column:3/4}.c{grid-column:4/5}
.b a,.c a{display:block}.b a:hover,.c a:hover{text-decoration:underline;text-underline-offset:3px}
.txt{position:absolute;left:300px;top:168px;width:128px}
.txt button{margin-top:14px;font-weight:700;border-bottom:3px solid;padding-bottom:3px}
.txt button:hover{border-color:var(--ac)}
hr{position:absolute;border:0;height:1px;background:currentColor;left:300px;width:128px;top:158px}`,
  html: `
<div class="huge" data-bleed>9</div>
<div class="a"><b>Studio Verhoeven</b><br>Identity, books and exhibitions<br>since 2008</div>
<nav class="b"><a>Work</a><a>Studio</a><a>Writing</a><a>Contact</a></nav>
<div class="c">Keizer 41<br>Floor two<br>Bell broken,<br>please shout</div>
<hr><div class="txt">We take nine projects a year and finish all of them. There are two places left for spring.<br><button>Tell us about yours</button></div>
<h1 class="side">Nine projects at a time</h1>`,
  do: ['A six-column grid with every text block hung from a column edge. Nothing is centred.', 'One character at 390px, cropped by the left and bottom edges, does the work of an image.', 'The headline is turned 90 degrees and reads up the right side.', 'All other text is one size. Weight is the only change.'],
  no: 'No boxes, no icons, no second type size for navigation.',
});

const Q = (x, y, k, c) => { const s = 58, X = x * s, Y = y * s, d = { q1: `M${X} ${Y}h${s}a${s} ${s} 0 0 1-${s} ${s}z`, q2: `M${X + s} ${Y}v${s}a${s} ${s} 0 0 1-${s}-${s}z`, q3: `M${X + s} ${Y + s}h-${s}a${s} ${s} 0 0 1 ${s}-${s}z`, q4: `M${X} ${Y + s}v-${s}a${s} ${s} 0 0 1 ${s} ${s}z`, o: `M${X + s / 2} ${Y}a${s / 2} ${s / 2} 0 1 1-.1 0z`, t: `M${X} ${Y + s}L${X + s / 2} ${Y}L${X + s} ${Y + s}z`, h: `M${X} ${Y + s / 2}a${s / 2} ${s / 2} 0 0 1 ${s} 0z`, s: `M${X} ${Y}h${s}v${s}h-${s}z` }[k]; return `<path d="${d}" fill="var(--${c})"/>`; };
web({
  id: 'primary', n: 'Primary shapes', fam: 'Print', is: 'Circle, square and triangle tiles beside lowercase type',
  p: ['Workshop: e4e3de d4d3cd 191919 cf3a2b e2ae2c', 'Two greys: f2f2f0 d9d9d6 1c1c1c 1c1c1c 8f9190', 'Teal and brick: dfe5e1 cdd6d1 13211f 0f6a62 c4562f', 'Dark room: 1b1b1d 2b2b2e f0eee7 e8b93a d85a41'],
  fd: 'Jost|400;500;600', v: { r: '0px', bw: '4px', sh: 'none', sp: '14px' },
  css: `
.art{position:absolute;right:0;top:0;width:290px;height:390px;background:var(--sf)}
.art path{transition:transform .5s}
.bar{position:absolute;left:0;top:0;width:14px;height:390px;background:var(--ink)}
.l{position:absolute;left:38px;top:22px;width:256px;bottom:24px;display:flex;flex-direction:column}
.l b{font:600 17px/1 var(--fd)}
h1{font:500 50px/.92 var(--fd);letter-spacing:-.045em;margin:auto 0 14px}
.l p{font-size:15px;line-height:1.4;width:222px;margin-bottom:20px}
.l nav{display:flex;gap:16px;font-size:14.5px;border-top:4px solid;padding-top:10px;margin-right:16px}
.l nav a:hover{color:var(--at)}
button{align-self:flex-start;background:var(--ac);color:var(--on);font:600 15px/1 var(--fd);height:46px;padding:0 26px 0 20px;border-radius:0 23px 23px 0;margin-bottom:26px}
button:hover{padding-right:36px}button{transition:padding .2s}`,
  html: `
<i class="bar"></i><div class="art">${svg(290, 390, [[0, 0, 'q1', 'ink'], [1, 0, 'o', 'ac'], [2, 0, 's', 'ac2'], [3, 0, 'q2', 'ink'], [4, 0, 't', 'ink'], [0, 1, 't', 'ac2'], [1, 1, 's', 'ink'], [2, 1, 'q4', 'ac'], [3, 1, 'q3', 'ac'], [4, 1, 'h', 'ink'], [0, 2, 's', 'ink'], [1, 2, 'q2', 'ac'], [2, 2, 'o', 'ink'], [3, 2, 't', 'ac2'], [4, 2, 'q1', 'ac'], [0, 3, 'h', 'ac'], [1, 3, 'q3', 'ink'], [2, 3, 't', 'ink'], [3, 3, 's', 'ink'], [4, 3, 'o', 'ac2'], [0, 4, 'o', 'ink'], [1, 4, 's', 'ac2'], [2, 4, 'q1', 'ink'], [3, 4, 'o', 'ac'], [4, 4, 'q3', 'ink'], [0, 5, 'q4', 'ac'], [1, 5, 't', 'ink'], [2, 5, 'h', 'ac2'], [3, 5, 'q2', 'ink'], [4, 5, 's', 'ac'], [0, 6, 's', 'ink'], [1, 6, 'q1', 'ac'], [2, 6, 's', 'ink'], [3, 6, 't', 'ink'], [4, 6, 'q4', 'ink']].map(a => Q(...a)).join(''))}</div>
<div class="l"><b>form school</b><h1>learn by making things</h1><p>Evening classes in wood, print and light. Twelve people, one long table.</p><button>see the spring term</button><nav><a>courses</a><a>teachers</a><a>open days</a></nav></div>`,
  do: ['A tile field on a 58px module. Each tile holds one shape: quarter circle, full circle, half circle, triangle or square.', 'Text is lowercase geometric sans, left aligned, tight.', 'The button is a square on the left and a half circle on the right, the same two shapes as the tiles.', 'Black carries most tiles; the two accents fill about a third.'],
  no: 'No outlines on shapes, no rotation, no gradients.',
});

web({
  id: 'diagonal', n: 'Diagonal', fam: 'Print', is: 'Everything tilts to one angle and a wedge drives in',
  p: ['Red wedge: e8e2d4 f3efe4 181614 cc2a1e', 'Cold front: dfe3e4 f1f3f3 14181a 14181a', 'Mustard: d9a92b ecc55a 1b1608 1b1608', 'Black square: 181818 262626 f1ede4 e2452f'],
  fd: 'Oswald|500;700', fb: 'Archivo Narrow|400;700', v: { r: '0px', bw: '10px', sh: 'none', sp: '12px' },
  css: `
.rot{position:absolute;left:-60px;top:-70px;width:740px;height:540px;rotate:-14deg}
.wedge{position:absolute;right:-30px;top:96px;width:0;height:0;border:solid transparent;border-width:120px 0 120px 400px;border-left-color:var(--ac);rotate:180deg}
.disc{position:absolute;left:372px;top:112px;width:208px;height:208px;border-radius:50%;background:var(--ink)}
.bar{position:absolute;background:var(--ink)}
h1{position:absolute;left:98px;top:190px;font:700 74px/.9 var(--fd);letter-spacing:-.03em;text-transform:uppercase;width:380px}
.sub{position:absolute;left:100px;top:338px;font:700 16px/1.25 var(--fb);width:250px}
.btn{position:absolute;left:372px;top:346px;background:var(--ink);color:var(--bg);font:700 22px/1 var(--fd);padding:13px 22px 14px;text-transform:uppercase}
.btn:hover{background:var(--ac);color:var(--on)}
.top{position:absolute;left:24px;right:24px;top:16px;display:flex;gap:20px;font:700 14px/1.3 var(--fb);z-index:2}
.top b{font:700 19px/1.1 var(--fd);margin-right:auto}`,
  html: `
<div class="rot"><i class="disc"></i><i class="wedge"></i><i class="bar" style="left:0;top:420px;width:740px;height:10px"></i><i class="bar" style="left:0;top:438px;width:740px;height:34px"></i><h1>Fewer<br>meetings<br>now</h1><button class="btn">Cancel one today</button></div>
<nav class="top"><b>Gavel</b><a>How it works</a><a>For managers</a><a>Pricing</a></nav>`,
  do: ['One angle, minus 14 degrees, applied to the whole composition. Only the navigation stays level.', 'A single accent wedge points at a black disc. That tension is the hero.', 'Headline is three short stacked lines in heavy condensed capitals.', 'Thick parallel bars of two different weights anchor the bottom.'],
  no: 'No second angle, no curves besides the one disc, no texture.',
});

web({
  id: 'photocopy', n: 'Photocopy', fam: 'Print', is: 'Cut strips, tape and toner for clubs, causes and drops',
  p: ['Toner: d7d7d3 f6f6f3 0e0e0e 0e0e0e', 'Pink stock: f0a9b8 fde9ed 150a0d 150a0d', 'Green stock: a9cf9a eef7ea 0d140b 0d140b', 'Reverse: 101010 efefec 0f0f0f d9e33b'],
  fd: 'Anton|400', fb: 'Special Elite|400', v: { r: '0px', bw: '0px', sh: '2px 3px 0 rgb(0 0 0/.25)', sp: '9px' },
  css: `
font:400 13px/1.35 var(--fb)
;&::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 100% 0,rgb(0 0 0/.42),transparent 34%),radial-gradient(ellipse at 0 100%,rgb(0 0 0/.35),transparent 30%),repeating-linear-gradient(91deg,transparent 0 37px,rgb(0 0 0/.05) 37px 38px)}
.cut{position:absolute;background:var(--sf);color:var(--ink);filter:drop-shadow(2px 3px 0 rgb(0 0 0/.28));}
.inv{background:#0e0e0e;color:#f4f4f1}
.h{font:400 74px/1 var(--fd);padding:3px 13px 7px;text-transform:uppercase}
.ed1{clip-path:polygon(0 4%,34% 0,70% 3%,100% 0,99% 96%,60% 100%,22% 97%,1% 100%)}
.ed2{clip-path:polygon(1% 0,100% 3%,98% 100%,48% 96%,0 99%)}
.w{position:absolute}
.tape{position:absolute;width:74px;height:22px;background:rgb(245 240 214/.72);border:dashed rgb(0 0 0/.18);border-width:0 1px}
.nav a{display:inline-block;background:#0e0e0e;color:#f4f4f1;padding:5px 9px 3px;margin-right:7px;rotate:var(--a)}
.nav a:hover{background:var(--sf);color:var(--ink)}
.star{position:absolute;right:34px;top:196px;width:138px;height:138px;transition:rotate .3s}
.star:hover{rotate:14deg}
.star text{font:400 25px/1 var(--fd);text-anchor:middle}`,
  html: `
<nav class="w nav" style="left:22px;top:16px"><a style="--a:-2deg">Next one</a><a style="--a:1.5deg">Past ones</a><a style="--a:-1deg">Get involved</a></nav>
<div class="w" style="left:26px;top:66px;rotate:-3deg;filter:drop-shadow(2px 3px 0 rgb(0 0 0/.3))"><div class="cut ed1 h" style="position:static;filter:none">Bring your</div></div>
<div class="w" style="left:86px;top:142px;rotate:1.5deg;filter:drop-shadow(2px 3px 0 rgb(0 0 0/.3))"><div class="ed2 h inv">unfinished</div></div>
<div class="w" style="left:36px;top:224px;rotate:-1deg;filter:drop-shadow(2px 3px 0 rgb(0 0 0/.3))"><div class="ed1 h" style="background:var(--sf);color:var(--ink)">project</div></div>
<div class="cut" style="right:26px;top:44px;width:176px;padding:16px 15px 12px;rotate:2.5deg">First Thursday of every month. Doors at seven, tables until someone turns the lights off. Bring tools.<i class="tape" style="left:50px;top:-12px;rotate:-4deg"></i></div>
<button class="star">${svg(138, 138, `<path d="M${Array.from({ length: 32 }, (_, i) => polar(69, 69, i % 2 ? 56 : 68, i * 11.25).join(' ')).join('L')}z" fill="#0e0e0e"/><g fill="#f4f4f1"><text x="69" y="64">COUNT</text><text x="69" y="92">ME IN</text></g>`)}</button>
<div class="cut" style="left:40px;bottom:20px;width:330px;padding:9px 13px 6px;rotate:.6deg">No talks, no sponsors. 60 people came last time.</div>`,
  do: ['Every block is a cut strip with slightly uneven edges and its own tilt between minus 3 and 3 degrees.', 'Alternate white-on-black and black-on-white strips. No other fills.', 'Toner shading creeps in from two opposite corners of the page.', 'The action is a hand-cut starburst that turns on hover.'],
  no: 'No straight alignment between strips, no colour besides the paper stock.',
});

web({
  id: 'overprint', n: 'Overprint', fam: 'Print', is: 'Two inks that overlap to make a third',
  p: ['Coral and pine: f1efe9 f1efe9 0d3b33 ff6a55 128a74', 'Pink and moss: f4f1ec f4f1ec 2e3312 ff7fa8 7e8f2a', 'Orange and slate: eceded eceded 14232b ff8a1f 4d7f93', 'One ink: f2f2ef f2f2ef 1f1f1f a9a9a5 5f6160'],
  fd: 'Bowlby One|400', fb: 'Karla|400;700', v: { r: '0px', bw: '0px', sh: 'none', sp: '14px' },
  css: `
.ink{mix-blend-mode:multiply;position:absolute}
.c1{left:196px;top:22px;width:330px;height:330px;border-radius:50%;background:var(--ac)}
.c2{left:330px;top:120px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,var(--ac2) 43%,transparent 46%) 0 0/9px 9px}
.c3{left:0;top:300px;width:600px;height:90px;background:var(--ac2);clip-path:polygon(0 60%,18% 22%,33% 58%,52% 8%,70% 52%,86% 18%,100% 46%,100% 100%,0 100%)}
h1{mix-blend-mode:multiply;position:absolute;left:24px;top:74px;font:400 65px/.88 var(--fd);letter-spacing:-.03em;color:var(--ac2)}
h1.g{color:var(--ac);left:28px;top:77px;pointer-events:none}
.top{position:absolute;left:26px;right:26px;top:18px;display:flex;gap:18px;font-weight:700;z-index:2;color:var(--ink)}
.top b{margin-right:auto;font:400 15px/1.2 var(--fd)}
.p{position:absolute;left:28px;top:262px;width:214px;font-size:14px;line-height:1.4;font-weight:700;color:var(--ink)}
.btn{position:absolute;right:28px;bottom:26px;background:var(--ink);color:var(--bg);font:400 15px/1 var(--fd);padding:14px 18px}
.btn:hover{translate:-3px -3px;box-shadow:3px 3px 0 var(--ac)}
.reg{position:absolute;right:14px;top:50px}`,
  html: `
<i class="ink c1"></i><i class="ink c2"></i><i class="ink c3"></i>
<h1>Print<br>it<br>loud</h1><h1 class="g" aria-hidden="true" data-bleed>Print<br>it<br>loud</h1>
<nav class="top"><b>Two Ink</b><a>Prints</a><a>Send a file</a><a>Paper</a></nav>
<p class="p">Posters, zines and cards in short runs. From 30 copies, ready in four days.</p><button class="btn">Get a price</button>
${svg(18, 18, '<path d="M9 0v18M0 9h18" stroke="var(--ink)"/><circle cx="9" cy="9" r="5" fill="none" stroke="var(--ink)"/>', 'class="reg"')}`,
  do: ['Everything is one of two inks set to multiply. Where they cross you get a third, darker tone for free.', 'The headline is printed twice, 4px and 3px out of register.', 'Use one flat circle, one halftone circle and one ragged band. Shapes are large and bleed off the page.', 'Small text and the button use the dark mix so they stay readable.'],
  no: 'No transparency other than multiply, no third ink, no thin lines.',
});

web({
  id: 'panels', n: 'Comic panels', fam: 'Print', is: 'Slanted gutters tell a product story in four frames',
  p: ['Black plate: f5f5f2 ffffff 111111 f3c623', 'Red plate: f7f1ea ffffff 1a1110 e6492d', 'Mint plate: eef4f0 ffffff 10201b 58c7a2', 'Night issue: 17181b 26282d f4f4f1 f3c623'],
  fd: 'Bangers|400', fb: 'Comic Neue|700', v: { r: '0px', bw: '3px', sh: 'none', sp: '8px' },
  css: `
font:700 13px/1.25 var(--fb)
;svg.p{position:absolute;inset:0}
.cap{position:absolute;background:var(--ac);color:var(--on);border:2.5px solid var(--ink);padding:5px 9px;line-height:1.2}
h1{position:absolute;left:30px;top:58px;font:400 55px/.88 var(--fd);letter-spacing:.01em;rotate:-3deg;width:270px}
.top{position:absolute;left:28px;top:17px;display:flex;gap:16px;z-index:1}.top b{font:400 19px/.9 var(--fd)}
.say{position:absolute;text-align:center}
.btn{position:absolute;right:30px;bottom:26px;font:400 25px/1 var(--fd);background:var(--ac);color:var(--on);border:3px solid var(--ink);padding:9px 18px 8px;letter-spacing:.02em}
.btn:hover{rotate:-2deg;scale:1.05}`,
  html: `
<svg class="p" width="600" height="390" viewBox="0 0 600 390" fill="var(--sf)" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round">
<defs><pattern id="cd" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.500" cy="3.500" r="1.900" fill="var(--ac)" stroke="none"/></pattern></defs>
<path d="M14 12h330l-34 202H14z"/><path d="M358 12h228v202H324z"/><path d="M14 228h184l26 150H14z"/><path d="M212 228h374v150H238z"/>
<path d="M358 12h228v202H324z" fill="url(#cd)"/>
<path d="M14 228h184l26 150H14z" fill="var(--ink)"/>
<g stroke="var(--sf)" stroke-width="2.500">${rep(18, i => { const [a, b] = polar(112, 312, 52, i * 20 + 4), [c, d] = polar(112, 312, 72 + (i % 3) * 9, i * 20 + 4); return `<path d="M${a} ${b}L${c} ${d}"/>`; })}</g>
<rect x="78" y="284" width="68" height="48" rx="3"/><path d="M78 287l34 27 34-27" fill="none"/>
<path d="M430 40h122a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-62l-26 22 5-22h-39a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z"/>
<circle cx="430" cy="196" r="46" fill="var(--sf)"/><path d="M414 186v9M440 186v9M412 212c12 8 24 6 32-4" fill="none"/>
<path d="M14 228h184l26 150H14z" fill="none"/><path d="M358 12h228v202H324z" fill="none"/>
<circle cx="292" cy="300" r="33"/><path d="M292 276v24l16 10" fill="none"/></svg>
<nav class="top"><b>Ping!</b><a>Plans</a><a>Sign in</a></nav>
<h1>Your inbox is not a villain</h1>
<div class="say" style="left:430px;top:58px;width:122px">41 new?<br>It is only 9am!</div>
<p class="cap" style="left:22px;bottom:18px">Meanwhile, one by one</p>
<p class="cap" style="left:346px;top:238px;width:222px">Ping sorts them while you have breakfast.</p>
<button class="btn">Try it tonight</button>`,
  do: ['Four frames with one slanted gutter in each row. The gutter is the page background, 12 to 14px wide.', 'Outlines are 3.5px everywhere: frames, bubbles, objects.', 'Captions are flat accent boxes tucked into frame corners. Speech goes in bubbles with a short tail.', 'One frame is solid black with radiating lines, to break the rhythm.'],
  no: 'No equal-size panels, no realistic drawing, no shading except dots.',
});

web({
  id: 'casefile', n: 'Case file', fam: 'Print', is: 'Manila folder with typed sheets, for case studies and reports',
  p: ['Manila: 4b4f4e e0c48d 231d12 a8281c', 'Green folder: 3a3d3c b5c7a4 18200f 18200f', 'Grey folder: 2a2c2f c3c5c4 16181a b0432a', 'Rose folder: 463c3e e3b8b0 2a1513 2a1513'],
  fd: 'Stardos Stencil|700', fb: 'Courier Prime|400;700|monospace', v: { r: '7px', bw: '1px', sh: '0 3px 8px rgb(0 0 0/.3)', sp: '10px' },
  css: `
font:400 13px/1.42 var(--fb)
;.tabs{position:absolute;left:26px;top:20px;display:flex;gap:4px}
.tabs a{height:40px;padding:9px 16px;background:color-mix(in srgb,var(--sf) 72%,#000);color:var(--ink);border-radius:var(--r) var(--r) 0 0;font-weight:700}
.tabs a:hover{translate:0 -3px}.tabs a.on{background:var(--sf)}
.folder{position:absolute;left:18px;right:18px;top:52px;bottom:-10px;background:var(--sf);border-radius:var(--r);color:var(--ink);box-shadow:var(--sh)}
.sheet{position:absolute;background:#f7f6f1;color:#1c1b18;box-shadow:0 1px 5px rgb(0 0 0/.3)}
.s1{left:26px;top:26px;width:330px;height:320px;padding:24px 24px;rotate:-1deg}
.s2{left:374px;top:46px;width:166px;height:132px;rotate:2.5deg;padding:15px 14px}
h1{font:700 25px/1.12 var(--fb);letter-spacing:-.04em;margin-bottom:12px}
.x{background:#1c1b18;color:#1c1b18}.x:hover{background:none}
.stamp{position:absolute;left:198px;top:206px;border:4px double var(--ac);color:var(--ac);font:700 25px/1 var(--fd);padding:8px 12px 6px;rotate:-11deg;mix-blend-mode:multiply}
.clip{position:absolute;left:52px;top:8px}
.s2 b{font-size:31px;letter-spacing:-.06em;display:block;line-height:1.1}
.btn{position:absolute;left:378px;top:230px;font-weight:700;border:2px solid var(--ink);padding:10px 14px}
.btn:hover{background:var(--ink);color:var(--sf)}`,
  html: `
<nav class="tabs"><a class="on">Case 07</a><a>All work</a><a>People</a><a>Hire us</a></nav>
<div class="folder"><article class="sheet s1"><h1>The checkout nobody finished</h1><p>Client: <span class="x">Northway</span>, homeware<br>Opened: 4 Feb. Closed: 29 Mar.</p><br><p>Two of three shoppers left at the address form. We watched forty of them, took out nine fields and wrote one honest line about delivery.</p></article>
<span class="stamp">SOLVED</span>
<aside class="sheet s2"><b>+31%</b>finished orders in the eight weeks after</aside>
<button class="btn">Read the full file</button>
${svg(22, 58, '<path d="M6 14v32a5 5 0 0 0 10 0V10a7 7 0 0 0-14 0v30" fill="none" stroke="#8d9292" stroke-width="2.500" stroke-linecap="round"/>', 'class="clip"')}</div>`,
  do: ['A folder fills the page. Tabs along its top edge are the navigation, the open one matching the folder colour.', 'White sheets sit on it at small angles, one large and one small, with a tight shadow.', 'Client names are blacked out until you hover them.', 'The outcome is a double-ruled stencil stamp in the accent, multiplied over the page.'],
  no: 'No photos, no coffee stains, no handwriting.',
});

web({
  id: 'airmail', n: 'Airmail', fam: 'Print', is: 'Striped envelope that holds a sign-up or contact form',
  p: ['Red and ink: d6d8d6 fbfbf8 1d2433 c93a31 2a3a5e', 'Green post: dcdcd2 fdfdf8 17261e 1f7a4f d99a2b', 'Mono post: cfd0cf fafafa 171717 171717 9a9c9b', 'Dusk: 3a3f4b f7f4ec 20222b e07a4a 3a3f4b'],
  fd: 'Zilla Slab|400;600;700|serif', v: { r: '6px', bw: '10px', sh: '0 8px 0 -3px rgb(0 0 0/.12)', sp: '10px' },
  css: `
.top{display:flex;gap:20px;padding:15px 28px;font-weight:600;font-size:14px}
.top b{font-size:18px;font-weight:700;margin-right:auto;line-height:1.1}
.env{position:absolute;left:28px;right:28px;top:52px;bottom:30px;border-radius:var(--r);padding:11px;background:repeating-linear-gradient(-55deg,var(--ac) 0 16px,var(--sf) 16px 28px,var(--ac2) 28px 44px,var(--sf) 44px 56px);box-shadow:var(--sh);color:var(--ink)}
.in{position:relative;height:100%;background:var(--sf);border-radius:2px;padding:24px 26px}
h1{font:700 39px/1 var(--fd);letter-spacing:-.025em;width:310px}
.in p{font-size:15px;width:264px;margin-top:10px;line-height:1.4}
.addr{position:absolute;left:236px;bottom:26px;width:262px}
.addr label{display:block;border-bottom:1.5px solid var(--ink);height:33px;display:flex;align-items:flex-end;padding-bottom:4px;font-size:15px;color:var(--mut)}
.addr button{margin-top:13px;background:var(--ac);color:var(--on);font-weight:700;font-size:15px;padding:9px 18px;border-radius:3px}
.addr button:hover{background:var(--ac2);color:var(--on2)}
.stamp{position:absolute;right:20px;top:20px;width:84px;height:100px;padding:8px;filter:drop-shadow(0 1px 1px rgb(0 0 0/.35));transition:rotate .25s}
.env:hover .stamp{rotate:4deg}
.stamp i{display:block;height:100%;background:radial-gradient(circle at 5px 5px,transparent 2.900px,var(--perf) 3.200px) -5px -5px/10px 10px;--perf:color-mix(in srgb,var(--sf) 90%,#777);margin:-5px;padding:9px}
.post{position:absolute;right:78px;top:56px;color:var(--mut)}`,
  html: `
<nav class="top"><b>Postscript</b><a>Letters</a><a>About</a><a>RSS</a></nav>
<section class="env"><div class="in"><h1>One good letter a month</h1><p>Notes on design, work and lunch. No tracking, no countdowns.</p>
<div class="stamp"><i>${svg(66, 82, '<rect width="66" height="82" fill="var(--ac2)"/><path d="M0 58l18-20 13 14 15-22 20 28v24H0z" fill="var(--ac)"/><circle cx="17" cy="19" r="8" fill="var(--sf)"/><text x="60" y="16" text-anchor="end" font-family="Zilla Slab" font-weight="700" font-size="14" fill="var(--sf)">1st</text>')}</i></div>
${svg(112, 66, '<g fill="none" stroke="currentColor" stroke-width="1.500"><circle cx="33" cy="33" r="30"/><circle cx="33" cy="33" r="20"/><path d="M62 18c10-6 16 6 26 0s16 6 24 0M64 29c10-6 16 6 24 0s16 6 24 0M64 40c10-6 16 6 24 0s16 6 24 0"/></g>', 'class="post"')}
<div class="addr"><label>Your name</label><label>Your email</label><button>Send me the next one</button></div></div></section>`,
  do: ['A 10px border of slanted stripes in two colours with white between. It belongs to the envelope and nothing else.', 'The form is the address block: bare lines, bottom right, no field boxes.', 'A perforated stamp and a round postmark sit top right, overlapping slightly.', 'Slab serif throughout, one family in three weights.'],
  no: 'No second bordered object, no icons in the form, no paper-plane graphic.',
});

web({
  id: 'indexcards', n: 'Index cards', fam: 'Print', is: 'Tabbed ruled cards for docs, FAQs and reference',
  p: ['Oak drawer: 5a4a3a fbfaf4 22201c c2402f', 'Steel drawer: 6b7276 fafbfa 1a1e20 c2402f', 'Pine drawer: 33473c f9faf3 18211b 18211b', 'White drawer: e4e5e3 ffffff 1c1d1c 2f7d5b'],
  fd: 'Cousine|400;700|monospace', v: { r: '5px', bw: '1px', sh: '0 -1px 3px rgb(0 0 0/.3)', sp: '21px' },
  css: `
font:400 13px/21px var(--fd)
;.top{display:flex;gap:20px;padding:13px 26px;color:var(--ib)}.top b{margin-right:auto;font-size:15px}
.find{position:absolute;right:26px;top:48px;width:188px;height:29px;border:1px solid var(--ib);border-radius:3px;padding:3px 10px;color:var(--mb)}
h1{position:absolute;left:26px;top:46px;font:700 25px/32px var(--fd);letter-spacing:-.06em}
.c{position:absolute;left:26px;right:26px;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh);transition:translate .22s}
.c>span{position:absolute;top:-22px;height:24px;padding:3px 14px 0;background:var(--sf);border-radius:6px 6px 0 0;font-weight:700;font-size:12px;line-height:19px;box-shadow:0 -1px 2px rgb(0 0 0/.22);clip-path:inset(-4px -4px 2px -4px)}
.c:hover:not(.front){translate:0 -8px}
.front{top:182px;height:230px;padding:9px 20px;background:linear-gradient(var(--ac) 0 0) 0 34px/100% 1.500px no-repeat,repeating-linear-gradient(transparent 0 20px,color-mix(in srgb,var(--ink) 20%,var(--sf)) 20px 21px) 0 35px,var(--sf)}
.front h2{font-weight:700;display:flex;justify-content:space-between;margin-bottom:7px}
.front p{width:470px}
.front a{text-decoration:underline;text-underline-offset:3px;font-weight:700}
.hole{position:absolute;left:50%;bottom:30px;width:19px;height:19px;border-radius:50%;background:var(--bg);box-shadow:inset 0 2px 3px rgb(0 0 0/.45)}`,
  html: `
<nav class="top"><b>Cardinal</b><a>Docs</a><a>API</a><a>Community</a></nav><h1>Look it up</h1><div class="find">Search 212 cards</div>
<div class="c" style="top:116px;height:200px"><span style="left:18px">Accounts</span></div><div class="c" style="top:138px;height:200px"><span style="left:136px">Billing</span></div><div class="c" style="top:160px;height:200px"><span style="left:246px">Exports</span></div>
<article class="c front"><span style="left:356px">Webhooks</span><h2>What happens if my server is down?<i style="font-style:normal">W-14</i></h2><p>We try again after 1, 5 and 30 minutes, then once an hour for a day. Nothing is lost: missed events wait in <a>Deliveries</a>.</p><p>See also <a>W-09 Signatures</a>, <a>W-21 Replays</a></p><i class="hole"></i></article>`,
  do: ['Cards overlap like a file drawer. Only the tabs of the cards behind show, each one step further right.', 'Text sits on 21px ruled lines, with one accent rule under the title.', 'Hovering a card behind lifts it 8px.', 'Every card has a short code in its top right corner that other cards link to.'],
  no: 'No icons on tabs, no rounded pill tabs, no shadows pointing down.',
});

web({
  id: 'greenbar', n: 'Green bar', fam: 'Print', is: 'Continuous computer paper for tables, reports and prices',
  p: ['Green bar: c9cbc7 fbfcf8 1b231d 1b231d b9dcc0', 'Blue bar: c8cbce fafbfc 161c22 161c22 bcd3e6', 'Buff bar: c9c4ba fdfbf5 251f16 a33a22 ecd9b4', 'Night run: 202422 2a302c e6eee8 9fe0b2 354039'],
  fd: 'Nanum Gothic Coding|400;700|monospace', v: { r: '0px', bw: '1px', sh: '0 2px 6px rgb(0 0 0/.2)', sp: '20px' },
  css: `
font:400 13.5px/20px var(--fd)
;.sheet{position:absolute;left:24px;right:24px;top:-4px;bottom:-4px;background:repeating-linear-gradient(transparent 0 40px,var(--ac2) 40px 80px) 34px 0/calc(100% - 68px) 100% no-repeat,var(--sf);color:var(--ink);box-shadow:var(--sh);padding:4px 48px}
.sheet::before,.sheet::after{content:"";position:absolute;top:0;bottom:0;width:34px;background:radial-gradient(circle,var(--bg) 4.500px,transparent 5px) 0 0/34px 20px;border:dashed color-mix(in srgb,var(--ink) 35%,transparent)}
.sheet::before{left:0;border-width:0 1px 0 0}.sheet::after{right:0;border-width:0 0 0 1px}
.r{display:grid;grid-template-columns:1fr 74px 92px 84px;height:20px;white-space:pre}
.r>:not(:first-child){text-align:right}
.b{font-weight:700}
h1{font:700 27px/40px var(--fd);letter-spacing:-.05em}
.top{display:flex;gap:22px;height:40px;align-items:center}.top b{margin-right:auto}
.r.k:hover{background:var(--ink);color:var(--sf)}
.go{display:flex;height:40px;align-items:center;gap:18px}
.go button{border:1px solid;padding:3px 14px;font-weight:700;background:var(--sf)}.go button:hover{background:var(--ink);color:var(--sf)}`,
  html: `
<div class="sheet"><nav class="top"><b>RUNSHEET</b><a>Features</a><a>Prices</a><a>Log in</a></nav>
<h1>Reports that print themselves</h1><p style="height:40px">Point it at your spreadsheet. Every Monday the numbers arrive, already added up.</p>
<div class="r b"><span>Region</span><span>Orders</span><span>Revenue</span><span>Change</span></div><div class="r"><span>${'-'.repeat(24)}</span><span>------</span><span>---------</span><span>------</span></div>
${each([['North', '1,204', '48,160.00', '+4.1%'], ['Coast', '988', '41,496.50', '+0.8%'], ['Midlands', '1,530', '59,670.25', '-2.6%'], ['Islands', '212', '9,116.00', '+12.0%'], ['Online', '3,871', '150,969.75', '+6.4%']], r => `<div class="r k">${each(r, c => `<span>${c}</span>`)}</div>`)}
<div class="r"><span></span><span>======</span><span>==========</span><span></span></div><div class="r b"><span>Total</span><span>7,805</span><span>309,412.50</span><span>+4.3%</span></div>
<div class="go" style="margin-top:20px"><button>Run one now</button><span>Page 1 of 1</span></div></div>`,
  do: ['The page is continuous paper: 40px tinted bands, sprocket holes every 20px down both edges, a dashed tear line beside them.', 'One mono face on a strict 20px line. Rules are typed with hyphens and equals signs.', 'Numbers align right in fixed columns. Hovering a row inverts it.', 'Headings take exactly two lines of the grid so the bands never drift.'],
  no: 'No table borders, no cards, no proportional type.',
});

web({
  id: 'stencil', n: 'Stencil crate', fam: 'Signs', is: 'Sprayed lettering and handling marks on flat board',
  p: ['Plywood: cfa974 dcbb8b 21170c 21170c', 'Olive case: 4d5238 5b6144 f0ecd8 f0ecd8', 'Concrete: a7a9a6 b7b9b6 171817 b5301c', 'White crate: ecece8 f8f8f5 1a1a18 cf4a1f'],
  fd: 'Big Shoulders Stencil|700;900', fb: 'Big Shoulders|600;800', v: { r: '0px', bw: '3px', sh: 'none', sp: '12px' },
  css: `
font:600 16px/1.25 var(--fb);background:linear-gradient(90deg,transparent 0 0),repeating-linear-gradient(transparent 0 95px,rgb(0 0 0/.22) 95px 97px,rgb(255 255 255/.14) 97px 98px),var(--bg)
;.batten{position:absolute;top:0;bottom:0;width:40px;background:var(--sf);box-shadow:0 0 0 1px rgb(0 0 0/.14),2px 0 4px rgb(0 0 0/.2);background-image:radial-gradient(circle,rgb(0 0 0/.55) 2.500px,transparent 3px);background-size:40px 48px;background-position:0 0}
.top{position:absolute;left:64px;right:64px;top:18px;display:flex;gap:20px;font-weight:800;font-size:17px}
.top b{margin-right:auto;font:900 21px/1 var(--fd)}
h1{position:absolute;left:64px;top:66px;font:900 80px/.86 var(--fd);width:330px;letter-spacing:.01em;text-transform:uppercase}
.p{position:absolute;left:64px;top:290px;width:230px;font-size:17px;line-height:1.2}
.marks{position:absolute;right:64px;top:70px;display:grid;gap:10px;width:96px}
.marks div{border:3px solid;height:74px;display:grid;place-items:center}
.btn{position:absolute;right:64px;bottom:28px;background:var(--ac);color:var(--on);font:900 25px/1 var(--fd);padding:12px 18px 11px;text-transform:uppercase}
.btn:hover{outline:3px solid var(--ac);outline-offset:4px}`,
  html: `
<i class="batten" style="left:0"></i><i class="batten" style="right:0"></i>
<nav class="top"><b>BOX NO. 9</b><a>What fits</a><a>Prices</a><a>Track</a></nav>
<h1>Pack it once</h1><p class="p">We drop off a box, you fill it, we keep it dry until you want it back.</p>
<div class="marks"><div>${svg(52, 48, '<path d="M14 40V20H6L18 4l12 16h-8v20zM36 40V20h-6L41 4l11 16h-7v20zM4 44h48v4H4z" fill="currentColor"/>')}</div><div>${svg(40, 52, '<path d="M6 2h28l-3 20c-1 6-5 8-8 9v13h9v6H8v-6h9V31c-3-1-7-3-8-9zM22 3l-4 9 5 4-4 7" fill="currentColor" stroke="var(--bg)" stroke-width="1.500"/>')}</div></div>
<button class="btn">Order a box</button>`,
  do: ['Stencil lettering at 80px with real bridges in the letters. It is the only display type.', 'Handling marks (this way up, fragile) are solid shapes in 3px square frames.', 'Two battens with evenly spaced nail heads frame the page left and right.', 'Buttons are sprayed solid blocks. Hover adds an outline 4px out.'],
  no: 'No distressed texture overlay, no wood-grain image, no small caps labels.',
});
}

/* Websites: health, learning and everyday pages */
{
web({
  id: 'sleepsteps', n: 'Sleep steps', fam: 'Everyday', is: 'A night drawn as one stepped line with weight',
  p: ['Dusk: 03060f 131c2b e9eaef c2cffc d6a26a', 'Ember: 2f2d2d 403e3e eee9e7 d6826c 8fa8b3', 'Fog green: 0a0c0b 383a39 e8ebe9 76b49e cda363', 'Light: f4e2d6 ffffff 1a1b1f 4456a8 9a5512'],
  fd: 'Quicksand|400;500;600;700', v: { r: '7px', rb: '99px', bw: '14px', sh: 'none', sp: '12px' },
  css: `
.t{position:absolute;left:28px;right:28px;top:22px;display:flex;justify-content:space-between;color:var(--mut);font-weight:500}.t b{color:var(--ink);font-weight:700;font-size:15px}
h1{position:absolute;left:28px;top:62px;font:500 45px/1 var(--fd);letter-spacing:-.055em}h1 span{color:var(--mut)}
.s1{position:absolute;right:28px;top:66px;width:206px;font-size:14px;line-height:1.45;font-weight:500}
svg.h{position:absolute;left:0;top:140px}.h text{font:600 12.5px/1 var(--fd);fill:var(--mut)}
.f{position:absolute;left:92px;right:28px;bottom:20px;display:flex;justify-content:space-between;color:var(--mut);font-weight:500;font-size:12.5px}`,
  html: (() => { const S = [[0, 0, 12], [2, 12, 62], [3, 62, 118], [2, 118, 150], [1, 150, 178], [2, 178, 232], [3, 232, 262], [2, 262, 300], [1, 300, 348], [0, 348, 356], [2, 356, 402], [1, 402, 460], [0, 460, 480]]; const Y = l => 22 + l * 46; const W = [10, 14, 14, 20]; return `
<header class="t"><b>Lull</b><span>Friday into Saturday</span></header><h1>7 h 12<span> min</span></h1><p class="s1">Good depth early. You woke once at 4:50, most likely the radiator.</p>
${svg(600, 200, `${each(['Awake', 'Dreaming', 'Light', 'Deep'], (n) => `<text x="28" y="${Y(['Awake', 'Dreaming', 'Light', 'Deep'].indexOf(n)) + 4}">${n}</text>`)}<g transform="translate(92 0)">${S.slice(1).map(([l, a], i) => `<path d="M${a} ${Y(S[i][0])}V${Y(l)}" stroke="var(--ln)" stroke-width="3"/>`).join('')}${S.map(([l, a, b]) => `<rect x="${a}" y="${Y(l) - W[l] / 2}" width="${b - a}" height="${W[l]}" rx="5" fill="var(--${l === 3 ? 'ac' : l === 0 ? 'ac2' : l === 1 ? 'ink' : 'mut'})"/>`).join('')}</g>`, 'class="h"')}
<p class="f"><span>11 pm</span><span>1</span><span>3</span><span>5</span><span>7 am</span></p>`; })(),
  do: ['Stages are bars on four levels joined by 3px risers. Deep sleep is thicker as well as lower.', 'Accent is deep sleep, second accent is being awake, the rest are greys.', 'One sentence tells you what the chart means.'],
  no: 'No score ring, no moon, no stars.',
});

web({
  id: 'zoneweeks', n: 'Training weeks', fam: 'Everyday', is: 'Sixteen weeks of effort as stacked blocks',
  p: ['River: 333638 15181a e7ebee 5db0d8 c2a878', 'Rust: 2f2e2c 3f3e3d ece8e2 ed8550 8a9ba3', 'Lime grey: 3e3f3a 4e4f4a ebece3 cfd897 c37f58', 'Light: dfe1e0 ffffff 1b1a19 b0421a 4c616b'],
  fd: 'Saira Semi Condensed|400;500;600;700', v: { r: '0px', rb: '0px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
h1{position:absolute;left:28px;top:20px;font:600 42px/.95 var(--fd);letter-spacing:-.04em}
.w{position:absolute;right:28px;top:24px;text-align:right;font-size:15px;color:var(--mut);line-height:1.35}.w b{display:block;color:var(--ink);font-weight:600;font-size:17px}
.c{position:absolute;left:28px;right:28px;top:120px;height:186px;display:flex;align-items:flex-end;gap:6px}
.c div{flex:1;display:flex;flex-direction:column;gap:3px;position:relative;padding-bottom:22px;transition:opacity .2s}.c:hover div{opacity:.5}.c div:hover{opacity:1!important}
.c i{display:block;height:calc(var(--h)*1px)}.c .e{background:var(--ln)}.c .m{background:var(--mut)}.c .h{background:var(--ac)}.c span{position:absolute;bottom:0;left:0;right:0;text-align:center;font-size:13px;color:var(--mut);font-weight:500}
.c .now span{background:var(--ink);color:var(--bg)}.c .f i{background:var(--ln);opacity:.55}.c .f i.h{background:var(--ac);opacity:.45}
.b{position:absolute;left:28px;right:28px;bottom:18px;height:46px;background:var(--sf);display:flex;align-items:center;font-size:16px;font-weight:500;padding-left:15px;gap:9px}.b span{color:var(--mut)}.b button{margin-left:auto;height:46px;padding:0 20px;background:var(--ac);color:var(--on);font-weight:700;font-size:16px}.b button:hover{filter:brightness(1.1)}`,
  html: `
<h1>Ten weeks<br>to the start line</h1><p class="w"><b>Week 6, building</b>5 h 40 planned</p>
<section class="c">${[[52, 10, 6], [58, 14, 8], [62, 18, 10], [40, 10, 4], [66, 20, 14], [70, 24, 16], [74, 24, 20], [44, 12, 6], [76, 28, 22], [80, 30, 24], [84, 30, 28], [48, 14, 8], [82, 30, 32], [66, 22, 26], [44, 12, 16], [20, 6, 34]].map(([e, m, h], i) => `<div class="${i === 5 ? 'now' : ''} ${i > 5 ? 'f' : ''}"><i class="h" style="--h:${h}"></i><i class="m" style="--h:${m}"></i><i class="e" style="--h:${e}"></i><span>${i + 1}</span></div>`).join('')}</section>
<footer class="b">Today, easy 8 km<span>keep it slow enough to talk</span><button>Start</button></footer>`,
  do: ['Each week is three stacked blocks: easy at the bottom, hard at the top in the accent.', 'Weeks still to come are faded. This week has an inverted label.', 'Today is a full-width bar with the button built into its end.'],
  no: 'No rings, no gradients, no athlete photo.',
});

web({
  id: 'yeardots', n: 'Year of dots', fam: 'Everyday', is: 'A habit tracker with every day of the year in view',
  p: ['Mint: 2b2f2d 3c3f3d e8ece9 70c392', 'Amber: 0c0b08 3a3936 edeae0 efcb8f', 'Rose: 070607 1d1b1c efe9ea dc8792', 'Light: c9cdce f3f5f5 1a1d1b 27754a'],
  fd: 'Varela Round|400', fb: 'Varela Round|400', v: { r: '50%', rb: '99px', bw: '0px', sh: 'none', sp: '5px' },
  css: `
.l{position:absolute;left:28px;top:24px;bottom:24px;width:150px;display:flex;flex-direction:column}h1{font:400 33px/1.05 var(--fd);letter-spacing:-.055em}.l p{color:var(--mut);margin-top:auto;font-size:13.5px}.l p b{display:block;font:400 58px/.95 var(--fd);letter-spacing:-.07em;color:var(--at)}
.l button{margin-top:16px;height:46px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-size:15px;text-align:center}.l button:hover{filter:brightness(1.08)}
.g{position:absolute;right:26px;top:24px;display:grid;grid-template-columns:repeat(12,26px);gap:0 5px;text-align:center;color:var(--mut);font-size:11.5px}.g div{display:grid;justify-items:center;gap:0;align-content:start}
.g i{width:9px;height:10.3px;background:radial-gradient(circle,var(--c) var(--r1),transparent calc(var(--r1) + .5px));--c:var(--ln);--r1:1.5px;scale:1;transition:scale .15s}.g i.y{--c:var(--ac);--r1:4px}.g i.t{--c:var(--ink);--r1:4px}.g i:hover{scale:1.7}.g span{margin-bottom:5px}`,
  html: (() => { const r = rnd(12); const D = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; return `
<section class="l"><h1>Read before bed</h1><p><b>23</b>nights in a row</p><button>Done tonight</button></section>
<section class="g">${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, k) => `<div><span>${m}</span>${rep(D[k], d => { const n = k < 9 || (k === 9 && d < 26), t = k === 9 && d === 26, s = k === 9 && d > 2; return `<i class="${t ? 't' : n && (s || r() < .35 + k * .055) ? 'y' : ''}"></i>`; })}</div>`).join('')}</section>`; })(),
  do: ['365 dots in twelve columns. Done is 8px, missed is 3px, so gaps stay quiet.', 'Today is the only dot in the text colour.', 'A rounded typeface echoes the dots.'],
  no: 'No flames, no badges, no green squares.',
});

web({
  id: 'cooktracks', n: 'Cooking tracks', fam: 'Everyday', is: 'A recipe laid out as overlapping lanes of time',
  p: ['Sea: 183238 284349 e8ecec 6fb0b0 d3a35c', 'Paprika: 403e3c 504e4c eee8df d9794f a8a872', 'Fig: 373437 191619 eee8ed cb8ebb a3a77a', 'Light: ffffff ebecec 1c1a18 b0401a 5f6321'],
  fd: 'Vollkorn|400;500;600|serif', fb: 'Commissioner|400;500;600', v: { r: '99px', rb: '99px', bw: '0px', sh: 'none', sp: '8px' },
  css: `
h1{position:absolute;left:28px;top:18px;font:500 36px/1.05 var(--fd);letter-spacing:-.025em}
.in{position:absolute;right:28px;top:26px;width:210px;font-size:13px;color:var(--mut);line-height:1.5;text-align:right}.in button{color:var(--at);font-weight:600}
.g{position:absolute;left:0;right:0;top:112px;bottom:0;background:repeating-linear-gradient(90deg,var(--ln) 0 1px,transparent 1px 91px) 28px 26px no-repeat}
.g .x{position:absolute;left:28px;top:0;font-size:12px;color:var(--mut)}.g .x span{position:absolute;left:calc(var(--i)*91px + 5px);white-space:nowrap}
.k{position:absolute;left:calc(28px + var(--a)*9.1px);width:calc(var(--l)*9.1px - 3px);top:calc(34px + var(--r1)*47px);height:38px;border-radius:var(--r);background:var(--sf);display:flex;align-items:center;padding:0 15px;font-weight:500;font-size:13px;white-space:nowrap;color:var(--ink)}
.k span{font-weight:400;color:var(--mut);margin-left:8px}.k.h{background:var(--ac);color:var(--on)}.k.h span{color:var(--on)}.k.w{background:repeating-linear-gradient(90deg,var(--ln) 0 4px,transparent 4px 9px)}.k.w b{background:var(--bg);font-weight:500;padding:1px 8px;border-radius:9px}.k.s2{background:var(--ac2);color:var(--on2)}.k.s2 span{color:var(--on2)}.k:hover{filter:brightness(1.1)}
.now{position:absolute;left:246px;top:20px;bottom:0;width:2px;background:var(--ink)}`,
  html: `
<h1>Braised beans,<br>charred lemon</h1><p class="in">Beans, 2 onions, 6 garlic, 1 lemon, stock, parsley. Serves four. <button>Serve six</button></p>
<section class="g"><i class="now"></i><p class="x">${each([0, 10, 20, 30, 40, 50], (m) => `<span style="--i:${m / 10}">${m ? m + ' min' : 'Start'}</span>`)}</p>
<div class="k h" style="--r1:0;--a:0;--l:14">Soften onions</div><div class="k h" style="--r1:0;--a:14;--l:34">Simmer beans in stock<span>lid on</span></div><div class="k" style="--r1:0;--a:48;--l:12">Rest</div>
<div class="k" style="--r1:1;--a:0;--l:20">Slice six garlic</div><div class="k w" style="--r1:1;--a:20;--l:16"><b>Sit down</b></div><div class="k" style="--r1:1;--a:36;--l:22">Chop parsley, stems too</div>
<div class="k s2" style="--r1:2;--a:26;--l:18">Char the lemon<span>high</span></div><div class="k" style="--r1:3;--a:0;--l:11">Oven 200</div><div class="k h" style="--r1:3;--a:11;--l:33">Toast the bread in slow heat</div><div class="k" style="--r1:4;--a:48;--l:12">Lay table</div></section>`,
  do: ['Steps are pills on a time axis, 9px to the minute, so you see what overlaps.', 'Anything hot is accent. Free time is a row of ticks labelled “Sit down”.', 'A 2px line shows where you are now.'],
  no: 'No numbered steps, no food photo, no story before the recipe.',
});

web({
  id: 'lessonpath', n: 'Lesson path', fam: 'Everyday', is: 'A course as one thick bending road with shaped stops',
  p: ['Marigold: 353534 171716 edece6 dda14b 7fa3b8', 'Fern: 050705 1a1d1a e9ede7 83c06d d09566', 'Periwinkle: 0b0b0e 39393d ebebf0 c6cdfe d5a56a', 'Light: f4f4f2 dcdedc 1b1b1a 925805 2b5f7c'],
  fd: 'Fredoka|400;500;600', v: { r: '18px', rb: '14px', bw: '26px', sh: 'none', sp: '10px' },
  css: `
svg{position:absolute;inset:0}
.t{position:absolute;left:28px;top:22px;width:190px}h1{font:500 32px/1 var(--fd);letter-spacing:-.03em}.t p{color:var(--mut);margin-top:8px;font-size:14.5px;line-height:1.35}
.c{position:absolute;left:28px;bottom:26px;width:208px;background:var(--sf);border-radius:var(--r);padding:16px 18px}.c b{font-weight:500;font-size:17px}.c p{color:var(--mut);font-size:14px;margin:1px 0 12px}.c button{width:100%;height:42px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;font-size:15px;text-align:center}.c button:hover{filter:brightness(1.07)}
svg text{font:500 14px/1 var(--fd);fill:var(--mut)}svg g:hover{filter:brightness(1.12)}`,
  html: `
${svg(600, 390, `<path d="M640 46H330a48 48 0 0 0 0 96h170a50 50 0 0 1 0 100H350a47 47 0 0 0 0 94h290" fill="none" stroke="var(--sf)" stroke-width="26"/><path d="M640 46H330a48 48 0 0 0 0 96h170a50 50 0 0 1 50 50" fill="none" stroke="var(--ac)" stroke-width="26"/>
<g><circle cx="470" cy="46" r="24" fill="var(--ink)"/><path d="M460 46l7 7 13-14" fill="none" stroke="var(--bg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="506" y="82">Say hello</text>
<g><rect x="260" y="72" width="44" height="44" rx="12" fill="var(--ink)"/><path d="M272 94l7 7 13-14" fill="none" stroke="var(--bg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="318" y="99">Count to ten</text>
<g><path d="M420 112l28 48h-56z" fill="var(--ink)" stroke="var(--ink)" stroke-width="8" stroke-linejoin="round"/><path d="M411 146l7 7 13-14" fill="none" stroke="var(--bg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="452" y="176">Food</text>
<g><circle cx="550" cy="192" r="31" fill="var(--bg)" stroke="var(--ac)" stroke-width="8"/><circle cx="550" cy="192" r="11" fill="var(--ac)"/></g>
<g><path d="M420 212l30 30-30 30-30-30z" fill="var(--ln)" stroke="var(--ln)" stroke-width="6" stroke-linejoin="round"/></g><text x="396" y="296">Asking the way</text>
<g><path d="M480 306l24 0 14 24-14 24h-24l-14-24z" fill="var(--ac2)" stroke="var(--ac2)" stroke-width="6" stroke-linejoin="round"/></g><text x="456" y="379">A short film</text>`)}
<header class="t"><h1>Portuguese, slowly</h1><p>Ten minutes a day. Skip whatever you know.</p></header><section class="c"><b>In a café</b><p>Six phrases, two you’ve met</p><button>Carry on</button></section>`,
  do: ['The road is one 26px line with wide bends. Finished road is accent.', 'Each kind of lesson has its own shape: circle to speak, square to count, triangle for words.', 'Only the current stop is hollow.'],
  no: 'No mascot, no lives, no crowns.',
});

web({
  id: 'recallfan', n: 'Recall fan', fam: 'Everyday', is: 'Flash cards fanned behind one big question',
  p: ['Lilac: 212023 eae9ed 1d1c1f a698d6', 'Clay: 22201d ece9e5 1f1c1a fdc2a7', 'Teal: 050707 191d1d e7ecec 68aba8', 'Light: f7e1d9 ffffff 1c1b1a ad471d'],
  fd: 'Hedvig Letters Serif|400|serif', fb: 'Afacad|400;500;600', v: { r: '16px', rb: '12px', bw: '1px', sh: '0 2px 10px rgb(0 0 0/.22)', sp: '4px' },
  css: `
.k{position:absolute;left:150px;top:36px;width:300px;height:230px;border-radius:var(--r);background:var(--sf);box-shadow:var(--sh),inset 0 0 0 1px var(--ln);transition:rotate .4s;transform-origin:50% 130%}
.k:nth-child(1){rotate:-14deg}.k:nth-child(2){rotate:-7deg}.k:nth-child(3){rotate:7deg}&:hover .k:nth-child(1){rotate:-18deg}&:hover .k:nth-child(2){rotate:-9deg}&:hover .k:nth-child(3){rotate:9deg}
.q{color:var(--ink);padding:26px 28px;display:flex;flex-direction:column;box-shadow:0 14px 34px rgb(0 0 0/.35),inset 0 0 0 1px var(--ln)}.q h1{font:400 33px/1.12 var(--fd);letter-spacing:-.03em;margin:auto 0}.q p{color:var(--mut);font-size:15.5px;display:flex;justify-content:space-between}
.a{position:absolute;left:0;right:0;bottom:0;height:86px;display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:4px}.a button{background:var(--sf);color:var(--ink);font-weight:600;font-size:17px;text-align:center;line-height:1.2;transition:.2s}.a span{display:block;font-weight:400;font-size:14.5px;color:var(--mut)}.a button:nth-child(2){background:var(--ac);color:var(--on)}.a button:nth-child(2) span{color:var(--on)}.a button:hover{filter:brightness(1.12)}
.n{position:absolute;top:22px;font-size:15.5px;color:var(--mb)}.n b{font-weight:600;color:var(--ib)}`,
  html: `<div class="k"></div><div class="k"></div><div class="k"></div><section class="k q"><p>Biology<span>14 left</span></p><h1>What does the inner ear do besides hearing?</h1><p>Tap to turn it over</p></section>
<b class="n" style="left:26px"><b>Recalled</b></b><p class="n" style="right:26px">6 min today</p>
<nav class="a"><button>No idea<span>again in a minute</span></button><button>Got it, slowly<span>again on Tuesday</span></button><button>Easy<span>again in March</span></button></nav>`,
  do: ['Cards fan from a point below the page at 7 degree steps, and spread on hover.', 'Three answers fill the foot of the page edge to edge. The middle one is widest.', 'Each answer says when the card will come back.'],
  no: 'No card flip gimmick on load, no smiley faces.',
});

web({
  id: 'answerline', n: 'Answer line', fam: 'Everyday', is: 'A form that asks one thing along a single line',
  p: ['Seafoam: 353a3a 444a4a eef3f2 8fd0bd', 'Apricot: 0b0a0a 211f1e f2eeeb eda874', 'Iris: 24252b 34353d edeef4 a7aee8', 'Light: ffffff e7ebea 1a1e1d 17705c'],
  fd: 'Livvic|400;500;600', v: { r: '99px', rb: '99px', bw: '3px', sh: 'none', sp: '10px' },
  css: `
h1{position:absolute;left:70px;right:70px;top:52px;text-align:center;font:500 38px/1.12 var(--fd);letter-spacing:-.025em}.p{position:absolute;left:0;right:0;top:149px;text-align:center;color:var(--mb);font-size:15px}
.l{position:absolute;left:0;right:0;top:258px;height:3px;background:var(--ln)}.k{position:absolute;top:0;left:calc(var(--x)*1px);width:calc(var(--w)*1px);cursor:pointer;color:var(--mb);font-size:14.5px;text-align:center}
.k i{display:block;height:15px;margin-top:-6px;border:solid var(--ln);border-width:0 2px}.k span{position:absolute;left:-20px;right:-20px;top:-34px;white-space:nowrap}.k.d span{top:22px}.k:hover{color:var(--ib)}.k:hover i{border-color:var(--ib)}
.k.o{color:var(--ib);font-weight:600;font-size:18px}.k.o i{height:27px;margin-top:-12px;background:var(--ac);border:0;border-radius:99px}.k.o span{top:26px}.k.h i{border-style:dotted;border-width:0 0 3px;height:10px;border-color:var(--mb)}
.e{position:absolute;top:237px;height:46px;background:var(--bg);font-weight:600;font-size:15px;color:var(--mb)}.e.b{left:0;padding:0 16px 0 24px}.e.b:hover{color:var(--ib)}.e.n{right:0;padding:0 24px 0 28px;background:var(--ib);color:var(--bg);clip-path:polygon(0 50%,16px 0,100% 0,100% 100%,16px 100%)}.e.n:hover{background:var(--ac);color:var(--on)}
.s2{position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:14px;color:var(--mb)}.s2 a{color:var(--ib);border-bottom:1px solid}`,
  html: `
<h1>How long has your knee been sore?</h1><p class="p">A rough guess is fine. The nurse can change it.</p>
<div class="l">${each([[92, 52, 'A few days', ''], [150, 128, 'Two or three weeks', 'o'], [284, 92, 'A month or more', ''], [388, 66, 'It comes and goes', 'd h'], [470, 28, 'Not sure', '']], ([x, w, t, c]) => `<a class="k ${c}" style="--x:${x};--w:${w}"><i></i><span>${t}</span></a>`)}</div>
<button class="e b">Back</button><button class="e n">Next</button><p class="s2">Question 3 of 7. <a>Skip this one</a></p>`,
  do: ['Answers are stretches of one line, longer for longer times, so the scale explains itself.', 'The chosen stretch swells into a 27px accent capsule with its label in bold.', 'Back and Next are the two ends of the same line. Next is cut to a point where the line meets it.'],
  no: 'No radio buttons, no stacked answer cards, no progress bar.',
});

web({
  id: 'halfdoor', n: 'Half door', fam: 'Everyday', is: 'A sign-in page with a woven pattern as the other half',
  p: ['Reed: 1e3329 2e4439 eaece5 98ae6e c98e5b', 'Weave: 0b0b0b 393939 ebe9e4 d28158 6f8fa3', 'Berry: 070608 1c1b1d ece9ed d38bb0 7b9a98', 'Light: dfe1e0 ffffff 1b1b1b b2481c 2f5f7c'],
  fd: 'Readex Pro|300;400;500;600', v: { r: '0px', rb: '8px', bw: '1.5px', sh: 'none', sp: '12px' },
  css: `
.w{position:absolute;left:0;top:0;width:276px;height:390px;background:var(--sf)}
.f{position:absolute;left:324px;right:48px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
h1{font:400 31px/1.05 var(--fd);letter-spacing:-.05em;margin-bottom:22px}
.f label{display:block;color:var(--mut);font-size:12.5px;margin-bottom:14px}.f label span{display:flex;justify-content:space-between;height:31px;align-items:center;border-bottom:1.5px solid var(--mut);color:var(--ink);font-size:15px}.f label.on span{border-color:var(--ac)}.f label i{width:7px;height:7px;border-radius:50%;background:var(--ink);display:inline-block;margin-right:5px}
.f>button{height:44px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:500;font-size:14.5px;text-align:center;margin-top:6px}.f>button:hover{filter:brightness(1.1)}.f>button+button{background:none;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ln);margin-top:10px}
.f p{color:var(--mut);font-size:13px;margin-top:16px}.f p a{color:var(--ink);border-bottom:1px solid var(--mut)}`,
  html: `
<div class="w">${svg(276, 390, `${rep(9, r => rep(6, c => { const x = c * 46, y = r * 46 - 12, v = (r + c) % 2; const col = (r * 2 + c) % 7 === 0 ? 'ac' : (r + c * 3) % 5 === 0 ? 'ac2' : 'ln'; return v ? `<path d="M${x + 5} ${y - 3}h36v52h-36z" fill="var(--${col})"/>` : `<path d="M${x - 3} ${y + 5}h52v36h-52z" fill="var(--${col === 'ln' ? 'mut' : col})" opacity="${col === 'ln' ? .35 : 1}"/>`; }))}`)}</div>
<section class="f"><h1>Come on in</h1><label class="on">Email<span>ines@fieldwork.co</span></label><label>Password<span><b>${rep(9, () => '<i></i>')}</b><a>Show</a></span></label><button>Sign in</button><button>Use a passkey</button><p>New here? <a>Make an account</a></p></section>`,
  do: ['Half the page is a basket weave built from two rectangles. No logo on top of it.', 'Fields are single underlines at 1.5px. The active one uses the accent.', 'Password dots are drawn as 7px circles.'],
  no: 'No floating card on a gradient, no row of social buttons.',
});

web({
  id: 'iconfirst', n: 'Icon first', fam: 'Everyday', is: 'An app page that opens with its icon at poster size',
  p: ['Tangerine: 3e3e3f 4e4e4f ecebe9 eb8747 86a0b3', 'Pool: 090c0d 363a3c e7ebed 49b4cf d9aa62', 'Moss: 2d2e2b 3e3f3c ebece5 cad9a2 c97f58', 'Light: c9cdce f3f5f5 1b1b1c b9501a 2f5c78'],
  fd: 'Baloo 2|500;600;700', fb: 'Sofia Sans|400;500;600', v: { r: '58px', rb: '99px', bw: '0px', sh: '0 26px 50px rgb(0 0 0/.35)', sp: '14px' },
  css: `
.i{position:absolute;left:40px;top:70px;width:250px;height:250px;border-radius:var(--r);background:var(--sf);box-shadow:var(--sh);overflow:hidden;transition:rotate .4s}.i:hover{rotate:-4deg}
.t{position:absolute;left:336px;right:32px;top:66px}h1{font:600 49px/.9 var(--fd);letter-spacing:-.045em}.t p{font-size:16px;line-height:1.4;color:var(--mut);margin:12px 0 20px}
.t button{height:48px;padding:0 24px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;font-size:16px}.t button:hover{filter:brightness(1.08)}.t span{display:block;color:var(--mut);margin-top:12px;font-size:14.5px}
.n{position:absolute;left:40px;right:32px;top:22px;display:flex;justify-content:space-between;font-size:15px;color:var(--mut)}.n b{font:600 19px/1 var(--fd);color:var(--ink)}
.f{position:absolute;left:336px;right:32px;bottom:26px;display:flex;justify-content:space-between;font-size:14.5px;color:var(--mut);border-top:1px solid var(--ln);padding-top:12px}`,
  html: `
<header class="n"><b>Drizzle</b><span>Made by two people in Cork</span></header>
<div class="i">${svg(250, 250, '<path d="M46 148a79 79 0 0 1 158 0z" fill="var(--ac)"/><path d="M125 148v40a20 20 0 0 0 40 0" fill="none" stroke="var(--ink)" stroke-width="13" stroke-linecap="round"/><path d="M125 69v-12" stroke="var(--ink)" stroke-width="13" stroke-linecap="round"/><path d="M99 148a26 79 0 0 1 52 0z" fill="var(--ac2)"/>')}</div>
<section class="t"><h1>Will I get wet?</h1><p>One answer for the walk you’re about to take. Yes, no, or wait six minutes.</p><button>Get it free</button></section>
<footer class="f"><span>Mac</span><span>Windows</span><span>Linux</span></footer>`,
  do: ['The app icon is 250px and carries the page. It is drawn from three shapes.', 'The icon tilts 4 degrees when you point at it.', 'The headline is the question people ask, and the text is the answer.'],
  no: 'No phone frame, no store badges, no floating screenshots.',
});

web({
  id: 'lostpage', n: 'Lost page', fam: 'Everyday', is: 'A not-found page where the zero is a search field',
  p: ['Sky: 03060f 131c2b e8eaed 71afea', 'Rust: 2e2e2e 3e3e3e ebeae7 fdc2a7', 'Moss: 0a0c0a 383a38 e9ebe7 8fb580', 'Light: ffffff ebecec 1a1a1a b4471b'],
  fd: 'Hind|400;500;600', v: { r: '99px', rb: '99px', bw: '34px', sh: 'none', sp: '10px' },
  css: `
svg.x{position:absolute;left:0;top:52px}
.z{position:absolute;left:183px;top:138px;width:234px;height:50px;border-radius:var(--r);background:var(--bg);display:flex;align-items:center;padding:3px 8px 0 20px;font-size:17px}.z i{width:2px;height:22px;background:var(--ac);margin:-3px 0 0 2px}.z button{margin:-3px 0 0 auto;width:36px;height:36px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center}.z button:hover{background:var(--ac);color:var(--on)}
.b{position:absolute;left:32px;right:32px;bottom:24px;display:grid;grid-template-columns:1.5fr 1fr;gap:20px;align-items:end}h1{font:600 25px/1.15 var(--fb);letter-spacing:-.035em}.b p{color:var(--mut);font-size:15px;line-height:1.4}.b a{color:var(--ink);border-bottom:2px solid var(--ac);font-weight:500}
.t{position:absolute;left:32px;right:32px;top:18px;display:flex;justify-content:space-between;font-size:14.5px;color:var(--mut)}.t b{color:var(--ink);font-weight:600}`,
  html: `
<header class="t"><b>Fernhill Library</b><a>Home</a></header>
${svg(600, 222, '<g fill="var(--sf)"><path d="M108 0h42v128h26v40h-26v42h-42v-42H16v-40zM108 62L66 128h42zM518 0h42v128h26v40h-26v42h-42v-42h-92v-40zM518 62l-42 66h42z"/></g><rect x="166" y="0" width="268" height="222" rx="111" fill="var(--ac)"/>', 'class="x"')}
<div class="z">opening ho<i></i><button>${ic('M7 2.5a4.5 4.5 0 1 0 .1 0M10.5 10.5L14 14', 18, 1.8)}</button></div>
<footer class="b"><h1>That page has moved, or never was</h1><p>Try <a>opening hours</a>, <a>renew a book</a> or <a>ask a person</a>.</p></footer>`,
  do: ['The digits fill the width. The zero is a solid pill with a working search field inside.', 'The fours are quiet surface colour, so the eye goes to the field.', 'Three likely pages are written as a sentence.'],
  no: 'No joke illustration, no “oops”, no single “go home” button.',
});
}

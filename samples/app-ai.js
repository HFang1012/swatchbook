/* Desktop apps: working with AI */
{
app({
  id: 'deskchat', n: 'Desk chat', fam: 'AI', is: 'A calm assistant window with a raised page for the conversation',
  p: ['Clay and sky: 1f1e1d 2b2a28 f0ece4 d97e5c 82aed4', 'Moss: 1d1f1c 292b27 ebeee7 9db77a cf9a62', 'Slate: 1c1e21 282b2f e9ebee 86a9d6 d59b6c', 'Light: f1efea ffffff 1f1e1d b04a22 2d6390'],
  fd: 'Newsreader|400;500|serif', fb: 'Geist|400;500;600', v: { r: '14px', rb: '9px', bw: '1px', sh: '0 1px 0 rgb(255 255 255/.04) inset', sp: '8px' },
  css: `
.l{position:absolute;left:0;top:0;bottom:0;width:152px;padding:14px 10px;display:flex;flex-direction:column}.l .wc{margin:0 0 20px 6px;color:var(--mut)}.l a{padding:6px 8px;border-radius:7px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:.15s}.l a:hover{color:var(--ink)}.l a.on{color:var(--ink);background:var(--sf)}.l p{color:var(--mut);font-size:12px;margin:14px 8px 4px}.l .n{color:var(--ink);font-weight:500}.l .u{margin-top:auto;display:flex;align-items:center;gap:8px}.l .u::before{content:"N";width:22px;height:22px;border-radius:50%;background:var(--ac2);color:var(--on2);font-weight:600;font-size:12px;line-height:22px;text-align:center}
.m{position:absolute;left:152px;right:8px;top:8px;bottom:8px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh);padding:18px 40px}
.q{margin-left:auto;width:fit-content;background:var(--bg);border-radius:12px 12px 3px 12px;padding:8px 13px;margin-bottom:16px}
.a{font:400 16px/1.5 var(--fd)}.a+.a{margin-top:9px}.a b{font-weight:500;border-bottom:1.5px solid var(--ac)}
.d{display:flex;align-items:center;gap:11px;margin-top:14px;border:1px solid var(--ln);border-radius:10px;padding:9px 12px 9px 9px;width:264px}.d i{width:28px;height:34px;border-radius:3px;background:var(--ac2);position:relative}.d i::after{content:"";position:absolute;left:6px;right:6px;top:9px;height:12px;border:solid var(--on2);border-width:2px 0}.d b{display:block;font-weight:500;line-height:1.3}.d span{color:var(--mut);font-size:12px}.d button{margin-left:auto;font-weight:500}
.c{position:absolute;left:22px;right:22px;bottom:16px;height:46px;border-radius:var(--r);background:var(--bg);display:flex;align-items:center;padding:0 8px 0 15px;color:var(--mut)}.c button{margin-left:auto;width:30px;height:30px;border-radius:var(--rb);background:var(--ac);color:var(--on);display:grid;place-items:center}.c button:hover{filter:brightness(1.1)}`,
  html: `
<aside class="l">${wc('thin')}<a class="n">New chat</a><a>Projects</a><p>Recent</p><a class="on">Rota for March</a><a>Lease questions</a><a>Trip budget</a><a>Bread that failed</a><div class="u">Noor</div></aside>
<main class="m"><p class="q">Can you split the March rota so nobody works two Sundays?</p><p class="a">Done. Four people cover five Sundays, so <b>one of them has to repeat</b>. I gave it to Tomas, who asked for extra hours.</p><p class="a">Everyone else has one Sunday and two free weekends.</p>
<div class="d"><i></i><div><b>March rota</b><span>Sheet, 31 rows</span></div><button>Open</button></div><div class="c">Ask a follow-up<button>${ic('M8 13V3M3.500 7.500L8 3l4.500 4.500', 16, 1.7)}</button></div></main>`,
  do: ['The sidebar has no panel of its own. The conversation is the raised page, 8px in from the window edge.', 'Your words are in a sans on a dark block. Answers are in a serif with no bubble.', 'The accent is used for sending and for the one phrase that matters.'],
  no: 'No sparkle icon, no avatars for the assistant, no gradient.',
});

app({
  id: 'pairedit', n: 'Pair edit', fam: 'AI', is: 'A code editor with the agent’s change shown in place',
  p: ['Steel blue: 1a1c1f 212428 e4e7eb 7eaae0 8dbb8b', 'Warm: 1d1b19 262321 ebe7e1 d68b5f 8fb3a5', 'Olive: 1b1c18 24261f e8eadf b3bb6a c98a5e', 'Light: f4f5f6 ffffff 1a1c1f 1f5fa8 2f6b2d'],
  fd: 'Geist|400;500;600', fm: 'Geist Mono|400;500|monospace', v: { r: '6px', rb: '6px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
display:grid;grid-template:34px 1fr 24px/1fr 196px;font-size:12.5px;
.t{grid-column:1/-1;display:flex;align-items:center;border-bottom:1px solid var(--ln)}.t .wc{margin:0 14px;color:var(--mut)}.t a{height:100%;display:flex;align-items:center;padding:0 13px;color:var(--mut);border-left:1px solid var(--ln)}.t a.on{color:var(--ink);background:var(--sf);box-shadow:inset 0 -1px var(--sf),0 1px var(--sf)}.t a i{width:6px;height:6px;border-radius:50%;background:var(--ac);margin-left:8px}
.e{background:var(--sf);font:400 12.5px/20px var(--fm);padding-top:12px;overflow:hidden}.e p{white-space:pre;padding-left:12px}.e p::before{content:attr(data-n);display:inline-block;width:20px;margin-right:16px;text-align:right;color:var(--mut)}.e u{text-decoration:none;color:var(--at)}.e s{text-decoration:none;color:var(--mut)}
.x{margin:3px 12px 3px 40px;border:1px solid var(--ac);border-radius:var(--r);overflow:hidden}.x p{padding-left:8px}.x p::before{content:none}.x .o{background:color-mix(in srgb,var(--sf) 60%,var(--bg));color:var(--mut);text-decoration:line-through}.x .n{background:color-mix(in srgb,var(--ac2) 17%,var(--sf))}
.x div{display:flex;gap:6px;align-items:center;font:500 12px/1 var(--fd);padding:5px 6px 5px 9px;border-top:1px solid var(--ln)}.x div button{padding:6px 9px;border-radius:4px}.x div button:first-of-type{margin-left:auto;background:var(--ac);color:var(--on)}
.a{border-left:1px solid var(--ln);padding:12px 12px;display:flex;flex-direction:column;overflow:hidden}.a>b{font-weight:500;line-height:1.4;display:block;margin-bottom:12px}
.a li{display:grid;grid-template-columns:14px 1fr;gap:8px;color:var(--mut);line-height:1.35;padding-bottom:9px}.a li svg{margin-top:2px;color:var(--ac2)}.a li.on{color:var(--ink)}.a li.on svg{color:var(--ac)}
.i{margin-top:auto;border:1px solid var(--ln);border-radius:var(--r);height:58px;padding:8px 10px;color:var(--mut)}
.f{grid-column:1/-1;border-top:1px solid var(--ln);display:flex;gap:16px;align-items:center;padding:0 14px;font-size:12px;color:var(--mut)}.f span:last-child{margin-left:auto}`,
  html: `
<header class="t">${wc('corner')}<a>cart.ts</a><a class="on">totals.ts<i></i></a><a>totals.test.ts</a></header>
<section class="e"><p data-n="1"><u>import</u> { round } <u>from</u> "./money"</p><p data-n="2"> </p><p data-n="3"><u>export function</u> total(cart) {</p><p data-n="4">  <u>let</u> sum = 0</p>
<div class="x"><p class="o">  for (const i of cart) sum += i.price</p><p class="n">  <u>for</u> (<u>const</u> i <u>of</u> cart)</p><p class="n">    sum += i.price * i.qty</p><div>Counts quantity<button>Keep</button><button>Undo</button></div></div>
<p data-n="7">  <u>return</u> round(sum)</p><p data-n="8">}</p><p data-n="9"> </p><p data-n="10"><s>// tax is added at checkout</s></p><p data-n="11"><u>export const</u> tax = 0.2</p></section>
<aside class="a"><b>Totals ignore quantity. Fix it and add a test.</b><ul><li>${ic('M3 8.500l3.500 3.500L13 4.500', 14, 1.8)}Read three files</li><li>${ic('M3 8.500l3.500 3.500L13 4.500', 14, 1.8)}Found it in totals.ts</li><li class="on">${ic('M8 3v10M3 8h10', 14, 1.8)}Waiting for you to keep the change</li><li>${ic('M4 8h8', 14, 1.8)}Write the test</li></ul><div class="i">Tell it what to do next</div></aside>
<footer class="f"><span>main</span><span>2 files changed</span><span>Line 6</span></footer>`,
  do: ['The change is a bordered block inside the code, with its own Keep and Undo.', 'The active tab joins the editor by hiding the line beneath it.', 'Steps use one 14px glyph each: done, now, later.'],
  no: 'No chat bubbles in the editor, no rainbow syntax. Two tints at most.',
});

app({
  id: 'agentlanes', n: 'Agent lanes', fam: 'AI', is: 'Several agents working side by side on one clock',
  p: ['Amber: 1b1a18 272622 ebe8e0 d8a350 87a9b8', 'Blue: 1a1c20 25282e e8eaee 82a8e2 d3a066', 'Mint: 1a1d1b 252a27 e7ece9 7cc09b d59a68', 'Light: f5f4f0 ffffff 1b1a18 8b5a06 2f5f74'],
  fd: 'Rethink Sans|400;500;600', v: { r: '5px', rb: '7px', bw: '1px', sh: 'none', sp: '6px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:48px;display:flex;align-items:center;gap:14px}.h b{font-weight:600;font-size:15px;letter-spacing:-.02em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut);order:9}.h button{margin-left:auto;padding:6px 12px;border-radius:var(--rb);background:var(--sf);font-weight:500}.h button:hover{background:var(--ln)}.h button+.wc{margin-left:0}
.x{position:absolute;left:146px;right:18px;top:48px;height:20px;display:flex;justify-content:space-between;font-size:12px;color:var(--mut)}
.g{position:absolute;left:0;right:0;top:70px;bottom:0;background:linear-gradient(90deg,var(--ln) 1px,transparent 1px) 146px 0/108.5px 100%;border-top:1px solid var(--ln)}
.r{position:relative;height:44px;border-bottom:1px solid var(--ln);background:linear-gradient(90deg,var(--bg) 140px,transparent 140px)}.r>b{position:absolute;left:18px;top:5px;font-weight:500;line-height:17px}.r>span{position:absolute;left:18px;top:22px;font-size:12px;line-height:16px;color:var(--mut)}
.r i{position:absolute;top:12px;height:20px;border-radius:var(--r);left:calc(146px + var(--a)*4.36px);width:calc(var(--w)*4.36px);background:var(--ln);font:500 12px/20px var(--fb);padding:0 7px;color:var(--ink);white-space:nowrap;overflow:hidden}.r i.a{background:var(--ac);color:var(--on)}.r i.b{background:var(--ac2);color:var(--on2)}.r i.w{background:repeating-linear-gradient(90deg,var(--mut) 0 2px,transparent 2px 6px);height:6px;top:19px;border-radius:0}
.o{height:144px;background:var(--sf)}.o p{position:absolute;left:146px;top:42px;width:290px;line-height:1.45}.o div{position:absolute;left:146px;bottom:12px;display:flex;gap:7px}.o div button{padding:6px 12px;border-radius:var(--rb);border:1px solid var(--ln);font-weight:500}.o div button:first-child{background:var(--ac);border-color:var(--ac);color:var(--on)}
.now{position:absolute;left:472px;top:0;bottom:0;width:1.5px;background:var(--ink)}`,
  html: `
<header class="h"><b>Tuesday’s work</b><span>5 agents, 1 needs you</span><button>Give out a task</button>${wc('ring')}</header><p class="x"><span>9:00</span><span>9:20</span><span>9:40</span><span>10:00</span><span></span></p>
<section class="g"><div class="r"><b>Invoices</b><span>Done in 44 min</span><i style="--a:2;--w:28">Match receipts</i><i class="b" style="--a:31;--w:15">Report</i></div>
<div class="r o"><b>Supplier email</b><span>Asking you</span><i style="--a:12;--w:24">Read 14 threads</i><i style="--a:37;--w:18">Draft replies</i><i class="a" style="--a:56;--w:19">Stopped</i><p>Harlow wants to move delivery to Friday. That is a day after the launch. Should I say yes?</p><div><button>Say yes</button><button>Ask for Wednesday</button><button>I’ll reply</button></div></div>
<div class="r"><b>Site copy</b><span>Working</span><i style="--a:20;--w:26">Read old pages</i><i style="--a:47;--w:28">Rewriting page 3</i></div><div class="r"><b>Test run</b><span>Waiting for copy</span><i class="w" style="--a:40;--w:35"></i></div><div class="r"><b>Backlog tidy</b><span>Starts at 11</span></div><div class="now"></div></section>`,
  do: ['Each agent is a 44px row on a shared time axis. Blocks are steps, ticks are waiting.', 'The one that needs you opens to 144px with the question and the likely answers.', 'A single line marks now.'],
  no: 'No robot icons, no percent rings, no live-pulse dots.',
});

app({
  id: 'speakertrack', n: 'Speaker track', fam: 'AI', is: 'Meeting notes under a strip that shows who spoke when',
  p: ['Fern: 1b1d1b 262926 e9ece7 92b981 d9a35a', 'Rose: 1d1b1c 292627 efe9ea d58c98 8fb0ad', 'Blue: 1a1c1f 25282d e8eaee 80acd9 d6a266', 'Light: f3f5f1 ffffff 1b1d1b 3f7028 8b5a08'],
  fd: 'Hanken Grotesk|400;500;600;700', v: { r: '3px', rb: '8px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
.t{position:absolute;left:0;right:0;top:0;height:132px;background:var(--sf);padding:14px 20px}.t header{display:flex;align-items:center;gap:12px;margin-bottom:13px}.t b{font-weight:600;font-size:15px;letter-spacing:-.02em}.t header span{color:var(--mut)}.t .wc{margin-left:auto;color:var(--mut)}
.k{display:grid;grid-template-columns:52px 1fr;font-size:12px;line-height:18px;color:var(--mut)}.k svg{height:18px}
.n{position:absolute;left:20px;top:150px;width:328px}.n p{display:grid;grid-template-columns:52px 1fr;line-height:1.5;margin-bottom:9px;font-size:13.5px}.n span{color:var(--mut);font-size:12px;line-height:20px}.n .on{background:color-mix(in srgb,var(--ac) 16%,var(--bg));margin-left:-8px;padding:5px 8px;border-radius:7px;width:344px}
.s2{position:absolute;right:0;top:132px;bottom:0;width:212px;border-left:1px solid var(--ln);padding:18px 20px}.s2 h2{font-weight:600;font-size:13px;margin-bottom:7px}.s2 li{display:grid;grid-template-columns:15px 1fr;gap:9px;line-height:1.4;padding:5px 0}.s2 li::before{content:"";width:15px;height:15px;border:1.5px solid var(--mut);border-radius:4px;margin-top:1px}.s2 li.d{color:var(--mut)}.s2 li.d::before{background:var(--mut)}.s2 ul+h2{margin-top:9px}.s2 p{color:var(--mut);line-height:1.45}
.s2 button{position:absolute;left:20px;right:20px;bottom:18px;height:36px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600;text-align:center}`,
  html: (() => { const T = [['Ines', [[0, 60], [150, 40], [330, 74], [452, 30]], 'ac'], ['Marcus', [[64, 82], [240, 50], [408, 40]], 'ac2'], ['Yuki', [[196, 40], [294, 32]], 'mut']]; return `
<section class="t"><header><b>Pricing catch-up</b><span>Thursday, 24 min</span>${wc('half')}</header>${T.map(([n, s, c]) => `<div class="k">${n}<svg viewBox="0 0 508 18" width="508">${s.map(([x, w]) => `<rect x="${x}" y="4" width="${w}" height="10" rx="3" fill="var(--${c})"/>`).join('')}<path d="M352 0v18" stroke="var(--ink)" stroke-width="2"/></svg></div>`).join('')}</section>
<section class="n"><p><span>Marcus</span>If we drop the free seat limit to three, most teams still fit.</p><p><span>Yuki</span>Eighty-one percent do. I can send the numbers.</p><p class="on"><span>Ines</span>Then let’s go with three, and tell people a month before.</p><p><span>Marcus</span>I’ll write that email.</p></section>
<aside class="s2"><h2>To do</h2><ul><li class="d">Yuki sends seat numbers</li><li>Marcus writes the email</li><li>Ines updates the page</li></ul><h2>Decided</h2><p>Three free seats from April.</p><button>Share notes</button></aside>`; })(),
  do: ['Each speaker has one 18px track. The playhead crosses all of them.', 'The line being played is tinted in the transcript.', 'Notes are split into what to do and what was decided, in that order.'],
  no: 'No waveforms, no AI summary badge, no avatars.',
});

app({
  id: 'askbar', n: 'Ask bar', fam: 'AI', is: 'A floating bar that unrolls an answer over whatever you’re doing',
  p: ['Iris: 1c1c21 2a2a31 ecebf1 a59ae0', 'Clay: 1c1b1a 2a2826 eeeae3 d8845e', 'Teal: 191d1e 262b2c e7ecec 6cb5b5', 'Light: d9d8de fbfbfd 1c1c21 5b4bb0'],
  fd: 'Onest|400;500;600', v: { r: '18px', rb: '8px', bw: '1px', sh: '0 24px 60px rgb(0 0 0/.42),inset 0 0 0 1px rgb(255 255 255/.06)', sp: '10px' },
  css: `
.b{position:absolute;inset:0;padding:22px 30px;color:var(--mb)}.b h2{font-size:22px;font-weight:500;margin-bottom:12px;color:var(--mb)}.b i{display:block;height:9px;border-radius:2px;background:var(--ib);opacity:.1;margin:11px 0;width:calc(var(--w)*1%)}.b .hl{opacity:1;background:color-mix(in srgb,var(--ac) 55%,var(--bg));margin-top:-4px;height:17px;margin-bottom:-4px}
.p{position:absolute;left:78px;right:78px;top:88px;background:var(--sf);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh);overflow:hidden}
.q{display:flex;align-items:center;gap:11px;height:54px;padding:0 16px 0 18px;font-size:17px;letter-spacing:-.015em}.q em{width:9px;height:20px;background:var(--ac);border-radius:2px}.q .wc{margin-left:auto;color:var(--mut)}
.a{border-top:1px solid var(--ln);padding:15px 18px 16px;font-size:14px;line-height:1.55}.a table{width:100%;margin-top:9px}.a td{border-top:1px solid var(--ln);line-height:29px;font-size:13.5px}.a td:nth-child(2){color:var(--mut)}.a td:last-child{text-align:right;font-weight:500}.a tr.on td{color:var(--at)}
.f{display:flex;gap:7px;padding:0 12px 12px}.f button{height:32px;padding:0 12px;border-radius:var(--rb);background:var(--bg);color:var(--ib);font-weight:500}.f button:first-child{background:var(--ac);color:var(--on)}.f span{margin-left:auto;color:var(--mut);align-self:center;font-size:12.5px;padding-right:6px}`,
  html: `
<div class="b"><h2>Notes for the Lisbon trip</h2>${each([72, 94, 88, 40, 0, 90, 96, 71, 0, 84, 92, 95, 33, 0, 60], w => `<i style="--w:${w}"></i>`)}</div>
<section class="p"><div class="q"><em></em>Which of these flights lands before lunch?${wc('x')}</div><div class="a">Two do. The earlier one leaves you an hour spare.<table><tr class="on"><td>6:40</td><td>lands 9:25, direct</td><td>$118</td></tr><tr><td>8:15</td><td>lands 11:50, one stop</td><td>$94</td></tr></table></div><div class="f"><button>Add to my notes</button><button>Show later ones</button><span>Read from this page</span></div></section>`,
  do: ['The window has no frame. It is one 18px-corner sheet that grows downward as the answer arrives.', 'The page beneath stays visible and dimmed, because the question is about it.', 'Actions refer to what you were doing.'],
  no: 'No blur, no glow round the bar, no shortcut cheat-sheet.',
});

app({
  id: 'forktree', n: 'Fork tree', fam: 'AI', is: 'A chat you can branch, drawn as a small tree',
  p: ['Sky and clay: 1a1c1e 25282b e8eaec 7fb2dc d68760', 'Gold and green: 1c1b17 282722 ebe9df d3a94f 8bb58a', 'Rose and blue: 1d1b1d 29272a ede9ed cf8ba6 84a8cf', 'Light: f2f4f6 ffffff 1a1c1e 1d639b ab451a'],
  fd: 'Figtree|400;500;600', v: { r: '12px', rb: '99px', bw: '2px', sh: 'none', sp: '12px' },
  css: `
.t{position:absolute;left:0;top:0;bottom:0;width:214px;background:var(--sf)}.t .wc{position:absolute;left:18px;top:16px;color:var(--mut)}.t svg.g{position:absolute;left:0;top:44px}.t text{font:500 12.5px/1 var(--fb);fill:var(--mut)}.t text.on{fill:var(--ink)}.t circle{cursor:pointer}
.t p{position:absolute;left:18px;bottom:16px;color:var(--mut);font-size:12.5px}
.c{position:absolute;left:242px;right:28px;top:20px;bottom:18px;display:flex;flex-direction:column}
.c header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}.c header b{font-weight:600;font-size:16px;letter-spacing:-.02em}.c header span{color:var(--mut)}
.q{font-weight:600;font-size:14.5px;margin-bottom:5px}.a{font-size:14px;line-height:1.55;margin-bottom:16px}
.v{display:flex;align-items:center;gap:4px;margin:-8px 0 14px;color:var(--mut);font-size:12.5px}.v button{width:22px;height:22px;display:grid;place-items:center;border-radius:50%}.v button:hover{background:var(--sf);color:var(--ink)}.v a{margin-left:12px;color:var(--at);font-weight:500}
.i{margin-top:auto;height:44px;border-radius:var(--rb);border:1.5px solid var(--ln);display:flex;align-items:center;padding:0 5px 0 18px;color:var(--mut)}.i button{margin-left:auto;height:32px;padding:0 16px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600}`,
  html: `
<aside class="t">${wc('plus')}${svg(214, 290, `<path d="M36 20V62M36 62V146a16 16 0 0 0 16 16h6M36 62M36 110V212a16 16 0 0 0 16 16h6" fill="none" stroke="var(--ln)" stroke-width="2"/><path d="M36 20V62a16 16 0 0 0 16 16h54a16 16 0 0 1 16 16V200" fill="none" stroke="var(--ac)" stroke-width="2"/><g fill="var(--mut)"><circle cx="58" cy="162" r="5"/><circle cx="58" cy="228" r="5"/></g><g fill="var(--ac)"><circle cx="36" cy="20" r="6"/><circle cx="122" cy="112" r="6"/><circle cx="122" cy="200" r="9" fill="var(--ink)"/></g><circle cx="122" cy="156" r="6" fill="var(--ac2)"/><text x="52" y="24">Name the café</text><text x="137" y="116">Shorter</text><text x="137" y="160">One word</text><text x="139" y="204" class="on">In Welsh</text><text x="72" y="166">Funny</text><text x="72" y="232">Street name</text>`, 'class="g"')}<p>Four branches, one picked</p></aside>
<main class="c"><header><b>Name the café</b><span>In Welsh</span></header><p class="q">One word, easy to say on the phone</p><p class="a">Crumb. Kettle. Lantern. Of the three, Kettle is hardest to mishear.</p><div class="v"><button>${ic('M10 4L6 8l4 4', 14)}</button>2 of 3<button>${ic('M6 4l4 4-4 4', 14)}</button><a>Branch here</a></div><p class="q">What’s that in Welsh?</p><p class="a">Tegell. Two syllables, with a soft ending: TEG-eth.</p><div class="i">Keep going on this branch<button>Send</button></div></main>`,
  do: ['The tree is drawn with 2px lines and 16px bends. The path you’re on is the accent.', 'Each fork is labelled with the words that caused it.', 'Forking happens in the chat, next to the answer.'],
  no: 'No minimap, no node boxes, no zooming.',
});

app({
  id: 'suggestpen', n: 'Suggest pen', fam: 'AI', is: 'A writing window with edits struck and added in the text',
  p: ['Berry: 1d1b1c 282627 eee9ea d1849a', 'Forest: 1a1d1b 252a27 e8ece9 7fb894', 'Ochre: 1c1a17 292622 ece8df d2a050', 'Light: f5f2f1 ffffff 1d1b1c a03a58'],
  fd: 'Literata|400;500;600|serif', fb: 'Albert Sans|400;500;600', v: { r: '8px', rb: '6px', bw: '1px', sh: '0 8px 24px rgb(0 0 0/.3)', sp: '8px' },
  css: `
.p{position:absolute;left:112px;top:0;bottom:0;width:372px;background:var(--sf);padding:52px 40px 0;font:400 16px/27px var(--fd)}.p h1{font:500 27px/1.15 var(--fd);letter-spacing:-.02em;margin-bottom:14px}.p p+p{margin-top:12px}
.p s{color:var(--mut);text-decoration-color:var(--ac)}.p ins{text-decoration:none;background:color-mix(in srgb,var(--ac) 24%,var(--sf));padding:1px 2px;border-radius:2px}
.k{position:absolute;left:450px;top:206px;width:138px;background:var(--bg);border-radius:var(--r);box-shadow:var(--sh),0 0 0 1px var(--ln);padding:11px 12px;line-height:1.4;color:var(--ib)}.k div{display:flex;gap:5px;margin-top:9px}.k button{height:28px;padding:0 9px;border-radius:var(--rb);font-weight:600;border:1px solid var(--ln)}.k button:first-child{background:var(--ac);color:var(--on);border-color:var(--ac)}
.w{position:absolute;left:18px;top:16px;color:var(--mb)}.o{position:absolute;left:18px;top:56px;width:80px;color:var(--mb);line-height:1.35}.o a{display:block;padding:5px 0}.o .on{color:var(--ib);font-weight:500}
.f{position:absolute;left:18px;bottom:16px;color:var(--mb);width:80px;line-height:1.4}.f b{display:block;font:500 26px/1.1 var(--fd);color:var(--at)}
.r{position:absolute;right:20px;top:14px;font-weight:500}`,
  html: `
<div class="w">${wc('line')}</div><nav class="o"><a>Opening</a><a class="on">The move</a><a>First winter</a><a>Ending</a></nav><p class="f"><b>5</b>edits left to look at</p><button class="r">Accept all</button>
<article class="p"><h1>The move</h1><p>We packed the van <s>in what I would describe as</s> <ins>in</ins> steady rain, <s>and</s> <ins>then</ins> drove north with the piano strapped to the door.</p><p>Nobody spoke until Carlisle. Then my mother laughed, <s>suddenly and without warning,</s> and that was the start of it.</p></article>
<div class="k">“Laughed” is already sudden. Cut the rest?<div><button>Cut</button><button>Keep</button></div></div>`,
  do: ['Cuts are struck through, additions are tinted. Both stay in the line where they belong.', 'One suggestion card at a time, overlapping the page edge beside its words.', 'The page is a full-height column with no top edge.'],
  no: 'No side panel of forty suggestions, no score, no wand.',
});

app({
  id: 'modelrack', n: 'Model rack', fam: 'AI', is: 'Local models as rack units filling a fixed amount of memory',
  p: ['Teal: 191d1d 242a2a e6ebeb 6bb0aa d59f5c', 'Ember: 1c1a19 292624 ede8e4 d9805a 8ba6ae', 'Violet: 1b1a1f 27262d ebeaf0 9f93d6 cda55f', 'Light: ebefef ffffff 191d1d 1f6661 8c560c'],
  fd: 'Sofia Sans Semi Condensed|400;500;600;700', fm: 'Spline Sans Mono|400;500|monospace', v: { r: '4px', rb: '4px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
font-size:15px;
.r{position:absolute;left:18px;top:18px;bottom:18px;width:324px;background:var(--sf);border-radius:var(--r);padding:0 16px;display:flex;flex-direction:column}
.r::before,.r::after{content:"";position:absolute;top:0;bottom:0;width:6px;background:radial-gradient(circle at 3px 6px,var(--bg) 2px,transparent 2.500px) 0 0/6px 14px}.r::before{left:5px}.r::after{right:5px}
.u{position:relative;height:calc(var(--g)*11px);margin-top:3px;background:var(--bg);border-radius:3px;padding:8px 12px;overflow:hidden;transition:height .3s}.u b{font-weight:600;font-size:16px;line-height:1.15;display:block}.u span{color:var(--mut)}.u em{position:absolute;right:12px;top:9px;font:500 13px/1 var(--fm);color:var(--mut)}
.u.on{background:var(--ac);color:var(--on)}.u.on span,.u.on em{color:var(--on)}.u.b{background:var(--ac2);color:var(--on2)}.u.b span,.u.b em{color:var(--on2)}.u.f{flex:1;height:auto;background:none;border:1.5px dashed var(--ln);margin-bottom:3px}
.s2{position:absolute;left:366px;right:18px;top:18px;bottom:18px;display:flex;flex-direction:column}.s2 .wc{margin-left:auto;color:var(--mut);margin-bottom:18px}.s2 h1{font:600 29px/1.02 var(--fd);letter-spacing:-.02em}.s2 h1+p{color:var(--mut);margin:7px 0 16px;line-height:1.35}
.s2 dl{margin:0}.s2 dl div{display:flex;justify-content:space-between;border-top:1px solid var(--ln);line-height:32px}.s2 dt{color:var(--mut)}.s2 dd{margin:0;font:500 13px/32px var(--fm)}
.s2 button{margin-top:auto;height:42px;background:var(--ink);color:var(--bg);font-weight:600;font-size:16px;text-align:center;border-radius:var(--rb)}.s2 button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<section class="r"><div class="u on" style="--g:11"><b>Talon 14B</b><span>Answering now</span><em>9.1 GB</em></div><div class="u" style="--g:7"><b>Wren Coder 7B</b><span>Ready, idle for 20 min</span><em>5.2 GB</em></div><div class="u b" style="--g:4.500"><b>Pip Listen</b><em>1.6 GB</em></div><div class="u f"><span>8.1 GB free, enough for one more 12B</span></div></section>
<aside class="s2">${wc('sq')}<h1>Talon 14B</h1><p>Good at long answers and tables. Slow to start.</p><dl><div><dt>Speed</dt><dd>38 words/s</dd></div><div><dt>Reads up to</dt><dd>200 pages</dd></div><div><dt>Fan</dt><dd>quiet</dd></div></dl><button>Unload it</button></aside>`,
  do: ['The rack is your memory. Each model is as tall as the space it takes.', 'What’s left is a dashed gap that says what would fit.', 'Punched rails down both sides are a repeating radial gradient.'],
  no: 'No spinning fans, no neon LEDs, no gauges.',
});

{
  const V = [
    '<rect width="150" height="150" fill="var(--ac)"/><circle cx="75" cy="92" r="42" fill="var(--ink)"/><path d="M0 92h150v58H0z" fill="var(--ac2)"/><path d="M33 92h84l-12 14H45z" fill="var(--ink)"/>',
    '<rect width="150" height="150" fill="var(--ink)"/><path d="M0 150V96l38-42 34 38 28-30 50 56v32z" fill="var(--ac2)"/><circle cx="112" cy="38" r="17" fill="var(--ac)"/>',
    '<rect width="150" height="150" fill="var(--ac2)"/><path d="M0 150a75 75 0 0 1 150 0z" fill="var(--ac)"/><path d="M30 150a45 45 0 0 1 90 0z" fill="var(--ink)"/><path d="M75 0v60" stroke="var(--ink)" stroke-width="8"/>',
    '<rect width="150" height="150" fill="var(--bg)"/><circle cx="75" cy="75" r="50" fill="var(--ac)"/><path d="M0 75h150v14H0zM0 98h150v9H0zM0 116h150v5H0z" fill="var(--bg)"/>'];
  app({
    id: 'fourtakes', n: 'Four takes', fam: 'AI', is: 'An image maker with four big results and a film of past tries',
    p: ['Clay and blue: 1b1b1b 272727 ecebe8 d6835d 6d90b0', 'Gold and teal: 1b1b18 282723 ecebe0 d6a751 4f8c8a', 'Rose and slate: 1c1b1d 29272a edeaed d18a9a 6f7f9b', 'Light: ecebe9 ffffff 1b1b1b b7532a 3f6788'],
    fd: 'Outfit|400;500;600', v: { r: '0px', rb: '99px', bw: '0px', sh: 'none', sp: '4px' },
    css: `
.g{position:absolute;left:0;top:0;width:338px;height:338px;display:grid;grid-template-columns:1fr 1fr;gap:4px}.g button{position:relative;overflow:hidden}.g svg{width:100%;height:100%;transition:scale .4s}.g button:hover svg{scale:1.06}.g .on::after{content:"";position:absolute;inset:0;border:4px solid var(--ink)}
.h{position:absolute;left:0;right:0;bottom:0;height:48px;display:flex;gap:4px}.h i{width:48px;overflow:hidden;opacity:.55;cursor:pointer;transition:opacity .2s}.h i:hover,.h .on{opacity:1}.h svg{width:48px;height:48px}.h p{margin-left:auto;align-self:center;padding-right:22px;color:var(--mut)}
.c{position:absolute;left:362px;right:22px;top:16px;bottom:64px;display:flex;flex-direction:column}.c .wc{margin:0 0 18px auto;color:var(--mut)}.c h1{font:400 21px/1.25 var(--fd);letter-spacing:-.02em;margin-bottom:18px}.c h1 i{display:inline-block;width:2px;height:20px;background:var(--ac);vertical-align:-3px;margin-left:3px}
.o{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--ln);height:38px;color:var(--mut)}.o div{display:flex;gap:5px;align-items:center}.o b{font-weight:500;color:var(--ink)}.o i{border:1.5px solid var(--mut);cursor:pointer}.o i.on{background:var(--ink);border-color:var(--ink)}.o u{width:19px;height:19px;border-radius:50%;background:var(--c)}
.c>div:last-child{margin-top:auto;display:flex;gap:7px}.c button{height:42px;border-radius:var(--rb);font-weight:500;font-size:14.5px;padding:0 17px;background:var(--sf)}.c button:first-child{background:var(--ac);color:var(--on);flex:1;text-align:center}`,
    html: `
<section class="g">${V.map((v, i) => `<button class="${i === 1 ? 'on' : ''}">${svg(150, 150, v)}</button>`).join('')}</section>
<nav class="h">${[2, 0, 3, 1, 2, 3].map((v, i) => `<i class="${i === 3 ? 'on' : ''}">${svg(150, 150, i % 2 ? V[v] : V[v].replace(/--ac\)/g, '--mut)'))}</i>`).join('')}<p>Try 4 of 6</p></nav>
<aside class="c">${wc('thin')}<h1>A sun over low hills, cut from paper, three colours<i></i></h1>
<div class="o">Shape<div><i class="on" style="width:15px;height:15px"></i><i style="width:22px;height:14px"></i><i style="width:12px;height:19px"></i></div></div><div class="o">Colours<div><u style="--c:var(--ac)"></u><u style="--c:var(--ac2)"></u><u style="--c:var(--ink)"></u></div></div><div class="o">Stay close to words<div><b>Fairly</b></div></div><div><button>Make four more</button><button>Save</button></div></aside>`,
    do: ['Four results fill the left side edge to edge with 4px gaps. No frames or captions.', 'Past tries run along the foot like film, dimmed until you point.', 'Settings show what they do: three shapes, three colours, one word.'],
    no: 'No sliders for steps and seeds, no masonry of other people’s work.',
  });
}

app({
  id: 'claimdesk', n: 'Claim desk', fam: 'AI', is: 'A research window that ties every sentence to its sources',
  p: ['Lichen: 1b1c19 262822 e9ebe3 abb868 7fa5b5', 'Coral: 1d1b1a 292624 efe9e5 df8a70 8ea9ab', 'Sky: 1a1c1f 25282c e8ebee 7bb0db cda766', 'Light: f4f4ee ffffff 1b1c19 5f6a14 2a5f75'],
  fd: 'Schibsted Grotesk|400;500;600;700', v: { r: '4px', rb: '6px', bw: '3px', sh: 'none', sp: '4px' },
  css: `
.h{position:absolute;left:24px;right:20px;top:16px;display:flex;gap:16px;align-items:flex-start}.h h1{font:600 21px/1.2 var(--fd);letter-spacing:-.03em;flex:1}.h .wc{color:var(--mut);margin-top:5px}
.a{position:absolute;left:24px;top:66px;width:304px}.a p{--c:var(--mut);position:relative;font-size:14px;line-height:1.5;padding:9px 12px 9px 14px;border-radius:var(--r);transition:background .2s}.a p::before{content:"";position:absolute;left:0;top:12px;bottom:12px;width:3px;background:repeating-linear-gradient(var(--c) 0 calc(100%/var(--n) - 2px),transparent 0 calc(100%/var(--n)))}.a p:hover{background:var(--sf)}.a .on{background:var(--sf);--c:var(--ac)}.a .w{--c:var(--ac2)}
.s2{position:absolute;right:0;top:66px;bottom:0;width:246px;padding-right:20px}.s2 h2{color:var(--mut);margin-bottom:8px}.s2 article{background:var(--sf);padding:10px 12px;margin-bottom:4px;border-radius:var(--r)}.s2 b{font-weight:600;display:block}.s2 article p{color:var(--mut);line-height:1.4;font-size:12.5px;margin-top:2px}.s2 mark{background:color-mix(in srgb,var(--ac) 30%,var(--sf));color:var(--ink)}
.f{position:absolute;left:24px;right:20px;bottom:16px;height:38px;display:flex;gap:8px}.f div{flex:1;border-bottom:1.5px solid var(--mut);display:flex;align-items:center;color:var(--mut)}.f button{padding:0 16px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600}
.g{position:absolute;left:328px;top:112px}`,
  html: `
<header class="h"><h1>Do four-day weeks change how much gets done?</h1>${wc('dia')}</header>
<section class="a"><p style="--n:3">Most trials report the same output, measured by revenue or tickets closed.</p><p class="on" style="--n:2">The gain mostly comes from fewer meetings, not faster work.</p><p class="w" style="--n:1">Very small firms may struggle to cover the fifth day. This rests on one survey.</p></section>
${svg(28, 120, '<path d="M0 49h7a7 7 0 0 0 7-7v-10a7 7 0 0 1 7-7h7M0 49h7a7 7 0 0 1 7 7v43a7 7 0 0 0 7 7h7" fill="none" stroke="var(--ac)" stroke-width="1.500"/>', 'class="g"')}
<aside class="s2"><h2>Two sources agree</h2><article><b>Trial of 61 firms, 2023</b><p>“<mark>Meeting time fell by a third</mark>, while output held.”</p></article><article><b>Office diary study, 2024</b><p>“Workers cut <mark>status calls first</mark>.”</p></article><article><b>Not used</b><p>4 blog posts with no data</p></article></aside>
<footer class="f"><div>Ask something narrower</div><button>Export with sources</button></footer>`,
  do: ['A 3px bar beside each claim has one segment for every source behind it.', 'Claims with thin support use the second accent and say so in words.', 'Sources quote the exact line that was used, and list what was ignored.'],
  no: 'No confidence percentages, no favicon rows.',
});
}

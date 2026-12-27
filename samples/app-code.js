/* Desktop apps: for developers */
{
app({
  id: 'quietcode', n: 'Quiet code', fam: 'Developer', is: 'A code editor where files are tabs down the side and nothing else shows',
  p: ['Sage: 1b1d1b 222522 e6e9e4 8fb58a d1a262', 'Coal: 1c1c1d 242425 e8e8e9 e0885f 8fa9c4', 'Night: 191b20 21242a e4e7ed 82a5df c99c6c', 'Light: f0f1ee ffffff 1b1d1b 38702f 8a5a0c'],
  fd: 'Geologica|400;500;600', fm: 'JetBrains Mono|400;500|monospace', v: { r: '10px', rb: '6px', bw: '2px', sh: 'none', sp: '4px' },
  css: `
.f{position:absolute;left:0;top:0;bottom:0;width:140px;padding:16px 0 0 16px}.f .wc{color:var(--mut);margin-bottom:22px}.f a{display:block;line-height:30px;color:var(--mut);padding-left:11px;border-radius:var(--r) 0 0 var(--r);transition:color .15s}.f a:hover{color:var(--ink)}.f a.on{background:var(--sf);color:var(--ink);position:relative}.f a.on::before,.f a.on::after{content:"";position:absolute;right:0;width:10px;height:10px;background:radial-gradient(circle at 0 0,transparent 10px,var(--sf) 10.500px)}.f a.on::before{top:-10px}.f a.on::after{bottom:-10px;transform:scaleY(-1)}.f p{margin:16px 0 2px 11px;color:var(--mut);font-size:12px}
.e{position:absolute;left:140px;right:0;top:0;bottom:0;background:var(--sf);font:400 13px/21px var(--fm);padding-top:42px}.e p{white-space:pre;padding-left:20px;position:relative}.e p::before{content:"";position:absolute;left:calc(20px + var(--i,0)*15.600px);top:0;bottom:0;border-left:1px solid var(--ln);display:none}
.e b{font-weight:400;color:var(--at)}.e i{font-style:normal;color:color-mix(in srgb,var(--ac2) 85%,var(--ink))}.e s{text-decoration:none;color:var(--mut)}.e .on{background:color-mix(in srgb,var(--ln) 45%,transparent)}.e .on::after{content:"";display:inline-block;width:2px;height:16px;background:var(--ac);vertical-align:-3px}
.c{position:absolute;left:160px;top:14px;color:var(--mut)}.c b{color:var(--ink);font-weight:500}
.m{position:absolute;right:16px;top:44px;opacity:.8}.g{position:absolute;right:16px;bottom:14px;color:var(--mut)}`,
  html: `
<nav class="f">${wc('bars')}<a>server.py</a><a class="on">queue.py</a><a>mail.py</a><p>Tests</p><a>test_queue.py</a><a>test_mail.py</a></nav>
<section class="e">${each([['<b>from</b> time <b>import</b> sleep'], [' '], ['<b>class</b> Queue:'], ['    <b>def</b> __init__(self, limit=<i>100</i>):'], ['        self.jobs = []'], ['        self.limit = limit'], [' '], ['    <b>def</b> add(self, job):'], ['        <s># refuse work we can’t finish</s>'], ['        <b>if</b> len(self.jobs) >= self.limit:', 1], ['            <b>raise</b> Full(<i>"Queue is full"</i>)'], ['        self.jobs.append(job)'], [' '], ['    <b>def</b> next(self):'], ['        <b>return</b> self.jobs.pop(<i>0</i>)']], ([l, o]) => `<p class="${o ? 'on' : ''}">${l}</p>`)}</section>
<p class="c">Queue / <b>add</b></p>${svg(52, 150, `${rep(28, i => { const r = rnd(i + 5)() * 20 + (i * 13) % 22; return i % 7 === 6 ? '' : `<path d="M${(i * 5) % 14} ${i * 5 + 2}h${12 + r}" stroke="var(--${i % 5 === 2 ? 'ac' : i % 6 === 4 ? 'ac2' : 'mut'})" stroke-width="2" opacity="${i > 5 && i < 20 ? .9 : .35}"/>`; })}`, 'class="m"')}<p class="g">Saved</p>`,
  do: ['The open file is a tab that flows into the page with inverted 10px corners.', 'Keywords use the accent, values the second accent, and names stay in the text colour.', 'The only chrome is a two-part path at the top and one word at the bottom.'],
  no: 'No activity bar of icons, no status bar, no rainbow brackets.',
});

app({
  id: 'splitterm', n: 'Split terminal', fam: 'Developer', is: 'Three panes with labels set into their borders',
  p: ['Green: 181b19 181b19 dfe5e0 86bd8e d2a65f', 'Copper: 1a1918 1a1918 e6e1d9 d48c5c 86a99b', 'Ice: 181a1d 181a1d e0e5ea 88b5da c99d74', 'Light: fbfaf7 fbfaf7 1a1918 9c4a17 2a6350'],
  fd: 'Fira Code|400;500|monospace', fm: 'Fira Code|400;500|monospace', v: { r: '6px', rb: '4px', bw: '1px', sh: 'none', sp: '10px' },
  css: `
font:400 12.5px/20px var(--fm);
fieldset{position:absolute;border:1px solid var(--ln);border-radius:var(--r);padding:12px 13px 0;min-width:0;margin:0;white-space:pre;overflow:hidden}legend{padding:0 7px;margin-left:-4px;color:var(--mut)}fieldset.on{border-color:var(--ac)}fieldset.on legend{color:var(--at)}
b{font-weight:400;color:var(--at)}i{font-style:normal;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}s{text-decoration:none;color:var(--mut)}.cu{display:inline-block;width:8px;height:16px;background:var(--ink);vertical-align:-3px}
.b{position:absolute;left:14px;right:14px;bottom:8px;height:22px;display:flex;gap:16px;color:var(--mut)}.b .on{color:var(--ink)}.b .wc{margin:3px 0 0 auto}`,
  html: `
<fieldset class="on" style="left:12px;top:8px;width:330px;height:338px"><legend>build</legend><p><b>~/ferry</b> make release</p><p><s>compile</s>   214 files        <s>3.1s</s></p><p><s>test</s>      96 passed        <s>8.4s</s></p><p><s>package</s>   ferry-4.2.tar    <s>0.6s</s></p><p> </p><p><i>Done.</i> 11.2 MB, 4% smaller than 4.1</p><p> </p><p><b>~/ferry</b> git status -s</p><p> <i>M</i> CHANGELOG.md</p><p> <i>M</i> version.txt</p><p><s>??</s> ferry-4.2.tar</p><p> </p><p><b>~/ferry</b> git commit -am "4.2"<span class="cu"></span></p></fieldset>
<fieldset style="left:352px;top:8px;width:236px;height:148px"><legend>server</legend><p><s>12:01</s> listening on 8080</p><p><s>12:01</s> GET  /        <i>200</i></p><p><s>12:02</s> GET  /jobs    <i>200</i></p><p><s>12:02</s> POST /jobs    <i>201</i></p><p><s>12:04</s> GET  /jobs/9  <b>404</b></p></fieldset>
<fieldset style="left:352px;top:164px;width:236px;height:182px"><legend>disk</legend><p>src      ${'█'.repeat(4)}<s>${'░'.repeat(8)}</s> 1.2G</p><p>node     ${'█'.repeat(9)}<s>${'░'.repeat(3)}</s> 2.9G</p><p>build    ${'█'.repeat(2)}<s>${'░'.repeat(10)}</s> 0.6G</p><p>cache    <b>${'█'.repeat(11)}</b><s>░</s> 3.8G</p><p> </p><p><s>Clear cache?</s> y/n</p></fieldset>
<footer class="b"><span class="on">1 ferry</span><span>2 notes</span><span>3 mail</span>${wc('line')}</footer>`,
  do: ['Panes are rounded outlines with their name sitting in the top border, like a fieldset.', 'The active pane is outlined in the accent. Nothing is filled.', 'Bars are made of block characters so they paste as text.'],
  no: 'No scanlines, no neon green on black, no prompt themes with arrows.',
});

app({
  id: 'gitrails', n: 'Git rails', fam: 'Developer', is: 'Commit history as thick coloured rails beside a plain list',
  p: ['Rail blue: 1b1c1f 25272b e8eaed 7aa9e0 d99a5b', 'Moss: 1b1d1a 262925 e8ebe5 93b56f c587a0', 'Clay: 1c1b1a 282624 ece8e2 d98058 7fa8b0', 'Light: ffffff f1f2f4 1b1c1f 235fa8 95500f'],
  fd: 'Host Grotesk|400;500;600', fm: 'DM Mono|400|monospace', v: { r: '6px', rb: '6px', bw: '4px', sh: 'none', sp: '6px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:46px;display:flex;align-items:center;gap:8px}.h b{font-weight:600;font-size:15px;letter-spacing:-.02em;margin-right:8px}.h a{padding:4px 10px;border-radius:var(--rb);color:var(--mut)}.h a.on{background:var(--sf);color:var(--ink)}.h .wc{margin-left:auto;color:var(--mut)}
svg.g{position:absolute;left:0;top:46px}
.l{position:absolute;left:0;right:0;top:46px}.l p{height:34px;display:flex;align-items:center;padding:0 18px 0 104px;gap:10px;white-space:nowrap}.l p span{margin-left:auto;color:var(--mut)}.l p code{font:400 12px/1 var(--fm);color:var(--mut);width:52px}.l p em{font-style:normal;font-size:12px;font-weight:500;padding:1px 8px;border-radius:4px;background:var(--ac);color:var(--on)}.l p em.b{background:var(--ac2);color:var(--on2)}.l p:hover,.l p.on{background:var(--sf)}
.d{position:absolute;left:0;right:0;bottom:0;height:72px;background:var(--sf);display:flex;align-items:center;gap:10px;padding:0 18px}.d div{flex:1}.d b{font-weight:600;display:block}.d span{color:var(--mut)}.d button{padding:8px 13px;border-radius:var(--rb);background:var(--bg);font-weight:500}.d button:last-child{background:var(--ac);color:var(--on)}`,
  html: `
<header class="h"><b>ferry</b><a class="on">History</a><a>Changes 3</a><a>Stash</a>${wc('sq')}</header>
<section class="l">${each([['Merge queue limits', 'main', '', 'b81f0', 'today'], ['Say why a job was refused', 'limits', 'b', '4c0a2', 'today', 1], ['Add a limit to the queue', '', '', '91de7', 'yesterday'], ['Fix clock drift on wake', '', '', 'a3370', 'yesterday'], ['Start queue limits', '', '', '07bb4', 'Mon'], ['Docs: how retries work', 'docs', 'c', 'ee512', 'Mon'], ['Release 4.1', '', '', '5f9c8', '12 Dec'], ['Retry with a pause', '', '', '1d24e', '11 Dec']], ([m, t, c, h, d, o]) => `<p class="${o ? 'on' : ''}">${t ? `<em class="${c === 'b' ? 'b' : ''}" ${c === 'c' ? 'style="background:var(--ln);color:var(--ink)"' : ''}>${t}</em>` : ''}${m}<span>${d}</span><code>${h}</code></p>`)}</section>
${svg(100, 272, `<g fill="none" stroke-width="4"><path d="M28 17V272" stroke="var(--ac)"/><path d="M28 17c0 20 26 14 26 34V153c0 20-26 14-26 34" stroke="var(--ac2)"/><path d="M80 187c0 24-52 14-52 34" stroke="var(--mut)"/></g>${[[28, 17, 'ac'], [54, 51, 'ac2'], [54, 85, 'ac2'], [28, 119, 'ac'], [54, 153, 'ac2'], [80, 187, 'mut'], [28, 221, 'ac'], [28, 255, 'ac']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--bg)" stroke="var(--${c})" stroke-width="4"/>`).join('')}`, 'class="g"')}
<footer class="d"><div><b>Say why a job was refused</b><span>Marta changed 2 files, 14 lines</span></div><button>Undo this</button><button>See changes</button></footer>`,
  do: ['Rails are 4px thick with soft S-bends. Commits are hollow 12px stops.', 'Messages are the main text. Hashes are small and last.', 'The chosen commit is explained in a bar at the foot.'],
  no: 'No thirty-colour graph, no avatars, no tree of folders.',
});

app({
  id: 'rowlens', n: 'Row lens', fam: 'Developer', is: 'A database browser where the chosen row opens as a lens in the table',
  p: ['Teal: 1a1d1e 242829 e6eaeb 67b2b8 d2a35d', 'Clay: 1c1b1a 282624 ebe8e3 d6845d 86a6b4', 'Plum: 1c1a1d 28262a eceaee b58bbd 9fb173', 'Light: ffffff f0f3f3 1a1d1e 1b666c 88560d'],
  fd: 'Public Sans|400;500;600', fm: 'Azeret Mono|400;500|monospace', v: { r: '0px', rb: '5px', bw: '1px', sh: '0 10px 30px rgb(0 0 0/.35)', sp: '7px' },
  css: `
.t{position:absolute;left:0;right:0;top:0;height:42px;display:flex;align-items:center;padding:0 16px;gap:18px;color:var(--mut)}.t b{color:var(--ink);font-weight:600}.t .wc{margin-left:auto}.t a.on{color:var(--ink);box-shadow:0 2px var(--ac);line-height:26px}
table{position:absolute;left:0;top:42px;width:600px;font:400 12px/1 var(--fm);table-layout:fixed}th{font:500 12.5px/1 var(--fd);color:var(--mut);height:28px;background:var(--sf);padding-left:14px}td{height:29px;padding-left:14px;border-bottom:1px solid var(--ln);border-right:1px solid var(--ln);white-space:nowrap;overflow:hidden}td:first-child{color:var(--mut)}tr.d td{opacity:.75}tr:hover td{background:var(--sf)}td s{text-decoration:none;color:var(--mut)}
.k{position:absolute;left:34px;right:34px;top:126px;height:150px;background:var(--sf);box-shadow:var(--sh),0 0 0 2px var(--ac);display:grid;grid-template-columns:1fr 1fr 1fr;padding:14px 18px;gap:10px 18px;z-index:2}.k label{font-size:12.5px;color:var(--mut);line-height:1.3}.k label span{display:block;font:400 13.5px/1.4 var(--fm);color:var(--ink)}.k label.ed span{border-bottom:1.5px solid var(--ac);width:fit-content}.k div{grid-column:1/-1;display:flex;gap:8px;align-items:center;color:var(--mut)}.k button{padding:7px 13px;border-radius:var(--rb);background:var(--bg);color:var(--ink);font-weight:600}.k .y{background:var(--ac);color:var(--on);margin-left:auto}
.f{position:absolute;left:0;right:0;bottom:0;height:40px;background:var(--bg);border-top:1px solid var(--ln);display:flex;align-items:center;padding:0 16px;font:400 12.5px/1 var(--fm);gap:12px}.f u{text-decoration:none;color:var(--at)}.f span{margin-left:auto;font-family:var(--fd);color:var(--mut)}`,
  html: `
<header class="t"><b>shop</b><a class="on">orders</a><a>people</a><a>items</a><a>refunds</a>${wc('thin')}</header>
<table><colgroup><col width="66"><col width="170"><col width="92"><col width="120"><col></colgroup><tr>${each(['id', 'email', 'total', 'status', 'created'], h => `<th>${h}</th>`)}</tr>${each([['4120', 'ada@pinecone.dev', '64.00', 'paid', '26 Dec 09:14'], ['4119', 'jo@hallow.co', '18.50', 'paid', '26 Dec 08:52'], ['4118', '', '', '', ''], ['4117', '', '', '', ''], ['4116', '', '', '', ''], ['4115', '', '', '', ''], ['4114', '', '', '', ''], ['4113', 'liv@nordre.no', '31.20', 'refunded', '25 Dec 17:07'], ['4112', 'sam@bright.house', '12.00', 'paid', '25 Dec 16:40']], r => `<tr>${r.map(c => `<td>${c || ' '}</td>`).join('')}</tr>`)}</table>
<section class="k"><label>id<span>4118</span></label><label>email<span>kemi@osun.studio</span></label><label class="ed">total<span>228.00</span></label><label>status<span>held</span></label><label>created<span>26 Dec 08:31</span></label><label>note<span>null</span></label><div>1 change, not saved yet<button class="y">Save row</button><button>Put it back</button></div></section>
<footer class="f"><u>select</u> * <u>from</u> orders <u>limit</u> 500<span>4,120 rows in 6 ms</span></footer>`,
  do: ['The selected row swells into a panel laid over its neighbours, outlined by 2px in the accent.', 'Edited values are underlined and counted before saving.', 'The query that made the table is always at the foot.'],
  no: 'No connection tree, no icon per column type.',
});

app({
  id: 'sendbar', n: 'Send bar', fam: 'Developer', is: 'An API client built round one long request bar',
  p: ['Blue: 1a1c20 24272d e7eaef 7ea6e6 cda35c', 'Tangerine: 1c1b1b 272625 ebe8e6 e58c56 85b09a', 'Grass: 1a1d1a 252926 e7ebe7 82bb7c d79a60', 'Light: f3f2f1 ffffff 1c1b1b b04f14 23664a'],
  fd: 'Funnel Sans|400;500;600', fm: 'Red Hat Mono|400;500|monospace', v: { r: '12px', rb: '9px', bw: '0px', sh: 'none', sp: '10px' },
  css: `
.w{position:absolute;right:18px;top:15px;color:var(--mut)}.n{position:absolute;left:20px;top:12px;font-weight:500;font-size:14px}.n span{color:var(--mut);font-weight:400}
.b{position:absolute;left:14px;right:14px;top:44px;height:52px;background:var(--sf);border-radius:var(--r);display:flex;align-items:center;padding:6px;font:400 14px/1 var(--fm)}.b b{font-weight:500;padding:0 13px 0 12px;color:var(--at)}.b u{text-decoration:none;background:color-mix(in srgb,var(--ac2) 26%,var(--sf));padding:3px 5px;border-radius:4px;margin:0 1px}.b button{margin-left:auto;height:40px;padding:0 22px;background:var(--ac);color:var(--on);border-radius:var(--rb);font:600 14.5px/1 var(--fd)}.b button:hover{filter:brightness(1.08)}
.l{position:absolute;left:20px;top:112px;width:220px}.l nav{display:flex;gap:15px;color:var(--mut);margin-bottom:11px}.l nav .on{color:var(--ink);font-weight:500}
.l p{display:grid;grid-template-columns:86px 1fr 26px;align-items:center;border-top:1px solid var(--ln);height:36px;font:400 12.5px/1 var(--fm)}.l p span{color:var(--mut)}.l p i{width:26px;height:15px;border-radius:9px;background:var(--ln);position:relative}.l p i::after{content:"";position:absolute;left:3px;top:3px;width:9px;height:9px;border-radius:50%;background:var(--mut);transition:.2s}.l p i.on{background:var(--ac)}.l p i.on::after{left:14px;background:var(--on)}
.r{position:absolute;left:262px;right:0;top:112px;bottom:0;background:var(--sf);border-radius:var(--r) 0 0 0;padding:14px 18px;font:400 12.5px/20px var(--fm)}.r header{display:flex;gap:14px;align-items:center;font:400 13px/1 var(--fd);color:var(--mut);margin-bottom:12px}.r header b{font-weight:600;color:var(--on2);background:var(--ac2);padding:5px 9px;border-radius:6px}.r p{white-space:pre}.r s{text-decoration:none;color:var(--mut)}.r em{font-style:normal;color:var(--at)}
.r footer{position:absolute;left:18px;right:18px;bottom:14px;height:26px;display:flex;gap:2px;font:400 12px/26px var(--fd);color:var(--mut)}.r footer i{font-style:normal;flex:var(--w);background:var(--bg);color:var(--ib);padding-left:7px;overflow:hidden;white-space:nowrap}.r footer i:last-child{background:var(--ac2);color:var(--on2)}`,
  html: `
<div class="n">Find a parcel <span>in Deliveries</span></div><div class="w">${wc('plus')}</div><div class="b"><b>GET</b>api.ferry.dev/parcels/<u>id</u>/track<button>Send</button></div>
<section class="l"><nav><a class="on">Query</a><a>Headers 3</a><a>Body</a></nav><p>since<span>2026-12-01</span><i class="on"></i></p><p>limit<span>20</span><i class="on"></i></p><p>detail<span>full</span><i></i></p><p><span>Add one</span></p></section>
<section class="r"><header><b>200 Found</b>84 ms<span>1.4 KB</span></header><p>{</p><p>  <s>"parcel"</s>: <em>"FR-2207"</em>,</p><p>  <s>"where"</s>: <em>"Leeds depot"</em>,</p><p>  <s>"arrives"</s>: <em>"2026-12-28"</em>,</p><p>  <s>"stops"</s>: [ 4 <s>items</s> ]</p><p>}</p><footer><i style="--w:2">Look up</i><i style="--w:2.200">Connect</i><i style="--w:3">Waiting</i><i style="--w:1.600">Read</i></footer></section>`,
  do: ['The request bar is the biggest thing in the window, with Send built into its end.', 'Variables in the address are tinted where they sit.', 'Timing is a strip cut into its parts, under the answer.'],
  no: 'No collections tree, no tab soup.',
});

app({
  id: 'stepframe', n: 'Step frame', fam: 'Developer', is: 'A debugger with calls as nested frames you’re standing inside',
  p: ['Lavender: 1b1b20 27272d ebebf0 a7a0de cba364', 'Amber: 1c1b18 282723 ebe9e1 dba74c 80a5c2', 'Red clay: 1d1b1a 292624 eee8e5 da7b62 8ab09b', 'Light: f1f0eb ffffff 1c1b18 865a05 2a5d80'],
  fd: 'Gantari|400;500;600', fm: 'Source Code Pro|400;500|monospace', v: { r: '8px', rb: '50%', bw: '1.5px', sh: 'none', sp: '12px' },
  css: `
.w{position:absolute;right:16px;top:12px;color:var(--mut);z-index:3}
.f{position:absolute;border:1.5px solid var(--ln);border-radius:var(--r);background:var(--bg)}.f>b{position:absolute;left:12px;top:0;font:500 12.5px/26px var(--fm);color:var(--mut)}.f>span{position:absolute;right:12px;top:0;line-height:26px;font-size:12.5px;color:var(--mut)}
.f.on{background:var(--sf);border-color:var(--ac)}.f.on>b{color:var(--ink)}
.c{position:absolute;left:0;top:34px;right:0;font:400 12.5px/21px var(--fm)}.c p{white-space:pre;padding-left:14px}.c .x{background:var(--ac);color:var(--on)}.c em{font-style:normal;font-weight:500;margin-left:14px}
.v{position:absolute;right:16px;top:44px;width:166px;bottom:70px}.v h2{color:var(--mut);margin-bottom:4px}.v p{display:flex;justify-content:space-between;border-top:1px solid var(--ln);font:400 12.5px/28px var(--fm)}.v p.ch{color:var(--at)}.v h2+p+p+p+p+h2{margin-top:16px}
.d{position:absolute;left:0;right:0;bottom:0;height:58px;display:flex;align-items:center;gap:10px;padding:0 18px}.d button{width:34px;height:34px;border-radius:50%;background:var(--sf);display:grid;place-items:center;transition:.15s}.d button:hover{background:var(--ln)}.d button:first-child{background:var(--ac);color:var(--on);width:40px;height:40px}.d p{margin-left:8px;color:var(--mut)}.d p b{font-weight:600;color:var(--ink)}`,
  html: `
<div class="w">${wc('half')}</div><div class="f" style="left:16px;top:14px;width:386px;height:316px"><b>main</b><span>app.go 14</span></div><div class="f" style="left:28px;top:42px;width:362px;height:276px"><b>handle(req)</b><span>server.go 88</span></div>
<div class="f on" style="left:40px;top:70px;width:338px;height:236px"><b>price(items)</b><span>price.go 31</span><div class="c"><p>total := 0</p><p>for _, it := range items {</p><p>    total += it.cost</p><p class="x">    if it.off > 0 {<em>off is 15</em></p><p>        total -= it.off</p><p>    }</p><p>}</p><p>return total</p></div></div>
<aside class="v"><h2>In this frame</h2><p>total<span>4200</span></p><p class="ch">it.off<span>15</span></p><p>it.cost<span>1800</span></p><p>items<span>3 of them</span></p><h2>Watching</h2><p>total &lt; 0<span>false</span></p></aside>
<footer class="d"><button>${ic('M5 3l8 5-8 5z', 18)}</button><button>${ic('M2.500 9a5.500 5.500 0 0 1 11 0M13.500 4.500V9H9M8 12.500v1', 17)}</button><button>${ic('M8 2v8M4.500 6.500L8 10l3.500-3.500M8 13v1', 17)}</button><button>${ic('M8 10V2M4.500 5.500L8 2l3.500 3.500M8 13v1', 17)}</button><p>Paused on <b>line 31</b>, second time round</p></footer>`,
  do: ['Each call is a rounded frame drawn 12px inside the one that called it.', 'The paused line is solid accent with its value written on the end.', 'Four round buttons. The first is larger.'],
  no: 'No toolbars of tiny icons, no separate call stack list.',
});

app({
  id: 'threeway', n: 'Three way', fam: 'Developer', is: 'A merge tool where pieces flow into the middle from both sides',
  p: ['Blue and clay: 1b1c1e 252729 e8e9eb 7ea9da d98a5e', 'Green and rose: 1b1d1b 262826 e8eae8 86b886 cf8595', 'Teal and gold: 1a1d1d 252829 e7eaea 6bb3ae d0a457', 'Light: f0f1f2 ffffff 1b1c1e 255f9c a5491a'],
  fd: 'Reddit Sans|400;500;600', fm: 'Reddit Mono|400;500|monospace', v: { r: '4px', rb: '6px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
.h div{position:absolute;top:15px}.h b{font-weight:600;font-size:14px;display:block;line-height:1.25}.h span{color:var(--mut);font-size:12.5px}.h .wc{position:absolute;right:16px;top:16px;color:var(--mut)}
.c{position:absolute;top:64px;bottom:50px;background:var(--sf);font:400 12px/20px var(--fm);padding-top:10px}.c p{white-space:pre;padding:0 10px}.c .a{background:color-mix(in srgb,var(--ac) 30%,var(--sf))}.c .b{background:color-mix(in srgb,var(--ac2) 30%,var(--sf))}.c s{text-decoration:none;color:var(--mut)}
svg{position:absolute;top:64px}
.f{position:absolute;left:0;right:0;bottom:0;height:50px;display:flex;align-items:center;padding:0 16px;gap:8px;color:var(--mut)}.f button{padding:8px 14px;border-radius:var(--rb);background:var(--sf);color:var(--ink);font-weight:500}.f p+button{margin-left:auto}.f button:last-child{background:var(--ac);color:var(--on)}`,
  html: (() => { const L = (x, w, rows) => `<div class="c" style="left:${x}px;width:${w}px">${rows.map(([t, c]) => `<p class="${c || ''}">${t}</p>`).join('')}</div>`; return `
<header class="h"><div style="left:12px"><b>Yours</b><span>dark-mode</span></div><div style="left:214px"><b>Result</b><span>theme.css</span></div><div style="left:438px"><b>Theirs</b><span>main</span></div>${wc('x')}</header>
${L(0, 172, [[':root {'], ['  --ink: #111;'], ['  --gap: 8px;', 'a'], ['  --dim: #777;', 'a'], ['}'], [' '], ['body {'], ['  margin: 0;'], ['  color: inherit;'], ['}']])}
${L(204, 192, [[':root {'], ['  --ink: #111;'], ['  --gap: 8px;', 'a'], ['  --dim: #777;', 'a'], ['  --page: 640px;', 'b'], ['}'], [' '], ['body {'], ['  margin: 0;'], ['  color: var(--ink);', 'b'], ['}']])}
${L(428, 172, [[':root {'], ['  --ink: #111;'], ['  --page: 640px;', 'b'], ['}'], [' '], ['body {'], ['  margin: 0;'], ['  color: var(--ink);', 'b'], ['}']])}
<svg style="left:172px" width="32" height="276"><path d="M0 50h32v40H0z" fill="var(--ac)" opacity=".3"/></svg><svg style="left:396px" width="32" height="276"><g fill="var(--ac2)" opacity=".3"><path d="M32 50C16 50 16 90 0 90v20c16 0 16-40 32-40z"/><path d="M32 150c-16 0-16 40-32 40v20c16 0 16-40 32-40z"/></g></svg>
<footer class="f"><p>Both sides kept, 0 clashes left</p><button>Take all mine</button><button>Finish merge</button></footer>`; })(),
  do: ['Changed lines are joined to where they land with curved bands between columns.', 'Left is always the first accent, right the second. The result shows both.', 'The middle column is slightly wider and has no outline.'],
  no: 'No conflict markers in the text, no four toolbars.',
});

app({
  id: 'portlist', n: 'Port list', fam: 'Developer', is: 'Local services listed by their port number, set large',
  p: ['Mint: 1a1d1c 232826 e6ebe9 79c2a1 d8985f', 'Gold: 1c1b18 272520 ebe8df d8ac55 8aa9b9', 'Blue: 1a1c1f 24272b e7eaed 80b0e0 d4926a', 'Light: f2f5f3 ffffff 1a1d1c 1f6b4c 98500f'],
  fd: 'Familjen Grotesk|400;500;600;700', v: { r: '0px', rb: '99px', bw: '1px', sh: 'none', sp: '0px' },
  css: `
.h{position:absolute;left:22px;right:22px;top:0;height:48px;display:flex;align-items:center}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.r{position:relative;height:57px;display:grid;grid-template-columns:128px 1fr 118px 50px;align-items:center;padding:0 22px;border-top:1px solid var(--ln);transition:background .2s}.r:hover{background:var(--sf)}.r>b{font:500 38px/1 var(--fd);letter-spacing:-.05em}.r div b{font-weight:600;font-size:15px;display:block;line-height:1.25}.r div span{color:var(--mut)}
.r i{width:46px;height:26px;border-radius:var(--rb);background:var(--ln);position:relative;transition:.2s}.r i::after{content:"";position:absolute;left:4px;top:4px;width:18px;height:18px;border-radius:50%;background:var(--mut);transition:.2s}.r i.on{background:var(--ac)}.r i.on::after{left:24px;background:var(--on)}.r.off>b{color:var(--mut)}.r.e>b{color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.r.e i{background:var(--ac2)}.r.e i::after{left:24px;background:var(--on2)}
.a{position:absolute;left:0;right:0;top:48px}`,
  html: `
<header class="h"><span>6 services, 1 needs a look</span>${wc('pills')}</header><section class="a">
${each([['3000', 'Site', 'Started 2 h ago', [3, 5, 4, 8, 6, 9, 5, 7, 6, 8, 12, 7], ''], ['5432', 'Database', '412 MB in memory', [6, 6, 7, 6, 6, 7, 7, 6, 7, 6, 6, 7], ''], ['6379', 'Cache', 'Stopped by you', [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 'off'], ['8025', 'Mail catcher', '14 messages held', [1, 0, 3, 0, 0, 7, 2, 0, 1, 0, 5, 2], ''], ['9200', 'Search', 'Restarted 3 times in 5 min', [9, 12, 0, 8, 14, 0, 6, 13, 0, 5, 9, 14], 'e'], ['9001', 'Files', 'Started 2 h ago', [2, 2, 3, 2, 2, 2, 3, 2, 2, 5, 2, 2], '']], ([p, n, d, s, c]) => `<div class="r ${c}"><b>${p}</b><div><b>${n}</b><span>${d}</span></div>${svg(100, 22, s.map((v, i) => `<rect x="${i * 8}" y="${20 - v * 1.4}" width="5" height="${v * 1.4 + 1.5}" fill="var(--${c === 'e' ? 'ac2' : 'mut'})"/>`).join(''))}<i class="${c === 'off' ? '' : 'on'}"></i></div>`)}</section>`,
  do: ['The port number is the headline of each row at 38px, because that is what you type.', 'One switch per row, 46 by 26px. Trouble turns the number and switch the second accent.', 'Full-width rows with hairlines and no cards.'],
  no: 'No whale, no status pills, no nested groups.',
});

app({
  id: 'matchmark', n: 'Match mark', fam: 'Developer', is: 'A pattern tester that brackets each group under the text',
  p: ['Apricot: 1b1b1a 262524 ebe9e6 e0986a 7eaecb', 'Leaf: 1a1c1a 252825 e8ebe7 94bf7c d28d9e', 'Violet: 1b1a1e 26252b eae9ee ab98dc 7fb9a6', 'Light: f5f4f2 ffffff 1b1b1a a4501b 21608a'],
  fd: 'Rubik|400;500;600', fm: 'Spline Sans Mono|400;500|monospace', v: { r: '6px', rb: '6px', bw: '2px', sh: 'none', sp: '8px' },
  css: `
.w{position:absolute;right:20px;top:16px;color:var(--mut)}
.p{position:absolute;left:24px;top:22px;font:400 25px/1.3 var(--fm);letter-spacing:-.03em}.p b{font-weight:500;color:var(--at)}.p u{text-decoration:none;font-weight:500;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.p s{text-decoration:none;color:var(--mut)}
.e{position:absolute;left:24px;top:62px;color:var(--mut);font-size:14px}.e b{font-weight:500;color:var(--ink)}
.t{position:absolute;left:0;right:0;top:104px;height:196px;background:var(--sf);padding:16px 24px;font:400 15px/44px var(--fm)}.t p{white-space:pre;height:44px}
.t i{font-style:normal;position:relative;display:inline-block;line-height:24px;color:var(--c)}.t i::after{content:"";position:absolute;left:0;right:0;top:24px;border:2px solid var(--k);border-top:0;height:6px}.t i::before{content:attr(data-g);position:absolute;left:0;right:0;top:35px;font:500 11.5px/1 var(--fd);text-align:center}.t .a{--k:var(--ac);--c:var(--at)}.t .b{--k:var(--ac2);--c:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.t s{text-decoration:none;color:var(--mut)}
.r{position:absolute;left:24px;right:24px;bottom:20px;display:flex;align-items:flex-end;justify-content:space-between}.r p{color:var(--mut);line-height:1.4}.r p b{color:var(--ink);font-weight:500;font-family:var(--fm);font-size:15px}.r button{background:var(--ac);color:var(--on);font-weight:500;padding:9px 16px;border-radius:var(--rb)}`,
  html: `
<div class="w">${wc('corner')}</div><h1 class="p"><b>(\\w+)</b><s>@</s><u>(\\w+\\.\\w+)</u></h1><p class="e">Any word, an at sign, then <b>a word with one dot in it</b></p>
<section class="t"><p>Send it to <i class="a" data-g="1">dana</i>@<i class="b" data-g="2">mail.com</i> before noon,</p><p>copy <i class="a" data-g="1">hiro</i>@<i class="b" data-g="2">keel.dev</i> and <i class="a" data-g="1">accounts</i>@<i class="b" data-g="2">keel.dev</i>.</p><p><s>Not me@localhost, that one has no dot.</s></p><p><s>Paste more text to test</s></p></section>
<footer class="r"><p>Replace with<br><b>$1 at $2</b></p><p>3 matches<br>in 0.2 ms</p><button>Copy pattern</button></footer>`,
  do: ['Groups are marked by 2px brackets under the words, numbered, in the two accents.', 'The pattern is the headline and is explained in one sentence.', 'Lines that don’t match go quiet instead of red.'],
  no: 'No cheat sheet panel, no highlighted blocks of yellow.',
});

app({
  id: 'flamestack', n: 'Flame stack', fam: 'Developer', is: 'A profiler where time is width and calls hang downward',
  p: ['Ember: 1c1a19 272423 ece7e3 dc8052 c9a56a', 'Deep blue: 191b1f 24272d e6e9ee 7195d6 74b1ae', 'Olive: 1b1c18 262722 e9eae1 aab257 c98a5a', 'Light: f6f3f0 ffffff 1c1a19 b14a1a 7d5a14'],
  fd: 'Barlow|400;500;600', v: { r: '2px', rb: '5px', bw: '0px', sh: 'none', sp: '2px' },
  css: `
font-size:14px;
.h{position:absolute;left:20px;right:20px;top:14px;display:flex;align-items:baseline;gap:12px}.h b{font:600 30px/1 var(--fd);letter-spacing:-.03em}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut);align-self:center}
.f{position:absolute;left:20px;right:20px;top:64px;height:228px}.f i{position:absolute;height:26px;border-radius:var(--r);font:500 13px/26px var(--fd);padding:0 8px;overflow:hidden;white-space:nowrap;left:calc(var(--x)*1%);width:calc(var(--w)*1% - 2px);top:calc(var(--d)*28px);background:color-mix(in srgb,var(--ac) calc(var(--h)*1%),var(--ln));color:var(--ink);transition:filter .15s;cursor:pointer}.f i.hot{color:var(--on);background:var(--ac)}.f i.b{background:var(--ac2);color:var(--on2)}.f i:hover{filter:brightness(1.15)}
.d{position:absolute;left:0;right:0;bottom:0;height:78px;background:var(--sf);display:grid;grid-template-columns:1.5fr 1fr 1fr auto;align-items:center;padding:0 20px;gap:18px}.d b{display:block;font-weight:600;font-size:16px;line-height:1.25}.d span{color:var(--mut)}.d button{padding:9px 14px;background:var(--ink);color:var(--sf);border-radius:var(--rb);font-weight:600}.d button:hover{background:var(--ac);color:var(--on)}`,
  html: `
<header class="h"><b>412 ms</b><span>to open the orders page, 38% of it in one place</span>${wc('line')}</header>
<section class="f">${each([[0, 0, 100, 0, 'render page'], [1, 0, 26, 8, 'read session'], [1, 26, 62, 26, 'load orders'], [1, 88, 12, 6, 'layout'], [2, 0, 17, 10, 'decrypt'], [2, 17, 9, 4, 'parse'], [2, 26, 48, 48, 'fetch each customer'], [2, 74, 14, 16, 'sort'], [3, 26, 38, 0, 'query', 'hot'], [3, 64, 10, 30, 'decode'], [3, 2, 9, 14, 'aes'], [4, 26, 12, 70, 'wait'], [4, 38, 12, 70, 'wait'], [4, 50, 14, 70, 'wait'], [4, 64, 8, 22, 'json'], [5, 27, 7, 90, 'net'], [5, 39, 7, 90, 'net'], [5, 51, 8, 90, 'net'], [6, 51, 6, 0, 'dns', 'b']], ([d, x, w, h, n, c]) => `<i class="${c || ''}" style="--d:${d};--x:${x};--w:${w};--h:${h}">${w > 5.7 ? n : ''}</i>`)}</section>
<footer class="d"><div><b>query</b><span>orders.js, line 61</span></div><div><b>157 ms</b><span>all together</span></div><div><b>24 times</b><span>once would do</span></div><button>Open the line</button></footer>`,
  do: ['Bars are 26px tall with 2px gaps. Width is time and the tint deepens with heat.', 'Only the slowest call is solid accent.', 'The foot explains the chosen bar: where, how long, how often.'],
  no: 'No random warm colours, no legend.',
});

app({
  id: 'bytegrid', n: 'Byte grid', fam: 'Developer', is: 'A hex viewer that labels regions of a file with outlines',
  p: ['Cyan grey: 1a1c1d 232627 e5e9ea 74b6c4 d6a05c', 'Moss: 1a1c18 242720 e6e9df a2b767 c78d6a', 'Rose: 1d1a1b 282425 eee7e8 d8899a 8bafb0', 'Light: fafbfb eef1f1 1a1c1d 1a6373 8c540c'],
  fd: 'IBM Plex Sans Condensed|400;500;600', fm: 'IBM Plex Mono|400;500|monospace', v: { r: '4px', rb: '4px', bw: '1.5px', sh: 'none', sp: '0px' },
  css: `
.h{position:absolute;left:20px;right:20px;top:14px;display:flex;gap:12px;font-size:14px}.h b{font-weight:600}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.g{position:absolute;left:20px;top:50px;font:400 13px/24px var(--fm);display:grid;grid-template-columns:44px repeat(8,26px) 14px repeat(8,26px)}.g i{font-style:normal;text-align:center}.g i:nth-child(18n+1){text-align:left;color:var(--mut);font-size:12px}.g .z{color:var(--mut);opacity:.75}.g i:hover{background:var(--ln)}
.g .sel{background:var(--ac);color:var(--on);opacity:1}
svg.o{position:absolute;left:20px;top:50px;pointer-events:none}
.k{position:absolute;right:20px;top:50px;width:62px;font:400 13px/24px var(--fm);white-space:pre;color:var(--mut)}
.f{position:absolute;left:0;right:0;bottom:0;height:88px;background:var(--sf);display:grid;grid-template-columns:repeat(4,auto) 1fr;gap:26px;padding:0 20px;align-items:center}.f p{color:var(--mut);line-height:1.35}.f b{display:block;font:500 16px/1.3 var(--fm);color:var(--ink)}.f p:first-child b{color:var(--at)}.f p:last-child{text-align:right}`,
  html: (() => { const H = '89504e470d0a1a0a0000000d4948445200000200000001800806000000f478d4fa0000000467414d410000b18f0bfc61050000000970485973000016250000162501495224f00000ffa549444154785eed9d'; const r = rnd(77); const b = []; for (let i = 0; i < 144; i++) b.push(H.substr(i * 2, 2) || Math.floor(r() * 256).toString(16).padStart(2, '0')); return `
<header class="h"><b>logo.png</b><span>71,204 bytes, picture</span>${wc('half')}</header>
<section class="g">${rep(9, l => `<i>${(l * 16).toString(16).padStart(4, '0')}</i>` + b.slice(l * 16, l * 16 + 16).map((x, c) => (c === 8 ? '<i></i>' : '') + `<i class="${x === '00' ? 'z' : ''} ${l === 1 && c < 4 ? 'sel' : ''}">${x}</i>`).join(''))}</section>
${svg(480, 216, '<g fill="none" stroke-width="1.500"><rect x="45" y="1" width="206" height="22" rx="4" stroke="var(--ac2)"/><path d="M46 71V29a4 4 0 0 1 4-4M50 47" stroke="none"/><path d="M270 5a4 4 0 0 1 4-4h196a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H274a4 4 0 0 1-4-4z" stroke="var(--ac)"/><path d="M45 29a4 4 0 0 1 4-4h422a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H51" stroke="var(--ac)"/><path d="M45 29v14a4 4 0 0 0 4 4h4" stroke="var(--ac)"/></g>', 'class="o"')}
<p class="k">${['.PNG....', '....x...', '..gAMA..', '...pHYs.', '%..%.IR.', '.IDATx^.', '.k@..!s.', 'w..2h.P.', '..,.C...'].join('\n')}</p>
<footer class="f"><p><b>512</b>Width</p><p><b>384</b>Height</p><p><b>8 bit</b>Each colour</p><p><b>Yes</b>See-through</p><p><b>0010 to 0013</b>4 bytes picked</p></footer>`; })(),
  do: ['Regions are outlined with 1.5px rounded boxes that follow the rows. No filled blocks.', 'Zero bytes are dimmed so structure stands out.', 'The foot translates the header into plain facts.'],
  no: 'No green text, no ruler clutter.',
});

app({
  id: 'jsonfold', n: 'Fold tree', fam: 'Developer', is: 'A JSON viewer with nested blocks that fold like paper',
  p: ['Wheat: 1b1b19 262623 ebe9e2 d4ac62 87abc0', 'Rose: 1c1b1c 272527 ece9eb cd8a9f 97b184', 'Aqua: 1a1d1e 252829 e7ebec 71b7bd d59b64', 'Light: f2f1ec ffffff 1b1b19 83590a 285d79'],
  fd: 'Wix Madefor Text|400;500;600', fm: 'Martian Mono|300;400|monospace', v: { r: '6px', rb: '5px', bw: '0px', sh: 'none', sp: '4px' },
  css: `
.h{position:absolute;left:18px;right:18px;top:0;height:46px;display:flex;align-items:center;gap:5px;color:var(--mut)}.h a{padding:3px 8px;border-radius:var(--rb)}.h a:hover{background:var(--sf);color:var(--ink)}.h a:last-of-type{color:var(--ink);font-weight:500}.h .wc{margin-left:auto}
.b{border-radius:var(--r);padding:5px 6px 6px 12px;background:var(--sf);margin-top:4px}.b .b{background:var(--bg)}.b .b .b{background:var(--sf)}
.w{position:absolute;left:18px;right:18px;top:42px;font:400 11.500px/22px var(--fm);letter-spacing:-.03em}.w p{display:flex;gap:10px}.w p span{color:var(--mut);width:88px;white-space:nowrap}.w p b{font-weight:400;color:var(--at)}.w p i{font-style:normal;color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.w p.t{color:var(--ink);cursor:pointer}.w p.t::before{content:"";width:8px;height:6px;background:var(--mut);clip-path:polygon(0 0,100% 0,50% 100%);margin:9px 0 0}.w p.t.c::before{rotate:-90deg}.w p em{font-style:normal;color:var(--mut);margin-left:auto;padding-right:6px;font-family:var(--fb);font-size:12.500px;letter-spacing:0}
.f{position:absolute;left:18px;right:18px;bottom:14px;display:flex;align-items:center;color:var(--mut)}.f b{font:400 12px/1 var(--fm);color:var(--ink);letter-spacing:-.04em}.f button{margin-left:auto;padding:7px 12px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600}`,
  html: `
<header class="h"><a>order.json</a>/<a>customer</a>/<a>address</a>${wc('ring')}</header>
<section class="w"><div class="b"><p><span>id</span><i>4118</i></p><p><span>placed</span><b>"2026-12-26T08:31:00Z"</b></p><p class="t">customer<em>4 fields</em></p><div class="b"><p><span>name</span><b>"Kemi Balogun"</b></p><p><span>member</span><i>true</i></p><p class="t">address<em>3 fields</em></p><div class="b"><p><span>street</span><b>"14 Harbour Row"</b></p><p><span>city</span><b>"Bristol"</b></p></div></div><p class="t c">items<em>3 things</em></p><p class="t c">payment<em>5 fields</em></p></div></section>
<footer class="f"><b>customer.address.city</b><button>Copy path</button></footer>`,
  do: ['Depth is shown by alternating two greys, 12px in at a time. No braces, no guide lines.', 'Folded parts say what is inside them in words.', 'The path to the chosen value is always ready to copy.'],
  no: 'No line numbers, no syntax rainbow, no plus and minus boxes.',
});

app({
  id: 'testgrid', n: 'Test grid', fam: 'Developer', is: 'Every test as one square, with the failure pulled out',
  p: ['Lime grey: 1b1c1a 262725 e9eae6 9dbb6a dd7f66', 'Teal and clay: 1a1d1d 252829 e7eaea 69b0a3 da845c', 'Blue and gold: 1a1c1f 24272b e7e9ec 78a3d8 dda94e', 'Light: f2f2ef ffffff 1b1c1a 4d6e14 b03b20'],
  fd: 'Urbanist|400;500;600;700', fm: 'Fragment Mono|400|monospace', v: { r: '3px', rb: '8px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
.l{position:absolute;left:22px;top:20px;bottom:20px;width:250px}.l h1{font:600 34px/1 var(--fd);letter-spacing:-.04em}.l h1+p{color:var(--mut);font-size:14px;margin:5px 0 18px}
.g{display:grid;grid-template-columns:repeat(17,1fr);gap:3px}.g i{aspect-ratio:1;border-radius:var(--r);background:var(--ac);transition:scale .15s}.g i:nth-child(3n){opacity:.85}.g i:nth-child(7n){opacity:.7}.g i.x{background:var(--ac2);opacity:1;outline:2px solid var(--ink);outline-offset:1px}.g i.s2{background:var(--ln);opacity:1}.g i:hover{scale:1.4}
.r{position:absolute;right:0;top:0;bottom:0;width:302px;background:var(--sf);padding:20px 22px}.r .wc{margin:0 0 18px auto;color:var(--mut)}.r b{font-weight:600;font-size:17px;line-height:1.25;letter-spacing:-.02em;display:block}.r b+p{color:var(--mut);margin:4px 0 14px}
.c{font:400 12.5px/1.6 var(--fm);background:var(--bg);color:var(--ib);border-radius:var(--rb);padding:11px 14px;margin-bottom:12px}.c span{display:block;color:var(--mb)}.c em{font-style:normal;color:var(--mb);display:inline-block;width:76px}
.r div:last-child{position:absolute;left:22px;right:22px;bottom:20px;display:flex;gap:8px}.r button{height:38px;border-radius:var(--rb);font-weight:600;padding:0 15px;background:var(--bg);color:var(--ib)}.r button:first-child{background:var(--ac2);color:var(--on2);flex:1;text-align:center}
svg.j{position:absolute;pointer-events:none}`,
  html: `
<section class="l"><h1>220 of 221</h1><p>passed in 6 seconds, 9 skipped</p><div class="g">${rep(238, i => `<i class="${i === 98 ? 'x' : [30, 31, 32, 150, 151, 152, 153, 201, 202].includes(i) ? 's2' : i > 229 ? 's2' : ''}" ${i > 229 ? 'style="visibility:hidden"' : ''}></i>`)}</div></section>
<section class="r">${wc('chev')}<b>Refund is never more than was paid</b><p>refunds.test.ts, passed yesterday</p><div class="c"><em>expected</em>18.50<br><em>got</em>185.00<span>line 42</span></div><p style="color:var(--mut)">Failing since “Round to pence”, 40 minutes ago.</p><div><button>Open line 42</button><button>Run again</button></div></section>`,
  do: ['One 11px square per test. A wall of colour means good.', 'A failure is the second accent with a ring, and is explained on the right in full.', 'Skipped tests are the line colour.'],
  no: 'No ticks and crosses list, no percentage ring.',
});
}

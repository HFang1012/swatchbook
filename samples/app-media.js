/* Desktop apps: sound, picture and reading */
{
const PLAY = 'M5 2.500l8.500 5.500L5 13.500z', PAUSE = 'M4 2.500h3v11H4zM9 2.500h3v11H9z';
const solid = (d, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="currentColor"><path d="${d}"/></svg>`;
const wave = (n, seed, f = () => 1) => { const r = rnd(seed); return Array.from({ length: n }, (_, i) => Math.max(.06, (.35 + .65 * r()) * f(i / n))); };

app({
  id: 'coverwall', n: 'Cover wall', fam: 'Media', is: 'A music library with generated covers and one long now-playing bar',
  p: ['Clay and slate: 1b1b1b 272727 eae8e5 d27c54 7a97ab', 'Olive and rose: 1b1c18 272922 e9eadf aab25c c5818f', 'Blue and sand: 1a1c1f 25292e e7eaed 6f9fd0 cda66c', 'Light: eeedeb ffffff 1b1b1b b04a1e 3f667f'],
  fd: 'Schibsted Grotesk|400;500;600;700', v: { r: '0px', rb: '99px', bw: '0px', sh: 'none', sp: '10px' },
  css: `
.g{position:absolute;left:18px;right:18px;top:52px;display:grid;grid-template-columns:repeat(6,1fr);gap:13px 10px}.g a{font-weight:600;line-height:1.3;font-size:12.5px}.g a svg{width:100%;height:auto;margin-bottom:6px;transition:translate .2s}.g a:hover svg{translate:0 -4px}.g a span{display:block;font-weight:400;color:var(--mut)}.g .on{color:var(--at)}
.h{position:absolute;left:18px;right:18px;top:0;height:52px;display:flex;align-items:center;gap:16px;color:var(--mut)}.h b{font-weight:700;font-size:17px;letter-spacing:-.03em;color:var(--ink)}.h a.on{color:var(--ink)}.h .wc{margin-left:auto}
.p{position:absolute;left:0;right:0;bottom:0;height:62px;background:var(--sf);display:flex;align-items:center;gap:14px;padding:0 18px}.p button{width:38px;height:38px;border-radius:50%;background:var(--ac);color:var(--on);display:grid;place-items:center}.p b{font-weight:600;display:block;line-height:1.3}.p span{color:var(--mut)}.p div{width:122px}.p em{font-style:normal;color:var(--mut);font-size:12.5px}`,
  html: (() => { const C = ['<rect width="100" height="100" fill="var(--ac)"/><circle cx="50" cy="50" r="34" fill="var(--bg)"/><circle cx="50" cy="50" r="14" fill="var(--ink)"/>', '<rect width="100" height="100" fill="var(--sf)"/><path d="M0 70h100v6H0zM0 82h100v4H0zM0 91h100v3H0z" fill="var(--ink)"/><circle cx="68" cy="42" r="20" fill="var(--ac2)"/>', '<rect width="100" height="100" fill="var(--ink)"/><path d="M0 100L50 14l50 86z" fill="var(--ac2)"/><path d="M50 14l50 86H50z" fill="var(--bg)"/>', '<rect width="100" height="100" fill="var(--ac2)"/><path d="M20 0h12v100H20zM44 0h12v100H44zM68 0h12v100H68z" fill="var(--bg)"/>', '<rect width="100" height="100" fill="var(--sf)"/><path d="M10 90a40 40 0 0 1 40-40 40 40 0 0 0 40-40" fill="none" stroke="var(--ac)" stroke-width="13"/>', '<rect width="100" height="100" fill="var(--mut)"/><path d="M0 0h50v50H0zM50 50h50v50H50z" fill="var(--bg)"/>', '<rect width="100" height="100" fill="var(--ac)"/><path d="M0 100V50a50 50 0 0 1 100 0v50z" fill="var(--ink)"/><path d="M26 100V56a24 24 0 0 1 48 0v44z" fill="var(--ac)"/>', '<rect width="100" height="100" fill="var(--bg)"/><circle cx="34" cy="50" r="26" fill="var(--ink)"/><circle cx="66" cy="50" r="26" fill="var(--ac)" style="mix-blend-mode:normal" opacity=".92"/>', '<rect width="100" height="100" fill="var(--ink)"/><path d="M14 14h22v72H14zM46 14h40v22H46zM46 46h40v40H46z" fill="var(--ac)"/>', '<rect width="100" height="100" fill="var(--ac2)"/><path d="M50 10l40 40-40 40-40-40z" fill="var(--ink)"/><path d="M50 32l18 18-18 18-18-18z" fill="var(--ac2)"/>', '<rect width="100" height="100" fill="var(--sf)"/><path d="M0 0h100L0 100z" fill="var(--mut)"/><circle cx="50" cy="50" r="17" fill="var(--ac)"/>', '<rect width="100" height="100" fill="var(--ink)"/><path d="M0 22h62v14H0zM38 46h62v14H38zM0 70h62v14H0z" fill="var(--ac2)"/>']; const N = [['Low Tide', 'Mara Voss'], ['Northbound', 'Elder Ray'], ['Halves', 'Twin Pine'], ['Fence Songs', 'Joss'], ['Bends', 'Ode & Co'], ['Checks', 'Pavlo'], ['Doorway', 'Ines Kerr'], ['Overlap', 'The Pair'], ['Blocks', 'Ferro'], ['Kite', 'Anouk'], ['Noon', 'Oba'], ['Shelves', 'Ruth Lam']]; const w = wave(76, 5, t => .5 + .5 * Math.sin(t * 9 + 1) ** 2); return `
<header class="h"><b>Albums</b><a class="on">New first</a><a>By name</a><a>By colour</a>${wc('line')}</header>
<section class="g">${C.map((c, i) => `<a class="${i === 6 ? 'on' : ''}">${svg(100, 100, c)}${N[i][0]}<span>${N[i][1]}</span></a>`).join('')}</section>
<footer class="p"><button>${solid(PAUSE)}</button><div><b>Hallway Light</b><span>Ines Kerr</span></div>${svg(304, 34, w.map((v, i) => `<rect x="${i * 4}" y="${17 - v * 16}" width="2.500" height="${v * 32}" fill="var(--${i < 31 ? 'ac' : 'ln'})"/>`).join(''))}<em>1:42</em></footer>`; })(),
  do: ['Covers are square, unrounded, and built from two or three shapes in the palette.', 'The playing album is marked by colour in its name only.', 'The bar at the foot is the song’s own waveform.'],
  no: 'No sidebar of playlists, no rounded covers, no blurred backdrop.',
});

app({
  id: 'cutline', n: 'Cut line', fam: 'Media', is: 'A video editor where clips are blocks of picture and sound',
  p: ['Violet: 1b1a1e 26252b eae9ee a18dd9 d0a35c', 'Tomato grey: 1b1b1c 252527 e9e9ea dd7b62 86a7c6', 'Mint: 1a1d1c 232826 e6eae8 72bfa0 d6a059', 'Light: e9e9ea ffffff 1b1b1c b33f26 2f5f8c'],
  fd: 'Geist|400;500;600', fm: 'Geist Mono|400;500|monospace', v: { r: '5px', rb: '7px', bw: '1px', sh: 'none', sp: '3px' },
  css: `
.v{position:absolute;left:12px;top:12px;width:348px;height:196px;border-radius:var(--rb);overflow:hidden;background:var(--sf)}
.i{position:absolute;left:378px;right:16px;top:12px}.i .wc{margin:2px 0 16px auto;color:var(--mut)}.i b{font-weight:600;font-size:15px;letter-spacing:-.02em}.i>p{color:var(--mut);margin-bottom:9px}.i dl{margin:0}.i dl div{display:grid;grid-template-columns:62px 1fr 34px;align-items:center;height:28px}.i dt{color:var(--mut)}.i dd{margin:0;text-align:right;font:400 12.5px/1 var(--fm)}.i i{height:4px;border-radius:2px;background:linear-gradient(90deg,var(--ink) calc(var(--v)*1%),var(--ln) 0)}
.t{position:absolute;left:0;right:0;top:220px;bottom:0;background:var(--sf);overflow:hidden}
.t .r{position:absolute;left:0;right:0;top:0;height:24px;font:400 12px/24px var(--fm);color:var(--mut)}.t .r span{position:absolute}
.c{position:absolute;height:46px;border-radius:var(--r);overflow:hidden;background:var(--bg);color:var(--ib);font-weight:500;font-size:12px}.c svg{position:absolute;left:0;top:0}.c b{position:absolute;left:7px;top:5px;font-weight:500;background:var(--bg);padding:0 5px;border-radius:3px}.c.on{outline:2px solid var(--ac);outline-offset:0}.c.x{height:20px;background:var(--ac2);color:var(--on2);line-height:20px;padding-left:9px}
.h{position:absolute;left:266px;top:0;bottom:0;width:2px;background:var(--ink)}.h::before{content:"0:42";position:absolute;left:-19px;top:3px;background:var(--ink);color:var(--sf);font:500 12px/18px var(--fm);padding:0 5px;border-radius:4px}`,
  html: (() => { const S = ['<path d="M0 0h70v46H0z" fill="var(--ln)"/><path d="M0 46l24-26 20 18 10-9 16 17z" fill="var(--mut)"/>', '<path d="M0 0h70v46H0z" fill="var(--mut)"/><circle cx="35" cy="22" r="12" fill="var(--ac)"/><path d="M10 46a25 18 0 0 1 50 0z" fill="var(--bg)"/>', '<path d="M0 0h70v46H0z" fill="var(--bg)"/><path d="M0 30h70v16H0z" fill="var(--ln)"/><path d="M16 30V12h12v18zM36 30V18h20v12z" fill="var(--mut)"/>']; const clip = (x, y, w, k, n, on) => `<div class="c ${on ? 'on' : ''}" style="left:${x}px;top:${y}px;width:${w}px"><svg width="${w}" height="46"><defs><pattern id="cl${k}${x}" width="70" height="46" patternUnits="userSpaceOnUse">${S[k]}</pattern></defs><rect width="${w}" height="46" fill="url(#cl${k}${x})"/></svg><b>${n}</b></div>`; const w = wave(190, 9, t => .4 + .6 * Math.abs(Math.sin(t * 11))); return `
<section class="v">${svg(348, 196, '<path d="M0 0h348v196H0z" fill="var(--mut)"/><circle cx="196" cy="78" r="46" fill="var(--ac)"/><path d="M96 196a100 82 0 0 1 200 0z" fill="var(--bg)"/><path d="M150 60a46 46 0 0 1 92 0z" fill="var(--ink)"/><path d="M24 160h92v8H24zM24 174h60v8H24z" fill="var(--ink)"/>')}</section>
<aside class="i">${wc('thin')}<b>Rosa at the bench</b><p>Clip 2, 14 seconds</p><dl>${each([['Light', 62], ['Contrast', 48], ['Warmth', 71], ['Volume', 84]], ([n, v]) => `<div><dt>${n}</dt><i style="--v:${v}"></i><dd>${v}</dd></div>`)}</dl></aside>
<section class="t"><p class="r">${each(['0:15', '0:30', '0:45', '1:00', '1:15'], (t, i) => `<span style="left:${70 + i * 112}px">${t}</span>`)}</p><div class="c x" style="left:60px;top:27px;width:122px">Rosa, joiner</div><div class="c x" style="left:384px;top:27px;width:92px">The shop</div>${clip(-8, 52, 148, 0, 'Street')}${clip(143, 52, 236, 1, 'Rosa at the bench', 1)}${clip(382, 52, 240, 2, 'Workshop')}<div class="c" style="left:-8px;top:102px;width:630px;height:52px">${svg(630, 52, w.map((v, i) => `<rect x="${i * 3.3}" y="${26 - v * 20}" width="2" height="${v * 40}" fill="var(--${i > 42 && i < 118 ? 'ac' : 'mut'})"/>`).join(''))}</div><i class="h"></i></section>`; })(),
  do: ['Clips tile their own frame as a pattern, with a small name plate.', 'The selected clip has a 2px ring, and its sound below turns the same colour.', 'The timeline runs off both edges of the window.'],
  no: 'No track headers with ten toggles, no panels docked on panels.',
});

app({
  id: 'loupe', n: 'Loupe', fam: 'Media', is: 'A photo picker with a round magnifier and keep-or-drop marks',
  p: ['Neutral: 1a1a1a 262626 e8e8e7 d9a65a 8a9dad', 'Warm: 1c1a19 282523 ebe7e4 d98866 9aa88a', 'Cool: 191c1e 25292c e6e9eb 7fb5cf c79b72', 'Light: dcdcdb f8f8f7 1a1a1a c78f2e 536a7d'],
  fd: 'Albert Sans|400;500;600', v: { r: '0px', rb: '50%', bw: '4px', sh: '0 12px 34px rgb(0 0 0/.5)', sp: '4px' },
  css: `
.m{position:absolute;left:0;top:0;width:600px;height:316px;overflow:hidden}.m>svg{position:absolute;left:0;top:0}
.o{position:absolute;left:330px;top:52px;width:196px;height:196px;border-radius:50%;overflow:hidden;border:4px solid var(--ink);box-shadow:var(--sh)}.o>svg{position:absolute;left:-894px;top:-468px}
.w{position:absolute;right:18px;top:16px;color:var(--bg)}
.n{position:absolute;left:18px;top:14px;color:var(--bg);font-weight:600;font-size:14px}
.s2{position:absolute;left:0;right:0;bottom:0;height:70px;display:flex;gap:4px;background:var(--bg)}.s2 i{flex:1;position:relative;overflow:hidden;margin-top:4px;transition:.2s;cursor:pointer}.s2 i>svg{position:absolute;left:50%;top:0;translate:-50%}.s2 i.x{opacity:.3}.s2 i.on{flex:1.500;margin-top:-6px;outline:3px solid var(--ac);z-index:1}.s2 i.kp::after{content:"";position:absolute;left:6px;bottom:6px;width:12px;height:12px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 2px var(--bg)}
.k{position:absolute;left:18px;bottom:90px;display:flex;gap:7px}.k button{height:36px;padding:0 16px;background:var(--bg);color:var(--ib);font-weight:600;border-radius:99px}.k button:first-child{background:var(--ac);color:var(--on)}`,
  html: (() => { const P = (w, h, a = 0) => svg(w, h, `<svg viewBox="0 0 600 316" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><path d="M0 0h600v316H0z" fill="var(--ac2)"/><circle cx="${420 - a * 34}" cy="${120 - a * 6}" r="44" fill="var(--ink)"/><path d="M0 230L${120 + a * 20} 120l110 96 90-76 120 90 80-50 80 60v90H0z" fill="var(--mut)"/><path d="M0 270c90-40 160-20 260 0s220 10 340-24v70H0z" fill="var(--bg)"/><path d="M${396 + a * 14} 268v-34h30v34zM${392 + a * 14} 236l19-17 19 17z" fill="var(--ac)"/><path d="M${406 + a * 14} 268v-14h9v14z" fill="var(--bg)"/></svg>`); return `
<section class="m">${P(600, 316)}<div class="o">${P(1500, 790)}</div></section><p class="n">Lake house, 6 of 31</p><div class="w">${wc('x')}</div><div class="k"><button>Keep</button><button>Drop</button><button>Next to its twin</button></div>
<nav class="s2">${rep(10, i => `<i class="${i === 5 ? 'on' : i === 2 || i === 7 ? 'x' : i === 1 || i === 4 ? 'kp' : ''}">${P(128, 70, i - 5)}</i>`)}</nav>`; })(),
  do: ['The picture is the window. Controls float on it in solid dark pills.', 'The loupe is a 196px circle at 2.5 times, with a 4px rim.', 'Dropped frames fade to 30%. Kept ones carry a dot.'],
  no: 'No star ratings, no histogram, no side panels.',
});

app({
  id: 'slimplayer', n: 'Slim player', fam: 'Media', is: 'Three sizes of the same small music player on a desktop',
  p: ['Lagoon: 1a1d1e 272b2c e6eaeb 62b0b4', 'Coral: 1c1c1d 2a2a2b eae9e8 e07f66', 'Gold: 1c1b18 2a2824 ebe8df dcae55', 'Light: d9d9d8 fbfbfa 1c1c1d b13d24'],
  fd: 'Onest|400;500;600', v: { r: '20px', rb: '99px', bw: '0px', sh: '0 16px 40px rgb(0 0 0/.4)', sp: '18px' },
  css: `
.k{position:absolute;background:var(--sf);color:var(--ink);box-shadow:var(--sh);overflow:hidden}.k b{font-weight:600;letter-spacing:-.015em}.k span{color:var(--mut)}
.a{left:40px;top:40px;width:242px;height:310px;border-radius:var(--r);padding:0 20px 18px}.a svg.c{position:absolute;left:0;top:0}.a div{position:absolute;left:20px;right:20px;bottom:18px}.a b{font-size:18px;display:block;line-height:1.25}
.p{display:flex;align-items:center;gap:16px;margin-top:14px;position:static!important}.p button{color:var(--ink)}.p button:nth-child(2){width:48px;height:48px;border-radius:50%;background:var(--ac);color:var(--on);display:grid;place-items:center}.p .wc{margin-left:auto;color:var(--mut)}
.b{left:318px;top:40px;width:242px;height:84px;border-radius:var(--rb);display:flex;align-items:center;gap:13px;padding:0 24px 0 9px}.b svg.d{flex:none}.b b{display:block;line-height:1.3}.b button{margin-left:auto}
.c1{left:318px;top:152px;width:112px;height:42px;border-radius:var(--rb);display:flex;align-items:center;justify-content:center;gap:14px;background:var(--ac);color:var(--on)}
.q{left:318px;top:222px;width:242px;height:128px;border-radius:var(--r);padding:14px 18px}.q p{display:flex;justify-content:space-between;line-height:26px}.q p:first-child{color:var(--mut);line-height:20px;margin-bottom:4px}
.t{position:absolute;left:448px;top:152px;width:112px;line-height:1.35;color:var(--mb);align-content:center;height:42px}`,
  html: `
<section class="k a">${svg(242, 178, '<path d="M0 0h242v178H0z" fill="var(--ac)"/><path d="M0 178V90a60 60 0 0 1 121 0 60 60 0 0 0 121 0v88z" fill="var(--ink)"/><circle cx="60" cy="90" r="24" fill="var(--ac)"/><circle cx="182" cy="90" r="24" fill="var(--sf)"/>', 'class="c"')}<div><b>Slow Commute</b><span>Ode &amp; Co</span><div class="p"><button>${solid('M4 3h2v10H4zM14 3v10L6.500 8z', 18)}</button><button>${solid(PAUSE, 18)}</button><button>${solid('M10 3h2v10h-2zM2 3l7.500 5L2 13z', 18)}</button>${wc('x')}</div></div></section>
<section class="k b">${svg(66, 66, `<circle cx="33" cy="33" r="30" fill="none" stroke="var(--ln)" stroke-width="5"/><path d="${arc(33, 33, 30, 0, 214)}" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="33" r="22" fill="var(--ac)"/><path d="M11 33a11 11 0 0 1 22 0 11 11 0 0 0 22 0 22 22 0 0 1-44 0z" fill="var(--ink)"/>`, 'class="d"')}<div><b>Slow Commute</b><span>2:08 left</span></div><button>${solid(PAUSE, 18)}</button></section>
<section class="k c1">${solid(PAUSE, 15)}${svg(44, 18, [7, 14, 10, 17, 6, 12, 16, 8, 11].map((h, i) => `<rect x="${i * 5}" y="${9 - h / 2}" width="3" height="${h}" rx="1.500" fill="currentColor"/>`).join(''))}</section><p class="t">Smallest, for the corner</p>
<section class="k q"><p>Next<span>41 min</span></p><p><b>Umbrella Weather</b><span>3:20</span></p><p><b>Two Stops Early</b><span>4:02</span></p><p><b>Lights in the Park</b><span>2:55</span></p></section>`,
  do: ['One shape language at three sizes: a card, a long pill and a short pill.', 'The cover is a drawing that also works at 44px.', 'Progress is a 5px ring round the cover.'],
  no: 'No blurred album art, no heart button.',
});

app({
  id: 'wavecut', n: 'Wave cut', fam: 'Media', is: 'A sound editor where the wave is as tall as the window',
  p: ['Fern: 1a1c1a 222522 e6e9e5 88c08a d99a5c', 'Ice: 191c1f 22262a e5e9ec 84bbe0 d38b6d', 'Peach: 1c1a19 262322 ebe7e4 e39b74 86aeb0', 'Light: f7f8f6 ffffff 1a1c1a 2c7336 97500f'],
  fd: 'Azeret Mono|300;400;500|monospace', fb: 'Sofia Sans|400;500;600', v: { r: '3px', rb: '99px', bw: '1px', sh: 'none', sp: '2px' },
  css: `
font-size:14.5px;
.h{position:absolute;left:20px;right:20px;top:0;height:50px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:16px}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.w{position:absolute;left:0;right:0;top:50px;height:246px;background:var(--sf)}.w svg{position:absolute;left:0;top:0}
.x{position:absolute;left:214px;width:146px;top:0;bottom:0;background:color-mix(in srgb,var(--ac2) 20%,transparent);border:solid var(--ac2);border-width:0 2px}.x::before,.x::after{content:"";position:absolute;top:50%;margin-top:-15px;width:12px;height:30px;border-radius:4px;background:var(--ac2)}.x::before{left:-7px}.x::after{right:-7px}.x p{position:absolute;left:0;right:0;top:10px;text-align:center;font-weight:600;color:var(--ink)}
.f{position:absolute;left:20px;right:20px;bottom:0;height:94px;display:flex;align-items:center;gap:10px}.f b{font:300 43px/1 var(--fd);letter-spacing:-.09em;margin-right:auto}.f b span{color:var(--mut)}.f button{height:40px;padding:0 17px;border-radius:var(--rb);background:var(--sf);font-weight:600}.f button.a{background:var(--ac2);color:var(--on2)}.f button.p{width:50px;height:50px;padding:0;display:grid;place-items:center;background:var(--ac);color:var(--on)}`,
  html: (() => { const w = wave(200, 21, t => { const k = t > .36 && t < .595 ? .07 : 1; return k * (.3 + .7 * Math.abs(Math.sin(t * 15) * Math.cos(t * 4 + .4))); }); return `
<header class="h"><b>Interview with Sol</b><span>12 min, one long gap</span>${wc('bars')}</header><section class="w">${svg(600, 246, `<path d="M0 123h600" stroke="var(--ln)"/>${w.map((v, i) => `<rect x="${i * 3}" y="${(123 - v * 108).toFixed(1)}" width="2" height="${(v * 216).toFixed(1)}" fill="var(--${i < 58 ? 'ac' : 'mut'})"/>`).join('')}<path d="M175 0v246" stroke="var(--ink)" stroke-width="2"/>`)}<div class="x"><p>3.2 s of quiet</p></div></section>
<footer class="f"><b>02:41<span>.38</span></b><button class="a">Cut the quiet</button><button>Make it softer</button><button class="p">${solid(PLAY, 20)}</button></footer>`; })(),
  do: ['The waveform fills 246px of the window, drawn as 2px bars with 1px gaps.', 'The selection has two grab bars and says what’s inside it.', 'Buttons name the edit in plain words.'],
  no: 'No knobs, no plug-in rack, no spectrum rainbow.',
});

app({
  id: 'captionrows', n: 'Caption rows', fam: 'Media', is: 'A subtitle editor that warns when a line is too long to read',
  p: ['Rose: 1c1a1b 272526 ebe8e9 da8b98 8db39a', 'Lemon grey: 1b1b1a 262625 eae9e6 d9c05c 7fa4c4', 'Aqua: 1a1d1e 242829 e6eaeb 74bcc4 d99d5f', 'Light: ebebe8 ffffff 1b1b1a 766108 2a6087'],
  fd: 'Noto Sans|400;500;600', fm: 'Noto Sans Mono|400;500|monospace', v: { r: '4px', rb: '6px', bw: '3px', sh: 'none', sp: '4px' },
  css: `
.v{position:absolute;left:0;top:0;width:262px;bottom:0;background:var(--sf)}.v svg{position:absolute;left:16px;top:52px}.v .wc{position:absolute;left:18px;top:18px;color:var(--mut)}.v p{position:absolute;left:16px;right:16px;top:176px;text-align:center;font-weight:500;font-size:14px;line-height:1.35}.v p span{background:var(--bg);color:var(--ib);padding:2px 7px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.v div{position:absolute;left:16px;right:16px;bottom:18px;color:var(--mut);line-height:1.45}.v div b{color:var(--ink);font-weight:600}.v div button{margin-top:9px;height:34px;padding:0 14px;border-radius:var(--rb);background:var(--ac);color:var(--on);font-weight:600}
.l{position:absolute;left:262px;right:0;top:0;bottom:0}.l p{position:relative;display:grid;grid-template-columns:58px 1fr 26px;gap:0 12px;padding:9px 16px 9px 18px;border-bottom:1px solid var(--ln);min-height:56px;line-height:1.4;align-items:center}.l p time{font:400 12px/1.4 var(--fm);color:var(--mut)}.l p em{font:400 12px/1 var(--fm);font-style:normal;color:var(--mut);text-align:right}.l p::after{content:"";position:absolute;left:0;bottom:-1px;height:3px;width:calc(var(--n)*1%);background:var(--mut);opacity:.5}.l p.on{background:var(--sf)}.l p.on::after{background:var(--ac);opacity:1}.l p.w::after{background:var(--ac2);opacity:1;width:100%}.l p.w em{color:color-mix(in srgb,var(--ac2) 90%,var(--ink))}.l p.w s{text-decoration:none;background:color-mix(in srgb,var(--ac2) 28%,transparent)}`,
  html: `
<section class="v">${wc('sq')}${svg(230, 178, '<path d="M0 0h230v178H0z" fill="var(--ac2)"/><path d="M0 120h230v58H0z" fill="var(--mut)"/><path d="M36 120V66l34-24 34 24v54z" fill="var(--ink)"/><path d="M62 120V88h17v32z" fill="var(--ac2)"/><circle cx="176" cy="46" r="17" fill="var(--ac)"/><path d="M150 120a26 34 0 0 1 52 0z" fill="var(--bg)"/>')}<p><span>We found the letters under the third stair.</span></p><div><b>Line 14 is too quick.</b> People need 2.6 seconds to read it and get 1.9.<br><button>Split it in two</button></div></section>
<section class="l">${each([['0:41.2', 'My aunt never threw anything out.', 16, 60], ['0:43.8', 'Not once.', 5, 18], ['0:45.1', 'We found the letters under the third stair.', 14, 74, 'on'], ['0:47.9', 'There were two hundred and six of them, tied in <s>bundles by year and by who had sent them.</s>', 24, 100, 'w'], ['0:49.8', 'Nobody had opened the last bundle.', 15, 62], ['0:52.4', 'So we did.', 6, 20]], ([t, x, n, w, c]) => `<p class="${c || ''}" style="--n:${w}"><time>${t}</time><span>${x}</span><em>${n}</em></p>`)}</section>`,
  do: ['A 3px line under each row shows how much of the reading time it uses.', 'Rows that run over fill the whole line in the second accent, and the extra words are tinted.', 'The warning explains itself in seconds.'],
  no: 'No spreadsheet grid, no red exclamation marks.',
});

{
  const wheel = (id, a, r, big) => { const [x, y] = polar(60, 60, r, a); return svg(120, 120, `${rep(48, i => { const [x1, y1] = polar(60, 60, 58, i * 7.5), [x2, y2] = polar(60, 60, i % 4 ? 53 : 49, i * 7.5); return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--${Math.abs(((i * 7.5 - a + 540) % 360) - 180) < 24 ? 'ac' : 'mut'})" stroke-width="1.500"/>`; })}<circle cx="60" cy="60" r="43" fill="var(--sf)"/><path d="M60 20v80M20 60h80" stroke="var(--ln)"/><path d="M60 60L${x} ${y}" stroke="var(--ac)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="var(--${big})" stroke="var(--bg)" stroke-width="2.500"/>`); };
  app({
    id: 'gradewheels', n: 'Grade wheels', fam: 'Media', is: 'Colour grading with three ticked wheels under a split picture',
    p: ['Teal and orange: 1a1a1b 262627 e8e8e8 df8c53 5c9ca0', 'Gold and indigo: 1b1b19 272724 e9e8e3 d6ab58 7d87bb', 'Rose and moss: 1b1a1b 272526 eae8e9 cf828f 85a06c', 'Light: e6e6e6 fafafa 1a1a1b b85a1c 2b6e73'],
    fd: 'Manrope|500;600;700', v: { r: '50%', rb: '8px', bw: '1.5px', sh: 'none', sp: '12px' },
    css: `
.v{position:absolute;left:14px;right:14px;top:14px;height:186px;overflow:hidden;border-radius:var(--rb)}.v svg{position:absolute;left:0;top:0}.v .b{position:absolute;inset:0;clip-path:polygon(56% 0,100% 0,100% 100%,44% 100%)}.v p{position:absolute;bottom:10px;font-weight:600;background:var(--bg);color:var(--ib);padding:2px 9px;border-radius:5px;font-size:12px}
.w{position:absolute;left:14px;right:14px;top:212px;display:grid;grid-template-columns:repeat(3,120px) 1fr;gap:12px}.w>div{text-align:center;font-weight:600}.w>div p{margin-top:5px}.w>div p span{color:var(--mut);font-weight:500;margin-left:5px}
.w aside{padding:6px 0 0 14px;display:flex;flex-direction:column;gap:8px}.w aside .wc{margin:0 4px 6px auto;color:var(--mut)}.w aside p{display:flex;justify-content:space-between;font-weight:600}.w aside p span{color:var(--mut);font-weight:500}.w aside i{height:16px;background:linear-gradient(90deg,var(--bg),var(--mut),var(--ink));position:relative;border-radius:3px}.w aside i::after{content:"";position:absolute;left:var(--v);top:-3px;bottom:-3px;width:4px;background:var(--ac);border-radius:2px;outline:2px solid var(--bg)}`,
    html: `
<section class="v">${(() => { const sc = (a, b, c, d, e) => svg(572, 186, `<path d="M0 0h572v186H0z" fill="var(--${a})"/><circle cx="286" cy="104" r="50" fill="var(--${b})"/><path d="M0 120l90-52 70 40 86-60 98 66 80-40 148 60v60H0z" fill="var(--${c})"/><path d="M0 146c120-30 200 10 320-4s180-14 252-4v52H0z" fill="var(--${d})"/><path d="M420 142v-46h8v46zM400 112a24 30 0 0 1 48 0z" fill="var(--${e})"/>`); return sc('mut', 'ink', 'ln', 'sf', 'sf') + `<div class="b">${sc('ac2', 'ink', 'ac', 'bg', 'bg')}</div>`; })()}<p style="left:10px">Before</p><p style="right:10px">Dusk</p></section>
<section class="w"><div>${wheel('a', 205, 24, 'ac2')}<p>Dark<span>cooler</span></p></div><div>${wheel('b', 60, 9, 'mut')}<p>Middle<span>a touch</span></p></div><div>${wheel('c', 48, 33, 'ac')}<p>Bright<span>warmer</span></p></div><aside>${wc('half')}<p>Light<span>up a little</span></p><i style="--v:58%"></i><p>Contrast<span>softer</span></p><i style="--v:34%"></i></aside></section>`,
    do: ['Wheels are rings of 48 ticks. The ticks near the chosen hue light up.', 'The picture splits on a slant, before and after.', 'Settings are read back in words like “cooler” and “a touch”.'],
    no: 'No rainbow wheels, no scopes, no numbers to four places.',
  });
}

app({
  id: 'fadertops', n: 'Fader tops', fam: 'Media', is: 'A mixer with tall faders and the level drawn behind each',
  p: ['Green: 1a1d1b 242826 e6eae7 7fbe90 d69a62', 'Amber: 1b1a18 262421 eae7e0 dba14b 7fa3ab', 'Coral: 1c1a1a 272424 ebe7e6 e07f6b 8ca9bf', 'Light: e6e4de fdfcfa 1b1a18 8f5a0a 2b6069'],
  fd: 'Barlow Semi Condensed|400;500;600;700', v: { r: '4px', rb: '4px', bw: '1px', sh: '0 3px 8px rgb(0 0 0/.35)', sp: '6px' },
  css: `
font-size:14.5px;
.h{position:absolute;left:20px;right:20px;top:0;height:46px;display:flex;align-items:center;gap:12px}.h b{font-weight:600;font-size:17px}.h span{color:var(--mut)}.h .wc{margin-left:auto;color:var(--mut)}
.m{position:absolute;left:14px;right:14px;top:46px;bottom:14px;display:flex;gap:6px}.m>div{--c:var(--mut);flex:1;background:var(--sf);border-radius:var(--r);position:relative;text-align:center;font-weight:600}.m>div.o{flex:1.500;background:var(--ln)}
.m .f{position:absolute;left:0;right:0;top:54px;bottom:44px}.m .f::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:var(--bg)}.m .f::after{content:"";position:absolute;left:50%;bottom:0;width:26px;margin-left:-13px;height:calc(var(--l)*1%);background:repeating-linear-gradient(0deg,var(--c) 0 2px,transparent 2px 5px);opacity:.75}
.m .f i{position:absolute;left:50%;top:calc(100% - var(--v)*1%);width:44px;height:26px;margin:-13px 0 0 -22px;border-radius:var(--rb);background:var(--ink);box-shadow:var(--sh);z-index:1;cursor:grab}.m .f i::after{content:"";position:absolute;left:0;right:0;top:12px;height:2px;background:var(--sf)}.m .a{--c:var(--ac)}.m .a .f i{background:var(--ac)}.m .q{opacity:.5}
.m p{position:absolute;left:0;right:0;bottom:12px}.m>div>svg{margin:12px auto 0}.m .q p::after{content:", off";font-weight:400}`,
  html: `
<header class="h"><b>Tuesday band</b><span>Take 3, 4 min 10</span>${wc('ring')}</header><section class="m">${each([['Kick', 62, 70, -20, ''], ['Snare', 55, 48, 10, ''], ['Bass', 70, 76, 0, ''], ['Piano', 44, 30, -60, ''], ['Violin', 50, 0, 70, 'q'], ['Sol', 82, 84, 0, 'a'], ['Room', 28, 22, 40, ''], ['All', 74, 88, 0, 'o']], ([n, v, l, p, c]) => { const [x, y] = polar(16, 16, 9, p * 1.4); return `<div class="${c}">${svg(32, 32, `<circle cx="16" cy="16" r="13" fill="var(--bg)"/><path d="M16 16L${x} ${y}" stroke="var(--${c === 'a' ? 'ac' : 'ib'})" stroke-width="3" stroke-linecap="round"/>`)}<div class="f" style="--v:${v};--l:${l}"><i></i></div><p>${n}</p></div>`; })}</section>`,
  do: ['Fader caps are 44 by 26px with a single line. The one you’re working on is accent.', 'Level is a stack of 2px lines behind the fader, not a separate meter.', 'A muted channel fades and says “off”.'],
  no: 'No red and green LEDs, no wood, no screws.',
});

app({
  id: 'monthmosaic', n: 'Month mosaic', fam: 'Media', is: 'A photo library where busy days get bigger pictures',
  p: ['Sea and sand: 181b1c 252a2b e6eaea 5e9aa6 c4a676', 'Stone and rust: 191919 262625 e8e7e3 c9744e 7d8f86', 'Plum and moss: 1b191b 282528 ebe7ea a87896 8b9a67', 'Light: f4f3f1 e6e5e1 191919 a8461f 55695f'],
  fd: 'Bitter|400;500|serif', fb: 'Golos Text|400;500;600', v: { r: '2px', rb: '99px', bw: '0px', sh: 'none', sp: '3px' },
  css: `
.g{position:absolute;left:0;top:0;bottom:0;width:476px;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(6,1fr);gap:3px}.g i{overflow:hidden;position:relative;cursor:pointer}.g svg{width:100%;height:100%;transition:scale .4s}.g i:hover svg{scale:1.08}
.g h2{position:relative;padding:10px 0 0 14px;font:400 27px/1 var(--fd);letter-spacing:-.03em;z-index:1}.g h2 span{display:block;font:400 12.5px/1.4 var(--fb);color:var(--mut);letter-spacing:0;margin-top:3px}
.m{position:absolute;right:18px;top:16px;bottom:16px;width:86px;display:flex;flex-direction:column}.m .wc{margin:0 0 auto auto;color:var(--mut)}.m a{display:flex;align-items:center;justify-content:flex-end;gap:9px;line-height:23px;color:var(--mut)}.m a::after{content:"";width:calc(var(--n)*1px);height:3px;background:currentColor;order:-1}.m a.on{color:var(--at);font-weight:600}.m a:hover{color:var(--ink)}`,
  html: (() => { const c = ['ac', 'ac2', 'ink', 'mut', 'sf']; const pic = (k, s) => { const r = rnd(s * 71 + 3), a = c[s % 5], b = c[(s * 2 + 1) % 5] === a ? c[(s + 2) % 5] : c[(s * 2 + 1) % 5], d = c[(s + 3) % 5] === a ? 'bg' : c[(s + 3) % 5]; return svg(100, 100, `<path d="M0 0h100v100H0z" fill="var(--${a})"/>` + [`<path d="M0 100V62l30-24 24 20 18-12 28 26v28z" fill="var(--${b})"/><circle cx="${60 + r() * 20}" cy="24" r="10" fill="var(--${d})"/>`, `<circle cx="50" cy="44" r="20" fill="var(--${b})"/><path d="M12 100a38 34 0 0 1 76 0z" fill="var(--${d})"/>`, `<path d="M0 70h100v30H0z" fill="var(--${b})"/><path d="M24 70V34h52v36z" fill="var(--${d})"/><path d="M16 36l34-24 34 24z" fill="var(--${b})"/>`, `<path d="M42 100V50h16v50z" fill="var(--${b})"/><circle cx="50" cy="40" r="28" fill="var(--${d})"/>`, `<path d="M0 58c20-10 30 10 50 0s30 10 50 0v42H0z" fill="var(--${b})"/><path d="M30 56l20-36 6 36z" fill="var(--${d})"/>`][k], 'preserveAspectRatio="xMidYMid slice"'); }; const T = [['1/3', '4/7', 0, 1], ['1/2', '7/9', 1, 3], ['2/4', '7/8', 3, 4], ['2/3', '8/9', 2, 5], ['3/4', '8/9', 4, 2], ['2/4', '1/3', 1, 6], ['2/3', '3/4', 4, 8], ['3/6', '3/7', 2, 11], ['4/5', '1/2', 3, 9], ['4/5', '2/3', 0, 7], ['5/7', '1/3', 4, 13], ['4/6', '7/9', 0, 15], ['6/7', '3/4', 1, 14], ['6/7', '4/6', 0, 17], ['6/7', '6/7', 3, 18], ['6/7', '7/9', 2, 20]]; return `
<section class="g"><h2 style="grid-area:1/1/2/4">September<span>214 pictures, 9 days</span></h2>${T.map(([r, co, k, s]) => `<i style="grid-row:${r};grid-column:${co}">${pic(k, s)}</i>`).join('')}</section>
<nav class="m">${wc('corner')}${each([['Jan', 12], ['Feb', 6], ['Mar', 14], ['Apr', 22], ['May', 30], ['Jun', 18], ['Jul', 36], ['Aug', 28], ['Sep', 42, 1], ['Oct', 9], ['Nov', 4], ['Dec', 15]], ([m, n, o]) => `<a class="${o ? 'on' : ''}" style="--n:${n}">${m}</a>`)}</nav>`; })(),
  do: ['Pictures fill the window to three edges with 3px gaps. Bigger means more were taken that day.', 'The month name takes a place in the grid like a picture.', 'The year on the right is a bar for each month, as long as its count.'],
  no: 'No rounded thumbnails, no floating date chips, no memories banner.',
});

app({
  id: 'pageturn', n: 'Page turn', fam: 'Media', is: 'A book reader with two open pages and the thickness left to read',
  p: ['Ink: 1b1b1a 272725 e6e3da cf9c57', 'Blue hour: 1a1c20 25282e e2e5ea 8aa9d8', 'Sepia dark: 1e1a16 2a251f e8dfd0 cb8156', 'Light: d8d5cd fbf9f3 1b1b1a 8a5a14'],
  fd: 'Crimson Pro|400;500|serif', v: { r: '4px', rb: '99px', bw: '1px', sh: '0 18px 40px rgb(0 0 0/.35)', sp: '1.500px' },
  css: `
.b{position:absolute;left:46px;right:46px;top:46px;bottom:52px;display:grid;grid-template-columns:1fr 1fr;box-shadow:var(--sh)}.b article{background:var(--sf);color:var(--ink);padding:26px 28px;font:400 15.5px/22px var(--fd);text-align:justify;hyphens:auto;overflow:hidden}.b article:first-child{border-radius:var(--r) 0 0 var(--r);background:linear-gradient(90deg,transparent 88%,rgb(0 0 0/.18)),var(--sf)}.b article:last-child{border-radius:0 var(--r) var(--r) 0;background:linear-gradient(270deg,transparent 88%,rgb(0 0 0/.18)),var(--sf)}.b h1{font:400 34px/1 var(--fd);text-align:left;margin:20px 0 20px;letter-spacing:-.02em}.b p+p{text-indent:18px}
.b mark{background:none;color:inherit;border-bottom:2px solid var(--ac)}
.e{position:absolute;top:50px;bottom:56px;background:repeating-linear-gradient(90deg,var(--sf) 0 1.500px,var(--bg) 1.500px 3px)}
.t{position:absolute;left:46px;right:46px;top:0;height:46px;display:flex;align-items:center;font:500 15px/1 var(--fd);color:var(--mb);gap:14px}.t b{font-weight:500;color:var(--ib)}.t .wc{margin-left:auto}
.f{position:absolute;left:46px;right:46px;bottom:17px;display:flex;justify-content:space-between;font:400 14.5px/1 var(--fd);color:var(--mb)}`,
  html: `
<header class="t"><b>The Tin Lighthouse</b>Ada Winther${wc('thin')}</header><i class="e" style="left:36px;width:10px"></i><i class="e" style="right:21px;width:25px"></i>
<section class="b"><article><h1>Nine</h1><p>The keeper’s boat came round the point at low water, which was the wrong time, and everybody on the wall knew it.</p><p>“She’ll ground,” said Tam. Nobody answered. The gulls had gone quiet, and the only sound was the chain.</p></article><article><p>It was then that the lamp went out. Not dimmed, as it did when the oil ran thin, but out, <mark>as though someone had put a hat over it.</mark></p><p>I counted, because that was what we’d been taught. Twelve seconds of dark between turns. I reached thirty, and then I stopped and ran.</p></article></section>
<footer class="f"><span>Page 104</span><span>22 minutes to the end of nine</span><span>Page 105</span></footer>`,
  do: ['The edges of the book are 1.5px lines. The right side is thicker because more is left.', 'A 12% shade falls into the fold on both pages.', 'Time left is given for the chapter, not the book.'],
  no: 'No page-curl animation, no wood shelf, no font menu in view.',
});

app({
  id: 'recframe', n: 'Record frame', fam: 'Media', is: 'A screen recorder that masks the desktop and hangs its controls below',
  p: ['Signal: 1b1c1d 2a2b2c e9e9ea e0705c', 'Moss: 1b1d1a 292c28 e8ebe6 96b86e', 'Blue: 1a1c20 272b31 e7eaee 76a5e4', 'Light: cfd1d3 fbfbfb 1b1c1d b8341f'],
  fd: 'Host Grotesk|400;500;600', v: { r: '14px', rb: '99px', bw: '3px', sh: '0 16px 36px rgb(0 0 0/.45)', sp: '6px' },
  css: `
.d{position:absolute;inset:0}.d div{position:absolute;border-radius:8px;background:var(--sf)}.d div::before{content:"";position:absolute;left:14px;right:14px;top:14px;height:calc(100% - 28px);background:repeating-linear-gradient(var(--ln) 0 6px,transparent 6px 16px);opacity:.8}
.m{position:absolute;left:112px;top:36px;width:376px;height:236px;box-shadow:0 0 0 900px color-mix(in srgb,var(--bg) 76%,transparent)}
.m i{position:absolute;width:26px;height:26px;border:solid var(--ink);border-width:3px 0 0 3px}.m i:nth-of-type(1){left:-6px;top:-6px}.m i:nth-of-type(2){right:-6px;top:-6px;rotate:90deg}.m i:nth-of-type(3){right:-6px;bottom:-6px;rotate:180deg}.m i:nth-of-type(4){left:-6px;bottom:-6px;rotate:270deg}.m p{position:absolute;left:0;top:-30px;font-weight:500}
.b{position:absolute;left:50%;translate:-50%;bottom:34px;height:58px;background:var(--sf);color:var(--ink);border-radius:var(--rb);box-shadow:var(--sh);display:flex;align-items:center;gap:6px;padding:0 9px}.b button{height:40px;border-radius:var(--rb);padding:0 13px;font-weight:500;display:flex;align-items:center;gap:8px}.b button:hover{background:var(--ln)}.b .on{background:var(--ln)}.b .r{background:var(--ac);color:var(--on);font-weight:600;padding:0 18px 0 14px}.b .r:hover{background:var(--ac);filter:brightness(1.08)}.b .r::before{content:"";width:13px;height:13px;border-radius:50%;background:var(--on)}.b .wc{margin:0 8px 0 4px;color:var(--mut)}`,
  html: `
<div class="d"><div style="left:26px;top:20px;width:210px;height:300px"></div><div style="left:150px;top:62px;width:300px;height:190px;background:var(--ink);--ln:color-mix(in srgb,var(--bg) 22%,var(--ink))"></div><div style="left:410px;top:110px;width:170px;height:240px"></div></div>
<section class="m"><p>1280 by 800</p><i></i><i></i><i></i><i></i></section>
<nav class="b"><button class="on">${ic('M2.500 5.500V2.500h3M10.500 2.500h3v3M13.500 10.500v3h-3M5.500 13.500h-3v-3', 17)}Area</button><button>${ic('M2 3h12v10H2zM2 6h12', 17)}Window</button><button>${ic('M8 2.500a2 2 0 0 0-2 2V8a2 2 0 0 0 4 0V4.500a2 2 0 0 0-2-2M4 7.500a4 4 0 0 0 8 0M8 11.500V14', 17)}Voice</button><button class="r">Record</button>${wc('x')}</nav>`,
  do: ['Everything outside the frame is dimmed by 76% with one large shadow.', 'Corners are 26px brackets, 3px thick, set 6px outside the area.', 'The controls are one 58px pill with words next to icons.'],
  no: 'No red blinking dot, no countdown overlay.',
});

app({
  id: 'drawdesk', n: 'Draw desk', fam: 'Media', is: 'A painting app with brushes shown by the strokes they make',
  p: ['Gouache: 1b1b1b 272726 ebe9e4 d5744f 5f8fa5', 'Garden: 1a1c1a 262925 e9ebe5 7fa667 d08b9a', 'Night: 1a1b20 26282f e8e9ef 7b83cc d9a65c', 'Light: e2e0dc fbfaf7 1b1b1b c55f36 336b86'],
  fd: 'Afacad|400;500;600', v: { r: '10px', rb: '50%', bw: '0px', sh: '0 10px 30px rgb(0 0 0/.35)', sp: '8px' },
  css: `
font-size:15.5px;
.p{position:absolute;left:150px;top:18px;width:330px;height:354px;background:var(--ink);box-shadow:var(--sh)}
.b{position:absolute;left:14px;top:14px;bottom:14px;width:118px}.b .wc{color:var(--mb);margin-bottom:14px}.b a{display:block;height:52px;border-radius:var(--r);padding:4px 10px;color:var(--mb);line-height:1.2}.b a svg{margin-top:2px}.b a.on{background:var(--sf);color:var(--ink)}.b a:hover{color:var(--ib)}
.c{position:absolute;right:16px;top:18px;width:88px}.c i{display:block;height:44px;background:var(--c);cursor:pointer;transition:margin .2s}.c i:first-child{border-radius:var(--r) var(--r) 0 0}.c i:nth-child(6){border-radius:0 0 var(--r) var(--r)}.c i.on{margin:0 0 0 -14px}.c i:hover{margin:0 0 0 -8px}
.z{position:absolute;right:16px;bottom:18px;width:88px;color:var(--mb);line-height:1.25}.z b{font-weight:500;color:var(--ib);display:block}`,
  html: `
<nav class="b">${wc('pills')}${each([['Pencil', '<path d="M2 14C20 2 34 20 52 9s28 2 40-3" stroke-width="1.500"/>'], ['Flat brush', '<path d="M2 11h92" stroke-width="12"/>', 1], ['Round', '<path d="M7 11C28 3 44 18 88 9" stroke-width="9" stroke-linecap="round"/>'], ['Dry', '<path d="M2 6h88M4 9h92M2 12h80M6 15h88" stroke-width="1.800" stroke-dasharray="26 3 40 5 12 2"/>'], ['Dots', '<path d="M6 11h88" stroke-width="8" stroke-linecap="round" stroke-dasharray="0 14"/>'], ['Rub out', '<path d="M2 11h24M44 11h50" stroke-width="10"/>']], ([n, d, o]) => `<a class="${o ? 'on' : ''}">${n}${svg(98, 22, `<g fill="none" stroke="currentColor">${d}</g>`)}</a>`)}</nav>
<section class="p">${svg(330, 354, '<path d="M0 236c60-26 120-14 170 0s110 10 160-12v130H0z" fill="var(--ac2)"/><path d="M118 238c-24-10-42-46-36-92 4-30 30-46 60-46h44c34 0 60 24 62 60 2 38-20 70-46 80z" fill="var(--ac)"/><path d="M130 100c0-34 14-52 36-52s36 18 36 52" fill="none" stroke="var(--bg)" stroke-width="12"/><path d="M110 236h112" stroke="var(--bg)" stroke-width="12" stroke-linecap="round"/><path d="M112 150c4-14 12-22 24-26" fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"/><path d="M40 284h60M70 306h96M206 290h74" stroke="var(--ink)" stroke-width="5" opacity=".5"/><path d="M246 118l54-40M256 146l60-8" stroke="var(--mut)" stroke-width="10"/>')}</section>
<aside class="c">${each(['ink', 'ac', 'ac2', 'mut', 'sf', 'ln'], (c, i) => `<i class="${i === 1 ? 'on' : ''}" style="--c:var(--${c})"></i>`)}</aside><p class="z"><b>Kettle, study</b>Layer 2 of 3</p>`,
  do: ['Brushes are shown as the stroke they leave. No icons.', 'Colours are one tall strip. The one in use slides out 14px.', 'The canvas is off-centre with nothing around it.'],
  no: 'No floating palettes, no layer panel, no rulers.',
});
}

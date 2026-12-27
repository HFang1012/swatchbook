# Swatchbook

200 interface looks on one page: 100 websites and 100 desktop apps. Each one is live HTML, so you can recolour it where it sits and copy it, without opening anything.

Live at [hfang1012.github.io/swatchbook](https://hfang1012.github.io/swatchbook/).

## Use it

- Pick a palette from the strips under a sample, or press the drop to choose your own colours.
- **My colours** puts one palette on every sample. **Shuffle** changes them all. **Put back** returns to what you had before either.
- **Dark** and **Light** change the page and every sample together.
- Copy a sample as an AI spec, CSS variables, a Tailwind 4 theme, design token JSON (DTCG 2025.10) or a full HTML page. Copies use the colours you see.

Your colours and choices are kept in your own browser.

## Run it

There is no build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 4173
```

Fonts come from Google Fonts, so samples fall back to system fonts when you are offline.

## Where things are

| Path | What it holds |
| --- | --- |
| `samples/` | The looks, grouped by family. `web-*.js` are websites, `app-*.js` are desktop apps |
| `js/core.js` | Turns 4 or 5 colours into the full set of roles, and keeps text readable |
| `js/export.js` | The five copy formats |
| `js/app.js` | The gallery: search, palettes, colour picker, shuffle |
| `css/sample.css` | The reset every sample starts from |
| `css/site.css` | The gallery's own styles, all prefixed `sb-` |

## Add a look

Add one `web({…})` or `app({…})` call to a file in `samples/`. It needs:

| Key | Meaning |
| --- | --- |
| `id`, `n`, `fam`, `is` | Id, name, family, and one line on what it is |
| `p` | Palettes as `Name: back surface text accent accent2`. Put a light one last |
| `fd`, `fb`, `fm` | Display, body and mono fonts from Google Fonts. Only `fd` is required |
| `v` | Corner radius, border, shadow and spacing |
| `css`, `html` | The look itself, drawn on a 600 by 390 stage |
| `do`, `no` | The rules that go into the AI spec |

Use the role variables (`--bg`, `--sf`, `--ink`, `--mut`, `--ln`, `--ac`, `--ac2` and the rest in `js/core.js`) instead of fixed colours, so every palette works. Then check it for overlaps, clipped text and missing fonts (needs Node 22 and Chrome):

```bash
node tools/check.mjs web-ai --shot sheet.png
```

To see which samples look most alike, start a local server on port 4173 and run:

```bash
node tools/alike.mjs --kind web --top 20
```

It compares shrunken pictures, so two sparse dark screens can score close. Look at the pairs it lists before you redesign one.

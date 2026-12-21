# jdmax pages — design guideline

## For an agent applying this to a site

1. Find the site's group in the accent table under Color, and say which one you chose. A site not listed uses `graphite`.
2. Load the three Source fonts with the link under Type, and remove any other web fonts.
3. Add the Starter CSS variables, and point the five `--accent…` lines (`--accent`, `--accent-rule`, `--accent-soft`, `--header-bg`, `--header-muted`) at the site's group. Replace the site's own hard-coded colors with these variables rather than adding new ones.
4. Restyle what the site already has to the matching cell: main sections become Cards, working areas Panels, headline numbers Readout tiles, and the top becomes the header band, with a "← jdmax.github.io" pill on sub-sites. Keep the site's layout, content, scripts and behavior; change how things look, not what they do.
5. Restyle controls and plots per Controls and Color → Data. Use status colors only for status, always with a word.
6. Keep dark mode working through `prefers-color-scheme`.
7. Finish with the Checklist at the end, and report anything that did not fit the guideline instead of inventing a new pattern.

## The guideline

A family look for every site under jdmax.github.io: the homepage, the tool pages (QMeterSim, meop_target_sim, DeuteronPeakFit…), the project explainers (softioc_toolkit) and the personal sites (genealogy, the LEGO guide). Sites do not need to share a layout or a stylesheet. They should share three things — **the fonts, the colors and the cells** — so that a visitor moving between them feels they are in the same place. Everything here is drawn from the homepage, which is the reference: when in doubt, do what it does.

## What must match, and what may vary

**Must match on every site**

1. **Fonts.** Source Serif 4 for titles and headings (`serif`), Source Sans 3 for everything you read (`sans`), Source Code Pro for code, file names and numbers (`mono`). No other faces.
2. **Ground and ink.** Neutral light grey `bg`, white `surface` cells, `ink` text, `muted` secondary text, `line` hairlines. The same values in light and dark.
3. **One accent per site**, chosen from the seven-color family below and nothing else. The accent is the only saturated color on the page, apart from data and status colors. The homepage is the one exception: each topic card wears its own group's color.
4. **The cell.** Content lives in white cards: `surface` fill, 1px `line` outline, `radius-card` corners, and, on the cards that carry a page's main sections, a 4px accent rule across the top (`rule-top`). Small uppercase `label` headings inside them.
5. **The header band.** A dark band in the site's deep accent (`header-bg`) with the serif title, a muted description line, and pill links. Sub-sites carry a pill back home.
6. **The footer line.** Centered, `meta` in `muted`: who made it, where the source is.

**Free to vary**

- Layout and density: one column or a control sidebar, two plots side by side or stacked, tabs.
- Width: content pages use `page-width` (960px); tools may widen to 1200px; long reading stays near 720px.
- Plots, schematics and diagrams: draw what the physics needs, in the data colors below.
- Whether a tool uses the full header band or the compact one.
- Dark mode: follow `prefers-color-scheme` everywhere if you can; a site that skips it still uses the light values exactly.

## Color

**Ground.** Set the page on `bg` and every block of content on `surface`. Put inputs, plot areas and code blocks on `field` inside a cell. Use `line` for card outlines, dividers and plot grids, and `line-strong` for the edges of anything you can click or type in. Never shade a section with a tint to separate it: use a cell.

**Text.** Body and headings in `ink`. Card intros, citations, code descriptions, labels, helper text and the footer in `muted`. Links in `accent`, no underline until hover, except in the house color: `graphite` links keep a thin `line-strong` underline (3px offset), because gray text alone does not read as a link. Never use `accent` for whole paragraphs.

**The accent family.** Each site picks one group and sets `accent`, `accent-rule`, `accent-soft`, `header-bg` and `header-muted` from it:

| Group | Accent | Use for |
| --- | --- | --- |
| House | `graphite` | the homepage frame, anything without a group |
| NMR | `green` | polarized targets & NMR: QMeterSim, DeuteronPeakFit, nmr_coil_sim, PyNMR |
| Helium-3 | `violet` | MEOP: PyMEOP, HeSpectra1083, meop_target_sim, spectrum_clean |
| Cryogenics | `orange` | calculators, refrigerators, cryostats, gas targets |
| Controls | `blue` | EPICS: softioc_toolkit, btarg_controls |
| Physics | `yellow` | physics results (homepage card only) |
| Other | `red` | other projects: Maxwell genealogy, St. Andrew's LEGO guide |

Each group has five values: the accent itself (`green`), a stripe shade (`green-rule`), a tint (`green-soft`), a deep shade for the header band (`green-deep`) and a light shade for text on that band (`green-deep-muted`). Every accent meets 4.5:1 for text in both themes. Use the accent for links, the focus ring, primary buttons, the selected segment, slider fill and plot series 1. Use the stripe shade for the card top rule and other non-text marks; for most groups it equals the accent, but `orange-rule` and `yellow-rule` are brighter than their text shades in light mode, because a yellow dark enough to read as text looks brown as a stripe. Never set text in a `-rule` color. Use the tint for topic chips, tags and selected rows, with accent text on it.

**The homepage.** The header band, photo row and footer stay `graphite`, a neutral house color that steps back so the topic colors read as topics. Each topic card sets `accent` and `accent-rule` to its own group, so its top rule and links preview the site it leads to, and each topic chip uses that group's tint. A sub-site uses its one group throughout.

**Text on accent fills.** Primary buttons and selected segments put `on-accent` text on `accent`: white in light mode, near-black in dark, where the accent lightens.

**Status.** For alarms and states (EPICS especially): `ok`, `warn` (MINOR), `alarm` (MAJOR). Always pair the color with the word ("Running", "MINOR", "Stopped"); never a dot alone. Status colors never stand in for the accent. The `red` group is a cooler raspberry than `alarm`, and only ever used by the personal sites, which show no status; never put the two on one page.

**Data.** Plot series 1 in `accent`, series 2 in `ink`, a reference or fit in `muted` dashed (4 4), grid in `line`, axes and ticks in `muted` with `value` numbers. Fill under a single curve with `accent-soft`. More than three series: vary dash and marker before hue. A continuous scale (temperature along a tube, a spectrum) may use a sequential colormap; keep it inside its plot with a labeled colorbar.

## Type

| Style | Face | Size | Use |
| --- | --- | --- | --- |
| `title` | serif 600 | 2.4rem | site title in the header band |
| `tool-title` | serif 600 | 1.875rem | tool or project title in a compact header |
| `card-title` | serif 600 | 1.45rem | card headings, Title Case |
| `panel-title` | serif 600 | 1.15rem | panel and plot headings, sentence case |
| `lead` | sans 400 | 1.15rem | header description line, opening paragraph |
| `body` | sans 400 | 1.0625rem / 1.6 | default text |
| `list` | sans 400 | 0.97rem / 1.45 | paper titles, list items |
| `meta` | sans 400 | 0.88rem | citations, captions, helper text, footer |
| `label` | sans 600, uppercase, 0.1em tracking | 0.78rem | section and field labels |
| `code-name` | mono 600 | 0.93rem | repo and file names at the start of a code item |
| `value` | mono 400, tabular | 0.93rem | inputs, readouts, axis ticks |
| `readout` | mono 500 | 1.875rem | the one or two headline numbers of a tool |

Headings are always serif and always 600; never make a heading in bold sans. Labels are always sans, uppercase via CSS, in `muted`. Numbers that a person compares (inputs, results, ticks) are always `mono`. Load the three faces with one Google Fonts link:

```html
<link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
```

## Cells

The cell is what makes a page look like it belongs. Three kinds:

- **Card** — a page's main sections. `surface`, 1px `line`, `radius-card`, 4px `accent-rule` top rule, padding `card-pad` (1.6rem × 1.75rem), `space-6` between cards. Serif `card-title`, then a `muted` intro, then a body grid (3fr papers / 2fr code on the homepage) with `label` headings.
- **Panel** — a working area inside a tool: controls, a plot, a table. Same as a card but without the top rule, padding 1.25rem, `panel-title` in sentence case, with an optional right-aligned `meta` note on the title row ("λ/2 = 0.548 m at 212.880 MHz").
- **Readout tile** — a small panel showing one result: `label`, then `readout` number, then a `meta` line ("steady · 90% in 7.93 h").

Corners: `radius-card` for cells, `radius-control` for inputs, buttons and photos, `radius-pill` for header links and topic chips, `radius-tag` for inline tags. No shadows anywhere; separate things with `line` and space.

## Page types

**Home / profile** (jdmax.github.io). Full header band (`title`, `lead` role line, pill links). An about row of text and photo, then topic chips, each in its group's tint, then one card per topic, each in its group's accent.

**Tool** (QMeterSim, meop_target_sim). A compact header band: `tool-title`, one or two sentences in `header-muted`, pills for "← jdmax.github.io", Source, and the paper. Then panels: controls first (in a top panel, or a left sidebar of panels at ≥ 960px), plots in panels, readout tiles above or beside the main plot. Explanations and the model's equations go in collapsible panels below ("▸ How it works", "▸ The circuit"). End with a References panel (citations in `meta`, DOI links) and the footer.

**Project explainer** (softioc_toolkit). Compact header band; then a sequence of cards, each one idea, each with a `card-title` that states the idea as a sentence ("A telnet driver is two methods and a read"). Code in `field` blocks; interactive demos in panels inside the cards.

**Long document** (genealogy, LEGO guide). Compact header band in `red-deep`; text column at 720px on `surface` cards per chapter; figures at `radius-control` with `meta` captions beneath.

## Controls

- **Field:** `label` above, input on `field` with a 1px `line-strong` edge and `radius-control`, value in `value` mono. Put the unit in the label in parentheses — "Sweep ± (MHz)" — or as a `meta` suffix inside the row.
- **Segmented choice** (Proton / Deuteron, On / Off): joined buttons in a `line-strong` outline; selected segment filled `accent` with `on-accent` text.
- **Slider:** track in `line`, filled part and thumb in `accent-rule`, always paired with a number field showing the exact value.
- **Buttons:** primary filled `accent` with `on-accent` text, `radius-control`, at least 44px tall; secondary outlined in `line-strong` with `ink` text. One primary per panel. Pills are for navigation only, never for actions.
- **Focus:** 2px solid `accent` ring, 2px offset, on every control.
- **Status chips** (Loading Python…, Running): `meta` text with a dot in the status color and the word beside it.

## Writing

- Plain and exact, in the first person on the homepage ("I develop cryogenic and polarized targets…"), neutral elsewhere.
- Describe each project in one sentence that says what it does: "Fits to spin-1 Pake doublets for vector and tensor polarization."
- Use the real notation: ³He, λ/2, T₁, μ<sub>p</sub>G<sub>E</sub><sup>p</sup>/G<sub>M</sub><sup>p</sup>. Units in parentheses after the quantity.
- Link text names the thing: "Web app", "Interactive page", "Browser explorer". No "click here".
- Cite as on the homepage: authors, journal, volume (year), with a DOI link.
- No emoji, no exclamation marks, no marketing words.

## Iconography and imagery

There is no logo or icon set: the name in serif type is the identity. Use text glyphs only — ↗ for external links, → and ← for navigation, ▸/▾ for collapsible panels. Photos are real lab photos, unfiltered, at `radius-control`. Schematics and diagrams are drawn in SVG with the tokens: `ink` strokes, `line` fills, `accent` for the thing being explained.

## Starter CSS

Paste into a new site, then point the accent lines at its group (for example `--accent: var(--green)`, `--accent-rule: var(--green-rule)` and so on). On the homepage, add a group class to each card instead (`<article class="card g-nmr">`, and `g-house` on cards in the house color):

```css
:root{--bg:#f3f4f5;--surface:#fff;--field:#f9fafb;--ink:#1d2327;--muted:#5c6670;--line:#dfe1e4;--line-strong:#878d93;--header-ink:#f2f5f4;--on-accent:#fff;
--graphite:#3d474f;--graphite-rule:#6b757d;--graphite-soft:#e8eaec;--graphite-deep:#22292e;--graphite-deep-muted:#aab3ba;
--green:#2a6b3f;--green-rule:#2a6b3f;--green-soft:#e8efea;--green-deep:#173426;--green-deep-muted:#c4e8cf;
--violet:#5a3f9e;--violet-rule:#5a3f9e;--violet-soft:#edeaf4;--violet-deep:#29244a;--violet-deep-muted:#dfd6f6;
--orange:#a8500e;--orange-rule:#dd7222;--orange-soft:#faebe0;--orange-deep:#472a14;--orange-deep-muted:#f9d5b6;
--blue:#22579c;--blue-rule:#22579c;--blue-soft:#e7edf4;--blue-deep:#142d4a;--blue-deep-muted:#cddef7;
--yellow:#7d6000;--yellow-rule:#e2b311;--yellow-soft:#fbf4de;--yellow-deep:#36300e;--yellow-deep-muted:#f6e7ae;
--red:#a3253f;--red-rule:#a3253f;--red-soft:#f5e7ea;--red-deep:#451a26;--red-deep-muted:#f9cad3;
--accent:var(--graphite);--accent-rule:var(--graphite-rule);--accent-soft:var(--graphite-soft);--header-bg:var(--graphite-deep);--header-muted:var(--graphite-deep-muted);
--serif:"Source Serif 4",Georgia,serif;--sans:"Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;--mono:"Source Code Pro",Consolas,monospace}
@media (prefers-color-scheme:dark){:root{--bg:#14191c;--surface:#1c2327;--field:#161c1f;--ink:#e4e8ea;--muted:#9aa6ad;--line:#2c363b;--line-strong:#6a777e;--on-accent:#10181b;
--graphite:#c3cbd1;--graphite-rule:#8d979f;--graphite-soft:#2a3237;--graphite-deep:#2a3339;--graphite-deep-muted:#aeb8bf;
--green:#7ccc95;--green-rule:#7ccc95;--green-soft:#2b3e39;--green-deep:#11271d;--green-deep-muted:#b0e0bf;
--violet:#b7a4ec;--violet-rule:#b7a4ec;--violet-soft:#353847;--violet-deep:#1e1b38;--violet-deep-muted:#d4c8f4;
--orange:#f2a25c;--orange-rule:#f2a25c;--orange-soft:#3e372f;--orange-deep:#34200f;--orange-deep-muted:#f7c79d;
--blue:#8fb6ee;--blue-rule:#8fb6ee;--blue-soft:#2e3b47;--blue-deep:#0f2237;--blue-deep-muted:#bcd3f5;
--yellow:#ecc94b;--yellow-rule:#ecc94b;--yellow-soft:#3d3e2d;--yellow-deep:#28240c;--yellow-deep-muted:#f4df93;
--red:#f28a9e;--red-rule:#f28a9e;--red-soft:#3e333a;--red-deep:#33141d;--red-deep-muted:#f7b9c5;
.g-nmr{--accent:var(--green);--accent-rule:var(--green-rule);--accent-soft:var(--green-soft)}
.g-he3{--accent:var(--violet);--accent-rule:var(--violet-rule);--accent-soft:var(--violet-soft)}
.g-cryo{--accent:var(--orange);--accent-rule:var(--orange-rule);--accent-soft:var(--orange-soft)}
.g-epics{--accent:var(--blue);--accent-rule:var(--blue-rule);--accent-soft:var(--blue-soft)}
.g-phys{--accent:var(--yellow);--accent-rule:var(--yellow-rule);--accent-soft:var(--yellow-soft)}
.g-other{--accent:var(--red);--accent-rule:var(--red-rule);--accent-soft:var(--red-soft)}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--sans)}
h1,h2,h3{font-family:var(--serif);font-weight:600;line-height:1.25}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.card.g-house a{text-decoration:underline;text-decoration-color:var(--line-strong);text-underline-offset:3px}
.card{background:var(--surface);border:1px solid var(--line);border-top:4px solid var(--accent-rule);border-radius:8px;padding:1.6rem 1.75rem}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:1.25rem}
.label{font:600 .78rem var(--sans);text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
```

## Checklist for a new or updated site

- The three Source faces load, and nothing else does.
- The page ground is `bg`, every block of content sits in a cell on `surface`.
- One group accent, set once in the five `accent` lines (per card on the homepage); no other saturated colors except data and status.
- Header band in `header-bg` with the serif title; a pill back to jdmax.github.io on sub-sites.
- Labels uppercase sans in `muted`; numbers in mono.
- Buttons at least 44px tall, focus ring visible, status always has a word.
- Footer: who, where the source is, license.

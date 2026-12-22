# jdmax pages — design guideline

Master copy: https://github.com/jdmax/jdmax.github.io/blob/main/DESIGN.md (raw: https://raw.githubusercontent.com/jdmax/jdmax.github.io/main/DESIGN.md). Other repos refer to it rather than copying it.

The sites are served at **jmaxwell.org**, the custom domain of the jdmax/jdmax.github.io GitHub Pages site; each project repo appears at jmaxwell.org/<repo>/, and old jdmax.github.io addresses redirect there. Write links as https://jmaxwell.org/….

## For an agent applying this to a site

0. Before changing anything, read the two shared files this guideline depends on, so you know exactly what they already style and which classes and variables exist:
   - https://jmaxwell.org/theme.css (raw: https://raw.githubusercontent.com/jdmax/jdmax.github.io/main/theme.css)
   - https://jmaxwell.org/theme.js (raw: https://raw.githubusercontent.com/jdmax/jdmax.github.io/main/theme.js)

   Don't copy their contents into the site; link them as in step 2.
1. Find the site's group in the accent table under Color, and say which one you chose. A site not listed uses house `graphite` (no class). If the repo's CLAUDE.md or the request names the group, use that; if two groups could fit, ask before going on.
2. Load the shared files exactly as in "Shared theme files": theme.css and theme.js from jmaxwell.org, in `<head>`, before the site's own styles. Remove the site's own web-font links.
3. Before deleting anything, note which theme the site showed by default: dark only, light only, or following the system setting. Keep that default with `data-default-theme="dark"` or `"light"` on `<html>`, or leave the attribute off for a site that followed the system (see "Default theme"). Then put the group class on `<html>`. Delete the site's own color, font and header definitions, and point any remaining site CSS at the theme's variables instead of hard-coded values.
4. Replace the site's title area with the `.site-header compact` markup, keeping its title, description and links, with "← jmaxwell.org" first. Don't put a light/dark button in the header; theme.js adds it to the footer.
5. Restyle what the site already has with the shared classes: main sections become `.card`, working areas `.panel`, headline numbers `.readout`, buttons `.btn`/`.btn.primary`, inputs `.field`, two-to-four-way choices `.seg`. Keep the site's layout, content, scripts and behavior; change how things look, not what they do.
6. Any colors set in JavaScript (plots, canvases) must come from the CSS variables and redraw on `jdmax:themechange`. Check both themes.
7. End the page with the standard footer from "The footer", keeping the site's existing credits, source link and license on its second line.
8. Finish with the Checklist at the end, and report anything that did not fit the guideline instead of inventing a new pattern.
9. If the repo has no CLAUDE.md pointer to this guideline yet, add one (a short "Styling" section linking the raw DESIGN.md address above and naming the site's group), so later work keeps to it.

## The guideline

A family look for every site under jmaxwell.org: the homepage, the tool pages (QMeterSim, meop_target_sim, DeuteronPeakFit…), the project explainers (softioc_toolkit) and the personal sites (genealogy, the LEGO guide). Sites do not need to share a layout. They share one stylesheet, theme.css, and three things — **the fonts, the colors and the cells** — so that a visitor moving between them feels they are in the same place. Everything here is drawn from the homepage, which is the reference: when in doubt, do what it does.

## What must match, and what may vary

**Must match on every site**

1. **Fonts.** Source Serif 4 for titles and headings (`serif`), Source Sans 3 for everything you read (`sans`), Source Code Pro for code, file names and numbers (`mono`). No other faces.
2. **Ground and ink.** Neutral light grey `bg`, white `surface` cells, `ink` text, `muted` secondary text, `line` hairlines. The same values in light and dark.
3. **One accent per site**, chosen from the nine-color family below (eight groups and the house gray) and nothing else. The accent is the only saturated color on the page, apart from data and status colors. The homepage is the one exception: each topic card wears its own group's color.
4. **The cell.** Content lives in white cards: `surface` fill, 1px `line` outline, `radius-card` corners, and, on the cards that carry a page's main sections, a 4px accent rule across the top (`rule-top`). Small uppercase `label` headings inside them.
5. **The header band.** A dark band in the site's deep accent (`header-bg`) with the serif title and a muted description line on the left, and small pill links tucked into the top right (under the title on phones). Sub-sites carry a pill back home.
6. **The standard footer.** Every site ends with the same copyright line, © year and James Davis Maxwell linked to https://jmaxwell.org/, centered in `meta` and `muted`, with an optional second line for the site's own source, license and credits. See "The footer" under Shared theme files.
7. **Light and dark.** Both themes on every site, with the light/dark button at the end of the footer. The theme a site opens in may differ: each keeps the default it had before it was adapted (a dark tool stays dark, a light page stays light, a page that followed the system keeps doing so) until the visitor presses the button.

**Free to vary**

- Layout and density: one column or a control sidebar, two plots side by side or stacked, tabs.
- Width: content pages use `page-width` (960px); tools may widen to 1200px; long reading stays near 720px.
- Plots, schematics and diagrams: draw what the physics needs, in the data colors below.
- Whether a tool uses the full header band or the compact one.

## Color

**Ground.** Set the page on `bg` and every block of content on `surface`. Put inputs, plot areas and code blocks on `field` inside a cell. Use `line` for card outlines, dividers and plot grids, and `line-strong` for the edges of anything you can click or type in. Never shade a section with a tint to separate it: use a cell.

**Text.** Body and headings in `ink`. Card intros, citations, code descriptions, labels, helper text and the footer in `muted`. Links in `accent`, no underline until hover, except in the house color: `graphite` links keep a thin `line-strong` underline (3px offset), because gray text alone does not read as a link. Never use `accent` for whole paragraphs.

**The accent family.** Each site picks one group and sets `accent`, `accent-rule`, `accent-soft`, `header-bg` and `header-muted` from it:

| Group | Accent | Use for |
| --- | --- | --- |
| House | `graphite` | the homepage frame, anything without a group |
| ³He targets | `violet` | polarized ³He targets by MEOP at high field: meop_target_sim, PyMEOP, HeSpectra1083, spectrum_clean, the CLAS12 ³He target |
| ³He sources | `indigo` | polarized ³He ion sources for RHIC and the EIC, and ³He work from before 2020: He3_LCR_Polarimeter |
| NMR and polarimetry | `green` | QMeterSim, DeuteronPeakFit, nmr_coil_sim, PyNMR, TE_Calculator, rgc_offline |
| Solid targets and DNP | `orange` | dynamically polarized solid targets: the CLAS12 Run Group C target |
| Physics and exotic glue | `yellow` | physics results and exotic glue |
| Controls software | `blue` | EPICS: softioc_toolkit, btarg_controls |
| Cryogenics | `red` | calculators, refrigerators, cryostats, gas targets |
| Other | `brown` | other projects: Maxwell genealogy, St. Andrew's LEGO guide |

For ³He work, use the target group unless the site is plainly about a polarized ion source or dates from before 2020; those take the source group.

Each group has five values: the accent itself (`green`), a stripe shade (`green-rule`), a tint (`green-soft`), a deep shade for the header band (`green-deep`) and a light shade for text on that band (`green-deep-muted`). Every accent meets 4.5:1 for text in both themes. Use the accent for links, the focus ring, primary buttons, the selected segment, slider fill and plot series 1. Use the stripe shade for the card top rule and other non-text marks; for most groups it equals the accent, but `orange-rule` and `yellow-rule` are brighter than their text shades in light mode, because a yellow dark enough to read as text looks brown as a stripe. Never set text in a `-rule` color. Use the tint for topic chips, tags and selected rows, with accent text on it.

**The homepage.** The header band, photo row and footer stay `graphite`, a neutral house color that steps back so the topic colors read as topics. Each topic card sets `accent` and `accent-rule` to its own group, so its top rule and links preview the site it leads to, and each topic chip uses that group's tint. A sub-site uses its one group throughout.

**Text on accent fills.** Primary buttons and selected segments put `on-accent` text on `accent`: white in light mode, near-black in dark, where the accent lightens.

**Status.** For alarms and states (EPICS especially): `ok`, `warn` (MINOR), `alarm` (MAJOR). Always pair the color with the word ("Running", "MINOR", "Stopped"); never a dot alone. Status colors never stand in for the accent. The `red` group (cryogenics) is a cooler raspberry than `alarm`. On a cryogenics page that shows status, `alarm` only ever appears as a status tag with its word, and red-accent links and buttons never sit beside one.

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

**Home / profile** (jmaxwell.org). Full header band (`title`, `lead` role line; link pills top right). An about row of text and photo, then topic chips, each in its group's tint, then one card per topic, each in its group's accent.

**Tool** (QMeterSim, meop_target_sim). A compact header band: `tool-title` and one or two sentences in `header-muted` on the left; pills for "← jmaxwell.org", Source and the paper, top right. Then panels: controls first (in a top panel, or a left sidebar of panels at ≥ 960px), plots in panels, readout tiles above or beside the main plot. Explanations and the model's equations go in collapsible panels below ("▸ How it works", "▸ The circuit"). End with a References panel (citations in `meta`, DOI links) and the footer.

**Project explainer** (softioc_toolkit). Compact header band; then a sequence of cards, each one idea, each with a `card-title` that states the idea as a sentence ("A telnet driver is two methods and a read"). Code in `field` blocks; interactive demos in panels inside the cards.

**Long document** (genealogy, LEGO guide). Compact header band in `brown-deep`; text column at 720px on `surface` cards per chapter; figures at `radius-control` with `meta` captions beneath.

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

## Shared theme files

The shared parts of the look live in two files in the jdmax.github.io repo, served to every site:

- **theme.css**: fonts, every color in both themes, the group classes, base text styles, the header band, cells (`.card`, `.panel`, `.label`, `.meta`, `.readout`, `.tag`), controls (`.btn`, `.btn.primary`, `.field`, `.seg`), and the footer.
- **theme.js**: the light/dark button. It applies a saved choice before the page paints, adds the button to the end of the footer, and announces changes.

Load both in `<head>`, before the site's own styles, and never copy their values into a site: a change to the master files then reaches every site on its next load.

```html
<link rel="stylesheet" href="https://jmaxwell.org/theme.css">
<script src="https://jmaxwell.org/theme.js"></script>
```

**Pick the group** with a class on `<html>`: `g-he3` (³He targets, violet), `g-he3-src` (³He sources, indigo), `g-nmr` (NMR and polarimetry, green), `g-dnp` (solid targets and DNP, orange), `g-phys` (physics and exotic glue, yellow), `g-epics` (controls software, blue), `g-cryo` (cryogenics, red), `g-other` (other, brown); no class means house `graphite`. The class sets `accent`, `accent-rule`, `accent-soft`, `header-bg` and `header-muted`. On the homepage, put the class on each card and chip instead.

```html
<html lang="en" class="g-nmr">
```

**Default theme.** Sites don't share a default. Keep the one the site had before it was adapted: if it was dark, add `data-default-theme="dark"` to `<html>`; if it was light only, `data-default-theme="light"`; if it followed the system setting, or you can't tell, leave the attribute off. Both themes must still work and read well.

```html
<html lang="en" class="g-nmr" data-default-theme="dark">
```

**The header** is this markup. Use `class="site-header compact"` on every site but the homepage. On phones the link pills drop below the title, left-aligned. The header holds links only: no buttons.

```html
<header class="site-header compact">
  <div class="wrap">
    <div>
      <h1>Q-Meter Circuit Simulator</h1>
      <p class="role">One or two sentences on what this site is.</p>
    </div>
    <ul class="links">
      <li><a href="https://jmaxwell.org/">← jmaxwell.org</a></li>
      <li><a href="https://github.com/jdmax/QMeterSim">Source</a></li>
    </ul>
  </div>
</header>
```

**The footer** is the same on every site. The first line is required and always reads the same way: © the year, then James Davis Maxwell linked to https://jmaxwell.org/. The second line is optional and belongs to the site: where its source is, its license, what it is based on. Keep any credits the site already has, moved to the second line.

```html
<footer class="site-footer">
  <p>&copy; 2026 <a href="https://jmaxwell.org/">James Davis Maxwell</a></p>
  <p>Source on <a href="https://github.com/jdmax/QMeterSim">GitHub</a> &middot; MIT license</p>
</footer>
```

Use the year the site was first published, or a range when it has been updated since (`&copy; 2019&ndash;2026`). theme.js adds the light/dark button on its own line at the end of the footer; if a site needs it elsewhere, place a `<button class="theme-toggle" type="button"></button>` there and theme.js will use that instead. Don't add other names, logos, social links or a second navigation bar to the footer.

**Colors drawn in script** (canvas, Plotly, SVG built by code) read the variables and redraw when the theme changes:

```js
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function draw() { /* use css('--accent'), css('--ink'), css('--muted'), css('--line') ... */ }
document.addEventListener('jdmax:themechange', draw);
```

The button saves the choice as `jdmax-theme` in localStorage; every site shares the jmaxwell.org origin, so the choice follows the visitor between sites. Without a saved choice, a page opens in its `data-default-theme`, or follows the system setting when it has none. A saved choice wins over a site's default. `window.jdmaxTheme.current()` returns `"light"` or `"dark"`.

**Site CSS** keeps only what is particular to the site: its layout, grids and widgets. It may use every variable from theme.css (`var(--accent)`, `var(--surface)`, `var(--radius-card)` …) but defines no colors or fonts of its own, apart from data colormaps.

## Checklist for a new or updated site

- No other web fonts load beside the three Source faces theme.css brings.
- The page ground is `bg`, every block of content sits in a cell on `surface`.
- One group accent, set once in the five `accent` lines (per card on the homepage); no other saturated colors except data and status.
- theme.css and theme.js load from jmaxwell.org; the site defines no colors or fonts of its own.
- `<html>` carries the site's group class; the header is `.site-header` (`compact` on sub-sites) with a pill back to jmaxwell.org.
- The page opens in the same theme as before it was adapted (`data-default-theme` on `<html>`, or none for the system setting).
- The light/dark button shows at the end of the footer, works, survives a reload, and both themes read well.
- Labels uppercase sans in `muted`; numbers in mono.
- Buttons at least 44px tall, focus ring visible, status always has a word.
- The standard footer: `© year` and James Davis Maxwell linked to https://jmaxwell.org/, then the site's own source, license and credits on a second line.

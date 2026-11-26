---
name: Victor Alonso Heringer, Portfolio
description: A bilingual portfolio set as a Brazilian modernist identity manual. One 3×3 module, one cobalt.
colors:
  cobalt: "#1f3cc4"
  cobalt-hover: "#172fa0"
  cobalt-night-field: "#2643cf"
  cobalt-pale: "#9aabff"
  cobalt-deep: "#0b1a66"
  on-cobalt: "#ffffff"
  on-cobalt-soft: "#dfe4ff"
  cool-paper: "#f4f5f7"
  paper-white: "#ffffff"
  paper-shade: "#e8eaee"
  ink: "#111216"
  ink-2: "#3a3e46"
  ink-3: "#545a64"
  rule: "#cdd1d8"
  night-canvas: "#0e0f12"
  night-surface: "#15171b"
  night-shade: "#1d2026"
  night-ink: "#f1f2f4"
  night-ink-2: "#c4c8cf"
  night-ink-3: "#9ba1ab"
  night-rule: "#2c3038"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 0.75rem + 6.2vw, 6rem)"
    fontWeight: 780
    lineHeight: 0.96
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  headline-closing:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 1.2rem + 4.4vw, 5rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.6vw, 3.75rem)"
    fontWeight: 780
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 1.5vw, 2.625rem)"
    fontWeight: 760
    lineHeight: 1.05
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 118"
  title-sm:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 740
    lineHeight: 1.05
    fontVariation: "'wdth' 118"
  lede:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
    fontVariation: "'wdth' 100"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
    fontVariation: "'wdth' 100"
  label-sm:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    fontVariation: "'wdth' 100"
rounded:
  none: "0px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  base: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
  2xl: "2rem"
  3xl: "3rem"
  gutter: "clamp(1rem, 4vw, 3rem)"
  section: "clamp(4rem, 9vw, 7.5rem)"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cool-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  button-secondary-hover:
    backgroundColor: "{colors.paper-shade}"
  button-on-cobalt:
    backgroundColor: "{colors.on-cobalt}"
    textColor: "#1a2f9c"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  button-on-cobalt-hover:
    backgroundColor: "{colors.on-cobalt-soft}"
  button-on-cobalt-secondary:
    textColor: "{colors.on-cobalt}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  tool-button:
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    size: "2.75rem"
  proof-band:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    padding: "0.75rem 0 2rem"
  case-plate-live:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.none}"
  case-plate-quiet:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  tag:
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "0.125rem 0.5rem"
  command-palette:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "min(36rem, 100vw - 2rem)"
  command-option-selected:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    padding: "0.5rem 1rem"
  contact-field:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    padding: "clamp(4rem, 10vw, 8rem) 0"
---

# Design System: Victor Alonso Heringer, Portfolio

Scope: the portfolio pages (`/`, `/en/`) built on `curriculo/src/styles/global.css`. The printable résumé route (`resume.css`) is an ATS document with its own palette and is outside this system.

## Overview

**Creative North Star: "The Identity Manual"**

The site is a corporate identity program in the Brazilian concrete/modernist tradition. One geometric module, a 3×3 grid of square cells, generates every product mark, and status and integration are drawn in that module instead of written beside it. The page reads like a manual sheet: a cool paper ground, near-black ink set large in an expanded grotesk, and one cobalt that takes over whole fields rather than tinting details.

Density is calm and poster-scaled. The display line is the loudest thing on the page. Everything below it sits on a strict column system, with 1px rules and flat colour planes doing the structural work. There are no shadows, no blur, no radii and no gradients-as-fill. Depth is never simulated. The page opens on a cobalt band of live products and closes on a cobalt contact field, so the colour brackets the whole read.

Motion belongs to the marks. The marks snap together module by module in stepped jumps, never eased glides, and the same assembly repeats briefly when a product is pointed at. Everything else moves only as fast state feedback.

**Key Characteristics:**
- One family (Archivo variable), two widths: expanded (112–118%) for headings, normal (100%) for text.
- One committed cobalt used as full-bleed fields and as the single accent text colour.
- Square modular marks on a shared 3×3 module; status and integration drawn in the form.
- Flat planes and 1px rules; zero radius everywhere.
- Stepped, module-by-module mark motion; everything else is 100–220ms state feedback.

## Colors

A cool, nearly achromatic ink-on-paper system with a single saturated cobalt (hue ≈ 267) that occupies planes, not accents.

### Primary
- **Committed Cobalt** (`cobalt`): the proof band under the hero, the live case plates, the contact field, the selected command-palette option, and text selection. In light mode it is also the accent text colour (availability line, "foco em backend", status "Live", case and work links, ledger roles, mark colour). Hover on cobalt-filled controls deepens to **Pressed Cobalt** (`cobalt-hover`).
- **Night Cobalt Field** (`cobalt-night-field`): the same fields in dark mode, lifted slightly so the plane holds against the near-black ground.
- **Pale Cobalt** (`cobalt-pale`): the accent text and focus colour in dark mode, where full cobalt fails contrast on ink. It is also the partner tone in an overprinted mark on the light band.
- **Deep Cobalt** (`cobalt-deep`): only the shared cells where two overprinted marks meet.

### Neutral
- **Cool Paper** (`cool-paper`): the light canvas, masthead and mobile menu. Also the `theme-color`.
- **Paper White** (`paper-white`): the raised surface, used only by the command dialog.
- **Paper Shade** (`paper-shade`): hover fill for outlined controls, the portrait placeholder, and the quiet (in-development and academic) case plates.
- **Ink** (`ink`): primary text, the solid primary button, and the strong 1px rule.
- **Ink 2** (`ink-2`): secondary text: nav links, summaries, lede, detail copy.
- **Ink 3** (`ink-3`): tertiary text: periods, definition terms, stack lines, footer, placeholder, quiet marks.
- **Hairline** (`rule`): the default 1px rule between sections, rows, tags and outlined tools.
- **On Cobalt** (`on-cobalt`) and **On Cobalt Soft** (`on-cobalt-soft`): text on cobalt fields. Soft is for secondary copy on the band and contact field.
- **Night set** (`night-canvas`, `night-surface`, `night-shade`, `night-ink`, `night-ink-2`, `night-ink-3`, `night-rule`): the dark theme maps role for role onto the light set (canvas, surface, surface-2, ink, text-2, text-3, rule). The strong rule becomes `night-ink`.

On cobalt fields, dividers and outlines are white at fixed alpha (40% for rules, 50% for link underlines, 60% for the copy button outline, 12% for hover fills), and the focus ring switches to white.

### Named Rules
**The Cobalt Field Rule.** Cobalt either fills a whole plane edge to edge or colours a run of text. It never appears as a tint wash, a glow, a gradient or a decorative fleck. The page opens and closes on a cobalt field.

**The Role-Mapped Theme Rule.** Dark mode swaps values, not roles. Every surface uses a role token (`--canvas`, `--ink`, `--accent`, `--accent-ink`, ...), and the accent splits into a field colour (`--accent`) and a text colour (`--accent-ink`) so each passes contrast in both themes.

## Typography

**Display Font:** Archivo variable (with Helvetica Neue, Arial)
**Body Font:** Archivo variable at normal width
**Label/Mono Font:** none. There is no monospace in the system.

**Character:** a single grotesk family stretched wide and heavy for headings, so the hierarchy comes from width and weight rather than from a second typeface. Self-hosted as one latin WOFF2 (weights 400–800, widths 100–125%), preloaded, `font-display: swap`.

### Hierarchy
- **Display** (780, clamp up to 6rem, 0.96, width 112%): the hero role line only. The second line ("foco em backend" / "backend focus") is set in accent text colour.
- **Headline Closing** (780, clamp up to 5rem, 0.98, width 118%): the contact field heading, held to 14ch.
- **Headline** (780, clamp 2.25–3.75rem, 1.05, width 118%): section headings (Projects, Experience, Education).
- **Title** (760, clamp 1.875–2.625rem, width 118%): featured case names. The proof band names (1.5rem, 760) are the same voice smaller.
- **Title Small** (740, 1.375rem, width 118%): ledger entries and work-group headings. Work-row names step down to 1.25rem at 720.
- **Lede** (400, clamp 1.125–1.375rem, 1.45): the hero value sentence, max 46rem.
- **Body** (400, 1rem, 1.6, width 100%): running text, detail copy capped at 44rem. Summaries and section intros step to 1.0625rem.
- **Label** (600, 0.9375rem): buttons, nav (at 500), stack line, meta. **Label Small** (600, 0.875rem): definition terms, tags, tool buttons, the copy button. Labels are sentence case and never letter-spaced.

### Named Rules
**The Two-Width Rule.** Headings are set at an expanded width (112% for the display and brand, 118% for headings), and everything else at 100%. Width carries the hierarchy. Do not add a second family.

**The Display Cap Rule.** The display line never exceeds 6rem. The cap keeps the proof band inside a 1440×900 fold.

## Layout

A centred container (`80rem` max, fluid gutter `clamp(1rem, 4vw, 3rem)`) under a sticky 4rem masthead with a hairline bottom rule. Cobalt fields (proof band, contact) bleed full width, and their content stays on the container.

- **Hero:** a grid with name and meta on top, the display role beside a square portrait (8rem; 4.5rem on phones), and a foot row with the lede and stack on the left and the CTA row bottom-aligned on the right. One solid primary action, then outlined secondaries.
- **Proof band:** three equal columns divided by 1px white rules at 40%. Each column holds a mark, the product name, one line of proof and the live domain with an up-right arrow.
- **Featured cases:** a 12-column grid. Media spans 7 columns and the body 5, mirrored on every even case. Media is a 16:10 screenshot or a mark plate.
- **Work rows and ledger:** fixed-track tables drawn with 1px top rules. Work rows use mark (2rem), title (10–16rem), summary and link. The ledger uses period (11rem), entry (12–18rem) and detail.
- **Rhythm:** spacing comes from a 0.25rem ladder (0.25 / 0.5 / 0.75 / 1 / 1.25 / 1.5 / 2 / 3rem). Sections pad `clamp(4rem, 9vw, 7.5rem)` and are separated by a hairline rule. Cases are spaced `clamp(4rem, 8vw, 7rem)`.
- **Responsive:** below 64rem, every multi-column structure collapses to one column (proof columns stack with horizontal white rules, cases stack media-first, work rows keep the 2rem mark track). Below 48rem, the nav becomes a dropdown sheet under the masthead with a strong rule, the ⌘K label hides, and the résumé and contact CTAs go full width. Every interactive target is at least 2.75rem.

## Elevation & Depth

Fully flat. No element has a `box-shadow`, `filter`, `backdrop-filter` or blur for depth. Hierarchy comes from colour planes (cobalt field against paper), surface steps (canvas → paper-shade → paper-white) and 1px rules in two weights: the hairline for structure, ink for emphasis (case face, outlined buttons, quiet plates, dialog border, mobile menu). The command dialog sits above a flat translucent ink backdrop. The single inset shadow in the build, a 2px underline on the focused command field, is a focus indicator, not elevation.

### Named Rules
**The Flat Plane Rule.** Surfaces never lift. Separate them with a colour plane or a 1px rule, never with a shadow, blur or glass.

## Shapes

Every corner is square (`rounded.none`): buttons, tools, tags, `kbd` chips, the dialog, the portrait, the plates. The recurring geometry is the square cell. Mark cells, the 0.5rem square bullets in experience lists and the plus sign drawn from two bars on disclosure summaries all come from it. UI icons are a separate 24px line set (1.8 stroke) used only for actions (download, arrows, copy, mail, LinkedIn, theme, search, menu).

### The Product Mark (signature)
Every mark is drawn on the same 3×3 module (10-unit cells in a 30-unit viewBox). Each product owns a cell pattern: Héstia is a house in plan, Chronos an hourglass, LAS ascending bars, Nexus nodes through a centre, client work a frame, and the brand a V.
- **Live:** solid cells, inset 0.5 units.
- **In development:** outlined cells, inset 1.25 units, 1.5 stroke.
- **Academic:** outlined cells with one diagonal hatch per cell.
- **Integration (overprint):** the partner mark is shifted two columns into a 5-column composite. Partner-only cells take pale cobalt, and shared cells take deep cobalt with a white stroke.

### Named Rules
**The One Module Rule.** A new product gets a new cell pattern on the 3×3 module, never a new shape, icon or logo. Status and integration are drawn in the module, and the text status label stays beside it.

**The Square Corner Rule.** Radius is zero everywhere.

## Components

### Buttons
Blunt, solid and rectangular. Weight comes from fill, not from shape.
- **Shape:** square corners (0), 3rem min height, 0 1.25rem padding, 0.625rem icon gap, 1px border.
- **Primary:** solid ink with paper text ("Baixar currículo" / "Download résumé"). On hover it turns cobalt. One per viewport.
- **Secondary:** transparent with a 1px ink border. The hover fill is paper shade.
- **On cobalt:** a white fill with deep cobalt text (hover: on-cobalt-soft), and a white-outlined secondary (hover: white at 12%).
- **States:** colour transitions at 150ms on the out-expo curve. Press scales to 0.98 over 100ms. Disabled (résumé preparing) shows a progress cursor at 72% opacity. Focus is a 2px outline at 3px offset in the focus colour, white on cobalt fields.

### Tool buttons (masthead)
2.75rem squares with a hairline border: language switch, theme toggle, menu, and the ⌘K trigger with a hairline `kbd` chip. Hover strengthens the border to ink and fills with paper shade.

### Tags
Stack chips inside case details: a hairline border, 0.125rem 0.5rem padding, label-small, ink text, no fill.

### Cards / Containers
There are no cards. Cases are open grid compositions. A case face is a definition list (problem → outcome) under a 1px ink rule, with the outcome at 600. The case back is a native `details` disclosure between hairline rules. Its plus sign rotates 45° to an ×, and its height opens over 220ms where `::details-content` is supported.

### Inputs / Fields
The command-palette search is the only input: borderless, 3.5rem tall, 1.0625rem, sitting on a hairline. On focus-within it gains a 2px focus-colour underline.

### Navigation
The masthead shows the brand mark (accent) and name at width 112%, then nav links at 500 weight in ink 2. On hover, links turn ink and underline. On phones, the nav collapses into a full-width sheet with 3rem rows at 1.0625rem.

### Command Palette
A modal `dialog` (max 36rem by 32rem, 12vh from the top) on paper white with a 1px ink border and a flat ink backdrop. The selected option inverts to a cobalt field with white text. Its hints are inline at 80% opacity.

### Proof Band (signature)
The live products on a full-bleed cobalt field: mark, name, proof line and an underlined domain whose underline goes from 50% white to solid on hover.

### Mark motion (signature)
When the band loads, each live mark assembles cell by cell (270ms, `steps(3, jump-end)`, 30ms per cell, products offset by 140ms). Hovering or focusing a proof item or case replays the assembly faster (180ms, 10ms per cell, so the longest replay ends at 280ms). With `prefers-reduced-motion: reduce`, marks render static, smooth scroll is off and the disclosure height snaps.

## Do's and Don'ts

### Do:
- **Do** fill whole planes with cobalt (band, plate, contact field, selected option) and keep the paper ground cool and near-white.
- **Do** use the role tokens (`--canvas`, `--ink`, `--accent`, `--accent-ink`, `--rule`, `--rule-strong`) so dark mode follows automatically.
- **Do** draw a new product as a 3×3 cell pattern, with its status in the fill (solid / outline / hatched) and the text label beside it.
- **Do** separate content with 1px rules: hairline by default, ink for emphasis.
- **Do** set headings in Archivo at expanded width and 720–780 weight, and cap the display at 6rem.
- **Do** keep one solid ink primary action per viewport, with outlined secondaries.
- **Do** keep interactive targets at least 2.75rem and give every focusable element the 2px offset outline (white on cobalt).
- **Do** move marks in stepped snaps and keep UI feedback at 100–220ms on `cubic-bezier(0.16, 1, 0.3, 1)`.

### Don't:
- **Don't** round a corner, cast a shadow or blur a surface.
- **Don't** use gradient text in the hero, a glass card on the portrait, a navy grid background, or mono micro-labels. These are the rejected dev-portfolio clichés.
- **Don't** introduce a second typeface or a monospace label style.
- **Don't** use cobalt as a light tint, glow or gradient. Use a full field or text only.
- **Don't** invent product logos or pictograms outside the 3×3 module.
- **Don't** let hover feedback on a mark exceed 300ms, or animate marks when reduced motion is requested.

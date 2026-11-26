---
version: 1
slug: "c-components-sections-portfoliopage-astro-5df48b09"
primary_target: "curriculo/src/components/sections/PortfolioPage.astro"
related_targets: ["curriculo/src/pages/index.astro","curriculo/src/pages/en/index.astro"]
---

# Surface brief: portfolio home (PT `/`, EN `/en/`)

**Mode:** Persuade.
**Audience:** technical recruiters and tech leads, BR and abroad, reading for 6–10 seconds.
**Job:** know who he is, see live proof, and take one next step (résumé, LinkedIn, email).
**Proof:** Héstia, Chronos and GQUIM live, plus LAS, Agah, the Web Horizon site and Nexus.
**Constraints:** PT/EN parity, light/dark, ⌘K, résumé export, WCAG AA, Lighthouse mobile ≥ 90.
**Pending owner input:** real screenshots (16:10 placeholders ship meanwhile).

## Direction contract

THESIS: The portfolio is a corporate identity manual in the Brazilian concrete/modernist tradition. One geometric module, applied with rigour, generates every product's mark and every layout. The page refuses the dark dev portfolio (gradient hero, glass card, grid backdrop, mono micro-labels) and also the cream editorial serif page.

OWN-WORLD:
- **Colour:** a cool white ground. Near-black ink. One committed cobalt that owns whole fields, not accents. In dark mode the ink ground carries the same cobalt fields.
- **Type:** an expanded-width variable grotesk for display, and the same family at normal width for text.
- **Marks:** square modular marks built on one 3×3 module. Status is drawn in the mark: solid means live, outline means in development, hatched means academic.
- **Surfaces:** no shadows, no blur, no rounded cards. Edges are flat colour planes and 1px ink rules.

STORY: In the first seconds the visitor reads the role and stack at poster scale, then sees three live products as marks on a cobalt band with real domains. They trust it because the products are clickable. They act through "Baixar currículo", with "Ver projetos" and LinkedIn as secondary actions.

FIRST VIEWPORT: The white field spans the full width.
- Top-left, small: the name.
- Below it, in expanded display at about 9–11vw desktop: the role ("Engenheiro de Software Full Stack"), then "foco em backend" in cobalt.
- One value sentence, and a stack line: Node.js · TypeScript · React · AWS.
- The CTA row: primary "Baixar currículo" (solid ink), then "Ver projetos" and LinkedIn as secondary.
- The portrait sits in one module cell on the right.
- A full-bleed cobalt band takes the bottom of the viewport: the Héstia, Chronos and GQUIM marks with their domains and an ↗. GQUIM's mark overlaps Chronos's to show the integration.

FORM: Brazilian modernist identity program, #3 of 7 on the ordered list.
- Six raises, each from a declined challenger:
  - **From the oscilloscope:** one 8-column module.
  - **From the shader portal:** billboard scale contrast.
  - **From the chromatophore skin:** status drawn in the form.
  - **From the silk canopy:** integration drawn as overlap.
  - **From the cereal aisle:** each case has a face (problem → result) and a back (details).
  - **From the shareware installer:** one primary action per viewport.
- **Signature interaction:** hovering or focusing a product makes its mark assemble module by module, in under 300ms, as stepped snaps. Reduced motion shows it static.
- seed: none (unavailable). The direction roll printed no SEED REFERENCE line, and `concept-seed --check-seed none` exited 0.
- **Scale deviation (recorded):** the role is set at the craft-floor display cap of 6rem (about 6.7vw at 1440) instead of 9–11vw. The binding reason is the measure: at 1440 the longest line ("Software Full Stack" / "Software Engineer") already spans ~1070 of the ~1104px column beside the portrait, so a larger size wraps the role to a fourth line. The fold slack is absorbed by the hero's vertical rhythm instead (hero + band have min-height of the viewport, so the band bottoms the fold).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

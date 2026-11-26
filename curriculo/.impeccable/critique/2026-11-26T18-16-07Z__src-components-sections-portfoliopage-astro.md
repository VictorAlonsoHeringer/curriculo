---
target: portfolio homepage
total_score: 24
max_score: 36
na_heuristics: 10
p0_count: 1
p1_count: 2
target_identity: "file:d:\\Pessoal\\curriculo\\curriculo\\src\\components\\sections\\PortfolioPage.astro"
target_fingerprint: "sha256:d19f926a4e1bcf638fcc82a3611f2494ac7f5541ed5448796fb428c61a35d943"
target_path: "d:\\Pessoal\\curriculo\\curriculo\\src\\components\\sections\\PortfolioPage.astro"
timestamp: 2026-11-26T18-16-07Z
slug: src-components-sections-portfoliopage-astro
---
Method: dual-agent (A: design review · B: detector+browser) + separate technical audit (11/20)

Heuristics: 1=3 2=2 3=3 4=2 5=3 6=3 7=3 8=2 9=3 10=n/a → 24/36 (67%, Acceptable)

Specificity: template-like dark dev portfolio. Gradient hero text (global.css:557), tilted glass photo card + shine, 72px grid bg (global.css:477), blurred orbs, ~25 mono micro-labels at 8–10px, fake browser chrome, 01–06 numbering. Detector: gradient-text, codex-grid-background TP; overused-font (resume.css:9) FP. Browser overlay: low-contrast x5 (--text-muted light 4.2:1), undersized text 9–10px, hero-eyebrow-chip, oversized-h1.

Priority issues:
- P0 Proof missing/out of order: first 3 projects are private/in-dev/academic; live work ranks 4th–5th; no product above fold.
- P1 First viewport lacks role + stack (role only as 10px "Backend Developer"; slogan H1 takes ~350px).
- P1 Owner-banned motifs all shipped (gradient text, glass card, grid, mono labels).
- P2 Voice addresses clients ("Vamos construir algo que dure?"); PT page mixes EN labels.
- P2 Too long/dense: all case details open, generic flow diagram, non-metrics (2023, APIs, 5).

Audit P1: content invisible without JS (.reveal opacity 0); muted contrast fails in light; ⌘K no focus trap/return/arrow keys. Lighthouse mobile perf 65–69 (TBT from blur/backdrop-filter, React runtime 57KB gz).

Personas: Casey — LinkedIn only inside photo card, 9px labels illegible; tech lead abroad — no stack, no live product, "B2" metric may hurt.

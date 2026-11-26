# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** technical recruiters and tech leads, in Brazil and abroad, hiring for remote or international full stack/backend roles. They give the site 6–10 seconds, often in English, often on a phone between other tabs.
- In that window they must learn three things: **who** (Victor Alonso Heringer, Full Stack Software Engineer with a backend focus: Node.js, TypeScript, React, AWS), **proof** (SaaS products he built that are live), and **next step** (résumé PDF, LinkedIn, email).
- **Secondary:** a reader who stays and wants depth. They want case details, architecture and stack per project, and experience.

## Product Purpose

A bilingual (PT/EN) portfolio plus a printable résumé that turns a short skim into a contact or a résumé download. Success is a recruiter who can state his role and point to a live product after one viewport, then reaches the résumé, LinkedIn or email in one click.

## Positioning

He is the founder-engineer of Web Horizon. He builds and runs his own multi-tenant SaaS products in production (Héstia, Chronos) end to end, from ADR/PRD to deploy. He also delivers client work in Brazil and the US. The proof is live, linkable products and real architecture decisions, not a list of tutorials.

## Operating Context

- Visitors scan on desktop and mobile in light or dark OS themes. Some arrive from LinkedIn or a job application link, some from the résumé PDF.
- The résumé is a printable HTML route (`/resume/`, `/en/resume/`) saved as PDF through the browser. It must stay ATS-friendly.
- Hosting: GitHub Pages at https://victoralonsoheringer.github.io/curriculo/, deployed by GitHub Actions on push to `main`.

## Capabilities and Constraints

- Must keep: light/dark themes, PT/EN switch, ⌘K command palette, résumé export.
- Content lives in typed data (`curriculo/src/data/`). PT and EN are always updated together.
- **Role title (confirmed):** PT "Engenheiro de Software Full Stack · foco em backend", EN "Full Stack Software Engineer · backend focus". This applies to both the site and the résumé.
- **Project order (confirmed):** Héstia (lead) → Chronos → League Analytics Studio → client work (Agah Arquitetura, GQUIM, Web Horizon site) → Nexus (academic, low emphasis). Chronos replaces Horizon Sales System, which leaves the portfolio.
- **Content decisions (confirmed 2026-11-26):**
  - Where the brief and the repositories disagree, the repositories win.
  - Remove the generic flow diagram and the non-metric numbers (2023, 5, B2, APIs). Collapse the skill categories into one stack line, shown in the hero and on each case.
  - The GQUIM card may say its booking form uses the Chronos API.
  - The Web Horizon site stack stays React, TypeScript, Vite and Cloudflare.
- **Accessibility:** WCAG AA contrast, visible focus, honour `prefers-reduced-motion`.
- **Performance:** Lighthouse mobile ≥ 90. Images are optimised (WebP/AVIF) and lazy-loaded.

## Brand Commitments

- Tone: an engineer becoming senior, sober and confident. It must not look like an agency or a template.
- Rejected clichés: gradient text in the hero, a glass card on the portrait, a navy grid background, excessive mono micro-labels.

## Evidence on Hand

Stacks below were verified in the product repositories under `D:\WebHorizon` (November 2026).

- **Héstia** (https://hestia.webhorizon.com.br). SaaS for architecture firms, builders and developers. Projects by phase with teams and tasks; an append-only construction diary (corrections become new records); a client portal by link; unit customisation (price catalogue, floor plan, 3D, proposal); developments with towers and typologies; a printable construction report (print CSS, no server-side PDF); a PWA manifest.
  - Stack: React 19, Vite, TypeScript, TanStack Router/Query, Fastify 5 + Zod, PostgreSQL 17 + Drizzle, pg-boss worker, three.js with server-side GLB optimisation, S3-compatible storage, Docker, pnpm/Turborepo, GitHub Actions, Vitest + Testcontainers.
  - Architecture: multi-tenant with forced RLS, 19 ADRs.
  - Roadmap (user-stated): SINAPI budgeting/ABC curve, finance, purchasing, S-curve measurement.
- **Chronos** (https://chronos.webhorizon.com.br). Multi-tenant SaaS for services and appointments (scheduling, public booking page, quotes, work orders, invoices). Modular monolith. Plans Essencial / Profissional / Empresa, billed monthly or yearly. Prices in BRL/USD. Bring-your-own payment gateway, with Stripe implemented first. Separate admin console. SMS confirmation and reminders through the tenant's own Twilio account are already implemented.
  - Stack: TypeScript, Fastify 5, PostgreSQL 16, Prisma 6, pg-boss, React 19 + Vite, Docker + Caddy.
  - No Redis was found in the repo.
- **League Analytics Studio:** private, in development, an MBA capstone candidate.
- **Client work:**
  - Agah Arquitetura (agah.arq.br): React + Vite with prerendering.
  - GQUIM (gquim.com): a landing page for a US landscaping/lighting client, built and published in two days, with hosting, DNS and email managed by Web Horizon. Next.js 16 with a Fastify admin.
  - Web Horizon site (webhorizon.com.br): cloud, data and information-security consultancy plus the product line. Stack confirmed by the owner: React, TypeScript, Vite, Cloudflare. Its repo was not found.
- **Nexus:** the bachelor's capstone (TCC).
- **Assets:** portrait at `curriculo/src/images/victor-heringer-portrait.png`. Real product screenshots for Héstia, Chronos, LAS and GQUIM are pending from the owner.
- **Absences:** there are no usage metrics, customer counts, revenue or testimonials, and none may be invented.

## Product Principles

1. Proof over claims: every assertion links to something live or to a verifiable artefact.
2. Answer who, proof and next step within the first viewport, and keep depth one click away.
3. Never invent metrics, clients or technologies. A missing fact becomes a TODO and a question to the owner.
4. Bilingual parity: PT and EN say the same thing.
5. The site itself is evidence of craft: fast, accessible and well built.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, visible focus, keyboard-complete ⌘K and menus, and `prefers-reduced-motion` respected.

# Design Audit Workflow (Impeccable, Taste Skill, Playwright)

Reusable pre-launch / polish workflow for lifestyle content sites built on this starter. Mom’s Next Dollar completed this pass in December 2026 (audit score **18/20 → 19/20** after approved fixes).

**Rule:** The site’s incumbent lifestyle-blog design (colors, typography, photography, layouts) takes precedence over third-party skill preferences (especially Taste Skill motion/kicker defaults). Do not introduce SaaS-style cards, gradients, hover lifts, or decorative effects unless the brief asks for a redesign.

---

## Tools

| Tool | Role | Install / access |
|------|------|------------------|
| **Impeccable** | Technical design detect (`low-contrast`, `undersized-ui-text`, etc.) + `/audit` scoring | Project skill: `.cursor/skills/impeccable/` — `.\.cursor\skills\impeccable\scripts\impeccable.cmd detect …` |
| **Taste Skill** (`design-taste-frontend`) | Anti-slop / generic-AI pattern lens | `npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend -g` → `~\.agents\skills\design-taste-frontend` |
| **Playwright** | Real Chromium screenshots, overflow, focus, calculators, search, console | `npx playwright install chromium`; harness may live outside the repo (e.g. agent-tools) |

Impeccable works without an account for `detect`. Taste’s `gate.mjs` is for Taste-led builds (`.taste-skill/build.json`); for this starter, use Taste as a **review lens only**, not as a redesign brief.

---

## Surfaces and viewports

Always cover:

- Homepage, header (desktop categories + mobile Menu), footer  
- All category hubs  
- At least one article template  
- All live calculators + `/search`  

Viewports: **320, 375, 390, 768, 1024, 1440**.

---

## Workflow

### 1. Build and preview

```bash
npm run build
npx astro preview --host 127.0.0.1 --port 4321
```

On Windows, prefer `npx astro preview --host … --port …` over `npm run preview -- …` (flag forwarding can strip `--host`/`--port`).

### 2. Impeccable detect

```bash
.\.cursor\skills\impeccable\scripts\impeccable.cmd detect --json --viewport 390x844 `
  "http://127.0.0.1:4321/" `
  "http://127.0.0.1:4321/sell-from-home" `
  "http://127.0.0.1:4321/<sample-article>" `
  "http://127.0.0.1:4321/calculators/<tool>" `
  "http://127.0.0.1:4321/search?q=craft"

.\.cursor\skills\impeccable\scripts\impeccable.cmd detect --json --viewport 1440x900 `
  "http://127.0.0.1:4321/" `
  "http://127.0.0.1:4321/side-hustles" `
  "http://127.0.0.1:4321/calculators/<tool>"
```

Classify findings as Critical / Important / Minor / Optional (or P0–P3). Demote Taste-only “kicker” / motion recommendations when they conflict with the lifestyle brief.

### 3. Playwright harness

Drive Chromium across the viewport list. Capture:

- Horizontal overflow (`documentElement.scrollWidth` vs `innerWidth`)  
- Contrast samples for small/muted text  
- Keyboard `:focus-visible` on skip link and primary controls  
- Mobile Menu open + Escape close  
- Calculator submit → results  
- Search query → result links  
- Console errors (ignore expected local `/_vercel/insights` 404 off Vercel)  
- Screenshots (before/after folders for polish batches)

### 4. Approved fix batch (example — Mom’s Next Dollar)

Keep changes surgical:

- Darken **text** tokens (`ink-subtle`) and use `brand` for small UI labels; keep decorative `accent` for rules/underlines  
- `::placeholder` → readable muted ink  
- `prefers-reduced-motion` (disable smooth scroll / shorten transitions)  
- Desktop category labels ≥ 12px without overflow  
- Larger header Search hit target (~44px min-height)  
- Tighter calculator reading measure  
- Plain lists instead of GFM disabled checkboxes  
- JPG/PNG **1200×630** OG images + `og:site_name`, `og:locale`, width/height  
- `text-wrap: balance` on headings where helpful  
- Prefer `svh` over `vh` for tall hero mins when composition stays the same  

Regenerate social crops:

```bash
node scripts/generate-og-images.mjs
```

Outputs: `public/og-default.jpg`, `public/images/og/{slug}.jpg` (from licensed featured photos / homepage hero).

### 5. Re-verify

```bash
npm run check
npm run build
npm run test
npm run validate
```

Re-run Impeccable detect + Playwright; compare finding counts and screenshot folders. Record an updated **Audit Health Score** (five dimensions × 0–4 = /20) in the PR or launch notes.

### 6. Ship

Commit approved fixes only (exclude harness/skill install trees unless intentionally vendored). Push to trigger Vercel. Spot-check production: homepage, hubs, article, calculators, search, OG HTTP 200, robots/sitemap/canonicals, article count.

---

## Mom’s Next Dollar outcomes (2026-12)

| Metric | Before | After approved fixes |
|--------|--------|----------------------|
| Audit Health Score | 18/20 | 19/20 |
| Impeccable low-contrast warnings (390) | 3 | 0 |
| Undersized UI text warnings (1440) | 15 | 0 |
| Playwright overflow (listed widths) | 0 | 0 |
| Article checklist checkboxes | 12 disabled inputs | 0 (plain lists) |

Remaining optional: Taste kicker flag (kept for brand), long calculator formula lines, advisory heading stragglers.

---

## Related docs

- [`audit-playbook.md`](./audit-playbook.md) — SEO/content/technical audits  
- [`design-system.md`](./design-system.md) — tokens and visual rules  
- [`image-system.md`](./image-system.md) — featured images and licensing  
- [`quality-gates.md`](./quality-gates.md) — check/build/validate gates  
- [`launch-checklist.md`](./launch-checklist.md) — pre-launch checklist  

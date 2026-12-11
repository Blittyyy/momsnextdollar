# Design System — Mom's Next Dollar

Editorial publication visual language. Live source: `src/styles/global.css`, header/footer, article layout.

---

## Brand feel

Warm, practical, trustworthy lifestyle publication — not a SaaS landing page. White is the dominant background. Mulberry establishes identity; blush and dusty rose are accents only.

---

## Color palette

| Token | Hex | Use |
|-------|-----|-----|
| `--color-brand` | `#763B59` | Mulberry — primary brand, utility bar, links |
| `--color-accent` | `#B96C87` | Dusty rose — secondary accents, wordmark second line |
| `--color-blush` / `--color-brand-soft` | `#F9EDF1` | Soft blush — selective section tints, affiliate strip |
| `--color-sand` | `#FCF9F5` | Warm ivory — footer, soft section grounds |
| `--color-ink` | `#302D2E` | Charcoal body text |
| `--color-ink-muted` | `#5C5758` | Secondary text |
| `--color-ink-subtle` | `#7A7476` | Meta / crumbs |
| `--color-surface` | `#FFFFFF` | Main background |
| `--color-border` | `#E8E0E3` | Hairline rules |

No gradients. No glassmorphism.

---

## Typography

Self-hosted under `public/fonts/` (SIL Open Font License — see `OFL-NOTICE.txt`).

| Role | Family | CSS |
|------|--------|-----|
| Display / UI / headings | **Nunito Sans** (400/600/700) | `--font-display`, `--font-sans` |
| Article & long-form body | **Lora** (400/400i/600) | `--font-body` via `.prose-article`, `.prose-site`, ledes |

**Article body:** ~18–19px (`1.125rem` → `1.1875rem` on `sm+`), line-height ~1.8, left-aligned.

**Headings:** Nunito Sans semibold — friendly and slightly rounded, not luxury-serif or ultra-bold startup display.

Preload in `BaseLayout.astro`: Nunito Sans 600 + Lora 400.

---

## Layout primitives

| Class | Purpose |
|-------|---------|
| `.container-site` | Max width ~1120px |
| `.section-space` | Vertical section rhythm |
| `.section-heading` / `.section-lede` | Section intros |
| `.prose-article` | Article column typography |
| `.prose-site` | Legal / static page prose |
| `.editorial-rule` | Hairline divider |
| `.sidebar-block` / `.sidebar-block-title` | Flat sidebar sections |

Article desktop grid: main ~740px + sidebar ~290px with comfortable gap (`ArticleLayout.astro`). Mobile: article first, sidebar below.

---

## Header

Two-level structure (`Header.astro`):

1. **Utility bar** — mulberry background; About / Contact / Calculators + search
2. **Primary bar** — white; typographic wordmark + illustrated category nav

Wordmark (`Wordmark.astro`): stacked “Mom’s Next” (mulberry) / “Dollar” (dusty rose) in Nunito Sans.

Category icons (`CategoryNavIcon.astro`): original line illustrations, mulberry strokes, dusty rose accents.

---

## Components conventions

- Prefer hairline borders and spacing over boxed cards
- Avoid excessive corner radius (default ~`rounded-md`)
- No decorative badges/pills; no fake social proof
- TOC, summary, FAQ, related: rules/spacing — not heavy boxes
- Affiliate disclosure: blush-tinted strip when `affiliateDisclosure: true`
- Share controls: simple labeled buttons, **no** fabricated counts (`ShareLinks.astro`)
- Sidebar: flat sections for featured / popular / topics / calculators; `data-rail="promo"` hook reserved for future ads (hidden; no empty ad units)

---

## Homepage

Editorial magazine structure (`src/pages/index.astro`):

- White page background; blush reserved for hero copy panel and calculators band
- Hero as one composition (media + blush copy + soft curved join)
- Phrase arc underline under key headline phrases
- `SectionHeading.astro` — Lora/mulberry titles with left or centered divider rules (~24px gap)
- Latest featured + 16:9 side thumbs with vertical divider; compact landscape guides
- Calculators as a horizontal editorial banner (copy left, tool links right when available)
- Browse by topic as five evenly spaced category tiles (responsive grid on small screens)
- No empty article placeholders in production; no full-width alternating section chrome

---

## What not to do

- Gradients, glass, floating shapes, giant heroes
- Generic three-column card grids as the default pattern
- Empty image cards or fabricated articles/stats/testimonials
- Unnecessary shadows or borders around every block

# Mom's Next Dollar

SEO content site for moms seeking legitimate, flexible ways to earn extra income. Built on the Astro SEO site starter architecture documented in `docs/site-factory/`.

**Site:** https://www.momsnextdollar.com  
**Tagline:** Real ways for moms to earn extra income.

## Quick start

```bash
npm install
npm run dev
```

## Configure the site

| File | Purpose |
|------|---------|
| `src/config/site.ts` | Name, domain, tagline, author, contact, OG image, footer blurb, search suggestions |
| `src/config/categories.ts` | Category slugs, labels, hub copy, boundaries |
| `src/config/navigation.ts` | Non-category nav items (category links derive automatically) |
| `src/config/review.ts` | Review/risk taxonomy + callout copy |
| `src/config/indexing.ts` | Shared noindex path set used by sitemap filtering |
| `src/data/tools.ts` | Calculator registry + calculators hub copy |

Also see:

- `docs/editorial-guidelines.md`
- `docs/article-research-brief-template.md`
- `docs/site-factory/new-site-setup-template.md`

## Content categories

| Hub | Path | Role |
|-----|------|------|
| Side Hustles | `/side-hustles` | Opportunity roundups and idea lists |
| Make Money Online | `/make-money-online` | Online income methods and tutorials |
| Sell From Home | `/sell-from-home` | Selling goods from home |
| Home Businesses | `/home-businesses` | Starting and running a small home business |
| Apps & Platforms | `/platforms` | Platform reviews and comparisons |
| Calculators | `/calculators` | Client-side tools (empty until tools ship) |

## Content workflow

1. `.cursor/commands/create-content-cluster.md` — drafts with hard stops (default 5)
2. Explicit human approval
3. `.cursor/commands/publish-content-cluster.md` — publish only after approval

Lighter drafting: `.cursor/commands/write-article-batch.md`.

Follow `docs/editorial-guidelines.md`. Never invent earnings, testimonials, or credentials.

## Validate

```bash
npm run check
npm run build
npm run test
npm run validate
```

`npm run validate` runs content, link, and SEO gates. Links/SEO require a fresh `dist/` from `npm run build`.

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local dev server |
| `npm run check` | Astro/content type check |
| `npm run build` | Static production build |
| `npm run test` / `test:tools` | Calculator unit tests (no-op until tools ship) |
| `npm run validate:content` | Slugs/titles/descriptions/categories/relatedArticles/images |
| `npm run validate:links` | Built internal hrefs + draft leakage |
| `npm run validate:seo` | Canonicals, robots, sitemap/search consistency |
| `npm run validate` | All validation gates |

## Deploy

1. Import the repo in Vercel (Astro preset) or another static host.
2. Confirm production domain matches `SITE_URL` in `src/config/site.ts`.
3. Deploy, verify Search Console, submit `https://www.momsnextdollar.com/sitemap-index.xml`.
4. Confirm `momsnextdollar.vercel.app` redirects to the www primary (see `vercel.json`).

Vercel Analytics is wired in `BaseLayout.astro`. Document changes in Privacy if analytics setup changes.

## Before launch (still open)

- Replace `CONTACT_EMAIL` with a monitored inbox
- Counsel review of Privacy / Terms / Disclaimer as needed
- Legal entity / jurisdiction details (do not invent)
- First researched content cluster
- Optional niche calculators with tests
- Visual redesign (tokens/fonts) when ready

## Infrastructure (usually leave alone)

- `src/utils/indexing.ts`, `seo.ts`, `schema.ts`, `search.ts`, `search-rank.ts`, `articles.ts`
- `src/layouts/*`, `src/components/SeoHead.astro`, search/calculator primitives
- `src/pages/[category]/*`, `search-index.json.ts`, `robots.txt.ts`
- `scripts/validate-*.mjs`, `astro.config.mjs` sitemap filter wiring
- `docs/site-factory/*` (playbook; live paths documented therein)

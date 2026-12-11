# Architecture

How this Astro SEO content site is structured. **Live paths in this repository are authoritative.**

Labels:

- **Live behavior (this repo):** exact paths today
- **Generic pattern:** what to reproduce elsewhere
- **Niche-specific:** Mom's Next Dollar content/branding

---

## Annotated directory tree

```text
moms-next-dollar/
├── astro.config.mjs              # site URL from SITE_URL, trailingSlash, sitemap filter, Tailwind
├── package.json                  # check, build, test:tools, validate:*
├── public/
│   ├── favicon.svg
│   ├── og-default.svg
│   └── images/articles/          # Featured images (WebP preferred at publish)
├── scripts/
│   ├── test-tools.mjs            # Calculator test runner (add per-tool tests as tools ship)
│   ├── validate-content.mjs
│   ├── validate-links.mjs
│   └── validate-seo.mjs
├── docs/
│   ├── editorial-guidelines.md
│   ├── article-research-brief-template.md
│   └── site-factory/
├── .cursor/commands/
│   ├── create-content-cluster.md
│   ├── publish-content-cluster.md
│   └── write-article-batch.md
└── src/
    ├── content.config.ts         # Zod article schema
    ├── content/articles/         # Markdown articles
    ├── config/
    │   ├── site.ts               # SITE_NAME, SITE_URL, author, contact, OG, search chips
    │   ├── categories.ts         # Closed category enum + hub meta
    │   ├── navigation.ts         # Primary/footer nav (categories auto-derived)
    │   ├── review.ts             # reviewLevel taxonomy + callout copy
    │   └── indexing.ts           # NOINDEX_PATHS shared with sitemap filter
    ├── data/
    │   └── tools.ts              # Calculator registry
    ├── layouts/
    │   ├── BaseLayout.astro
    │   ├── PageLayout.astro
    │   └── ArticleLayout.astro
    ├── components/
    ├── pages/
    │   ├── index.astro
    │   ├── 404.astro
    │   ├── search.astro
    │   ├── search-index.json.ts
    │   ├── robots.txt.ts
    │   ├── [category]/index.astro
    │   ├── [category]/[slug].astro
    │   ├── calculators/
    │   └── about|contact|privacy|terms|disclaimer.astro
    ├── styles/global.css
    └── utils/
        ├── seo.ts
        ├── indexing.ts
        ├── schema.ts
        ├── articles.ts
        ├── search.ts
        └── search-rank.ts
```

---

## Routing model

| URL shape | Source |
|-----------|--------|
| `/` | Homepage |
| `/[category]` | Category hub (`CategoryArchive`) |
| `/[category]/[slug]` | Article |
| `/calculators` | Tool hub (noindex when no available tools) |
| `/calculators/[tool-slug]` | Individual calculator pages (when added) |
| `/search` | Internal search UI (always noindex) |
| `/search-index.json` | Search documents |
| Legal routes | Static Astro pages |

Mom's Next Dollar categories: `side-hustles`, `make-money-online`, `sell-from-home`, `home-businesses`, `platforms`.

---

## Layout hierarchy

```text
BaseLayout
  SeoHead (title, description, canonical, robots, OG, Twitter)
  optional JSON-LD script(s)
  Header + Footer
  <main>
    PageLayout OR ArticleLayout OR raw page content
```

---

## Published vs draft separation

Implemented in `src/utils/indexing.ts`.

An article is **indexable** only when all are true:

1. `draft === false`
2. `noindex === false`
3. Body/description/summary/sources/FAQ do **not** match the placeholder pattern

Effects of non-indexable articles: omitted from static routes, search index, hubs, related resolution, and sitemap.

**Default:** `draft` defaults to `true` in the Zod schema.

Empty category hubs set `noindex` until they have at least one published article (same idea as the calculators hub).

---

## Search

1. `src/pages/search-index.json.ts` → `buildSearchIndex()` in `src/utils/search.ts`
2. Only indexable articles
3. `src/pages/search.astro` ranks with `searchArticles` / `suggestArticles`
4. Search page always `noindex, follow`; `robots.txt` disallows `/*?q=`

Suggestion chips: `SEARCH_SUGGESTIONS` in `src/config/site.ts`.

---

## Sitemap and robots

- `@astrojs/sitemap` filter uses `NOINDEX_PATHS` from `src/config/indexing.ts` (`/404`, `/search`) and also excludes `/search-index.json` and `/robots.txt`
- Draft/placeholder articles never appear (not built)
- `src/pages/robots.txt.ts` emits Allow `/`, Disallow `/*?q=`, Sitemap `${SITE_URL}/sitemap-index.xml`

---

## Canonicals

1. `SITE_URL` from `src/config/site.ts` (must match Astro `site`)
2. `absoluteUrl(path)` in `src/utils/seo.ts`
3. `SeoHead.astro` emits absolute canonical from page `path`
4. `trailingSlash: 'never'`

---

## Structured data

JSON-LD only via `src/utils/schema.ts`:

| Type | Typical attachment |
|------|--------------------|
| `BlogPosting` | `ArticleLayout` |
| `BreadcrumbList` | `PageLayout` / `ArticleLayout` |
| `CollectionPage` | Category hubs / calculators hub |
| `WebApplication` | Calculator pages |
| `Organization` / `WebSite` | Homepage |

No FAQPage JSON-LD yet (FAQ UI exists). Do not add Offer / AggregateRating / Review unless true and approved.

---

## Calculators

Pattern when adding a tool:

```text
src/utils/[tool].ts
scripts/test-[tool].mjs   # wire into scripts/test-tools.mjs
src/components/[Tool].astro
src/pages/calculators/[slug].astro
src/data/tools.ts
```

Currently no niche calculators ship; registry is empty and `/calculators` is noindex.

---

## Analytics

`@vercel/analytics/astro` is imported in `BaseLayout.astro`. Privacy page must stay aligned with that behavior.

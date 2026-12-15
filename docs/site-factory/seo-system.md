# SEO System

Metadata, indexing, social tags, and structured data for this repository.

---

## Title generation

`src/utils/seo.ts` → `buildTitle` appends ` | [SITE_NAME]` unless the title already is/contains the brand.

Article H1 comes from frontmatter `title` in `ArticleLayout`.

---

## Meta descriptions

Page prop or article `description` via `SeoHead.astro`. Placeholder descriptions block indexability.

---

## Canonical logic

1. `SITE_URL` in `src/config/site.ts` (must match `astro.config.mjs` `site`)
2. `absoluteUrl(path)` joins and normalizes trailing slashes (`trailingSlash: 'never'`)
3. `SeoHead` emits absolute canonical from `path`
4. Query parameters are not part of the canonical

---

## Robots directives

| Case | Behavior |
|------|----------|
| Normal public page | No robots meta (indexable) |
| `noindex` prop true | `noindex, nofollow` by default |
| Search page | `noindex, follow` |
| Article draft or `noindex` frontmatter | `ArticleLayout` passes `noindex` |
| Hub with `?q=` | noindex |
| Empty category hub | noindex until published articles exist |
| Calculators hub with no available tools | noindex |

Generated `robots.txt` (`src/pages/robots.txt.ts`):

```text
User-agent: *
Allow: /
Disallow: /*?q=

Sitemap: https://www.momsnextdollar.com/sitemap-index.xml
```

---

## Sitemap

`@astrojs/sitemap` uses `shouldIncludeInSitemap()` from `src/utils/sitemap-exclusions.ts`:

- Always excludes `NOINDEX_PATHS` (`/404`, `/search`), `/search-index.json`, and `/robots.txt`
- Excludes **empty category hubs** until they have at least one indexable article
- Excludes `/calculators` until `tools.ts` has an `available` tool
- Drafts/placeholders are never built as article routes

When a hub gains eligible content, it becomes indexable (robots meta) and sitemap-eligible automatically on the next build.

---

## Structured data

JSON-LD only (`src/utils/schema.ts`):

- BlogPosting, CollectionPage, WebApplication, Organization, WebSite, BreadcrumbList
- Not implemented: FAQPage; Product/Offer/AggregateRating/Review (do not invent)

---

## Open Graph and Twitter

`SeoHead.astro` emits `og:*` and Twitter `summary_large_image`. Image fallback: `DEFAULT_OG_IMAGE` from site config.

---

## Implementation map

| Concern | File |
|---------|------|
| Site constants | `src/config/site.ts` |
| Titles / absolute URLs | `src/utils/seo.ts` |
| Indexability | `src/utils/indexing.ts` |
| Shared noindex paths | `src/config/indexing.ts` |
| JSON-LD | `src/utils/schema.ts` |
| Meta tags | `src/components/SeoHead.astro` |
| Layout wiring | `src/layouts/BaseLayout.astro` |
| Sitemap filter | `astro.config.mjs` |
| robots.txt | `src/pages/robots.txt.ts` |

---

## Standing rules

1. Avoid duplicate JSON-LD and microdata for the same entities
2. Do not add unsupported Offers, ratings, or reviews
3. Do not index internal search-result URLs
4. Do not include drafts in routes, search, or sitemap
5. Keep canonicals absolute and query-free

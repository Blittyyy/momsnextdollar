# Internal Linking

Standards for hubs, related articles, contextual links, and calculator cross-links.

---

## Link types

### Category hub links

- Primary nav (`src/config/navigation.ts`) derives category links from `CATEGORIES`
- Hubs list **indexable** articles only via `getArticlesByCategory`

### Subcategory groupings

- Editorial `subcategory` frontmatter values
- `groupBySubcategory` + labels from `src/config/categories.ts`

### `relatedArticles`

- Frontmatter array of **slugs**
- Resolved by `getRelatedArticles` against indexable articles
- Rendered by `RelatedArticles.astro`

### Contextual body links

- Markdown links to published URLs only

### Reciprocal links

- Added during publish-cluster when naturally useful — never forced

### Calculator ↔ article links

- When tools exist, link only when calculation helps the reader’s next step

---

## Automated checks

`npm run validate:links` (requires `dist/`) extracts internal hrefs from built HTML and flags broken routes / draft leakage.

---

## Recommended standard

1. Every published article belongs to one primary category hub
2. Prefer 2–5 `relatedArticles` when siblings exist
3. Body links only for distinct intents
4. Never link to drafts, placeholders, or intentionally private noindex URLs
5. Re-audit after slug changes (add redirects if URLs change post-launch)

---

## Implementation map

| Concern | Location |
|---------|----------|
| `articlePath` / breadcrumbs | `src/utils/articles.ts` |
| Related resolution | `getRelatedArticles` |
| Hub listings | `src/pages/[category]/index.astro` + `CategoryArchive.astro` |
| Nav | `src/config/navigation.ts` |
| Tool registry | `src/data/tools.ts` |

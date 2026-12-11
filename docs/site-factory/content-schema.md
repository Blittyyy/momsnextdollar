# Content Schema

Live article frontmatter schema: `src/content.config.ts`.

---

## Collection basics

| Item | Live behavior |
|------|---------------|
| Collection name | `articles` |
| Loader | `glob` on `./src/content/articles/**/*.{md,mdx}` |
| Config file | `src/content.config.ts` |
| Draft default | `draft: true` |

> Note: `.mdx` is allowed by the glob, but `@astrojs/mdx` is not installed. Prefer Markdown unless MDX support is intentionally added.

---

## Category enum (Mom's Next Dollar)

Defined in `src/config/categories.ts`:

```ts
ARTICLE_CATEGORIES = [
  'side-hustles',
  'make-money-online',
  'sell-from-home',
  'home-businesses',
  'platforms',
]
```

Boundaries: opportunity roundups → `side-hustles`; platform reviews/comparisons → `platforms`; detailed tutorials → the matching income/business category.

---

## Review level enum

Defined in `src/config/review.ts`:

```ts
REVIEW_LEVELS = ['none', 'general', 'caution', 'professional']
```

Default: `'general'`. Callout copy from `reviewCopy()` — niche-specific for income guidance.

Field name in frontmatter: **`reviewLevel`** (not `safetyLevel`).

---

## Source object

| Field | Type | Required |
|-------|------|----------|
| `title` | string (min 1) | yes |
| `url` | string | optional |
| `publisher` | string | optional |
| `accessed` | string | optional |
| `note` | string | optional |

---

## FAQ object

| Field | Type | Required |
|-------|------|----------|
| `question` | string (min 1) | yes |
| `answer` | string (min 1) | yes |

UI: `ArticleFaq.astro`. No `FAQPage` JSON-LD emitted yet.

---

## Article fields (summary)

| Field | Notes |
|-------|-------|
| `title` | H1 + document title |
| `description` | Meta + OG/Twitter |
| `summary` | Optional short answer near top |
| `slug` | Lowercase kebab-case |
| `category` | Closed enum |
| `subcategory` | Optional hub grouping key |
| `publishedDate` | Required |
| `updatedDate` | Optional |
| `author` | Required; default byline from site config |
| `reviewedBy` | Optional; only if review happened |
| `tags` | string[] |
| `featuredImage` / `featuredImageAlt` | Alt required if image set |
| `draft` | default `true` |
| `noindex` | default `false` |
| `sources` | citation array |
| `relatedArticles` | slug array |
| `reviewLevel` | enum above |
| `featured` | homepage preference flag |
| `affiliateDisclosure` | shows disclosure component |
| `faq` | optional Q&A |

TubWise-only fields such as `brand` / `model` / `errorCode` are **not** in this starter schema.

---

## Indexability

`isIndexableArticle` requires `draft === false`, `noindex === false`, and no placeholder content in body/description/summary/sources/faq.

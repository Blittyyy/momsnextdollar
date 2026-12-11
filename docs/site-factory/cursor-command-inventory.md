# Cursor Command Inventory

Live workflows in `.cursor/commands/` for this repository.

---

## Summary

| Command | Role |
|---------|------|
| `create-content-cluster.md` | Research + draft unpublished cluster (default 5) |
| `publish-content-cluster.md` | Publish approved drafts (all-or-nothing) |
| `write-article-batch.md` | Lighter 3–5 draft batch |

Commands re-read live schema/config each run. They do not commit, push, or deploy.

---

## 1. `create-content-cluster.md`

- Inputs: topic titles (default 5; configurable)
- Reads: `src/content.config.ts`, `src/config/categories.ts`, `src/config/review.ts`, `docs/editorial-guidelines.md`, existing articles, `src/config/site.ts` author defaults
- Hard stops: overlap, weak sources, thin/router pages, unmet review requirements
- Writes: new `src/content/articles/*.md` only with `draft: true`, `noindex: true`
- Validates: `npm run check`, `npm run build`; drafts absent from routes/hubs/search/sitemap

---

## 2. `publish-content-cluster.md`

- Requires explicit user approval in the conversation
- All-or-nothing publish
- May update reciprocal links and featured images
- Validates: `npm run check`, `npm run build`, `npm run validate`
- Does not commit/push/deploy or submit Search Console URLs

---

## 3. `write-article-batch.md`

- Inputs: 3–5 working titles
- Draft-only; skips failing titles rather than inventing replacements
- Validates: `npm run check`, `npm run build`

---

## Shared behaviors to preserve

1. Re-inspect live schema every run
2. Primary sources for facts; SERP for structure only
3. Draft defaults unpublished
4. No commit/push/deploy inside commands
5. Skip or stop rather than invent (especially earnings/testimonials)

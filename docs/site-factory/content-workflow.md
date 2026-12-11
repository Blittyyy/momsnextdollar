# Content Workflow

End-to-end article process for Mom's Next Dollar. Enforced partly by `.cursor/commands/` and partly by human/agent discipline.

---

## End-to-end process

### 1. Topic research

Identify real search intents moms express. Prefer problems with distinct decision value. Skim SERPs for structure only — never as factual sources.

Style sources: `docs/editorial-guidelines.md`, recent published articles in the same category.

### 2. Intent validation

Record exact intent, “done” state, category/subcategory, and `reviewLevel`. Reject vague umbrella topics that only produce routers.

Optional: `docs/article-research-brief-template.md`.

### 3. Overlap check

Compare against every published and draft article. Hard stop on meaningful overlap.

### 4. Primary-source validation

Prefer official platform docs, fee schedules, government guidance. Do not treat forums, affiliate listicles, AI summaries, or competitor SEO pages as authorities.

### 5. Draft generation

Create Markdown under `src/content/articles/<slug>.md`.

```yaml
draft: true
noindex: true
featured: false
affiliateDisclosure: false
```

### 6–8. Review, safety, scope

No placeholders; sources scoped; category boundaries respected; no invented earnings/testimonials; `relatedArticles` resolve.

### 9. Images (publish time)

Unique featured images when needed (WebP preferred; common convention 1200×800).

### 10–13. Hubs, reciprocal links, search, sitemap

Hubs auto-list indexable articles. Search index and sitemap update on `astro build`.

### 14. Build validation

```bash
npm run check
npm run build
npm run test
npm run validate
```

### 15. Commit and deployment

Cursor commands do **not** commit, push, or deploy.

### 16. Search Console

Submit sitemap; request indexing sparingly for finished canonical URLs only.

---

## Command mapping

| Step | `write-article-batch` | `create-content-cluster` | `publish-content-cluster` |
|------|----------------------|--------------------------|---------------------------|
| Inspect schema/corpus | ✓ | ✓ | ✓ |
| Overlap + source validation | ✓ | ✓ | ✓ |
| Draft with draft/noindex | ✓ | ✓ | — |
| Flip publish flags | ✗ | ✗ | ✓ (after approval) |
| Images + reciprocal links | ✗ | ✗ | ✓ |
| Commit/deploy | ✗ | ✗ | ✗ |

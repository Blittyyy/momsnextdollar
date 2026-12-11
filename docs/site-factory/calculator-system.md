# Calculator System

Client-side utilities separated from niche formulas.

---

## Architecture

```text
src/utils/[tool-name].ts     → pure calculate + validate
scripts/test-[tool-name].mjs → unit tests (wire into scripts/test-tools.mjs)
src/components/[Tool].astro  → markup + client <script>
src/pages/calculators/…      → educational page + WebApplication schema
src/data/tools.ts            → hub registry (available | coming-soon)
```

Result shape:

```ts
{ ok: true, result } | { ok: false, errors: { field: string, message: string }[] }
```

Privacy: inputs stay in the browser unless you intentionally add persistence and update Privacy.

---

## Live status (Mom's Next Dollar)

- Registry in `src/data/tools.ts` is **empty**
- `/calculators` hub remains and self-marks **noindex** when no available tools
- `npm run test:tools` runs `scripts/test-tools.mjs` (exits 0 until tool tests are added)

---

## When adding a tool

1. Implement pure util + tests
2. Build accessible UI (labels, errors, `aria-live`, reset)
3. Add educational page with caveats and related guides
4. Register in `tools.ts` with `status: 'available'`
5. Run `npm run test`, `check`, `build`, `validate`

Coming-soon cards must not link to missing routes (`ToolCard` only links `available` tools).

---

## Checklist before indexing a calculator

| Question | Fail means |
|----------|------------|
| Useful? | Skip or keep non-indexed |
| Accurate within stated assumptions? | Do not ship |
| Safe caveats? | Harden or skip |
| Supportable method? | Do not invent precision |
| Distinct from existing tools/articles? | Merge or drop |
| Privacy claims accurate? | Update Privacy |

Do **not** add Offer/price schema to free utilities unless true and approved.

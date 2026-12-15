# New Site Setup Template

Filled brief for **Mom's Next Dollar**.

---

## Identity

| Field | Value |
|-------|-------|
| Site name `[SITE_NAME]` | Mom's Next Dollar |
| Domain `[DOMAIN]` | https://www.momsnextdollar.com |
| Tagline | Real ways for moms to earn extra income. |
| One-sentence positioning | Researched, practical guidance for moms seeking legitimate, flexible ways to earn extra income. |

---

## Niche and audience

| Field | Value |
|-------|-------|
| Niche `[NICHE]` | Side hustles and extra income for moms |
| Primary audience | Mothers seeking legitimate, flexible additional income |
| Secondary audience | Stay-at-home moms, working moms, single moms |
| Jobs-to-be-done | Evaluate opportunities; understand costs/time; start selling, freelancing, or a small home business safely |
| Geographic / regulatory scope | Primarily U.S.-relevant guidance; flag jurisdiction limits; no personalized tax/legal advice |

---

## Problem categories

1. Finding flexible side hustles that fit family life
2. Earning online through skills, freelance, and remote tasks
3. Selling products from home
4. Starting and running a small home-based business
5. Choosing and using earning apps/platforms wisely

---

## Excluded topics

- Get-rich-quick and guaranteed passive-income schemes
- MLM / network-marketing promotion as a default recommendation
- Invented earnings, testimonials, or credentials
- Personalized tax, legal, or financial advice
- Thin duplicate listicles for the same search intent

---

## Primary-source requirements

| Source class | Allowed? | Notes |
|--------------|----------|-------|
| Official manufacturer docs | N/A / platform docs | Prefer official platform help centers, fee pages, terms |
| Government / standards bodies | Yes | Tax, consumer protection, business registration overviews |
| Peer-reviewed / professional associations | Yes when scoped | |
| Retailer / affiliate copy | No as facts | Disclose affiliates; do not cite as proof of earnings |
| Forums / social | No as facts | |
| Competitor SEO pages | Structure only | |

Minimum sources per technical / earnings-bearing article: at least one scoped primary source for core claims; more when citing pay figures.

---

## Safety / legal boundaries

| Boundary | Rule |
|----------|------|
| DIY allowed | Researching opportunities, applying to platforms, basic setup steps that are publicly documented |
| DIY forbidden | Inventing legal/tax positions; instructing readers to misrepresent income or evade rules |
| When to recommend professionals | Tax filing, entity formation, licensing, employment classification, contracts |
| Medical / financial / legal claims policy | No personalized advice; use `professional` reviewLevel when relevant |
| Disclaimer needs | Income variability; not tax/legal advice; affiliate disclosure when used |

Draft `reviewLevel` enum values for this niche:

- none
- general
- caution
- professional

---

## Content categories and subcategories

| Category slug | Label | Example subcategories |
|---------------|-------|-----------------------|
| side-hustles | Side Hustles | flexible-ideas, part-time, seasonal |
| make-money-online | Make Money Online | freelancing, remote-work, digital-products, surveys |
| sell-from-home | Sell From Home | handmade, resale, product-prep |
| home-businesses | Home Businesses | startup, operations, customers |
| platforms | Apps & Platforms | reviews, comparisons, getting-started |

Special URL models needed? (e.g. brand/code pages): No — standard `/[category]/[slug]` only.

**Boundaries:** opportunity roundups → Side Hustles; platform reviews/comparisons → Apps & Platforms; detailed tutorials → the matching income/business category.

---

## Calculators / tools

| Tool idea | Useful? | Accurate method known? | Safe? | Sources? | Index? |
|-----------|---------|------------------------|-------|----------|--------|
| (TBD — none shipped yet) | | | | | |

Infrastructure retained at `/calculators` with empty registry (hub noindexes until a tool is available).

---

## Brand voice

- Tone: Direct, practical, encouraging without hype
- Reading level: Clear plain language
- Phrases to avoid: “guaranteed,” “passive income with no work,” “get rich,” invented “I made $X”
- Direct-answer style? Yes

---

## Visual direction

- Palette concept: Neutral navy/stone starter tokens retained for Phase 1 (full redesign later)
- Typography direction: System stack for Phase 1; expressive fonts in a later design pass
- Photography style: TBD (real context; no fake lifestyle earnings screenshots)
- Light-only or dark support: Light-only for now

---

## Monetization plan

| Channel | Planned? | Disclosure needs |
|---------|----------|------------------|
| Affiliates | Possible later | On-page disclosure + `affiliateDisclosure` |
| Digitals / tools | Possible calculators | Honest utility; no fake Offer schema |
| Lead gen | TBD | |
| Ads | TBD | Update Privacy before enabling |

No fake ratings/reviews/offers in schema.

---

## Author / editorial model

| Field | Value |
|-------|-------|
| Default author byline | Mom's Next Dollar Editorial Team |
| Expert review process | Optional `reviewedBy` only when review actually happened |
| Update cadence for critical pages | When platform fees/rules change materially |
| Who can approve publish | Human approval required before publish-cluster |

---

## Publishing cadence

| Item | Value |
|------|-------|
| Cluster size | Default 5 (configurable) |
| Draft tool | create-cluster / write-batch |
| Publish tool | publish-cluster |
| Target velocity | Quality-first; no vanity page counts |

---

## Quality gates adopted

Confirm adoption of:

- [x] Overlap hard stop
- [x] Primary-source hard stop
- [x] Safety hard stop
- [x] Draft/noindex triple gate
- [x] No commit inside content commands
- [x] Calculator test requirement when tools ship

Custom gates for this niche:

- No invented earnings/testimonials/credentials
- Distinguish potential vs verified earnings
- No MLM promotion / get-rich-quick framing
- Category boundary check (roundup vs platform vs tutorial)

---

## Launch target

| Field | Value |
|-------|-------|
| Target launch window | TBD |
| Minimum quality package (describe, not vanity count) | Legal shells complete; brand config live; first researched cluster published; empty hubs honest |
| Must-have tools at launch | None required |
| Analytics | Vercel Analytics (wired in BaseLayout) |
| Search Console owner | TBD |

---

## Notes / risks

- Contact email still `[CONTACT_EMAIL_REQUIRES_REVIEW]`
- Legal entity / jurisdiction / counsel-reviewed terms still open
- No real articles yet (Phase 1 foundation only)
- Visual redesign deferred

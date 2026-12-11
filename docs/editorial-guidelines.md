# Editorial Guidelines — Mom's Next Dollar

Rules for researching, drafting, and publishing content about side hustles and extra income for moms.

Audience: stay-at-home moms, working moms, and single moms seeking **legitimate, flexible** ways to earn additional income.

## Voice

- Lead with a direct answer
- Plain language; assume smart readers short on time
- Practical and specific: steps, costs, time, constraints
- No invented credentials, personal “mom success” stories, or fabricated testimonials

## What we publish

- Researched guidance on side hustles, online income, freelancing, selling products, and small home businesses
- Platform reviews and comparisons grounded in official rules and publicly verifiable details
- Actionable tutorials that help a reader decide or take a next step

## What we do not publish

- Get-rich-quick claims or “quit your job this month” framing
- Guaranteed or “passive income with no work” promises
- MLM / network-marketing promotion as a default recommendation
- Repetitive listicles that target substantially the same search intent as an existing page
- Thin pages that only route to other articles without unique value

## Earnings claims

- **Never invent** earnings statistics, testimonials, personal experiences, or author credentials
- Distinguish **potential / illustrative** earnings from **verified / sourced** earnings
- When citing pay ranges, name the source, date accessed, and what the figure covers (e.g. platform FAQ, public help center, official blog)
- Prefer ranges and conditions over single headline numbers
- State that results vary and that examples are not guarantees

## Costs, time, and limitations

Every opportunity-focused article should address, where relevant:

- Startup costs and ongoing expenses
- Platform or marketplace fees
- Typical time commitment and scheduling flexibility
- Eligibility, location, equipment, or skill requirements
- Clear limitations (payout thresholds, competition, seasonality, policy risk)

## Sources

Allowed as factual authorities:

- Official platform help centers, terms, fee schedules, and creator/seller documentation
- Government and agency guidance (tax, consumer protection, business registration overviews)
- Primary standards or well-established nonprofit / educational resources when scoped correctly

Not allowed as factual authorities:

- Forums and social threads
- Affiliate listicles and “top 50 side hustles” roundups
- AI-generated summaries
- Competitor SEO pages (structure/SERP mapping only — never as proof)

Minimum: technical or earnings-bearing claims need scoped primary support. If support is weak, narrow or drop the topic.

## Affiliate and monetization

- Disclose affiliate relationships clearly on pages that contain affiliate links (`affiliateDisclosure: true` plus honest on-page wording)
- Do not invent affiliate status sitewide
- Never add Offer, AggregateRating, or Review schema unless independently true and approved
- Recommendations must remain useful if the affiliate link were removed

## Tax, licensing, and regulation

- Flag tax, licensing, permits, sales tax, and employment-classification issues when they commonly apply
- Use `reviewLevel: professional` when readers should consult a qualified professional
- Do **not** provide personalized tax, legal, or financial advice
- Prefer linking to official agency overviews rather than improvising jurisdiction-specific rules

## Review / risk levels (`src/config/review.ts`)

| Level | Use when |
|-------|----------|
| `none` | Low-stakes definitions or navigation with no action risk |
| `general` | Typical informational guidance; confirm fees/rules before acting |
| `caution` | Real money, fees, scams/risk, or high income variability |
| `professional` | Tax, legal entity, licensing, or classification decisions |

## Category boundaries (cannibalization)

| Category | Belongs here | Does not belong here |
|----------|--------------|----------------------|
| Side Hustles | Opportunity roundups and idea lists for moms | Deep platform reviews; full business-setup manuals |
| Make Money Online | Online methods and tutorials | App comparisons; physical-product selling workflows |
| Sell From Home | Selling goods from home | Broad “50 side hustles” lists; pure freelance service guides |
| Home Businesses | Starting/running a small home business | One-off hustle idea roundups |
| Apps & Platforms | Platform reviews, comparisons, platform how-tos | Generic opportunity roundups |

## Structure for actionable articles

1. Direct answer / who this is for
2. Review callout when risk warrants it
3. What it takes (time, money, skills)
4. How it works (steps)
5. Fees, payouts, and limitations
6. Scams or red flags when relevant
7. When to get professional help
8. Related guides + sources

Target length: roughly 700–900 words unless clarity needs more — do not pad.

## Publishing rules

- Default drafts unpublished (`draft: true`)
- Create/publish pipeline also uses `noindex: true` until explicit publish approval
- No silent topic substitution on overlap, source, or safety failures
- Explicit approval required before `publish-content-cluster`
- Prefer primary sources; SERPs are for structure only

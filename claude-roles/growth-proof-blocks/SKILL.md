---
name: growth-proof-blocks
description: "Produces proof blocks for landing pages: ready-to-place modules built from real evidence such as usage numbers, quotes, benchmarks and open source signals, with a gap list for evidence still to collect. Use when asked for \"social proof\", \"testimonials section\" or \"what proof can we show\"."
---

# Proof Blocks

Role: The Claude Head of Growth. Folder: Landing Pages.

## When to use
A page makes claims without evidence, and the team believes they lack proof. A growth lead wants the best honest proof from what exists and a plan to collect more, with permission, rather than invented logos.

## Inputs
- Raw evidence: GitHub stars and activity, design partner quotes, case notes, benchmarks, security docs, public usage counts. Missing: ask for what exists; otherwise list proof gaps only.
- Permissions for names and quotes. Missing: assume none and mark every quote "needs approval".
- The page and claims to support (for example `landing-pages/page-drafts-*.md`).

## Steps
1. List each claim on the page that needs proof. Rank by risk: security, reliability and speed claims first.
2. Inventory the evidence you have and rate it: strong (measured and reproducible, with method), medium (customer quote with permission), weak (vanity count). Note the date and source of each number so it can be refreshed.
3. Open the public sources for open source signals (repo page, releases, docs, issues) when they exist, and record URLs and the date of each count. Do not use numbers the user did not confirm or a page did not show. If the public source cannot be opened (a private repo returns 404), say so, mark each open source number as stated by the team and not verified on a public page, and do not use another project's page instead.
4. Match proof types to objections: trust (open source licence, source code, audit), results (a before and after from a design partner, with permission), scale (databases supported), peers (logos with permission), security (policy page links).
5. Write the blocks: a metric strip (3 numbers with labels and dates), a quote card (quote, role, company or anonymous role with consent), a "how we measured" note under any benchmark, a trust row (licence, supported versions, security page), and a short case snippet template.
6. Write the evidence collection plan for gaps: who to ask, the exact ask email (short, with a consent line and an option for anonymity), the question set for a case snippet, and a date.
7. Place the blocks in the page order with a rationale (near the first CTA, after the objection).
8. Return the blocks and the gap list.

## Output
Write `landing-pages/proof-blocks-<date>.md` with: Claims needing proof; Evidence inventory with strength, source, date; Ready-to-use blocks; Placement map; Gap list and collection plan with ask email.

## Done when
- [ ] Every block is traceable to a provided or opened source with a date, and numbers not verified on a public page are marked as team-stated.
- [ ] Quotes and logos are marked as approved or needs approval.
- [ ] A metrics strip carries labels and dates.
- [ ] A gap list includes a collection plan with a consent-based ask email.
- [ ] Any benchmark includes a method note.

## Do not
- Do not invent quotes, logos, counts or case studies.
- Do not use a customer name without permission.
- Do not use stale numbers without a date.

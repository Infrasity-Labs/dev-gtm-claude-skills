---
name: gtm-proof-points
description: "Builds an inventory of proof for a developer product (numbers, quotes, benchmarks, adoption signals) with a strength rating and a plan to close the gaps. Use when a founder says \"what proof do we have\", \"we need credibility\" or \"buyers ask for case studies we do not have\"."
---

# Proof Points

Role: The Claude GTM Co-founder. Folder: Positioning.

## When to use
Buyers ask "why should I trust this" and the founder answers with claims. They need to know which proof they can use today, with what wording, and which to create next.

## Inputs
- Product brief and any metrics. If missing, ask for stars, users, customers and any measured results.
- Existing testimonials, benchmarks, repos, audits, talks. If none, the inventory will mostly be gaps, and that is a valid result.
- The top 3 buyer objections, if known. If missing, assume: is it safe, does it work with my stack, will it be maintained. Add any objection heard in call transcripts or lost-deal notes (for example security review).

## Steps
1. Write each buyer objection as a question the buyer has, then list the claims the product makes that answer it.
2. Inventory every existing proof asset: numbers, public repo signals, customer quotes with permission, benchmark results, security docs, integrations, talks. Give each a source (file, URL, person) and a date. If the source has no date, write "undated" and treat the number as stale until recounted; never assume today's date. Open any public URLs and confirm they say what you plan to cite. If a URL cannot be opened, rate the asset C until it is confirmed and say why. Where two sources disagree (for example a customer list and a lead list), record the conflict.
3. Rate each asset on 4 levels: A verifiable by a third party (public repo, public customer logo with permission, independent benchmark), B verifiable with data you can share, C a quote or claim by you or a customer, D a claim without support. Only A and B can headline.
4. Write the exact approved wording for each usable proof point, including the number, the date and the caveat (for example "1,900 GitHub stars as of <date>"). For undated sources write the date as `[date of export]` and flag it as must-fill before use. State what the number includes (for example pilots counted as paying). Flag stale numbers and contract end dates that will change them.
5. Map proof to objections in a matrix and mark empty cells as gaps.
6. For each gap write the cheapest way to create the proof in 30 days (a published benchmark script anyone can run, a design partner quote request, a security FAQ, a migration guide) with an owner and effort estimate.
7. Rank the gaps by how many deals they affect, counting rows in the lead or customer files, and label any count that relies on guesses as an inference. List the next 3 to create.

## Output
Write `positioning/proof-points-<date>.md` with the objection list, the asset inventory table (asset, level, source, date, approved wording), the proof by objection matrix, the gap plan and the top 3 to build. Include a Do not claim list.

## Done when
- [ ] Every asset has a source, a date (or an explicit undated flag) and an A to D rating.
- [ ] Approved wording includes the number, a date or a flagged date placeholder, and the caveat for each A or B item.
- [ ] The matrix maps proof to at least 3 objections and marks gaps.
- [ ] The gap plan has 5 or more items with effort estimates.
- [ ] A Do not claim list exists for unsupported statements.

## Do not
- Invent numbers, logos, quotes or benchmark results.
- Use a customer name or quote without recorded permission.
- Round numbers upward.
- Rate unsupported claims above D.

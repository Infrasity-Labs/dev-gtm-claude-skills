# Example run: Proof Blocks

A recorded run of `/growth-proof-blocks` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our landing page makes claims without evidence. What proof can we honestly show? We have no customer quotes yet.

## The result

# Proof blocks for the Lattice landing page (FICTIONAL sample data), date 2026-12-29

All Lattice numbers are fictional sample numbers from `product-brief.md`, treated as stated by the team on 2026-12-29. The public repo could not be opened: https://github.com/lattice-sample/lattice returned HTTP 404 on 2026-12-29 because the product is fictional. Open source signals are therefore taken from the brief only and marked "not verified on a public page".

## Claims needing proof (ranked by risk)
1. "Shows lock risk and estimated duration before you apply" (reliability and speed): highest risk, needs a measured, reproducible check.
2. "Automatic rollback if checks fail" (reliability): high risk, needs a demo or test.
3. "Runs the migration on a shadow copy" (security: where does data go?): high risk, needs a security explanation.
4. "Open source under Apache-2.0": low risk, verifiable on the repo and licence file.
5. "Supports PostgreSQL and MySQL; SQLite in beta": low risk, verifiable from docs.
6. "Teams use it" (social proof): medium risk, needs permission.

## Evidence inventory
| Evidence | Strength | Source and date | Notes |
|---|---|---|---|
| Apache-2.0 licence on the core | Strong if the LICENSE file is public | product brief, 2026-12-29; repo not openable (404) | Verify on the real repo before publishing |
| PostgreSQL and MySQL supported, SQLite beta | Medium (stated, no test matrix shown) | product brief | Link to the docs support matrix with versions (not provided: gap) |
| 1,900 GitHub stars | Weak (vanity count) | product brief, sample number | Not verified on a page; refresh weekly; must show the date |
| 11 design partners | Weak to medium (count only, no names or results) | product brief, sample number | Names need permission; count may be used if the partners agree to being counted |
| 14 blog posts | Weak | product brief | Not proof of product quality; do not use |
| Shadow run reports lock risk and duration | Not evidenced | product brief claim | No benchmark or method provided: gap |
| Automatic rollback | Not evidenced | product brief claim | No test result provided: gap |
| Customer quotes, logos, case studies | None | none | Gap; none invented |

## Ready-to-use blocks
**Metric strip (3 numbers, labelled and dated; sample numbers, fictional):**
| 1,900 | 11 | 2 |
|---|---|---|
| GitHub stars, as of 2026-12-29 (team figure, to be re-read from the repo) | design partners, as of 2026-12-29 (team figure) | databases supported in the core (PostgreSQL and MySQL), SQLite in beta |

Use "design partners" only after the partners agree to being counted. Do not show the stars number until it is read from the live repo on the publication date.

**Quote card:** no approved quote exists. Template (needs approval): "[one sentence about what changed for them]" - [role, company type; or "Platform engineer at a fintech company" if anonymous], [date]. Status: NEEDS APPROVAL, no text shown on the page until written consent is received.

**"How we measured" note (to sit under any benchmark):** "We ran [N] migrations on [database and version], table sizes [range], on [hardware]. Lock risk reported by Lattice was compared to locks observed in [pg_locks or equivalent] during the real apply. Method and scripts: [link]." Status: no benchmark exists yet, so this is a template; do not publish any numbers until the method has been run.

**Trust row:** Apache-2.0 licence, source code link, supported versions list, security page link, changelog link. Each item must link to a real page; the security page is a gap.

**Case snippet template (needs approval):** Situation (their stack and the risk), Action (what they ran with Lattice), Result (a measured fact such as "caught a table lock before apply", with a date), Quote, Approval line "Approved by [name] on [date]".

## Placement map
1. Directly under the hero CTA: trust row (licence and supported databases), because it answers "can I rely on this" at the install decision.
2. After the "how it works" section: the "how we measured" note and benchmark, once it exists; this answers the lock-risk claim.
3. Before the FAQ: quote card and case snippet, once approved, since peers and results come after the mechanism.
4. Metric strip: near the closing CTA, once the star count is refreshed.

## Gap list and collection plan
| Gap | Who to ask | Date |
|---|---|---|
| Reproducible lock-risk benchmark with method | engineering | 2027-01-15 |
| Rollback test demo and recording | engineering | 2027-01-15 |
| Security page: where shadow copy data runs | founder and engineering | 2027-01-22 |
| Design partner quotes and consent | founder, 3 of the 11 partners | ask 2027-01-08, collect by 2027-01-29 |
| Support matrix with versions | engineering | 2027-01-15 |

**Ask email (short, with consent and anonymity option):**
Subject: Could we quote your experience with Lattice?
"Hi [name], thank you for being one of our design partners. We are updating our website and would like to share one or two sentences from you about what Lattice changed for your team. Three questions: (1) What problem were you solving when you started using Lattice? (2) What did the shadow run show you that you would not have seen otherwise? (3) What would you tell another platform team considering it? You can choose: use your name and company, use your role and company type only, or stay anonymous. We will send you the exact text and the page before anything goes live, and you can withdraw consent at any time. Reply with your choice or tell us if you would rather not. - [name], Lattice (founder)."
**Case snippet question set:** their stack and team size; the migration that worried them; what Lattice reported; what they changed; the measured outcome with a date; what they would change in the product.

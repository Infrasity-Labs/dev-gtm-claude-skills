# Example run: Feature Asks

A recorded run of `/devrel-feature-asks` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Summarise the feature requests for our PM before the 1.0 planning meeting: what do developers actually want and which should we do first?

## The result

# Feature asks brief (sample run, based on sample data)

Audience: founder or product lead. Everything here is FICTIONAL sample data (feedback-items.md, community-export.md, product-brief.md). Roadmap given: Lattice 1.0 with the new shadow run feature in six weeks (brief). Customer types for Discord handles come from champions-candidates.md (li_wen works at a design partner; sam_b and ruth_ops are customers).

## Ask groups
| group | job to be done | original wording | distinct requesters | customer types | workaround today (from item text) |
|---|---|---|---|---|---|
| G1 | When I plan a migration, I need the plan as machine-readable output and a failing exit code on high lock risk, so that our approval bot can decide | F02 "Plan output as JSON please, we want to post it to our approval bot."; F13 "Plan as JSON, +1. Also want exit code 2 when lock risk is high."; D11 li_wen "any way to export the plan as JSON for our approval bot?" | 3 (two external users, li_wen at a design partner) | external x2, design partner x1 | none stated |
| G2 | When we roll out beyond one team, I need approvals and an audit log, so that platform can govern schema changes | F04 "We need approvals and an audit log before we can roll out beyond one team. Cloud pilot is fine." | 1 | design partner (logistics, 140 eng) | none stated |
| G3 | When I evaluate or adopt Lattice, I need a sample GitHub Actions workflow, so that I can run it in CI quickly | F08 "Do you integrate with GitHub Actions? We would like a sample workflow."; D05 ruth_ops "anyone using Lattice with GitHub Actions? would love a sample workflow" | 2 | prospect (fintech, 60 eng), paying team (ruth_ops) | none stated |
| G4 | When I choose a database, I need clear production criteria for SQLite, so that I know if I can rely on it | F11 "Is SQLite support production ready? Docs say beta but no criteria."; D09 same author | 1 (kai_dev, counted once) | external user | none stated |
| G5 | When shadow run meets a very large table, I need a size limit or a sampling option, so that it finishes | F07 "Is there a size limit or a sampling option?"; D04 "is there a size limit?" | 1 (sam_b, counted once) | customer | free disk space (D14: shadow run needs 2x disk) |
| G6 | When a migration already passed checks, I need a way to roll it back, so that I can recover | F03 "How do I roll back a migration that already passed checks? Docs only mention automatic rollback."; D06; D07 sam_b "same question" | 2 (li_wen, sam_b) | design partner, customer | none stated |

Workaround cost: only G5 states a workaround and its cost (spare disk equal to the table size again, so an expensive step on a 90 GB table per F05). For the rest the items give no workaround, so none is described.

## Options
**G1 plan to approval bot.** (a) Small: an exit code 2 when lock risk is high (F13). (b) Medium: a JSON plan output flag (name to be chosen by engineering; the flag name here is a proposal, not an existing flag). (c) Large: a versioned JSON schema plus a Cloud approvals hook so bots need not parse CLI output. DevRel view: (a) and (b) are what two GitHub users asked for and unlock CI approval flows, a recurring need for platform leads.
**G5 shadow run on huge tables.** (a) Small: document the 2x disk need and add it to the shadow run page. (b) Medium: a preflight disk check that stops with a clear message. (c) Large: sampling or size limits for shadow run. DevRel view: shadow run is the 1.0 headline, so an undocumented disk limit hurts launch trust.
**G3 GitHub Actions.** (a) Small: a docs recipe with a copy-paste workflow. (b) Medium: an official reusable action. (c) Large: Cloud checks on pull requests. DevRel view: a recipe covers the ask for the cost of one page.
Effort sizes are guesses for engineering to estimate, not facts.

## Existing coverage check
Docs and changelog were not available (the Lattice site is fictional), so coverage is not checked for G1, G3, G4, G5 and G6. Pages to check: CLI reference for plan output flags, GitHub Actions or CI page, SQLite page, shadow run page, rollback page. Product brief evidence: Lattice Cloud lists hosted dashboards, approvals and audit log at 40 USD per seat per month with a 600 USD pilot, so G2 may already be solved by Cloud; the real gap may be that F04's author needs confirmation of scope. Treat as a docs or sales-enablement problem until engineering says otherwise.

## Ranking rules and table
Rules (score is a sum): +1 per distinct requester; +2 if a paying team or design partner is among requesters; +2 if the ask is part of the shadow run launch theme, +1 if it touches plan output, 0 otherwise; +1 if the item states a costly workaround. Tie-break: lower group number.
| group | requesters | paying or design partner | launch link | costly workaround | score |
|---|---|---|---|---|---|
| G1 | 3 | +2 (li_wen at design partner) | +1 (plan output) | 0 | 6 |
| G5 | 1 | +2 (sam_b is a customer) | +2 (shadow run) | +1 | 6 |
| G3 | 2 | +2 (ruth_ops) | 0 | 0 | 4 |
| G6 | 2 | +2 | 0 | 0 | 4 |
| G2 | 1 | +2 (design partner) | 0 | 0 | 3 |
| G4 | 1 | 0 | 0 | 0 | 1 |

Rationale: the loudest single ask (G2 from one sales call) ranks lower on count, but is flagged below as a strategic check. Order after tie-break: G1, G5, G3, G6, G2, G4.

## Top 3 recommendations
1. G1: spec the exit code first (smallest, asked by F13). Next step: spec. Owner: product.
2. G5: decide the docs fix now and ask engineering for a preflight check before 1.0. Next step: docs recipe plus decide.
3. G3: write the GitHub Actions docs recipe. Next step: docs recipe (DevRel can draft it).
Also check G2: confirm with the design partner that Cloud approvals and audit log cover F04; this is a sales check, not a build.

## Requester reply drafts (no delivery promises)
- G1 (#219, #236, li_wen): "Thanks, this is a clear use case. We have logged the JSON plan output and an exit code for high lock risk and we are looking at it. We cannot say when or if it ships, but I will update this thread when product decides. Does your bot need anything besides the lock risk and duration?"
- G3 (F08 prospect, ruth_ops): "Good ask. We are putting together a sample GitHub Actions workflow in the docs. I do not have a date yet; I will post it here when it exists."
- G6 (li_wen, sam_b): "Thanks for asking. The docs only describe automatic rollback today. We are checking what the supported manual path is and will write it down; no timing yet."
- G5 (sam_b): "Thanks for closing the loop on the 2x disk. We will document it, and I have passed your question about a size limit or sampling to engineering."

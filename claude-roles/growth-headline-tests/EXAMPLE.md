# Example run: Headline Tests

A recorded run of `/growth-headline-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our signup page converts at about 6 percent. Give me headline variants to A/B test and the test setup.

## The result

# Headline test plan for the Lattice signup page (FICTIONAL product data), date 2026-12-29

Product facts are from `product-brief.md` (fictional). Traffic and baseline are from `experiment-results.csv` (fictional). Community language is from a page opened on 2026-12-29.

## Current headline diagnosis
The current headline text was not provided, so it cannot be diagnosed line by line. The test control is "the page as it is today" and the diagnosis below is the checklist to apply once the text is pasted in. Audience and intent are inferred: backend engineers and platform leads on the signup page who already know they want a migration tool. A good headline for them should state: audience (backend and platform teams), outcome (know the lock risk before applying), mechanism (shadow copy run), proof (open source Apache-2.0, 1,900 stars as a sample number) and the difference from other tools. Currently unknown which of these the existing headline carries.

## Angle list and language research
Angles: outcome, mechanism, audience, pain, contrast with alternatives (proof is carried by the subheads: open source licence).
Buyer language, from an opened community thread: Hacker News, "Atlas" discussion, https://news.ycombinator.com/item?id=30041787 (comment dated 2022-01-22, so four years old; used for wording, not as a current market claim). The commenter writes about "a large production database that requires carefully crafted migrations to avoid affecting the existing system and taking too many locks", about "CREATE INDEX CONCURRENTLY", and prefers "non-magical tools that let me just write SQL migrations ... because that gives me full control", and notes engineers "have to run the tool and examine the output and understand it before rolling it out". Wording taken from this: "locks", "production", "predictable", "see the output before rolling out". It also warns against tools that hide what they do, so the headlines promise visibility (lock risk shown), not magic.
Not verified: current search-result phrasing for these keywords (no live results opened).

## Ten headlines and subheads (all under 12 words, counted by script)
| id | Angle | Headline | Words | Subhead |
|---|---|---|---|---|
| A1 | Outcome | Migrate without guessing what it will lock | 7 | Lattice runs your migration on a shadow copy and shows lock risk and estimated duration first. |
| A2 | Outcome | Know a migration's lock risk before you apply it | 9 | Plan, shadow run, then apply. Open source, for PostgreSQL and MySQL. |
| B1 | Mechanism | Run every migration on a shadow copy first | 8 | See lock risk and estimated duration before anything touches production. |
| B2 | Mechanism | Plan, shadow run, apply: a dry run for schema changes | 10 | Automatic rollback if checks fail. Open source core under Apache-2.0. |
| C1 | Audience | A migration tool for backend and platform teams | 8 | PostgreSQL and MySQL, one Go binary, open source. Cloud adds approvals and an audit log. |
| C2 | Audience | Safer schema changes for platform teams | 6 | Review the plan and lock risk, then apply with rollback if checks fail. |
| D1 | Pain | Stop finding out about table locks in production | 8 | Run the migration on a shadow copy and read the lock risk report first. |
| D2 | Pain | Migrations roll back automatically when checks fail | 7 | Plan, shadow run and apply from one open source CLI. |
| E1 | Contrast | Open source migrations with a dry run built in | 9 | Apache-2.0 core, one Go binary. Cloud is optional. |
| E2 | Contrast | Schema migrations that show their lock risk first | 8 | Open source, PostgreSQL and MySQL. Install it and plan your first migration. |

No superlatives ("best", "fastest") and no claims beyond the brief. C2 uses "safer" without a stated baseline, which the score table penalises.

## Score table (1 to 5; clarity in 5 seconds, specificity, truth against the product, fit to traffic intent)
| id | Clarity | Specificity | Truth | Intent fit | Total | Reason |
|---|---|---|---|---|---|---|
| A1 | 4 | 3 | 4 | 4 | 15 | "Guessing" is vivid but vague on what the tool does |
| A2 | 5 | 4 | 5 | 4 | 18 | Clear outcome, exact feature |
| B1 | 5 | 5 | 5 | 5 | 20 | Names the mechanism, matches buyers' wish to see what a tool does before rollout |
| B2 | 3 | 4 | 5 | 3 | 15 | Long, colon structure slows reading |
| C1 | 4 | 2 | 5 | 3 | 14 | Generic category line |
| C2 | 3 | 2 | 3 | 3 | 11 | "Safer" has no baseline, an unverifiable comparative |
| D1 | 4 | 4 | 4 | 5 | 17 | Speaks to the pain; "stop" over-promises slightly |
| D2 | 4 | 3 | 4 | 3 | 14 | True only when checks fail; narrow |
| E1 | 4 | 3 | 5 | 3 | 15 | Open source angle, less about the benefit |
| E2 | 4 | 4 | 5 | 4 | 17 | Close to A2 on the outcome angle |

Selected: control = the current page headline; challenger = B1 (score 20, with its subhead). Runner-up D1 (17) is held for the next test; a second challenger is not run (see sizing).

## Sizing (same method as the sample sizer; code run)
```
E2 Contrast 8 words | Schema migrations that show their lock risk first
baseline 0.0600 weekly 1393
MDE 10%: p2=0.0660 n/arm=25740 2 arms weeks=37 3 arms weeks=56
MDE 20%: p2=0.0720 n/arm=6719 2 arms weeks=10 3 arms weeks=15
MDE 30%: p2=0.0780 n/arm=3112 2 arms weeks=5 3 arms weeks=7
```
Baseline 6.00 percent (126 of 2,100), 1,393 visitors per week, power 80 percent, alpha 5 percent two-sided, 50/50.
- A 10 percent relative lift needs 25,740 per arm (37 weeks): not feasible. 20 percent: 6,719 per arm, 10 weeks: not practical.
- 30 percent relative lift: 3,112 per arm, 5 weeks with two arms; 7 weeks with three arms.
Decision: one challenger only, MDE 30 percent, 5 weeks. This MDE is chosen because of traffic, not because smaller lifts do not matter; a 30 percent lift from a headline alone is optimistic, so a flat result would mean "no large effect", not "no effect". Weeks (5) are under the 6 week limit, so the test is feasible with one challenger; two challengers (7 weeks) are not.

## Rules
Random 50/50 split by visitor cookie; change only the headline and subhead (nothing else on the page, no other tests on this page); start date on a Monday, end after 5 full weeks (35 days), no peeking at results before the end date; primary metric: signup page conversion (visitor to submitted signup); guard: 7 day activation of the signups in each arm, no worse than 5 points relative below control; check sample ratio at the end.

## Readout rule (set before the test)
At the end date, run a two-proportion z-test. Win: the 95 percent interval of the difference excludes zero and the activation guard holds, then ship B1. Flat: interval includes zero, keep control, log "no large effect detected at a 30 percent MDE" and test the runner-up D1 or a bolder change. Loss: interval entirely below zero or guard breached, revert and log. Record the learning in the experiment log either way. Do not call it early on an early significant-looking result.

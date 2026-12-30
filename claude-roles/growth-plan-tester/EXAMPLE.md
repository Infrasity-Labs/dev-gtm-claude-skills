# Example run: Plan Tester

A recorded run of `/growth-plan-tester` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I think our 600 USD pilot is too expensive for small teams. I want to test dropping it to 300 USD flat. Can we A/B it?

## The result

# Plan test spec: pilot price 600 USD to 300 USD (output of growth-plan-tester)

**NOTE: Lattice and all numbers are FICTIONAL sample data.** Date: 2026-12-29.

## Hypothesis
Cutting the flat 3 month Cloud pilot from 600 USD to 300 USD for new teams at companies of 20 to 300 engineers will raise pilot starts per qualified sales conversation, because small teams treat 600 USD as a purchase needing approval and 300 USD fits a team card or discretionary budget. This relies on the buyer behaviour "a lower price removes an approval step"; there is **no evidence for that in the data yet** (no lost-deal reasons were provided).

## Test type and reasoning
Volume check (sample): payment events 6 per month (`payment_succeeded`), net new paying teams about 1 per month (6 in Nov vs 5 in Oct), Cloud trials 9 per month. Under about 100 paying events a month, a classic A/B on revenue is not feasible.

Sizing (Python, two-proportion test, 80 percent power, 5 percent significance). Baseline used: paid teams per Cloud trial = 3 net adds / 30 trials (Aug to Nov: 7 + 6 + 8 + 9) = **10 percent**, an assumption because gross adds and churn are not measured.
| Target | n per arm | total accounts | months at 9 trials a month |
|--------|-----------|----------------|-----------------------------|
| 10 to 15 percent (+5 points) | 686 | 1,372 | about 152 |
| 10 to 20 percent (+10 points) | 199 | 398 | about 44 |

Sizing on paid teams per signup (baseline 6 / 310 = 1.9 percent, to 2.9 percent) needs 4,022 per arm, 8,044 total, versus 310 signups a month: about 26 months. The 3 month pilot also delays the paid outcome by 3 months. **Verdict: the A/B is not feasible (far over 8 weeks).**
Chosen method: (1) 8 to 10 willingness-to-pay interviews with design partners and trial accounts (11 design partners exist), asking for the price at which the pilot feels like an obvious yes, too cheap to trust, and too expensive; (2) then a sequential change: keep 600 USD for 6 weeks as the baseline window, then publish 300 USD for 6 weeks, compare pilot starts per qualified conversation. Results are counts, not a significance test.
Data issue: experiment-results.csv lists pricing-annual-toggle with 880 and 901 visitors in one week, which is inconsistent with 5,200 docs visits a month in funnel-monthly.csv; the visitor definition is unknown, so those numbers are not used for sizing.

## Variants (one variable)
- Control: pilot at 600 USD flat, 3 months (current).
- Variant: pilot at 300 USD flat, 3 months. Same length, same features, same eligibility. Only the price changes.

## Metric tree
- Primary: pilot starts per qualified sales conversation (the number of qualified conversations is **not measured today**; log it for 4 weeks first).
- Secondary: Cloud trials per week, checkout starts, seats per team, plan mix.
- Guardrails: pilot teams that run shadow runs (activation), support tickets per pilot team, refund requests, and conversion from pilot to the 40 USD per seat plan after 3 months (readout lags the test by 3 months).

## Sample and duration
Not feasible as an A/B (see the table). The sequential test is 12 weeks plus the interviews (2 weeks) plus the 3 month readout of pilot to paid. Minimum: 6 qualified conversations per window or the window extends.

## Eligibility and protections
- Eligible: new pilot prospects after the change date. Existing pilots and paying teams keep their terms (Quill Analytics stays on its pilot price).
- Sales is told the change date in writing and the reason, and the website shows one price at a time (no different prices shown to different visitors, so no hidden discrimination and no break in a published price).
- Public price: the pricing page states the pilot price in force; a legal check on the price change wording is needed and not done here.

## Decision rule (written before the test)
- Ship 300 USD if pilot starts per qualified conversation in the 300 window are at least 1.5x the 600 window, guardrails are flat, and at least 6 conversations per window were logged.
- Keep 600 USD if the ratio is under 1.2x.
- In between: extend 6 weeks or run a different test (the thresholds are judgement, chosen now to avoid choosing after the result).
- Kill and roll back if refund requests or support tickets per pilot team double, or pilot teams that run a shadow run fall.

## Rollback
Restore the 600 USD pilot on the pricing page the same day; teams that started at 300 USD keep their pilot price.

## Risks
Tiny counts make any ratio noisy; seasonality (the 1.0 launch in about 6 weeks changes traffic and confounds a sequential test, so delay the change until 3 weeks after the launch or run the baseline across it); a cheaper pilot may attract low-intent teams (guard: activation); anchoring existing 600 USD customers (grandfather clause).

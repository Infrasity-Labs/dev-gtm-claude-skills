# Example run: Goal Tree

A recorded run of `/growth-goal-tree` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Break our top-line goal into a goal tree with owners and experiments. Goal: 3,800 USD MRR by 2027-03-31. I have two people besides me.

## The result

# Goal tree: 3,800 USD MRR by 2027-03-31 (output of growth-goal-tree)

**NOTE: all inputs are FICTIONAL sample files; baselines are based on sample data.** Date: 2026-12-29.

## Goal formula
MRR = paying teams x MRR per team.
- Paying teams (end of quarter) = 6 now + new paying teams - churned teams.
- New paying teams (quarter) = docs visits x visit-to-signup x signup-to-activated x activated-to-paid.
- MRR per team = seats per team x seat price (40 USD) blended with pilot teams (flat 600 USD over 3 months, so 200 USD per month). Baseline: 2,280 USD MRR / 6 teams = 380 USD per team, implied 9.5 seats if every team paid 40 USD per seat; the real seat and pilot mix is not measured.

## Indented tree
```
MRR 3,800 USD (Nov: 2,280)
  Paying teams 10 (Nov: 6)
    New paying teams +4.08 in the quarter
      Docs visits 19,550 per quarter (Nov x 3: 15,600)       owner Founder
      Visit to signup 5.96 percent (Nov: 5.96)               owner Growth lead
      Signup to activated 17.5 percent (Nov: 13.5)           owner Engineer
      Activated to paid 2.0 percent (Aug to Nov net: 2.0)    owner Founder
    Churned teams 0 (not measured)                           owner Founder
  MRR per team 380 USD (Nov: 380)                            owner Founder
```

## Multiplication check (Python)
19,550 x 0.0596 = 1,165.2 signups; x 0.175 = 203.9 activated; x 0.02 = 4.08 new paying teams. 6 + 4.08 - 0 = 10.08 teams. 10.08 x 380 = 3,830 USD, at or above the 3,800 goal (rounds the same; teams are fractional until real).

## Leaf table

| Leaf | Metric definition | Baseline | Target (quarter) | Source | Owner | Levers (B = already in backlog) |
|------|-------------------|----------|------------------|--------|-------|------------|
| Visits | docs visits in the quarter | 5,200 a month (15,600 for 3 months) | 19,550 (+25.3 percent) | funnel-monthly.csv | Founder | Lattice 1.0 launch with shadow run; 2 posts a month; Google Search budget +30 percent |
| Visit to signup | verified signups / docs visits | 310 / 5,200 = 5.96 percent | 5.96 percent (hold) | funnel-monthly.csv | Growth lead | B: signup-headline test (control 126 of 2,100 = 6.0 percent, variant_b 148 of 2,080 = 7.1 percent, experiment-results.csv); trim signup form |
| Signup to activated | activated_7d / signups | 42 / 310 = 13.5 percent | 17.5 percent (x1.30) | funnel-monthly.csv | Engineer | B: quickstart-copy-button (control 205 of 610 = 33.6 percent, variant_b 231 of 598 = 38.6 percent); sample migration; checklist; empty states |
| Activated to paid | net new paid teams / activated users | 3 net adds / 150 activated = 2.0 percent (Aug to Nov) | 2.0 percent (hold) | funnel-monthly.csv | Founder | B: pricing-annual-toggle test (control 17 of 880, variant_b 21 of 901); upgrade prompts; 3 month pilot |
| Churned teams | paying teams lost | not measured | 0 assumed | billing (not provided) | Founder | check-ins with the 6 teams; approvals and audit log adoption |
| MRR per team | MRR / paying teams | 2,280 / 6 = 380 USD | 380 USD (hold) | funnel-monthly.csv | Founder | seat expansion through invites (events: 22 invite_sent in 30 days) |

Experiment numbers above are raw counts from the sample; this skill does not test significance.

## Sensitivity (change each leaf by +10 percent, top-line effect)
New paying teams = 4.08; each of the four chain leaves is multiplicative, so +10 percent on any one gives +0.41 teams, +155 USD MRR (computed: 0.408 x 380). They tie, so a 10 percent move cannot rank them. Tie-break by required change versus baseline (how far the plan asks the leaf to move):
1. Signup to activated: needs +30 percent versus baseline (the largest ask, with two existing experiments and a known 25 minute quickstart).
2. Visits: needs +25 percent (launch and budget levers).
3. Visit to signup and activated to paid: need 0 percent (hold), lowest priority for funding.
Not part of the chain: MRR per team +10 percent = +38 USD per team = +383 USD at 10.08 teams (highest single effect), but seat expansion is not measured and no experiment exists yet, so it is a data gap before it is a funded branch. Churn: one team lost = -380 USD (illustrative).
Fund first: activation, visits, then measure MRR per team.

## Guard metrics
- Visits up, signup rate down: guard = visit to signup rate not below 5.5 percent (Jul to Nov range was 5.5 to 6.0 percent).
- Raising the activation count by loosening the definition: guard = keep the definition fixed (shadow run within 7 days) and watch rollbacks per applied migration (not in data).
- Faster signup form lowering quality: guard = signup to activated rate must not fall under 13.5 percent.

## Review cadence
Weekly review of leaf metrics (Growth lead, 30 minutes, Monday). Monthly review of branches and the multiplication check (Founder, first Monday of the month).

## Data gaps
Churn and gross adds; seats per team and pilot versus seat mix; pricing page visitors to checkout (checkout_started is 11, payment_succeeded 6 in events.csv; amount unit inconsistent); no named `activated` event; no UTM on docs pages. Baselines for churn and seat mix are marked not measured.

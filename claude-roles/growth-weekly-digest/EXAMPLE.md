# Example run: Weekly Digest

A recorded run of `/growth-weekly-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write this week's growth digest for the team. Use our funnel numbers, compare to the previous period and what we need to hit, and end with decisions I need to make.

## The result

# Growth digest: November 2026 versus October 2026 (output of growth-weekly-digest)

**NOTE: FICTIONAL sample data. Only monthly figures exist, so this compares two full months, not weeks; nothing was extrapolated.** Date: 2026-12-29.

## Headline
Paying teams reached 6 (+1, +20.0 percent) and MRR 2,280 USD (+360, +18.8 percent), but 48.5 percent of installs still fail to reach a first successful run.

## Metrics table
Data check: two complete months, same definitions, no anomalies reported. Pace: the Q1 goal (10 teams, 3,800 USD MRR by 2027-03-31) needs +1.0 team and +380 USD per month: (10 - 6) / 4 and (3,800 - 2,280) / 4. Indicative, the period has not started.
| Metric | Nov | Oct | Change | Change % | Pace needed / month |
|--------|-----|-----|--------|----------|---------------------|
| Docs visits | 5,200 | 5,000 | +200 | +4.0 | not set |
| Verified signups | 310 | 291 | +19 | +6.5 | not set |
| CLI installed | 171 | 160 | +11 | +6.9 | not set |
| First successful run | 83 | 79 | +4 | +5.1 | not set |
| Activated (7d) | 42 | 39 | +3 | +7.7 | not set |
| Teams created | 15 | 14 | +1 | +7.1 | not set |
| Cloud trials | 9 | 8 | +1 | +12.5 | not set |
| Paying teams | 6 | 5 | +1 | +20.0 | +1.0 (100 percent met) |
| MRR (USD) | 2,280 | 1,920 | +360 | +18.8 | +380 (94.7 percent met: 360 / 380) |
| Install to first run rate | 48.5% | 49.4% | -0.9 pts | -1.8 | n/a (171 -> 83 vs 160 -> 79) |
| MRR per paying team (USD) | 380 | 384 | -4 | -1.0 | n/a (2,280 / 6 vs 1,920 / 5) |

Down: install to first run rate and MRR per team. Derived: 83 / 171 = 48.5 percent, 79 / 160 = 49.4 percent; 1,920 / 5 = 384, 2,280 / 6 = 380.

## What moved and why
- Visits and signups up: cause not established. Check source split (no UTM on docs pages).
- Paying teams +1, MRR +360: cause not established; one team explains it. Check which account paid.
- Install to first run slightly down: cause not established. Check error codes.

## Experiments
- signup-headline (ended 11-24): 126 of 2,100 (6.0 percent) vs 148 of 2,080 (7.1 percent), Fisher p = 0.15. Decision: extend 3 weeks.
- quickstart-copy-button (ended 11-17): 205 of 610 (33.6 percent) vs 231 of 598 (38.6 percent), p = 0.07. Decision 1 below.
- pricing-annual-toggle (ended 11-22): 17 of 880 (1.9 percent) vs 21 of 901 (2.3 percent), p = 0.62. No decision, underpowered.
- The conversion event is undefined in the file, so all three are indicative. Running now: none reported. Next: 1.0 launch, about 2027-02-09.

## Risks
1. Install to first run at 48.5 percent (88 users lost). Owner: Engineer. Bites when 1.0 traffic arrives, about 2027-02-09.
2. Churn is not measured. Owner: Founder. Bites 2027-01-15.
3. No 1.0 launch plan. Owner: Growth lead. Bites 2027-01-12.

## Decisions needed (3)
1. Ship the copy button? Recommend yes: low risk, p = 0.07.
2. Add churn and gross adds to the export? Recommend yes, Founder, by 2027-01-15.
3. Start a 1.0 launch checklist? Recommend yes, Growth lead.

## Next week focus
- Signup to activated leaf of the goal tree: ship the copy button and sample migration plan.
- Visits leaf: draft the 1.0 launch plan.
- MRR per team leaf: define seats per team in the billing export.

# Example run: Signup-to-Paid

A recorded run of `/cmo-signup-to-paid` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Only 6 of our teams pay. Why do signups not pay, and what do the paying teams have in common? Give me experiments to improve signup to paid.

## The result

# Signup-to-paid analysis (measurement/signup-to-paid-2026-12-29.md)

Based on FICTIONAL sample data: `signup-to-paid-teams.csv`, 12 teams. All figures were computed in Python. With 12 teams (6 paid, 6 unpaid) **everything below is a pattern to investigate, not a conclusion**. Team ids only; no names are used.

## Data checks

- Rows: 12; unique team ids: 12; duplicates: none.
- Paid teams that are activated: 6 of 6 (t01, t02, t04, t06, t08, t10). No paid-but-not-activated team.
- Paid month not before signup month: 6 of 6 ok. Only months are given, so same-month payment would be allowed and times are in whole months (resolution is coarse).
- `days_to_activation` is empty for all 3 non-activated teams (t03, t07, t11) and filled for all 9 activated teams. Consistent.
- Sample coverage: the monthly funnel (sample) shows 205 + 240 + 260 + 290 + 310 = 1,305 signups for Jul to Nov; these 12 teams are 0.9% of them. How the 12 were chosen is unknown, so they may not represent all signups (selection risk).
- Exposure: teams signed up recently have had less time to pay. Paying took 2 to 3 months in this file, so t12 (signed up 2026-11, about 1 month ago), and to a lesser extent t11 (Oct, 2 months), may be "not yet" rather than "no".
- `churned`: blank for unpaid teams (not applicable), "no" for all 6 paid teams.
- The pilot/plan type of each paid team is not in the file. Not verified.

## Conversion summary

| Step | Teams | Rate | Approx 95% interval (Wilson) |
|---|---|---|---|
| Signed up | 12 | | |
| Activated (first migration) | 9 | 9 / 12 = 75.0% | 46.8% to 91.1% |
| Paid | 6 | 6 / 12 = 50.0% | 25.4% to 74.6% |
| Paid among activated | 6 | 6 / 9 = 66.7% | 35.4% to 87.9% |

Warning: the same sample's monthly funnel shows signup to activation of 13.7% (41 of 300 in 2026-12) and 6 paying teams out of 1,605 signups across 6 months. The 75% activation in this 12-team file is far higher than the funnel, which supports the selection-risk note: the 12 teams are probably not a random sample.

## Paid versus unpaid table with counts

| Trait | Paid (n=6) | Unpaid (n=6) | Reading |
|---|---|---|---|
| Activated | 6 | 3 | Weak signal (groups under 10) |
| Not activated | 0 | 3 | 0 of 3 non-activated teams paid |
| Activated within 5 days | 6 | 0 | Weak signal |
| Activated after more than 5 days | 0 | 3 (6, 12, 20 days) | Weak signal |
| Days to activation, values | 1, 2, 2, 3, 4, 5 | 6, 12, 20 | Medians below |
| Seats at signup, values | 3, 5, 6, 8, 9, 12 | 1, 2, 2, 3, 4, 7 | Median 7 vs 2.5; mean 7.2 vs 3.2 |
| Seats 4 or more | 5 | 2 (t07 with 4 seats, t12 with 7) | Weak signal |
| Source: docs | 2 | 2 | All sources under 10 teams |
| Source: newsletter | 2 | 1 | weak |
| Source: github | 1 | 1 | weak |
| Source: conference | 1 | 1 | weak |
| Source: reddit | 0 | 1 | 1 team only |
| Signup month Jul / Aug / Sep / Oct / Nov | 2 / 2 / 1 / 1 / 0 | 1 / 1 / 2 / 1 / 1 | Exposure differs |

Every row is a **weak signal** because each group has 6 teams, fewer than 10. Sources show no difference worth a decision (each is 1 to 4 teams).

## Time to pay

- Signup to payment (months, from signup_month and paid_month): t01 2, t02 3, t04 2, t06 3, t08 2, t10 2. Median **2 months**, range 2 to 3. Resolution is whole months because only months are in the file.
- Days to activation, all 9 activated teams: sorted 1, 2, 2, 3, 4, 5, 6, 12, 20. Median = the 5th value = **4 days**.
- Days to activation, paid teams (6): 1, 2, 2, 3, 4, 5, median (2 + 3) / 2 = **2.5 days**. Unpaid activated teams (3): 6, 12, 20, median **12 days**.

## Patterns with caveats

1. **Every paid team activated within 5 days; no team that took more than 5 days has paid** (6 of 6 versus 0 of 3). Caveat: t12 took 6 days and signed up in November, so it may still pay; t09 (20 days, signed up in September) has had 3 months, the upper end of observed time to pay. Fast activation may be a sign of motivated teams, not a cause of payment.
2. **Paid teams were larger at signup** (median 7 versus 2.5 seats; 5 of 6 paid teams had 4 or more seats). Larger teams may have bigger budgets or a stronger need. Counter-example: t07 (4 seats) and t12 (7 seats) have not paid, and t01 (3 seats) paid.
3. **Not activated means not paid:** 0 of 3 (t03, t07, t11). The activation step is the gate in this file.
4. Source and signup month show nothing usable at this size.
Nothing here shows cause. The three non-activated teams and the three slow-activating teams are not dropped; they are the unpaid group.

## Qualitative notes

No sales notes were supplied, so the qualitative step was skipped. Nothing about objections or triggers is claimed. Pricing context from the brief (sample): 40 USD per seat per month; 3 month pilot at flat 600 USD (equal to 5 seats x 3 months x 40). Whether any of the 6 paying teams used the pilot is unknown.

## Experiments

Sample rule used: n per arm = 7.84 x (p1(1-p1) + p2(1-p2)) / (p1 - p2)^2, 80% power, 5% significance. Monthly volume from the funnel sample: about 300 signups and 41 activated teams a month (2026-12).
1. **Guided first run within 3 days.** Change: onboarding message and checklist for every new signup that points to a first run, with the founder offering help on day 2. Metric: share of signups activated within 5 days (baseline 41 of 300 = 13.7% activated in December; the within-5-days share is not measured, so measure it first). Sample: to move activation from 13.7% to 20%, n = 7.84 x (0.1367 x 0.8633 + 0.2 x 0.8) / 0.0633^2 = 543 per arm (computed from the unrounded 41/300); at about 150 signups per arm per month that is about 3.6 months. Moving paid rate needs far more: 2% to 3% of signups needs about 3,800 per arm (about 25 months). Stop if activation after 543 per arm is not above control, or if support hours per team exceed the team's capacity.
2. **Offer the 600 USD pilot only after a first successful run.** Change: show the pilot offer inside the product after activation, not at signup. Metric: share of activated teams that start a pilot or pay within 90 days (indicative baseline 6 of 41 = 14.6% from the funnel's running total; not clean). Sample: to move 14.6% to 25%, n = 228 per arm; with about 20 activated teams per arm per month that is about 11 months. Say plainly: too slow to read quickly; use it as a directional test and decide on pilot terms qualitatively. Stop if pilot sign-ups from activated teams fall below the control by a visible margin after 3 months. No discount is proposed.
3. **Prompt teammate invites during the first run.** Change: after the first run, ask the user to invite colleagues. Metric: share of teams with 4 or more seats by day 14 (baseline in the 12 team file: 7 of 12 = 58% at signup, interval too wide to trust; remeasure on the full signup table first). Sample: if the true baseline is 58% and the target 75%, n = 7.84 x (0.58 x 0.42 + 0.75 x 0.25) / 0.17^2 = 117 per arm, about 1 month at 150 per arm. Whether seats cause paying is unproven; this test only checks seats, so also track paid at 90 days. Stop if invites do not rise or if activation falls.

## Follow-up questions

Only 3 unpaid activated teams exist in the file (t05, t09, t12), so ask those 3 (not 5), through the account owner:
1. What did you try after your first successful run? What did the team decide next?
2. What took the first run 6, 12 or 20 days (t12, t05, t09)? What blocked you?
3. Who else would have to agree before paying, and what do they need to see?
4. Did the price or the pilot terms come up, and how did you see them?
5. What would make you pay in the next 30 days?
Also ask 2 non-activated teams (t03, t07) why they did not reach a first run; they are not activated unpaid, so this is optional.

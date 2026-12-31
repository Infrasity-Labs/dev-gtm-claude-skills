# Example run: OKR Tracker

A recorded run of `/chief-okr-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> How are our OKRs? Today is 2027-02-15, it is our mid-quarter check. Which key results are off track?

## The result

# OKR tracker, 2027-02-15

Source: FICTIONAL okrs.csv only. No tool was queried. Numbers are sample numbers.

## Quarter clock
Quarter assumed 2027-01-01 to 2027-03-31 (90 days). Today 2027-02-15 (user supplied). Elapsed 45 of 90 days = 50.0 percent.
Formula: progress = (current - start) / (target - start), capped 0 to 100 percent. Pace gap = progress minus time elapsed. On track above -10 points, at risk -10 to -30, off track below -30, done at 100 percent.

## Table
| Key result | Owner | Start | Current | Target | Progress | Pace gap | Status | Confidence flag | Stale |
|---|---|---|---|---|---|---|---|---|---|
| Release 1.0 with shadow run | Dana | 0 | 0.6 | 1 | (0.6-0)/(1-0) = 60.0% | +10.0 | on track | medium, no mismatch | yes, updated 2027-01-30, 16 days |
| Quickstart under 10 minutes (lower is better) | Raj | 25 | 17 | 10 | (17-25)/(10-25) = (-8)/(-15) = 53.3% | +3.3 | on track | high, no mismatch | yes, 2027-01-29, 17 days |
| Activated teams per month | Founder | 42 | 55 | 100 | (55-42)/(100-42) = 13/58 = 22.4% | -27.6 | at risk | low, consistent | yes, 2027-01-25, 21 days |

Decreasing metric: the quickstart row is a lower-is-better metric (time). The same formula gives a positive progress because both the numerator and denominator are negative.
Stale rule: last update older than 14 days. All three rows are stale on 2027-02-15, so every number above may be out of date. Treat the progress figures as the last reported values.
Confidence mismatch rule: none triggered. The quickstart row is on track by only 3.3 points and could slip to at risk after one slow week, which is worth watching.

## Objective rollup (simple average)
- Ship Lattice 1.0: (60.0 + 53.3) / 2 = 56.7%. Caveat: the average hides the fact that the quickstart row is only 3.3 points above the at-risk line.
- Grow adoption: 22.4% (one key result; the same as above).

## Recovery for at-risk rows
Activated teams per month (22.4%, gap -27.6):
- Cause hypothesis: users who take 25 minutes to reach a first run (product brief, sample) do not activate. Hypothesis, not a fact.
- Recovery move: ship the quickstart under 10 minutes first, since it feeds this metric, then measure activation weekly.
- Decision needed from the founder: confirm that docs time outranks the other work for Raj and Dana until the quickstart ships.
- Projection: 13 activations in 45 days is 0.29 per day, so 26 more by day 90 gives about 68 against 100. This is a straight-line estimate.

## Questions for the next review
1. When was the last real measurement of activated teams, and of the quickstart time?
2. If the quickstart reaches 10 minutes, how much does activation actually move?
3. What decision rule triggers a re-scope?

## Re-scope recommendation
Do not change the activation target silently. Keep 100 until the quickstart ships and one fresh weekly measurement exists. If the straight-line projection of about 68 still holds on 2027-03-01, bring a re-scope proposal to the next review with the reason, instead of changing it now.

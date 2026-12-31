# Example run: Sample Sizer

A recorded run of `/growth-sample-sizer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to A/B test a new headline on the Lattice signup page. How many visitors do we need and can we test this? Baseline is the control arm of our last headline test.

## The result

# Sample size for the Lattice signup headline test (based on FICTIONAL sample data)

Date: 2026-12-29. All traffic and conversion numbers come from `experiment-results.csv` (fictional). No outside sources were needed.

## Inputs
- Metric: visitor to signup conversion on the signup page.
- Baseline p1 = 126 / 2,100 = 6.00 percent (control arm of the earlier signup-headline test).
- Weekly eligible visitors: 4,180 visitors over 3 weeks (2026-11-03 to 2026-11-24) = about 1,393 per week, both arms combined.
- Minimum detectable effect (relative): not supplied, so three values are computed: 10, 20, 30 percent. The user must choose which is worth shipping.
- Power 80 percent, alpha 5 percent two-sided, 50/50 allocation.

## Formula and code used
p2 = p1 x (1 + MDE); pbar = (p1 + p2) / 2;
n per variant = (z_a/2 x sqrt(2 x pbar x (1 - pbar)) + z_b x sqrt(p1(1-p1) + p2(1-p2)))^2 / (p2 - p1)^2,
with z_a/2 = 1.96 and z_b = 0.84 (the code takes the exact values from scipy: 1.960 and 0.842, which changes n by well under 1 percent).

```python
import math
from scipy import stats

p1 = 126 / 2100          # baseline (sample data)
weekly = 4180 / 3        # eligible visitors per week, both arms combined (sample data)
za, zb = stats.norm.ppf(0.975), stats.norm.ppf(0.80)

def n_per_variant(p1, mde):
    p2 = p1 * (1 + mde)
    pbar = (p1 + p2) / 2
    num = (za * math.sqrt(2 * pbar * (1 - pbar)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return p2, math.ceil(num / (p2 - p1) ** 2)

print(f"baseline p1={p1:.4f} weekly={weekly:.0f} z_a={za:.3f} z_b={zb:.3f}")
for mde in (0.10, 0.20, 0.30):
    p2, n = n_per_variant(p1, mde)
    total = 2 * n
    weeks = max(1, math.ceil(total / weekly))
    print(f"MDE {mde:.0%}: p2={p2:.4f} n/variant={n} total={total} weeks={weeks} expected conversions/arm={n*p1:.0f}")
```

Actual output of this run:
```
baseline p1=0.0600 weekly=1393 z_a=1.960 z_b=0.842
MDE 10%: p2=0.0660 n/variant=25740 total=51480 weeks=37 expected conversions/arm=1544
MDE 20%: p2=0.0720 n/variant=6719 total=13438 weeks=10 expected conversions/arm=403
MDE 30%: p2=0.0780 n/variant=3112 total=6224 weeks=5 expected conversions/arm=187
```

## Results table
| Relative MDE | Baseline to target | Visitors per variant | Total visitors | Weeks at 1,393 per week |
|---|---|---|---|---|
| 10 percent | 6.00 to 6.60 percent | 25,740 | 51,480 | 37 |
| 20 percent | 6.00 to 7.20 percent | 6,719 | 13,438 | 10 |
| 30 percent | 6.00 to 7.80 percent | 3,112 | 6,224 | 5 |

## Verdict
- 10 percent: not feasible (37 weeks).
- 20 percent: not practical (10 weeks, above the 6 to 8 week limit).
- 30 percent: feasible, 5 weeks. Note this is only feasible because the MDE was raised; a 30 percent relative lift from a headline alone is on the optimistic side, so a flat result would not rule out a real but smaller effect. Choosing 30 percent to fit the calendar is a trade-off, not a finding.
- Verdict: feasible with a larger MDE only. The earlier headline test (+18.6 percent relative observed) was underpowered for anything below roughly a 37 percent relative lift (2,090 visitors per arm).

## Alternatives if the smaller effects matter
1. Test one step earlier in the funnel with more traffic, for example the docs page CTA click (5,200 docs visits per month in the sample) as a proxy, then validate against signups.
2. Test a bolder change (a different offer or a shadow run demo above the fold) so a 30 percent lift is plausible.
3. Run one challenger only (no multi-variant) so all traffic goes to one comparison.
4. Ship without a test if the change is low risk and reversible, and watch the signup rate before and after as a weak pre/post read, stating it is not causal.
5. Qualitative: five user sessions on what the headline communicates.

## Traps
- Peeking: checking daily and stopping on a good day inflates false positives. Fix the end date.
- Several variants need a correction (Holm or Bonferroni) and more traffic.
- Pick one primary metric (signup conversion); activation is a guardrail.
- Tiny baselines: here p1 = 6 percent and expected conversions per arm are 187 or more at every MDE, so the normal approximation is fine. For a baseline near 0.5 percent or fewer than about 10 expected conversions per arm, use an exact method (Fisher exact for analysis, or a simulation for sizing) and say so.
- Plausibility: relative lifts of 50 percent on a headline are rare; this is guidance, not a cited statistic.

## Re-run
Save the code above as `sizer.py`, change `p1`, `weekly` and the MDE list, and run `python3 sizer.py` (needs scipy).

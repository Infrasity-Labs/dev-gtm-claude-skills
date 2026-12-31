# Example run: Readout Writer

A recorded run of `/growth-readout-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The signup-headline test finished on 2026-11-24. Did variant B win? Write the readout. I also have the other two tests from the same period, please check them too.

## The result

# Experiment readout: signup-headline (plus two companion tests), based on FICTIONAL sample data

Date: 2026-12-29. All counts come from `experiment-results.csv` (fictional). No outside sources.

## Summary paragraph
Variant B of the signup headline converted 7.12 percent of visitors against 6.00 percent for control, a relative lift of 18.6 percent. That gap is not statistically distinguishable from noise: the 95 percent interval for the difference runs from -0.39 to +2.62 percentage points (p = 0.145). No design was pre-registered, so confidence is low. The decision is to keep the control for now and run a longer or bolder follow-up; this is not "variant B lost", it is "the test was too small to tell".

## Hypothesis and plan versus actual
- Hypothesis (reconstructed, not pre-registered): a new headline raises the visitor to signup rate.
- No design doc exists in `experiments/test-design-*.md` for this sample run, so the planned sample, decision rule and planned duration are unknown. Confidence is downgraded accordingly: any decision below is post hoc.
- Actual: 2026-11-03 to 2026-11-24, 21 days (3 whole weeks), 2,100 and 2,080 visitors.
- Deviations: none reported; none could be checked.

## Validity checks
- Sample ratio: observed 2,100 versus 2,080 against an assumed 50/50 plan: chi-square = 0.096, p = 0.757. No mismatch. (Planned split is an assumption.)
- Duration: 21 days, exactly 3 whole weeks, covers weekday cycles.
- Tracking breaks: unknown; no QA log provided.

## Results table (two-proportion z-test, pooled for the p-value, unpooled SE for the interval)
| Experiment | Control | Variant B | Difference | Relative | 95% CI (pp) | p (z) | p (Fisher) | SRM p |
|---|---|---|---|---|---|---|---|---|
| signup-headline | 6.00% (126/2100) | 7.12% (148/2080) | +1.12 pp | +18.6% | -0.39 to +2.62 | 0.145 | 0.151 | 0.757 |
| quickstart-copy-button | 33.61% (205/610) | 38.63% (231/598) | +5.02 pp | +14.9% | -0.39 to +10.43 | 0.069 | 0.073 | 0.730 |
| pricing-annual-toggle | 1.93% (17/880) | 2.33% (21/901) | +0.40 pp | +20.7% | -0.94 to +1.74 | 0.560 | 0.624 | 0.619 |

## Multiple comparisons
Three tests were read at the same time, on different surfaces. They are separate decisions, but when looking for "any win" across them the family-wise error rises. Holm adjusted p-values: quickstart-copy-button 0.208, signup-headline 0.290, pricing-annual-toggle 0.560. None passes 0.05 either way. Only the signup-headline test is the primary subject; the others are reported as context and the conclusion for each is separate.

## Impact range (signup-headline)
Assumptions: traffic at test-period rate, 4,180 visitors in 3 weeks = 1,393 per week = about 6,054 per month (x 4.345 weeks); paid teams per signup 6 / 310 = 1.9 percent (sample, 2026-11).
- Extra signups per month at the CI: -24 to +159 (6,054 x -0.0039 and 6,054 x 0.0262).
- Extra paid teams per month if every extra signup converted at 1.9 percent: about -0.5 to +3.1. This is a range under assumptions, not a promise; the point estimate of +1.12 pp (about +68 signups per month) must not be quoted as expected.

## Guardrails and segments
- Guardrails (activation, errors, load time): no data provided. Not checked.
- Segments: none requested and none run. Any segment cut would be exploratory and need a follow-up test.

## Decision
No pre-written rule existed. Applying a default rule (ship only if the 95 percent CI excludes zero): the interval includes zero, so the result is flat. Decision: keep control, do not extend the same test after the fact (extension was not in any plan). Confidence: low, because the test was not pre-registered, power was never planned, and guardrails were not checked. For reference, the sample sizer shows 10 weeks per 20 percent relative lift at this traffic, so this test (2,090 visitors per arm, which is enough for roughly a 37 percent relative lift at 80 percent power by the same formula) could only reliably detect very large lifts.

For the companions: quickstart-copy-button is the nearest to a signal (+5.0 pp, CI -0.39 to +10.43, p = 0.069) and low risk, so a re-run for a second week or shipping a copy button on product grounds is defensible, labelled as not proven. pricing-annual-toggle has only 17 and 21 conversions and cannot be called either way.

## Log entry
- Hypothesis: new signup headline raises visitor to signup rate.
- Result: +1.12 pp (+18.6% relative), CI -0.39 to +2.62 pp, p = 0.145, no SRM, 3 whole weeks.
- Decision: keep control; result inconclusive.
- Learning: at 2,090 visitors per arm this surface can only reliably detect lifts of roughly 37 percent or more in a 3 week test.
- Next test: a bolder headline change sized for a 30 percent MDE (5 weeks), pre-registered with the test-design skill, with activation as a guardrail.

## Code used
```python
import math
import numpy as np
from scipy import stats

data = {
 "signup-headline": ((2100,126),(2080,148)),
 "quickstart-copy-button": ((610,205),(598,231)),
 "pricing-annual-toggle": ((880,17),(901,21)),
}
res={}
for name,((n1,x1),(n2,x2)) in data.items():
    p1,p2=x1/n1,x2/n2
    d=p2-p1
    pp=(x1+x2)/(n1+n2)
    se_p=math.sqrt(pp*(1-pp)*(1/n1+1/n2))
    z=d/se_p
    p=2*(1-stats.norm.cdf(abs(z)))
    se_u=math.sqrt(p1*(1-p1)/n1+p2*(1-p2)/n2)
    lo,hi=d-1.96*se_u,d+1.96*se_u
    # SRM chi-square vs 50/50
    chi=stats.chisquare([n1,n2],[(n1+n2)/2]*2)
    fe=stats.fisher_exact([[x1,n1-x1],[x2,n2-x2]])[1]
    res[name]=p
    print(f"{name}: ctrl {p1:.4%} ({x1}/{n1}) var {p2:.4%} ({x2}/{n2}) diff {d*100:+.2f}pp rel {d/p1:+.1%} CI [{lo*100:+.2f},{hi*100:+.2f}]pp z={z:.2f} p={p:.4f} fisher p={fe:.4f} SRM chi2={chi.statistic:.3f} p={chi.pvalue:.3f}")
# Holm
names=sorted(res,key=res.get)
m=len(names)
print("Holm:")
prev=0
for i,nm in enumerate(names):
    adj=min(1,max(prev,(m-i)*res[nm])); prev=adj
    print(nm,round(res[nm],4),"adj",round(adj,4))
```

Actual output of the run:
```
signup-headline: ctrl 6.0000% (126/2100) var 7.1154% (148/2080) diff +1.12pp rel +18.6% CI [-0.39,+2.62]pp z=1.46 p=0.1452 fisher p=0.1509 SRM chi2=0.096 p=0.757
quickstart-copy-button: ctrl 33.6066% (205/610) var 38.6288% (231/598) diff +5.02pp rel +14.9% CI [-0.39,+10.43]pp z=1.82 p=0.0692 fisher p=0.0725 SRM chi2=0.119 p=0.730
pricing-annual-toggle: ctrl 1.9318% (17/880) var 2.3307% (21/901) diff +0.40pp rel +20.7% CI [-0.94,+1.74]pp z=0.58 p=0.5602 fisher p=0.6243 SRM chi2=0.248 p=0.619
Holm:
quickstart-copy-button 0.0692 adj 0.2076
signup-headline 0.1452 adj 0.2903
pricing-annual-toggle 0.5602 adj 0.5602
```

# Example run: Test Design

A recorded run of `/growth-test-design` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Design the A/B test for this idea: on the Lattice signup page, remove the required free-text field 'How did you hear about us' and the optional phone field. Write the experiment spec so engineering and analytics can run it.

## The result

# Test design: shorter signup form (based on FICTIONAL sample data)

Date: 2026-12-29. No outside sources used; all numbers are from the fictional Lattice sample files.
Tools assumption (not stated by the user): feature flag with server-side assignment, events to the existing analytics tool.

## Hypothesis and decision per outcome
If we remove the required field "How did you hear about us" and the optional phone field from the signup page for new visitors, then the signup page submit rate will increase, because two fields that do not help the visitor reach a first run add effort and signal data collection before value.
- Win (primary up beyond threshold, guardrails hold): ship variant, then replace attribution with UTM capture and a post-signup one-question survey.
- Flat: ship anyway only if attribution survives (cheaper form, no harm); otherwise keep control.
- Loss or guardrail breach: revert and keep the field.

## Population and randomisation
- Unit: visitor (cookie id) for the pre-signup page; the user id is attached at submit. Signup is individual, so account-level randomisation is not needed. A visitor stays in the same arm on repeat visits through the cookie; cross-device visitors may see both arms, a small known contamination.
- Eligibility: new visitors to the signup page from any source, excluding internal traffic and logged-in users. Allocation 50/50.

## Variants
- Control: current page (8 fields incl. required "How did you hear about us" text and optional phone, Continue with GitHub, Continue with email).
- Variant B: same page with "How did you hear about us" and phone removed. Nothing else changes (copy, buttons, layout and password rule held constant). Attribution moves to the utm_source on `signup_completed`.
- One substantive change (field removal); the two fields are one "form length" change, labelled as such.

## Metrics and event definitions
- Primary (one): signup submit rate = unique visitors who fire `signup_submitted` divided by unique visitors who fire `signup_page_view`, within the same session. Note: these two event names are proposed; the sample event export has `signup_completed` (310 in 30 days) which fires after verification, so confirm the event for submit before launch.
- Secondary: email verification rate (372 to 310 in the sample baseline, 83 percent), signup completed per visitor.
- Guardrails: activation within 7 days of signup per signup (baseline 42 of 310 = 13.5 percent), share of signups with a company email domain, page load time, error rate on the form.
- Attribution window: 1 session for the primary, 7 days for activation.

## Sample size and duration
Inputs: baseline p1 = 372 / 1,240 = 30.0 percent; weekly eligible visitors = 1,240 / (30/7) = 289 per week, both arms combined; power 80 percent, alpha 5 percent, two-sided, 50/50 split.
Formula: n per variant = (z_a/2 x sqrt(2 x pbar x (1 - pbar)) + z_b x sqrt(p1(1-p1) + p2(1-p2)))^2 / (p2 - p1)^2, pbar = (p1 + p2) / 2, p2 = p1 x (1 + MDE).

Code run (scipy exact z values 1.960 and 0.842):
```python
import math
from scipy import stats
p1=372/1240; weekly=1240/(30/7)
za,zb=stats.norm.ppf(.975),stats.norm.ppf(.8)
for mde in (.10,.15,.20):
    p2=p1*(1+mde); pb=(p1+p2)/2
    n=math.ceil((za*math.sqrt(2*pb*(1-pb))+zb*math.sqrt(p1*(1-p1)+p2*(1-p2)))**2/(p2-p1)**2)
    print(f"MDE {mde:.0%} p2={p2:.4f} n/variant={n} total={2*n} weeks={math.ceil(2*n/weekly)}")
```
Output:
```
p1=0.3000 weekly=289.3
MDE 10% p2=0.3300 n/variant=3763 total=7526 weeks=27
MDE 15% p2=0.3450 n/variant=1693 total=3386 weeks=12
MDE 20% p2=0.3600 n/variant=963 total=1926 weeks=7
```
Decision: minimum effect worth shipping is set at 20 percent relative (30.0 to 36.0 percent), the smallest MDE that fits a 7 week run. This MDE was chosen because of traffic, not because smaller gains are worthless; a real +10 percent lift would be missed (27 weeks needed). The test is feasible at 7 whole weeks (about 1,926 visitors, 963 per arm). Calendar: 7 full weeks to cover weekday cycles. If the team cannot wait 7 weeks, ship without a test and watch before and after, labelled as non causal.

## QA and stop rules
- Sample ratio mismatch: chi-square on arm counts versus 50/50 after the first 300 visitors and at the end; investigate if p below 0.001 and do not read results until fixed.
- Event firing verified in QA for both arms (page view, submit, verify) before launch, with a test account in each arm.
- No overlapping tests on the signup page for 7 weeks (the backlog rule of one test per surface).
- Stop rule for harm: stop early if variant activation guardrail is lower with the 95 percent interval entirely below minus 5 points after at least 150 signups per arm, or the error rate doubles. Otherwise no peeking before the planned end; no sequential method is used.

## Decision rule (written before the test)
Ship if the primary rate is higher with the lower bound of the 95 percent CI above 0 and the activation guardrail is not lower by more than 5 points relative; hold if the CI includes zero (keep control, log as flat); revert if the primary is significantly lower or the guardrail breaches. The primary metric cannot be changed after launch.
- Decision owner: Head of Growth (role placeholder, to be named by the team).
- Build owner: one engineer, 1 day (capacity assumption of 1 engineer day per week).
- Planned start: first Monday after QA; readout date: start + 7 weeks; analysis by the growth analyst role.

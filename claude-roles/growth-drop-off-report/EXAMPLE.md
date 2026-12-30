# Example run: Drop-off Report

A recorded run of `/growth-drop-off-report` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me a drop-off report for our signup and first-run path. Where do people abandon, how many signups is that costing us, and what do we fix first?

## The result

# Signup drop-off report: Lattice (output of growth-drop-off-report)

**NOTE: all data is FICTIONAL sample data (signup-flow.md, events.csv). Scenario numbers are illustrations, not forecasts.** Date: 2026-12-29. Window: last 30 days, one window for every step.

## Data and sanity checks
1. Counts are non-increasing along the path: 1,240 > 372 > 310 > 244 > 171 > 83 > 42. Pass.
2. Window: 30 days for all steps except activation, which is "a shadow run within 7 days of signup" (cohort based). So 83 first runs (30 day events) to 42 activated mixes a 30 day window with a 7 day definition. It is shown but flagged and excluded from the ranking of signup steps.
3. Double firing: events.csv says `SignUp` (361) fires twice for GitHub signups and a legacy `Signed Up` (18) exists; the 372 submits were taken from signup-flow.md, not from `SignUp`. `signup_completed` (310) matches the verified count.
4. Install is "reported" and anonymous until login (events.csv `cli_install` 171), so step 4 may undercount.
5. First successful run 83 equals `shadow_run_ok` 83 events (events, not distinct users).
6. No releases or campaigns were reported inside the window; the paid campaigns file covers 28 days, so campaign effects cannot be separated.

## Step table
Share of loss = users lost at the step / total lost from visit to activated (1,240 - 42 = 1,198). Cumulative % = count / 1,240.

| Step | In | Out | Lost | Step % | Share of loss | Cumulative % |
|------|----|-----|------|--------|---------------|--------------|
| Signup page visit -> form submit | 1240 | 372 | 868 | 30.0% | 72.5% | 30.00% |
| Submit -> email verified | 372 | 310 | 62 | 83.3% | 5.2% | 25.00% |
| Verified -> workspace setup done | 310 | 244 | 66 | 78.7% | 5.5% | 19.68% |
| Workspace -> CLI install reported | 244 | 171 | 73 | 70.1% | 6.1% | 13.79% |
| Install -> first successful run | 171 | 83 | 88 | 48.5% | 7.3% | 6.69% |
| First run -> activated (7d) | 83 | 42 | 41 | 50.6% | 3.4% | 3.39% |

Check: 868 + 62 + 66 + 73 + 88 + 41 = 1,198. Ranked by absolute users lost: signup form (868), first run (88), install (73), workspace (66), verification (62), activation (41, flagged window). The form step also includes visitors with no intent to sign up, so its true recoverable share is smaller.

## Segment differences
Not available. events.csv shows `signup_completed` carries `method`, `plan` and `utm_source`, so GitHub versus email, and source, can be pulled; the file has no counts by value. Segments to pull: method (GitHub vs email), source, device, company size.

## Diagnoses with evidence
1. **Form submit 30.0 percent.** Evidence (signup-flow.md step 1): 8 fields, one required free text ("How did you hear about us"), no Google or SSO button, no pricing or security note.
2. **Install 70.1 percent.** Evidence (step 4): three install methods and no copy buttons. Supporting data: the sample A/B quickstart-copy-button, control 205 of 610 (33.6 percent) vs variant 231 of 598 (38.6 percent) (experiment-results.csv; significance not tested here).
3. **Blank dashboard, workspace step 78.7 percent.** Evidence (step 3): the user finishes workspace setup and lands on "No projects yet".
4. **First run 48.5 percent.** Evidence (step 5): the user must write a migration by hand; events.csv `shadow_run_failed` 57 vs `shadow_run_ok` 83; median 25 minutes for those who succeed.
5. **Verification 83.3 percent.** Evidence (step 2): 6 digit code with a 10 minute expiry (hypothesis that expiry causes loss; no resend or expiry counts exist).

## Recoverable signups (illustrative scenario, not a forecast)
Assumption: one step improves by 10 percentage points and later steps keep today's rates. Base first successful runs: 83.
| Scenario | First runs per 30 days | Change |
|----------|-----------------------|--------|
| Form submit 30.0 to 40.0 percent | 110.7 | +27.7 |
| Install 70.1 to 80.1 percent | 94.8 | +11.8 |
| First run 48.5 to 58.5 percent | 100.1 | +17.1 |
| All three | 152.5 | +69.5 |

The form scenario adds submits that may be low intent; the guard is activation.

## Next 3 fixes (loss x ease; ease 3 easy, 2 medium; judgement)
Scores: form 868 x 3 = 2,604; install 73 x 3 = 219; blank dashboard 66 x 3 = 198; first run 88 x 2 = 176; verification 62 x 2 = 124.
| Fix | Change | Owner (role assumed) | Metric | Rollout | Re-measure |
|-----|--------|-------|--------|---------|------------|
| 1 | Trim the form: remove required free text and phone, add Google | Growth lead | submit rate (30.0 percent); guard: activation of signups | A/B, 50 percent split | 2027-01-26 |
| 2 | One detected install command with a copy button | Engineer | install rate (70.1 percent) | ship, compare to the 30 day window | 2027-01-26 |
| 3 | Replace "No projects yet" with the next command | Engineer | workspace to install rate | ship | 2027-02-02 |

The first run (88 lost) is fourth on the score but is the biggest post-signup loss; a sample migration is the next candidate.

## Data to collect
Counts by method, source, device; session recordings of steps 1 and 5; `shadow_run_failed` counts by error_code; verification resend and expiry counts; time between steps; a named `activated` event on the same 30 day cohort.

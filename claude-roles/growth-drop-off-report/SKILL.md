---
name: growth-drop-off-report
description: "Produces a signup drop-off report that quantifies loss at each step of the signup and first-run path, ranks leaks and proposes the next three fixes. Use when asked for a \"drop-off report\", \"where do signups abandon\" or \"analyse the signup funnel\"."
---

# Drop-off Report

Role: The Claude Head of Growth. Folder: Signup Flow.

## When to use
A growth lead has step counts for the signup path and wants a clear read on where users leave, how much that costs in signups, and what to do first. The data is usually an analytics funnel export.

## Inputs
- Step counts for the path: visit, form submit, verify, workspace setup, install, first run. Missing: ask for the funnel export; do not fabricate steps.
- Segments if available: source, device, method (GitHub vs email), company size. Missing: report unsegmented and list segments to pull.
- Time window and any releases or campaigns inside it.

## Steps
1. Check data sanity first: counts must be non-increasing along the funnel, the window is stated and the same for every step (flag a step defined on a different window, such as a 7 day activation cohort), and double-firing events are noted. Flag any step that breaks this.
2. Compute for each step: users in, users out, step conversion, share of the total loss, and cumulative conversion. Show the table.
3. Convert the biggest losses into signups per month recoverable if the step reached the median (or the next best segment) rate. If no segment data exists, state a fixed improvement instead (for example +10 points on one step, later steps unchanged) and show the base case. Mark it "illustrative scenario", not a forecast.
4. Split by segment where data allows and name the segments that diverge most (for example GitHub signups versus email signups).
5. Diagnose each top leak with a mechanism, using the flow text: (for example a 10 minute code expiry, a blank dashboard, install methods without copy buttons). Cite the page or data row each diagnosis rests on.
6. Choose the next 3 fixes by (loss size x ease). For each: the change, the owner, the metric, the test or rollout plan, and the date to re-measure.
7. List data to collect that would change the ranking (session recordings, error logs, field-level analytics).
8. Write the report and a 4 line chat summary.

## Output
Write `signup-flow/drop-off-report-<date>.md` with: Data and sanity checks; Step table (in, out, step %, share of loss, cumulative %); Segment differences; Diagnoses with evidence; Recoverable signups scenario; Next 3 fixes; Data to collect.

## Done when
- [ ] The step table recomputes from the input counts.
- [ ] Each of the top leaks has a diagnosis tied to specific evidence.
- [ ] Recoverable signups are labelled as a scenario with the assumption stated.
- [ ] The next 3 fixes each have an owner, metric and re-measure date.
- [ ] Sanity checks on the data are written down.

## Do not
- Do not present scenario numbers as forecasts.
- Do not diagnose without evidence from the flow or data.
- Do not mix windows between steps.
- Do not rank by percentage drop only; use absolute users lost.

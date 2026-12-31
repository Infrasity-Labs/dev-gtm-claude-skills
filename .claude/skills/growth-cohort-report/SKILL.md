---
name: growth-cohort-report
description: "Produces a cohort retention and activation report with a retention table, curve reading, comparisons across cohorts and acquisition sources, and the actions that follow. Use when asked for a \"cohort report\", \"retention by signup month\" or \"are newer users better\"."
---

# Cohort Report

Role: The Claude Head of Growth. Folder: Analytics.

## When to use
The team wants to know if users come back and whether recent changes improved it. They have event data with signup date and later activity, and need a correct cohort table and an interpretation.

## Inputs
- An event or activity export with user or account id, signup date and activity dates, or a pre-aggregated cohort table. Missing: ask for it; otherwise supply the SQL or spreadsheet recipe to produce it, state that retention was not measured, and use the monthly funnel (stage reached by signup month) as the only table you can fill.
- The activity definition that counts as retained (for example one shadow run in the week). Missing: propose one tied to the core action and flag it.
- Cohort dimensions: month, source, plan, db type. Missing: use signup month.

## Steps
1. Define the cohort (signup week or month), the retention event (core action, not a login), and the periods (week 0 to week 8). Declare whether retention is "on period" or "at least once since".
2. Build the retention table: cohort size, then retained percentage per period with counts in a second table. Leave future periods blank rather than zero, and mark incomplete periods.
3. Read the curve: the drop from week 0 to week 1, where the curve flattens, and the plateau level. A curve that keeps falling indicates no habit; a plateau indicates a retained core.
4. Compare cohorts and sources: split by acquisition source or by activation status and compare the plateau levels. Report cohort sizes and flag small cohorts as noisy.
5. Check release or campaign effects: mark dates of changes on the table and note if the later cohorts differ. State correlation only; point to an experiment for causation.
6. For a team-based product add account-level retention: an account is retained if any member is active; also report seat retention if seats data exists.
7. Write the 3 actions that follow from the report (for example a nudge at the week 1 drop) and the metric to check at the next report.
8. Return the tables and interpretation, with the recipe to regenerate it. If you wrote SQL, run it on a few synthetic rows to check it executes, and say it was a syntax check only. With no activity data, leave the retention table blank (blank, not zero) and put the stage-reached table beside it.

## Output
Write `analytics/cohort-report-<date>.md` with: Definitions; Retention table (percent and counts); Curve reading; Cohort and source comparison; Release markers; Account-level view; Actions; Regeneration recipe (SQL or spreadsheet steps).

## Done when
- [ ] Definitions state cohort, retention event and period type.
- [ ] The retention table shows counts as well as percentages and leaves incomplete periods blank, or, with no per-user activity data, a blank retention template and a stage-reached cohort table are given and retention is declared not measured.
- [ ] The curve reading identifies the week 1 drop and the plateau, or states there is none or that it cannot be read from the data.
- [ ] Small cohorts are flagged.
- [ ] At least 3 actions and a regeneration recipe are given.

## Do not
- Do not use logins as the retention event without justification.
- Do not fill incomplete periods with zeros.
- Do not claim a release caused a change without an experiment.
- Do not invent cohort data.

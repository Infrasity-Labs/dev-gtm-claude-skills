---
name: reddit-weekly-report
description: "Produces a one-page weekly Reddit program report covering activity, compliance, outcomes, learnings and next week's plan. Use when someone says \"write the Reddit weekly report\", \"what happened on Reddit this week\" or \"summary for the leadership update\"."
---

# Weekly Report

Role: The Claude Reddit Marketer. Folder: Reporting.

## When to use
Every week, on a fixed day, for the founder or head of marketing. It brings the other skills' outputs together for a reader with five minutes and asks for any decision needed.

## Inputs
- The activity log and removal log for the week (removals appear as log notes when there is no separate removal log).
- The lead tracker and referral traffic outputs, if they exist. If missing, use only what the log shows and mark the rest "not tracked".
- The Brand Mentions and Cadence Guard outputs, if present, and last week's report for comparison. If there is no last week's report, take the previous Monday to Sunday from the log. The open-thread queue for unanswered threads. If no cadence caps are supplied, say "no cap supplied".

## Steps
1. Fix the period (Monday to Sunday) and gather the items from the inputs that fall inside it. Count only what has evidence in the log with a permalink.
2. Build the activity block: replies, original posts, product mentions with disclosure, removals, warnings, bans. Compare with last week and with the cadence caps.
3. Build the outcomes block: clicks, signups, activations and paying teams attributed to Reddit by the Lead Tracker, shown as counts with the source of each number and the denominators. Do not make up figures when a source is missing; write "not tracked".
4. Build the compliance block: any removals with causes (from the Removal Log), the promotion share and any disclosure gaps found, and what was fixed (write "not recorded" if the inputs do not say). If the log has no disclosure note for a product mention, call it "not verified", a record gap and not proof of a missing disclosure.
5. Build the community block: top three threads by upvotes or comments, the best-received answer and why ("not known" when the reply text is not in the inputs), the worst-received and why, plus unanswered high-intent threads left in the queue.
6. Write the learnings: three observations with the evidence, each ending in an action ("answer MySQL rollback questions with a worked example").
7. Write next week: the planned posts and replies, the subreddits to rest, the open decisions that need an owner, and risks.
8. Add a short summary at the top: one sentence on how the week went, three bullet highlights, and the single decision needed. Keep the whole report to one page of readable text plus the tables.

## Output
`reporting/weekly-report-<week-start-date>.md`: summary, activity, outcomes, compliance, community, learnings, next week, and a source list that names the files and permalinks used.

## Done when
- [ ] Every number traces to a log row, a tracker figure or a named file, or is marked "not tracked".
- [ ] The compliance block lists removals and disclosure checks, even when the count is zero.
- [ ] Learnings each have evidence and an action.
- [ ] The top has a one-line summary and any decision needed.
- [ ] Week-on-week change is shown or the baseline is declared.

## Do not
- Hide removals or bad weeks.
- Round up, extrapolate or invent figures.
- Report karma as a business result.
- Pad the report with generic Reddit advice.

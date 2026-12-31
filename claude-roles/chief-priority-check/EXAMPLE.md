# Example run: Priority Check

A recorded run of `/chief-priority-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I have too much on my plate. Sanity check my priorities. Here is everything on my mind, unsorted:

## The result

# Priority check, 2027-02-01

Based on the user's pasted list and FICTIONAL sample files only (okrs.csv, inbox.md, pipeline.csv, clients.csv, invoices.csv). I did not open any inbox, calendar, bank or CRM. Assumption: 25 focus hours this week (stated default). Hours per item are my estimates.

Goals used: G1 Ship Lattice 1.0 with shadow run (okrs.csv, 0.6 of 1). G2 Quickstart under 10 minutes (17 vs 10). G3 Activated teams per month, 55 vs 100 (confidence low). Revenue deals are not an OKR in the file, so deal items score at most 4 on impact.

## Scored table (rank = impact x urgency; tie-break blocking, then effort; effort 5 = small)
| Rank | Id | Item | Owner | I | U | E | B | Hrs | Arithmetic | Lane |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | T2 | Decide SQLite beta scope, reply to Dana | Founder | 5 | 5 | 5 | 5 | 0.5 | 5x5=25 | Do now |
| 2 | T1 | Send Northwind order form, confirm 600 USD | Founder | 4 | 5 | 5 | 5 | 0.5 | 4x5=20 | Do now |
| 3 | T3 | Write and send Brightline proposal | Founder | 4 | 5 | 2 | 4 | 4 | 4x5=20 | Do now |
| 4 | T6 | Run Northwind schema through lock estimator | Founder | 4 | 3 | 3 | 4 | 3 | 4x3=12 | Do now |
| 5 | T9 | Tell Alex the hiring status | Founder | 3 | 4 | 5 | 3 | 0.25 | 3x4=12 | Do now |
| 6 | T4 | Send January activation metrics to Sam | Founder | 3 | 4 | 4 | 3 | 1.5 | 3x4=12 | Do now |
| 7 | T5 | Reply to Jo, fix plan for slow support | Founder | 4 | 3 | 4 | 2 | 1 | 4x3=12 | Do now |
| 8 | T10 | Review Raj's quickstart rewrite | Founder | 4 | 3 | 4 | 2 | 1 | 4x3=12 | Do now |
| 9 | T8 | Resolve Orchard: new champion, invoice | Founder | 4 | 3 | 4 | 1 | 1.5 | 4x3=12 | Do now |
| 10 | T16 | Draft 1.0 launch plan | Founder | 5 | 2 | 1 | 1 | 6 | 5x2=10 | Schedule |
| 11 | T7 | Architecture note on shadow copy | Raj | 3 | 3 | 4 | 4 | 0.25 (review) | 3x3=9 | Delegate |
| 12 | T11 | Gather 9 December receipts | Founder | 2 | 3 | 4 | 3 | 1 | 2x3=6 | Schedule |
| 13 | T13 | Rewrite pricing page copy | Founder | 3 | 2 | 2 | 1 | 4 | 3x2=6 | Schedule |
| 14 | T12 | Conference talk abstract | Raj drafts | 2 | 2 | 3 | 1 | 0.25 (review) | 2x2=4 | Delegate |
| 15 | T17 | Refresh investor deck | Founder | 2 | 2 | 3 | 1 | 4 | 2x2=4 | Defer (cut) |
| 16 | T14 | Reply to friend about dinner | Founder | 1 | 2 | 5 | 1 | 0.1 | 1x2=2 | Defer (cut) |
| 17 | T15 | Recruiter and newsletter items | Founder | 1 | 1 | 5 | 1 | 0.5 | 1x1=1 | Drop (cut) |

Evidence per score (I / U / E / B):
- T2: unblocks the 1.0 scope (G1) / Dana asked for a call "today" (inbox 7) / one decision / Dana waits.
- T1: Northwind pilot, verbal yes (pipeline.csv), supports G3 / Priya wants to start next week (inbox 1), next step date 2027-02-02 / one email / Priya waits.
- T3: 17,280 USD, largest deal but not an OKR / Lee says needed by Thursday or it slips to Q3 (inbox 6) / needs about 4 hours / Lee waits.
- T6: Priya needs an accuracy number before VP review (sample call context) / end of month / several hours of work / Northwind waits.
- T9: candidate pipeline for the staff hire, supports G1 / two weeks of silence, inbox 12 / one short message / Alex waits.
- T4: investor trust, G3 numbers / Sam wants them before Tuesday / pull one metric set / Sam waits.
- T5: renewal at risk, 6 day support reply (inbox 10) / renewal Feb 28, 4 weeks / a plan and a note / Jo waits.
- T10: G2 17 vs 10 minutes / no date / one hour read / Raj mildly waits.
- T8: Orchard 1,000 USD MRR, 3,600 USD invoice unpaid, champion left (clients.csv, invoices.csv) / renewal 2027-03-15, no next step in pipeline / one call / nobody has asked.
- T16: 1.0 ships in six weeks (brief) / not due this week / large / nobody waits.
- T7: Northwind security waits on it, supports pilot / needed before pilot start / Raj knows docs / Northwind waits.
- T11: compliance, not a stated goal (impact 2) / filing date not given (inbox 9) / a few hours of gathering / accountant waits.
- T13: G3 conversion plausible but unproven / none / sizeable / none.
- T12: speaking reach / Feb 20 deadline (inbox 8) / short / none.
- T17: investor story / none stated / sizeable / none.
- T14, T15: no goal link; T14 no date, T15 cold vendors, nobody waits.

## Capacity check
Available: 25 focus hours (assumed). Do now: 0.5+0.5+4+3+0.25+1.5+1+1+1.5 = 13.25h. Schedule: 6+1+4 = 11h. Delegate review time: 0.25+0.25 = 0.5h. Total 24.75h, under 25. The three items below the line would add 4+0.1+0.5 = 4.6h and bring the total to 29.35h, over the limit, so they were cut from the bottom of the ranking: T17 investor deck, T14 dinner reply, T15 recruiter and newsletters.

## Delegate briefs
- T7 to Raj: "Write a one-page note for Northwind security: the shadow copy runs inside the customer's environment; list what data it touches; I review Tuesday."
- T12 to Raj: "Draft a 150 word abstract on shadow runs for the Feb 20 conference submission; I approve and submit."
Check: Raj is already behind on the examples repo (standup-notes.md), so confirm his capacity first.

## Dropped or deferred, with cost
- T17 investor deck, defer to the week of Feb 15. Cost: Sam may ask for it; metrics in T4 cover the immediate ask.
- T14 dinner reply, send in the evening outside focus hours. Cost: none beyond politeness.
- T15 recruiter and newsletters, drop. Cost: might miss a candidate; low, no open role from agencies.

## Challenge section (least sure scores)
1. T3 impact 4: it is the largest deal but not an OKR. If revenue is a goal, it moves to 5 and ties for rank 1.
2. T11 urgency 3: no filing date given. The accountant's deadline could make it a 5.
3. T9 impact 3: depends on how much the staff engineer hire matters to 1.0.
Question that would change the most: what is the accountant's filing date, and is Brightline a stated goal this quarter?

## Open questions
1. What is the accountant's filing date?
2. Is closing Brightline a stated quarter goal?
3. Can Raj take two more items this week?

# Example run: Week Recap

A recorded run of `/chief-week-recap` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Recap my week. What did I actually do? Write the Friday summary. Today is Friday 2027-02-05.

## The result

# Week recap: week of 2027-02-01 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or chat account was opened. All data is FICTIONAL sample data for Lattice.

## Headline
The week was spent mostly in meetings (20.25 hours) while two dated commitments (the Brightline proposal for Thursday and the Northwind order form) show no evidence of being sent in the files provided. What mattered most: Northwind said yes to the 600 USD shadow run pilot on Monday (call notes, inbox item 1). Product moved (diff view in review, quickstart rewrite done) but the Friday weekly review was blocked with nothing prepared.

## Meeting log (calendar.csv) and hours
| Day | Meetings (outcome in one word, from notes) | Hours |
|---|---|---|
| Mon 02-01 | Founder standup (updates); Design partner call Northwind (pilot-yes, call notes); Candidate screen (no notes); Vendor demo observability (no notes); Sync with Dana on 1.0 scope (no notes) | 4.50 |
| Tue 02-02 | Standup (updates); Pricing page review (no notes); Investor catch-up Harbor (no notes); All-hands (no notes); Recruiter intro call (no notes) | 4.50 |
| Wed 02-03 | Standup (updates); One-on-one Dana (no notes); Podcast recording (no notes); Roadmap sync (no notes); Customer feedback session (no notes) | 4.25 |
| Thu 02-04 | Standup (updates); Proposal review Brightline (drafting, standup note); Conference organiser call (no notes); Finance review with accountant (no notes) | 3.50 |
| Fri 02-05 | Standup (no notes); Quarterly planning (no notes); Coffee chat (no notes); Weekly review (blocked, nothing prepared, per calendar title) | 3.50 |

Total: 4.5 + 4.5 + 4.25 + 3.5 + 3.5 = 20.25 hours across 23 meetings; 7.5 hours organised by externals; 2.5 hours of standups. Meetings are not outcomes.

## What moved, by area (source in brackets)
**Customers and deals**
- Northwind Data verbally approved the 600 USD pilot and wants to start next week; order form not yet sent (call-notes-northwind.md; inbox item 1; pipeline.csv next step due 2027-02-02).
- Brightline proposal: reviewed Thursday and listed as "Brightline proposal" in the Thursday standup (standup-notes.md); pipeline.csv still says Proposal due, last activity 2027-01-28, so sending is not evidenced.
- Orchard, Kestrel, Marlow: no activity recorded (pipeline.csv unchanged: last activity 2026-12-20, 2027-01-20, 2026-11-15).
**Product and team**
- Dana: credentials arrived Wed, diff view in review; Thursday review comments and one failing MySQL lock estimator test (standup-notes.md).
- Raj: quickstart rewrite done Tue; examples repo 3 of 8 fixed Wed; stuck on the MySQL example Thu (standup-notes.md).
**Hiring**
- Candidate screen for staff engineer Monday (calendar.csv); a candidate asks for an update after two weeks (inbox item 12); OKR hire is 0 of 1 (okrs.csv).
**Finance**
- Finance review with the accountant on Thursday (calendar.csv, no notes); 9 December receipts still missing for filing (inbox item 9); cloud invoice 4471 (812 USD) was due 2027-02-04 (inbox item 2, payment not evidenced).
**Investors**
- Harbor catch-up Tuesday (calendar.csv, no notes) and "investor prep" Tue (standup). Sam asked for January metrics before Tuesday (inbox item 3); no evidence they were sent.

## Plan versus actual
No weekly plan was provided. Stand-in baseline: the OKR export (okrs.csv), not the founder's plan.
| Stand-in outcome (OKR) | Result | Evidence |
|---|---|---|
| Release 1.0 with shadow run | partly done | diff view in review (Wed), one test failing (Thu); OKR value 0.6 last updated 2027-01-30, no newer update |
| Quickstart under 10 minutes | partly done | rewrite finished Tue (standup); OKR value 17 minutes dated 2027-01-29, before the finish, so the effect is not measured yet |
| Activated teams per month | no evidence | OKR last updated 2027-01-25 |
| Paying teams | missed so far | Northwind pilot not yet signed; no new paying account in the files |
| Hire staff engineer | partly done | one screen Mon; no later notes; 0 of 1 |

## Slipped items and causes
1. Brightline proposal not evidenced as sent (due Thu 2027-02-04 per inbox item 6): cause hypothesis, other priorities (pricing, investor prep, meetings) took the time; not confirmed.
2. SQLite beta decision requested by Dana on Mon (inbox item 7, "need your call today"): no evidence of an answer; cause hypothesis, no time between meetings.
3. Weekly review Friday: cause known, the calendar title says blocked and nothing prepared.
4. Raj stuck on the MySQL example waiting for Dana (standup Thu): cause known, a reply dependency.
5. January metrics for Sam: cause hypothesis, investor prep happened but no send is evidenced.

## Numbers
- Pipeline: 5 deals, 24,240 USD (pipeline.csv); no earlier snapshot, so no change can be computed.
- Cash: 235,100 closing in January (cash.csv, monthly, not weekly); 302,800 in December.
- Invoices paid: none recorded in invoices.csv (7,200 USD open).
- Hires in process: staff engineer, one candidate waiting for an update; OKR 0 of 1.

## Blind spots
No sent-mail summary; no notes for 17 of 23 meetings; no Friday standup; no weekly plan; no bank or payments feed, so payments received this week are unknown; Brightline send status unknown.

## Shareable note (internal details removed)
"This week we agreed a pilot with one of our design partners, finished a rewrite of our getting started guide and moved a key part of the upcoming 1.0 release into review. A proposal for a new prospect is in progress. Next week we begin the pilot."

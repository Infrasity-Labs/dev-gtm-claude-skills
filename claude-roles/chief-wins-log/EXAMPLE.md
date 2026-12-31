# Example run: Wins Log

A recorded run of `/chief-wins-log` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Log our wins for the last week and a bit, with proof, and give me talking points for the team, investors and a review. Today is 2027-02-05.

## The result

# Wins log, started 2027-02-05 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or chat account was opened. All data is FICTIONAL sample data for Lattice.

No earlier log was provided, so this is the first entry. Later entries must be appended with their own dates; do not edit these.

## 1. Wins table
| Date | Win | Person | Effect | Evidence | Goal | Type |
|---|---|---|---|---|---|---|
| 2027-02-02 | Quickstart rewrite finished | Raj | OKR shows time to first run down from 25 to 17 minutes (-8 minutes, -32.00%), 53.33% of the gap to the 10 minute target (8 / 15). The 17 is dated 2027-01-29, before the rewrite was finished, so the effect of the finished rewrite is not yet measured | standup-notes.md (Mon "60% done", Tue "quickstart done"); okrs.csv row "Quickstart under 10 minutes" | Ship Lattice 1.0 | shipped, compounding |
| 2027-02-01 | Northwind agreed verbally to start the 600 USD shadow run pilot next week | Founder | pilot approved, "already approved, I just need the order form"; not yet signed | call-notes-northwind.md; inbox item 1; pipeline.csv (Verbal yes) | Grow adoption | signed (verbal only) |
| 2027-02-03 | Test database credentials arrived and the shadow run diff view went into review | Dana | blocker cleared after 2 days; diff view moved from "finishing" to "in review" | standup-notes.md Mon to Wed | Ship Lattice 1.0 | fixed |
| 2027-02-03 | Examples repo: 3 of 8 examples fixed | Raj | 37.50% of the repo cleaned up (3 / 8) | standup-notes.md Wed | Ship Lattice 1.0 | fixed, small compounding |
| 2027-01 | Monthly revenue reached 15,100 USD | Founder and team (not attributable to one person) | +11.85% on December (1,600 / 13,500), +54.08% since October (5,300 / 9,800) | cash.csv | Grow adoption | learned/commercial |
| 2027-01-25 | Activated teams rose from 42 to 55 | Founder (OKR owner) | +13 teams, +30.95% (13 / 42); still 45 short of the 100 target | okrs.csv (last updated 2027-01-25) | Grow adoption | shipped |
| 2027-01-25 | Paying teams rose from 6 to 8 (needs caution) | Founder (OKR owner) | +2 teams, +33.33% (2 / 6); other files give 6 (product brief) and 4 (clients.csv), so the count is disputed | okrs.csv | Grow adoption | signed |

## 2. Claims without evidence (rejected)
- "Brightline proposal sent": the Thursday standup says "Brightline proposal" but pipeline.csv still shows Proposal due, last activity 2027-01-28. Claimed, no evidence.
- "Shadow run diff view shipped": the notes say in review, not released. No evidence of shipping.
- "Quickstart under 10 minutes achieved": the OKR value is 17.
- "Hired a staff engineer / progress on the hire": only a candidate screen is on the calendar; OKR is 0 of 1.
- "Customer recovered": no evidence in the files.
Activity without effect (not wins): podcast recording, all-hands, vendor demo.

## 3. Recognition lines
- Dana: got the shadow run diff view into review within a day of the credentials arriving, while the lock estimator test was still being fixed (standup notes Wed and Thu).
- Raj: finished the quickstart rewrite on Tuesday after reporting it 60% done on Monday, and moved straight to the examples repo, fixing 3 of 8 by Wednesday.
- Founder: took Northwind from a verbal yes to a pilot with a dated start, with the order form to follow.

## 4. Talking points by audience
**Team**
1. The quickstart rewrite is done (Raj): it cut time to first run from 25 to 17 minutes before it was finished; we measure it again next.
2. The diff view for the shadow run is in review (Dana): the main feature of 1.0 is moving.
3. A design partner wants to start the shadow run pilot next week: our work is landing with a buyer.
**Investors**
1. Revenue 15,100 USD in January, +11.85% month over month and +54.08% since October (cash.csv).
2. Activated teams 42 to 55 (+30.95%) against a target of 100 (okrs.csv); paying teams 6 to 8 per the OKR sheet, pending a definition check.
3. Quickstart time 25 to 17 minutes (-32.00%), target 10; a pilot at 600 USD has been verbally approved by a design partner.
**Review**
1. Delivery: diff view in review, quickstart done, 3 of 8 examples fixed in the week of 02-01.
2. Customer proof: Northwind quote "The shadow run is exactly what we asked for."
3. Honest gaps: activated teams 55 of 100, hire 0 of 1, cash runway 3.28 months (235,100 / 71,600, cash.csv).

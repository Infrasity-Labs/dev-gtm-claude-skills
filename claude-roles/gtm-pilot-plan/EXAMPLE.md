# Example run: Pilot Plan

A recorded run of `/gtm-pilot-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We signed the Northwind Freight pilot. Plan the pilot with Northwind and make sure it converts. I am doing this alone, there is no customer success person.

## The result

# Pilot plan: Northwind Freight (file: first-customers/pilot-plan-northwind-freight-2026-12-29.md)

Based on sample data (FICTIONAL: Lattice, Northwind Freight, Dev Rao, Sam Lee, Maya Ortiz). No outside-world claims, no URLs.

Sources used: the discovery call transcript (every "customer-stated" item below), the customer-list row for Northwind, and the product brief. There is no signed offer document. The call says "a small paid pilot, three months, 600 dollars flat". The customer-list gives start 2026-11-20 and end 2027-02-20.

Important situation note: the pilot has already run for 39 days. Today is Tuesday 2026-12-29, which is week 6 of 13. Success criteria and baselines were not written down at kickoff in any input, so this plan writes them now and labels every baseline as customer-stated (from the call) or unknown. Weeks 1 to 5 are shown as elapsed and are not filled with invented history.

## 1. Success criteria, baselines, measures, owners
| # | Criterion (from Dev Rao, "success in 90 days") | Baseline today | How it is measured | Who confirms |
|---|---|---|---|---|
| 1 | Every risky migration gets a lock report before it merges | About 30 migrations a month, "two or three are scary", reviewed by gut feel (Sam Lee, customer-stated). Share with a report before merge: not captured, assumed 0 before the pilot. Capture in week 6. | Count of migrations the reviewer flags risky each week, and how many have a Lattice lock report attached to the pull request. Target: 100 percent of flagged migrations from week 8. | Sam Lee measures weekly, Dev Rao confirms at the final review. Lattice owner: Maya |
| 2 | No lock incident for a quarter | One incident six weeks before the call: an index build on the orders table held a lock for 11 minutes, checkout degraded, four engineers plus Dev lost most of the night (Dev, customer-stated). | Count of lock-related production incidents from 2026-11-20 to 2027-02-20 in Northwind's own incident record. Target: 0. | Dev Rao |
| 3 | Adoption (proposed by this plan, not stated by the customer): at least 4 of the 6 seats active every week | Last four weeks of weekly active users: 5, 5, 4, 4 (customer-list, assumed oldest first). 62 runs in the last 30 days. | Lattice Cloud usage data, which Northwind must agree to share. Pulled by Maya each Monday. | Maya, shown to Dev |
| 4 | Time to first real success (kickoff to first real run) | Unknown, not recorded. Ask Sam how long the first real run took. | Ask in the week 6 call. | Sam Lee |

Criterion 3 and 4 need Dev's agreement in the week 6 note. If Dev rejects them, criteria 1 and 2 stand alone.

## 2. Week 0 checklist (items still open at day 39 are marked OPEN)
- Named owners on both sides: Dev Rao (sponsor and approver of the 600 USD), Sam Lee (day to day), Maya Ortiz (Lattice). OPEN: a named backup for Sam, and the VP of Engineering as the executive contact (signs anything over 10,000 USD a year, per Dev).
- Access and security: Dev asked for a one page security note, to go on a Thursday agenda. The customer-list says "security note pending". OPEN, urgent: confirm whether Lattice owes the note or Northwind security owes a review, and by when. Security must review anything touching the production database.
- Environment: no production data can be shared with Lattice (Dev). Runs use Northwind's own staging or a copy of the schema. OPEN: confirm which database and staging copy are used.
- Shared channel: not stated in the inputs. OPEN: create or confirm a shared Slack channel.
- Kickoff meeting: the pilot started 2026-11-20. Not evidenced in inputs, so schedule a reset meeting (see checkpoint 1).
- Usage data sharing note: OPEN, one paragraph by email: what Lattice sees (run counts, lock report counts, seat activity) and what it does not (schema, production data).

## 3. Weekly plan (13 weeks, week 1 starts Friday 2026-11-20)
Founder time budget: about 2 hours a week.

| Wk | Dates | Goal | Deliverable | Risk to check | Customer action |
|---|---|---|---|---|---|
| 1 | 2026-11-20 to 11-26 | Elapsed. Intended: access, owners, kickoff | Not evidenced in inputs; reconstruct in week 6 | Success never written down | Sam says what was set up and when |
| 2 | 11-27 to 12-03 | Elapsed. Intended: first real run and first lock report | Not evidenced; time to first run unknown | No early win recorded | Sam gives the date of the first real run |
| 3 | 12-04 to 12-10 | Elapsed. Intended: second and third engineer running | Not evidenced; weekly active users start of the 4 week series is 5 or 4 | Narrow adoption | Sam lists who ran it |
| 4 | 12-11 to 12-17 | Elapsed. Intended: lock report on a risky migration | Not evidenced | Reports not attached to PRs | Sam says which migrations got a report |
| 5 | 12-18 to 12-24 | Elapsed. Intended: midpoint review | Not held, per inputs | Review skipped | Dev confirms no review was held |
| 6 | 12-25 to 12-31 (now) | Reset: written criteria, baselines, security status | One page criteria note (section 1) sent by Thursday 12-31 | Security note stuck | Dev replies yes or edits; Sam shares time to first run |
| 7 | 01-01 to 01-07 | Reset and midpoint review on Thursday 2027-01-07 | One page status (format below) | Holiday period, low usage | Dev and Sam attend the review |
| 8 | 01-08 to 01-14 | Lock report attached to every flagged pull request | A one line PR checklist item and a template comment | Checklist skipped again (Dev said "people skip it") | Sam adds it to the PR template |
| 9 | 01-15 to 01-21 | Measure criterion 1 for the first full week | Weekly count sent to Dev | Scope creep (SSO or other asks) | Sam sends the flagged-migration count |
| 10 | 01-22 to 01-28 | Executive contact | A 10 minute intro with the VP of Engineering, one page of results so far | Wrong stakeholder, no budget owner | Dev arranges the intro |
| 11 | 01-29 to 02-04 | Draft the results summary | Results summary with real numbers; usage pull on Monday | No usage or an unexpected incident | Dev confirms incident count |
| 12 | 02-05 to 02-11 | Conversion proposal sent Friday 02-05; final review Thursday 02-11 | Proposal and final review deck | Budget freeze, competing priority | Dev, Sam and ideally the VP attend |
| 13 | 02-12 to 02-20 | Decision by Thursday 02-18, paperwork or stop note | Signed order or the stop note | Decision slips past pilot end on Saturday 02-20 | Dev or VP signs |

## 4. Checkpoints
1. Reset and midpoint review, Thursday 2027-01-07, 30 minutes. Attendees: Dev, Sam, Maya. Agenda: confirm criteria and baselines, security status, what the data shows, blockers, decisions needed.
2. Mid review check, Thursday 2027-01-21, 15 minutes (replaces the missed week 1 review). Same status page.
3. Final review, Thursday 2027-02-11, 45 minutes. Attendees: Dev, Sam, Maya, and the VP of Engineering if possible. Agenda: results against each criterion, incidents, cost of conversion, decision and date.

One page status format (send the day before): Done this week. Blocked. Metrics vs target (criterion 1 to 3, actual vs target). Risk (top one). Decision needed (and by whom, by when).

## 5. Top 8 risks
| # | Risk | Early warning sign | Response |
|---|---|---|---|
| 1 | Champion leaves or loses interest | Dev misses two weekly updates; reply time over 5 days | Get the VP of Engineering and Sam as second contacts by week 10 |
| 2 | Security review delays | Note still pending after 2027-01-07 | Ask Dev to put it on the next Thursday agenda; offer a call with their security team; keep runs on staging copies |
| 3 | Scope creep | Requests such as SSO or other databases appear | Log, answer yes, no or later; do not trade for the pilot goal |
| 4 | No usage | Weekly active users at 2 or fewer, or runs under 4 a week | Same-day call with Sam, run a migration together |
| 5 | Integration failure | Lock report cannot be attached to PRs automatically | Fall back to a manual paste in the PR template |
| 6 | Budget freeze | Dev says "after the quarter" or the freeze threat becomes real (CTO has threatened a platform freeze) | Convert at 6 seats, 2,880 USD a year, within Dev's 10,000 USD authority |
| 7 | Wrong stakeholder | VP of Engineering never seen by week 10 | Dev introduces; send a one page value note |
| 8 | Competing priority | Standups mention a freeze or a different migration tool | Ask if the pilot goal is still the top engineering risk; narrow the scope |

## 6. Health score (observable data only)
Seats: 6. Score each weekly: green 2, amber 1, red 0. Total green 9 to 12, amber 5 to 8, red 0 to 4.
| Signal | Green | Amber | Red | Today (sample) |
|---|---|---|---|---|
| Weekly active users | 4 or more | 2 to 3 | 0 to 1 | 4: green |
| Runs per week | 10 or more | 4 to 9 | under 4 | 62 in 30 days, about 14 a week: green |
| Teammates added | 5 or more seats active over the pilot | 3 to 4 | 1 to 2 | Not stated: unknown |
| Issues or questions raised | At least 1 a week | 1 every 2 weeks | none for 3 weeks | Not stated: unknown |
| Meeting attendance | Dev and Sam both attend | One attends | Neither | Not stated: unknown |
| Executive contact | VP seen | Dev only, VP aware | No path | Dev only: amber |

Silence counts as amber at best, never green. Today: two signals green, one amber, three unknown, so overall amber until data arrives.

## 7. Conversion plan
- Proposal ready Friday 2027-02-05, two weeks before the pilot ends.
- Final review Thursday 2027-02-11. Decision date Thursday 2027-02-18.
- Offer: Lattice Cloud at 40 USD per seat per month. At 6 seats that is 240 USD a month, 2,880 USD a year, under the 10,000 USD Dev can approve. If Northwind rolls out to all 140 engineers the arithmetic is 140 x 40 x 12 = 67,200 USD a year, which needs the VP.
- If the answer is "not yet": agree the open item, owner and date in the meeting, and offer one extension (see exit rules).

## 8. Exit rules
- Convert: criteria 1 and 2 met (every flagged migration has a report from week 8, no lock incident from 2026-11-20 to 2027-02-20) and Dev or the VP says yes by 2027-02-18.
- Extend by up to 30 days, once, to 2027-03-22: the criteria are on track but security, budget or the VP is blocking. Founder decision on whether the extension is free.
- Stop: weekly active users at 1 or fewer for 2 weeks after the reset, or no decision owner by 2027-02-18 after one extension.
- Polite stop note: "Dev, thank you for running Lattice for the last three months. It looks like the timing is not right to continue, so I will close the pilot on {date}. Your data stays under your control and I can delete it on request. I learned a lot from Sam's team. If lock risk becomes a priority again, I would be glad to pick this up. Maya."

## Not run or unknown
Weeks 1 to 5 history, time to first run, incident count since 2026-11-20, whether Lattice or Northwind owes the security note, and whether the usage series 5, 5, 4, 4 is oldest first.

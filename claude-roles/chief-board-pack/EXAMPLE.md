# Example run: Board Pack

A recorded run of `/chief-board-pack` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Prep the board meeting for 2027-02-12. 90 minutes. Build the board pack.

## The result

# Board pack: meeting 2027-02-12, 90 minutes (draft, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional people.

Board: Sam Okafor (Harbor Ventures), Ines Duarte (independent), founder.

## 1. Agenda (90 minutes, decisions first)
| Minutes | Item |
|---|---|
| 0 to 5 | Opening and actions review (status in section 6) |
| 5 to 15 | Updates, max 10 minutes: KPIs and finance (pre-read assumed) |
| 15 to 40 | Decision 1: financing and runway (25 min) |
| 40 to 60 | Decision 2: staff engineer hire (20 min) |
| 60 to 75 | Decision 3: Lattice 1.0 scope, SQLite beta (15 min) |
| 75 to 90 | Strategy discussion and Q&A |

Ordering note: the agenda puts the three decisions (60 of 90 minutes) ahead of the open discussion; updates take 10 minutes.

## 2. CEO letter (under 400 words)
Board, January was a month of progress and a hard cash picture. Revenue reached 15,100 USD (+11.85% on December, +54.08% since October). The quickstart rewrite cut time to first run from 25 to 17 minutes against a target of 10. Northwind Data is ready to start the shadow run pilot (600 USD) and a 17,280 USD platform rollout proposal for a 36-engineer payments prospect is due to them on 2027-02-04. The hardest issue is cash: 235,100 USD at the end of January, a net burn of 71,600 USD and 3.28 months of runway. Activated teams are 55 against a target of 100 and the staff engineer hire has not started. I need your advice on financing and on whether to hire before we extend runway. The ledger shows unexplained differences in closing cash (100, 6,000 and 3,900 USD in Nov, Dec and Jan); I will ask the accountant to reconcile before the meeting.

## 3. KPI dashboard (status: green on track, amber at risk, red off track or confidence low)
| KPI | Target | Actual | Trend | Status | Note |
|---|---|---|---|---|---|
| Release 1.0 with shadow run | 1 | 0.6 | updated 2027-01-30 | amber | confidence medium |
| Quickstart minutes to first run | 10 | 17 | from 25 (progress 53.33%) | amber | confidence high |
| Activated teams per month | 100 | 55 | from 42 (progress 22.41%) | red | Note: low confidence; the quickstart improvement has not yet shown in activation, cause unproven |
| Paying teams | 15 | 8 | from 6 (progress 22.22%) | amber | medium; clients.csv shows 4 accounts with MRR, definition to be aligned |
| Hire staff engineer | 1 | 0 | none | red | Note: low confidence; one candidate waiting two weeks for an update |
| Runway (months) | not provided | 3.28 | from 6.17 in Oct | red | Note: net burn about 71,000 each month; cash 235,100 |

## 4. Financial summary
Cash 235,100 (reported closing, Jan). Jan net burn = outflow 86,700 (64,000 + 7,300 + 4,600 + 5,200 + 5,600) - revenue 15,100 = 71,600. 3-month average net burn = (70,800 + 73,100 + 71,600) / 3 = 71,833.33. Runway range 235,100 / 71,833.33 = 3.27 to 235,100 / 71,600 = 3.28 months. The model without changes runs out of cash in May 2027. Reconciliation caveat: computed closing cash is below reported by 10,000 USD in total across three months. Forecast changes since last meeting: not provided (no earlier forecast in the inputs).

## 5. Decision papers
**Decision 1: financing and runway.** Context: 3.28 months of cash. Options: (a) start a bridge or seed-extension round now; (b) cut costs only (spend cuts of up to about 3,100 per month add about 0.15 months: 235,100 / (71,833.33 - 3,100) = 3.42); (c) a mix. Recommendation (proposed): (c), begin investor conversations immediately and agree a cost trigger. Risks: fundraising can take months; reduced marketing slows the funnel before 1.0. Need from the board: introductions, a view on terms, a go-ahead to start. Legal and term-sheet questions are for counsel.
**Decision 2: staff engineer hire.** Context: OKR at 0 of 1; each new hire adds cost (a 26,000 per month two-hire case cuts base runway by 0.61 months in the sample model). Options: hire now; defer until financing closes; hire a contractor. Recommendation (proposed): defer the offer until the board has weighed in on Decision 1, but keep the candidate warm. Risks: losing the candidate; 1.0 slips. Need: board view.
**Decision 3: Lattice 1.0 scope.** Context: Dana needs the call on whether SQLite beta is cut. Options: keep; cut; ship as labelled beta. Recommendation (proposed): cut SQLite from 1.0 and protect the shadow run. Risks: SQLite users disappointed; positioning. Need: board comfort with a narrower 1.0.

## 6. Previous actions (board-minutes-2026-q4.md)
1. Founder: hiring plan by 2026-12-15: open and overdue (status note not recorded; no evidence of completion in the files).
2. Sam: two platform-lead intros by 2026-12-01: open, 1 of 2 delivered (Brightline).
3. Ines: pricing page comments by 2026-12-10: done, received 2026-12-12 (2 days late).
4. Founder: quickstart under 10 minutes by end of Q1: open, now an OKR at 17 minutes.
5. Founder: monthly updates by the 5th: open, the January update is due 2027-02-05 and is drafted.

## 7. Circulation plan and likely questions
Circulate by Monday 2027-02-08 (the meeting is Friday 2027-02-12: four working days, above the 3 working day minimum). Conflict: calendar-next-week.csv has a board pack working session on 2027-02-10, after the circulation date; move it to this week.
Likely questions and prepared answers:
1. "Why is the 3.28 month runway only now on the table?" Net burn has been 70,800 to 73,100 since November; runway fell from 6.17 months in October.
2. "What is in the pipeline that is real?" Northwind pilot 600 (verbal yes), Brightline proposal 17,280 (due 2027-02-04), nothing else closes before the date; see the pipeline check.
3. "What explains the cash gap?" Not yet known; accountant reconciliation requested.
4. "Why are activated teams at 55?" Cause not proven; quickstart fix not yet visible in the data.
5. "What would you cut?" Marketing and tools back to October levels (about 1,900 per month); payroll is the real lever.

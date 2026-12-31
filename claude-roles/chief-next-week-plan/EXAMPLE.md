# Example run: Next Week Plan

A recorded run of `/chief-next-week-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Close the week and plan next week (starting Monday 2027-02-08).

## The result

# Next week plan: week of 2027-02-08 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or chat account was opened. All data is FICTIONAL sample data for Lattice.

## 1. Carry-over decisions (from the recap and blockers list)
| Item | Decision | Reason |
|---|---|---|
| SQLite beta cut decision (Dana) | do, Mon 09:30 | blocks the 1.0 sprint; 1.0 is about six weeks out |
| Northwind order form | do, Mon 08:00, before the 10:00 kickoff | customer waiting since 02-01; pilot starts Monday |
| Brightline proposal | do, if not sent over the weekend: Mon 08:15 | deadline was 02-04; the security call is Tue |
| January metrics for Sam | do, Mon 11:00, as part of the board pack | needed for the 02-12 board meeting anyway |
| 9 December receipts | delegate to whoever keeps expense records (owner unknown, founder to name) or defer to Thu 02-11 | filing needs it, no goal affected |
| Alex candidate update | do, Mon 08:30, decide at the 14:00 hiring debrief | candidate waiting two weeks |
| Raj MySQL example | delegate to Dana, 30 minutes | Dana can unblock it faster |
| Examples repo cleanup (5 of 8 left) | defer | not tied to a dated commitment |
| Speaker slot submission (deadline 2027-02-20, inbox 8) | defer to the week of 02-15 | later deadline |
| Recruiter, newsletter, dinner, vendor demo error tracker (Tue 11:00) | drop | no goal served; decline the vendor demo |

Whether last week's items were sent over the weekend is unknown; verify first thing Monday.

## 2. Dated items for the week
| Date | Item | Source |
|---|---|---|
| Mon 02-08 | Pilot kickoff Northwind 10:00 to 11:00 (fixed external) | calendar-next-week.csv |
| Mon 02-08 | Board pack circulation (at least 3 working days before the board meeting; the earlier board pack output sets Monday) | board pack plan |
| Tue 02-09 | Brightline security review call 13:00 to 14:00 (fixed external) | calendar |
| Wed 02-10 | Northwind close target date (pipeline.csv close_target 2027-02-10) | pipeline.csv |
| Fri 02-12 | Board meeting 10:00 to 11:30 (fixed external); weekly review 15:00 | calendar |

No invoices fall due next week (next due: INV-104, 2027-02-19). No OKR check-in date is in the files.

## 3. Three outcomes
1. **Board ready and held.** Done looks like: the pack is sent by Mon 17:00 with three decision papers, and by Fri 11:30 each of the three decisions (financing, the staff engineer hire, 1.0 scope) has a recorded answer. Serves: board meeting 2027-02-12; OKR Hire staff engineer.
2. **Revenue commitments moving.** Done looks like: signed Northwind order form by Mon 10:00 and kickoff held; Brightline security call held Tue with the SOC 2 question answered in writing by Wed 02-10. Serves: Paying teams OKR; pipeline.csv dates.
3. **1.0 scope settled.** Done looks like: SQLite decision written and sent to Dana by Mon 10:00; Dana confirms the sprint plan by Tue; MySQL lock estimator test passing by Fri. Serves: Release 1.0 OKR.

## 4. Calendar blocks per outcome
| Outcome | Protected block | Trade |
|---|---|---|
| 1 | Mon 11:00 to 13:00 board pack finish (move the existing Board pack working session from Wed 02-10 10:00 to 12:00 to Mon, because circulation is Monday); Wed 10:00 to 12:00 then becomes free for prep of the answers | moves a self-organised session; no external meeting touched |
| 2 | Mon 08:00 to 08:45 order form and proposal; Tue 11:00 to 12:00 prep for the security call (frees by declining the vendor demo); Thu 10:00 to 11:00 follow-up | declines the error tracker vendor demo |
| 3 | Mon 09:30 to 10:00 decision with Dana (between standup and kickoff) | none |

No fixed external meeting (kickoff, security call, board meeting, podcast) is moved.

## 5. Monday morning prep list
| Time | Task | Estimate |
|---|---|---|
| 08:00 | Check what was sent over the weekend; send Northwind order form | 15 min |
| 08:15 | Send Brightline proposal if not sent | 20 min |
| 08:30 | Reply to Alex with a date | 10 min |
| 08:45 | Open board pack draft, update January numbers | 15 min |
| 09:30 | SQLite decision to Dana | 10 min |
| 10:00 | Northwind kickoff (fixed) | n/a |
| 11:00 | Board pack finish and send | 120 min |

## 6. Risks
Most likely derail: Monday is overloaded (order form, proposal, decision, board pack, kickoff) and the board pack slips past circulation. Early signal: board pack not started by 11:00 Monday. Second risk: last week's items turn out to be unsent, adding load; signal: found at 08:00 Monday.

## 7. Team kickoff note (79 words)
Team, three outcomes this week: (1) board pack out Monday and the board meeting on Friday ends with decisions on financing, the hire and 1.0 scope; (2) Northwind pilot kicks off Monday and the Brightline security review call goes well on Tuesday; (3) 1.0 scope is settled Monday so Dana can plan the sprint. Help needed: Dana, 30 minutes with Raj on the MySQL example. Raj, flag anything in the examples repo that blocks the pilot. Standups as usual.

## 8. Friday review questions
1. Board: did each of the three decisions get a recorded answer?
2. Revenue: is the Northwind order form signed and did the security call end with next steps?
3. 1.0: is the SQLite decision in the sprint plan and is the MySQL estimator test passing?

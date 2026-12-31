# Example run: QBR Prep

A recorded run of `/chief-qbr-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Prep the QBR for Northwind Data. Aim: expand from 12 seats to all four squads.

## The result

# QBR prep: Northwind Data, Nov 2026 to Jan 2027 (based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional clients.

## 1. Goal and desired decision
Goal: show that Lattice Cloud moved Northwind toward both of their goals and earn the right to extend it. Decision wanted by the end of the meeting: agree the scope of the shadow run pilot and a date to scope an expansion from 12 seats to all four squads.

## 2. Scorecard (Nov baseline vs Jan, from northwind-account.md)
| Client goal | Metric | Baseline (Nov) | Now (Jan) | Change | Status |
|---|---|---|---|---|---|
| "No more table locks that cause outages" | Incidents from schema changes | 1 | 0 | -1 | on track (one month of zero) |
| "Cut schema review from days to hours" | Average review hours | 52 | 30 | -22 hours = -42.31% (22 / 52) | improving, not yet "hours" |
| Supporting | Migrations applied | 31 | 48 | +17 = +54.84% | up |
| Supporting | Applied share of planned | 81.58% (31/38) | 94.12% (48/51) | +12.54 points | up |
| Supporting | Logins (30 days) | 190 | 260 | +70 = +36.84% | up |
| Supporting | Rollbacks triggered | 2 | 3 | +1 | weak, cause not known |

## 3. Wins and issues
Wins (evidence in client terms):
1. Review time fell from 52 to 30 hours (-42.31%) after the approvals workflow went live for all four squads on 2027-01-08.
2. No schema-caused incident in January, versus 1 in November and 1 in December.
3. Migrations applied rose from 31 to 48 a month (+54.84%): the squads are using it for more of their work.
Issues (shown on a slide):
1. 2027-01-14 staging rollback failed and left one migration half applied for 3 hours. Cause: default timeout too low. Fix: configurable timeout shipped 2027-01-26.
2. A support ticket on 2027-01-14 took 2 days because of a docs gap on MySQL settings. Cause: missing docs. Fix: not stated in the data; founder to confirm the docs fix before the QBR.
Weak result named honestly: rollbacks rose from 2 to 3 and we do not yet know why.

## 4. Usage and support
Usage: logins 190, 210, 260 (Nov, Dec, Jan). Support: January only, 3 tickets, average first reply 5 hours. Nov and Dec ticket and reply data were not provided, so there is no support trend; do not claim one.

## 5. Roadmap (statuses confirmed by the founder in the sample)
| Item | Maps to client need | Commitment label |
|---|---|---|
| MySQL lock estimator hardening | Tom: "I need the MySQL lock estimates to be right" | committed (February) |
| Shadow run in Lattice 1.0 | Priya: "exactly what we asked for" | planned (about six weeks; no date promised) |

SQLite support is exploring but maps to no stated Northwind need, so it is left out.

## 6. Asks
Client could do: (1) provide a staging database copy and a named security reviewer; (2) set a numeric target for "hours" so we can measure goal 2. Commercial proposal (consistent with expand): scope the remaining squads. Seat count for the other squads was not provided; illustration at list price: each extra 10 seats = 10 x 40 x 12 = 4,800 USD per year. No discount is authorised; founder decides.

## 7. Slide outline (9 slides)
1. Title and goal of the session. Message: two outcomes you asked for, and where we stand.
2. Scorecard. Message: review time -42.31%, incidents 1 to 0.
3. Wins. Message: approvals adopted by four squads, 31 to 48 migrations applied.
4. Usage and support. Message: logins +36.84%; support first reply 5h in January (no trend data).
5. Issues. Message: 2027-01-14 staging rollback and the slow MySQL ticket, with cause and fix; rollbacks 2 to 3 unexplained.
6. Roadmap. Message: MySQL hardening committed, shadow run planned, labels as above.
7. Shadow run pilot. Message: success criteria (three migrations in shadow mode on staging, lock estimates within 20 percent of actual; review 2027-03-01).
8. Asks. Message: staging copy, security reviewer, numeric target for "hours".
9. Proposal and decision. Message: scope expansion to four squads; decision date.

## 8. Talk track
Open with the two goals in Priya's words. Lead with the scorecard, then say plainly that goal 2 is not done. Take issues before roadmap. Close with the decision. Do not quote satisfaction scores: none were provided.

## 9. Five hard questions and draft answers
1. "Why did a rollback fail on staging?" The default timeout was too low; it is now configurable (shipped 2027-01-26). We have not yet explained the 3 rollbacks in January.
2. "Can you promise the shadow run by a date?" It is planned, about six weeks out. We will not promise a date today; we will confirm one by [date the founder sets].
3. "Tom says Flyway is everywhere. Why change?" We are not asking you to remove it today. I will not compare features of other tools from memory; let us test on your staging copy against your own success criteria.
4. "What will expansion cost?" List price is 40 USD per seat per month, so cost is seats x 40 x 12 per year. Any discount is for the founder to set after scoping.
5. "Do you have a security attestation for our questionnaire?" Not provided in the facts available to me: answer only from what the founder confirms. Tom owns the questionnaire; ask for it now.

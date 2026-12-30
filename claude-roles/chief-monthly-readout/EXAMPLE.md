# Example run: Monthly Readout

A recorded run of `/chief-monthly-readout` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the January monthly report for Northwind Data. Priya Raman is the contact. Tone: professional and plain.

## The result

# Monthly readout: Northwind Data, January 2027 (based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional clients.

Prepared for: Priya Raman, Head of Platform. Contract: Lattice Cloud, 12 seats, 480 USD per month, renewal 2027-05-01.

## Headline
Schema review time fell from 41 to 30 hours on average (-26.83%) in January and no schema change caused an incident, compared with one incident in each of November and December. Review time is still above the "hours not days" outcome you asked for, so that goal is not yet met.

## Goals and scope
In Priya's words: (1) "No more table locks that cause outages." (2) "Cut the time our squads spend on schema review from days to hours." Scope: Lattice Cloud for four platform squads with approvals, audit log and lock estimation.

## Results table
| Metric | Dec | Jan | Change | Target | Status |
|---|---|---|---|---|---|
| Incidents from schema changes | 1 | 0 | -1 | 0 (from goal 1) | on track |
| Average review hours | 41 | 30 | -11 hours = -26.83% (11 / 41) | not provided | improving, "hours" not yet defined |
| Migrations planned | 44 | 51 | +7 = +15.91% | n/a | up |
| Migrations applied | 40 | 48 | +8 = +20.00% | n/a | up |
| Applied as share of planned | 90.91% (40/44) | 94.12% (48/51) | +3.21 points | n/a | up |
| Rollbacks triggered | 3 | 3 | 0 | n/a | flat |
| Logins (30 days) | 210 | 260 | +50 = +23.81% | n/a | up |

Since November, review hours fell from 52 to 30 (-42.31%) and incidents from 1 to 0.

## Delivered
- Goal 1 (no lock outages): Postgres lock estimator upgrade shipped 2027-01-26. Effect not yet measurable (no production lock incident in January, but one month of data).
- Goal 2 (faster review): approvals workflow enabled for all four squads on 2027-01-08; average review hours then fell from 41 to 30. The link is plausible; cause is not proven.
- Compliance side: audit log export set up on 2027-01-19. Effect not yet measurable.

## What did not go well
- Staging incident on 2027-01-14: a failed rollback left one migration half applied for 3 hours. Cause: the default timeout was too low. Fix: a configurable timeout shipped 2027-01-26.
- Support: 3 tickets, average first reply 5 hours, but one ticket (2027-01-14) took 2 days to resolve because of a docs gap on MySQL settings. Fix: not stated in the source data, so the founder must confirm the docs fix and date before sending.
- Rollbacks stayed at 3 and we do not yet have their causes by migration.

## Next month (February)
Priorities: (1) shadow run pilot on staging, starting the week of 2027-02-08; (2) MySQL lock estimator hardening; (3) adopt the rewritten quickstart for new users.
Needed from Northwind: a staging database copy; a named security reviewer; a decision on pilot scope (MySQL only or also PostgreSQL).
Decisions: pilot scope and success criteria (the review is set for 2027-03-01).

## Cover email (under 100 words)
Subject: Northwind January readout
Hi Priya, attached is the January readout. Highlights: review time fell from 41 to 30 hours and there were no schema-caused incidents. I also describe the 14 January staging rollback incident, its cause and the fix. For February we need a staging database copy, a security reviewer and your call on pilot scope. Could we spend 15 minutes on that this week? Thanks, [founder]

Talking point for the call: "Review time is down 27 percent, but the goal is hours, not days. What would 'hours' mean for your squads, so we can set a number?"

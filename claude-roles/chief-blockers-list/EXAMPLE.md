# Example run: Blockers List

A recorded run of `/chief-blockers-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What is blocking us? List the blockers and what I need to unblock this week. It is Friday 2027-02-05.

## The result

# Blockers list, 2027-02-05 (Lattice, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or chat account was opened. All data is FICTIONAL sample data for Lattice.

Ages are in calendar days and working days from first seen to today (Friday 2027-02-05). Standup days are mapped to Mon 02-01 to Thu 02-04.

## Yours to clear (founder)
1. SQLite beta decision for 1.0 (Dana). 2. Northwind order form (customer waiting). 3. Brightline proposal (due Thu 02-04). 4. January metrics for Sam. 5. Missing December receipts. 6. Candidate update (Alex).

## Ranked table
| # | Blocker (dependency) | First seen | Age | Quote | Impact and reason | Unblocker | Move |
|---|---|---|---|---|---|---|---|
| 1 | Brightline proposal (customer deadline) | 2027-02-01 | 4 days (4 working) | "need a proposal by Thursday or it slips to Q3" (inbox 6) | high: 17,280 USD deal (pipeline.csv) and the Paying teams KR; the Thursday deadline has passed | founder | send proposal, then book security review |
| 2 | Northwind order form (customer reply) | 2027-02-01 | 4 days (4 working) | "Can you confirm 600 USD and send the order form?" (inbox 1) | high: pilot starts next week; pipeline next step was due 2027-02-02 | founder | send order form, confirm scope |
| 3 | SQLite beta cut decision (decision) | 2027-02-01 | 4 days (4 working) | "Need your call today so I can plan the sprint." (inbox 7) | high: Release 1.0 KR (0.6) and 1.0 is six weeks out; sprint planning waits | founder | decide and tell Dana |
| 4 | January metrics for the investor (request) | 2027-02-01 | 4 days (4 working) | "Can you share January metrics before we talk?" (inbox 3) | medium: board wants activation numbers; trust, not revenue | founder | send monthly update |
| 5 | 9 December receipts (documents) | 2027-02-01 | 4 days (4 working) | "9 receipts from December are still missing, needed for filing." (inbox 9) | medium: filing risk; no goal affected directly | founder | send receipts |
| 6 | Candidate waiting for update (reply) | 2027-02-01 | 4 days (4 working) | "Any update? It has been two weeks since my last interview." (inbox 12) | medium: Hire staff engineer KR at 0 of 1; candidate may leave | founder | reply with a date |
| 7 | MySQL example (review/help) | Thu 2027-02-04 | 1 day (1 working) | "stuck on MySQL example, asked Dana, no reply yet" (standup Thu) | low to medium: examples repo cleanup, 3 of 8 fixed; delay in days not supported by data | Dana | ask Dana to pair |
| 8 (possible) | MySQL lock estimator test failing (review) | Thu 2027-02-04 | 1 day | "MySQL lock estimator failing on one test" (standup Thu) | possible blocker for the shadow run KR; the notes do not say it blocks merge | Dana | ask the question |
| 9 (possible) | Customer unhappy about support (reply) | 2027-02-01 | 4 days | "Support took 6 days to answer our last ticket. Renewal is Feb 28." (inbox 10) | possible: renewal risk; not a blocker to a goal, listed for visibility | founder | reply |

Cleared with evidence: Dana's test database credentials. First seen Mon 02-01 ("Blocked on test database credentials"), still waiting Tue, cleared Wed 02-03 ("credentials arrived"): 2 days.
Not listed: Raj's quickstart (done Tue), newsletters, recruiter spam, dinner invitation: no dependency.

## Draft messages (all under 60 words, script-checked)
1. Brightline (Lee): Hi Lee, the proposal is on its way today, and I am sorry it was late. Could we book 30 minutes with your security team for the review call this week? [Send only after the proposal is ready]
2. Northwind (Priya): Hi Priya, confirming the 600 USD shadow run pilot. Order form attached for signature. One question: MySQL only, or PostgreSQL too? We start the week of 2027-02-08. Thanks for your patience, [founder]
3. Dana (SQLite): Dana, decision on SQLite beta for 1.0: [cut / keep, founder to fill]. Reason in one line: [reason]. Please plan the sprint on that basis today. Sorry this took until Monday; ask me if anything blocks you.
4. Sam: Hi Sam, January numbers are in the attached update: revenue 15,100 USD, cash 235,100 USD, runway about 3.3 months. Happy to walk through it before the board meeting on 2027-02-12. [founder]
5. Accountant: Hi, I will send the 9 missing December receipts by [date, founder to set]. Could you confirm the exact list and the filing deadline so I can prioritise? Thank you.
6. Alex: Hi Alex, thank you for your patience. We will give you a decision or a clear timeline by [date, founder to set]. Apologies for the delay since your last interview two weeks ago.
7. Dana for Raj: Dana, Raj is stuck on the MySQL example in the examples repo and asked you Thursday. Could you give him 30 minutes of pairing early next week, or tell him who else can help?
8. Dana (test): Dana, is the one failing MySQL lock estimator test blocking the diff view merge? If yes, tell me what you need from me and by when.
9. Customer at risk (Jo): "Hi Jo, I am sorry about the six day wait. I would like to understand what went wrong and fix it before your renewal. Could we speak this week?"

## Escalation status
Rule: older than 3 working days moves to the founder; over 5 goes to a decision at the next sync.
- Crossed the 3 working day line (4 working days old): blockers 1 to 6 and 9. All are already founder-owned, so the escalation is the "Yours to clear" list itself.
- Over 5 working days: none yet. Blockers 1 to 3, if still open, pass 5 working days on Tuesday 2027-02-09 and then go to a decision at the next sync.
- Under the line: 7 and 8 (1 day), Dana owns them.

# Example run: Inbox Triage

A recorded run of `/chief-inbox-triage` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> 15): "Triage my inbox before lunch. I only have about 45 minutes. Never let Northwind, Brightline or the board wait.

## The result

# Inbox triage, 2027-02-01

Based on the FICTIONAL inbox.md export (snippets only; I did not see message bodies and I did not open any mailbox). Money figures come from pipeline.csv and clients.csv where a sender matches by company name (inferred match).

## Counts
12 messages in the export, 12 in this report. Buckets: Reply today 5, Reply this week 3, Schedule 2, Delegate 0, Waiting 0, Archive or unsubscribe 2. 5+3+2+0+0+2 = 12.

## Look at these first (pointers; each message also sits in one bucket below)
- Id 10, jo@oldcustomer.example, churn: "We are thinking of cancelling" and "Support took 6 days to answer our last ticket. Renewal is Feb 28." Jo is not in clients.csv, so the account value is unknown.
- Id 6, lee@brightline.example: "need a proposal by Thursday or it slips to Q3." Pipeline shows 17,280 USD.
- Id 12, alex@candidate.example: "It has been two weeks since my last interview." A candidate going quiet is a risk.
- Id 3, sam@harborventures.example: "Board wants numbers on activation." Meeting is Tuesday 11:00 per calendar.csv.
- Id 9, accountant: "9 receipts from December are still missing, needed for filing." No filing date, snippet only.
- Id 2, cloudhost: "due Feb 4." Missed payment risk is small but dated.

## Reply today (ordered by money at risk, then relationship risk, then deadline; 45 minutes available)
| # | Id | From | Reason | Minutes |
|---|---|---|---|---|
| 1 | 6 | Lee, Brightline | 17,280 USD deal; Thursday deadline | 10 |
| 2 | 1 | Priya, Northwind | 600 USD pilot, 480 USD MRR customer; she wants to start next week; confirm 600 and send order form | 8 |
| 3 | 10 | Jo, old customer | churn language, 6 day support reply, renewal Feb 28, value unknown | 15 |
| 4 | 3 | Sam, Harbor | investor, wants activation numbers before Tuesday; reply with when | 5 |
| 5 | 7 | Dana, team | "Need your call today" on SQLite beta in 1.0; blocks her sprint | 5 |

Total 43 minutes, under 45. Cut line is after item 5. Below the line: Alex (5 minutes) moved to Reply this week. Risk: Alex has waited two weeks and may take another offer; send a one-line holding reply if minutes free up.

## Delegate
None. No delegates were provided.

## Schedule
- Id 2, cloudhost invoice 4471, 812 USD, "due Feb 4": 5 minutes on Wednesday to pay.
- Id 9, accountant: block 60 minutes Thursday before the 15:00 finance review to gather 9 receipts (estimate).

## Waiting
None in this export.

## Reply this week
- Id 12, Alex, staff engineer candidate: status update (sensitive, see risk above).
- Id 8, bigconf, speaker slots: "Submit a talk by Feb 20"; decline or submit, 5 minutes, before Feb 20.
- Id 11, friend, "Dinner Friday?": personal, 1 minute.

## Archive and unsubscribe
- Id 4, devweekly newsletter: unsubscribe (newsletter, no deadline).
- Id 5, talentco recruiter: archive, cold agency (no existing relationship in the files).

## Bulk action suggestions
- Unsubscribe from newsletter@devweekly.example and recruiter@talentco.example.
- Filter: label anything from @northwind.example, @brightline.example and @harborventures.example "VIP" so it skips the inbox.
- Templates worth saving: (1) "order form and pricing confirmation" for design partners, (2) a polite conference decline, (3) an investor "numbers will arrive by <date>" holding reply.

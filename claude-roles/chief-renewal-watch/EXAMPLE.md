# Example run: Renewal Watch

A recorded run of `/chief-renewal-watch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What renews soon? Build the renewal watchlist and tell me when to start each conversation. Today is 2027-02-01.

## The result

# Renewal watch, 2027-02-01 (next 180 days to 2027-07-31, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional clients.

Brightline Payments is a prospect (no renewal date) and is excluded. Notice periods and auto-renew terms were not provided: "terms not provided", please check the contracts. Default start date = renewal date minus 60 days (default, because notice is missing).

## 1. Renewal table
| Account | Renewal | Days left | MRR | Annual value (MRR x 12) | Risk | Reason | Start date (renewal - 60, default) |
|---|---|---|---|---|---|---|---|
| Marlow Retail | 2027-02-28 | 27 | 600 | 7,200 | high | logins -60% (150 to 60), first reply 52h, champion quiet | 2026-12-30 (already passed, start now) |
| Orchard Logistics | 2027-03-15 | 42 | 1,000 | 12,000 | high | champion left company, logins -52.5% (400 to 190), first reply 41h | 2027-01-14 (already passed, start now) |
| Northwind Data | 2027-05-01 | 89 | 480 | 5,760 | low | logins +23.8%, reply 5h, champion active, exec contact 2027-01-10 | 2027-03-02 |
| Kestrel Health | 2027-06-30 | 149 | 320 | 3,840 | low | logins +16.7%, reply 3h, champion active | 2027-05-01 |

Sorted by renewal date. Annual total 7,200 + 12,000 + 5,760 + 3,840 = 28,800.

Risk rules: high if logins fell over 30%, or the champion left, or first reply is over 24h. Medium if logins fell 10 to 30%, the champion is quiet with none of the high triggers, or no exec contact for over 60 days. Otherwise low.

## 2. Plans
- **Marlow Retail** (renewal 2027-02-28): founder calls the quiet champion by 2027-02-04 and brings a plan for the slow support replies; value proof: reply-time commitment, since no usage proof is strong; ask: renew as is, no expansion yet. Note INV-105 (600) is overdue.
- **Orchard Logistics** (2027-03-15): founder contacts an exec sponsor (name not in the data; ask who it is) by 2027-02-08; bring a support fix and the audit-log scope; ask: renew, then expand. Note INV-103 (3,600) is overdue.
- **Northwind Data** (2027-05-01): start 2027-03-02; value proof: shadow run pilot results (review meeting 2027-03-01 per call notes); ask: renew and expand to more squads.
- **Kestrel Health** (2027-06-30): start 2027-05-01; value proof: usage growth; ask: renew, then multi-year if the security review closes. The Kestrel team pilot (960) is in the pipeline with a follow-up on security review that was due 2027-01-25.

## 3. Blockers and mitigations (high risk)
- Marlow blocker: slow support, 52h first reply and 7 tickets in 30 days. Mitigation this week: founder reads the 7 tickets, replies personally to the oldest, and sets a 24h reply target.
- Orchard blocker: no champion since the contact left, and no exec contact since 2026-10-02. Mitigation this week: ask the original signer or account owner who now owns the tool, and request a 30 minute call by 2027-02-08.

## 4. Revenue by month and at risk
| Month | Renewing MRR | Annual value |
|---|---|---|
| 2027-02 | 600 | 7,200 |
| 2027-03 | 1,000 | 12,000 |
| 2027-05 | 480 | 5,760 |
| 2027-06 | 320 | 3,840 |

Revenue at risk = sum of the high-risk accounts listed = 7,200 + 12,000 = 19,200 annual (1,600 MRR). This is exposure, shown as a range of 0 to 19,200, not a forecast of loss.

## 5. 30-day actions (to 2027-03-03)
1. 2027-02-04: call Marlow Retail champion.
2. 2027-02-08: reach an Orchard exec sponsor; reply to all open Marlow and Orchard tickets within 24h.
3. 2027-02-14: check contract notice terms for all four accounts and update the start dates.
4. 2027-02-21: second touch Marlow, agree a renewal conversation date before 2027-02-28.
5. 2027-03-01: Northwind pilot review meeting.
6. 2027-03-02: begin the Northwind renewal conversation.

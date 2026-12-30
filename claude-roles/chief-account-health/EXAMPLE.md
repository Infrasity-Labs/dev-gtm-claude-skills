# Example run: Account Health

A recorded run of `/chief-account-health` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which clients are at risk? Score our accounts. Today is 2027-02-01.

## The result

# Account health, 2027-02-01 (Lattice Cloud, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or product account was opened. All data is FICTIONAL sample data for Lattice and its fictional clients.

## 1. Method and weights
Columns used: seats, mrr_usd, renewal_date, tickets_30d, avg_first_reply_hours, logins_30d_prev, logins_30d_now, champion_status, last_exec_contact. Missing columns: product events, survey scores, contract notice terms. Brightline Payments is a prospect (0 seats, 0 MRR) and is excluded from scoring.
Scores are heuristics, not predictions. Bands: healthy 75 and above, watch 50 to 74, at risk below 50.
| Factor (max points) | Rule |
|---|---|
| Usage trend (30) | logins change: +10% or more = 30; -10% to under +10% = 22; -30% to under -10% = 10; below -30% = 0 |
| Support (20) | first reply: up to 24h = 10, over 24 to 48h = 5, over 48h = 0; plus tickets: up to 3 = 10, 4 to 6 = 5, 7 or more = 0 |
| Champion (20) | active = 20, quiet = 8, left company = 0 |
| Exec contact (15) | days since last exec contact (today 2027-02-01): up to 30 = 15, 31 to 60 = 10, 61 to 90 = 5, over 90 = 0 |
| Renewal readiness (15) | days to renewal: over 120 = 15, 61 to 120 = 10, 60 or fewer = 5; minus 5 (floor 0) if the champion is not active |

## 2. Scored table
| Account | Usage (30) | Support (20) | Champion (20) | Exec (15) | Renewal (15) | Score | Band |
|---|---|---|---|---|---|---|---|
| Kestrel Health | 30 (60 to 70, +16.7%) | 20 (3h reply 10 + 1 ticket 10) | 20 (active) | 15 (12 days) | 15 (149 days) | 100 | healthy |
| Northwind Data | 30 (210 to 260, +23.8%) | 20 (5h 10 + 3 tickets 10) | 20 (active) | 15 (22 days) | 10 (89 days) | 95 | healthy |
| Marlow Retail | 0 (150 to 60, -60.0%) | 0 (52h 0 + 7 tickets 0) | 8 (quiet) | 5 (78 days) | 0 (27 days = 5, minus 5) | 13 | at risk |
| Orchard Logistics | 0 (400 to 190, -52.5%) | 5 (41h 5 + 9 tickets 0) | 0 (left company) | 0 (122 days) | 0 (42 days = 5, minus 5) | 5 | at risk |

Sums: Kestrel 30+20+20+15+15 = 100; Northwind 30+20+20+15+10 = 95; Marlow 0+0+8+5+0 = 13; Orchard 0+5+0+0+0 = 5. No account lands in the watch band. A score of 100 does not mean zero risk: only one ticket and a few months of data.

## 3. At-risk ranking and dollars at risk
Priority = MRR x (180 - days to renewal) / 180, so closer and larger renewals rank higher.
| Rank | Account | MRR | Annual value (MRR x 12) | Renewal | Priority |
|---|---|---|---|---|---|
| 1 | Orchard Logistics | 1,000 | 12,000 | 2027-03-15 (42 days) | 1,000 x 138/180 = 766.67 |
| 2 | Marlow Retail | 600 | 7,200 | 2027-02-28 (27 days) | 600 x 153/180 = 510.00 |

Dollars at risk: 1,600 MRR, 19,200 annual value, which is 66.67% of the 2,400 MRR across scored accounts (480 + 1,000 + 320 + 600).

## 4. Action plan (non-healthy accounts)
**Orchard Logistics (score 5)**
- Diagnosis: the champion left company, last exec contact 2026-10-02 (122 days ago), logins fell 52.5% (400 to 190), 9 tickets with 41h average first reply.
- Action: founder calls the VP-level sponsor, if one is known, to re-map the champion; bring a support fix plan before any commercial talk. No discount as first move.
- Owner: founder. Date: by 2027-02-08. Also: invoice INV-103 (3,600 USD) is 48 days overdue (invoices.csv); handle in the same conversation.
**Marlow Retail (score 13)**
- Diagnosis: champion is quiet, logins fell 60.0% (150 to 60), 7 tickets with 52h average first reply, last exec contact 2026-11-15 (78 days), and invoice INV-105 (600 USD) is 93 days overdue.
- Action: exec call within 7 days to ask what is wrong; acknowledge the 52h response times first and agree a reply-time commitment. Owner: founder. Date: by 2027-02-04 (call), support audit of the 7 tickets by 2027-02-08.

## 5. Data gaps
Contract notice periods and auto-renew terms; ticket content and severity; product events beyond login counts; survey or NPS scores; who the exec sponsors are at each client; whether Orchard's 3,600 invoice is linked to the audit log add-on deal in pipeline.csv. Nothing was estimated for these.

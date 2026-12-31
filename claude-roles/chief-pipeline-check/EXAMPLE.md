# Example run: Pipeline Check

A recorded run of `/chief-pipeline-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Check my pipeline. Which deals are stuck and what will we really close? Today is 2027-02-01.

## The result

# Pipeline check, 2027-02-01 (Lattice Cloud, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or any account was opened. All data is FICTIONAL sample data for Lattice and its fictional buyers.

## 1. Summary
5 deals, total value 24,240 USD (600 + 17,280 + 3,600 + 960 + 1,800). Columns present: deal, company, stage, value_usd, next_step, next_step_date, last_activity, owner, close_target. No missing values in the file ("none" is used for absent next steps).

## 2. Hygiene flags (today 2027-02-01)
| Deal | Flag | Date evidence |
|---|---|---|
| Orchard Logistics, Audit log add-on | no next step | next_step = none |
| Orchard Logistics | last activity too old | 2026-12-20, 43 days ago |
| Orchard Logistics | close target in the past | 2027-01-31, 1 day ago |
| Marlow Retail, Seat expansion | no next step | next_step = none |
| Marlow Retail | last activity too old | 2026-11-15, 78 days ago |
| Marlow Retail | close target in the past | 2027-01-15, 17 days ago |
| Kestrel Health, Team pilot | next step date in the past | 2027-01-25, 7 days ago |
| Kestrel Health | near-stalled | last activity 2027-01-20, 12 days ago (under the 14 day line) |
| Northwind Data, Brightline Payments | clean | last activity 0 and 4 days ago; next steps dated 2027-02-02 and 2027-02-04 |

## 3. Deal table
| Deal | Stage | Value | Days since activity | Next step age/date | Stalled (over 14 days) |
|---|---|---|---|---|---|
| Shadow run pilot, Northwind | Verbal yes | 600 | 0 | due 2027-02-02 (tomorrow) | no |
| Platform rollout, Brightline | Proposal due | 17,280 | 4 | due 2027-02-04 | no |
| Audit log add-on, Orchard | Negotiation | 3,600 | 43 | none | yes |
| Team pilot, Kestrel | Demo done | 960 | 12 | overdue 7 days | no |
| Seat expansion, Marlow | Stalled | 1,800 | 78 | none | yes |

## 4. Forecast (weights are assumptions, not data)
Weights proposed by the skill and extended by me: Verbal yes 70% (low 50, high 90), Proposal 40% (25 to 55), Demo done 25% (15 to 35), Negotiation 50% normally, but a deal stalled over 14 days takes the stalled weight: 5% (0 to 10). Stalled deals: Orchard, Marlow.
| Deal | Value | Low | Mid | High |
|---|---|---|---|---|
| Northwind | 600 | 300 | 420 | 540 |
| Brightline | 17,280 | 4,320 | 6,912 | 9,504 |
| Orchard (stalled weight) | 3,600 | 0 | 180 | 360 |
| Kestrel | 960 | 144 | 240 | 336 |
| Marlow (stalled weight) | 1,800 | 0 | 90 | 180 |
| Total | 24,240 | 4,764 | 7,842 | 10,920 |

Read this as weighted value under stated assumptions, not expected revenue. These are one-off deal values; the file does not say whether they are annual or total contract values.

## 5. Forecast quality
- Concentration: the largest deal (Brightline, 17,280) is 71.29% of total value (17,280 / 24,240). Without it the pipeline is 6,960 and the mid weighted value is 930.
- Past close date: 2 deals (Orchard, Marlow), 5,400 USD together.
- Coverage vs revenue target: not computed, no revenue target was provided.

## 6. Next move per deal
| Deal | Move | Owner | Date |
|---|---|---|---|
| Northwind | Send the 600 USD order form and confirm pilot scope (MySQL or also PostgreSQL) | founder | 2027-02-02 |
| Brightline | Send the proposal (buyer says it slips to Q3 if it is not received by Thursday 2027-02-04) | founder | 2027-02-04 |
| Kestrel | Re-open the security review follow-up with a dated ask | founder | 2027-02-03 |
| Orchard | Revival message, not a close-lost yet: ask who the new owner is, as the champion left; one last try | founder | 2027-02-05 |
| Marlow | Close-lost recommendation for the expansion: 78 days quiet; protect the renewal (2027-02-28) in a separate conversation | founder | 2027-02-05 |

Revival message for Orchard: "Hi, I am following up on the audit log add-on we discussed in December. Who owns this now at Orchard? If it is no longer a priority, tell me and I will close it on our side. Could we speak for 15 minutes this week?"
If Orchard does not reply by 2027-02-19, close it lost.

## 7. Three questions for the founder
1. If Brightline slips to Q3, what in this pipeline is real? (mid weighted value without it: 930)
2. Is Orchard's 3,600 add-on the same money as the overdue invoice INV-103 (3,600)? If so, the deal and the invoice need one conversation.
3. Do you want to keep Marlow as an open deal, or free attention for the renewal?

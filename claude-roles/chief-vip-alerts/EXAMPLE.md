# Example run: VIP Alerts

A recorded run of `/chief-vip-alerts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set up VIP rules for me and tell me what from my important people I might have missed in this inbox. I use a generic mail client, I will apply rules myself.

## The result

# VIP alerts, 2027-02-01

Nothing is monitored. This report works on the FICTIONAL inbox.md export and the pipeline and clients lists only. I did not open a mailbox, calendar or CRM. Domain-to-company matches are inferred by name; please confirm them.

## VIP table
| Person or domain | Tier | Why | Source |
|---|---|---|---|
| harborventures.example (Sam) | 1 | investor; asks for numbers for the board | inbox id 3; calendar.csv lists "Investor catch-up: Harbor Ventures" |
| oldcustomer.example (Jo) | 1 | customer threatening to cancel; renewal Feb 28 | inbox id 10 |
| Orchard Logistics (domain unknown) | 1 | customer at risk: champion left company, logins 400 to 190, 9 tickets, 41 hour first reply | clients.csv |
| northwind.example (Priya) | 2 | live deal at verbal yes plus a 12 seat customer (inferred match to Northwind Data) | pipeline.csv, clients.csv |
| brightline.example (Lee) | 2 | live deal, proposal due, 17,280 USD (inferred match to Brightline Payments) | pipeline.csv |
| candidate.example (Alex) | 2 | candidate in process, two weeks quiet | inbox id 12 |
| Kestrel Health (domain unknown) | 3 | small healthy customer; no inbox mail | clients.csv |
| lattice-sample.example (Dana) | 3 | team member whose decision blocks a sprint | inbox id 7 |
| samplefin.example (accountant) | 3 | blocks the filing | inbox id 9 |

## Urgent phrases
Defaults: cancel, renewal, not working, outage, security, contract, legal, deadline, by Friday, budget approval, offer, resign. I also match the pattern "by <weekday>" as the same family as "by Friday". User phrases: none given.

## Hits, ranked
| Rank | Id | Sender | Tier | Matched phrase | Quote |
|---|---|---|---|---|---|
| 1 | 10 | jo@oldcustomer.example | 1 | cancel, renewal | "We are thinking of cancelling" and "Renewal is Feb 28." |
| 2 | 3 | sam@harborventures.example | 1 | none (tier 1 alone) | "Board wants numbers on activation." |
| 3 | 6 | lee@brightline.example | 2 | budget approval, by Thursday | "We have budget approval this quarter, need a proposal by Thursday or it slips to Q3." |
| 4 | 1 | priya@northwind.example | 2 | none (tier 2 alone) | "We would like to start the pilot next week." |
| 5 | 12 | alex@candidate.example | 2 | none (tier 2 alone) | "It has been two weeks since my last interview." |
| 6 | 7 | dana@lattice-sample.example | 3 | none | "Need your call today so I can plan the sprint." |
| 7 | 9 | accountant@samplefin.example | 3 | none | "9 receipts from December are still missing, needed for filing." |

No subject-only matches were found, so no false positives had to be discarded. Messages 2, 4, 5, 8 and 11 match no VIP and no phrase; 11 is personal and is excluded because the user did not list family or friends.

Recommended response windows (suggestions): tier 1 within 4 working hours, tier 2 same working day, tier 3 within 2 working days.

## Unlisted domains (ask the user)
- harborventures.example: not in pipeline.csv or clients.csv. Is Sam the board contact? Confirm tier 1.
- oldcustomer.example: not in clients.csv. Is Jo an existing customer and what is the account value?
- candidate.example and samplefin.example: neither list holds candidates or advisers. Confirm.
- lattice-sample.example: the team domain, not in any list. Confirm tier 3.
- orchard and kestrel: listed in clients.csv but no domain given. Please supply the domains.

## Filter rules (to apply yourself; none are active)
1. From domain harborventures.example OR oldcustomer.example: label "VIP-1", star, never archive.
2. From domain northwind.example OR brightline.example OR candidate.example: label "VIP-2", keep in inbox.
3. From domain lattice-sample.example OR samplefin.example: label "VIP-3".
4. Any sender, subject or body containing: cancel, cancelling, renewal, "not working", outage, security, contract, legal, deadline, "budget approval", offer, resign: label "Urgent-phrase", and notify only if combined with a VIP label.
5. Body only for "by Thursday" style: exclude newsletters by requiring a VIP label.

## Review cadence
Review the list monthly on the first Monday. Add a person when a deal enters proposal stage, a customer opens a cancellation or support-escalation thread, a candidate reaches the final round, or a new investor or advisor writes. Remove a person 30 days after the deal or hiring process closes.

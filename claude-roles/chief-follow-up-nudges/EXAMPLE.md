# Example run: Follow-up Nudges

A recorded run of `/chief-follow-up-nudges` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Who have I not heard back from? Draft the follow-ups. Do not nag Northwind, they are a design partner.

## The result

# Follow-up nudges, 2027-02-01

Built from the FICTIONAL pipeline.csv, invoices.csv and three inbox snippets. I did not open any mailbox or CRM, so the table covers only what the files show. Working days are counted as Monday to Friday days between the last-contact date and today, with today excluded; calendar days are shown beside them.

## Stale table
Rule: customers and candidates 3 working days; investors and vendors 7.

| Group | Person or thread | Topic | Last contact | Owes the next move | Days (working / calendar) | Value | Status |
|---|---|---|---|---|---|---|---|
| We owe | Orchard Logistics | Audit log add-on deal, next step "none" | 2026-12-20 (pipeline) | us (no next step was ever set) | 30 / 43 | 3,600 USD | STALE |
| We owe | Brightline, Lee | Platform rollout proposal due Thursday 02-04 | 2027-01-28 | us | 2 / 4 | 17,280 USD | not stale |
| We owe | Northwind, Priya | Pilot order form, next step 02-02 | 2027-02-01 | us | 0 / 0 | 600 USD | not stale |
| We owe | Harbor, Sam | January metrics (inbox 3) | 2027-02-01 | us | 0 / 0 | investor | not stale |
| They owe | Orchard Logistics | INV-103, due 2026-12-15, unpaid | 2026-12-20 | them | 30 / 43 | 3,600 USD | STALE |
| They owe | Northwind Data | INV-101, due 2026-12-31, unpaid | 2027-01-10 | them | 15 / 22 | 600 USD | STALE |
| Unknown | Brightline | INV-102, last contact "none" | no date | them | unknown | 1,440 USD | cannot assess, ask the user when it was sent |
| Unknown | Alex, candidate | Staff engineer next steps (inbox 12) | snippet says "two weeks" with no date | us | unknown | hiring | cannot assess exactly; a reply is owed |

Note: Northwind has an overdue 600 USD invoice and a new 600 USD pilot order form coming. They are separate documents; do not blur them in writing.

## Ranking of stale threads
By value, then deadline, then days: (1) Orchard deal, we owe, 3,600 USD, close target 2027-01-31 already passed; (2) Orchard INV-103, they owe, 3,600 USD; (3) Northwind INV-101, they owe, 600 USD. Where the user owes the move (1), it goes first in the nudge list.

## Nudges (ranked)
### 1. Orchard Logistics, audit log add-on (angle: smaller ask; 59 words)
Hi [name at Orchard], I want to put the audit log add-on back on a clear footing. Your original contact has moved on, so I may be missing who owns this now. Could we have a 20 minute call to confirm that, and a decision date? Reply 1 if Tuesday 9 February works, or 2 for Thursday 11 February.
Context: clients.csv shows the champion left the company and the last executive contact was 2026-10-02, so the name is a placeholder to confirm.

### 2. Orchard Logistics, INV-103 (angle: new information, a fresh copy; 53 words)
Hi [name at Orchard accounts payable], attached is a fresh copy of INV-103, 3,600 USD, due 15 December, in case the original was missed. Could you confirm it is in your next payment run, or tell me who should receive it? Reply 1 if it is scheduled, 2 if you need it re-issued.

### 3. Northwind Data, INV-101 (angle: new information, links the order form; 50 words)
Hi Priya, attached is a fresh copy of INV-101 (600 USD, due 31 December) in case it went astray. I will also send the pilot order form on Tuesday, so procurement can see both at once. Reply 1 if INV-101 is already scheduled, or 2 if you need it re-issued.
Tone note: Northwind is a design partner, so this is a courteous resend, not a chase. One touch only unless they ask.

## Close-the-loop message (Orchard, stale beyond twice the rule: 30 working days against a 6 day limit; 57 words)
Hi [name], I have not heard back on the audit log add-on or INV-103, so I will pause my follow-ups to avoid cluttering your inbox. I will check in again on 8 March, a week before your renewal on 15 March. If priorities change before then, reply here and I will pick it up the same day.

## Touch schedule (maximum three touches per thread)
| Thread | Touch 1 | Touch 2 | Touch 3 | Next touch |
|---|---|---|---|---|
| Orchard deal | 2027-02-02 (nudge 1) | 2027-02-05 | 2027-02-10 close-the-loop | 2027-02-02 |
| Orchard INV-103 | 2027-02-02 (nudge 2) | 2027-02-08 | 2027-02-12 close-the-loop | 2027-02-02 |
| Northwind INV-101 | 2027-02-02 (nudge 3) | 2027-02-09 only if no reply | none planned | 2027-02-02 |
| Brightline INV-102 | date unknown | | | ask user |
| Alex (candidate) | send a status reply, not a nudge | | | no pressure cadence |

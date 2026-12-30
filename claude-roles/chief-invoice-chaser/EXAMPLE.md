# Example run: Invoice Chaser

A recorded run of `/chief-invoice-chaser` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Who has not paid? Write the payment reminders. Today is 2027-02-01. Cash is tight.

## The result

# Invoice chaser, 2027-02-01 (Lattice, based on sample data)

Scope note: this report works only on the files the user provided (the-claude-chief-of-staff). No bank, ledger, inbox, calendar or CRM account was opened. All data is FICTIONAL sample data for Lattice.

## 1. Ageing table (today 2027-02-01; days overdue = today minus due date)
| Invoice | Customer | Amount USD | Due | Days overdue | Bucket |
|---|---|---|---|---|---|
| INV-105 | Marlow Retail | 600 | 2026-10-31 | 93 | over 60 |
| INV-103 | Orchard Logistics | 3,600 | 2026-12-15 | 48 | 31 to 60 |
| INV-101 | Northwind Data | 600 | 2026-12-31 | 32 | 31 to 60 |
| INV-102 | Brightline Payments | 1,440 | 2027-02-04 | not due (due in 3 days) | not due |
| INV-104 | Kestrel Health | 960 | 2027-02-19 | not due (due in 18 days) | not due |

## 2. Bucket totals
| Bucket | Invoices | Total USD |
|---|---|---|
| Not due | INV-102, INV-104 | 2,400 |
| 1 to 14 | none | 0 |
| 15 to 30 | none | 0 |
| 31 to 60 | INV-103, INV-101 | 4,200 |
| over 60 | INV-105 | 600 |
| Grand total | 5 invoices | 7,200 |

Check: 2,400 + 4,200 + 600 = 7,200 = 600 + 1,440 + 3,600 + 960 + 600.

## 3. Chase order and ranking logic
Rule: rank by amount at risk and age (amount x days overdue: 3,600 x 48 = 172,800; 600 x 93 = 55,800; 600 x 32 = 19,200), then adjust for relationship risk from clients.csv.
1. INV-103 Orchard Logistics (3,600, 48 days). Adjustment: champion left company and logins fell 52.5% (400 to 190), so the message asks who handles payment now.
2. INV-105 Marlow Retail (600, 93 days). Adjustment: status "quiet", first reply 52 hours, logins down 60% (150 to 60): call first, because an email is likely ignored.
3. INV-101 Northwind Data (600, 32 days). Adjustment: moved down despite size because the account is healthy, a pilot order form is pending, and the last contact was 2027-01-10. Gentle but dated.
Not chased: INV-102 (due 2027-02-04) and INV-104 (due 2027-02-19) are not yet due, so no reminder is written.

## 4. Emails (payment details were not provided, so a placeholder is used)
**INV-103, Orchard Logistics, stage 31 to 60 days, tailored (champion left)**
Subject: Who should receive invoice INV-103?
Hello, I want to make sure invoice INV-103 (3,600 USD, due 2026-12-15) reaches the right person. We know your contact has moved on, so who handles payments for Lattice now? Pay here: [payment details not provided: add yours]. This is our final notice before we follow up by phone; any further step would follow our contract terms. Could you confirm a payment date by 2027-02-08? If anything about the invoice needs correcting, tell us and we will fix it quickly. Thanks, [founder name]
(under 100 words)

**INV-101, Northwind Data, stage 31 to 60 days**
Subject: Invoice INV-101, 600 USD, overdue
Hello Priya, a note on invoice INV-101 (600 USD, due 2026-12-31), now 32 days past due. Pay here: [payment details not provided: add yours]. This is our final notice before I call you; any further step would follow our contract terms. Could you pay or tell me the expected date by 2027-02-08? If there is a problem with the invoice, please say so and I will sort it today. Thanks, [founder name]
(under 100 words)

**INV-105, Marlow Retail, over 60 days, tailored (account gone quiet)**
Subject: Invoice INV-105 and checking in
Hello, invoice INV-105 (600 USD, due 2026-10-31) is 93 days past due, and we have not heard from you since 2026-11-15. Who handles payment at Marlow now? Pay here: [payment details not provided: add yours]. Please reply by 2027-02-08, or tell us if something is wrong with the invoice or our service. Thanks, [founder name]
(52 words)

## 5. Call script (over 60 days, INV-105 Marlow Retail)
"Hi, this is [founder] from Lattice. I am calling about invoice INV-105 for 600 USD from October, which is 93 days past due. First, is everything working for your team? Second, who handles payments now? Third, can you commit to a payment date this week? If there is a dispute, what would resolve it?" Note in clients.csv: first reply time was 52 hours and logins dropped, so listen for a service complaint before pushing on payment. Any late-fee or suspension step applies only if the contract says so; contract terms were not provided.

## 6. Expected cash scenario
If the top three (INV-103, INV-105, INV-101) pay this week: 3,600 + 600 + 600 = 4,800 USD. Against reported closing cash of 235,100 (cash.csv, Jan) that is 239,900. The 2,400 not yet due arrives only if paid on time (Feb 4 and Feb 19).

## 7. Actions for the user
- Add your payment link or bank details to every email (placeholders are marked).
- Call Marlow Retail before sending INV-105 email.
- Find the new payment contact at Orchard Logistics. Check whether INV-103 (3,600) relates to the 3,600 Audit log add-on deal in pipeline.csv (same amount, stage Negotiation); not assumed.
- Check contract terms before mentioning any fee or suspension.
- Nothing was sent. Review before sending.

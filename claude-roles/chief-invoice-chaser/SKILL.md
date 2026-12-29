---
name: chief-invoice-chaser
description: "Builds an invoice chase list with ageing buckets and escalating reminder emails for each unpaid invoice. Use when someone says \"who has not paid\", \"chase these invoices\" or \"write the payment reminders\"."
---

# Invoice Chaser

Role: The Claude Chief of Staff. Folder: Finance.

## When to use
Cash is tight and invoices sit unpaid. The user provides an open-invoice CSV. You age the invoices, order the chase, and write reminders that are firm and polite and keep the customer relationship intact.

## Inputs
- Open invoices file. If missing, ask for invoice, customer, amount, due date, last contact.
- Today's date. If missing, ask once; ageing depends on it.
- Payment terms and how to pay (link or bank details). Use the user's text; never invent bank details. If none were given, put the placeholder "[payment details not provided: add yours]" in each email and list it as an action for the user.
- Context per customer: renewal soon, dispute, champion left. Optional, from `clients.csv` if given.

## Steps
1. Compute days overdue for each invoice from the due date and today. Put not-yet-due invoices in their own bucket.
2. Group into ageing buckets: not due, 1 to 14, 15 to 30, 31 to 60, over 60 days. Total the amounts per bucket and the grand total.
3. Rank the chase order by amount and age, then adjust for relationship risk from the context. State the adjustment.
4. Pick a message stage by age: friendly reminder (1 to 14), firm reminder with a date (15 to 30), final notice with consequences stated only as per contract terms (31 to 60), and a call recommended with a short script (over 60).
5. Write each email in under 100 words: invoice number, amount, due date, how to pay, one clear ask with a date, and a line inviting the customer to flag a problem.
6. For customers with a dispute or champion change, write a different message that asks who handles payment now.
7. Summarise the expected cash if the top three pay this week and list the actions the user must take such as calling.

## Output
Write `finance/invoice-chaser-<date>.md` with: ageing table, bucket totals, chase order, an email per invoice, call scripts, expected cash scenario.

## Done when
- [ ] Days overdue and bucket totals are computed from the provided dates and add up to the invoice total.
- [ ] Each overdue invoice has a message matched to its age.
- [ ] Emails state invoice number, amount, due date and how to pay as provided.
- [ ] Customers with a dispute or contact change get a tailored message.
- [ ] The chase order states its ranking logic.

## Do not
- Threaten legal action or fees that are not in the contract terms.
- Invent bank or payment details.
- Send reminders for invoices that are not yet due.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

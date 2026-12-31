---
name: chief-spend-review
description: "Produces a spend review from a card or ledger export: categories, vendors, duplicates, creep, and a list of cuts with savings estimates. Use when someone says \"review our spend\", \"what can we cut\" or \"find the waste in our subscriptions\"."
---

# Spend Review

Role: The Claude Chief of Staff. Folder: Finance.

## When to use
Costs creep up as the company grows. The founder provides a transaction or vendor export and wants a short list of savings, with the business tradeoff of each.

## Inputs
- Transactions or vendor list with date, vendor, amount, category (CSV or pasted). The cost lines give categories only; ask for vendor-level data if missing.
- Which tools are essential and who uses them. If missing, ask for owners of the top ten vendors.
- Contract terms and renewal dates. Optional.
- Runway target to calibrate how hard to cut. If missing, ask once.

## Steps
1. Normalise vendor names (merge "AWS" and "Amazon Web Services") and categorise each transaction. Report any that are uncategorised. If only category totals exist, say that vendor detail was not provided, work at category level, name the owner as "to be named" and list the vendor data to request.
2. Total spend by category and by vendor, with share of total and the month-over-month change. Highlight lines growing faster than revenue.
3. Detect duplicates: same vendor billed twice in a month, overlapping tools in one category, and seats that exceed the stated users.
4. Detect creep: recurring charges that rose more than 10 percent, usage-based lines with no cap, and annual renewals in the next 60 days.
5. For each candidate cut give: monthly saving, the risk to the business, the owner to confirm and an action (cancel, downgrade, negotiate, consolidate). Savings must be computed from the data, never from vendor claims you did not read.
6. Rank cuts by saving divided by risk. Show the total saving as a range based on confidence.
7. Write the owner confirmation message for each of the top five cuts, and a calendar of renewals to act on.

## Output
Write `finance/spend-review-<date>.md` with: totals by category and vendor, growth lines, duplicates, creep, ranked cut table, total savings range, owner messages, renewal calendar.

## Done when
- [ ] Totals by category reconcile to the input total.
- [ ] Each cut has saving, risk, owner and action.
- [ ] Savings are computed from the provided data.
- [ ] Renewals within 60 days are listed.
- [ ] Vendor level detail is requested or its absence is stated.

## Do not
- Cut payroll or essential tools without flagging the tradeoff.
- Quote vendor prices from memory; verify from a page or mark not verified.
- Classify an unknown charge as waste; ask the owner.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

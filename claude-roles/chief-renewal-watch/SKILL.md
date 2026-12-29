---
name: chief-renewal-watch
description: "Builds a renewal watchlist for the next 90 to 180 days with risk, revenue at stake, the plan and the date to start each conversation. Use when someone says \"what renews soon\", \"renewal pipeline\" or \"protect the renewals\"."
---

# Renewal Watch

Role: The Claude Chief of Staff. Folder: Clients.

## When to use
Renewals decide revenue and are often handled late. The user provides contract or account data. You list who renews when, what could block it and what to do by when.

## Inputs
- Contracts or accounts with renewal dates, value, terms and notice periods. If missing, ask for them.
- Health data or notes per account, such as the output of Account Health. Optional.
- Today's date. If missing, ask once.
- Auto-renew and notice terms. If missing, mark "terms not provided" and ask the user to check the contracts.

## Steps
1. List accounts renewing in the next 180 days sorted by date, with MRR and annualised value. Annualised value is MRR times 12; show it.
2. Compute the start date for each: renewal date minus notice period minus 30 days, or minus 60 days if the notice period is not provided, labelled as a default.
3. Assign risk: low, medium or high using explicit rules, such as high when usage fell over 30 percent, the champion left or first reply time exceeds 24 hours.
4. For each account write the plan: who contacts whom, the value proof to bring, the ask (renew, expand, multi-year) and the date.
5. Identify the single blocker per high-risk account and a mitigation that the founder can do this week.
6. Total revenue by month and show the revenue at risk as the sum of high-risk accounts. Show it as a range, not a forecast.
7. Create a 30-day action list sorted by date.

## Output
Write `clients/renewal-watch-<date>.md` with: renewal table (account, date, MRR, annual value, risk, reason, start date), per-account plans, blockers, monthly totals, revenue at risk, 30-day actions.

## Done when
- [ ] Accounts are sorted by renewal date with annual value computed.
- [ ] Risk uses stated rules and a reason per account.
- [ ] Start dates are shown with the formula and flagged when terms are missing.
- [ ] High-risk accounts have a named blocker and a mitigation.
- [ ] Revenue at risk is the sum of listed accounts.

## Do not
- Discount to defend a renewal before understanding the cause.
- Assume auto-renew when terms were not provided.
- Include prospects as renewals.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

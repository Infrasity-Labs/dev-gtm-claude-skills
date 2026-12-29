---
name: chief-account-health
description: "Scores every client account for health from usage, support, engagement and contact data, and lists the actions for each at-risk account. Use when someone says \"which clients are at risk\", \"score our accounts\" or \"customer health check\"."
---

# Account Health

Role: The Claude Chief of Staff. Folder: Clients.

## When to use
The founder runs a small base of paying clients and wants early warning before renewals. They provide an account CSV. You score transparently and recommend one action per account.

## Inputs
- Client data: seats, MRR, renewal date, support tickets, response times, usage trend, champion status, last exec contact. If missing, ask for whichever columns exist.
- Today's date. If missing, ask once.
- The user's own health factors or weights. If missing, use the defaults in step 2.
- Notes on recent conversations. Optional.

## Steps
1. Load the file and list the columns used and any missing. Exclude prospects from scoring and say so.
2. Score each account 0 to 100 from five factors: usage trend (30), support experience (20), champion and relationships (20), time since last exec contact (15), time to renewal versus readiness (15). Show the points per factor and the rule for each.
3. Compute the usage trend as the change in logins between the periods, and support experience from ticket count and first reply hours against a stated threshold such as 24 hours.
4. Band accounts: healthy 75 and above, watch 50 to 74, at risk below 50. State that the bands are heuristics.
5. Rank at-risk and watch accounts by MRR times closeness of renewal. Give the dollars at risk.
6. For each non-healthy account write the diagnosis in one line with evidence, the next action, the owner and the date, such as "exec call within 7 days" or "re-map champion".
7. List data you wish you had, such as product events or survey scores, without making up values.

## Output
Write `clients/account-health-<date>.md` with: method and weights, scored table with factor points, bands, dollars at risk, action plan per account, data gaps.

## Done when
- [ ] Each account score shows points per factor and adds up.
- [ ] Prospects are excluded and noted.
- [ ] At-risk accounts are ranked with dollars at risk.
- [ ] Every non-healthy account has a diagnosis with evidence, an action, an owner and a date.
- [ ] Data gaps are listed.

## Do not
- Present the score as a prediction; it is a heuristic.
- Fill missing columns with guesses.
- Recommend discounts as the first action; start with the cause.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

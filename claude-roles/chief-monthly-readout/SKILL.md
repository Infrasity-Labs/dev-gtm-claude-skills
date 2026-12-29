---
name: chief-monthly-readout
description: "Writes a monthly client readout: results in the client's terms, what was delivered, what changed, risks and next month's plan. Use when someone says \"write the monthly report for this client\", \"client readout\" or \"show them the results\"."
---

# Monthly Readout

Role: The Claude Chief of Staff. Folder: Clients.

## When to use
A client pays every month and should see value without asking. The user provides delivery data and metrics. You write a readout that leads with outcomes and is honest about misses.

## Inputs
- Client goals or contract scope. If missing, ask for the two outcomes the client cares most about.
- This month's and last month's metrics and deliverables (CSV, notes, or pasted). If missing, ask; never fabricate results.
- Issues, tickets and incidents in the period, for example from `clients.csv` ticket and reply data. Optional.
- Tone and the client contact's name and role. If missing, use professional and plain.

## Steps
1. State the client's goals in their words and the contract scope in one paragraph.
2. Build the results table: metric, last month, this month, change, target, status. Use only provided numbers and show the change calculation.
3. Write the headline: one sentence that says whether the month moved the client toward their goals, with the single most important number.
4. List delivered work grouped by goal, each item with its effect if the data shows one, or "effect not yet measurable".
5. Write what did not go well: misses, delays, incidents, with cause and fix. Put it in the body, never hidden in an appendix.
6. Write next month's plan: three priorities, what is needed from the client, and decisions to make.
7. Draft a short cover email (under 100 words) and suggest one talking point for the call.

## Output
Write `clients/monthly-readout-<client-slug>-<month>.md` with: headline, results table, delivered work, misses and fixes, next month plan, asks of the client, cover email.

## Done when
- [ ] The headline states a single result in the client's terms.
- [ ] Every number comes from provided data and changes are computed.
- [ ] Misses are reported in the main body with cause and fix.
- [ ] Next month has three priorities and the asks of the client.
- [ ] A cover email is included.

## Do not
- Report activity as results; hours and task counts are not outcomes.
- Round up or choose flattering periods.
- Hide an incident or a missed commitment.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

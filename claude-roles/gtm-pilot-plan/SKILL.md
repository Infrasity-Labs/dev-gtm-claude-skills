---
name: gtm-pilot-plan
description: "Writes a week by week pilot execution plan for one customer: kickoff, checkpoints, success metrics, risks and the conversion meeting. Use when a founder says \"we signed a pilot, now what\", \"plan the pilot with Acme\" or \"make sure this pilot converts\"."
---

# Pilot Plan

Role: The Claude GTM Co-founder. Folder: First Customers.

## When to use
A customer has agreed to a pilot (see the pilot offer) and the founder must run it without a customer success team. The plan keeps both sides focused on the success criteria and exposes risks early. It also works for a pilot that is already running and has no written plan.

## Inputs
- The signed pilot offer or proposal, or an equivalent description: goal, scope, dates, price, success criteria. If missing, ask for goal and dates.
- Customer contacts and roles. If missing, list roles to identify in week 0.
- Technical environment of the customer. If unknown, add discovery as a week 0 task.
- Today's date. If the pilot start date is before today, the pilot is in progress (see step 3). If sources give different dates, use the signed offer, else the customer list, and state which.

## Steps
1. Restate the success criteria with a baseline for each: what the number is today, how it will be measured, who confirms it. Label each baseline customer-stated, from our data or unknown. If a baseline is unknown, make capturing it a task for the first open week.
2. Write the week 0 checklist: named owners on both sides, access and security approvals, environment ready, shared channel, kickoff scheduled, data sharing agreement for usage data. For a running pilot mark each item done, open or not in the inputs.
3. Write the weekly plan across the pilot length with dates: week 1 reaches the first real success quickly (target under one day to first run, and say how you will measure it), then each week has one goal, one deliverable, one risk to check and one customer action. For a running pilot give every elapsed week its own row stating what was intended and what the inputs show, never invented history, then plan the remaining weeks in full.
4. Set checkpoint meetings at the week 1, midpoint and final reviews with agendas, a one-page status format (done, blocked, metrics vs target, risk, decision needed) and who attends. For a running pilot replace the missed week 1 review with a reset review within 10 days.
5. List the top 8 risks (champion leaves, security review delays, scope creep, no usage, integration failure, budget freeze, wrong stakeholder, competing priority) with an early warning sign and a response for each, using facts from the inputs.
6. Define a health score from observable data (logins, runs, teammates added, issues raised, meeting attendance) with red, amber and green thresholds. Score today from the inputs and mark missing signals unknown, never green.
7. Plan the conversion: the final review agenda, the results summary template, the proposal ready at least 14 days before the end, the decision date, the signer and their approval limit, and the plan if the answer is not yet.
8. Decide the exit rules: when to extend, convert or stop and write the polite stop note.

## Output
Write `first-customers/pilot-plan-<company>-<date>.md` with success criteria and baselines, week 0 checklist, weekly plan table, checkpoint templates, risks table, health score, conversion plan, exit rules and a list of what is unknown.

## Done when
- [ ] Every success criterion has a baseline, a measure and an owner.
- [ ] The weekly plan covers every week of the pilot with a goal, deliverable, risk and customer action.
- [ ] There are 8 risks each with an early warning sign and a response.
- [ ] The health score uses observable signals with thresholds.
- [ ] The conversion plan has dates and the exit rules are defined.

## Do not
- Start without named owners and access.
- Define success after the pilot has begun, unless it was never written down: then write it now and say so.
- Invent customer usage data or history.
- Leave the conversion conversation until the last day.

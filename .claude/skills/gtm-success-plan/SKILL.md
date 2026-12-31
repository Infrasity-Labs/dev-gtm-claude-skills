---
name: gtm-success-plan
description: "Creates a lightweight customer success plan for a founder-run account: onboarding milestones, health checks, expansion triggers and a renewal playbook. Use when a founder says \"how do I keep customers\", \"we have six paying teams, what do I do\", or \"prevent churn\"."
---

# Success Plan

Role: The Claude GTM Co-founder. Folder: First Customers.

## When to use
There are a handful of paying customers and no customer success person. The founder needs a repeatable routine that takes a few hours a week and protects renewals.

## Inputs
- Customer list with plan, start date, contract end, usage signals and contacts. If missing, ask for the list or work from the product brief and mark as a template.
- Product brief and the activation moment (for example the first successful run). If missing, assume first successful production run.
- Founder time budget per week. If missing, assume 3 hours.
- Today's date, used for all next-action dates. If the weekly active user series has no stated order, assume oldest first and say so.

## Steps
1. Define the activation moment, the habit moment (a repeated use that shows the product is embedded) and the value moment (the outcome the customer paid for). Write them as observable events with a data source for each.
2. Write the onboarding milestones with target days: kickoff, first run, first team member added, first production use, first review. For each write a trigger message and the owner.
3. Build the health score: 5 signals (usage frequency, number of active users, breadth of use, support sentiment, executive contact) with red amber green thresholds and points (green 2, amber 1, red 0). Score every customer in the input and flag the reasons. A signal that is not in the data scores amber and is marked unknown, never green and never guessed.
4. Segment customers: at risk, healthy, expansion candidates and write the next action for each customer with a date on or after today, listed by urgency (nearest contract end or at risk first).
5. Write the touchpoint calendar and add up its minutes to show it fits the time budget: a monthly 15 minute check-in for the top accounts, a quarterly business review template (value delivered, usage, roadmap, risks), a weekly review of usage data and an automated email for the rest.
6. Write the expansion triggers (new team asking, usage over limit, a new database or environment, a compliance need) and the playbook for the conversation. Name the customers that show a trigger today.
7. Write the renewal playbook with steps at 90, 75, 60, 30 and 14 days before the end date, and a table giving each customer's 90 day date. If that date has already passed, say so and start now. Add the risk path for when the champion leaves.
8. Write the churn interview template with 6 questions and how to log the reasons.

## Output
Write `first-customers/success-plan-<date>.md` with the moment definitions, milestones, health score and scored customers, segment actions, touchpoint calendar with total time, expansion and renewal playbooks and the churn template.

## Done when
- [ ] Activation, habit and value moments are defined as observable events.
- [ ] Health score has 5 signals with thresholds and every supplied customer is scored with reasons.
- [ ] Each customer has a dated next action.
- [ ] A renewal playbook starts at 90 days before the end date.
- [ ] The routine fits the stated weekly time budget.

## Do not
- Invent usage numbers for customers.
- Plan a program that needs a team to run.
- Treat silence as health.
- Skip the executive contact.

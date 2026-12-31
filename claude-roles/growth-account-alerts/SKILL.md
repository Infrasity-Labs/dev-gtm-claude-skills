---
name: growth-account-alerts
description: "Writes an account alert system for sales: trigger definitions, the Slack or email alert text, routing, thresholds and noise controls, for product-qualified accounts. Use when asked for \"account alerts\", \"notify sales when an account is hot\" or \"usage spike alerts\"."
---

# Account Alerts

Role: The Claude Head of Growth. Folder: Product-Led Sales.

## When to use
Sales or the founder misses moments when a free account shows buying behaviour. They want a small set of alerts that are clear, rare and actionable, delivered where the team already works.

## Inputs
- PQL model and signals (for example `product-led-sales/pql-scoring-*.md`). Missing: derive trigger candidates from the usage fields and mark as hypotheses.
- Delivery channel (Slack, email, CRM task). Missing: assume Slack webhook text and an email fallback.
- Sales capacity and response expectations. Missing: assume one person and a same-day response.

## Steps
1. List the candidate triggers from behaviour: a company account crosses the hot score, a second or third user from the same domain, approvals or audit features tried, a security or SSO page visit, usage doubling week over week, a first failed run on a production database, an invoice or limit event.
2. Define each trigger precisely: event, threshold, window, eligibility (company domain, not paying yet, not already in an open deal), and a dedupe rule (one alert per account per trigger per 14 days). If a trigger needs a field the data does not hold (for example the environment of a failed run, weekly history, plan limits), mark it not buildable and name the field to add.
3. Write the alert text for each: account, the facts (counts and dates), why it matters in one sentence, the suggested next action, and a link to the account view. Keep to 5 lines. Never include personal data beyond a work name and role if the user already has it.
4. Define routing: owner by account size or region, a fallback owner, quiet hours, a daily digest option for lower tier alerts.
5. Add noise controls: a cap on alerts per day, a bad fit feedback button or reaction that suppresses an account, a weekly review of alert precision (alerts that led to a conversation).
6. Write the response playbook: first reply within a stated time, what the opener says (reference their use of the tool, disclose that you are from the team, offer help not a pitch), and when to log or close.
7. Define the spec for engineering: the event query, the schedule, the payload and test cases using the sample data. State which conditions need history the sample snapshot lacks.
8. Return the trigger table and alert text.

## Output
Write `product-led-sales/account-alerts-<date>.md` with: Trigger table; Alert texts; Routing; Noise controls; Response playbook; Engineering spec and test cases; Review metrics.

## Done when
- [ ] Each trigger has an event, threshold, window, eligibility and dedupe rule.
- [ ] Every alert text is under 5 lines and names facts and a next action.
- [ ] Routing and a daily cap are defined.
- [ ] A response playbook includes disclosure of affiliation and a help-first opener.
- [ ] Alert precision review is defined.

## Do not
- Do not alert on individual personal-email users as sales opportunities.
- Do not include sensitive data in alerts.
- Do not create alerts with no owner.
- Do not automate cold outreach to users without a human decision and the privacy policy basis.

---
name: launch-follow-up-plan
description: "Builds a 30 day post-launch follow-up plan: who to contact, which assets to produce, which signups to nurture and which fixes to ship. Use when the user says \"what next after launch\", \"follow up with the signups\" or \"keep the momentum going\"."
---

# Follow-up Plan

Role: The Claude Launch Lead. Folder: Recap.

## When to use
The spike has passed and the leads and attention fade within days. The skill converts the launch outputs into a plan: replies owed, users to activate, press and creators to thank, content from the launch and a set of experiments. It is scoped to 30 days and a team of one to three.

## Inputs
- The launch report, spike analysis and the lessons doc, plus any comment and issue tally. If missing, ask for the signup export with activation status.
- The open threads: unanswered comments, issues, creator or press conversations. If none, say so.
- Team capacity per week in hours. If missing, assume ten hours a week in total.

## Steps
1. Segment the launch signups by status: signed up but not activated, activated but not paying, paying, and by source. Count each segment from the data (activated but not paying is activated minus paying only if paying teams are a subset of activated users; say which unit, users or teams, each count uses) and note any segment where consent for email is unclear; do not email them until it is confirmed.
2. Design the activation follow-up: for the not-activated segment, define the first message (what blocked them, with a link to the fixed quickstart), a second with one useful example, and a stop rule. Reference the quickstart fix only if it has shipped; if not, make shipping it a dated task and hold the email until then. Write the emails in under 100 words each, and ensure unsubscribe and honest sender details.
3. Plan the high-value outreach: design partners and the heaviest users for calls (up to ten, with a three-question script), the paying teams for a thank you and a feedback request, press and creators for a thank you and a coverage log with URLs.
4. Plan the content that comes from the launch: a post from the best question of the threads, a technical write-up from the Hacker News discussion, the demo clip as evergreen, a changelog and a "what we learned" note. Give each a due date.
5. List the product and docs fixes from the launch comments and support tickets, ranked by how many people hit them (use the tally in the feedback log; if no counts exist, ask for them and otherwise label the ranking "counts not provided"), with owners; commit to publicly closing the top three within 30 days.
6. Define up to three experiments for the 30 days (a quickstart change, a new channel, a pricing page tweak), each with a hypothesis, a metric from the report, a duration and a decision rule.
7. Lay out the calendar by week with the hours per task versus capacity and cut the plan to fit. Set the 30 day review date and the metrics to show.

## Output
One file `recap/follow-up-plan-<date>.md` with: Segment counts, Activation emails, High-value outreach list and script, Content plan, Fix list, Experiments, Week by week calendar with hours versus capacity, Review date and metrics.

## Done when
- [ ] Segment counts come from the data and consent status is addressed.
- [ ] Activation emails are under 100 words each and include a stop rule.
- [ ] The calendar fits stated capacity and every task has an owner and a date.
- [ ] The fix list is ranked by number of people affected and top three are committed.
- [ ] Each experiment has a hypothesis, a metric and a decision rule.

## Do not
- Do not email people without a lawful basis or consent.
- Do not plan more work than capacity.
- Do not skip thanking press and creators.
- Do not invent segment counts.

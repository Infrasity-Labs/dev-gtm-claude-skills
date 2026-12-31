---
name: growth-winback-emails
description: "Writes a winback email sequence for churned or dormant teams of a developer tool, with segmentation by reason, offers that fit, and suppression rules. Use when asked for \"winback emails\", \"bring back churned customers\" or \"dormant account campaign\"."
---

# Winback Emails

Role: The Claude Head of Growth. Folder: Lifecycle.

## When to use
Some trials, pilots or paid teams have gone quiet or cancelled. The team has a list or can define the segment, and wants honest, specific messages that give a real reason to return.

## Inputs
- The dormant or churned list with last activity, plan and reason if known (CRM or billing export). Missing: define segments from the funnel and note reasons as unknown.
- What changed since they left: releases, features, pricing. Missing: ask for the latest changelog.
- Offers the company can truly honour. Missing: assume no discount.

## Steps
1. Segment the dormant base: never activated, activated then stopped, trialed Cloud but did not buy, paid then cancelled. Count each and note the typical reason hypothesis. With no dormant list, derive upper-bound counts from cohort funnel numbers (cohorts at least 30 days old), show the arithmetic, say they are upper bounds, and write "not measured" for segments the data cannot size.
2. For paid cancellations and lost pilots, use the real cancellation reason if captured. If not captured, add a one-question survey as email 1 and a rule to log answers.
3. Map each segment to a hook that is true: a new feature that fixes a known objection, a simpler setup, a pilot with changed terms, a fix for a reported bug. A feature that is not released yet is not a hook: gate the sequence on the release and send only the survey until the changelog exists. If nothing relevant changed, do not send a winback; recommend a survey instead.
4. Write a 3 email sequence per major segment: day 0 (reason and hook), day 7 (proof or a how-to, such as a short result sample), day 21 (last note with an easy opt-out). Subject lines under 50 characters, bodies 60 to 120 words, one call to action.
5. Write a founder or sales variant for high-value accounts (company with 100 or more employees or prior usage above a threshold): a short personal note that is actually sent by a person.
6. Set the exclusions: anyone who unsubscribed, asked not to be contacted, open support issues, a competitor switch already confirmed, and a 90 day cool-down between winback attempts.
7. Define the metrics: reactivation (a first successful run again within 14 days), reply rate, unsubscribe, complaint, and revenue recovered. State that open rates are directional.
8. Return a plan table and all emails.

## Output
Write `lifecycle/winback-emails-<date>.md` with: Segments and counts; Hook per segment; Email sequences (subject, preview, body); High-value variant; Exclusions and cool-down; Metrics; Survey email and logging rule.

## Done when
- [ ] Segments are defined and each has a true hook or the plan says to skip winback.
- [ ] Each sequence has 3 emails with subject, preview and body, each with one call to action.
- [ ] Exclusion and cool-down rules are explicit.
- [ ] A reactivation metric is defined as an action, not an open.
- [ ] Offers are limited to those the user confirmed or none.

## Do not
- Do not offer discounts the company has not approved.
- Do not claim features that are not shipped.
- Do not email people who opted out or asked to be removed.
- Do not write "we noticed you have not logged in" as the only hook.

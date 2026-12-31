---
name: devrel-signup-credit
description: "Builds an attribution view that credits signups, activations and paying teams to DevRel touchpoints, with rules, tracking fixes and honest limits. Use when asked \"which DevRel work drives signups\", \"attribution for DevRel\" or \"set up utm tracking\"."
---

# Signup Credit

Role: The Claude Head of DevRel. Folder: Impact.

## When to use
Management asks how many signups DevRel is responsible for and the team has partial source data. The goal is a defensible, simple attribution method and a list of tracking gaps, not an inflated number.

## Inputs
- Signup data with source fields: utm, referrer, self-reported "how did you hear". If missing, ask what is captured at signup.
- List of DevRel touchpoints: content, events, community, social, docs.
- Funnel numbers and the sales note on how teams found the product. If unknown, say so.

## Steps
1. List the identifiable sources in the data and define the channels: DevRel owned (content, events, community, social), other marketing, organic search and direct, and unknown. Show the unknown share, because it limits everything. If the data labels a channel per row but does not state how it was tracked (utm, referrer, form), count those signups as "path not stated" in the untraceable share and not as credited.
2. Choose the attribution rules and state them: first touch (utm or referrer at signup), last touch, and self-reported. Use first touch and self-reported as the main views and show the others to compare.
3. Compute signups, activated and paying teams by channel under each rule. Show the totals reconcile to the funnel totals; if they do not, list the gap.
4. Compute DevRel credited and DevRel influenced: credited is a tracked first or last touch; influenced is any DevRel touchpoint in the self-reported answer or in the account notes. Keep these two numbers separate and never add them.
5. Write the confidence level for each number (high with a tracked path, medium self-reported, low inferred) and a note about dark social, talks that lead to later searches, and docs visits without cookies.
6. Design the tracking fixes: a utm convention table (source, medium, campaign naming), a required "how did you hear about us" field with options, a landing page per event, a short code per champion, and a rule to ask each new paying team in onboarding.
7. Write the summary for management: credited signups, activated and paying teams, influenced counts, the confidence note and the three tracking changes with owners and dates.

## Output
One file `impact/signup-credit-<date>.md` with: Channel definitions, Attribution rules, Results by rule, Credited versus influenced, Confidence notes, Tracking fixes with utm convention, Management summary.

## Done when
- [ ] The unknown or untracked share of signups is shown.
- [ ] Attribution rules are stated and totals reconcile to the funnel totals or the gap is listed.
- [ ] Credited and influenced counts are reported separately with confidence levels.
- [ ] A utm convention and a signup question are specified.
- [ ] The management summary states limits plainly.

## Do not
- Do not add credited and influenced numbers together.
- Do not assign the unknown share to DevRel.
- Do not use invasive tracking or cookies without consent notices.
- Do not invent source data.

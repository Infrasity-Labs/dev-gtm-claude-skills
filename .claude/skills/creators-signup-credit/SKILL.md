---
name: creators-signup-credit
description: "Assigns signups, activations and paid teams to creators using UTM data, promo codes and self-reported source, with a transparent credit rule and an unattributed share. Use when someone asks 'which creator drove signups', 'attribute these signups', or 'how many came from the video'."
---

# Signup Credit

Role: The Claude Creator Manager. Folder: Tracking.

## When to use
A campaign has run for 2 to 6 weeks and signup data exists with some source fields. The manager needs an honest credit report that does not overclaim and shows the unattributed remainder.

## Inputs
- Signup export with date, UTM fields, promo code, and the self-reported 'how did you hear' answer.
- Activation and paid status per signup, if available.
- Deal table with fees (for CPM math).
- The window and the baseline of organic signups before the campaign. If only a monthly average exists, use it, label it as an assumption and say which period it covers.
- If the data is only aggregate counts per creator (no row-level export), say so: row-level cleaning was not possible, and ask or state whether the promo-code count overlaps the UTM count.

## Steps
1. Clean the data: remove duplicates, internal test accounts and signups outside the window. Report the counts removed. With aggregate-only data write 'not possible, aggregate input' instead of inventing counts.
2. Define the credit rule in order: promo code, then UTM, then the self-reported source, then unattributed. The first applicable rule wins and each signup is credited once. If you cannot tell whether code and UTM counts overlap, show both bounds (counts overlap, counts are separate) and use the lower credited total as the headline.
3. Credit each signup and compute totals per creator: signups, activated, paid, and the share of all signups in the window.
4. Compare the window to the baseline: expected organic signups from the weeks before, and extra signups above baseline. Present the lift as indicative, not proven.
5. Flag mismatches, such as UTM from one creator and a code from another, and show how many.
6. Compute cost per credited signup and per activation (hand off to the CPM math skill for deeper analysis).
7. Write the limits: dark social, delayed visits and people who watched and searched later cannot be traced, and creators with tutorials often get credit weeks later. Recommend a re-run at 60 days.

## Output
File `tracking/signup-credit-<date>.md`: data cleaning log, credit rule, per-creator table, baseline lift, mismatches, costs, limits, re-run date.

## Done when
- [ ] The credit rule is stated and applied once per signup.
- [ ] Totals per creator add up to the total credited plus unattributed.
- [ ] Baseline lift is shown with an explicit caveat.
- [ ] Data cleaning counts are recorded.
- [ ] Limits and a re-run date are written.

## Do not
- Do not assign unattributed signups to creators to inflate results.
- Do not call lift above baseline proof of causation.
- Do not export personal data into the report; use counts.

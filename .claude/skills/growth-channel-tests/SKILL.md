---
name: growth-channel-tests
description: "Produces a paid channel test plan for a developer tool: which channels to try, budget per test, success thresholds, and kill rules, based on cost to a qualified lead. Use when asked to \"test new paid channels\", \"where should we spend\" or \"channel experiments for ads\"."
---

# Channel Tests

Role: The Claude Head of Growth. Folder: Paid.

## When to use
The team has little paid history and a modest budget. They need small, comparable tests across channels, with rules that stop spending on losers and avoid mistaking clicks for pipeline.

## Inputs
- Monthly paid budget and any past campaign data. Missing: ask for the budget; without it write plans per budget tier of 1,000, 3,000 and 10,000 dollars as scenarios.
- Funnel rates after signup (activation, sales-qualified, paid). Missing: mark downstream rates unknown.
- Audience and offer.

## Steps
1. List candidate channels for developer tools: Google Search (high-intent keywords), LinkedIn (platform leads), Reddit ads, newsletter and podcast sponsorships, Carbon or developer ad networks, retargeting docs visitors. Mark intent level and typical risk of low-quality clicks.
2. Research each channel: open the official pricing or minimum spend pages, read the targeting options, and note any developer-focused case notes. Record URLs and do not state costs per click from memory. If an official page will not open, you may use a third-party page, labelled as third party, and name the official page as not opened.
3. Calculate the break-even: with the user's price and conversion rates, what cost per signup, per activated user, per sales-qualified lead can the business afford? Show the arithmetic. Use the CAC payback the user states, else assume 12 months, and assume and flag a gross margin if none is given. If the paid outcomes are very few, cross-check the rates against all-traffic rates and say how far apart they are.
4. For each channel set a test: budget (enough for 100 to 300 clicks at minimum), run length (2 to 4 weeks), audience, creative, landing page, and the qualified lead definition. Write the primary metric as cost per activated or qualified, never cost per click. If a channel is not sold in small tests, exclude it and say why.
5. Write success, continue and kill thresholds before the test, as a multiple of break-even, and a review date. Include a rule against extending a losing test.
6. Plan tracking: UTM scheme, offline conversion import or CRM matching, a rule that signups without source are reported as unattributed.
7. Rank the tests by expected learning per dollar and propose the sequence for the budget available.
8. Return the plan table.

## Output
Write `paid/channel-tests-<date>.md` with: Break-even math; Channel research (URLs); Test cards (channel, hypothesis, budget, duration, audience, metric, thresholds, kill rule); Tracking spec; Sequence and total budget.

## Done when
- [ ] The break-even cost per qualified outcome is calculated with shown arithmetic and stated assumptions.
- [ ] Each test card has budget, duration, a downstream metric and pre-set thresholds including a kill rule.
- [ ] Channel facts come from opened pages with URLs.
- [ ] The tracking spec includes UTMs and handling of unattributed signups.
- [ ] Test sequence fits the total budget.

## Do not
- Do not judge channels by click-through or cost per click alone.
- Do not state channel prices without a source.
- Do not run more tests than the budget can power.
- Do not change the creative and the audience in one test.

---
name: growth-headline-tests
description: "Produces a headline test plan with 8 to 12 headline variants across distinct angles, a scoring pass, the test setup and a readout rule, for a landing page or signup page. Use when asked for \"headline variants\", \"A/B test our headline\" or \"better hero copy\"."
---

# Headline Tests

Role: The Claude Head of Growth. Folder: Landing Pages.

## When to use
A page converts below hope and the headline is a likely lever. The team can run an A/B test and wants real distinct angles, not 10 rewordings of the same line.

## Inputs
- The current page and headline plus the conversion rate and traffic (for sample volumes). Missing: ask for visits and conversions per week.
- Audience and intent for the page. Missing: infer from the page and state it.
- Product facts and proof.

## Steps
1. Write what the current headline says and what it fails to say: audience, outcome, mechanism, proof, difference. If the headline text was not provided, ask for it; if you cannot, treat the control as the page as it is, give the checklist instead of a diagnosis and say so.
2. Define the angles: outcome ("migrate without downtime risk"), mechanism ("run it on a shadow copy first"), audience ("for platform teams"), pain, proof, contrast with the alternatives. Check search or community language for the words buyers use and record the URLs of any pages opened.
3. Write 2 headlines for each of 5 angles, with matching subheads. Keep under 12 words; no unverifiable superlatives.
4. Score all headlines on: clarity in 5 seconds, specificity, truth against the product, fit to the traffic intent. Use a 1 to 5 table with a one-line reason. Select the control and 1 to 2 challengers. Pick the number of challengers only after the sizing in the next step, because each extra arm adds weeks.
5. Size the test: baseline conversion, the minimum effect worth detecting, visitors per variant and weeks required at current traffic (use the sample sizer method). If the weeks exceed 6, reduce to one challenger or run on higher traffic pages.
6. Set up rules: random split, one change at a time (only the headline and subhead), start and end dates, no peeking, the primary metric (page conversion to signup), and a guard (activation of signups).
7. Write the readout rule and what happens with each outcome: win, flat, loss; record the learning in the experiment log.
8. Return the variants, scores and spec.

## Output
Write `landing-pages/headline-tests-<date>.md` with: Current headline diagnosis; Angle list; 10 headlines and subheads; Score table; Selected test; Sizing; Rules; Readout rule.

## Done when
- [ ] At least 8 headlines across at least 4 distinct angles are written, each under 12 words.
- [ ] A scoring table with reasons selects the control and challengers.
- [ ] Sizing shows baseline, minimum detectable effect and the weeks needed, or marks the test infeasible.
- [ ] The readout rule is set before the test.
- [ ] Any language research cites URLs.

## Do not
- Do not offer rewordings as separate angles.
- Do not claim "best" or "fastest" without proof.
- Do not call a test early on a significant-looking early result.
- Do not change anything else on the page during the test.

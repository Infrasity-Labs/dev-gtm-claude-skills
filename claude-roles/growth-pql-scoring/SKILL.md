---
name: growth-pql-scoring
description: "Produces a product-qualified lead scoring model from usage data: signals, weights, thresholds, tiers and validation, to spot company accounts worth a sales conversation. Use when asked to \"build PQL scoring\", \"which free accounts should sales call\" or \"define a product qualified lead\"."
---

# PQL Scoring

Role: The Claude Head of Growth. Folder: Product-Led Sales.

## When to use
A product-led tool has many free and individual users and a founder doing sales. They need a ranked list of accounts that show team and company intent, and a method to check the score predicts buying.

## Inputs
- Account-level usage and firmographics. Missing: ask for an export or list the events to capture; produce the model spec with weights flagged as hypotheses.
- Past outcomes: which accounts became paid or pilots. Missing: mark validation not possible.
- ICP definition.

## Steps
1. Aggregate to the account level: group users by company domain, exclude free mail domains from company scoring, and keep personal-domain clusters as a separate individual segment.
2. Define signal families: fit (employee range, role, industry), usage depth (shadow runs, applied migrations, databases connected), team behaviour (multiple users, invites, approvals trial), buying intent (pricing, security, SSO page visits), and recency (activity in the last 14 days).
3. Assign points per signal with the reasoning, keep the model additive and explainable (under 12 signals), cap each family so one signal cannot dominate, and include negative signals (inactive 30 days, one user, student domain). If a field is absent from the export, list the signal as defined but not scored and do not count it toward the 12.
4. Set tiers: hot (sales conversation now), warm (nurture with human option), cold. Choose thresholds so the hot list is a size the sales owner can handle (for example 5 to 15 accounts a week).
5. Validate: back-test on past outcomes. List the score of every account that converted and the ones that did not; report how many converting accounts fell in the hot and warm tiers, and the hot-tier precision. If there are fewer than about 10 conversions, call the validation anecdotal. Flag leakage when converted accounts already pay, since signals like approvals use may be effects of paying, and keep already-paying accounts off the sales list.
6. Apply the model to the current data and list the accounts by score with the top reasons for each (the signals that fired).
7. Define review: monthly recalibration, the list of reasons sales marks an account as a bad fit, and the privacy check on the data used (only product usage the user agreed to under the privacy policy).
8. Return the model and the ranked list.

## Output
Write `product-led-sales/pql-scoring-<date>.md` with: Account aggregation rules; Signal table (family, signal, points, reason); Tier thresholds; Back-test; Ranked accounts with reasons; Review and feedback loop; Privacy note.

## Done when
- [ ] The model has under 12 signals, each with points and a reason, plus negative signals.
- [ ] Tiers have thresholds chosen against sales capacity.
- [ ] A back-test is reported with counts, or validation is declared anecdotal or not possible.
- [ ] Ranked accounts list the signals that produced the score.
- [ ] A recalibration cadence and a privacy note are included.

## Do not
- Do not score personal-email users as companies.
- Do not claim predictive power from fewer than about 10 conversions.
- Do not use hidden or unexplained signals.
- Do not use data beyond product usage the user has consented to.

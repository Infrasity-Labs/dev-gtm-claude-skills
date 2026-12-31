---
name: chief-pipeline-check
description: "Audits a deal pipeline CSV for stalled deals, missing next steps, weak stages and forecast quality, and lists the moves to make this week. Use when someone says \"check my pipeline\", \"which deals are stuck\" or \"what will we really close\"."
---

# Pipeline Check

Role: The Claude Chief of Staff. Folder: Deals.

## When to use
The founder sells personally and the pipeline gets stale. They provide the deal list. You find the leaks, produce a realistic forecast range and set the next step on every deal.

## Inputs
- Pipeline CSV with deal, company, stage, value, next step and date, last activity, close target. If missing, ask for the list.
- Today's date. If missing, ask once.
- Stage definitions and typical win rates per stage if known. If missing, use the proposed ones in step 4, labelled as assumptions.
- Notes on the key deals. Optional.

## Steps
1. Load the pipeline and count deals and total value. List the columns present.
2. Flag hygiene problems: no next step, next step date in the past, last activity older than 14 days, close target in the past, missing value.
3. Compute days since last activity for each deal and the age of the next step. Mark stalled when over 14 days.
4. Forecast: weight each deal by a stage probability the user supplied or a proposed one (for example verbal yes 70 percent, proposal 40, demo 25, stalled 5), and give a low, mid and high range. State the weights.
5. Check the forecast quality: concentration (share of value in the largest deal), deals past their close date, and the coverage ratio versus the revenue target if provided.
6. For each deal write the next move, the owner and a date this week. For stalled deals write either a revival message or a close-lost recommendation.
7. Write the three questions the founder should answer about the pipeline, such as "which deal is real if we lose the largest".

## Output
Write `deals/pipeline-check-<date>.md` with: summary counts, hygiene issues, deal table with days since activity, forecast range with weights, concentration check, moves per deal, questions.

## Done when
- [ ] Hygiene flags are listed per deal with the date evidence.
- [ ] Forecast shows the weights used and a low, mid and high range.
- [ ] Concentration is stated as a percent of total value.
- [ ] Every deal has a next move with owner and date.
- [ ] Stalled deals have a revival or close-lost recommendation.

## Do not
- Present weighted value as expected revenue without the assumptions.
- Keep dead deals to make the pipeline look full.
- Invent probabilities and call them data.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

---
name: gtm-fit-scoring
description: "Creates a transparent fit scoring model and scores a list of leads or accounts against it, producing a ranked list with reasons. Use when a founder says \"which signups should I call\", \"score these leads\" or \"which design partner prospects are real\"."
---

# Fit Scoring

Role: The Claude GTM Co-founder. Folder: ICP.

## When to use
The founder has a list of signups, inbound leads or prospects and limited hours. They need a repeatable score they can explain, not a black box, and a way to check it against past wins.

## Inputs
- Lead or account data in a pasted table or file. If missing, ask the user to paste at least 15 rows.
- ICP or buyer profile. If missing, derive criteria from the product brief and say so.
- Past outcomes for any leads (won, lost, stalled) to calibrate. If none, mark the model "uncalibrated".

## Steps
1. Read the data and list which columns exist. Note which useful signals are absent (for example team size, stack) and do not invent them.
2. Define 6 to 8 criteria from the ICP, each observable in the data or in a 5 minute public lookup. Split into fit (who they are) and intent (what they did: activated, invited teammates, read pricing, ran a real migration). If the data gives fewer than 6 observable criteria, add public-lookup criteria. If the lookup cannot be run (for example the companies are unnamed), keep the criterion, give every row the neutral score, flag it, and state that the lookup was not run.
3. Assign weights that sum to 100, fit 60 and intent 40 as a starting point, and write a rubric of 0, 1 and 2 points per criterion in plain words. Row score = sum of weight x points / 2.
4. Score every row. When a value is unknown give the neutral score (1 point) and flag it, so missing data cannot inflate a score. Break ties by intent points, then company name.
5. Calibrate: if outcomes exist, check that won leads score higher than lost ones on average and show the numbers, plus where stalled leads rank. If a loss reason is one of the criteria (for example "too small"), say the check is partly circular. If the model fails, change the weights and explain which change and why; never tune to fewer than 5 outcomes and claim it is validated. If there are no outcomes, say that it is untested.
6. Bucket the leads: call this week, nurture with an email, ignore. Set the cutoffs by capacity (the number of calls the founder can take; if unknown, assume 5 to 6 and say so). A lost outcome goes to ignore whatever its score. A won row is scored like the rest and its action is retention.
7. For the top 10 rows that are not lost, write the one reason they are on the list and the first action.

## Output
Write `icp/fit-scoring-<date>.md` with the rubric table, the scored table sorted descending with per criterion points and a reason column, calibration notes, bucket cutoffs and a Top 10 with actions. Include the rubric so the founder can rerun it by hand.

## Done when
- [ ] Rubric has 6 to 8 criteria with weights summing to 100 and point definitions.
- [ ] Every input row is scored and unknown values are flagged, not guessed.
- [ ] Calibration result is stated with numbers, or the model is explicitly marked uncalibrated.
- [ ] Buckets have cutoffs and a count in each.
- [ ] Top 10 each has a reason and a next action.

## Do not
- Invent lead attributes the data does not contain.
- Use a criterion that cannot be observed.
- Hide the weights or give a score without a reason.
- Overfit weights to 3 data points and claim it is validated.

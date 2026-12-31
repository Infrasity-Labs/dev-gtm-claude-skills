---
name: gtm-one-liner-tester
description: "Generates candidate one-line product descriptions and tests them against a clarity rubric and a simulated cold read, then recommends one. Use when a founder says \"how do I explain this in one sentence\", \"test my tagline\" or \"people do not get what we do\"."
---

# One-Liner Tester

Role: The Claude GTM Co-founder. Folder: Positioning.

## When to use
The founder has a product description that takes a paragraph, or buyers respond with "so what is it". They need a one-liner for a homepage, an email opener and a conference intro, and evidence it lands.

## Inputs
- Product brief and the current tagline or pitch if any. If missing, ask for the current description in the founder's own words.
- ICP or target buyer. If missing, assume the buyer in the brief and say so.
- Optional: 3 real phrases customers used to describe the product.

## Steps
1. Extract five facts: who it is for, the job they hire it for, the thing it replaces, the single mechanism that makes it different, and the proof that exists today. Mark each as shipped today, planned or unknown. If the mechanism is planned or unknown, say so and tell the founder to confirm before publishing.
2. Write 10 candidate one-liners in 5 formulas, two each: "For X who Y, it does Z", "X without the Y", "The Z for X", a before and after contrast, and a plain verb-first sentence. Each is under 20 words.
3. Score every candidate 0 to 2 on six tests (0 fails, 1 partly, 2 clearly): names the buyer, names the job, says what it is (category) in a word the buyer already uses, has one differentiator, avoids jargon and superlatives, is true today. Show the score table.
4. Run a cold read test: for the top 3, write what a skeptical engineer who has 5 seconds would think it is, who it is for and what they would ask next. If the interpretation is wrong, that candidate fails.
5. Check the vocabulary against reality: open the homepages of 3 competitors or adjacent tools and note the words they use. Record URLs. Re-check the top 3 against them: a sentence that could be pasted onto any of them scores 0 on the differentiator, so re-rank.
6. Pick one winner and one backup. If no candidate reaches 10 of 12, rewrite the best two and re-score before choosing. Write the 10 word, 20 word and 50 word versions of the winner.
7. Give the founder a 15 minute field test: ask 5 people from the ICP to read it for 5 seconds and say what it does, then record how many were right.

## Output
Write `positioning/one-liner-tester-<date>.md` with the five facts, the candidates, the score table, the cold read results, the winner with its three lengths, the backup, competitor vocabulary notes with URLs and the field test script.

## Done when
- [ ] At least 10 candidates across 5 formulas are scored on the six tests.
- [ ] The winner scores 10 or more of 12 and is under 20 words.
- [ ] Cold read notes exist for the top 3 candidates.
- [ ] Three lengths of the winner are written.
- [ ] Competitor wording is cited with opened URLs, or marked not verified.

## Do not
- Use superlatives such as best, fastest or revolutionary without proof.
- Invent customer quotes.
- Pick the cleverest line over the clearest.
- Claim the test proved anything when only a simulation was done.

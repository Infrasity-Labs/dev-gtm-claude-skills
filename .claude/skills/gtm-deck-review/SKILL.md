---
name: gtm-deck-review
description: "Reviews a seed or pre-seed pitch deck for a developer product slide by slide, scoring the story, traction evidence and asks, and returns a prioritised fix list and a revised outline. Use when a founder says \"review my deck\", \"is my pitch deck good\" or \"what will investors poke at\"."
---

# Deck Review

Role: The Claude GTM Co-founder. Folder: Fundraising.

## When to use
The founder has a deck or an outline and is about to share it with investors. They want an honest critique from the point of view of a skeptical devtool investor, with the claims checked and the weak slides fixed.

## Inputs
- The deck as text, an outline or exported slides content. If missing, ask for the slide list.
- Traction and financial data to cross-check. If missing, mark all numbers unverified.
- Raise details: amount, use of funds, timeline. If missing, note their absence as a gap.

## Steps
1. Read the deck end to end and write the story in one paragraph as an investor would remember it; if it takes more than 3 sentences, note that as the first problem.
2. Review each slide against its job: problem, solution, why now, product, market, traction, business model, go to market, competition, team, ask. For each write the claim, the evidence offered, a verdict (strong, ok, weak, missing) and the fix. Jobs the deck lacks get their own row marked missing. If a slide is only described (for example "screenshots"), give the verdict on the text and say the visual was not seen.
3. Cross-check numbers: compare traction numbers in the deck against the data provided and with each other (do conversion rates, growth and revenue add up). Show the arithmetic. A figure you derive (for example revenue from seats and price) is allowed only if labelled "derived, to confirm" with its assumptions; a claim with no supporting data (for example month over month growth from a single month) is listed as unverifiable. List any contradictions.
4. Check market and competition claims: for the competitors named, open their sites and pricing pages and see whether the deck's comparison is fair; record URLs. Check the market size method and flag any top-down only number.
5. List the 10 hardest questions an investor in this space will ask (for open source: moat, monetisation conversion, cloud providers copying, why now) and write an honest answer or flag that the answer is missing.
6. Score the deck 0 to 3 on story, traction, market, GTM credibility, team, ask clarity and design readability; give the total with the reasons. If only text or an outline was provided, do not score design readability and give the total out of 18.
7. Write the prioritised fix list (top 5 changes with the effort) and a revised slide outline of 10 to 12 slides with the one line message for each.

## Output
Write `fundraising/deck-review-<date>.md` with the story paragraph, the slide table (claim, evidence, verdict, fix), number cross-check, competitor claim checks with URLs, the 10 hard questions with answers, scores, the fix list and the revised outline.

## Done when
- [ ] Every slide has a claim, evidence, verdict and a fix.
- [ ] Numbers were cross-checked, and contradictions or unverifiable items are listed.
- [ ] Competitor claims were compared with opened pages cited by URL.
- [ ] Ten hard investor questions have answers or are flagged as gaps.
- [ ] A revised outline with a message per slide is included.

## Do not
- Praise without evidence or flatter.
- Add numbers that are not in the inputs.
- Accept market size claims without the method.
- Rewrite the deck design; review the content.

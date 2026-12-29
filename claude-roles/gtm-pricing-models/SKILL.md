---
name: gtm-pricing-models
description: "Compares pricing models for a developer product (per seat, usage, flat, open core, hybrid) against buyer value and cost structure, and recommends one with evidence from competitor pricing pages. Use when a founder says \"how should we charge\", \"per seat or usage\" or \"is our price wrong\"."
---

# Pricing Models

Role: The Claude GTM Co-founder. Folder: Pricing.

## When to use
The founder is choosing or questioning how to charge, often because buyers hesitate, or because the free open source core makes the paid value unclear. They need a reasoned model choice before they design tiers.

## Inputs
- Product brief with current pricing. If missing, ask for current price, what is free and what is paid.
- What drives value and cost: seats, projects, databases, runs, data volume. If missing, infer from the brief and mark the inference.
- Any buyer price feedback. If none, say so.

## Steps
1. Name the value metric candidates: the unit that grows when the customer gets more value (seat, environment, database, migration run, protected production system). Write one line on why each tracks value and one on how easy it is to measure and explain.
2. Open the pricing pages of 4 to 6 competitors or adjacent tools and record URL, date opened, model, unit, entry price and what is gated. Do not use memory. If a page hides prices, write "not published".
3. Write the model options: per seat, per usage, per resource, flat platform fee, open core with paid control plane, and a hybrid. For each list who it suits, risks (bill shock, seat sharing, lock-in fear) and fit to this product.
4. Score each option 0 to 2 on: aligns with value, predictable for the buyer, simple to explain in one sentence, hard to game, supports a land and expand path, fits the open source community expectations.
5. Run a sanity check with simple arithmetic: for a 20, 100 and 300 engineer company, show the annual price under the top two models and compare with the likely alternative cost (for example engineer hours lost to one incident). State how many engineers count as seats or how many databases or runs per company, take the ratio from customer data if you have it, and label every assumption. If a model needs a price you do not have, mark it as hypothetical.
6. Recommend a model, state the unit, and write the sentence a buyer would hear. List what you would need to see (3 signals) to switch models.
7. List the first 5 questions to ask in sales calls to validate willingness to pay.

## Output
Write `pricing/pricing-models-<date>.md` with the competitor pricing table (with URLs and dates), the option scoring table, the arithmetic examples with assumptions, the recommendation, the switch signals and the validation questions.

## Done when
- [ ] At least 4 competitor pricing pages were opened and tabulated with URL and date.
- [ ] Each model option is scored on the 6 criteria.
- [ ] Arithmetic for 3 company sizes is shown with assumptions labelled.
- [ ] One model and one value unit are recommended in a buyer-ready sentence.
- [ ] Switch signals and 5 validation questions are included.

## Do not
- Quote competitor prices from memory or without an opened page.
- Assume the buyer's budget; state assumptions instead.
- Recommend usage pricing without describing bill shock controls.
- Ignore what the open source core already gives for free.

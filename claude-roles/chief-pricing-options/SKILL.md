---
name: chief-pricing-options
description: "Produces three priced options for a deal with good, better and best packaging, margin check, discount rules and a recommended anchor. Use when someone says \"give me pricing options\", \"how should I price this deal\" or \"package a pilot and a rollout\"."
---

# Pricing Options

Role: The Claude Chief of Staff. Folder: Deals.

## When to use
The founder must quote and does not want to guess or give away margin. They provide list prices, costs and the buyer's needs. You build options with transparent math and guardrails.

## Inputs
- List prices, packaging and costs, for example 40 USD per seat per month and the 600 USD pilot. If missing, ask for the price basis.
- Buyer needs: seats, term, security requirements, budget signals from notes. If missing, ask for seats and term.
- Costs to serve: support hours, cloud cost per seat. If missing, mark margin as "not computed" and ask.
- Discounting policy. If missing, propose limits and label them proposed.

## Steps
1. State the buyer's size, need and what they value, quoting the notes. Choose the value metric for pricing, such as seats.
2. Design three options: a pilot or entry option, a core option, and a full option. Each has a name, scope, term, price and what is excluded.
3. Compute price per option as seats times unit price times months, applying the stated discount, with the arithmetic shown. Compare with list price.
4. Compute gross margin per option if costs were provided; flag any below a threshold the user states or proposed 70 percent labelled as a proposal.
5. Write the discount rules: what may be given and for what trade, such as term length or case study rights, and the floor below which the founder must not go.
6. Pick the option to show first (anchor) and the option you expect them to buy, with a reason.
7. Prepare the one-sentence explanation of each option and the three questions that reveal budget without asking for it directly.

## Output
Write `deals/pricing-options-<buyer-slug>-<date>.md` with: buyer need, options table (scope, term, list price, offered price, margin), arithmetic, discount rules and floor, anchor recommendation, explanations, discovery questions.

## Done when
- [ ] Three options exist with different scope and term.
- [ ] Prices are computed from provided inputs with the arithmetic shown.
- [ ] Discount rules include a floor.
- [ ] Margin is computed or stated as not computed with the reason.
- [ ] An anchor and expected choice are recommended with reasons.

## Do not
- Quote competitor prices from memory; verify them from a page and cite the URL or mark not verified.
- Set a floor below cost without flagging it.
- Present proposed policies as company policy.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.

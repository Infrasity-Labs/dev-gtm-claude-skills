---
name: creators-promo-codes
description: "Designs creator promo codes: naming, discount, scope, expiry, abuse controls and how codes are counted next to UTM data. Use when someone says 'set up a promo code for the creator', 'discount code for the audience', or 'how do codes track sales'."
---

# Promo Codes

Role: The Claude Creator Manager. Folder: Tracking.

## When to use
A creator wants a code to give their audience, or the manager wants a second attribution path next to UTM links. Codes catch people who type the product name later, but need rules to avoid leaking onto coupon sites.

## Inputs
- Pricing from the brief (for example 40 USD per seat per month, and a 3 month pilot at a flat 600 USD).
- Billing system and what it supports (Stripe coupons, custom). Ask if unknown.
- Creator list and deal terms; margin the user will accept.
- Approval for the maximum discount.

## Steps
1. Choose an offer that is true to the pricing: for example a month of seats free, or 20 percent off the pilot. Compute the cost of the discount per redemption and the maximum total exposure.
2. Check that it is not guessable for other creators.
3. Set rules: single use per team, valid dates, minimum seats, new customers only, not combined with other offers. Set expiry to the campaign window plus 30 days.
4. Write how to create it in the billing tool with specific fields, and ask the user to confirm the creation. Do not claim a code exists unless tested.
5. Set abuse controls: search coupon sites for the code after launch, cap redemptions, and rotate a leaked code with the creator's agreement.
6. Define counting: record code redemptions separately from UTM signups, and show how a code user who also arrived via a UTM link is counted once with a priority rule.
7. Write the line for the creator to say and the on-screen text, with the terms and disclosure (for example 'sponsored, code gives 20 percent off the first pilot').

## Output
File `tracking/promo-codes-<date>.md`: offer and cost exposure, code table, rules, billing setup steps, abuse plan, dedupe rule, creator wording.

## Done when
- [ ] Offer cost per redemption and maximum exposure are computed.
- [ ] Codes follow a stated pattern and have rules for use, dates and expiry.
- [ ] A dedupe rule against UTM signups is stated.
- [ ] An abuse check and rotation plan exists.
- [ ] Creator wording includes disclosure and terms.

## Do not
- Do not create unlimited codes.
- Do not promise a discount that the pricing page contradicts.
- Do not pay creators a commission without a written agreement.

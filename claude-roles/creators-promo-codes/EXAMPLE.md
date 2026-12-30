# Example run: Promo Codes

A recorded run of `/creators-promo-codes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set up promo codes for the three creators in the Lattice 1.0 campaign and tell me how codes will be counted next to the UTM links.

## The result

# Promo codes for the Lattice 1.0 creator campaign (2026-12-28)

FICTIONAL product and creators; prices from the sample brief. Nothing below has been created in any billing system. Maximum discount: NOT YET APPROVED by the user, so every figure is a proposal.

## 1. Offer and cost exposure
Offer: 20 percent off the first 3 month pilot (list price 600 USD flat, sample brief). It matches the pricing page, because the pilot is the entry offer and no seat price is touched.
- Cost per redemption: 600 x 0.20 = 120 USD.
- Redemption caps: 10 for @pipelinepete, 10 for @dbweekly_dev, 5 for @gophercode (smaller audience, 4,100 views in the last sample campaign).
- Maximum total exposure: 25 x 120 = 3,000 USD, reached only if every capped redemption happens.
- Per creator maximum: 1,200 USD, 1,200 USD and 600 USD.
Approval needed from the user for the 20 percent and the 3,000 USD ceiling before anything is created.

## 2. Code table
Pattern: LATTICE + creator short name + 20 (the offer percent). Short, speakable, creator-specific. The sample's earlier code LATTICEPETE is retired; the trailing number makes new codes harder to guess from another creator's name.
| Creator | Code | Redemption cap | Valid from | Expires |
|---|---|---|---|---|
| @pipelinepete | LATTICEPETE20 | 10 | 2027-01-05 | 2027-03-02 |
| @dbweekly_dev | LATTICEDBW20 | 10 | 2027-01-05 | 2027-03-02 |
| @gophercode | LATTICEGOPHER20 | 5 | 2027-01-05 | 2027-03-02 |

Expiry is the assumed campaign window end (2027-01-31) plus 30 days. Assumption: the window; the user should confirm real publish dates.

## 3. Rules
One redemption per team. New customers only. Pilot plan only. Minimum 1 seat. Not combinable with any other offer. Code is case-insensitive.

## 4. How to create it in Stripe (to be confirmed by the user, not done)
Source: https://docs.stripe.com/billing/subscriptions/coupons (opened; I read the first 300 of 522 lines, which cover coupons and promotion codes).
1. Dashboard, Products, Coupons, New. Set Type percentage, Percentage off 20, Duration once (the docs say once applies to the first invoice; confirm that the flat pilot is billed as one invoice, otherwise use repeating with duration_in_months 3; not verified for Lattice's billing).
2. Apply to specific products: the pilot product only.
3. Turn on customer-facing promotion codes and enter the code. The docs list first-time orders, redemption limits and expiration date as promotion code restrictions.
4. Set max redemptions and the expiry from the table.
5. Create one promotion code per creator under the same coupon, so reporting groups cleanly.
Ask the user to confirm creation and to run one test checkout in Stripe test mode and report back. Status: NOT CREATED, NOT TESTED.

## 5. Abuse controls
- Search for each code on coupon sites and social search one week after the first post, then weekly until expiry. Record the date and what was found (not run yet).
- Redemption cap and first-time-customer restriction (above) limit leakage.
- If a code leaks: agree with the creator in writing, deactivate the promotion code (the docs say a promotion code can be archived by setting active to false), issue a replacement such as LATTICEPETE20B and update the description and pinned comment.

## 6. Counting and dedupe
Codes are counted separately from UTM signups in a redemptions table (code, date, team id, plan). A signup that has both a code and a UTM link is credited once, with priority: promo code first, then UTM, then self-reported source, the same order as the signup credit report. Report the overlap number, so the code's pull beyond its video is visible. Commission: none is proposed. Any commission to a creator requires a written agreement first.

## 7. Creator wording and on-screen text
Spoken: "Lattice sponsored this video. If you want to try their pilot, use code LATTICEPETE20 for 20 percent off the first three month pilot. New teams only, until March 2nd."
On screen and in the description: "Sponsored by Lattice. Code LATTICEPETE20: 20% off the first pilot, new customers, one per team, expires 2027-03-02. Terms: lattice-sample.example/terms (fictional)."

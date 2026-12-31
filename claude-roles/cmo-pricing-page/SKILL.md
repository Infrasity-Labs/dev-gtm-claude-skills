---
name: cmo-pricing-page
description: "Produces a developer-friendly pricing page draft with tier logic, a plan comparison table, FAQ and objection handling, benchmarked against researched competitor pricing. Use when someone says 'rewrite our pricing page', 'how should we package this' or 'why do people drop at pricing'."
---

# Pricing Page

Role: The Claude Devtool CMO. Folder: Positioning.

## When to use
The product has a free or open source core plus a paid tier, and visitors leave the pricing page without signing up or asking questions. The user has current prices and wants clearer packaging and copy. They are not asking for a price change unless the data supports one.

## Inputs
- Current pricing, tiers and limits. If missing, ask for the current price list.
- Competitor pricing pages: research them in step 2 if no list is given.
- Customer questions about price, if any. If missing, use the standard objections listed in step 5.
- Optional: current pricing page copy or URL.

## Steps
1. Write the value metric in one line: what the customer pays for (seat, usage, environment) and why it tracks the value they receive. If the current metric does not, flag it as a risk and keep it in the draft.
2. Open the pricing pages of 3 competitors and record URL, tier names, metric, free tier limits and the first paid price. Mark anything gated behind 'contact sales' as such. Write 'not verified' for anything the page did not show, and say if the URL redirected.
3. Define each tier by the buyer it serves (individual, team, platform lead) and the price from the inputs. Every tier except the highest gets one upgrade trigger such as approvals, audit log or SSO. Do not split features arbitrarily.
4. Draft the page: headline, one line under each tier, price, 5 to 7 feature lines per tier ordered by what the buyer cares about, and one call to action per tier. Add a pilot or trial offer if one exists.
5. Write a FAQ of at least 8 questions: what stays free, what happens at a limit, billing, security review, how to evaluate, discounts for open source or startups, cancellation, who to contact. Answer only with facts from the inputs and mark open policy questions in a list for the user.
6. Add a short 'which plan' section that tells a reader in under 30 seconds which tier fits.
7. List 3 pricing experiments to run later (for example anchor the pilot price, add annual pricing) with a metric for each. Do not recommend changing prices without evidence.

## Output
Write `positioning/pricing-page-<date>.md` with sections: Value metric, Competitor pricing table (URLs), Tier logic, Page draft (ready to paste), FAQ, Open policy questions for the user, Experiments.

## Done when
- [ ] Competitor table has 3 rows, each with an opened URL.
- [ ] Each tier states the buyer and the price from the inputs, and every tier except the highest names one upgrade trigger.
- [ ] The FAQ has at least 8 questions and none answer with invented policies.
- [ ] Open policy questions are listed separately from drafted copy.
- [ ] The draft contains a clear call to action per tier.

## Do not
- Do not invent prices, discounts or limits.
- Do not hide the free option to push paid conversion.
- Do not copy competitor wording.
- Do not promise enterprise features that do not exist.

# Example run: Price Tests

A recorded run of `/gtm-price-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I think 40 dollars per seat is too low. Should we raise it to 60? How do I know if 40 is right? We do not have much traffic.

## The result

# Price test plan: Lattice Team seat price (price-test-plan-2026-12-29)

All Lattice numbers are FICTIONAL, based on sample data. No test data has been collected, so no results are claimed.

## 1. Hypothesis (falsifiable, numeric)
Customer price history: none. No buyer in the sample files has reacted to the 40 USD seat price (the only price talk is the 600 USD pilot, which Northwind called approvable). So willingness to pay is the first thing being tested.

H1: At 60 USD per seat per month (Team plan, new customers), no more than 2 of the next 10 qualified buyers quoted will stop because of price. "Price-primary loss" = the buyer says price is the main reason they will not proceed. Falsified if 5 or more of 10 stop on price; inconclusive in between (see decision rule).
Why not the usual "paid conversion falls by less than 20 percent" form: it needs thousands of data points (section 2), which we cannot get.

## 2. Volume check (sample monthly funnel)
| Stage | Per month | Rate |
|---|---|---|
| Docs visits | 5,200 | n/a |
| Signups | 310 | 310/5,200 = 6.0 percent of visits |
| Activated | 42 | 42/310 = 13.5 percent of signups |
| Paying teams | 6 | 6/42 = 14.3 percent of activated, 6/310 = 1.9 percent of signups |

To detect a 20 percent relative drop in activated-to-paying (14.3 percent to 11.4 percent) with 80 percent power and 5 percent two-sided significance, using n per arm = 2 x (1.96 + 0.84)^2 x p(1-p) / (p1 - p2)^2 with p1 = 0.143, p2 = 0.114: about 2,150 activated users per arm. Current volume is 42 activated per month, so one arm needs 2,150 / 42 = 51 months, two arms 102 months. Even at the usual rule of thumb of 100 conversions per variant, we have 6 paying per month: 100 / 6 = 17 months for one variant, 33 months for two.
Verdict: a statistical split test is NOT feasible. Use small-sample methods and decide on counts.

## 3. Method chosen and limits
Primary: (c) sequential price change for new customers only, for a fixed window, with (a) quote logging on every live call. A pure quote-only test (a) was rejected because quoting 60 on calls while the public page shows 40 would be a hidden price, which this plan forbids. So the public page changes too.
Supplement: (b) Van Westendorp questions (too cheap, cheap, expensive, too expensive) sent to the 6 current paying teams. Read-only research, nothing changes for them.
Not chosen: (d) anchor via a higher tier, because the Business tier is not built and it would change a second variable.
| Method | Can prove | Cannot prove |
|---|---|---|
| (c) sequential, 10 quotes | Whether any gross price rejection appears at 60 | Exact demand curve, statistical difference vs 40; before and after compare is confounded by the Lattice 1.0 launch in six weeks |
| (a) quote log | Reasons and objections in the buyer's words | Conversion rates (n is 10) |
| (b) Van Westendorp, n = 6 | Rough acceptable range among current customers | Behaviour of new buyers; existing customers already pay 40 and may anchor on it |

Known confounder: launch traffic and any quickstart change in the window. Rule: no pricing page copy, quickstart or packaging change in the window other than the price. Launch date is fixed; end the window at launch so launch buyers see the decided price.

## 4. Protocol
- Who sees which price: all new Team customers see 60 on the public page and in quotes from the start date. Existing 6 teams keep 40 until their contract end; pilots signed before the start date convert at 40 for their first annual term (we promised "no renegotiation"). Anyone who gets a different price gets a stated reason (pilot, existing contract) in writing.
- Qualified buyer: at least 20 engineers, supported database (PostgreSQL or MySQL), activated (ran a real migration), at least 1 teammate invited (derived from lead-export.md columns; in that sample, 7 of 15 signups match).
- Window: from the start date until 10 qualified quotes are logged, minimum 3 weeks, maximum 6 weeks (ends at launch).
- Log every quote within 24 hours (template in section 6). Quote in writing, with the seat count and the annual total.
- Protect existing customers: no price notice, no seat reductions, no changes at renewal for the 6 teams without a separate decision.
- No tricks: no hiding the price, no fake discounts, no urgency claims that are not true.

## 5. Decision rule (set before any data)
Counts out of the first 10 qualified quotes at 60 USD:
- MOVE FORWARD (keep 60 for new customers): 2 or fewer price-primary losses AND at least 4 buyers proceed (pilot signed or plan purchased).
- HOLD (return to 40 for the next 10 quotes, then test 50): 3 or 4 price-primary losses, or fewer than 4 proceed with no clear reason.
- ROLL BACK (return to 40 immediately, price held until more evidence): 5 or more price-primary losses, or 3 or more buyers asking for a discount of 25 percent or more (to 45 or below).
Even a pass is weak evidence: 2 of 10 has a 95 percent Wilson range of 5.7 to 51.0 percent.

## 6. Log template
| Date | Company | Buyer role | Engineers | Seats quoted | Price quoted per seat per month | Annual total quoted | Reaction (verbatim) | Objection | Price-primary loss (Y/N) | Outcome | Next step date |
|---|---|---|---|---|---|---|---|---|---|---|---|

Weekly review prompt: "List every quote since the last review. How many are logged vs calls held? Count price-primary losses, discount requests, proceeds. Quote the three most important objections verbatim. Does any buyer say 60 is cheap? What changed this week besides price? Which decision rule line are we closest to?"

## 7. Analysis plan
- Report counts, never percentages alone: for example "3 of 10 proceeded, 2 stopped on price, 5 open".
- Show the 95 percent Wilson range beside each count (table for 10 quotes: 0 of 10: 0 to 27.8; 1: 1.8 to 40.4; 2: 5.7 to 51.0; 3: 10.8 to 60.3; 4: 16.8 to 68.7; 5: 23.7 to 76.3 percent). Do not use the word significant.
- Keep open deals as open; do not count them as wins or losses until a stated 14 days passes.
- Read objections for themes (seat definition, security review, budget approval) before concluding price is the cause.
- If fewer than 10 quotes arrive in 6 weeks, report the count, state the decision is HOLD at 40, and rely on the Van Westendorp answers plus calls.
- Compare with the 40 USD period only qualitatively: of 7 qualified signups in the sample list, 2 became pilots, 1 stalled, 4 open, but those pilots were 600 USD flat, so no like-for-like baseline exists.

## 8. Ethical limits
No deceiving buyers, no price differing for the same offer without a stated reason (pilot, existing contract, segment), no fake scarcity, no surprise rises for existing customers.

## 9. Results
No data supplied. No results, no recommendation yet. Run the protocol, then fill this section with the counts.

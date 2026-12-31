# Example run: Channel Tests

A recorded run of `/growth-channel-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have a modest paid budget and little history. Which paid channels should we test, with what money, and when do we stop? I do not know the monthly budget yet.

## The result

# Paid channel test plan for Lattice (FICTIONAL product data, real channel pages), date 2026-12-29

Product and funnel numbers are sample data (fictional). Channel facts come from pages opened on 2026-12-29 (listed below); anything else is marked not verified. Monthly budget was not given, so the plan is written for 1,000, 3,000 and 10,000 USD scenarios.

## Break-even math (assumptions flagged)
- Revenue per paid team per month: 2,280 USD MRR / 6 paid teams = 380 USD (funnel-monthly.csv, Nov, sample).
- Gross margin: not given, assume 80 percent (flagged). CAC payback: not stated, assume 12 months (flagged).
- Affordable cost per paid team = 380 x 0.80 x 12 = 3,648 USD.
- Downstream rates from the sample paid-ad cohort (28 days, 5 campaigns): 174 signups, 21 activated, 4 sales-qualified, 2 paid.
- Break-even per outcome = 3,648 x (paid / outcome):
  - per paid team: 3,648 USD
  - per sales-qualified lead: 3,648 x 2 / 4 = 1,824 USD
  - per activated user: 3,648 x 2 / 21 = 347 USD
  - per signup: 3,648 x 2 / 174 = 42 USD
- Confidence: very low. The rates rest on 2 paid teams. A cross-check from all traffic (3 new paid teams from Aug to Nov per 150 activated users, derived from running paid_teams) gives 3 / 150 = 2 percent, so break-even per activated would be 3,648 x 0.02 = 73 USD. Use 347 USD as the test threshold but require a sales-qualified lead or a paid team before scaling any channel.
- Past campaigns against break-even per activated (sample): Google "database migration tool" 1,800 / 9 = 200 USD (0.58x); Google "flyway alternative" 900 / 8 = 112 USD (0.32x); Carbon 500 / 1 = 500 USD (1.44x); Reddit 600 / 1 = 600 USD (1.73x); LinkedIn 2,400 / 2 = 1,200 USD (3.45x). Counts are tiny.
- Sample cost per click: Google 1,800 / 820 = 2.20 USD; LinkedIn 2,400 / 310 = 7.74 USD; Reddit 600 / 540 = 1.11 USD; Carbon 500 / 180 = 2.78 USD. These are fictional history, used only to size budgets.

## Channel research (pages opened)
| Channel | Intent and risk | Facts from opened pages |
|---|---|---|
| Google Search | High intent, keyword based. Risk: competitor keywords bring comparison shoppers, not buyers. | Responsive search ads: up to 15 headlines (30 characters) and 4 descriptions (90): https://support.google.com/google-ads/answer/7684791 . Trademark rules: https://support.google.com/adspolicy/answer/6118?hl=en . No price stated on these pages; no click price used. |
| LinkedIn | Role targeting, expensive clicks. Risk: titles are right but clicks are low intent. | Single image ad limits: https://business.linkedin.com/advertise/ads/ads-guide/single-image-ads . Minimum $10 daily budget, $100 lifetime and $2.00 minimum bid per a third party summary (not LinkedIn's own page): https://www.webfx.com/social-media/pricing/how-much-does-linkedin-advertising-cost/ . Official LinkedIn budget page not opened. |
| Reddit Ads | Developer communities, cheap clicks. Risk: low intent, subreddit rules. | $5 per day minimum for standard campaigns and a $20 per day or $620 lifetime minimum for Max campaigns, per a third party agency page (not Reddit's own help page, which did not render): https://www.stackmatix.com/blog/reddit-ads-minimum-spend . Verify on Reddit before buying. |
| Carbon Ads (developer network) | Developer sites, CPM. Risk: impressions without intent. | Carbon says buys are CPM, quoted per campaign, planned around 1M+ impressions a month for about three months, with an older self-serve tool it does not promote: https://www.carbonads.net/ . A 500 USD test is not how it is sold, so it is excluded below 10,000 USD. |
| Newsletter sponsorship (TLDR) | Dev audience, native placement. Risk: price not public. | TLDR lists 14 newsletters, for example TLDR DevOps 370K subscribers 46 percent open rate and TLDR Dev 480K, 45 percent open, with Quick Links, Secondary and Primary placements: https://tldr.tech/advertise . Prices are not on the page: not verified, request a quote. |
| Retargeting docs visitors | Warm traffic. Risk: tiny audience, needs consent and utm. | Sample: 5,200 docs visits a month; page_view carries no utm (events.csv). Audience-size minimum not verified for any platform. |

## Test cards
Common thresholds (set before launch, as multiples of the 347 USD break-even per activated user): SUCCESS if cost per activated user <= 1.0x (347 USD) and at least 1 sales-qualified lead or paid team; CONTINUE for one more cycle if 1.0x to 2.0x (347 to 695 USD) and trending down; KILL if above 2.0x (695 USD) at the end, or if 50 percent of the budget is spent with zero activated users. Never extend a losing test: a test that ends in KILL is closed and re-opened only with a new hypothesis. Primary metric is cost per activated user (cost per sales-qualified lead as a second look), never cost per click.
| id | Channel and hypothesis | Budget | Duration | Audience and creative | Downstream metric and qualified definition | Kill rule |
|---|---|---|---|---|---|---|
| CT1 | Google "flyway alternative" and "database migration tool" keep paying out, now with the lock-risk angle | 500 / 800 / 1,500 by tier (228 / 364 / 683 clicks at 2.20) | 4 weeks | Exact and phrase match, the two keyword groups; RSA from the ad copy set; landing page with H1 matching the angle | Cost per activated user (shadow run within 7 days); qualified = company domain, 20 to 300 employees | Above 695 USD per activated at the end, or 0 activated at 50 percent spend |
| CT2 | Reddit developer communities give cheap clicks that activate if the angle is shadow run proof | 330 / 400 / 800 (297 / 360 / 720 clicks at 1.11) | 3 weeks | 2 to 3 relevant subreddits, one headline angle, rules checked first | Cost per activated user | Same thresholds; prior sample result 1.73x so one retest only |
| CT3 | LinkedIn retest with only the audience changed to platform and infrastructure engineers at 100 to 300 person companies; creative held | 900 / 2,300 (116 / 297 clicks at 7.74); not run at 1,000 | 4 weeks | One audience, one creative | Cost per sales-qualified lead (clicks are expensive, so activated counts will be tiny) | Kill at 50 percent spend with 0 activated; prior result 3.45x |
| CT4 | Retargeting docs visitors, shadow run demo message | 300 / 600 | 3 weeks | Docs visitors of the last 30 days, consent respected | Activated users per 100 visitors reached | Kill at 50 percent spend with 0 signups; cancel if audience under the platform minimum (not verified) |
| CT5 | TLDR DevOps or Dev newsletter slot | up to 2,000 placeholder, 10,000 tier only | one send, 2 weeks tracked | one native placement | Cost per activated user, utm tagged | Do not buy until a written quote is received; kill any repeat if above 2.0x |

Each test changes one thing: CT3 changes the audience only; creative and landing page are held constant.

## Tracking spec
- UTM scheme: utm_source = google, linkedin, reddit, tldr; utm_medium = cpc, paid_social, newsletter; utm_campaign = test id (ct01-google-flyway-alt); utm_content = angle and variant (lockrisk-v1); utm_term = keyword.
- Capture UTMs and ad click ids (gclid, li_fat_id) on the first landing page, store them in a first-party cookie, and send them with the signup_completed event (the sample events.csv shows utm_source on signup_completed but no utm on docs page_view, which must be fixed first).
- Offline conversion import: send the qualified event (activated, then sales-qualified) to Google and LinkedIn; CRM matching by account domain.
- Unattributed rule: signups with no source are reported as "unattributed", never assigned to a channel. If unattributed exceeds 20 percent of signups in the test window, pause spend until tracking is fixed.

## Sequence and total budget
Ranking by expected learning per dollar: CT1 (known best sample result, cheapest to power), CT2 (cheap clicks, retest of 1.73x), CT4 (cheap, needs tracking), CT3 (expensive, needs strongest hypothesis), CT5 (price unknown).
| Tier | Tests, in order | Test budgets | Reserve | Total |
|---|---|---|---|---|
| 1,000 USD | CT1 500, then CT2 330 | 830 | 170 (overrun cap) | 1,000 |
| 3,000 USD | CT1 800, CT2 400, CT3 900 (starts week 3), CT4 300 | 2,400 | 600 | 3,000 |
| 10,000 USD | CT1 1,500, CT2 800, CT3 2,300, CT4 600, CT5 2,000 (after quote) | 7,200 | 2,800 to scale a winner | 10,000 |

Carbon Ads is not tested in any tier (needs about 1M+ impressions a month per its own page). Each funded test has at least 100 clicks at the sample click prices; CT3 at 3,000 reaches 116 clicks, the minimum.

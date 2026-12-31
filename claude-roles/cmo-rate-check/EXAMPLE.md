# Example run: Rate Check

A recorded run of `/cmo-rate-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Dana Backend sent us a quote of 6,500 USD for one dedicated 10 minute video. Is this creator rate fair? Check the quote and tell us whether to accept, counter or pass. The quote table is in `creator-quotes.md`; our funnel numbers are in `monthly-funnel.csv`.

## The result

# Rate check: Dana Backend quote of 6,500 USD (FICTIONAL creator)

Based on sample data for the creator, quote and funnel (`creator-quotes.md`, `monthly-funnel.csv` are FICTIONAL). Market ranges come from real pages opened on 2026-12-28 (UTC). Date of file: 2026-12-29. Estimates below are estimates, not forecasts.

## Quote summary

- Creator: Dana Backend (fictional), YouTube, 85,000 subscribers (sample).
- Quote: 6,500 USD for 1 dedicated 10 minute video and 1 round of edits (sample).
- Not stated in the quote, to ask: link in the description and its placement, usage rights, exclusivity, how long the link stays, disclosure wording, publish date.
- Budget and goal: not given; defaults applied: **5,000 USD and signups**. The quote is 1,500 USD (30%) over that budget.

## Verified audience data (URLs)

**Not verified.** There is no channel URL, because the creator is fictional, so no video was opened for Dana. The only audience figure is the sample's 'avg views last 10 videos: 14,000'. That is a mean, not a median, and no minimum is given. A mean is usually at or above the median when a few videos do well, so 14,000 is used as an **upper bound** for her median. No sponsorship frequency is known.

To show the verified method on a real page, the same check was run on a **stand-in** channel of similar size, CodeOpinion (102 thousand subscribers). This is not Dana's data and must not be used to decide her quote. Views of the last 10 uploads, read on each watch page on 2026-12-28 (channel list https://www.youtube.com/@CodeOpinion/videos): 6,969 (2026-08-05), 11,474 (2026-11-11), 11,704 (2026-12-09), 12,405 (2026-11-25), 12,452 (2026-07-21), 15,055 (2026-09-02), 21,372 (2026-09-23), 22,863 (2026-10-28), 23,911 (2026-08-19), 28,912 (2026-10-07). Median 13,754, lowest 6,969, highest 28,912. Video URLs: https://www.youtube.com/watch?v=f62b-iE-GFs, https://www.youtube.com/watch?v=1G38wJ0KWSY, https://www.youtube.com/watch?v=I_MugwDfNfo, https://www.youtube.com/watch?v=4WGaPdIS_G0, https://www.youtube.com/watch?v=YKChn1Qt8-8, https://www.youtube.com/watch?v=2_MFbm0fY0g, https://www.youtube.com/watch?v=plE9MQ4LK6A, https://www.youtube.com/watch?v=YyJ3cI25HNs, https://www.youtube.com/watch?v=GB1Kg9ufEOY, https://www.youtube.com/watch?v=aGgmY0kgJTA. Sponsor lines in the descriptions: none seen. The 30-day share of views is not shown on the page, so no 30-day adjustment is made. The stand-in's median is close to Dana's sample figure, which makes 14,000 a plausible but unproven upper bound.

## Cost per thousand views

Formula: quote / views x 1,000.

- Dana, sample upper bound: 6,500 / 14,000 x 1,000 = **464.29 USD per 1,000 views**. If her real median is lower, the figure is higher.
- Stand-in median (real, not Dana's): 6,500 / 13,754 x 1,000 = 472.61 USD, shown only to illustrate the method.
- The other sample quotes on the same basis (sample, unverified): Sam Ops Weekly 1,800 / 4,200 x 1,000 = 428.57 (60 second integration); Priya Builds 9,000 / 9,000 x 1,000 = 1,000.00 (video plus newsletter, newsletter reach not counted); Lee Shorts 3,000 / 45,000 x 1,000 = 66.67 (short, no link in description, so results cannot be tracked).

## Expected action range with assumptions

Chain: views x link click rate x signup rate. Goal is signups (default). All three cases are estimates; labelled assumptions in the table.

| Case | Views | Click rate on link | Click to signup | Clicks | Signups | Cost per signup at 6,500 |
|---|---|---|---|---|---|---|
| Low | 3,500 | 1.4% | 2.5% | 49 | 1.2 | about 5,300 USD |
| Base | 7,000 | 2.1% | 5.0% | 147 | 7.4 | about 884 USD |
| High | 14,000 | 2.8% | 5.96% | 392 | 23.4 | about 278 USD |

Where each number comes from:
- Views: High = the sample 14,000. Base 50% and Low 25% are assumptions based on one claim in Lemniscate's article that dedicated videos 'routinely suffer a 50% to 75% drop in total views' compared with the channel average (https://lemniagency.com/articles/youtube-sponsorship-rates-pricing-guide-2026; an agency source, not independently verified).
- Click rate: 1.4% to 2.8% is that same page's 'expected CTR' for the 5,000 to 25,000 view tier of a 60 second integration; Base is the midpoint. It is for integrations and may overstate a dedicated video.
- Click to signup: sample funnel, docs visits to signups per month, from 5.0% (2026-07) to 5.96% (2026-11). High and Base use those; **Low 2.5% is an assumption** (half the lowest month) because video viewers are colder than the organic docs visitors in the sample.
- Downstream, same sample: signup to activated runs 11.7% to 13.7% and activated to paying 12.1% to 14.6% by month. Base case 7.4 signups gives about 1 activated team and about 0.1 paying team.
- Scale check (sample): at the flat 600 USD pilot per team (`product-brief.md`), recovering 6,500 USD from pilots alone takes 11 paying teams; the sample shows 6 paying teams in total after six months.

## Market range sources

Four pages opened; all are asking prices or deal data, not guarantees. At 14,000 views the arithmetic follows each source's own method.

1. CommonShake, 'YouTube Sponsorship Rates 2026', updated 2026-11-22, https://commonshake.com/guides/youtube-sponsorship-rates/. Compiled from 208 published creator prices (mostly rate cards on booking sites, dated mostly October 2026); asking prices, not confirmed payments. Channels with 50k to 200k subscribers: median ask 950 USD per sponsored video, middle half 300 to 2,700 USD, median 33 USD per 1,000 estimated views. Median dedicated video at 50k to 1M subscribers: 2,000 USD (n=12). Dedicated is about 1.8 times an integration. At 14,000 views: 14 x 33 = 462 USD, x 1.8 = about 830 USD.
2. 1of10, 'YouTube Sponsorships: 2026 Rates by Channel Size', updated Dec 27, 2026, https://1of10.com/blog/youtube-sponsorship-rates/. Based on 7,239 deals sold by the agency ThoughtLeaders (videos planned August 2024 to August 2026). Middle half of deals paid 16 to 40 USD per 1,000 expected views; under 50,000 expected views the middle is 37 USD; 'Software and AI' topics 53 USD. A whole video about the product costs about 1.5 to 2 times a mention. At 14,000 views: mention 224 to 560 USD (16 to 40), dedicated about 336 to 1,120 USD; at 37 USD, 518 mention and about 780 to 1,040 dedicated; at 53 USD, 742 mention and about 1,110 to 1,480 dedicated.
3. Lemniscate Agency, published 2026-10-15, updated 2026-12-02, https://lemniagency.com/articles/youtube-sponsorship-rates-pricing-guide-2026. 'Compiled rate card data' for North America and Europe on 30-day median views; an agency selling creator representation. B2B SaaS and developer tools: 40 to 75 USD per 1,000 views. At 14,000 views: 560 to 1,050 USD for a 60 second integration; its 5,000 to 25,000 view tier lists 500 to 1,800 USD. The page's 3,800 to 8,000 USD 'average deal size (mid-tier)' applies to its mid-tier, defined as 25,000 to 100,000 average views, so it does not describe 14,000 views.
4. DevOps & AI Toolkit's own published price list, https://devopstoolkit.live/sponsor/faq/index.html (a real creator, listed price, not a quote to us): 3,000 USD for a broader-topic video featuring a product, 5,000 USD for a dedicated video. Its last 10 uploads have a median of 4,226 views, which is 710 USD and 1,183 USD per 1,000 views. This shows that some creators price far above these benchmarks; it is not evidence for Dana.

Conflict and range: the sources agree on roughly **330 to 2,100 USD** for a dedicated video at 14,000 views (low: 1of10 16 USD x 14 x 1.5 = 336; high: Lemniscate 75 USD x 14 x 2 = 2,100, applying 1of10's 2x multiplier to a mention figure). The upper quarter of CommonShake's asking prices for the 50k to 200k band is 2,700 USD. Not verified: whether Dana's rate card (if any) differs.

## Recommendation

**Counter.** (Pass if the creator will not come down near the range and cannot show verified views.)

Reasons:
- At the best-case 14,000 views, 6,500 USD is 464 USD per 1,000 views, about 14 times CommonShake's median 33 USD and about 9 times the 53 USD software-niche median in 1of10.
- It is 2.4 times the top of the sourced asking range (2,700 USD) and 3.1 times the highest figure computed above (2,100 USD).
- It is over the assumed 5,000 USD budget, and the base case costs about 884 USD per signup.
- The deliverable is solid for a technical audience (a dedicated 10 minute video), but the quote does not state link, usage rights or exclusivity, which affect value.
- Alternatives (sample): Sam Ops Weekly's 60 second integration at 428.57 USD per 1,000 views is not cheaper in a meaningful way; Lee Shorts is cheap per view but has no link in the description, so it cannot be measured.

Counter proposal: **2,000 USD flat** (CommonShake's median dedicated price for 50k to 1M channels), plus a **performance bonus of up to 700 USD** on tracked signups (rate to be set by the team), so the most we would pay is 2,700 USD, the top of the sourced asking range. Non-price asks: the link in the first lines of the description and a pinned comment; the link stays for 12 months; 30-day view and click data shared after publication; embed and share rights; no exclusivity.

## Counter message

Hi Dana, thanks for the quote. I'm [name] at Lattice, an open-source database migration tool, and we would be paying for this, so the video will be labelled as sponsored. We liked your recent backend videos. Before we agree, could you share your median views for your last 10 videos (not only the best ones) and what the link in the description includes?

Our budget is lower than 6,500 USD. In the public rate data we found (for example CommonShake's November 2026 compilation of 208 published prices, median dedicated video 2,000 USD for channels of 50k to 1M subscribers), we would offer 2,000 USD, plus a bonus of up to 700 USD tied to signups from a tracked link. We would also ask for the link at the top of the description, kept for 12 months, and a pinned comment. You keep full control of the content and your opinion, including criticism; we only ask that the facts about Lattice are correct, and we will give you an engineer for questions. If the numbers differ from what we found, tell us and we will adjust.

## Post-campaign measures

- One tracked link with UTM parameters (utm_source=youtube, utm_medium=sponsored, utm_campaign=dana-backend), nothing else changing in the docs funnel that month.
- Expected range from above (estimates): 1 to 23 signups, base about 7, from 49 to 392 clicks.
- Review at 7 days (views, clicks vs the 49 to 392 range) and at 30 days (signups, activated teams, cost per signup vs the 278 to 5,300 USD range).
- Decision rule set before publication: if signups at 30 days are below the Low case (about 1), do not rebook; if between Low and Base, ask for a second placement at a lower price; if at or above Base, consider a second video.
- Compare against the sample baseline (about 300 signups a month from organic traffic); a creator video that adds under 10 signups will not show up in the monthly total, so measure only tracked-link signups.

## Sources

https://commonshake.com/guides/youtube-sponsorship-rates/, https://1of10.com/blog/youtube-sponsorship-rates/, https://lemniagency.com/articles/youtube-sponsorship-rates-pricing-guide-2026, https://devopstoolkit.live/sponsor/faq/index.html, https://www.youtube.com/@CodeOpinion/videos and the ten watch-page URLs above. Samples (all FICTIONAL): `creator-quotes.md`, `monthly-funnel.csv`, `product-brief.md`.

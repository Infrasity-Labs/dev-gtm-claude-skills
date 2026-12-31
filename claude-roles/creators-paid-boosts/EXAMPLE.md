# Example run: Paid Boosts

A recorded run of `/creators-paid-boosts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> @pipelinepete's Lattice video did well. Should we run ads behind it, and if yes what is the plan? Our developers are backend engineers and platform leads.

## The result

# Paid boosts plan: @pipelinepete Lattice video (fictional creator, sample data)

STATUS: HOLD - not approved to run. The creator has not granted ad permission and no boost fee is agreed. The first action is the permission request in section 2. No ad was created, no budget spent. Lattice, @pipelinepete and all campaign numbers are sample data (fictional). The platform help pages in section 2 are real and were opened in this run.

## 1. Qualification check
| Test | Evidence | Result |
|---|---|---|
| Views at least at the creator's median | 13,500 views at 30 days (sample). The creator's median views per video: not available, no channel data in the sample files | Cannot confirm. Ask the creator for their last ten video view counts |
| Signups per click above site average | Video: 38 UTM signups / 410 clicks = 9.3% (sample, arithmetic mine). Site: 310 signups / 5,200 docs visits = 6.0% (sample brief). Different bases (clicks vs visits) so only an indicative comparison | Pass, indicatively (9.3% vs 6.0%) |
| No unresolved comments about errors | Comments on the fictional video cannot be read | Not checked. Must be checked on the live video before any spend |

Organic baseline derived from sample files: fee 2,400 USD gives 5.85 USD per click (2,400 / 410), 63.16 USD per UTM signup (2,400 / 38), or 54.55 USD per signup counting UTM plus promo code (2,400 / 44). Activated 9 of 44 signups attributed, 1 paid, sample numbers. Nothing here is from a real campaign.

Verdict: conditional go. Boost only after the median view check and the comment check pass.

## 2. Permission steps (platform: LinkedIn Thought Leader Ads)
Pages opened for this plan:
- https://www.linkedin.com/help/lms/answer/a5965137 (Create Thought Leader Ads in Campaign Manager, "Last updated: 2 months ago" on the page when read)
- https://www.linkedin.com/help/lms/answer/a1399568 (Thought Leader Ads)

What the pages say, in my words:
1. You need super admin, content admin or Sponsored Content poster access on the company Page, and creative manager access or higher on the ad account.
2. Create an ad set with objective brand awareness, engagement or video views, and an ad format that matches the post (video for a video post).
3. In Campaign Manager choose Browse existing content, then LinkedIn members, find the post, click Request approval, then Send. The member gets an email to approve. A member can approve one request or all pending and later ones, and can revoke later; on revocation the ad turns off immediately.
4. Eligibility: member profile must show full name, the post must be public; reposted content is not eligible, so the original author's post must be the one promoted; per the pages, 1st and 2nd degree connections are searchable in Campaign Manager and 3rd degree or beyond via Creator Marketplace.
5. The video must be posted natively on the creator's LinkedIn as an eligible video post. A YouTube link post is not a video post; whether a link post qualifies was not stated on the pages read, so: not verified.
6. A disclosure-of-endorsement help page exists (https://www.linkedin.com/help/lms/answer/a5338707); it is linked but was NOT opened, so its content is not verified here.

Meta partnership ads (ad code, account-level permission) and YouTube partnership options were NOT opened as primary pages in this run; only a summarised web search answer was seen. Not verified, so no Meta or YouTube steps are given.

Action list: (a) agree in writing with the creator: ad usage, duration, fee; (b) creator posts the video natively on LinkedIn; (c) send Request approval; (d) the creator may choose single approval, not auto-approval for all, to keep control.

## 3. Audience and targeting
Brief audience: backend engineers and platform leads, companies with 20 to 300 engineers. Three audiences:
- A: job titles: backend engineer, platform engineer, SRE, database engineer.
- B: seniority and titles: head of platform, VP engineering, engineering manager.
- C: skills and interests: PostgreSQL, MySQL, Go, database migrations.
Company size: use the bands the planner offers; the bands and the estimated audience sizes and prices were not seen (Campaign Manager not accessed), so estimates are "not run". Precise targeting narrows reach and raises cost; read the planner before launch.

## 4. Test design and budget
- Platform: LinkedIn, objective video views, one creative (the creator's original video post).
- Duration: 7 days.
- Three equal audiences A, B, C, one ad set each, one ad each.
- Budget cap: the weekly cap was not given. ASSUMPTION for planning, user to confirm: 30 USD per day in total, 10 USD per audience per day, total cap 210 USD for this sample run. Platform minimum daily budgets were not verified.
- Fee to the creator for ad rights: not agreed; add on top of the 210 USD.

## 5. Creative rules
- Use the creator's original post. No edits to content; any trim must be approved by the creator.
- Keep the creator's sponsorship disclosure on the post as published. Do not remove the sponsor label.
- Tracked link in the intro text: `?utm_source=linkedin&utm_medium=paid&utm_campaign=pete-boost` (the CTA button is not available for video posts per the second help page, so the link goes in the text).

## 6. Measures and rules
Compare to the organic baseline in section 1.
- Measures: cost per click, cost per signup, cost per activation.
- Stop rule, day 4: stop an audience if cost per signup is above the user's threshold. Proposed for the user to set: 80 USD (about 1.5 times the 54.55 USD sample baseline). User must confirm or replace.
- Scale rule: after day 7, scale only audiences with cost per signup at or below the baseline of 54.55 USD and at least 5 signups (proposed, user to set). Do not scale before the test result.

## 7. Licence and end date
- Licence terms: not agreed. Needed: ad-use scope, length, fee, who pays.
- End date: if launch is day 0, switch off on day 7. If a longer licence is agreed, set the end date to the licence end. Calendar reminder to switch off, and pay the boost fee after the creator confirms.

## Not run
No ad account opened, no planner estimates, no real campaign numbers, no live video comments read.

---
name: reddit-referral-traffic
description: "Produces an analysis of traffic that arrived from Reddit using analytics exports, split by post, subreddit and behaviour, with data quality caveats. Use when someone says \"how much traffic does Reddit send\", \"analyse Reddit referrals\" or \"which thread drove visits\"."
---

# Referral Traffic

Role: The Claude Reddit Marketer. Folder: Reporting.

## When to use
After posts or replies went live and the team has analytics access. Unlike the Lead Tracker (which follows people down the funnel), this skill looks at the sessions themselves: volume, source details and on-site behaviour.

## Inputs
- An analytics export covering the period, with source, medium, landing page, campaign, sessions and engagement, from the team's tool. If missing, ask for a CSV; the skill does not guess numbers.
- The activity log.
- Product brief for key pages (: docs, quickstart, pricing).

## Steps
1. Read the export and record the period, the tool, the filters and which fields exist. Rows outside the stated period are excluded and listed. Note limits (sampling, bot filtering, consent banners that hide users, the app and in-app browsers that appear as direct traffic).
2. Isolate Reddit traffic: referrers `reddit.com`, `old.reddit.com`, `out.reddit.com`, mobile app referrers shown by your tool, and UTM tagged sessions. Keep UTM and referrer counts separate and do not add them together if they overlap; if the export says the referrer view includes the UTM sessions, the difference is the untagged remainder, labelled as derived.
3. Break it down by day (align with post dates), by subreddit via campaign tags, and by landing page. Show sessions, engaged sessions or time on page as supplied, and conversions as supplied.
4. Compare the quality: Reddit sessions versus the site average for the same period on bounce or engagement, docs depth, and visits to quickstart or pricing. State figures from the export only. Compare only metrics that exist for both groups; if the export has a site-wide figure with no Reddit equivalent (for example quickstart visits), write "not comparable" rather than approximate it from landing pages.
5. Look for the shape of each spike: a post spike usually decays within 48 hours; a replies-driven trickle persists. If replies show a single dated row each, say the export cannot show a trickle. Note any long tail traffic from threads still being read, and whether it came from search or AI citations if your tool can show it.
6. Check data quality: sessions with no referrer, a share that is likely Reddit app traffic, small sample sizes, and bots. Say what percentage is unattributed if the export shows it.
7. Write the findings: three things that worked, three that did not, and what tracking to add (UTM discipline, a landing page per subreddit).

## Output
`reporting/referral-traffic-<date>.md`: data source and limits, the Reddit sessions table by day, subreddit and landing page, quality comparison, spike analysis, data quality notes and the three plus three findings with the tracking recommendations.

## Done when
- [ ] Every figure comes from the supplied export, with the period stated.
- [ ] UTM and referrer counts are not double counted.
- [ ] Reddit quality is compared with the site average using the same metrics.
- [ ] Data limits and unattributed shares are listed.
- [ ] Recommendations include specific tracking changes.

## Do not
- Estimate sessions or conversions that the export does not contain.
- Claim causation from timing alone.
- Include user-level personal data.
- Compare periods of different lengths without normalising.

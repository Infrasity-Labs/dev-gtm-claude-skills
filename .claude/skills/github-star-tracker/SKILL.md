---
name: github-star-tracker
description: "Builds a star and fork tracking sheet with weekly deltas, spike annotations and growth quality checks from GitHub data. Use for \"track our stars\", \"why did stars jump\" or \"star growth report\"."
---

# Star Tracker

Role: The Claude GitHub Marketer. Folder: Metrics.

## When to use
Stars are a vanity metric unless tied to events. The team needs a trend, the causes of spikes and a check that growth is not driven by bots or giveaways.

## Inputs
- Repo URL and star history source: GitHub API stargazers with timestamps, or weekly numbers.
- Event log of launches, posts, releases, mentions. Ask for the dates; otherwise look at release dates in Releases. If none can be found, every spike is "cause unknown".
- Optional: competitor repos to compare. If none given, pick 2 to 3 real public repos in the same category and say how you chose them.

## Steps
1. Collect weekly star and fork counts from provided data, or for any public repo from the star history endpoint (`GET /repos/{owner}/{repo}/stargazers/history`, weeks run Sunday to Saturday, works without auth per the GitHub REST starring docs) and the repo page for the current total. Unauthenticated calls are limited to 60 per hour per IP, so say so. Record the source for each number. Stars are cumulative totals, so a weekly delta is the number of stars added; drop the current partial week.
2. Compute week-over-week delta (this week minus last week) and percent change (delta divided by last week), and a 4-week moving average of the previous four weekly deltas (excluding the current week). Show the formulas and say "not enough weeks" where fewer than four prior deltas exist.
3. Flag spikes as weeks with a delta above 2 times that moving average and look for the cause in releases, social posts, HN or Reddit. Link the evidence you found; otherwise mark "cause unknown". If no week qualifies, say "no spike" and do not invent one.
4. Quality check: since July 2026 the List stargazers endpoint and the /stargazers page are limited to repo admins and collaborators (GitHub REST starring docs and changelog of 2026-06-30), so this step needs a token the user supplies at runtime for a repo they admin. Sample 30 to 50 recent stargazers, one public profile call each: share with no public repos, no followers, or an account created within 30 days of starring. Report only aggregates, no logins or names; state sample size and caveats; do not accuse individuals. Without such access, or for a third-party repo, write "not executed" and the reason. Never scrape the /stargazers page.
5. Compare to 2 to 3 comparable repos by public star counts and release cadence, with URLs and dates fetched. Counts that were not fetched are "not verified".
6. Add conversion context: stars to clones to signups using the supplied numbers, with the ratio formulas.
7. State the three actions the data suggests and the next measurement date.

## Output
Write `metrics/star-tracker-<date>.md`: Data table, Formulas, Spike annotations, Quality check, Comparison, Conversion context, Actions.

## Done when
- [ ] Weekly counts include sources and formulas for deltas and moving average.
- [ ] Spikes are annotated with evidence or "cause unknown".
- [ ] The quality check states sample size and caveats.
- [ ] No number appears that is not in the data or fetched pages.

## Do not
- Do not buy or encourage star swaps or giveaways for stars.
- Do not accuse a user of being a bot.
- Do not extrapolate trends beyond the data.

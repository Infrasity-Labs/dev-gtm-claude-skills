---
name: cmo-star-tracker
description: "Sets up and reads a GitHub star and repository traffic tracker: growth, spikes mapped to causes, referrers, and conversion toward installs, with a weekly log. Use when someone says 'track our GitHub stars', 'what drove the star spike' or 'is GitHub growth turning into usage'."
---

# Star Tracker

Role: The Claude Devtool CMO. Folder: GitHub.

## When to use
The team watches the star count but cannot say what caused changes or whether stars lead to usage. They need a lightweight tracker with annotated events and honest limits. Stars are a weak signal, so the tracker pairs them with real adoption proxies.

## Inputs
- Repo URL and access to public data (star history, releases, forks, issues, pull requests). Prefer a star export or snapshot log from the user (CSV of date and total stars) when there is one. If the repo cannot be read (private), use only what the user pastes and mark the rest "not available". A real public repo may be used as a clearly labelled stand-in to show the method, never as the user's data.
- Traffic data (views, clones, referrers) needs write or push access to the repo (the API returns 403 otherwise) and covers only the last 14 days (https://docs.github.com/en/rest/metrics/traffic), so it must be logged weekly. If the user is not a maintainer or pastes nothing, mark it "not available".
- Event calendar: posts, launches, releases, newsletter mentions, with URLs if they exist. If missing, ask for the last 10 dated events.
- Adoption proxies: package downloads, docker pulls, docs visits, signups. Mark anything missing.

## Steps
1. Collect star history for the last 90 days and state the method and the date you ran it. Order of preference: the user's export; then the public weekly endpoint `GET /repos/{owner}/{repo}/stargazers/history` (stars created per week plus a `days` array; read it page by page, newest first, until you pass the cutoff); then `GET /repos/{owner}/{repo}/stargazers/count` for the current total. The per-user stargazers listing with timestamps is limited to admins and collaborators (see https://docs.github.com/en/rest/activity/starring), so do not rely on it. If everything fails, write "star history not available", record today's count as the day-0 baseline, and tell the user to log it weekly from now on.
2. Build the table: week start date, new stars per week, total stars (work backwards from the current count, or use the export), and the source of each row. Use only public API calls or the user's data, respect rate limits (60 requests an hour unauthenticated; use `gh api` if logged in) and never scrape pages. If star history is not available, build the same table for the best dated public proxy (downloads per week, forks created per week) and label it "proxy, not stars".
3. Map the 3 biggest spikes to events. A spike is mapped only when you opened a source dated in that week (post, release page, newsletter) and recorded its URL. A calendar entry without an opened source is a hypothesis: write "cause unknown, calendar suggests X". Also check the repo's releases list for the same weeks.
4. If the user supplies traffic data, record top referrers and unique visitors. Otherwise write "not available" and name the permission needed.
5. Add adoption proxies next to stars. Compute ratios only on the same period, or on two cumulative numbers taken on the same date. Show each formula and its input numbers, for example new stars per 100 docs visits = new stars in the month / docs visits in the month x 100. Label mixed periods "not comparable" and skip them.
6. Check quality signals for the period: forks, issues opened by non-maintainers, pull requests from outside contributors (the `author_association` field helps, but "contributor" can include staff), releases. Note repo policies that change the meaning, such as a README that does not accept outside pull requests.
7. Write 3 findings and 3 actions, then the weekly routine: 15 minutes, same day, same sources, logging in the same table. If history was missing, the first action is to start the log (one snapshot a week, or a scheduled workflow that stores the count).

## Output
Write `github/star-tracker-<date>.md` with sections: Method and data limits, Star table, Spike analysis with URLs, Referrers, Stars versus adoption table, Quality signals, Findings and actions, Weekly routine.

## Done when
- [ ] The method for collecting star data is stated.
- [ ] Spikes are mapped to a source with a URL or marked 'cause unknown'.
- [ ] Metrics that cannot be accessed are marked 'not available'.
- [ ] Ratios show the formula and input numbers.
- [ ] A weekly routine and 3 actions are given.

## Do not
- Do not suggest buying stars, star-for-star exchanges or incentives.
- Do not treat stars as users or revenue.
- Do not invent traffic data or star history.
- Do not scrape private data or ignore rate limits.
- Do not present proxy data as stars.

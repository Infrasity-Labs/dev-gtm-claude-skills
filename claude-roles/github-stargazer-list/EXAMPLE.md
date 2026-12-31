# Example run: Stargazer List

A recorded run of `/github-stargazer-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Who is starring or contributing to Lattice? Find which companies use us so we can understand our market. Research only, no cold email.

## The result

# Stargazer list: Lattice (method demonstrated on a real stand-in)

Date: 2026-12-29. Lattice repo is FICTIONAL, so every Lattice fetch is "not executed". Method, rules and the shape of the list are shown with a stand-in: github.com/golang-migrate/migrate, a real public repo that is not ours. Its results say nothing about Lattice.

## Rules followed (pages opened)
- GitHub Acceptable Use Policies, https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies : scraping means extracting information with a bot or crawler and "does not refer to the collection of information through our API". Section 7: you "may not use information from the Service (whether scraped, collected through our API, or obtained otherwise) for spamming purposes, including for the purposes of sending unsolicited emails to users or selling personal information". Section 4 bars bulk promotion and unsolicited solicitation.
- GitHub Terms of Service, section H API Terms, https://docs.github.com/en/site-policy/github-terms/github-terms-of-service : the API may not be used "to download data or Content from GitHub for spamming purposes, including for the purposes of selling GitHub users' personal information". Tokens may not be shared to exceed rate limits.
- Rate limits, https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api : unauthenticated requests are limited to 60 per hour per IP. Each profile costs one request, so a 300-profile sample needs a token.
- Our rules: public data only, official API only (no page scraping), no emails collected or stored, no personal details in the deliverable, no cold outreach.

## Important access change
Since July 2026 the stargazers listing is limited to repo admins and collaborators (https://docs.github.com/en/rest/activity/starring ; https://github.blog/changelog/2026-06-30-upcoming-access-restrictions-to-public-api-endpoints-and-ui-views/). Verified: an unauthenticated `GET /repos/golang-migrate/migrate/stargazers` returned HTTP 401 "Requires authentication" on 2026-12-29. So for Lattice the stargazer list needs the team's own admin token supplied at runtime. Without it, the public sources are contributors, forks and issue or PR participants.

## Sample method
- Lattice stargazers: not executed (fictional repo; admin token not available).
- Stand-in: `GET https://api.github.com/repos/golang-migrate/migrate/contributors?per_page=30` (the 30 top contributors by commits, NOT recent stargazers, 2026-12-29), then one public profile call per login (30 calls, unauthenticated, rate limit reached 10 remaining). Fields read: company, location present or not, bio present or not, public email present or not, public repo count. Logins were never written to disk; the temporary file of profile fields was deleted.
- Caveat: top contributors are maintainers and long-term users, a biased sample; 30 profiles are too few for any share to be reliable.

## Organisation clusters (stand-in, aggregates)
| Cluster | People | ICP fit (Lattice brief) | Evidence URL |
|---|---|---|---|
| Profiles with a company field | 8 of 30 (27%) | not assessed: 8 distinct organisations, 1 person each | https://api.github.com/repos/golang-migrate/migrate/contributors?per_page=30 |
| Unaffiliated (no company field) | 22 of 30 (73%) | not assessed | same |
| Organisations with 2 or more people | 0 | none | same |

Organisation names are not listed because every one has a single person, and a lone company name identifies an individual. Public contact email shown on profile: 0 of 30. Usage evidence (repos that import the product): not searched in this run.

What the Lattice run would add: ICP fit per cluster from the brief (engineering team of 20 to 300, backend), counts of stargazers, forkers and contributors per organisation, and a code-search link to a public repo importing Lattice where it exists.

## Outreach options (opt-in, non-intrusive)
1. A thank-you post in the repo's Discussions inviting teams to share how they use Lattice.
2. A public invitation (pinned issue or Discussions) to a user call, with a sign-up form people fill in themselves.
3. A public note on an issue where a company already described their use case, asking if they would like a call. No DMs, no email.
4. Anyone who replies is added to the research list by their own choice.

## Data retention note
Raw profile fields were held in a temporary file (logins only in memory), then deleted on 2026-12-29. Kept: aggregate counts above only. For a real run keep handles and public fields for at most the research period, delete on request, and never store emails.

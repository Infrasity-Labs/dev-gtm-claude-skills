---
name: github-stargazer-list
description: "Builds an ethical list of public organisations and roles among a repo's stargazers and contributors for outreach and research, using only public data. Use for \"who is starring our repo\", \"find companies using us\" or \"stargazer research\"."
---

# Stargazer List

Role: The Claude GitHub Marketer. Folder: Metrics.

## When to use
Stargazers and forkers can reveal who uses a tool. The list helps community and sales outreach, but only from public profile data, with respect for privacy and without scraping or contacting people who did not opt in.

## Inputs
- Repo URL. Since July 2026 the stargazers listing is limited to repo admins and collaborators, so for a repo the user admins use the stargazers endpoint with a token supplied at runtime. For any other repo, the public sources are contributors, forks and public issue or PR participants. If the repo cannot be opened, write "not executed" for fetch steps; deliver rules, method and outreach options. A clearly labelled real public stand-in repo may demonstrate the method.
- Purpose and outreach policy. Ask for the purpose; default to market research only and no cold email.
- ICP from the brief.

## Steps
1. Read GitHub's Acceptable Use and API terms on user data and record URLs. State the rules you will follow: public data only, no scraping outside the API, no private emails.
2. Fetch people via the API, paginated, rate limits observed: stargazers (admin token needed) or, without admin access, `/contributors`. Each profile costs one request; unauthenticated access allows 60 requests per hour, so sample 30 recent ones without a token, up to 300 with a token the user supplies at runtime. Record the date, endpoint and count.
3. For each profile, collect only public fields: company field, bio, location and public repos relevant to the stack. Keep raw logins only in a temporary file. Do not collect emails and never harvest them.
4. Normalise company names and cluster by organisation; mark ICP-fit per cluster (size, engineering team, backend) from the brief, or "not assessed" with no brief. Count profiles with no company as "unaffiliated".
5. Highlight organisations with several stargazers, contributors or forks, and those with public usage evidence (their repos that import the product), with the URL. With a small sample, most clusters have one member: say so.
6. Propose outreach that is opt-in: a thank-you in Discussions, an invitation to a user call, or a note on a public issue; never cold DMs.
7. Delete the raw profile data after producing the aggregated list, or store only handles and public fields, and note retention. In the output, name only organisations with 2 or more people; count singletons in aggregate, since a lone company name can identify one person.

## Output
Write `metrics/stargazer-list-<date>.md`: Rules followed, Sample method, Organisation clusters (count, ICP fit, evidence URL), Outreach options, Data retention note.

## Done when
- [ ] The data rules are cited and followed (public data and API only).
- [ ] Clusters show counts and evidence URLs.
- [ ] Outreach options are opt-in and non-intrusive.
- [ ] No private or harvested email addresses appear.

## Do not
- Do not scrape pages outside the API.
- Do not list individuals as sales targets with personal details.
- Do not contact stargazers unsolicited by DM or email.

---
name: github-repo-audit
description: "Produces a scored audit of an organisation's public GitHub repos and picks the ones that should drive adoption. Use when someone says \"which of our repos matter\", \"audit our GitHub org\" or \"where should we spend repo effort\"."
---

# Repo Audit

Role: The Claude GitHub Marketer. Folder: Repo Strategy.

## When to use
A founder, DevRel lead or maintainer has a GitHub org with several repos and little time. They need a ranked view of which repos earn effort, which to archive or merge, and which to fix first. Run it before planning any README, example or launch work.

## Inputs
- GitHub org or repo URLs (ask for the org name if missing).
- Product brief: what the product does, ICP, current goal (stars, signups, activation). Ask one question if no goal is given; otherwise assume "signups from developers".
- Optional: traffic and clone numbers from the Insights tab (needs push access, so an outside auditor cannot see it). If absent, mark those columns "not provided" and never estimate.
- For a test or demo, audit a real small org instead and say so; if you must use supplied data, label every value "based on supplied data" and mark the live page "not verified".

## Steps
1. Open every repo page and its README, Releases, Issues, Insights (if visible) and last commit date. Record every URL you opened. The public GitHub API pages (for example `https://api.github.com/repos/<org>/<repo>`) count as opened pages when you cite them; use them for exact pushed dates, topics and release dates. Read issue and PR counts separately, because the API field `open_issues_count` adds them together.
2. Build a table with one row per repo: purpose, last commit, last release, open issues, open PRs, stars, forks, license, README first-screen quality (clear one-line promise, install command, demo, 1 to 5), topics set (yes/no).
3. Classify each repo: Core (the product), Gateway (examples, starters, integrations a newcomer would reach first), Support (SDKs, plugins), or Dead weight (stale, duplicated, unclear purpose).
4. Score each non-dead repo 1 to 5 on three questions: would a target developer find it (search, topics, links from docs), would they get value in under 10 minutes, and does it point to the product with a next step. State the evidence for each score in one phrase.
5. Compute fix priority as (6 minus the lowest score) times strategic weight (Core 3, Gateway 2, Support 1), so a weak, important repo ranks first. Show the arithmetic per repo. Ties go to the repo with more inbound traffic when numbers exist.
6. Write the single highest-leverage fix, the effort (hours, days) and the success metric for each of the top 3 repos. If the org has fewer than 3 live repos, give the top 3 fixes for the highest-ranked repo or repos instead and say so. For Dead weight repos recommend archive, merge or pin-down with a reason; if a repo is already archived, say "keep archived" and check that its README points to the live repo.
7. List risks you could not verify (private repos, hidden Insights) under "Not verified".

## Output
Write `repo-strategy/repo-audit-<date>.md` with: Summary (3 sentences), Audit table, Classification and scores with evidence, Ranked priority list, Top 3 fixes with effort and success metric, Archive or merge candidates, Not verified, Sources (URLs opened).

## Done when
- [ ] Every repo in the org (or the ones given) has a row with real values pulled from opened pages.
- [ ] Each repo has a class and scores with a one-phrase evidence note.
- [ ] The ranking shows the priority arithmetic, and the top 3 repos (or top 3 fixes, when the org has fewer than 3 live repos) have a fix, effort and a metric.
- [ ] Missing data is marked "not provided" or "not verified", and all opened URLs are listed.

## Do not
- Do not invent star counts, traffic or dates; copy only what the page shows.
- Do not recommend deleting repos; recommend archiving with a README pointer.
- Do not score a repo you did not open.

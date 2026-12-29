---
name: github-use-case-map
description: "Maps the jobs developers hire a product for to the repos, examples and README sections that should prove each one. Use for \"what use cases should our repos cover\", \"map our examples to use cases\" or before commissioning example repos."
---

# Use-Case Map

Role: The Claude GitHub Marketer. Folder: Repo Strategy.

## When to use
The team has a product and a few examples but no view of which use cases are covered, which are missing and which matter most. The output feeds the repo roadmap and example repo skills.

## Inputs
- Product brief and docs URL. Ask for the docs link if missing.
- List of existing repos, examples and docs guides. If missing, discover them from the org page and docs nav.
- Optional: issues or sales calls that mention use cases. If none, rely on research and label the use-case list "hypothesis".
- Never mix the two without labels.

## Steps
1. Read the docs and README. Extract every stated capability and each "how do I" guide. Record URLs.
2. Search GitHub issues and discussions of the product (and two named competitors, researched fresh) for phrases like "how do I", "use with", "migrate from". The GitHub search API (`https://api.github.com/search/issues?q=repo:<org>/<repo>+...`) is acceptable: cite the query URL, and record the counts and issue URLs you actually saw. If the API rate-limits you, say which queries were not run.
3. Write 8 to 15 use cases as "When [situation], I want to [job], so I can [outcome]". Group them into: getting started, framework integration, CI and automation, migration from a competitor, production hardening.
4. For each use case record: who has it (persona), evidence (URL or "hypothesis"), existing asset (repo or doc link or none), and quality of that asset (working, stale, missing). Mark an asset "stale" only when you saw an old date or a broken instruction; if you could not check freshness, write "working (freshness not verified)".
5. Score demand 1 to 5 from the evidence (issue thumbs, repeated questions, docs page requests if provided) and effort 1 to 5 for building a proof repo.
6. Draw a 2x2 in text (demand against effort) and label quadrants: Build now, Plan, Quick fill, Skip.
7. List the 5 gaps with highest demand and no working asset, each with a proposed repo name. If fewer than 5 gaps exist, list all of them and say so.

## Output
Write `repo-strategy/use-case-map-<date>.md`: Use-case table (use case, persona, evidence, asset, status, demand, effort), 2x2 grid, Top 5 gaps with proposed repo names, Hypotheses to validate, Sources.

## Done when
- [ ] At least 8 use cases in the stated format, each with persona and asset status.
- [ ] Evidence column contains an opened URL or the word "hypothesis".
- [ ] The 2x2 and the top 5 gaps are present and follow from the scores.
- [ ] Competitor information, if used, comes from pages opened and listed in Sources.

## Do not
- Do not pad with generic use cases that nobody asked for.
- Do not count a stale example as covered; mark it stale.
- Do not quote issue counts you did not read.

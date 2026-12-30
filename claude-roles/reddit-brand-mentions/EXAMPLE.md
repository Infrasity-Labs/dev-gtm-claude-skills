# Example run: Brand Mentions

A recorded run of `/reddit-brand-mentions` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice (FICTIONAL open-source migration CLI, product-brief.md). Run our brand mention sweep on Reddit and tell me what needs action. Brand terms: Lattice, Lattice Cloud, lattice-sample, lattice-sample.example, github.com/lattice-sample/lattice, "shadow run". We also pasted five mentions from our alert inbox (sample-mentions.md, all fictional).

## The result

# Brand mentions report (date: 2026-12-29)

Two parts. Part A is the Lattice sweep: Lattice is FICTIONAL, so the live search is expected to find nothing real and the five pasted mentions are "based on sample data". Part B is a live demonstration on a real public brand (Bytebase), read only, to show the method on real pages. No previous report exists, so there is no baseline.

## 1. Search log

| # | Query | URL | Date run | Result |
|---|-------|-----|----------|--------|
| 1 | lattice-sample.example (domain) | https://www.reddit.com/search/?q=lattice-sample.example&sort=new | 2026-12-29 | 7 listings, titles unrelated (e.g. Playwright CI, plumbing). None names Lattice: zero real hits. Listings checked by title only, none opened |
| 2 | lattice-sample | https://www.reddit.com/search/?q=lattice-sample&sort=new | 2026-12-29 | 7 listings, unrelated (tile, caving story, crypto weekly). Zero real hits |
| 3 | lattice migration cli shadow run | https://www.reddit.com/search/?q=lattice%20migration%20cli%20shadow%20run&sort=new | 2026-12-29 | 7 listings, unrelated (game ports, X-Men, trains). Zero real hits |
| 4 | latice migrate cli (misspelling) | https://www.reddit.com/search/?q=latice%20migrate%20cli&sort=new | 2026-12-29 | 7 listings; unrelated open-source CLI posts. Zero real hits |
| 5 | bytebase (live demo) | https://www.reddit.com/search/?q=bytebase&sort=new | 2026-12-29 | 7 listings: 4 opened and contain the term; 2 opened and do not (r/selfhosted, r/pwnhub); 1 Spanish-language listing not opened and not counted |
| 6 | bytbase (misspelling) | https://www.reddit.com/search/?q=bytbase&sort=new | 2026-12-29 | no results rendered (no match or throttling, not verified) |
| 7 | bytebase.com (domain) | https://www.reddit.com/search/?q=bytebase.com&sort=new | 2026-12-29 | no results rendered (not verified) |
| 8 | dbhub bytebase | https://www.reddit.com/search/?q=dbhub%20bytebase&sort=new | 2026-12-29 | no results rendered (not verified) |

Not run: `site:reddit.com` web searches. The search tools reported reddit.com not accessible or returned nothing, so this is "not verified". Reddit's JSON and RSS endpoints returned 429 and 403; old.reddit.com is login-walled. Pages were read through a headless browser.

## 2A. Lattice: live mentions

None found. 0 live mentions in window. Reddit search is fuzzy, so this is "no real hits in four queries", not proof that nobody mentioned Lattice.

## 2B. Lattice: pasted mentions (based on sample data, "pasted, not opened", no URL or date)

| id | where | Type | Quote (under 25 words) | Action | Owner |
|----|-------|------|-----------------------|--------|-------|
| M1 | r/sample_devops comment | Praise (with a docs-time complaint) | "the shadow run caught a lock I would have shipped. Docs setup took me 30 minutes though." | Thank without replying; send the 30 minute setup remark to docs | Marketer (thanks), docs lead (setup time) |
| M2 | r/sample_postgres post | Complaint or bug (question) | "Lattice rollback did not fire on my MySQL 5.7 test, is that supported?" | Route to support, public holding reply with disclosure (use reddit-support-handoff) | Support lead, marketer drafts reply |
| M3 | r/sample_backend comment | Comparison (skeptical) | "Flyway is fine, no reason to move. Lattice looks like marketing." | Leave alone; do not argue | Marketer (no action) |
| M4 | r/sample_devops comment | Not a brand mention: names only Atlas | "Atlas has better declarative diffs than anything else I tried." | Send to rival research (reddit-rival-mentions); not counted as a Lattice mention | Marketer |
| M5 | r/sample_golang comment | Question | "Lattice pricing page says 40 per seat, is the CLI really free?" | Reply with disclosure; answer from product brief (core is Apache-2.0, free; Cloud is per seat) | Marketer, reviewed by founder |

## 2C. Live demonstration on a real brand (Bytebase): opened pages

Window 2026-09-30 to 2026-12-29. Dates are the page timestamps. Author role only; no profiles opened.

| # | URL | Subreddit | Date | Type | Short quote | Action | Owner |
|---|-----|-----------|------|------|-------------|--------|-------|
| L1 | https://www.reddit.com/r/PostgreSQL/comments/1yngno4/how_do_you_review_postgres_schema_changes_as_a/ | r/PostgreSQL | 2026-12-17 | Comparison (named among options in a post by another tool's author, who discloses it) | "PRs, a DBA, Atlas or Bytebase linting, nothing?" | Leave alone; question is to the community, already two replies | Community marketer |
| L2 | same URL as L1 (comment) | r/PostgreSQL | 2026-12-17 | Neutral reference; commenter looks vendor-affiliated (same username says in L5 "I run marketing at Bytebase") | "I am working in the similar area. pgschema and bytebase." | Leave alone | Community marketer |
| L3 | same URL as L1 (reply by post author) | r/PostgreSQL | 2026-12-17 | Praise | "Big respect for what you've built with Bytebase and pgschema." | Thank without replying (not our thread, directed at a vendor commenter) | Community marketer |
| L4 | https://www.reddit.com/r/mcp/comments/1yg08ze/selfhosted_mcp_server_for_multiple/ | r/mcp | 2026-12-08 | Comparison (listed in a tool roundup) | "DBHub (Bytebase)" | Leave alone; add term "DBHub" | Community marketer |
| L5 | https://www.reddit.com/r/aws/comments/1yhfaoy/aws_reinvent_2026_swag_from_both_sides_of_the/ | r/aws | 2026-12-10 | Neutral reference; own-brand post by vendor staff with disclosure and domain link | "I run marketing at Bytebase" | Leave alone | Community marketer |
| L6 | https://www.reddit.com/r/BestGitHubRepos/comments/1x8797h/bytebase_database_governance_built_for_humans_and/ | r/BestGitHubRepos | 2026-10-17 | Neutral reference (third-party repo roundup quoting the README) | "Database governance built for humans and agents: controlling changes and access across every major database." | Leave alone; star and release numbers in it are not verified here | Community marketer |

Opened but not mentions (term absent from page text): https://www.reddit.com/r/selfhosted/comments/1vbjxgh/switched_to_lightweight_monitoring_stack_from/ and https://www.reddit.com/r/pwnhub/comments/1y4svl5/cve_daily_brief_20261125/ (search false positives).

## 3. Priority list

Priority rules: unanswered question under 48 hours old, public bug report, wrong claim on security, pricing or licensing.

- Lattice (sample data): M2, public bug report about rollback on MySQL 5.7 plus an open question; age unknown in the sample, so treat as urgent. M5, pricing and licence question, unanswered; age unknown, treat as urgent because a wrong licence impression costs signups.
- Live demo (Bytebase): none. The only question (L1) is a general one to the community, is 12 days old and already has replies; L1 to L6 contain no bug report or wrong claim.

## 4. Counts

Lattice, pasted (5 items): Praise 1, Complaint or bug 1, Comparison 1, Question 1, Not a brand mention 1. By subreddit: one each in r/sample_devops (2), r/sample_postgres, r/sample_backend, r/sample_golang.

Live demo (6 mentions in 4 threads): Comparison 2, Neutral reference 3, Praise 1. By subreddit: r/PostgreSQL 3, r/mcp 1, r/aws 1, r/BestGitHubRepos 1. Small sample, no baseline, so no trend can be claimed.

## 5. Recall spot-check and added terms

Three mentions rechecked against the search terms:
- L4 "DBHub (Bytebase)": found by the term "bytebase". It would not be found by a search for the product's project name alone, so "DBHub" was added.
- L5: found by "bytebase"; the post also carries the domain bytebase.com, but the domain search (query 7) rendered nothing, so domain coverage is "not verified".
- M1 (sample): contains "Lattice" and "shadow run", both in the term list.

Terms added: "Lattice Cloud", "lattice migrate", "lattice plan", "github.com/lattice-sample/lattice" (command names are assumptions from the brief; the real CLI names should be confirmed), "latice", "lattis" (misspellings, query 4 found nothing), and for the demo "DBHub", "bytbase". Terms to avoid on their own: the bare word "lattice" is an ordinary English word and returns unrelated posts, so always pair it with "migration", "CLI" or "shadow run".

## 6. Limits

Live Lattice coverage is zero by construction (fictional brand). Search listings other than the opened pages were seen by title only. Reddit's fuzzy search and the failed domain query mean recall is not proven.

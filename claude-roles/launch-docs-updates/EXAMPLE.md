# Example run: Docs Updates

A recorded run of `/launch-docs-updates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 launches in six weeks. Our docs quickstart takes about 25 minutes to a first successful run, according to users. Can you audit the docs against the launch and give me a prioritized change list so launch traffic does not bounce? Do not touch the live docs.

## The result

# Docs updates audit: stand-in run on the Atlas quickstart (2026-12-29)

STAND-IN NOTICE: Lattice's docs site is fictional and cannot be audited. This run audits the real Atlas quickstart (https://atlasgo.io/getting-started) to exercise the method. Findings are about Atlas docs and are not Lattice facts. Lattice figures (the 25 minute quickstart) are based on sample data and are not measured. No live docs were changed.

Environment of the walkthrough: Mac arm64 with a developer toolchain, not a clean machine or container. Atlas binary downloaded from https://atlasbinaries.com/atlas/atlas-darwin-arm64-latest into a temporary folder; `atlas version` reported `v1.4.9-c526060-canary`. Database: SQLite (the page offers a SQLite tab). Not run: `curl -sSf https://atlasgo.sh | sh`, Homebrew, Docker image and every Docker-backed PostgreSQL, MySQL, SQL Server and ClickHouse path (the Docker daemon was not running), `atlas login` (needs a browser), Atlas Pro features, CI/CD steps, Windows.

## Launch path with URLs and timings

Timings are the HTTP load time from this machine for a plain fetch (not full browser render), recorded 2026-12-29. Step timing for the quickstart itself is in the walkthrough log.

| # | Page on the path | URL | Opened | Load time | Note |
|---|---|---|---|---|---|
| 1 | Landing | https://atlasgo.io/ | yes, HTTP 200 | 2.0 s | banner announces v1.4 |
| 2 | Install (Step 1 of the quickstart) | https://atlasgo.io/getting-started | yes, 200 | 0.6 s | several install methods in tabs (script, Homebrew, Docker, Windows, CI, manual) |
| 3 | Quickstart and first success | https://atlasgo.io/getting-started (Steps 3 to 5) | yes, read in full and run | see log | page says "about 5 minutes" |
| 4 | New feature page (v1.4 headline) | https://atlasgo.io/guides/security-scan | yes, 200 | 1.4 s | states `atlas security scan` requires Atlas Pro |
| 5 | Release post | https://atlasgo.io/blog/2026/11/17/atlas-v1-4 | yes, 200 | 2.0 s | |
| 6 | Pricing | https://atlasgo.io/pricing | yes, 200 (nav text read, plans not analysed) | 0.5 s | |
| 7 | Support | https://atlasgo.io/support and https://github.com/ariga/atlas/issues | yes, both 200 | 1.8 s, 0.9 s | Discord link not tested |
| 8 | Changelog, FAQ, troubleshooting | https://atlasgo.io/changelog, https://atlasgo.io/faq, https://atlasgo.io/versioned/troubleshoot | yes, all 200 | not timed | changelog top entry: v1.4.8, Dec 25, 2026 |

Link test: I extracted 141 absolute and site-relative `href` values from the quickstart page HTML and requested each. 137 returned 200 after redirects. The 4 others were resource-hint hosts in the page head (assets.calendly.com 403, an Algolia DSN host 404, fonts.gstatic.com 404, googletagmanager.com 404), not navigable links, so no broken doc link was found. Search for old product terms (`ariga.io`, `v0.`, `atlas cloud`) in the page text: no matches.

## Walkthrough log (SQLite path, command time only; reading time not measured)

| Step | What I did | Result | Time |
|---|---|---|---|
| 1 Install | Downloaded the macOS arm64 binary from the page link; ran `atlas version` | OK. Not run: the curl script, Homebrew, Docker | 8.0 s download |
| 2 Log in | Skipped (page says "You can continue this guide without logging in") | not run | n/a |
| 3 Define schema | Created `schema.sql` from the SQLite tab | OK | n/a |
| 4 Database | `export DATABASE_URL="sqlite://myapp.db"` | OK | instant |
| 5a Apply schema | `atlas schema apply --url ... --to file://schema.sql --dev-url "sqlite://dev?mode=memory"` with `--auto-approve` | OK. 2 statements, matches the page's SQLite sample | 1.5 s |
| 5b Inspect | `atlas schema inspect --url ... --format '{{ sql . }}'` | OK, but prints "Notice: Skipping triggers... Upgrade to Pro" first | 4.5 s |
| 5c Schema change and apply | Added `blog_posts`, ran apply again | OK, 1 statement, matches the page | 1.3 s |
| 6a Generate migration | `atlas migrate diff initial ...` | OK, created `migrations/20261228200706_initial.sql` and `atlas.sum` | 1.2 s |
| 6b Lint | `atlas migrate lint --dev-url "sqlite://dev?mode=memory" --latest 1` | FAILED: "Abort: Starting with v0.38, 'atlas migrate lint' is available only to Atlas Pro users" | 4.7 s |
| 6c Apply | `atlas schema clean --auto-approve`, then `atlas migrate apply` | OK, 3 statements | 0.5 s, 0.3 s |
| 6d Second migration | Added `updated_at`, `atlas migrate diff add_updated_at`, `atlas migrate apply` | OK, but the generated SQL is a table rebuild, not the single ALTER TABLE the page describes (see finding 2) | 1.9 s, 0.4 s |

Not run successfully: `atlas security scan` (tried once against SQLite; it aborted with the Pro-only message, which the new feature page also states), schema visualisation, CI/CD steps.

## Findings table

No P0 was observed: a first successful run was reached on the SQLite path without login. Nothing is reported that I did not see.

| Priority | Page | Problem (observed) | Fix (exact text or instruction) | Owner | Effort |
|---|---|---|---|---|---|
| P1 | https://atlasgo.io/getting-started, "Lint the migration" | A reader who skipped Step 2 (the page allows it) hits an Abort at `atlas migrate lint`. Reproduced 2026-12-29 with v1.4.9-c526060-canary, SQLite | Insert above the lint code block: "`atlas migrate lint` requires Atlas Pro. Run `atlas login` (Step 2) first, or skip to Apply the migration." | Docs owner | 0.5 h |
| P1 | same page, "Add a second migration", SQLite tab | Page text says Atlas "generates only the diff - a single ALTER TABLE" and the SQLite sample shows `ALTER TABLE ... ADD COLUMN`. The real run generated a 5-step table rebuild (create `new_blog_posts`, copy rows, drop, rename, foreign key pragmas). Cause not verified (the `datetime('now')` default may prevent ADD COLUMN in SQLite) | Replace the SQLite sample with the real output, or add: "On SQLite, Atlas rebuilds the table for this change." Re-run the SQLite tab on the release build before publishing | Docs owner with CLI eng | 1 h |
| P2 | same page, Step 1 | The "latest" download reports `v1.4.9-c526060-canary` while the banner says v1.4, the changelog's top entry is v1.4.8 and the release link is v1.4.0. Whether this is intended is not known | Add one line naming what `latest` is (stable or canary), and a link to a pinned stable download | Release eng | 1 h |
| P2 | same page, Step 5 inspect | Every `atlas schema inspect` prints a Pro upgrade notice before the SQL; first-time users may think the output is incomplete | Add under the command: "You may see a notice about Pro-only objects; the schema output below it is complete for this example." | Docs owner | 0.25 h |
| P2 | same page, Step 6 | Sample file names use `20260215120000_...`; the real file is stamped with the current time (`20261228200706_initial.sql`) | Add: "Your timestamp will differ." | Docs owner | 0.25 h |

## Missing pages list

For the stand-in release (v1.4: security scanning, profiler, agent skills, drift detection) I checked pages via https://atlasgo.io/llms.txt and direct requests:

- New feature reference: present (https://atlasgo.io/guides/security-scan, https://atlasgo.io/testing/profile, https://atlasgo.io/guides/drift-detection, https://atlasgo.io/guides/ai-tools/agent-skills all returned 200).
- Changelog entry: present (https://atlasgo.io/changelog). FAQ: present (https://atlasgo.io/faq). Troubleshooting: https://atlasgo.io/versioned/troubleshoot is present (its URL suggests it covers the versioned workflow; content not read); a page for the top three setup support questions cannot be built because no support data was supplied.
- Upgrade or migration guide from v1.3 to v1.4: not found in llms.txt (grep for "upgrad" found only a Prisma and an on-premise page). Absence is unverified because the index may be incomplete. Proposed: a short "Upgrading to v1.4" page, 2 h, docs owner, after confirming with the product owner that no breaking change exists.
- Edition matrix: the quickstart and the feature pages each say "Pro" in different places; a one-page "which command needs login" table would remove the main finding above. 2 h.

## Time-to-first-success proposal

The user decides the number. Evidence: the page claims about 5 minutes; I measured about 25 seconds of command time on the SQLite path after an 8 second download, without reading time, so the real first-run time for a stranger is not measured here. For Lattice the sample says 25 minutes today (based on sample data, not measured). Suggested goal to decide on: first successful run under a number you can verify with a stopwatch test on a clean container, for example 5 minutes. The two cuts that would reduce it most:

1. A one-line install plus a zero-dependency first run (the Atlas page offers a SQLite path with an in-memory dev database; Lattice should offer an equivalent with no Docker).
2. A pre-filled sample project the reader can copy, so no file has to be authored before the first success.

## Freeze rule and re-walk checklist

Freeze rule: no P0 or P1 open at launch minus 3 days. Any docs edit after that needs the owner's sign-off and a re-walk of the affected step.

Re-walk checklist, repeat on a clean container at launch minus 3 days and launch minus 1 day:

- [ ] Every page on the launch path loads (landing, install, quickstart, new feature, pricing, support).
- [ ] Every link on those pages returns 200 (re-run the link test).
- [ ] The quickstart runs end to end on a clean container, each tab, with a stopwatch.
- [ ] Output samples on the page match the real output of the release build.
- [ ] Version numbers, command names and flags match the release notes.
- [ ] Every command that needs a login or paid plan says so on the page.
- [ ] The new feature page, changelog entry and FAQ link are live.
- [ ] Search the docs for old product terms and retired flags: zero hits.

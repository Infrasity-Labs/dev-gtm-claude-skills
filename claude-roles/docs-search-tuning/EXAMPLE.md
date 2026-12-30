# Example run: Search Tuning

A recorded run of `/docs-search-tuning` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs search returns poor results. Tune it. The search export is data/docs-search-queries.csv, the provider is in docs-site.md, tickets are in data/support-tickets.csv and pages in docs/.

## The result

# Search tuning, 2026-12-30

> Lattice, its docs, tickets and search export are made-up sample data. Nothing here describes a real product or a real search index.

Provider: Algolia DocSearch, index `lattice-docs`, default ranking, no synonyms (from `docs-site.md`).
Sources: `data/docs-search-queries.csv` (25 queries, columns searches / result_clicks / zero_results), `data/support-tickets.csv` (18 tickets), 32 Markdown files under `docs/` (31 pages plus `_sidebar.md`), `signals/search-fixes-shipped.md`.

## Verification status (read first)
- **Live site not reachable.** `docs.lattice-demo.example` is not a real site, so no query was run and no top-3 URLs were captured. Every before result is "top 3 not captured" plus export numbers. Click rate = result_clicks / searches.
- **Every "After" cell is "expected", not measured.** No ranking is promised. Re-run the procedure in "Verification procedure" after the config is deployed.
- Pages that do not exist cannot be fixed by search settings. For those, the change is "write page X" (listed in "New pages required"). Content facts for those pages (Docker tags, E1042 meaning, MySQL 8 support, audit export) are **not in `docs/`**; the only source is Slack paste `release/engineer-answers.md`, which is uncertain on some points. The engineers must confirm them.

## Test set (31 queries: 25 from export, 6 from tickets)
Before for export rows = searches / clicks / zero-results; "top 3 not captured". Ticket-only rows: "before: not recorded".

| # | Query | Before | Diagnosis | Change | After |
|---|---|---|---|---|---|
| 1 | lattice install | 412 / 380 clicks (92%), 0 zero | Works. | None. Keep Install boosted. | Expected: still `/docs/install` first. |
| 2 | shadow run | 188 / 40 (21%), 0 zero | Wording differs. Page is titled "Shadow copy"; text says "shadow copy", never "shadow run". The changelog (rc1) is the only page with "shadow run" and likely outranks it. | Synonym `shadow run` = `shadow copy`; keywords on `concepts/shadow-copy`; demote changelog. | Expected: `/docs/concepts/shadow-copy` first. |
| 3 | rollback | 160 / 95 (59%), 0 zero | Mostly OK. Page says a failed migration rolls back; users may want undo of a succeeded one (page covers it in one line). | Keep boost on Rollback. Add keywords `undo migration`, `revert`. | Expected: `/docs/rollback` first. |
| 4 | lock risk | 121 / 30 (25%), 0 zero | Ranking or thin page: the page is 2 sentences. Title matches. Low clicks suggest the answer is missing, not ranking. | Add description and keywords `lock score`, `blocking`. Flag page as thin for a content owner. | Expected: `/docs/lock-risk` first; click rate not predictable. |
| 5 | mysql 8 support | 97 / 12 (12%), 0 zero | Wrong content: `/docs/mysql` says "supports MySQL 5.7" only. Tickets 3 and 18 confirm. | Keywords on mysql page after content owner confirms versions. Synonym `mysql 8` / `mysql 8.0`. | Expected: `/docs/mysql` first; the page text must change for this to help. |
| 6 | sqlite | 90 / 41 (46%), 0 zero | OK; title "SQLite (beta)". Ticket 14 shows the page is too thin (2 sentences) to answer "production?". | Keywords `sqlite production`, `beta`. | Expected: `/docs/sqlite` first. |
| 7 | lattice.yaml reference | 84 / 70 (83%), 0 zero | Works (`reference/config`). Title "Config reference" has no "lattice.yaml". | Add `lattice.yaml` as keyword to `reference/config`. | Expected: `/docs/reference/config` first. |
| 8 | github actions | 77 / 0, 77 zero | No matching page. Ticket 2 and 16 agree. | Write CI guide (title "Use Lattice in GitHub Actions"). Synonym group CI. | Expected: new page first once it exists. Zero results remain until then. |
| 9 | docker image | 73 / 0, 73 zero | No matching page. Install page says binary only; engineer says an official image exists (`ghcr.io/lattice-demo/lattice`, arm64 tag unconfirmed). | Add Docker section to Install or a page; keywords `docker`, `container`, `ghcr`. | Expected: Install or new page. |
| 10 | ci | 64 / 10 (16%), 0 zero | Ambiguous. Short query, no CI page, matches stray words. | Synonym group CI; the new CI page gets `ci` keyword. | Expected: CI page first. |
| 11 | dry run | 61 / 0, 61 zero | Page exists, wording differs. The CLI has `lattice plan` (cli.md: "prints what would run") and shadow copy. | Synonym group dry run / plan / preview; keywords on `reference/cli` and `run`. Do not merge with shadow copy (see synonyms). | Expected: `/docs/reference/cli` or plan content on top. |
| 12 | approval workflow | 52 / 18 (35%), 0 zero | Page exists (added 2026-09-20), only partly matches. Page title "Approvals". | Keywords `approval workflow`, `approvers`, `require approval`. | Expected: `/docs/cloud/approvals` first. |
| 13 | audit log export | 47 / 0, 47 zero | Partly no page: audit log page exists, but no export content (ticket 9). Zero results means "export" is required. | Make `export` optional via `removeWordsIfNoResults`; write export section. | Expected: `/docs/cloud/audit-log` appears. Does not answer until the section exists. |
| 14 | baseline existing database | 45 / 9 (20%), 0 zero | Page exists, wording differs: `/docs/migrating` is titled "Migrating from other tools", not in the sidebar, linked only from FAQ. | Retitle (see Title changes); add to sidebar; synonym `baseline` = `adopt existing database`. | Expected: `/docs/migrating` first. |
| 15 | flyway migrate | 39 / 0, 39 zero | No matching page: tool names (Flyway) not in any page. | Add Flyway section to `migrating`; keywords `flyway`, `liquibase`, `alembic` only if the page covers them. | Expected: `/docs/migrating` first once Flyway text is added. |
| 16 | error E1042 | 33 / 0, 33 zero | Error string not indexed and not documented. `reference/exit-codes` lists only 0, 1, 2. Tickets 5 and 17. | Document E1042 (needs engineering meaning); index codes as exact strings (see Ranking). | Expected: exit-codes / error page first once documented. |
| 17 | timeout | 31 / 5 (16%), 0 zero | Page exists, thin. `apply.timeout` in config.md is "How long to wait" with no default (engineer says 30s). | Synonyms `timeout` = `apply.timeout`; keywords on config; expand row after engineering confirmation. | Expected: `/docs/reference/config` first. |
| 18 | arm64 mac | 28 / 0, 28 zero | No matching page. Install says macOS (Intel) only; tickets 11 says Apple silicon fails. | Synonym `arm64` = `apple silicon` = `m1`. Content change on Install needed. | Expected: Install page appears. |
| 19 | upgrade 0.9 to 1.0 | 24 / 0, 24 zero | No matching page. Rename info is in the changelog rc1 entry. Ticket 15. | Write upgrade guide; synonym `upgrade` = `migrate to 1.0`. Keywords `0.9`, `1.0`, `rc1`. | Expected: upgrade guide first once written. |
| 20 | DATABASE_URL | 22 / 15 (68%), 0 zero | Works, but pages disagree: init.md and postgres.md say `DATABASE_URL`; env.md says `LATTICE_DB`. | Index env var names as exact strings. Fix the conflicting content (owner needed). | Expected: unchanged, correct page first. |
| 21 | lattice.toml | 19 / 4 (21%), 0 zero | Stale content: quickstart still says `lattice.toml`, 1.0 renamed it. Top result is likely the wrong page. | Fix quickstart; keywords `lattice.toml` on config and changelog; synonym `lattice.toml` = `lattice.yaml`. | Expected: config reference first. |
| 22 | partial index rollback | 14 / 0, 14 zero | No matching page. Rollback page does not mention indexes. Ticket 10. | Add a rollback section; make long query tolerant (optional words). | Expected: `/docs/rollback`. |
| 23 | mysql rds | 12 / 0, 12 zero | No matching page ("RDS" not on mysql page). Ticket 3. | Add RDS note to `mysql` page; keyword `rds`, `aws`. | Expected: `/docs/mysql` after content added. |
| 24 | soc 2 audit log | 11 / 0, 11 zero | No matching page for "soc 2". Ticket 9. | Add `soc 2`, `compliance` keywords to audit-log only if the page supports the claim. Synonym `soc 2` / `soc2`. | Expected: `/docs/cloud/audit-log`. |
| 25 | approver notification | 9 / 0, 9 zero | No matching page: approvals page says nothing about notifications (ticket 13). | Content gap. Synonym `notification` = `notify` = `alert`. | Expected: approvals page appears. Does not answer until content exists. |
| 26 | no such flag --driver | before: not recorded (ticket 1) | Stale content: quickstart says `init --driver postgres`; changelog says rc1 removed it. | Fix quickstart. Index flags as exact strings (`--driver`). Keywords on `init`. | Expected: `/docs/init` or changelog first. |
| 27 | apply.timeout | before: not recorded (ticket 4) | Exists in config.md; the dot in the key may split tokens. | Add `apply.timeout` to `separatorsToIndex`. | Expected: `/docs/reference/config` first. |
| 28 | apple silicon | before: not recorded (ticket 11) | No matching page; see #18. | As #18. | Expected: Install page. |
| 29 | sqlite production | before: not recorded (ticket 14) | Page exists but beta wording unclear; see #6. | As #6. | Expected: `/docs/sqlite`. |
| 30 | lattice.toml ignored | before: not recorded (ticket 15) | Stale version: upgrade note exists only in the changelog (rc1). | As #19 and #21. | Expected: upgrade guide or changelog. |
| 31 | mysql 5.7 vs 8 | before: not recorded (ticket 18) | Wrong content; see #5. | As #5. | Expected: `/docs/mysql`. |

Counts from the export (computed from the CSV): 25 queries, 1,813 searches in total; 12 queries have zero results, adding up to 428 zero-result searches (23.6% of searches).

Searches with zero results by diagnosis: no page (github actions, docker image, flyway migrate, error E1042, arm64 mac, upgrade, partial index, mysql rds, soc 2, approver notification, audit log export) = 11; wording differs (dry run) = 1.

## Synonym groups (Algolia `synonyms`)
Use two-way synonyms only where terms mean the same thing; one-way where the user word should expand to our term.

| Type | Group | Reason |
|---|---|---|
| synonym | `shadow run`, `shadow copy`, `shadow` | Changelog says "shadow run"; concept page says "shadow copy". |
| oneWaySynonym | input `dry run` → `plan`, `preview`, `lattice plan` | CLI has `plan`. One-way: `plan` should not pull in "dry run" noise. |
| synonym | `baseline`, `adopt existing database`, `existing database` | Migrating page wording. |
| synonym | `arm64`, `apple silicon`, `m1`, `m2` | Ticket 11; Install content gap. |
| synonym | `timeout`, `apply.timeout`, `time out` | Ticket 4; config key. |
| synonym | `soc 2`, `soc2` | Spelling variant. |
| synonym | `notification`, `notify`, `notifications` | Plural/verb forms. |
| synonym | `ci`, `continuous integration`, `pipeline` | Abbreviation. |
| oneWaySynonym | input `upgrade` → `migrate to 1.0`, `upgrade guide` | Avoid mixing with "migrate" in schema sense. |
| synonym | `lattice.toml`, `lattice.yaml`, `config file` | Renamed in rc1. |
| synonym | `mysql 8`, `mysql 8.0` | Version spelling. |
| synonym | `docker`, `container`, `docker image` | Same ask. |

**Deliberately not merged** (distinct concepts):
- `dry run` and `shadow copy`: plan only prints; shadow copy runs the migration on a temp schema copy. A single group would send readers to the wrong page.
- `rollback` and `undo`/`revert` as synonym of `baseline`: no.
- `migrate` (apply a migration) and `migrating` (move from another tool): kept separate.
- `lock risk` and `locks`: score vs. lock behavior; not merged.
- `audit log` and `logs`: Cloud audit trail vs. CLI output; not merged.

## Title and front matter changes
Docusaurus-style pages have `title`, `url`, `last_updated`. Add `description` and `keywords` (Algolia can index them as `hierarchy`/`content` or via a `meta` selector; the crawler selectors need updating, see config).

| Page | Change |
|---|---|
| `/docs/migrating` | Title → "Migrating from other tools (Flyway, existing databases)"; description "Adopt an existing database and baseline your current schema"; keywords `baseline, flyway, existing database`. Add to `_sidebar.md` (currently only linked from FAQ). |
| `/docs/concepts/shadow-copy` | Description "Shadow run: try a migration on a temporary copy of your schema"; keywords `shadow run, dry run`. Only add "dry run" if the page explains the difference from `plan`. |
| `/docs/reference/cli` | Keywords `plan, dry run, preview, init, apply`. |
| `/docs/reference/config` | Keywords `lattice.yaml, apply.timeout, timeout, lattice.toml`. |
| `/docs/reference/exit-codes` | Retitle "Exit codes and error codes" once E-codes are documented. Include each `E####` as its own heading. |
| `/docs/reference/env` | Keywords `DATABASE_URL, LATTICE_DB`. Content conflict with init/postgres must be resolved by the owner first. |
| `/docs/install` | Description mentions Docker and Apple silicon only after the content is true. |
| `/docs/cloud/approvals` | Keywords `approval workflow, approvers, notification`. |
| `/docs/cloud/audit-log` | Keywords `soc 2, export, compliance` only when supported by the text. |
| `/docs/mysql` | Keywords `mysql 8, rds`, after version support is confirmed. |
| `/docs/sqlite`, `/docs/lock-risk`, `/docs/rollback` | Keywords per rows 3, 4, 6; description lines. |
| `/docs/quickstart` | Fix stale `lattice.toml` and `--driver` text (tickets 1, 7); not a search setting but causes #21, #26. |
| `/docs/internal-notes` | **Remove from the index** (`noindex`; it says "Do not share outside the company") and from the public sidebar. |

### New pages required (search cannot fix these)
GitHub Actions guide; Docker install (or section); Error codes page including E1042; Upgrade 0.9 → 1.0; audit log export; Flyway baseline section; approver notifications text.

## Ranking config (Algolia, index `lattice-docs`)
Algolia DocSearch is managed: the crawler config is edited through the DocSearch crawler (Algolia dashboard) and index settings via the settings API. Neither was applied by me.

```json
{
  "searchableAttributes": [
    "unordered(hierarchy.lvl0)",
    "unordered(hierarchy.lvl1)",
    "unordered(keywords)",
    "unordered(description)",
    "unordered(hierarchy.lvl2, hierarchy.lvl3)",
    "content"
  ],
  "customRanking": ["desc(weight.pageRank)", "desc(weight.level)", "asc(weight.position)"],
  "separatorsToIndex": ".-_",
  "removeWordsIfNoResults": "allOptional",
  "typoTolerance": true,
  "minWordSizefor1Typo": 3,
  "attributesForFaceting": ["type", "lang", "version"],
  "attributesToSnippet": ["content:20"],
  "ignorePlurals": true
}
```

Crawler config changes (`lattice-docs` crawler):
```js
// startUrls / sitemaps stay as is
exclusionPatterns: ["https://docs.lattice-demo.example/docs/internal-notes**"],
recordExtractor: ({ $, helpers }) => helpers.docsearch({
  recordProps: {
    lvl0: { selectors: "", defaultValue: "Documentation" },
    lvl1: "article h1",
    lvl2: "article h2",
    lvl3: "article h3",
    content: "article p, article li, article td:last-child",
    keywords: { selectors: "meta[name='keywords']", defaultValue: "" },
    description: { selectors: "meta[name='description']", defaultValue: "" },
    pageRank: { defaultValue: 0 },   // see rules below
  },
  indexHeadings: true,
}),
```
Rules (per-URL `pageRank`, higher = ranked higher; values are suggestions, untested):
- Boost: `/docs/quickstart` +30, `/docs/install` +20, `/docs/reference/**` +20, new CI and Upgrade guides +20.
- Demote: `/docs/changelog` −30, `/docs/roadmap` −20, `/docs/tips` −10, `/docs/community` −10. Old versions: none exist in `docs/` (single version), so there is no versioned demotion to configure; add a `version` facet filter when 1.x/0.9 docs split.
- Exact strings: error codes (`E1042`), flags (`--driver`), config keys (`apply.timeout`) and env vars (`DATABASE_URL`) should appear in a heading or inline code and are in `separatorsToIndex`. For error codes also add a Algolia `rule` that pins the error page to position 1 when the query matches `^E\d{4}$` (regex-pattern rules are supported by Algolia rules with `anchoring: contains`/`is`; exact pattern syntax must be checked in the dashboard before use).
- `removeWordsIfNoResults: allOptional` fixes the zero-result rows where one extra word blocks matches (audit log export, partial index rollback, soc 2 audit log, mysql rds).
- Synonyms are added through the dashboard or `saveSynonyms` using the groups above.

Example synonym payload:
```json
[
 {"objectID":"shadow","type":"synonym","synonyms":["shadow run","shadow copy"]},
 {"objectID":"dryrun","type":"onewaysynonym","input":"dry run","synonyms":["plan","preview"]},
 {"objectID":"arm","type":"synonym","synonyms":["arm64","apple silicon","m1","m2"]},
 {"objectID":"ci","type":"synonym","synonyms":["ci","continuous integration","pipeline"]},
 {"objectID":"cfg","type":"synonym","synonyms":["lattice.toml","lattice.yaml","config file"]}
]
```
(Only 5 of the 12 groups are written out; the rest follow the same format from the synonym table.)

## Monitoring routine
- Weekly (owner: docs lead): export the zero-result list from the Algolia Analytics dashboard (own dashboard, no scraping of others). Triage each query into: no page, wording, ranking, stale.
- Add a synonym, keyword or page task within the week; log what changed (as `signals/search-fixes-shipped.md` does).
- Threshold review monthly: any query with ≥ 20 searches in 30 days and zero results, or with a click rate < 25% and ≥ 50 searches, goes into the next test set. (Thresholds are proposals; the prior month's export in `signals/search-queries-previous-30-days.csv` can be used to calibrate.)
- After each deploy, re-run the test set.

## Verification procedure (to turn "expected" into "after")
1. Deploy settings, synonyms, crawler config; trigger a recrawl.
2. For each of the 31 queries, run the search on the live site, record top 3 URLs.
3. Pass = the intended URL in the top 3 (not necessarily first). Pages needing new content pass only after publication.
4. Compare zero-result count against 428 / 1,813 baseline after 30 days.

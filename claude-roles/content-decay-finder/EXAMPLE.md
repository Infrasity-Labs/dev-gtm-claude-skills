# Example run: Decay Finder

A recorded run of `/content-decay-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Traffic on our Lattice blog is slipping. Which posts are declining, by how much, and why? Here is the Search Console comparison. Tell me where to spend refresh effort.

## The result

# Decay finder report, Lattice blog

Date: 2026-12-29. Based on sample data (FICTIONAL): `search-console-export.csv`. Period: "prev 90d" versus "last 90d" as labelled in the export. The export does not give calendar dates, so the exact dates are not verified.

Thresholds used (guidance values from the skill, not changed): decay = clicks down 20 percent or more AND at least 50 clicks lost. "Stable" = moved less than 10 percent (position: less than 1 place).

## 1. Comparison table (based on sample data)

CTR = clicks / impressions. Position change: positive means worse (lower on the page).

| Page | Clicks prev -> last | Click change | Impressions prev -> last | Impr. change | Position prev -> last | Pos. change | CTR prev -> last | Decay? |
|---|---|---|---|---|---|---|---|---|
| /blog/postgres-zero-downtime-migrations | 640 -> 410 | 410-640 = -230 (-35.9%) | 18200 -> 17900 | -300 (-1.6%) | 4.1 -> 6.8 | +2.7 | 3.52% -> 2.29% | YES |
| /blog/alembic-autogenerate-pitfalls | 380 -> 390 | +10 (+2.6%) | 9100 -> 9300 | +200 (+2.2%) | 5.2 -> 5.0 | -0.2 | 4.18% -> 4.19% | no |
| /blog/flyway-vs-liquibase | 520 -> 260 | 260-520 = -260 (-50.0%) | 14000 -> 13100 | -900 (-6.4%) | 3.9 -> 7.4 | +3.5 | 3.71% -> 1.98% | YES |
| /blog/mysql-online-schema-change | 210 -> 205 | -5 (-2.4%) | 6400 -> 6500 | +100 (+1.6%) | 6.3 -> 6.2 | -0.1 | 3.28% -> 3.15% | no (small) |
| /blog/migration-rollback-guide | 300 -> 120 | 120-300 = -180 (-60.0%) | 8800 -> 7000 | -1800 (-20.5%) | 5.5 -> 11.2 | +5.7 | 3.41% -> 1.71% | YES |
| /blog/lattice-quickstart | 150 -> 170 | +20 (+13.3%) | 1900 -> 2100 | +200 (+10.5%) | 2.1 -> 1.9 | -0.2 | 7.89% -> 8.10% | no (growing) |
| /blog/sqlite-migrations-go | 90 -> 95 | +5 (+5.6%) | 3200 -> 3300 | +100 (+3.1%) | 8.0 -> 7.8 | -0.2 | 2.81% -> 2.88% | no |

Lost clicks (sum of drops on the three decayers, clicks only, not revenue): 230 + 260 + 180 = 670 clicks per 90 days. Total clicks prev: 2,290; last: 1,650 (sum of the table). The mysql page (-5 clicks) is a small change, not decay.

## 2. Cause classification

| Page | Class | Evidence (from the table) |
|---|---|---|
| zero-downtime | Position drop, stable impressions (competitor or freshness) | Impressions -1.6% (stable) while position fell 2.7 places. Demand held; we lost rank. |
| flyway-vs-liquibase | Position drop, stable impressions (competitor or freshness) | Impressions -6.4% (stable, under 10%) while position fell 3.5 places. |
| migration-rollback-guide | Mixed: position moved most, impressions also fell | Position fell 5.7 places (5.5 -> 11.2) and impressions fell 20.5%. Position is the larger move, but the lower impressions suggest the query set shifted too (see SERP evidence). |

No page showed "CTR drop with stable position". The CTR falls above follow the position losses. No algorithm update is claimed: no dates were supplied and none was verified.

## 3. SERP evidence (pages opened 2026-12-29)

Note: result order from the search tool is not a rank check. Our own rank comes only from the export.

### Query: "postgres zero downtime migration" (post: zero-downtime)
- https://encore.dev/articles/zero-downtime-migration - guide, published 2026-11-06, modified 2026-12-22 (page metadata). Expand-contract table, dual-write pitfalls, safe cutover checklist, FAQ.
- https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide - guide, published 2026-12-01. Covers CREATE INDEX CONCURRENTLY, NOT VALID constraints, lock_timeout, batched backfills, pre-flight checklist.
- https://wowsql.com/blog/postgres-schema-migrations-zero-downtime - tutorial, 2026-12-26, with measured lock tests on PostgreSQL 17.12.
- https://www.derar.dev/blog/zero-downtime-postgres-migrations-2026 - guide, published 2026-11-02, updated 2026-11-14.
- https://6amdev.com/en/blog/zero-downtime-database-migrations/ - guide, 2026-11-06.
What changed: all five were published or updated within the last two months, all name `lock_timeout`, `CREATE INDEX CONCURRENTLY` and NOT VALID/VALIDATE, and use checklists and lock-mode tables. Our `draft-post.md` (published 2024-02-10, "Updated: never") has none of these.

### Query: "flyway vs liquibase" (post: flyway-vs-liquibase)
- https://atlasgo.io/guides/flyway-vs-liquibase - comparison, "verified in September 2026" per the page, mentions Liquibase 5.0 FSL licence change and a table of editions and rollback.
- https://codewithsql.com/compare/flyway-vs-liquibase - comparison, "Checked October 2026", Flyway 13.15.0 dated 16 December 2026 per its change log, licence and rollback-by-edition table.
- https://www.liquibase.com/resources/whitepapers/liquibase-vs-flyway-comparison-guide - vendor whitepaper with feature and database tables (a 2024 PDF is linked on the page; the page date is not verified).
What changed: current results lead with licensing (Liquibase Community 5.0+ under FSL-1.1-ALv2) and edition-gated rollback, and add Atlas as a third option. A "vs" post that predates these is likely stale. Our post body and date were not opened (sample, no live URL): date not verified.

### Query: "database migration rollback" (post: migration-rollback-guide)
- https://documentation.red-gate.com/flyway/deploying-database-changes-using-flyway/implementing-a-roll-back-strategy - vendor docs, "page last updated 18 August 2026": roll back vs roll forward, undo scripts.
- https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html - cloud cutover guidance (rollback plans, fail-forward, dual write).
- https://codenotes.tech/blog/database-migration-rollback-strategy-in-production - guide, published 2026-05-21: compatibility windows, forward fixes, rollback matrix.
What changed: the results mix schema-level rollback with cloud cutover rollback. Pages that rank are either vendor docs or very specific guides. A broad "guide" competes against intent we may not serve. Our page body was not opened (sample): date not verified.

## 4. Page checks
- zero-downtime: `draft-post.md` was opened (sample file). Age: "Published: 2024-02-10. Updated: never." Outdated claims: "Postgres 14 is the newest version" (see https://www.postgresql.org/support/versioning/ : 19 is current as of its 2026-11-19 release, 14 is marked unsupported, final release 2026-11-12), `go get lattice` install, a link to `/docs/old-cli`, "fastest migration tool available" (unsupported claim). Cannibalisation: none seen in the export.
- flyway-vs-liquibase, rollback-guide: page not opened (sample URLs do not exist). Broken links, thin sections: not checked.
- Cannibalisation risk to verify: the rollback guide targets "database migration rollback", and the Lattice sample has no second rollback post in this export, so none shown.

## 5. Ranked decay list

Recoverability uses the 10-signup sample data (`analytics-export.csv`, first-touch pages), a small sample, so treat it as a tie-breaker only.

| Rank | Page | Lost clicks | Cause | Sample signal | Action | Reason |
|---|---|---|---|---|---|---|
| 1 | flyway-vs-liquibase | 260 | Position drop, stable impressions | 2 first-touch signups (s002, s007); both activated and both paid | refresh (medium) | Highest loss and the only page whose first-touch signups both paid. Add licensing and rollback-by-edition changes, and a tested table. Title fix alone will not do: CTR fell only because position fell 3.5 places. |
| 2 | postgres-zero-downtime-migrations | 230 | Position drop, stable impressions | 3 first-touch signups (s001, s005, s010); 2 activated, 0 paid | refresh (medium) | Verified stale: version claim, install command, old docs link, no lock_timeout or NOT VALID coverage. Same URL, keep it. |
| 3 | migration-rollback-guide | 180 | Mixed | 1 first-touch signup (s004); not activated | rewrite (narrow the intent) or merge with a thin rollback post | Position fell 5.7 places and impressions fell 20.5%; ranking pages are vendor docs and cloud cutover guides, so a title tweak cannot fix intent mismatch. Rewrite around schema-level roll forward vs roll back. Confirm no second rollback post exists before merging. |
| - | mysql-online-schema-change, alembic-autogenerate-pitfalls, sqlite-migrations-go, lattice-quickstart | n/a | not decay | n/a | leave | Changes are within -5 to +20 clicks and under 20 percent. |

Hand-off: the list above goes to the refresh plan, starting with #2 (the only post with a source file available).

## 6. Caveats
- One query per page in the export, so query-level shifts are invisible.
- Calendar dates of the two periods are not in the export (not verified); seasonality cannot be ruled out from one comparison and was not claimed.
- Signup sample is 10 rows; do not read it as conversion rates.
- SERP pages reflect results on 2026-12-29 and may differ by location.
- Lost clicks are clicks only. No revenue estimate was made.

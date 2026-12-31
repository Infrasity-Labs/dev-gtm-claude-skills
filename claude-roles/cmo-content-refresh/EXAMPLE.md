# Example run: Content Refresh

A recorded run of `/cmo-content-refresh` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> This article is out of date. Tell us what to do with it and give us a refresh brief.

## The result

# Content refresh: "Zero-downtime Postgres migrations with Lattice 0.4" (FICTIONAL sample)

Date: 2026-12-29. Lattice is fictional; product truth comes from product-brief.md and quickstart-current.md. The post URL was not provided (only the file), so the slug is unknown.

## Inventory table

| post | published | updated | version described | action | reason |
|---|---|---|---|---|---|
| Zero-downtime Postgres migrations with Lattice 0.4 | 2023-03-14 | never | 0.4 (0.4.2 in the sample) | rewrite (same URL if the slug has no version; otherwise new slug plus 301 redirect) | Title and docs link are tied to 0.4; four commands no longer exist in the current quickstart; the zero-downtime claim is contradicted by the post's own lock note; the topic itself still has current competing content (below) |

## Per-post findings

Target query: "zero downtime postgres migrations" (inferred from the title, not from analytics).

**Rank:** not available. No search console data was provided, and the search tool used returned a synthesized answer, not a ranked results page, so no position, date or method can be recorded. A manual SERP check by a human is still needed.

**What the top current results include that the post lacks** (opened 2026-12-29; four of five loaded, https://suparbase.com/blog/zero-downtime-migrations returned HTTP 503 and was not read):

- https://alexcloudstar.com/blog/zero-downtime-postgres-migrations-2026/ : sections on a five-step migration mental model, adding a column safely, renaming a column, indexes without locking, changing a column type, constraints, a backfill script, rollback plans. Mentions CONCURRENTLY, lock_timeout, NOT VALID.
- https://www.devopsness.com/blog/zero-downtime-postgres-migrations-expand-contract : expand, backfill, switch, contract steps; a lock_timeout safety net; an FAQ that includes whether CREATE INDEX CONCURRENTLY can run inside a migration transaction.
- https://keplaris.com/blogs/zero-downtime-postgres-migrations : states it ran 21 migration statements against a 2-million-row table on PostgreSQL 18.6, explains the lock queue and a section on invalid indexes left by a failed CONCURRENTLY build. Its method was not independently reproduced.
- https://bun.uptrace.dev/postgres/zero-downtime-migrations.html : tips including batching and not adding NOT NULL columns naively; no CONCURRENTLY or lock_timeout text found.

The 2023 post has none of: lock_timeout, CONCURRENTLY, NOT VALID, backfill, expand and contract, rollback explanation, a measured example.

**Outdated or wrong items, listed individually:**

1. Install via `curl ... install.sh | sh` and `lattice --version # 0.4.2`: current sample quickstart builds from source (Go 1.21+, `make build`). Source: quickstart-current.md (sample).
2. `lattice migrate --db postgres://localhost/app`: current commands are `lattice plan` then `lattice apply`, with the DSN in `lattice.yaml`. Source: quickstart-current.md.
3. `lattice undo`: not in the current quickstart; the brief says rollback is automatic when checks fail. Source: product-brief.md.
4. `CREATE INDEX idx_users_email ON users (email);`: contradicts "zero downtime"; PostgreSQL docs say plain index builds can lock out writers and offer CONCURRENTLY (https://www.postgresql.org/docs/17/sql-createindex.html, opened).
5. "Fastest migration tool available": no source; remove.
6. "Trusted by thousands of teams": brief shows 11 design partners and 1,900 stars (sample); remove or replace with a verifiable fact.
7. "10x faster than Flyway": no benchmark; remove.
8. "Liquibase needs XML": contradicted; Liquibase changelogs can be SQL, XML, YAML or JSON (https://docs.liquibase.com/concepts/changelogs/home.html, opened).
9. Docs link /docs/0.4/quickstart: points to an old version path; replace with the current quickstart. Link status not checked (fictional site).
10. No screenshots in the post; none to check.

## Refresh brief

- New angle: how to preview and de-risk a Postgres schema change before it hits production, with Lattice's plan and shadow run as the worked example. Drop "zero-downtime" from the title unless the examples really are non-blocking.
- New title: "Safer Postgres migrations: plan, shadow run, apply" (placeholder; keep the target phrase in the first paragraph).
- Meta description: "How to plan a Postgres migration, see its lock risk and apply it with rollback, shown with an index and a NOT NULL column." (140 chars approx.)
- Keep: the index example as the opening case.
- Add: lock_timeout, CREATE INDEX CONCURRENTLY and its transaction restriction, NOT NULL via NOT VALID and VALIDATE, batched backfill, a rollback section, an honest comparison with Flyway and Liquibase that cites their docs.
- Remove or cite: all superlatives (items 5 to 7), the Liquibase XML line.
- Code to re-test: every block, on a real Lattice build and PostgreSQL; PostgreSQL parts can be tested with a scratch cluster (the CREATE INDEX statement ran on PostgreSQL 17.11 in this sample run environment).
- Internal links: to the current quickstart, the release notes for 1.0, and the shadow run docs when published.

## Priority ranking

Only one post was given, so no ranking applies. If more are supplied, rank by rank potential times effort.

## Measurement plan

- Reader note: "Updated on <publish date> for Lattice <current version>. The original 2023 version covered 0.4."
- Assumed publish date for planning: 2027-01-12 (assumption, to be replaced).
- Metric: search console clicks and average position for "zero downtime postgres migrations" and the new title phrase; baseline is not available today because no analytics were provided. Capture the baseline before publishing.
- Review dates: 2027-02-11 (30 days) and 2027-04-12 (90 days).
- Secondary: docs quickstart visits from this post (analytics not available now).

## Sources opened

- https://alexcloudstar.com/blog/zero-downtime-postgres-migrations-2026/
- https://www.devopsness.com/blog/zero-downtime-postgres-migrations-expand-contract
- https://keplaris.com/blogs/zero-downtime-postgres-migrations
- https://bun.uptrace.dev/postgres/zero-downtime-migrations.html
- https://www.postgresql.org/docs/17/sql-createindex.html
- https://docs.liquibase.com/concepts/changelogs/home.html
- Attempted, not opened (503): https://suparbase.com/blog/zero-downtime-migrations

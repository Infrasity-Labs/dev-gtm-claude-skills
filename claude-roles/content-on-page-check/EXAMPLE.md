# Example run: On-Page Check

A recorded run of `/content-on-page-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> SEO check our Postgres zero-downtime migration post before we republish it. Is it optimised for its keyword? Give me the fixes with the exact new text.

## The result

# On-page check: "How to run a zero-downtime Postgres migration"

Date: 2026-12-29. Page analysed: `draft-post.md` (FICTIONAL sample). Findings about the draft are based on sample data; findings about other sites come from pages opened on 2026-12-29.

## Intent summary
Target keyword (inferred, not supplied): **postgres zero downtime migration**. Slug and query come from the sample Search Console export. Intent: informational, how-to. A reader wants a safe way to change a live Postgres schema.

SERP pages opened (order is as returned by the session's web search tool, which is not Google, so I do not claim these are Google ranks):
1. https://codzen.com/blog/zero-downtime-database-migrations-a-practical-postgresql-guide - title "Zero-Downtime Database Migrations in PostgreSQL - CodZen"; H1 "Zero-Downtime Database Migrations: a Practical PostgreSQL Guide"; H2s: Key takeaways, Why database migrations cause downtime, The expand and contract pattern step by step, Safe and unsafe PostgreSQL operations, Set a lock timeout on every migration, Backfill data in small batches, What about MySQL?, A pre-flight checklist, Frequently asked questions. Format: long guide with a "Short answer" box first.
2. https://encore.dev/articles/zero-downtime-migration - title "Zero-Downtime Database Migration: Expand-Contract Pattern (2026) - Encore"; H2s: Expand-contract at a glance (table), Dual-write pitfalls, Safe cutover checklist, When to pick which approach, FAQ. Format: concept article with a phase table; shows "Updated Dec 22, 2026".
3. https://wowsql.com/blog/postgres-schema-migrations-zero-downtime - title "Zero-Downtime Schema Migrations in PostgreSQL - WoWSQL Blog | WoWSQL"; H2s include lock modes table, a two-session lock test, lock_timeout, CREATE INDEX vs CONCURRENTLY, NOT VALID constraints, volatile defaults, decision table, checklist, FAQ. Format: tutorial with measured tests on PostgreSQL 17.12.

All three answer the question in the opening paragraph, use tables, name locks, and carry a 2026 date.

## Checklist table
| Item | Status | Evidence |
|---|---|---|
| Title tag | fix | The draft has no title tag. Working title is the H1 (45 characters). Top results use 55 to 73 characters; see assumption note below. |
| Meta description | fix | None in the draft. |
| URL slug | pass | `/blog/postgres-zero-downtime-migrations` (from the Search Console sample): readable, keyword present, no dates or IDs. |
| H1 | pass | One H1, "How to run a zero-downtime Postgres migration", matches the how-to intent. (The first `#` line in the file is the sample label, not page content.) |
| Answer in first 100 words | fix | The intro opens with a version claim and an install command. It never says what zero-downtime means or what to do about locks. |
| H2 structure | fix | No H2s at all; the post has an intro, one code block, one paragraph and a link. Top results have 8 to 11 H2 sections. |
| Heading level skips | pass | Only an H1; nothing skipped, but nothing to scan. |
| Factual accuracy | fix | "Postgres 14 is the newest version" is wrong (see fixes). "Lattice is the fastest migration tool available" has no evidence. |
| Code formatting | fix | The bash block is fenced and labelled. The key SQL (`CREATE INDEX CONCURRENTLY`) appears only inline in prose; show it as a code block. |
| Images | not checked: no rendered page | Draft has no images and no alt text; no file sizes to measure. |
| Internal links | fix | One link, anchor text "the docs" (generic), pointing to `/docs/old-cli`. Link status not checked: the domain does not resolve. The slug "old-cli" suggests an outdated page; confirm. |
| Author and date visibility | fix | Published date is visible (2024-02-10); "Updated: never"; no author. |
| Canonical, robots meta, Open Graph, mobile layout, structured data | not checked: no rendered page | A markdown draft has no page source. Check after publish. |
| Page speed | not measured | No live page. |

## Content gaps against the top results
The draft covers one tip. The top three pages all cover these, and the draft lacks them:
- Why migrations cause downtime: the lock queue effect. A waiting ALTER can block every query behind it (codzen and wowsql both show this).
- `lock_timeout` set on every migration (codzen section "Set a lock timeout on every migration"; wowsql "lock_timeout and statement_timeout guards").
- Expand and contract for renames, type changes and drops (all three pages).
- `NOT VALID` constraints then `VALIDATE CONSTRAINT` (codzen, wowsql).
- Backfilling data in small batches (codzen).
- A pre-flight checklist and an FAQ (all three).
- A date and tested version: wowsql names PostgreSQL 17.12 and a test date; encore shows an updated date. The draft has "Updated: never".
Unique evidence the draft can add that the top pages cannot: Lattice's shadow-run output showing lock risk and estimated duration (from the product brief; run it and paste real output before publishing).

To cut: the sentence "Lattice is the fastest migration tool available." and the `--safe` repetition (the text says the flag is on by default, then passes it anyway).

## Prioritised fixes with exact replacement text
1. **Fix the wrong version claim** (accuracy; a reader who knows Postgres will stop trusting the page). Primary source: https://www.postgresql.org/support/versioning/ (opened 2026-12-29) lists 19 as current, 15 to 19 as supported and 14 as unsupported since 2026-11-12.
   Replace "Postgres 14 is the newest version, so this guide targets it." with:
   "This guide applies to every PostgreSQL release that still gets fixes (15 to 19 as of 2026-12-29). [Confirm which versions Lattice is tested against before publishing.]"
2. **Open with the answer.** Insert as the first paragraph under the H1:
   "To change a live Postgres database without downtime, keep every change from holding a strong lock for long: build indexes with `CREATE INDEX CONCURRENTLY`, set a short `lock_timeout` so a blocked change fails instead of queueing your traffic, and split risky changes into add, backfill and remove steps. The steps below show each one with Lattice."
   Sources for these claims: https://www.postgresql.org/docs/current/sql-createindex.html (concurrent build avoids locks that block inserts, updates or deletes; a standard build locks out writes but not reads) and the codzen and wowsql pages above for `lock_timeout`.
3. **Remove the unsupported superlative.** Replace "Lattice is the fastest migration tool available." with: "Lattice plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it and rolls back automatically if checks fail." (Product brief fact; label as such.)
4. **Add H2 sections** with these working headings: "Why migrations cause downtime", "Build indexes without blocking writes", "Set a lock timeout", "Add constraints with NOT VALID", "Rename or drop a column in three releases", "Pre-flight checklist", "FAQ". Write each section from your own tested Lattice runs, not from the competitor pages.
5. **Show the index SQL as a code block.**
   ```sql
   CREATE INDEX CONCURRENTLY idx_orders_customer_id ON orders (customer_id);
   ```
   Add one sentence: "A plain CREATE INDEX blocks writes while it runs; CONCURRENTLY does not." Do not claim more than the PostgreSQL docs state.
6. **Fix the link.** Replace "[the docs](https://lattice-sample.example/docs/old-cli)" with a descriptive anchor to the current CLI reference, for example "[Lattice CLI reference](URL of the current page)". The current URL is not in the sample files: not verified.
7. **Add an author byline and a visible "Updated" date** once the post is refreshed.
8. **Verify the install line** `go get lattice`: not verified (the fictional tool has no real docs). Ask the maintainers for the supported install command.

## Metadata proposal
| Field | Status | Proposed text | Length |
|---|---|---|---|
| Title tag | fix | Postgres Zero-Downtime Migration: Locks, Indexes, Rollback | 58 characters |
| Meta description | fix | Run a Postgres schema migration without blocking writes: build indexes concurrently, set a lock timeout and keep a rollback plan, with commands you can copy. | 157 characters |
| Slug | pass | /blog/postgres-zero-downtime-migrations (keep; changing a live URL needs a redirect) | - |
| H1 | pass | How to run a zero-downtime Postgres migration (keep) | 45 characters |

## Assumptions and claims about ranking
- Title under about 60 characters and description under about 160: these are display rules of thumb that I did not source. Search engines truncate by pixel width, so treat the numbers as an assumption. Two of the three top titles are longer than 60 characters.
- No claim is made that any change here will raise rankings. The Search Console sample shows the page lost clicks (640 to 410, about 36 percent down) and slipped from average position 4.1 to 6.8 while impressions stayed near 18,000 (sample data). The outdated content above is a plausible cause, not a proven one.
- No keyword density target is recommended.

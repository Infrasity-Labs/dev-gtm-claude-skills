# Example run: Launch Blog

A recorded run of `/launch-launch-blog` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the launch blog post for Lattice 1.0. The headline feature is shadow run. Every other channel will link to it. We have no benchmarks and no customer quotes we can use yet. Keep it honest, developers hate hype.

## The result

# Launch blog draft: Lattice 1.0 (2026-12-29)

Based on sample data: Lattice is a FICTIONAL product. The CLI cannot be run, so every Lattice command and output below is marked as needing a verified run or as illustrative. Tone references come from a STAND-IN real blog (Atlas), not from a Lattice blog, which does not exist.

## Title options

Post promise: after reading, you can rehearse a migration on a copy and read its lock risk and estimated duration before applying it.

1. **Lattice 1.0: shadow run shows lock risk before you ship** (55 characters, chosen)
2. Lattice 1.0 rehearses your migration before production (51)
3. See the lock risk of a migration before you apply it (52)
4. Lattice 1.0 is here: safer migrations with shadow run (53)

## Metadata

- Slug: `lattice-1-0-shadow-run`
- Meta description (131 characters): Lattice 1.0 adds shadow run: rehearse a PostgreSQL or MySQL migration on a copy and see lock risk and duration before you apply it.
- Open Graph title: Lattice 1.0: shadow run shows lock risk before you ship
- Open Graph image: `og-blog-card.png` (see the screenshot list), alt text set in `og:image:alt`
- Primary keyword: "safe database migrations". Check: I ran a web search for "safe database migrations tool" and for "database migration lock risk before production postgres tool shadow copy"; the search tool returned a synthesized answer listing tools and lock hazards, not a ranked result list or search volume, so demand for the keyword is not measured and ranking competition is not verified.
- Internal links: docs quickstart (fictional, to be added), the earlier posts on the Lattice blog (14 exist per the brief; titles not available, to be added by the owner)

## Tone and structure research (stand-in blog, labelled)

Three recent posts on the real Atlas blog, used only as a stand-in for the house blog: https://atlasgo.io/blog/2026/12/23/prisma-8-migrations (about 2,100 words on the page, 15 min read, how-to with numbered upgrade steps), https://atlasgo.io/blog/2026/12/14/mysql-online-schema-changes (about 2,200 words, opens on the problem with an error message and a code block, short H2s), https://atlasgo.io/blog/2026/12/17/schemas-are-facts (about 2,200 words, essay style). Pattern: first person plural or singular, plain declarative sentences, a concrete problem before the product, code blocks with real output.

Two competitor release posts, read for structure only (not copied): https://atlasgo.io/blog/2026/11/17/atlas-v1-4 (opens with "Hey everyone!", a bulleted contents list, one H2 per feature, 37 min read) and https://www.red-gate.com/blog/redgate-flyways-product-updates-may-2026/ (about 900 words, short H2 per feature, "Coming soon" and "Feedback" sections). Note: Atlas is both a stand-in blog and a listed competitor in the brief; for the house blog tone in a real run, open the three most recent Lattice posts instead. Our draft is shorter than the Atlas posts and leads with the news in sentence one.

---

# Lattice 1.0: shadow run shows lock risk before you ship

Lattice 1.0 is out, and its headline feature is shadow run: Lattice now rehearses a database migration on a shadow copy of your database and tells you the lock risk and the estimated duration before it touches production. It is for backend engineers and platform teams who run PostgreSQL or MySQL migrations and want to stop guessing. Lattice is an open source command line tool (Apache-2.0), written in Go and shipped as a single binary.

## The problem: a migration that passes review

Picture a pull request with one line in it:

```sql
CREATE INDEX idx_orders_customer ON orders (customer_id);
```

It reads fine and a reviewer approves it. On a small table it is fine. On a large production table it is not, and the diff does not show why. The PostgreSQL documentation says that a normal `CREATE INDEX` locks the table against writes: other transactions can still read, but inserts, updates and deletes block until the build finishes, and "very large tables can take many hours to be indexed" ([PostgreSQL docs, CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)). The fix exists, `CREATE INDEX CONCURRENTLY`, but it takes more total work and has its own caveats, so someone has to know to ask for it.

Review is good at catching typos and bad logic. It is bad at telling you how long a lock will be held on a table you cannot see. Most teams find out by running the migration and watching the dashboards.

## What is new: shadow run

Shadow run is a new step in the Lattice workflow. Lattice plans the migration, runs it in a shadow copy, shows lock risk and estimated duration, and only then applies it, with automatic rollback if checks fail.

This is the whole flow in three commands. The command names below are illustrative placeholders and need a verified run against the 1.0 build before this post is published:

```bash
# NEEDS A VERIFIED RUN: command names and flags are placeholders
lattice init
lattice shadow-run migrations/0042_add_index.sql
lattice apply migrations/0042_add_index.sql
```

The output of the second command looks like this (ILLUSTRATIVE, not produced by a real run):

```text
shadow run: migrations/0042_add_index.sql
  statement 1: CREATE INDEX idx_orders_customer ...
  lock risk:          <level reported by Lattice>
  estimated duration: <duration reported by Lattice>
```

You read the risk, change the statement if you do not like it, and run the shadow run again. When you are happy, you apply it.

## How it works

Four things happen in order.

1. **Plan.** Lattice reads the migration and lists the statements it will run.
2. **Shadow copy.** Lattice builds a copy of the database and runs the migration there, so the migration runs on the copy instead of on production.
3. **Report.** The run reports lock risk and estimated duration for the migration.
4. **Apply, with checks.** When you apply, Lattice runs its checks, and if one fails it rolls the migration back automatically.

Lattice supports PostgreSQL and MySQL. SQLite support is in beta, so treat it as beta: do not rely on it for anything you cannot afford to redo.

## What it does not do yet

We want you to know the limits before you try it.

- SQLite is beta, as above.
- Shadow run is a rehearsal on a copy. The estimated duration is an estimate, not a promise, and production load can differ from the copy.
- Beyond PostgreSQL, MySQL and the SQLite beta, other databases are not supported.
- [OWNER TO CONFIRM BEFORE PUBLISHING: any other known limits, for example data size limits for the shadow copy.]

We have not written a roadmap section. Nothing past 1.0 is confirmed, and we do not publish promises we cannot keep.

## How Lattice compares

Several good tools already handle migrations, and they do different jobs. We only describe what we read on their own pages.

- **Atlas** uses a "dev database" that its docs call a disposable database used to compute the diff between your desired and current schema ([Atlas getting started](https://atlasgo.io/getting-started)). The same guide shows `atlas migrate lint` for safety checks. We ran that command on a SQLite example and Atlas v1.4.9 told us it is available only to Atlas Pro users, so check which edition you need.
- **Flyway** documents a `check -dryrun` operation that generates a deployment script showing what will run (Teams and Enterprise editions) and a `check -risk` operation that uses an AI model to assess pending migrations (Enterprise edition, marked preview) ([Flyway check docs](https://documentation.red-gate.com/flyway/reference/commands/check)).
- **Liquibase** documents a `rollback` command that reverts changes made after a tag you specify ([Liquibase rollback reference](https://docs.liquibase.com/commands/rollback/rollback.html)).

We have not verified whether any of these report lock risk and estimated duration the way shadow run does, so we are not claiming that they do not. The way to find out is to try both on your own migrations.

## Try it in five minutes

1. Install Lattice from the quickstart: [INSTALL COMMAND FROM THE DOCS, NEEDS A VERIFIED RUN].
2. Run `lattice init` in a project with a development database (never production).
3. Write or copy a migration, for example the index above.
4. Run a shadow run on it and read the lock risk and duration.
5. Change the statement, run it again, and compare.

## Where to go next

- Docs: [docs link]
- Source: github.com/lattice-sample/lattice (fictional placeholder)
- Pricing: the core is open source under Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) is 40 USD per seat per month, with a pilot of 3 months at a flat 600 USD.

## Thank you

Thank you to our 11 design partners, who tested the early builds. [NAMES OF CONTRIBUTORS AND DESIGN PARTNERS: add only after each person has given permission, for example Priya Raman for her merged pull requests. No permission is on file, so none are named here.]


---

## Fact-check table

| Claim | Source | Owner or status |
|---|---|---|
| Lattice runs a migration in a shadow copy, shows lock risk and estimated duration, then applies with automatic rollback if checks fail | product-brief.md (sample, FICTIONAL) | Founder |
| Lattice is open source (Apache-2.0), Go, single binary | product-brief.md | Founder |
| Supports PostgreSQL and MySQL; SQLite is beta | product-brief.md | Eng lead |
| A standard CREATE INDEX locks the table against writes, reads continue, writers block until it finishes; very large tables can take many hours; CONCURRENTLY avoids the write lock but does more work | https://www.postgresql.org/docs/current/sql-createindex.html (opened) | Verified from source |
| Core is Apache-2.0; Lattice Cloud 40 USD per seat per month; 3 month pilot at a flat 600 USD | product-brief.md | Founder (confirm against live pricing page) |
| 11 design partners | product-brief.md | Founder (confirm they agree to be counted) |
| Atlas docs: a dev database is a disposable database used to compute the diff; `atlas migrate lint` shown in the guide | https://atlasgo.io/getting-started (opened) | Verified from source |
| Atlas v1.4.9 canary binary told us `atlas migrate lint` is available only to Atlas Pro users (observed in a local run on 2026-12-29, SQLite example) | Local run of the binary downloaded from https://atlasbinaries.com/atlas/atlas-darwin-arm64-latest; the error pointed to https://atlasgo.io/blog-v038 | Verified by our run; owner should re-run before publishing |
| Flyway: check -dryrun (Teams and Enterprise) generates a deployment script of what will run; check -risk (Enterprise) uses an AI model to assess pending migrations (preview) | https://documentation.red-gate.com/flyway/reference/commands/check (opened) | Verified from source |
| Liquibase: rollback reverts changes made after the specified tag. The page opened is the Liquibase Secure 5.1 reference guide; which edition includes it is not verified | https://docs.liquibase.com/commands/rollback/rollback.html (opened, redirected to the Secure 5.1 guide) | Verified from source, edition not verified |
| We have not verified whether Atlas, Flyway or Liquibase report lock risk and estimated duration | Statement of what was NOT checked | Owner: marketing lead to decide whether to research further before publishing |
| Thanks section: names of contributors and design partners | launch-supporters.md lists candidates (for example Priya Raman, 3 merged pull requests) but no permission is on file | Founder to obtain written permission per person |
| Roadmap | None confirmed, so the section is omitted | Founder |

## Code blocks and verification status

| Block | Content | Status |
|---|---|---|
| 1 | `CREATE INDEX idx_orders_customer ON orders (customer_id);` | Standard PostgreSQL syntax from the CREATE INDEX documentation page opened; not executed against a server in this sample run. Behavior claim is sourced to the docs, not to a run |
| 2 | `lattice init`, `lattice shadow-run ...`, `lattice apply ...` | Needs a verified run. Product not available; command names are placeholders |
| 3 | Shadow run output sample | ILLUSTRATIVE, not produced by a real run; values left as placeholders so no number is implied |

## Sources

- https://www.postgresql.org/docs/current/sql-createindex.html
- https://atlasgo.io/getting-started
- https://atlasgo.io/blog and the three Atlas posts listed above
- https://atlasgo.io/blog/2026/11/17/atlas-v1-4
- https://www.red-gate.com/blog/redgate-flyways-product-updates-may-2026/
- https://documentation.red-gate.com/flyway/reference/commands/check
- https://docs.liquibase.com/commands/rollback/rollback.html
- https://atlasbinaries.com/atlas/atlas-darwin-arm64-latest (binary run locally for the lint observation)
- product-brief.md and launch-supporters.md (fictional)

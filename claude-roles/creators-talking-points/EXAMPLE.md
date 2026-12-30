# Example run: Talking Points

A recorded run of `/creators-talking-points` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The brief for the @pipelinepete video is done. Give him a fact sheet: what he can say about Lattice, what he can show on screen, where we are honest about limits, and how it compares to the usual migration tools.

## The result

# Talking points: Lattice (for a Postgres tutorial video)

Lattice facts are based on sample data (fictional), source label: `sample brief` (product-brief.md). Competitor facts come from public docs pages opened on 2026-12-29; each has its URL and the access date.

## One-liner
Lattice is a command line tool that checks a database migration in a shadow copy and shows lock risk before it touches production. (sample brief)

## The pain
A migration that looks harmless can lock a table in production and block writes. Teams only find out when it runs. Reviewers read SQL and guess how long and how risky it is. (problem framing from the sample brief)

## Talking points
1. Plans before it runs. Proof on screen: plan output for a sample migration. Source: sample brief (no public docs URL, product is fictional).
2. Shows lock risk and estimated duration. Proof: the lock-risk lines in the plan. Source: sample brief.
3. Runs in a shadow copy first. Proof: a run against the shadow copy, production untouched. Source: sample brief. Confirm with the team whether this ships in the current release or with 1.0, see limits.
4. Applies with automatic rollback if checks fail. Proof: a deliberately failing check and the rollback. Source: sample brief.
5. Open-source core (Apache-2.0), single Go binary. Proof: repo page and `--help` output. Source: sample brief (repo is fictional).

## Demo moments (under 60 seconds each)
Command syntax is not in the brief: use the real commands from the quickstart (confirm syntax with the team).
- Demo A, plan: write a migration adding an index to a large table. Show the plan. Expected: a lock-risk rating and a duration estimate appear, and nothing changed in the database.
- Demo B, rollback: add a failing check, apply. Expected: apply stops and the schema is back to the earlier state.

## How it compares (neutral, from pages opened 2026-12-29)
- Flyway: the docs home (https://documentation.red-gate.com/fd/flyway-documentation-138346877.html, page shows "last updated 26 June 2026", opened 2026-12-29) lists the commands Migrate, Clean, Info, Validate, Undo, Baseline, Repair, Check and Snapshot, migrations in SQL or Java, and database support including PostgreSQL and MySQL. That page does not list a command named for a shadow-copy run.
- Liquibase: the docs home (https://docs.liquibase.com/, Liquibase Secure 6.0, opened 2026-12-29) describes change intelligence, governance with policy checks, and automation including rolling back a change. Liquibase Community is documented separately on that page.
- Atlas: the getting-started page (https://atlasgo.io/getting-started, first 300 of about 1,570 lines read, opened 2026-12-29) says Atlas will plan, lint, test and safely apply changes, and uses a disposable "dev-url" database to compute the diff. It says migration linting is among the features unlocked by logging in (Atlas Pro).
- Alembic: the docs home (https://alembic.sqlalchemy.org/en/latest/, version 1.20.1, opened 2026-12-29) calls it a lightweight migration tool for SQLAlchemy, and its contents include a chapter on running "batch" migrations for SQLite and other databases. Its autogenerate page (https://alembic.sqlalchemy.org/en/latest/autogenerate.html, opened 2026-12-29) says candidate migrations are placed in a file and reviewed and modified by hand.
These are not claims that these tools lack lock analysis. The portions opened did not describe it, which is not proof either way; the creator should not say these tools cannot do it.

## Honest limits
- SQLite support is beta; do not demo it as stable.
- Supported databases are PostgreSQL and MySQL only.
- The "shadow run" feature is tied to Lattice 1.0, due in about six weeks per the sample brief; do not present it as shipped without checking.
- Users report about 25 minutes to a first successful run today (sample figure); do not promise a quick start.
- Hosted dashboards, approvals and audit log are Lattice Cloud (paid, 40 USD per seat per month per the sample brief); do not describe them as part of the free core.

## Do not say
- Any speed or lock-time number (no benchmarks supplied).
- "Zero downtime" or "safe for every migration".
- That Flyway, Liquibase, Atlas or Alembic cannot do something.
- Customer names or quotes (none cleared).

## Likely comment questions
- Does it support SQLite? Beta only, for now.
- How is this different from Flyway or Atlas? It focuses on shadow-copy checks and lock risk before apply; see the neutral page notes and try both.
- Is it free? The core is open source (Apache-2.0); Lattice Cloud is paid.

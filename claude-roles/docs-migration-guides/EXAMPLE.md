# Example run: Migration Guides

A recorded run of `/docs-migration-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the Flyway to Lattice migration guide. Ticket 6 says 'I already have 200 Flyway migrations. How do I baseline?'

## The result

# Migration guide: Flyway to Lattice (guides/migration-guides-2026-12-29.md)

Based on sample data (FICTIONAL Lattice) and real Flyway documentation opened on 2026-12-29. No Lattice import or baseline command is described in any source, so the conversion is manual and every Lattice command is marked not verified. Nothing was run.

## Sources opened
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/versioned-migrations (versioned migrations, naming, checksum)
- https://documentation.red-gate.com/flyway/flyway-concepts/baselines (baselines)
- https://documentation.red-gate.com/flyway/reference/commands/baseline (baseline command)
- https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (undo migrations)
Facts about Flyway used below, as stated on those pages: versioned migrations "are applied to a target database in order exactly once"; the `flyway_schema_history` table tracks which have run and stores a checksum; names look like `V001.002__NewTwitterColumn.sql`; the `baseline` command tags the database with `baselineVersion` and "Flyway treats every migration with a version up to and including baselineVersion as already applied"; "Flyway will not baseline over an existing schema history table"; undo migrations are marked EDITION: TEAMS, start with `U`, and "do have some limitations" (they assume the whole migration succeeded). Samples give the Lattice side.

## Who this is for
A team with an existing Flyway history (ticket 6: 200 migrations) that wants to run future migrations with Lattice.

## Concept map
| Flyway concept | Lattice equivalent | Differences that can bite | Automatic, manual or unsupported |
|---|---|---|---|
| Versioned migration `V001__desc.sql` | A file in `migrations/` such as `001_users.sql` (quickstart naming) | The naming rules Lattice accepts (V prefix, dotted versions) are not documented | manual (rename or re-create; confirm accepted names) |
| `flyway_schema_history` table | A Lattice history record: not described in any source | Lattice does not read Flyway's table unless a maintainer says so | manual (leave Flyway's table untouched) |
| Checksum check | not described | edits to applied files may or may not be detected | manual (treat applied files as frozen; confirm) |
| `baseline` and `baselineVersion` | no baseline command is documented | Flyway marks old versions as applied; Lattice needs its own way to start from the current state | manual (see step 4) |
| Shadow or build environment (Flyway concept) | shadow copy and `lattice shadow run` (brief, commit #512) | set up by you in Flyway; run by Lattice per the brief | automatic (per the brief; not verified) |
| Undo migrations `U001__...` (Teams edition) | no equivalent found; Lattice rolls back automatically if checks fail during apply (brief) | no hand-written undo scripts documented | unsupported (not found in sources) |
| `flyway migrate` | `lattice apply` | Lattice shows a plan first (`lattice plan`) | manual (change your pipeline) |

## Before you start
- [ ] Freeze window agreed; no new Flyway migrations are merged during the cutover.
- [ ] A tested backup and restore exists. Flyway's own undo page recommends "a proper, well tested, backup and restore strategy".
- [ ] Inventory the 200 migrations: highest applied version, any repeatable or callback scripts, any Teams-only features such as undo scripts. (Flyway features not on the pages opened are not covered here.)
- [ ] All environments (test, staging, production) are at the same Flyway version; the baselines page says downstream environments should be in sync before starting.
- [ ] You have the Lattice release that supports your database (PostgreSQL, MySQL 8.0 stable per commit #498).

## Steps
1. Record the starting point. Take a backup, then list the Flyway history (table name from the Flyway docs; columns not verified):
```bash
psql "$DATABASE_URL" -c "SELECT * FROM flyway_schema_history;"
```
Expected: one row per applied migration. Not run.
2. Freeze Flyway: keep the 200 files in version control but add no new ones.
3. Create a Lattice project beside it (not verified):
```bash
lattice init --db postgres
```
Expected: a `lattice.yaml` file (commit #490).
4. Choose the baseline approach (manual, because no Lattice baseline command is documented). Forward-only: put only new migrations in Lattice's `migrations/` folder, starting after your last Flyway version, and never re-create the 200 old ones. Open question for maintainers: does Lattice need a recorded starting state on a database it has never managed?
5. Run the first plan and a shadow run on a restored copy of production, never on production (not verified):
```bash
lattice plan
lattice shadow run
```
Expected: a report that lists only your new migration, not the old 200.
6. Compare the report with what you expect. If it lists changes you did not write, stop and go to the rollback section.
7. Cut over: replace `flyway migrate` in your pipeline with `lattice apply`. Leave `flyway_schema_history` untouched.

## Parallel run and rollback
- Parallel run: run Lattice on a restored copy while Flyway still deploys to production. Do not apply the same change with both tools.
- Going back to Flyway before cutover: nothing has changed in production; discard the Lattice project.
- Going back after Lattice has applied changes: those changes will exist in the database but not in Flyway's history. Flyway "will not baseline over an existing schema history table", so the verified-safe path is restoring the backup from step 1. Writing equivalent new Flyway migrations is possible but not tested here.
- State that remains after a return: Flyway's history table, plus whatever tracking record Lattice created (unknown, to confirm).

## Unsupported or different behaviour
- No hand-written undo scripts (Flyway's undo is Teams edition anyway).
- No documented import of Flyway history; this guide is manual and slower than a native import would be.
- Zero downtime is not claimed: nothing in the sources says Lattice avoids locks; use the lock risk report and schedule accordingly.

## After the migration
- [ ] `lattice plan` on production reports no unexpected changes.
- [ ] The first Lattice-applied migration is recorded (how to check: to confirm).
- [ ] Pipeline no longer calls `flyway migrate`.
- [ ] Backup retained until a full release cycle has passed.
Related reference pages: `/docs/reference/config`, `/docs/rollback`, `/docs/concepts/shadow-copy`.

## Open questions for maintainers
1. Is there or will there be a baseline or import command?
2. What file naming does Lattice accept, and what does it record as history?
3. Does Lattice read or write `flyway_schema_history`?
4. Is forward-only (step 4) safe on a database Lattice has never managed?
5. Do checksums or edit detection exist?

## Commands not run
All Lattice commands and the `psql` query. Not verified.

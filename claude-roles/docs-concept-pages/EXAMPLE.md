# Example run: Concept Pages

A recorded run of `/docs-concept-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Users do not understand how shadow runs work. Write the concept pages for shadow copy and lock risk.

## The result

# Concept pages: Lattice (guides/concept-pages-2026-12-29.md)

Based on sample data (FICTIONAL). Internals (how the copy is made, how risk is computed, thresholds) are not in any supplied source and are not stated below; they are listed as open questions. Terms were checked against the sample files only (page names, search export, tickets, commit list), since no live docs site exists.

---

# Page 1: Shadow copy

## Question
What is a shadow copy, and why does Lattice use one before it touches my database?

## Definition
A shadow copy is a copy of your database that Lattice runs your migration against first, so the migration is tried somewhere safe. The result is a report of the lock risk and the estimated duration before anything changes in the real database.

## Example
You write `migrations/001_users.sql` containing `CREATE TABLE users (id serial primary key, email text);`. Lattice runs that file in a shadow copy, reports how risky the locks are and how long it would take, and only then applies it to your real database.

## How it works
1. You write a migration file in `migrations/`.
2. Lattice plans the migration (`lattice plan`).
3. Lattice runs the migration in the shadow copy. The `lattice shadow run` command does this step on its own (new in the 1.0 release candidate, commit #512).
4. Lattice reports the lock risk and estimated duration.
5. If you proceed, `lattice apply` runs the migration on your real database.
6. If its checks fail during apply, Lattice rolls back automatically (brief). The rollback drops partially created indexes (commit #505).
What the copy contains (schema only or data too), where it is created, and how it is cleaned up: not stated in any source, to confirm.

## Diagram
```mermaid
flowchart LR
  A[migrations/001_users.sql] --> B[lattice plan]
  B --> C[Shadow copy of your database]
  C --> D[Report: lock risk and estimated duration]
  D -->|you approve| E[lattice apply on real database]
  E -->|checks fail| F[Automatic rollback]
```

## Vocabulary
| Term | How Lattice uses it | Differs from common usage? |
|---|---|---|
| shadow copy | the copy of the database a migration is tried on | Flyway's docs call the equivalent a "shadow or build environment" (https://documentation.red-gate.com/flyway/flyway-concepts/baselines), so searchers may use "shadow database" |
| shadow run | the command that runs a migration in the shadow copy (commit #512) | new term; users search it 188 times, the page is titled "shadow copy" |
| plan | the step that shows what will happen (`lattice plan`) | not the same as "dry-run", which is deprecated in favour of plan (#502) |
| apply | the step that changes the real database | the docs page for it is called "run" |
| rollback | automatic undo when checks fail | whether a manual rollback command exists: not in the sources |

## Limits
- Helps: you see risk and duration before a live change.
- Can surprise: what happens on managed databases such as MySQL 8.0 on RDS is unknown (ticket 3 asks; docs mention only Postgres), and SQLite is beta (brief).
- Cannot do: nothing in the sources says a shadow run guarantees a production run will behave the same; do not promise that.
- Cost of a copy for very large databases: not stated, to confirm.

## Related
- How-to: Quickstart step 5 `/docs/quickstart` (exists). Create: "Run a shadow run in CI" (`/docs/ci/github-actions`, does not exist).
- Reference: `/docs/reference/config` (exists; shadow settings, if any, not documented).
- Troubleshooting: `/docs/rollback` (exists; ticket 10 asked about a partial index). Create: MySQL 8.0 support page.

---

# Page 2: Lock risk

## Question
What does the lock risk number mean, and when is it too high to run a migration?

## Definition
Lock risk is Lattice's estimate of how likely a migration is to block other queries on your tables while it runs. It appears in the report that `lattice plan` and `lattice shadow run` produce.

## Example
For `migrations/001_users.sql`, which only creates a new table, you would expect the report to show a low lock risk because nothing else uses the table yet. A migration that changes a table your application reads all day is the kind that would raise it. Neither report text is shown here: the real output is not available (not verified).

## How it works
1. Lattice runs the migration in the shadow copy.
2. While it runs, Lattice observes locking behaviour: not confirmed, to confirm how the risk is derived.
3. It reports a lock risk and an estimated duration.
4. You decide whether to apply now or schedule a quieter time.

## Diagram
```mermaid
flowchart LR
  A[Shadow run of the migration] --> B[Lock risk score]
  A --> C[Estimated duration]
  B --> D{Acceptable for your traffic?}
  C --> D
  D -->|yes| E[lattice apply]
  D -->|no| F[Rewrite or schedule the migration]
```

## Vocabulary
| Term | How Lattice uses it | Differs from common usage? |
|---|---|---|
| lock risk | the estimate of blocking caused by a migration | the scale (a number, per feedback, or a level) is not documented: to confirm |
| estimated duration | predicted run time of the migration | an estimate from the shadow copy, not a promise (assumed, to confirm) |

## Limits
- Helps: it tells you the shape of the risk before production.
- Can surprise: feedback on `/docs/lock-risk` (2026-11-14) asks "what number is too high?"; no source gives a threshold, so none is given here.
- Cannot do: it cannot know your production traffic (inference: the sources do not say it reads traffic).

## Related
- How-to: choose a safe time to apply (to create). Reference: lock risk scale and thresholds (to create after a maintainer answers).
- Troubleshooting: slow or timed-out applies, see the default timeout of 5 minutes (commit #509) once `apply.timeout` is documented.

---

## Terminology inconsistency list
1. "shadow copy" (page /docs/concepts/shadow-copy, brief, ticket 3) versus "shadow run" (command, #512, 188 searches with 40 clicks): two names for related ideas; the page title does not use the searched term.
2. "dry-run" (deprecated, #502; 61 searches with zero results) versus "plan": the old term still attracts searches.
3. "apply" (command) versus "run" (docs page `/docs/run`, quickstart step 6 titled "Run").
4. "lock risk" is both a page URL (`/docs/lock-risk`) and a report field; the scale is undefined.
5. "rollback" (automatic, brief) versus a possible manual undo (not described).

## Open questions for maintainers
What does the shadow copy contain and where does it live? How is lock risk computed and what is the scale? What number should block an apply? Does it work on RDS?

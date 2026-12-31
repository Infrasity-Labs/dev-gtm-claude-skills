# Example run: Code Sample Check

A recorded run of `/cmo-code-sample-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Review this old post before we republish it: do the examples still work?

## The result

# Code sample check: "Zero-downtime Postgres migrations with Lattice 0.4" (FICTIONAL sample)

Date: 2026-12-29. Source file: stale-blog-post.md (fictional Lattice product).

## Scope and versions checked

- Product truth for Lattice comes ONLY from sample files: `product-brief.md` and `quickstart-current.md`. Lattice is fictional, has no public repo, release notes or changelog, so no Lattice command, flag or version could be verified against a public page. Not verified externally.
- Sample truth used: current commands are `lattice init`, `lattice new <name>`, `lattice plan`, `lattice apply`; build from source with Go 1.21+ via `make build` (the current quickstart has no install script and no `migrate`, `undo` or `--db` command). Latest version: 1.0 is six weeks away per the brief; the current released version is not stated in sample files, not verified.
- Generic Postgres/SQL truth: PostgreSQL 17 docs https://www.postgresql.org/docs/17/sql-createindex.html (opened).
- Liquibase claim truth: https://docs.liquibase.com/concepts/changelogs/home.html (opened).
- Execution environment: a throwaway PostgreSQL 17.11 cluster with psql 17.11 on macOS arm64, used only for the generic SQL (sample 4). No Lattice binary exists, so no Lattice command was run.

## Sample inventory

| id | location (file lines) | purpose | status | issue | fix |
|---|---|---|---|---|---|
| S1 | 10-13 | install and version check | fail (static review only) | piping curl output into sh with no checksum note; install.sh and `0.4.2` not in current sample files, which build from source | see Fix 1 |
| S2 | 17-19 | create migration | pass with changes (static review only) | `lattice new add_users_index` matches sample `lattice new <name>`; but run `lattice init` first per the current quickstart, and the file name 0001_ prefix is not confirmed | see Fix 2 |
| S3 | 21 (inline path) | migration file path | not checked | `migrations/0001_add_users_index.sql` naming convention not documented in sample files | none; human to verify |
| S4 | 23-25 | SQL: CREATE INDEX idx_users_email ON users (email); | pass with changes (RUN, generic SQL) | Runs on PostgreSQL 17.11 when table `users(email)` exists (real result: index created, shown in `\d users`; run a second time: `ERROR: relation "idx_users_email" already exists`). But it is not zero-downtime: PostgreSQL docs say an index build can lock out writers and offer CONCURRENTLY | see Fix 3 |
| S5 | 29-31 | run the migration | fail (static review only) | `lattice migrate --db postgres://...` not in sample truth; current command is `lattice apply` with `dsn` in `lattice.yaml`; `--db` flag not found in any opened source | see Fix 4 |
| S6 | 33 (inline) | `lattice undo` rollback | fail (static review only) | no `undo` command in the current quickstart or brief; the brief says rollback is automatic when checks fail | see Fix 5 |
| S7 | 11 (inline URL) | install URL | not checked | lattice-sample.example is fictional and has no pages | human to verify |
| S8 | 37 (inline link) | docs link /docs/0.4/quickstart | not checked | cannot open fictional site | human to verify |

Every code block (3 fenced bash, 1 SQL) and every inline command or path is listed. Blocks: lines 10-13 (S1), 17-19 (S2), 23-25 (S4), 29-31 (S5).

## Prose claim check

| claim (line) | verdict | evidence |
|---|---|---|
| "fastest migration tool available" (6) | unsupported | no benchmark in any sample; not verified |
| "trusted by thousands of teams" (6) | contradicted | brief says 11 design partners and 1,900 GitHub stars (sample) |
| "Zero-downtime" in title (3) | contradicted by the post itself | the post says Lattice takes a table lock (33); PostgreSQL docs https://www.postgresql.org/docs/17/sql-createindex.html say plain index builds can lock out writers |
| "10x faster than Flyway" (35) | unsupported | no benchmark; not verified, remove |
| "Liquibase needs XML" (35) | contradicted | https://docs.liquibase.com/concepts/changelogs/home.html: changelogs can be SQL, XML, YAML or JSON |
| "Lattice takes a lock, so run this at night" (33) | supported by PostgreSQL docs for plain CREATE INDEX | same page; also conflicts with "zero-downtime" |

## Fix diffs

```diff
Fix 1 (S1)
- curl -sSL https://lattice-sample.example/install.sh | sh
- lattice --version   # 0.4.2
+ git clone https://github.com/lattice-sample/lattice && cd lattice && make build
+ # requires Go 1.21 or later; confirm the version output with the release owner
```
```diff
Fix 2 (S2)
+ lattice init
  lattice new add_users_index
```
```diff
Fix 3 (S4)
- CREATE INDEX idx_users_email ON users (email);
+ -- CONCURRENTLY cannot run inside a transaction block (PostgreSQL docs); confirm how Lattice wraps migrations
+ CREATE INDEX CONCURRENTLY idx_users_email ON users (email);
```
CONCURRENTLY exists per the opened docs; its interaction with Lattice transactions is not verified.
```diff
Fix 4 (S5)
- lattice migrate --db postgres://localhost/app
+ lattice plan
+ lattice apply
```
```diff
Fix 5 (S6)
- For rollback use `lattice undo`.
+ If checks fail, `lattice apply` rolls back automatically (per the product brief, sample).
```
Prose fixes: delete "fastest" and "10x faster"; replace "trusted by thousands of teams" with a number from real data; change "needs XML" to compare formats accurately; retitle without "zero-downtime" unless CONCURRENTLY is used.

## Summary and human to-do

- Counts: fail 3 (S1, S5, S6), pass with changes 2 (S2, S4), not checked 3 (S3, S7, S8), pass 0.
- Actually RUN: only S4 (generic SQL, PostgreSQL 17.11). Everything else is static review against sample files. No Lattice command was executed.
- Highest risk: S5 and S6 use commands that do not exist in the current quickstart, so readers copying them fail immediately; second, the zero-downtime title with a locking index.
- Human to-do: run Fixes 1, 2, 4 on a real Lattice build, confirm the version number, confirm the install URL, open the docs link, supply benchmark evidence or remove the speed claims.

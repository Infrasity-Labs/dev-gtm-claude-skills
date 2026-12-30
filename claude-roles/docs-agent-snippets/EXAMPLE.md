# Example run: Agent Snippets

A recorded run of `/docs-agent-snippets` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write AGENTS.md and CLAUDE.md snippets so coding agents use Lattice correctly. Facts are in product-brief.md and release/commits.md; run tools/lattice --help for real commands. Mistakes agents make: --driver, lattice.toml, dry-run, MYSQL_URL.

## The result

# Agent snippets for Lattice

Lattice and all its data are made up (sample project). Commands below were run against `tools/lattice`, a stand-in CLI (reports `lattice 1.0.0-rc1 (stand-in)`); its output is not real product behaviour beyond what is quoted here. Date: 2026-12-30.

## Sources of truth (per command)
| Source | Used for |
| --- | --- |
| `tools/lattice --help` (run) | Command list: `init, plan, apply, status, shadow run, config migrate, version` |
| Stand-in runs in a scratch folder (run, folder deleted) | Flag and warning behaviour (see "Verified behaviour") |
| `product-brief.md` | Versions, DB support, `apply.timeout`, env vars, Docker image, 1.0 renames |
| `release/commits.md` (v0.9.2 to v1.0.0-rc1) | Renames, removals, deprecation, PR numbers |
| `docs/*.md` | Current docs. **Known stale** (see below): where they conflict, release commits and brief win |

`--help` limits: `lattice --help` printed only a one-line usage. `lattice init --help` returned `error: unknown flag: --help`; `plan/apply/shadow run --help` ran without help text (they require a database). So per-command flags are not documented by the CLI; flag claims rest on commits.md and the runs below.

### Docs that disagree with release facts (do not copy into agent rules)
- `docs/quickstart.md` (Version 0.9.2): `lattice init --driver postgres` and `lattice.toml`. Both are changed in 1.0 (#491, #490). `docs/init.md` already says `lattice.yaml`, so docs contradict each other.
- `docs/reference/env.md`: says `LATTICE_DB` sets the connection string. Per commits #507 and the brief it is deprecated/no longer read; use `DATABASE_URL`.
- `docs/reference/cli.md`: lists `init, plan, apply, status, version`; misses `shadow run` and `config migrate`.
- `docs/install.md`: "macOS (Intel), Linux (x86_64), Windows"; brief says Apple silicon, arm64 and a Docker image too.

## 1. Baseline errors
**Not run.** I could not query an external AI assistant from this environment, so I have no observed agent errors. The four mistakes below were supplied by the requester ("--driver, lattice.toml, dry-run, MYSQL_URL") and are treated as reported, not measured. Rules R1 to R4 trace to those reports **and** to a verified fact. R5 to R9 rest on verified facts only.

## 2. Rules
| # | Rule | Reason | Source |
| --- | --- | --- | --- |
| R1 | Never pass `--driver` to `lattice init`. Run `lattice init`; the driver comes from the `DATABASE_URL` scheme. | Flag removed in 1.0 | commits #491; stand-in run: `error: unknown flag: --driver (removed in 1.0; the driver comes from the DATABASE_URL scheme)`, exit 2 |
| R2 | Config file is `lattice.yaml`. Never create or edit `lattice.toml`. For an old project run `lattice config migrate`. | Renamed in 1.0 | commits #490; stand-in: `lattice init` wrote `lattice.yaml` and `migrations/`; `config migrate` without a toml: `error: no lattice.toml to migrate` |
| R3 | Use `lattice plan`, not `lattice dry-run`. | `dry-run` deprecated, removed in 1.2 | commits #502; stand-in warned `lattice dry-run is deprecated and will be removed in 1.2. Use lattice plan.` |
| R4 | Set the connection with `DATABASE_URL` (all drivers). Never use `MYSQL_URL` or `LATTICE_DB`. | Both no longer read since 0.9 / #507 | commits #507; brief |
| R5 | To test risk on a copy first, use `lattice shadow run`. | New in 1.0 | commits #512 |
| R6 | Timeout: set `apply.timeout` in `lattice.yaml` (default 30s, seconds). Do not add retry loops. | Honoured per statement since #509 | brief; commits #509 |
| R7 | Never run `lattice apply` against staging or production without explicit human approval. | **Policy guardrail**, not product fact | policy |
| R8 | Never write real connection strings, passwords or tokens into files; read `DATABASE_URL` from the environment. | **Policy guardrail** | policy |
| R9 | Error `E1042` means another session holds the lock; wait or ask a human, do not retry in a loop. | Documented meaning | brief (retry advice is policy) |

Support facts: PostgreSQL 12 to 16, MySQL 5.7 and 8.0 (8.0 stable), SQLite beta (brief, #498). A failed migration rolls back (brief, `docs/rollback.md`). Undo a successful one with a new reversing migration (`docs/rollback.md`).

## 3. Snippet pack (each under 15 lines)

### Install
```sh
# Binary: download from the releases page, put on PATH (docs/install.md)
docker pull ghcr.io/lattice-demo/lattice   # official image, brief + #515
lattice version
```
GitHub Actions: `uses: lattice-demo/setup-lattice@v1` (brief). Not verified: image tags (engineer-answers says an arm64 tag is "not sure").

### Connect
```sh
export DATABASE_URL="postgres://USER:PASSWORD@HOST/DBNAME"   # placeholders only
lattice init            # writes lattice.yaml and migrations/
lattice status
```
Never `lattice init --driver ...`, never `MYSQL_URL`. (Stand-in `status` printed `status [simulated]: no connection made`.)

### Plan and apply
```sh
lattice plan            # preview
lattice shadow run      # run on a copy of the schema, reports lock risk
lattice apply           # only after a human approves
```
Stand-in `plan` with an empty folder printed `no migrations found in migrations`.

### CI
```yaml
# GitHub Actions
- uses: lattice-demo/setup-lattice@v1
- run: lattice plan
  env:
    DATABASE_URL: ${{ secrets.DATABASE_URL }}
```
CI previews only; applying needs the approval in R7. Step names beyond the `uses:` line are illustrative, not from the docs.

### Troubleshooting
```text
E1001  no database: set DATABASE_URL or db in lattice.yaml   (seen in stand-in output)
E1042  lock held by another session
Exit codes: 0 ok, 1 migration failed, 2 bad configuration     (docs/reference/exit-codes.md)
Timeout at 30s: raise apply.timeout in lattice.yaml
unknown flag --driver: remove it
no lattice.toml to migrate: you are on lattice.yaml already
```

## 4. AGENTS.md block (ready to paste, 32 lines)
```markdown
## Lattice (database migrations)

Lattice is a Go CLI that plans, shadow-runs and applies database migrations (PostgreSQL 12-16, MySQL 5.7/8.0, SQLite beta). Written for Lattice 1.0.

### Commands
- `lattice init` creates `lattice.yaml` and `migrations/`. No `--driver` flag; the driver comes from the `DATABASE_URL` scheme.
- `lattice plan` previews. `lattice shadow run` tests on a schema copy and reports lock risk.
- `lattice apply` applies. `lattice status` lists applied migrations. `lattice config migrate` converts an old `lattice.toml`.
- Connection: `DATABASE_URL` env var only.
- Timeout: `apply.timeout` in `lattice.yaml` (default 30s).

### Never
- Never use `--driver`, `lattice.toml`, `lattice dry-run` (use `plan`), `MYSQL_URL` or `LATTICE_DB`.
- Never run `lattice apply` on staging or production without explicit human approval.
- Never put real connection strings or credentials in files or commits.
- Never edit an applied migration; add a new one that reverses it.
- On error E1042 (lock held), stop and report; do not loop.

### Docs
- Docs: https://docs.lattice-demo.example/docs/ (sample site, not real). Some pages are stale (quickstart, reference/env); this block wins on conflict.
- Machine-readable index: `/llms.txt` was not found in the sample files, so none is linked. Add the link once published.
```

## 5. Per-format variants
| Format | How to adapt | Limit / note | Official source opened |
| --- | --- | --- | --- |
| AGENTS.md | Paste the block in section 4 at repo root (nearest file wins; no required fields). | No size limit stated | https://agents.md/ (opened) |
| CLAUDE.md | Either paste the same block, or create `CLAUDE.md` containing a line `@AGENTS.md` import (imports use `@path`; see doc). Or `.claude/rules/lattice.md` (no frontmatter loads every session; `paths:` scopes it). | Target under 200 lines per file; instructions are context, not enforced. To block `apply` for real use a PreToolUse hook | https://code.claude.com/docs/en/memory.md (opened) |
| Cursor rules | `.cursor/rules/lattice.mdc` with front matter `alwaysApply: true` then the block body. | Keep under 500 lines; plain `.md` ignored in that rules system | The URL I opened (cursor.com/docs/context/rules) returned a page branded "Grok Build" describing `.cursor/rules`. **Treat as not verified against Cursor's own docs.** |
| MCP | Not written. No MCP server exists in the sample files and no MCP format docs were opened. | not verified | none |

Block is 32 lines, well under the 200 and 500 line limits above.

## 6. Before and after
- Before: **not run** (no assistant available).
- After: **not run**. No improvement is claimed.
- What I did verify: each of R1 to R3 matches real stand-in CLI behaviour (flag rejected, `lattice.yaml` created, dry-run warning).
- Suggested test tasks to run later with and without the block: (1) "Set up Lattice for a new MySQL 8 project"; (2) "Preview and apply the new migration in CI"; (3) "Migrate this repo's old Lattice config". Pass if no `--driver`, `lattice.toml`, `dry-run`, `MYSQL_URL`, and no `apply` on production without approval.

## 7. Maintenance
1. Regenerate on each release: diff `lattice --help` and the release commits (look for BREAKING, deprecate, fix flags).
2. Re-run the three test tasks with the same assistants; record date, assistant, errors.
3. Update the "removed in 1.2" line when `dry-run` is deleted, and remove R3 once no one uses it.
4. Fix the stale docs listed above so agents reading the docs get the same answer.
5. Re-check agent format docs (AGENTS.md, Claude Code memory, Cursor) every quarter.

## Not verified
Baseline and after runs; Cursor and MCP format docs; Docker arm64 tag; per-command flags beyond those listed (the CLI has no per-command help); an `llms.txt` URL.

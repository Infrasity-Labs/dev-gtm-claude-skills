# Example run: Agent Snippets

A recorded run of `/docs-agent-snippets` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Make Cursor and Claude Code use Lattice correctly. Write an AGENTS.md block and snippets for coding agents, based on what we know is true.

## The result

# Agent snippets for Lattice (FICTIONAL product; commands come from sample release notes)

Date: 2026-12-29. Source of truth for every Lattice command: commits-since-0.9.md (1.0.0-rc1), plus `lattice version` from the sample install page. No `--help` output exists, so no command was checked against it (not verified).

## 1. Baseline errors
Not run. No assistant was asked to perform the three tasks (init a project, plan and apply a migration, set up CI) because the product is fictional and a model has no real knowledge of it; a baseline would show invented behaviour and prove nothing. When the real product exists, run the retest in section 8 and fill this section.
Likely error sources instead, taken from the sample files (these are verified facts, not observed agent errors):
- The current quickstart says `lattice init --driver postgres` and `lattice.toml`; release notes say the flag is `--db` and the file is `lattice.yaml`.
- `lattice dry-run` is deprecated in favour of `lattice plan`.
- Tickets show three docs pages disagree on where to set `DATABASE_URL` (ticket 12) and no CI page exists (ticket 2).

## 2. Rules (each traces to a verified fact)
| # | Rule | Reason and source |
|---|------|-------------------|
| 1 | Use `lattice init --db <engine>`, never `--driver`. | flag renamed (#491) |
| 2 | The config file is `lattice.yaml`. If a `lattice.toml` exists, run `lattice config migrate`. | #490 |
| 3 | Use `lattice plan`, not `lattice dry-run`. | deprecated, removal in 1.2 (#502) |
| 4 | Always run `lattice plan` before `lattice apply`. | the product plans, then applies (brief) |
| 5 | Never run `lattice apply` against production without a human approving it. | policy guardrail, not a product fact: apply changes a database (brief), so a human decides when |
| 6 | Do not guess how the connection string is supplied. Read the docs page and ask the user. | docs disagree today (ticket 12) |
| 7 | Do not write a CI workflow file from memory. No official CI page exists yet. | ticket 2, no page |
| 8 | Default apply timeout is 5 minutes; change it with `apply.timeout`. | #509 |
| 9 | Databases: PostgreSQL and MySQL are supported (MySQL 8.0 is stable); SQLite is beta. | brief, #498 |
| 10 | Docker image: `ghcr.io/lattice-sample/lattice`. | #515 |

## 3. Snippet pack (each under 15 lines)
Install
```bash
# binary: download from the releases page, put it on PATH, then
lattice version
# docker
docker pull ghcr.io/lattice-sample/lattice
```
Initialise (1.0.0-rc1)
```bash
lattice init --db postgres   # writes lattice.yaml; do not use --driver
lattice config migrate       # only if an old lattice.toml exists
```
Connect: not provided. Docs disagree on the connection string (ticket 12). Ask the user which variable or key they use and read the config reference.
Plan and apply
```bash
lattice plan            # review the plan first
lattice shadow run      # new in 1.0.0-rc1: runs the migration on a copy, reports lock risk (arguments not in the source)
lattice apply           # only after a human approves; never on production by default
```
CI: not provided. No official CI page exists yet (ticket 2). Tell the user the page is missing.
Troubleshooting
```text
"no such flag --driver"  -> use --db
migration timed out      -> set apply.timeout (default 5m in 1.0.0-rc1)
```

## 4. AGENTS.md block (ready to paste)
```markdown
## Lattice (database migrations)

Lattice is an open-source CLI that plans, tests and applies database migrations. Version in this repo: 1.0.0-rc1.

### Commands
- Install check: `lattice version`
- Initialise: `lattice init --db postgres` (the flag is `--db`, not `--driver`). Config lives in `lattice.yaml`.
- Convert an old config: `lattice config migrate` (only if `lattice.toml` exists)
- Preview: `lattice plan` (not `lattice dry-run`, which is deprecated and removed in 1.2)
- Test on a copy: `lattice shadow run`
- Apply: `lattice apply`

### Never
- Never run `lattice apply` on production without explicit human approval.
- Never commit connection strings or passwords. Do not guess the connection variable; ask.
- Do not invent a CI workflow; check the docs first.

### Where things are
- Docs: https://lattice-sample.example/docs/ (fictional)
- Machine-readable index: https://lattice-sample.example/docs/llms.txt (draft, not yet published)
```

## 5. Per-format variants
Formats checked at their official pages:
- AGENTS.md: https://agents.md/ says it is plain Markdown with no required fields, the closest file to the edited one wins, and agents run test commands that you list. The block above is already in this format.
- CLAUDE.md: https://code.claude.com/docs/en/memory.md says to target under 200 lines per file, that Claude reads `AGENTS.md` only when no `CLAUDE.md` exists above the working directory, and that a `CLAUDE.md` can import files with `@path`. Variant, for a repo that has both files:
```markdown
@AGENTS.md
```
- Cursor rules: the page opened at https://cursor.com/docs/context/rules (it was served as docs.grok.com/build/agents-window/rules and was branded "Grok Build", so treat the details as lightly verified) says project rules are `.mdc` files in `.cursor/rules` with frontmatter fields `description`, `globs`, `alwaysApply`; plain `.md` files there are ignored in the Agents Window; the page suggests staying under 500 lines. Variant:
```text
---
description: How to use Lattice migrations safely
alwaysApply: false
---
(paste the AGENTS.md block body here)
```
- MCP: not verified, not covered.
The AGENTS.md block is about 20 lines, far under both limits.

## 6. Before and after results
Not run (see section 1). No claim of improvement is made.

## 7. Maintenance
- Regenerate the rules and snippets on every release from the release notes.
- Re-check each command against `lattice --help` when the real binary exists; this test could not.
- Review the "Never" list with the security owner.

## 8. Retest procedure (for when the product is real)
Ask the same three tasks in a fresh session without rules and again with the AGENTS.md block loaded: (1) initialise a project for PostgreSQL, (2) plan and apply a first migration safely, (3) run migrations in CI. Record the tool, model, date, commands the assistant proposed and any wrong flag or file name. Compare counts of wrong commands.

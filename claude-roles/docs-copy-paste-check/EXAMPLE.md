# Example run: Copy-Paste Check

A recorded run of `/docs-copy-paste-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People say our quickstart commands fail when pasted. Audit the code blocks in docs/ and examples/api-samples.md and fix them. Shell is bash on macOS and Linux. tools/lattice is a runnable stand-in for the CLI and tools/mock_cloud.py a stand-in API server. Product version is 1.0.0-rc1.

## The result

# Copy-paste check, 2026-12-30

Lattice, its data, the `tools/lattice` CLI and `tools/mock_cloud.py` are made up. The CLI and API are stand-ins; "works" below means "works against the stand-in", not against a real product. Inputs (docs/, examples/) were not edited; corrected blocks live only in this file.

## Scope and assumptions
- Product version: 1.0.0-rc1 (`lattice version` prints `lattice 1.0.0-rc1 (stand-in)`).
- Shell: bash on macOS and Linux (as requested). PowerShell was not checked. Note that `docs/install.md` lists Windows as supported, so a PowerShell variant of every shell block is missing (see P6).
- Files audited: 29 pages in `docs/` (all `.md`, including cloud/, concepts/, reference/) plus `examples/api-samples.md`.
- **Counts:** 12 blocks total.
  - 8 fenced blocks, all in `examples/api-samples.md` (1 python, 1 javascript, 4 bash, 2 text). The 29 pages in `docs/` contain **0 fenced blocks**.
  - 4 unfenced command or code blocks (logged as defects "not in a code block"): `docs/install.md:15` (indented), `docs/write-migration.md:13` (indented), `docs/quickstart.md:12` and `:15` (commands inline in numbered prose).
  - Not counted as blocks: inline mentions that name a command as a reference, not as a step to paste (`init.md:9`, `run.md:9`, `reference/cli.md:11`, `quickstart.md` line 3 of step 3 about `[db]`). Those are fine for now, but see P3 for the config key.
- Clean blocks: 1 of 12 (`api-samples.md:23-25`, output `200`, correctly separated and tagged `text`). The other 11 appear in the table.
- Run vs read: blocks marked **run** were executed in a scratch folder (`scratch/a`, `scratch/b`, `scratch/c`) against the stand-ins, with the mock API on port 8811 (not 8791, to avoid clashes with other runs; port swapped via `sed` for the original blocks). Blocks marked **read** were only compared with `release/commits.md`, `docs/changelog.md` and `--help`.

## Defect table

Severity: blocker = pasted command fails or does the wrong thing; annoying = works with extra effort or surprise; style = convention only.

| # | Page | Line | Block | Problem | Sev. | Run? |
|---|------|------|-------|---------|------|------|
| 1 | docs/quickstart.md | 12 | `lattice init --driver postgres` (inline in step 2) | `--driver` was removed in 1.0.0-rc1. Run result: `error: unknown flag: --driver ...`, exit 2. Page says "Version: 0.9.2" and says the command creates `lattice.toml`, but 1.0 writes `lattice.yaml`. Also not in a code block. | blocker | run |
| 2 | docs/quickstart.md | 15 | `lattice apply` (inline in step 5) | Not in a code block. Relies on a migration file and connection string from steps 3 and 4 (state), and step 3 points to `lattice.toml` `[db]` which 1.0 ignores (run: `warning: lattice.toml is ignored in 1.0`, then `nothing to apply`, exit 0, silent no-op). | blocker | run |
| 3 | docs/quickstart.md | 13 | "Set your connection string in `lattice.toml` under `[db]`" (config in prose) | Config instruction in prose, no file-name-labelled block, stale file and format. | blocker | run |
| 4 | docs/install.md | 15 | `    lattice version` (indented, no fence) | Not in a code block, no language tag. Command itself works (run: `lattice 1.0.0-rc1 (stand-in)`). | annoying | run |
| 5 | docs/write-migration.md | 13 | `    CREATE TABLE users ...` (indented, no fence) | Not in a code block; no file-name label (which file? text above says `0001_users.sql`); reader cannot tell where to paste it. SQL itself ran OK on the SQLite stand-in. | annoying | run |
| 6 | examples/api-samples.md | 3-8 | python | Hard-coded `127.0.0.1:8791`; `LATTICE_TOKEN` is used but never explained or set (run: `KeyError: 'LATTICE_TOKEN'`). Also `== []` prints `True` only on an empty audit log, so it is not a general success check. | blocker | run |
| 7 | examples/api-samples.md | 10-15 | javascript | Same URL and token problems. Run without the token: HTTP `401` (sends `Bearer undefined`). Top-level `await` needs an ES module (`.mjs`), not said. | blocker | run |
| 8 | examples/api-samples.md | 17-19 | bash curl | Real-looking token `demo-writer-token` inline and hard-coded URL; differs from the two samples above (variable vs literal). Works (`200`). | annoying | run |
| 9 | examples/api-samples.md | 27-29 | `lattice init --driver postgres` | Removed flag (same as row 1). Run: exit 2. | blocker | run |
| 10 | examples/api-samples.md | 31-33 | `lattice apply --db "$PRODUCTION_DATABASE_URL"` | `--db` is not in the 1.0.0-rc1 command list (`release/commits.md`) or the CLI usage; the stand-in silently ignores it and reads `DATABASE_URL` instead (run: `error: no database ... (E1001)`, exit 2). The placeholder is an env var name that suggests running against production, and nothing is said about setting it. Unsafe example for a paste. | blocker | run |
| 11 | examples/api-samples.md | 35-37 | `$ lattice plan` | Leading `$` prompt in the copy area. Run: `bash: $: command not found`, exit 127. Also fails without `DATABASE_URL` or migrations (state). | blocker | run |
| 12 | examples/api-samples.md | 39-41 | text output | Separated from the command (good). Real output for the Postgres URL starts `plan [simulated]:` and adds a `  - 0001_users.sql` line; the shown line matches only a SQLite database with one pending `0001_users.sql`. Output depends on state not stated. | annoying | run |
| 13 | examples/api-samples.md | 17-19, 27-37 | bash blocks | No stated working directory/ordering: `init` must come before `plan`/`apply`, a migration must exist, and `DATABASE_URL` must be set; none of it is said. | annoying | run |

Not found: smart quotes, tab characters, broken line continuations, `PASSWORD`-like real secrets (only the stand-in demo tokens). Searched with a regex for tabs and curly quotes in all audited files: no matches.

## Corrected blocks

Placeholders use `<ANGLE_BRACKETS>` plus a line above explaining them. Change the base URL once with `LATTICE_API`; the stand-in sample port is only a default.

**Rows 1-3, quickstart steps 2, 3, 5 (replace the numbered steps with these blocks, prose otherwise untouched):**

Step 2:

````markdown
```bash
lattice init
```
````
(Creates `lattice.yaml` and `migrations/`. The database driver now comes from the scheme of `DATABASE_URL`.)

Step 3:

````markdown
Replace `<YOUR_DATABASE_URL>` with your connection string, for example one that starts with `postgres://`:

```bash
export DATABASE_URL="<YOUR_DATABASE_URL>"
```
````

Step 5:

````markdown
```bash
lattice apply
```

Expected output (a separate block so it is not copied):

```text
1 migration applied
```
````
Also change `Version: 0.9.2` to `1.0.0-rc1`. (Run: with `DATABASE_URL=sqlite:///app.db`, `lattice init`, one migration, `lattice plan`, `lattice apply` printed `1 migration applied`; a second `apply` printed `nothing to apply`. With a `postgres://` URL the stand-in prints `apply [simulated]: ...` instead.)

**Row 4, install.md:15**

````markdown
```bash
lattice version
```
````

**Row 5, write-migration.md:13**

````markdown
Save this as `migrations/0001_users.sql`:

```sql
CREATE TABLE users (id serial primary key, email text);
```
````

**Row 6, python (api-samples.md:3-8):**

```python
# Before running: export LATTICE_API=<YOUR_API_URL> LATTICE_TOKEN=<YOUR_API_TOKEN>
import os, urllib.request

api = os.environ["LATTICE_API"]
req = urllib.request.Request(api + "/v1/audit-events",
    headers={"Authorization": "Bearer " + os.environ["LATTICE_TOKEN"]})
print(urllib.request.urlopen(req).status)
```

(Run with the stand-in on port 8811: the original comparison variant printed `True`. The `.status` variant above was not run; it uses the same call as the JavaScript sample.)

**Row 7, javascript (save as `audit.mjs`, run `node audit.mjs`; needs Node 18+):**

```javascript
// Before running: export LATTICE_API=<YOUR_API_URL> LATTICE_TOKEN=<YOUR_API_TOKEN>
const api = process.env.LATTICE_API;
const res = await fetch(`${api}/v1/audit-events`, {
  headers: { Authorization: `Bearer ${process.env.LATTICE_TOKEN}` },
});
console.log(res.status);
```
Run (Node, as `f.mjs`, with `LATTICE_API=http://127.0.0.1:8811` and the stand-in write token): `200`.

**Row 8, curl:**

Set once, above all three API samples: `<YOUR_API_URL>` is your Lattice Cloud API base URL (the stand-in uses `http://127.0.0.1:8791` by default) and `<YOUR_API_TOKEN>` is a token with the `audit:read` scope, created in Cloud settings.

```bash
export LATTICE_API="<YOUR_API_URL>"
export LATTICE_TOKEN="<YOUR_API_TOKEN>"
```

```bash
curl -s -o /dev/null -w "%{http_code}\n" \
  -H "Authorization: Bearer $LATTICE_TOKEN" \
  "$LATTICE_API/v1/audit-events"
```

```text
200
```
(Run with `LATTICE_API=http://127.0.0.1:8811` and the stand-in demo write token: `200`.)

**Row 9, init:**

```bash
lattice init
```

**Row 10, apply (remove `--db`, do not name production):**

```bash
export DATABASE_URL="<YOUR_DATABASE_URL>"
lattice apply
```
`<YOUR_DATABASE_URL>` is the connection string of the database to change. Try it on a non-production database first. (`--db` is not documented for 1.0.0-rc1: not verified beyond the stand-in, which ignores it.)

**Row 11, plan:**

```bash
lattice plan
```

**Row 12, plan output (state it depends on):**

Run `lattice plan` in a folder where `lattice init` was run, `DATABASE_URL` is a `sqlite:///` URL and `migrations/0001_users.sql` is the only pending file. Output:

```text
plan: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s
  - 0001_users.sql
```
(Run, exactly this output. With a `postgres://` URL the first word is `plan [simulated]:`.)

**Row 13:** put one prerequisite line above the first command block: "Run these in an empty project folder, after `lattice init`, with `DATABASE_URL` set and a migration saved in `migrations/`."

## Repeating patterns
- P1 Command or code not fenced (4 of 12 blocks): install, write-migration, quickstart x2.
- P2 Stale 0.9.2 syntax (`--driver`, `lattice.toml`, `[db]`, version header) in 3 blocks across 2 pages.
- P3 Remaining stale statements elsewhere, in prose, outside this task's scope and not changed: `docs/reference/env.md` says `LATTICE_DB` sets the connection string, and `docs/mysql.md` says `MYSQL_URL`; both are no longer read in 1.0.0-rc1 (`DATABASE_URL` only, per `release/commits.md`). `docs/reference/cli.md` lists no `shadow run` or `config migrate`. These need a prose fix by the page owner.
- P4 Hard-coded URL, port and token in code samples (3 of 3 API samples); the token variable is used without being explained (2 of 3).
- P5 Leading `$` prompt (1 block).
- P6 Shell variants: only bash exists; install.md claims Windows support but no PowerShell form of any command, `export` or `curl` line is given. [Assumption: out of scope as the request said bash only.]
- P7 Missing prerequisite state (folder, env var, migration file) in 4 of 6 CLI blocks.
- P8 Production-looking placeholder (`$PRODUCTION_DATABASE_URL`) in an example.

## Lint rules the team can automate
1. `no-unfenced-code`: any indented (4-space) block or numbered-step inline command that starts with a known CLI name (`lattice`) must be a fenced block.
2. `no-prompt-in-fence`: a fenced `bash`/`sh` block may not have lines starting with `$ ` or `> `.
3. `fence-needs-language`: every fence has a language tag; output uses `text`.
4. `output-in-own-fence`: a `text` output block must not be inside, or be the same fence as, a command.
5. `placeholder-style`: placeholders must match `<UPPER_SNAKE>`, and the angle-bracket name must be explained in the text directly above the block.
6. `no-literal-secret`: reject strings matching `Bearer [A-Za-z0-9_-]{8,}` and `token-like` names except `$VARIABLE` or `<PLACEHOLDER>` forms.
7. `no-hardcoded-host`: reject `127.0.0.1:<port>` and `localhost:<port>` in code blocks; use `$LATTICE_API`.
8. `config-needs-filename`: config blocks (`yaml`, `toml`, `sql` migration) need the file name in the line above.
9. `version-flags`: CI runs every `lattice` command in docs against `lattice --help`/the version under test and fails on `unknown flag`.
10. `smart-quote-and-tab`: reject `“ ” ‘ ’` and tab characters in fences. (Currently 0 hits.)
11. `no-production-names`: reject `PROD`/`PRODUCTION` in variable names in examples.

## Blocks not verified
- Real Lattice product, real Postgres or MySQL behaviour (stand-in simulates `postgres://` and `mysql://`; only the SQLite path really executed).
- PowerShell or Windows variants (not requested; nothing written).
- Python corrected block with `.status` (row 6) was not run itself; only the original comparison form (`True`) and the same HTTP call via JS and curl (`200`) were run.
- The `--db` flag behaviour on a real 1.0.0-rc1 binary (not in `release/commits.md`; stand-in ignores it).
- The pages' link targets and prose were not checked (not in scope).
- Corrected blocks for rows 4 and 5 were not run as pasted; the quickstart flow (rows 1-3) was run with the same commands in `scratch/b`. No docs file was changed.

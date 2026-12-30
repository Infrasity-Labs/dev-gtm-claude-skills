# Example run: Copy-Paste Check

A recorded run of `/docs-copy-paste-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People say our quickstart commands fail when pasted. Audit the code blocks and fix them.

## The result

# Copy-paste check: Lattice quickstart (quickstarts/copy-paste-check-2026-12-29.md)

Based on sample data (FICTIONAL). Page audited: `quickstart-current.md`, 28 lines. Target version v1.0.0-rc1 per `commits-since-0.9.md`. Assumed shells: bash and PowerShell (not stated by the user).

## Scope and counts
- Fenced code blocks found: 0 (checked with `grep -c` for triple backticks, result 0). Smart quotes: 0, leading `$` or `>` prompts: 0, tab characters: 0 (grep, run).
- Commands, config and code that exist as unfenced text: 5 blocks (3 commands, 1 SQL file, 1 filename mention) at lines 11, 18 to 19, 22, 25 and the file name on 11.
- Blocks that a reader needs but the page does not have: 2 (step 1 install command, step 3 connection string).
- Verified by running: 0 of 7. The binary is fictional and not installable; every verdict below is read-only (unrun), compared against the release note list.

## Defect table
| # | Page and line | Block | Problem | Severity | Corrected block |
|---|---|---|---|---|---|
| 1 | quickstart L11 | `lattice init --driver postgres` (command, unfenced) | Not in a code block, so it cannot be copied cleanly. Flag `--driver` was renamed to `--db` (commit #491, a breaking change). The file named in the same line, lattice.toml, is now lattice.yaml (#490). | blocker | see below |
| 2 | quickstart L11 | `lattice.toml` (file name in prose) | Wrong name for the current release (#490). The page's own note on L12 contradicts the text. | blocker | `lattice.yaml` |
| 3 | quickstart L8 (step 1) | install, no command at all | A reader has nothing to paste; "(No checksum, no OS list.)" is a note left in the page text. | blocker | see below |
| 4 | quickstart L15 (step 3) | connection string, no block | "Set your connection string. See the configuration page." No variable name, no example, no shell variant. Ticket 12 shows three pages disagree about the name. | blocker | see below |
| 5 | quickstart L18 to 19 | `migrations/001_users.sql` plus SQL (code, unfenced) | File name not labelled as a file, no fence or language tag, assumes the `migrations/` directory exists. | annoying | see below |
| 6 | quickstart L22 | `lattice plan` (command, unfenced) | Not fenced. Depends on the connection from step 3, which has no copyable block (state dependency). | annoying | see below |
| 7 | quickstart L25 | `lattice apply` (command, unfenced) | Not fenced. Applies to whatever database is configured; no warning to use a throwaway database. | annoying | see below |

### Corrected blocks
Defects 1 and 2 (flag and file name; whether 0.9.2 already used `--db` is not verified, the quickstart note says yes and the commit list says the change came after 0.9.2):
```bash
lattice init --db postgres
```
This creates `lattice.yaml` (not verified, from commit #490).

Defect 3 (install; the single method taken from commit #515, not verified by running):
```bash
docker pull ghcr.io/lattice-sample/lattice
```

Defect 4 (connection; the variable name DATABASE_URL comes from ticket 12 and is not verified as the name the binary reads):
```bash
export DATABASE_URL="postgres://<USER>:<PASSWORD>@localhost:5432/<DBNAME>"
```
PowerShell variant:
```powershell
$env:DATABASE_URL = "postgres://<USER>:<PASSWORD>@localhost:5432/<DBNAME>"
```
Placeholders `<USER>`, `<PASSWORD>`, `<DBNAME>` must be explained directly above the block.

Defect 5:
```bash
mkdir -p migrations
```
File `migrations/001_users.sql`:
```sql
CREATE TABLE users (id serial primary key, email text);
```

Defects 6 and 7:
```bash
lattice plan
```
```bash
lattice apply
```
Add above the apply block: "Run this against a throwaway local database."

## Repeating patterns
- Commands written inside sentences (3 of 3 commands).
- Flags and file names stale against the release (2 defects, both from the same breaking change).
- Required state not shown (connection string and directory).
- A note about the real behaviour left inside the page (L12), which signals the page itself is known to be wrong.

## Lint rules the team can automate
1. `fence-required`: every command, config and code sample must be in a fenced block with a language tag.
2. `file-label`: config and code blocks name their file path on the line above or in the fence info string.
3. `flags-from-help`: CI extracts flags from blocks and compares them with the pinned release's `--help`; fail on unknown flags.
4. `placeholder-style`: placeholders are `<UPPER_SNAKE>` and appear in a legend directly above the block.
5. `state-declared`: a block that uses a variable or directory must have the creating block on the same page.
6. `shell-variants`: env var blocks need bash and PowerShell versions.
7. `no-internal-notes`: no text such as "(Real behaviour in ...)" is allowed in published pages.

## Blocks not verified
All seven. The `docker pull` image name and the `DATABASE_URL` name are taken from sample files and not run; `lattice init --db postgres` is taken from the commit list, not from `--help`.

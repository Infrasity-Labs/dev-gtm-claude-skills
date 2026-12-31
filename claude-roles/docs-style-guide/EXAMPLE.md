# Example run: Style Guide

A recorded run of `/docs-style-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a style guide from our docs. Sample pages are docs/install.md, docs/write-migration.md, docs/run.md, docs/reference/config.md and docs/cloud/approvals.md. Product naming is in product-brief.md.

## The result

# Lattice docs style guide

> Lattice and all its data (pages, commands, config keys) are made up sample data. This guide was drafted from five real sample pages, not from any real product.

Reading time: about 5 minutes. Short on purpose: every rule is one a contributor can follow and a tool or reviewer can check.

## 1. What the audit found

Evidence pages: A `/docs/install`, B `/docs/write-migration`, C `/docs/run`, D `/docs/reference/config`, E `/docs/cloud/approvals`. Counts are from the files; the sample is small (five pages, 5 to 12 lines of body each), so treat the findings as habits, not proof.

| Area | Finding | Evidence |
| --- | --- | --- |
| Sentence length | Short. Longest sentence is about 12 words; most are 3 to 10. | A, B, C, E |
| Person | Mostly imperative ("Download it", "Name it", "Run `lattice apply`"). No "you" in the five pages; "teams" and "Admins" in E. | A, B, C, E |
| Tense | Present tense throughout. | all |
| Heading case | Sentence case. H1 repeats the front matter title. | all |
| Lists | Tables for reference (D). No bullet or numbered lists in the sample. | D |
| Code blocks | Indented blocks with no language tag or file label (A, B). Inline code for commands, keys and paths. | A, B |
| Links | Descriptive, relative ("[Rollback](/docs/rollback)") but wrapped in "see". | C |
| Term variation | "Lattice" (product) vs "Lattice Cloud" is consistent. Platform list in A says "macOS (Intel)" only; the product brief says Intel and Apple silicon, Linux x86_64 and arm64. "How long to wait" (D) gives no unit; the brief says seconds, default 30s. The `db` key (D) is not tied to `DATABASE_URL`, which the brief names as the config source of truth. | A, D, product-brief.md |
| Front matter | `title`, `url`, `last_updated` on every page. | all |

Gaps the audit found that this guide fixes: untagged code blocks, a missing unit and default in a config table, a platform list that is out of date against the brief, and no stated rule for `you`.

## 2. Voice: five rules

Default voice (no separate brand notes were provided): direct, second person, active, present tense.

**1. Tell the reader what to do, in the imperative.**
- Before (real, A): "Supported: macOS (Intel), Linux (x86_64), Windows."
- After: "Lattice runs on macOS (Intel and Apple silicon), Linux (x86_64 and arm64) and Windows."
- Real good example to keep (C): "Run `lattice apply` to apply pending migrations."

**2. Keep sentences under 20 words. One idea each.**
- Real (B): "Keep migrations small." Fine, but add the reason.
- After: "Keep each migration small, so a failed one rolls back quickly."

**3. Use "you" when addressing the reader, not "teams" or "admins" as a stand-in.**
- Before (real, E): "Admins configure approvers in the dashboard: Settings, then Approvals."
- After: "If you are an admin, set approvers in the dashboard under **Settings > Approvals**."

**4. Use active voice and name the actor.**
- Before (real, D): "How long to wait"
- After: "Seconds Lattice waits for a lock before it stops the run. Default: 30."
  (Unit and default come from the product brief; check them against the code before you publish.)

**5. Do not hedge, and do not write "see".**
- Before (real, C): "If a check fails, Lattice rolls back (see [Rollback](/docs/rollback))."
- After: "If a check fails, Lattice rolls back. Read [Rollback](/docs/rollback) for what is undone."

## 3. Formatting rules

- **Front matter:** every page has `title`, `url` and `last_updated`. Update `last_updated` on every content edit.
- **Headings:** sentence case ("Write a migration"). One H1 that matches `title`. Do not skip levels.
- **Links:** link text names the destination ("[Rollback](/docs/rollback)"). Never "here" or "this page". Use site-relative paths for internal links.
- **Admonitions:** use the Callout component (MDX pages) for Note, Warning and Danger only. Use Warning for anything that loses data or locks tables. Do not stack callouts.
- **Tables:** use for reference with two or more attributes per item (as in config keys). Every table has a header row and no empty cells. A config table has columns Key, Type, Default, Meaning.
- **Lists:** numbered for steps that must run in order, bulleted for everything else. Start each item the same way (all verbs or all nouns).
- **UI paths:** bold, with `>` between steps: **Settings > Approvals**.
- **Screenshots:** only when words cannot show the UI. Add alt text that says what the reader should notice. Re-check when the UI changes. (The sample pages have none today.)
- **Code blocks:** fenced, always with a language tag (`sql`, `bash`, `yaml`, `toml`, `text` for output). Add a file label when the block is file content: ` ```sql title="migrations/0001_users.sql" `.

## 4. Code and command rules

- **Prompt:** no `$` prefix in blocks meant for copying. Show output in a separate `text` block under the command.
- **Placeholders:** `UPPER_SNAKE_CASE` in angle-free form, for example `DATABASE_URL`, and say what to replace right after the block.
- **Long commands:** break with `\` at a flag boundary, one flag per line after the third.
- **Output:** never mix commands and output in one block.
- **Config:** show `lattice.yaml` examples. Mention `lattice.toml` only on pages about upgrading; the brief says 1.0 renames it to `lattice.yaml`.
- **Connection strings:** use `DATABASE_URL`. Do not document `LATTICE_DB` (deprecated) or `MYSQL_URL` (removed in 0.9) except in upgrade or deprecation pages.
- **Versions:** state the version a feature arrived in ("added in 0.9") and keep pre-release features labelled. Do not describe 1.0 features (shadow run) as available until release.
- **Sample data:** example SQL must run as written on the stated database.

Example, rewritten from page B:

```sql title="migrations/0001_users.sql"
CREATE TABLE users (id serial PRIMARY KEY, email text);
```

## 5. Terminology

| Preferred | Avoid | Reason / capitalisation |
| --- | --- | --- |
| Lattice | the tool, LATTICE, lattice (for the product) | Product name, capital L. Lowercase `lattice` only for the command. |
| `lattice` | Lattice CLI (in command context) | The command is code-formatted. |
| Lattice Cloud | the cloud, Lattice cloud | Product name, both words capitalised. |
| migration | script, change set | One term for a `.sql` file in `migrations/`. |
| apply | execute, deploy (a migration) | Matches `lattice apply`. |
| roll back (verb) / rollback (noun) | rollback (verb), roll-back | Standard split. |
| shadow copy | scratch database, sandbox | Brief term for the schema copy a plan runs on. |
| shadow run | dry run | 1.0 feature name; do not use before release. |
| lock risk | lock danger | Matches the Lock risk page. |
| `lattice.yaml` | config file, `lattice.toml` (from 1.0) | Specific file name. |
| `DATABASE_URL` | `LATTICE_DB`, `MYSQL_URL` | Brief: the one variable for every driver. |
| `apply.timeout` | wait time | Exact key; state unit (seconds) and default (30). |
| error code E1042 | lock error | Name the code; E1042 means a lock is held by another session. |
| PostgreSQL | Postgres, PG | Full name in prose. Short form only in URLs and code. |
| MySQL | mysql, My SQL | Capitalisation. |
| SQLite | sqlite, Sqlite | Capitalisation; say "beta". |
| macOS | MacOS, OSX, Mac OS | Apple's spelling. |
| Apple silicon | M1, ARM Mac | Covers the chip family. |
| Linux, Windows | | Capital first letter. |
| admin | administrator, superuser | Short and consistent in Cloud pages. |
| approver | reviewer (in Cloud approvals) | The role the Approvals page names. |
| dashboard | console, portal | Cloud UI term. |
| audit log | audit trail | Cloud feature name; CSV export. |
| select | click on, hit | Works for mouse, keyboard and touch. |
| for example | e.g. | Plain language. |
| and so on | etc. | Plain language. |
| use | utilize | Plain language. |
| Docker image | container | Refers to `ghcr.io/lattice-demo/lattice`. |

25 entries.

## 6. Inclusive and accessible rules

- Plain language: aim for reading age 12 to 14. Prefer short common words.
- No idioms or jokes that translate badly ("out of the box", "piece of cake", "heads up").
- No "simply", "just", "easy" or "obviously".
- Alt text for every image; no "image of". Decorative images get empty alt text.
- Never use colour alone to mean something. Describe it in text.
- Descriptive link text; avoid bare URLs.
- Use gender-neutral wording and "they" for one person.
- Keep tables simple, with a header row, so screen readers can read them.
- Write dates as `2026-09-20` (ISO), not `9/20`.

## 7. Reviewer checklist (12 items)

1. Page has `title`, `url` and updated `last_updated`. **[Lint: markdownlint plus a front-matter check script]**
2. One H1; headings are sentence case and do not skip levels. **[Lint: markdownlint MD001, MD025; Vale for case]**
3. Every code block is fenced and has a language tag. **[Lint: markdownlint MD040]**
4. Commands and output are in separate blocks; no `$` prompts. **[Lint: Vale or regex]**
5. Terms match the terminology table. **[Lint: Vale with a custom vocabulary]**
6. Product name is capitalised: Lattice, Lattice Cloud; command is `lattice`. **[Lint: Vale substitution rule]**
7. Sentences are short and active; reader is addressed as "you". Reviewer reads.
8. Links use descriptive text, and none are broken. **[Lint: Vale for "here" and "see"; link checker such as lychee]**
9. Config keys state type, unit and default. Reviewer checks.
10. Examples run as written on the stated database and version. Reviewer runs them.
11. Images have alt text; no idioms or "simply/just". **[Lint: markdownlint MD045; Vale for "simply", "just"]**
12. Version, platform and database claims match the product brief or release notes. Reviewer checks.

## 8. Lint plan

| Tool | Checks | Rules to add |
| --- | --- | --- |
| markdownlint | Heading levels, one H1, fenced code language, alt text | MD001, MD025, MD040, MD045 |
| Vale | Terminology table, product name case, banned words ("simply", "just", "e.g.", "etc."), "see [link]", heading case | `Lattice.Terms` substitution, `Lattice.Hedges`, `Lattice.Links` |
| Link checker (lychee) | Broken internal and external links | Run in CI on changed pages |
| Front-matter script | `title`, `url`, `last_updated` present; date is ISO | Small script in CI |

Items 7, 9, 10 and 12 stay with a human reviewer.

## 9. Limits and not verified

- Only five pages were sampled; they are short, so lists, admonitions and screenshots had no examples. Those rules are proposals, not observed habits.
- No separate brand voice notes were supplied; the default voice (direct, second person, active) was applied.
- The unit and default for `apply.timeout` come from `product-brief.md`, not from running Lattice.
- Vale and markdownlint rules named here are a plan; none were written or run.
- Entries in the terminology table about the Lock risk page and Cloud wording were not checked against every docs page.

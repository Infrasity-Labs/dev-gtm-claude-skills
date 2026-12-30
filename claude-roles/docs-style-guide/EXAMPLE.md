# Example run: Style Guide

A recorded run of `/docs-style-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write a short style guide for our developer docs so contributors stay consistent. Base it on how our pages read today.

## The result

# Lattice docs style guide (built from FICTIONAL sample pages)

Date: 2026-12-29. Evidence is the five sample pages (A to E in sample files sample-pages.md). The pages are fictional, so URLs are labelled as sample URLs. Reading time target: under 10 minutes.

## 1. Audit of the samples
| Trait | What the pages do today | Evidence |
|-------|-------------------------|----------|
| Person | mixes "you" and "we" | A /docs/install: "You'll want to download it... Then we put it on your PATH." |
| Voice | passive in places | B /docs/write-migration: "a migration is a SQL file that gets created by the user"; C: "will be applied by Lattice" |
| Tone | casual and idiomatic | B: "super easy to shoot yourself in the foot"; E: "ie.", "leverage" |
| Heading case | three styles | B "Writing Your First Migration" (title case), A "Install Lattice" (sentence case), E "Cloud: Approvals" (prefix) |
| Lists | `*` bullets in D, key and description with unequal detail | D: "apply.timeout - How long to wait" (no unit, default or type) |
| Code | prompt character in a command | A: `$ lattice version` |
| Links | "click here" | C: "(see the Rollback page for more info, click here)" |
| Terms | variants | "Postgres" in A and E, "PostgreSQL" in D; "sqlite" in A vs SQLite in the brief; "Config reference" vs "lattice.yaml" |

Sentence length was not measured (only five short excerpts, so any average would be misleading).

## 2. Voice: five rules with before and after (before text is quoted from the samples)
1. Address the reader as "you". Never "we".
   - Before (A): "Then we put it on your PATH."
   - After: "Then add it to your PATH."
2. Use the active voice and name the actor.
   - Before (B): "A migration is a SQL file that gets created by the user in the migrations folder."
   - After: "Create a SQL file in the migrations folder. Each file is one migration."
3. State facts and instructions. Leave out hype and warnings with no reason.
   - Before (B): "Don't forget to keep migrations small! It's super easy to shoot yourself in the foot with big ones."
   - After: "Keep each migration small, so that it is easier to review and to roll back."
4. Use plain words.
   - Before (E): "In order to leverage the approval workflow, you must have Postgres or MySQL databases connected, ie. not SQLite."
   - After: "To use approvals, connect a PostgreSQL or MySQL database. SQLite is not supported." (Confirm with the owner that SQLite is unsupported; the sample says "not SQLite".)
5. Say what success looks like.
   - Before (A): "Run `$ lattice version` to check. It should work."
   - After: "Run `lattice version`. Expected output: the installed version number."

## 3. Formatting rules
- Headings: sentence case ("Write your first migration"). One H1 per page. Do not skip levels. No prefix such as "Cloud:" in titles; the sidebar gives context.
- Links: link text names the destination. Before (C): "click here". After: "See [Rollback](/docs/rollback)."
- Admonitions: three types only: Note (extra info), Warning (data loss or downtime), Deprecated (with the replacement). No decorative callouts.
- Tables: for reference data with 3 or more attributes (type, default, unit). Not for layout.
- Lists: numbered for ordered steps, bulleted for unordered items, one idea per item. Use `-` as the marker.
- Screenshots: only when the screen is the point. Every image has alt text that says what it shows.
- Code blocks: always a language tag (`bash`, `sql`, `yaml`, `text` for output). Put a file label above a file excerpt, for example "migrations/001_users.sql".

## 4. Code and command rules
- No prompt character (`$`) in copyable commands. Do not mix commands and output in one block: put output in a following `text` block labelled "Expected output".
- Placeholders in angle brackets and uppercase-free: `<connection-string>`. Say what to put there.
- Long commands: one flag per line with a trailing backslash on macOS and Linux.
- Versioning: state the version a page was verified on in front matter (`product_version`), and mark renamed flags, for example "`--db` (named `--driver` before 1.0, sample commit #491)".
- Never show real credentials. Use `postgres://user:password@localhost:5432/app` style placeholders.

## 5. Terminology (14 entries)
| Preferred | Avoid | Reason |
|-----------|-------|--------|
| Lattice | lattice (in prose) | product name; the command is `lattice` in code font |
| Lattice Cloud | the cloud, Cloud edition | product name from the brief |
| PostgreSQL | Postgres, postgres (in prose) | full name; `postgres` stays only inside code or flags |
| MySQL | mysql, My SQL | vendor spelling |
| SQLite | sqlite, Sqlite | vendor spelling; the brief says SQLite is in beta |
| plan, `lattice plan` | dry run, dry-run | `lattice dry-run` is deprecated (#502, removed in 1.2 per the sample) |
| `--db` | `--driver` | flag renamed (#491) |
| `lattice.yaml` | `lattice.toml` | config format changed (#490) |
| shadow run (the command, `lattice shadow run`) | shadow test | name of the 1.0 feature (#512) |
| shadow copy (the copied database) | shadow DB | keep one name per thing |
| roll back (verb), rollback (noun) | roll-back | consistent grammar |
| connection string | db url, DSN | one term; matches the ticket wording |
| approver | reviewer (in Cloud) | the Cloud feature name |
| for example | ie., eg. | plain and translatable |

## 6. Inclusive and accessible rules
- Plain language: short sentences, one instruction per sentence.
- No idioms that translate badly ("shoot yourself in the foot", "out of the box").
- Alt text on every image; do not put the only instruction in an image.
- Descriptive link text; never "click here" or "here".
- Do not rely on colour alone in diagrams or admonitions.
- Use inclusive examples and neutral names in sample data.

## 7. Reviewer checklist (11 items)
1. Title is a sentence-case verb phrase or noun phrase.
2. Only "you", never "we".
3. Active voice in steps.
4. Every command has expected output.
5. Every code block has a language tag.
6. No `$` prompt in copyable commands.
7. Terms match the table in section 5.
8. Links have descriptive text and work.
9. Images have alt text.
10. Deprecated names carry the replacement.
11. `product_version` and `last_verified` are set.

## 8. Lint plan (tools opened for this guide)
| Rule | Tool | Note |
|------|------|------|
| Terms table, "ie.", "leverage", "click here", "in order to" | Vale (https://docs.vale.sh/) | one YAML rule per check using `extends: substitution` or `existence` |
| Heading levels, one H1, code fence language, image alt text, descriptive link text | markdownlint (https://github.com/DavidAnson/markdownlint) | rules MD001, MD025, MD040, MD045, MD059 |
| Broken links | lychee (https://lychee.cli.rs/) | Markdown and HTML |
| Voice (you vs we), active voice | Vale only for "we" as a word; active voice is checked by reviewers, not by a tool |

Example Vale rule for the terms table, following the substitution format shown at https://docs.vale.sh/ (rule names and exact patterns not run here, since no docs repo exists):
```yaml
extends: substitution
message: Use '%s' instead of '%s'.
level: error
ignorecase: false
swap:
  Postgres: PostgreSQL
  sqlite: SQLite
  "dry run": plan
```

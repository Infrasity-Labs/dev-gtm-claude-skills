# Example run: FAQ Drafts

A recorded run of `/devrel-faq-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The same questions show up every week in Discord, GitHub and support. Draft a living FAQ that moderators and docs can point to. Verify against the docs.

## The result

# FAQ drafts: Lattice (based on sample data, all fictional)

Draft date: 2026-12-29. The Lattice docs could not be opened (the product is a sample), so no entry is verified against docs. Every entry is flagged "needs docs answer" with a provisional answer taken from a community reply, a public issue, or the product brief, and marked "not verified" in the last-verified column. Private sources (support emails, sales calls, conference chats) are counted but not quoted or named.

## Question frequency table

Askers are distinct people. Two reports that may be the same person are counted separately unless the handle matches; this is noted where it applies.

| # | Question (as asked) | Sources | Distinct askers | Cost | Included |
|---|---|---|---|---|---|
| 1 | `lattice init` fails with "config not found" although lattice.yaml exists | DC Mon 09:40 kai_dev; GitHub #212 (F01); sales call (F15, private; counted, not quoted) | 3 | blocks a first run | yes |
| 2 | Crash (panic) on migration files with Windows line endings | GitHub #231 (F10); support email (F14, private) | 2 | blocks Windows users | yes |
| 3 | Shadow run never finishes or runs out of disk on a very large table; is there a size limit or sampling option? | DC Mon 14:22 sam_b, DC Fri 15:48 sam_b, F07; support email (F05, private) | 2 (the two may be the same customer; counted separately because the identity is unconfirmed) | blocks a key feature | yes |
| 4 | How do I roll back a migration that already passed checks? | DC Tue 11:03 li_wen (also F03), DC Tue 11:20 sam_b | 2 | slows a key use | yes |
| 5 | Can I get the plan as JSON (and exit code on high lock risk)? | DC Thu 13:10 li_wen; GitHub #219 (F02); GitHub #236 (F13) | 3 | feature request | yes |
| 6 | Lock risk shows HIGH for adding a nullable column; is that a bug? | DC Thu 09:15 omar_r; GitHub #224 (F06) | 2 | confusing, trust | yes |
| 7 | Is there a GitHub Actions sample workflow? | DC Tue 08:30 ruth_ops; sales call (F08, private) | 2 | nice to have | yes |
| 8 | Is SQLite production ready? | DC Wed 17:01 kai_dev (also F11, same handle) | 1 | | not included yet |
| 9 | How do I install? | DC Fri 10:02 newuser99 | 1 | | not included yet |
| 10 | Does this replace Flyway or work with it? | conference chat (F12, private) | 1 | | not included yet |
| 11 | Approvals and audit log for rollout beyond one team | sales call (F04, private) | 1 | | not included yet |
| 12 | Approval emails go to spam | support email (F09, private) | 1 | | not included yet |

Ranking: cost first (blocks a first run, then blocks a key feature, then nice-to-know), then distinct askers.

## FAQ entries (grouped by newcomer journey)

### Install and config

**1. Why does `lattice init` say "config not found" when I have a lattice.yaml?**
Direct answer (provisional): Lattice looks for `./config/lattice.yaml` by default, not `./lattice.yaml` in the repo root.
Detail: put the file in `./config/` or pass `--config` with the path. Source of the provisional answer: a community reply on Discord (ruth_ops, Mon 10:05) and the question in GitHub #212. Whether this is a bug or the intended default is not decided in the sources.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: engineer, docs partner.

**2. Lattice crashes with a panic on my Windows migration files. What do I do?**
Direct answer (provisional): this is a reported bug with Windows (CRLF) line endings, tracked in GitHub #231.
Detail: a workaround is to save the migration file with LF line endings; the workaround is not confirmed by a maintainer. Check the issue for status.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: engineer.

### Migrations and rollback

**3. How do I roll back a migration that already passed checks?**
Direct answer: the docs only describe automatic rollback today, according to two askers; no documented route for a passed migration was found.
Detail: needs an engineer to say whether a manual command exists and what to do otherwise. Do not publish a workaround until then.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: engineer.

**4. Why does lock risk say HIGH for adding a nullable column?**
Direct answer (provisional): reported on Postgres 15 in GitHub #224; the cause and whether it is a bug are not stated in the sources.
Detail: ask for the Postgres version and the exact statement when reporting.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: engineer.

### Shadow run

**5. The shadow run never finishes, or fails with "no space left on device", on a large table. Why?**
Direct answer (provisional): a community report says the shadow run needs about twice the table's disk space, and that freeing space fixed it (DC, sam_b, Fri 15:48).
Detail: whether there is a size limit or a sampling option is unanswered. Not in the docs per the asker.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: engineer.

### Integrations

**6. Can I get the plan as JSON for my approval bot?**
Direct answer: requested in GitHub #219 and #236 (with an exit code for high lock risk); the sources do not say whether it exists or is planned.
Detail: add your use case to the issue. Do not promise a release.
Docs URL: none (needs docs answer). Last verified: not verified (draft 2026-12-29). Owner: product owner.

**7. Is there a GitHub Actions sample workflow?**
Direct answer (provisional): a tutorial "Lattice with GitHub Actions" was published on 2026-11-12 according to the sample metrics file, yet two people still asked for a sample.
Detail: link the tutorial from the FAQ and the quickstart once its URL is supplied; check that the workflow file is shown in full.
Docs URL: none supplied (needs docs link). Last verified: not verified (draft 2026-12-29). Owner: docs.

Editions and pricing: no question qualified (the one related question, approvals and audit log, was asked once).

## "Needs docs answer" list (all 7 entries)

| Entry | What the docs team must answer | Owner role |
|---|---|---|
| 1 | Is `./config/lattice.yaml` the intended default? Document it, and print the searched path in the error | engineer, docs partner |
| 2 | Confirm the CRLF fix status and the workaround | engineer |
| 3 | Does a rollback after a passed migration exist? | engineer |
| 4 | Is HIGH on a nullable ADD COLUMN correct on Postgres 15? | engineer |
| 5 | Disk needed for the shadow run; size limit; sampling | engineer |
| 6 | Status of JSON plan output | product owner |
| 7 | Link the GitHub Actions tutorial and show the sample file | docs |

## How to ask a good question

Include: Lattice version, operating system, the exact command, the full error text, the database and version, and what you already tried. Do not paste credentials. For bugs, open a GitHub issue; for questions, use #help.

## Maintenance rule

Review monthly. Add a question once 2 distinct people have asked it. Mark each entry with its last verified date after checking it against the docs, and feed the "needs docs answer" list into the docs partnership list each month.

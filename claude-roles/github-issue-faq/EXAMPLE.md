# Example run: Issue FAQ

A recorded run of `/github-issue-faq` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We keep answering the same questions on Lattice issues. Make an FAQ and troubleshooting doc from our issues, with reply macros. Today is 2026-12-29.

## The result

# Lattice FAQ and troubleshooting draft (based on sample data, FICTIONAL)

Window: 2026-09-30 to 2026-12-29 (default 90 days). Data read: 12 open issues from `sample-issues.md`; no closed issues or Discussions were provided, so counts are open-issue counts only. The docs site is fictional and could not be opened; answers were checked against the sample changelog (`sample-release-diff.md`), snippets (`sample-snippets.md`) and README (`sample-readme.md`). Entries are labelled "verified against changelog only, docs not checked" where that applies. Issue authors are not named. Issue numbers refer to the fictional repo.

## Cluster counts (from the data)

| Cluster | Issues | Count | Thumbs total |
|---|---|---|---|
| Database support | #412, #447 | 2 | 21 |
| CI and shadow run | #421, #441 | 2 | 1 |
| Install and quickstart | #425, #430 | 2 | 9 |
| Integrations (Terraform, Slack) | #433, #440 | 2 | 17 |
| Large-table performance | #418 | 1 | 5 |
| Platform (Windows binary) | #445 | 1 | 4 |
| Examples (Django) | #450 | 1 | 8 |
| Rollback behaviour | #437 | 1 | 3 |

Clusters taken: 2 or more items, or 1 item with 8 or more thumbs (threshold chosen for this run): the first four plus Examples (#450, 8 thumbs). #418, #445 and #437 are bugs, so they go to the Troubleshooting table rather than the FAQ.

## FAQ entries

### Which databases does Lattice support?
From #412, #447.
Lattice supports PostgreSQL and MySQL. SQLite is in beta. CockroachDB is not listed. Source: `sample-readme.md` Features list and `product-brief.md` (sample files). Verified against README only, docs not checked. What exactly is missing in SQLite beta is not stated in any source: see docs gap ticket 2.

### How do I run a shadow run in CI (GitHub Actions)?
From #421, #441.
Add the setup action, then run the plan command with the shadow flag:
```yaml
- uses: lattice-sample/setup-lattice@v1
- run: lattice plan --shadow
```
Source: snippet 4 in `sample-snippets.md`. The change list says `lattice plan --shadow` arrives in v1.0.0-rc1, so use that version or later. Verified against changelog only, docs not checked. See docs gap ticket 1.

### What is the DB URL format for init, and why does the quickstart take so long?
From #430, #425.
Pass the database URL to init, for example `lattice init --db postgres://localhost:5432/app` (snippet 1). The change list says the quickstart was rewritten and init takes a `--db` flag. Note: step 2 of the old quickstart had the typo `lattice inti`; the command is `lattice init`. Verified against changelog and snippet only. Discrepancy found: snippet 1 shows `--db` but pins `@v0.8.0` and uses `lattice run`, while the change list says `--db` is new in the rewrite and `run` is renamed `apply`. See docs gap ticket 3. I could not confirm how long the new quickstart takes: not measured.

### Does Lattice work with Terraform or send Slack notifications?
From #440, #433.
Not today as far as the sources show: neither a Terraform provider nor notification hooks appear in the README feature list or the change list. Tell us your use case in the issue. Verified against README and changelog (absence only). Needs maintainer confirmation before publishing; see docs gap ticket 4.

### Is there an example for Django (or ORM-based) projects?
From #450.
No Django example appears in the sources. The examples repo is described in `product-brief.md` as unmaintained. Needs maintainer confirmation; see docs gap ticket 5.

## Troubleshooting table

| Symptom | Likely cause | Fix | Source |
|---|---|---|---|
| `unknown command: inti` | Typo in old quickstart step 2 | Run `lattice init` | #425 body, snippet 1 |
| `lattice plan` never finishes on a very large Postgres table, no log output | Hang on tables over 50M rows | Changelog lists a fix (PR #510) in v1.0.0-rc1; try it. Verified against changelog only | #418, `sample-release-diff.md` |
| Column default missing after an automatic rollback (MySQL 8) | Rollback bug | Changelog lists a fix (PR #507) in rc1. Do not publish until a maintainer confirms; back up before testing | #437, `sample-release-diff.md` |
| No Windows binary on release v0.9.3 | Missing asset in that release | Changelog says windows_amd64 restored in the pipeline; check the rc1 release page (not verified), or use `go install` | #445, `sample-release-diff.md`, `sample-readme.md` |
| Warning when running `lattice run` | `run` is renamed `apply`; `run` works with a warning until 1.2 | Use `lattice apply`. From the changelog, not from the issues | `sample-release-diff.md` |
| Config no longer read after upgrade | Key `db_url` renamed to `database.url`, old key removed | Rename the key. From the changelog, not from the issues | `sample-release-diff.md`, snippet 3 |

## Docs gap tickets

1. Page: new "Shadow run in CI" page. Missing: full workflow, which version provides the flag, expected output. Evidence: #421, #441.
2. Page: SQLite support. Missing: list of beta gaps. Evidence: #447 (7 thumbs). Needs the maintainer to supply the list.
3. Page: Quickstart. Missing: DB URL format per database, Docker setup step, the fix of snippet 1 (version pin, `run` vs `apply`, `inti` typo). Evidence: #425, #430 (9 thumbs).
4. Page: Integrations. Missing: statement on Terraform and notification hooks (what exists, what does not). Evidence: #433, #440.
5. Page: Examples. Missing: ORM or Django guidance. Evidence: #450.

## Saved reply macros

Saved replies (GitHub: https://docs.github.com/en/get-started/writing-on-github/working-with-saved-replies/about-saved-replies, opened; they are tied to a personal account and capped at 100).

1. Shadow run in CI: "Thanks for asking. The short answer is in our FAQ entry 'How do I run a shadow run in CI': add setup-lattice@v1 then run `lattice plan --shadow`. A fuller docs page is on our gap list. If it does not work for you, share your workflow file and version and we will look."
2. Database support: "Thanks for the question. The FAQ entry 'Which databases does Lattice support?' lists what we support today. If you need another engine, tell us the version and your use case on the tracking issue."
3. Quickstart trouble: "Sorry the quickstart slowed you down. The FAQ entry on the DB URL format and `lattice init --db` should help. Which step still blocked you? We use your reply to fix the docs."
4. Integrations: "Thanks for the idea. Terraform and Slack are covered in the FAQ entry 'Does Lattice work with Terraform or send Slack notifications?' with what exists today. Please describe your use case here so we can track it."
5. Upgrade breakages: "Thanks for the report. After upgrading, check the troubleshooting table in the FAQ: `db_url` is now `database.url` and `run` is now `apply`. If you still see the error, send your version and config."

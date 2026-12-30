# Example run: Reply Drafts

A recorded run of `/github-reply-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft replies for the open Lattice issues. Be kind and accurate. We are not ready to promise dates or features. Do not post anything.

## The result

# Reply drafts for lattice-sample/lattice (based on sample data, FICTIONAL)

Run date: 2026-12-29. Drafts only, nothing posted. The repo and docs site are fictional and could not be opened, so every answer is grounded only in the sample files named under each draft (sample-issues.md, sample-release-diff.md, sample-snippets.md, sample-readme.md, product-brief.md). Threads were not available (issue bodies only), so no comments were read. No dates or feature commitments are made; where the changelog lists a fix, the draft says so as a fact about the change list and asks the reporter to verify. The tracker linked in each feature reply is the issue itself.

## #412 Does Lattice support CockroachDB?
- Type: feature ask (acknowledge)
- Draft (81 words):

> Thanks for the clear context about moving off Flyway. Lattice currently lists PostgreSQL and MySQL, with SQLite in beta; CockroachDB is not on that list today. We are tracking the ask here, and I have not seen a plan for it. Could you tell us your Cockroach version, whether you use CockroachDB Cloud or self-hosted, and which migration steps hurt most in Flyway? That helps us judge what support would need to cover. We will update this issue if anything changes.

- Sources opened: README feature list (sample-readme.md), product brief (sample files, read in this run)
- Confidence: grounded in README (sample); roadmap status needs maintainer check

## #418 lattice plan hangs on large tables
- Type: bug (acknowledge, ask to retest)
- Draft (82 words):

> Thank you for including the Postgres version and table size; that detail is very useful. The change list for v1.0.0-rc1 has a fix entry for plan hanging on tables over 50M rows, linked to this issue (PR #510). Could you try the release candidate on your 80M row table and tell us whether plan finishes? If it still hangs, please share the plan command you ran, the lattice version, and any log output. We will keep this open until we hear back.

- Sources opened: sample-release-diff.md (fix: plan no longer hangs, Fixes #418) (sample files, read in this run)
- Confidence: needs maintainer check (fix is in changelog only; not reproduced)

## #421 How do I run shadow run in CI?
- Type: question (answer plus docs gap)
- Draft (77 words):

> Thanks for asking, and for saying you use GitHub Actions. The docs snippet for Actions installs the setup action and then runs the plan command with the shadow flag: setup-lattice@v1, then `lattice plan --shadow`. The change list shows the shadow flag is part of v1.0.0-rc1, so use that version. We know the dedicated docs page is missing and have noted it. If that snippet does not work for you, tell us your workflow file and the error.

- Sources opened: sample-snippets.md (snippet 4), sample-release-diff.md (sample files, read in this run)
- Confidence: needs maintainer check (snippet is from sample, shadow flag availability by version unconfirmed, docs page missing)

## #425 Typo in quickstart (lattice inti)
- Type: answer (thank and confirm)
- Draft (52 words):

> Good catch, thank you for reading so carefully. Step 2 should say `lattice init`. The quickstart was rewritten in the v1.0.0-rc1 change list, so we will check whether the typo is gone and fix it if not. If you see it again on the latest docs, please comment with the page link.

- Sources opened: sample-issues.md, sample-release-diff.md (docs: quickstart rewritten) (sample files, read in this run)
- Confidence: needs maintainer check (rewritten page not opened; the snippet shows `lattice init`)

## #430 Quickstart takes 25 min
- Type: acknowledge
- Draft (67 words):

> Thank you for writing this down; the missing DB URL format is exactly the kind of detail that costs people time. The v1.0.0-rc1 change list says the quickstart was rewritten and `init` takes a `--db` flag, for example `lattice init --db postgres://localhost:5432/app`. Could you try the new quickstart and tell us which step is still slow or unclear? We will use your answer to fix the docs.

- Sources opened: sample-release-diff.md, sample-snippets.md (snippet 1) (sample files, read in this run)
- Confidence: needs maintainer check (rewritten quickstart not opened)

## #433 Slack notification when a migration is applied
- Type: feature ask (acknowledge)
- Draft (82 words):

> Thanks for the specific idea of a webhook or Slack hook after apply. I did not find notifications in the current feature list, so it is not something Lattice does today. We are tracking the ask here. To help us shape it, could you tell us where you would want the message (one channel or per environment), what it should include, and how you handle this today? We will not guess a timeline, but your answer will be added to this issue.

- Sources opened: sample-readme.md feature list, sample-release-diff.md (no notification entry) (sample files, read in this run)
- Confidence: needs maintainer check (absence from changelog and README only)

## #437 Rollback did not restore a default value
- Type: suspected bug (ask for repro, acknowledge)
- Draft (79 words):

> Thank you for reporting this with the MySQL version and the exact symptom. We are taking a lost default after a rollback seriously. The v1.0.0-rc1 change list has an entry saying MySQL rollback now restores column defaults, linked to this issue (PR #507). Could you share a minimal migration and table definition that shows the lost default, and the lattice version? A maintainer will check this against your example. Please take a backup before testing rollbacks on real data.

- Sources opened: sample-release-diff.md (fix: MySQL rollback now restores column defaults, Fixes #437) (sample files, read in this run)
- Confidence: needs maintainer check (data-loss claim: maintainer must confirm priority and the fix before this is sent)

## #440 Is there a Terraform provider?
- Type: question (answer and ask use case)
- Draft (69 words):

> Thanks for asking. I could not find a Terraform provider in the README or the change list, so there is not one that we can point you to today. We are tracking the ask here. What would you want Terraform to manage: running migrations on deploy, or approvals? And which CI do you run Terraform in? That helps us see whether an existing CLI step covers part of it.

- Sources opened: sample-readme.md, sample-release-diff.md (no provider mentioned) (sample files, read in this run)
- Confidence: needs maintainer check (absence only; confirm there is no unreleased provider or plan)

## #441 How do I run shadow run in CI? (duplicate)
- Type: point to duplicate
- Draft (52 words):

> Thanks for asking. This is the same question as #421, so we are keeping the answer in one place there. Please follow #421; it covers the GitHub Actions steps and where the docs gap is. If your setup differs from that issue, reply here with your workflow and we will reopen this.

- Sources opened: sample-issues.md (#421, #441 bodies) (sample files, read in this run)
- Confidence: grounded in the issue export

## #445 Windows binary missing in latest release
- Type: bug (acknowledge)
- Draft (71 words):

> Thanks for flagging this clearly; you are right that v0.9.3 lists no windows_amd64 asset. The v1.0.0-rc1 change list says the Windows amd64 asset was restored in the release pipeline, linked to this issue. Could you check the rc1 release page and confirm the asset is there and runs? If it is not, tell us the exact file name you see. Until then `go install` is the other option in the README.

- Sources opened: sample-release-diff.md (chore: Windows amd64 asset restored, Fixes #445), sample-readme.md (sample files, read in this run)
- Confidence: needs maintainer check (asset presence on the release page not verified)

## #447 SQLite support status?
- Type: question (answer partially, ask use case)
- Draft (66 words):

> Thanks for asking. The README lists SQLite as beta, and I do not have a written list of what is missing, so I will not guess. Could you tell us which features you need from SQLite (for example plan, shadow run, rollback) and what you are building? We will ask a maintainer to post the known gaps here. Your answer decides which gap we describe first.

- Sources opened: sample-readme.md (SQLite beta), product brief (sample files, read in this run)
- Confidence: unknown (no gap list in any source; maintainer must supply it)

## #450 Add an example for Django projects
- Type: feature ask (acknowledge)
- Draft (80 words):

> Thank you for saying what you use and what you would like to see. I could not find a Django example in the material I checked, so there is none to link today. We are tracking the ask here. What does your flow look like: do you write SQL migrations by hand, or do you generate them from Django models? A short description or a sample repo helps. Community contributions are welcome if you would like to try a draft.

- Sources opened: sample-readme.md (Contributing: PRs welcome), product brief (examples repo unmaintained) (sample files, read in this run)
- Confidence: needs maintainer check (examples repo status)

## Questions only a maintainer can answer
1. Is a lost column default after rollback (#437) confirmed fixed by PR #507? Is it safe to tell the reporter it is being prioritised?
2. What are the known gaps for SQLite beta (#447)?
3. Is CockroachDB, Slack or webhook notification, a Terraform provider, or a Django example planned or ruled out (#412, #433, #440, #450)? Until answered, replies stay non-committal.
4. Is the shadow flag (#421) usable on the latest stable release or only on v1.0.0-rc1, and where will the docs page live?
5. Does the v1.0.0-rc1 release page include the windows_amd64 asset (#445)?
6. Is the typo in the quickstart (#425) gone in the rewritten page?

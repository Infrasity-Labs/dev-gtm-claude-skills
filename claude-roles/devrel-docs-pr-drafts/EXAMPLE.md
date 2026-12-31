# Example run: Docs PR Drafts

A recorded run of `/devrel-docs-pr-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn the quickstart config path problem (F01) and the shadow run disk requirement (F05) into docs PRs.

## The result

# Docs PR drafts (stand-in: golang-migrate/migrate, draft only, nothing opened or pushed)

**Stand-in notice.** The Lattice repo (github.com/lattice-sample/lattice) is FICTIONAL, so the sample gaps F01 (config path) and F05 (2x disk) cannot be drafted against it. The first stand-in I tried, ariga/atlas (https://github.com/ariga/atlas), states in its README that it does not accept public pull requests, so a PR draft there would be wrong; the skill's rule is to draft an issue instead, and I moved on. I used https://github.com/golang-migrate/migrate, whose CONTRIBUTING invites pull requests. The two gaps below mirror the shape of the sample gaps (an undocumented command, an undocumented option) and concern golang-migrate only. Nothing was opened, pushed or run.

## Contribution rules found
- CONTRIBUTING (https://raw.githubusercontent.com/golang-migrate/migrate/master/CONTRIBUTING.md): fork the repo, install golangci-lint and run `golangci-lint run`, run `make test-short`, write the change, run `make test`, push and open a pull request. For a Markdown-only change the lint and test steps do not apply in a meaningful way; I list them as **not run** and ask the maintainers whether they are needed for docs.
- PR template: https://raw.githubusercontent.com/golang-migrate/migrate/master/.github/PULL_REQUEST_TEMPLATE.md returned 404, so no template checklist exists at that path (other locations not checked).
- Style guide: none found in the files opened; I follow the style of the page being changed (short paragraphs, fenced command blocks).
- Licence: MIT (https://raw.githubusercontent.com/golang-migrate/migrate/master/LICENSE); no DCO or sign-off requirement appears in CONTRIBUTING, so none is added. Contributions are assumed to be under the repo's MIT licence (to confirm).
- Page to change: https://raw.githubusercontent.com/golang-migrate/migrate/master/GETTING_STARTED.md, file path `GETTING_STARTED.md` (the page exists as raw text; the rendered URL is https://github.com/golang-migrate/migrate/blob/master/GETTING_STARTED.md, not opened).

## PR 1: show the `down` command in Getting Started
- Branch: `docs/getting-started-down-command`
- Files changed: `GETTING_STARTED.md`
- Current text quoted: "Before committing your migrations you should run your migrations up, down, and then up again to see if migrations are working properly both ways." The page shows only the `up` command.
- Diff:
```
@@ ## Run migrations
 migrate -database YOUR_DATABASE_URL -path PATH_TO_YOUR_MIGRATIONS up
 ```
 
 Just add the code to your app and you're ready to go!
 
 Before committing your migrations you should run your migrations up, down, and then up again to see if migrations are working properly both ways.
+To step back, use `down`. For example, this applies one down migration (use `down -all` to apply all of them):
+```
+migrate -database YOUR_DATABASE_URL -path PATH_TO_YOUR_MIGRATIONS down 1
+```
```
- Title (49 chars): `docs: add down command example to Getting Started`
- Description: **What:** adds one example of the `down` command next to the existing advice to run up, down, and up again. **Why:** the page tells readers to run down migrations but never shows the command. **Evidence:** the CLI usage in https://raw.githubusercontent.com/golang-migrate/migrate/master/internal/cli/main.go declares `down [N] [-all]    Apply all or N down migrations / Use -all to apply all down migrations`. **How verified:** by reading that source file; the command was **not run**. **Disclosure:** I am not a maintainer; if the author works for a company with an interest, state it here (not applicable in this sample run). Checklist: no template exists; docs only, no tests changed.
- Verification notes: usage string and flag handling read in source. 
- Needs maintainer confirmation: (1) whether `down` with no argument and no `-all` prompts for confirmation (the prompt code exists, but I did not read `numDownMigrationsFromArgs`), so the diff does not describe that case; (2) whether the example should run against a throwaway database.
- Reviewer notes: owner of the area not verified (CODEOWNERS not opened). Deliberately not in this PR: the dirty-database section, the `-database-env` option (PR 2). Related: none found.

## PR 2: mention `-database-env` in Getting Started
- Branch: `docs/getting-started-database-env`
- Files changed: `GETTING_STARTED.md`
- Current text quoted: "migrate -database YOUR_DATABASE_URL -path PATH_TO_YOUR_MIGRATIONS up". The page only shows passing the URL as an argument.
- Diff:
```
@@ ## Run migrations
 migrate -database YOUR_DATABASE_URL -path PATH_TO_YOUR_MIGRATIONS up
 ```
 
+To keep the database URL out of the process arguments, put it in an environment variable and pass the variable name instead:
+```
+export DATABASE_URL=YOUR_DATABASE_URL
+migrate -database-env DATABASE_URL -path PATH_TO_YOUR_MIGRATIONS up
+```
+
 Just add the code to your app and you're ready to go!
```
- Title (47 chars): `docs: document -database-env in Getting Started`
- Description: **What:** adds a short example of `-database-env`. **Why:** the option exists in the CLI but the page shows only `-database`, which puts credentials in the process arguments. **Evidence:** in internal/cli/main.go the usage lists `-database-env    Read the database URL from the named environment variable`, and the code comment says it resolves the URL "without passing it in process arguments"; `-database` and `-database-env` are mutually exclusive. **How verified:** read the source on master; **not run**. Checklist: docs only.
- Needs maintainer confirmation: (1) which release first shipped `-database-env` (not verified; I read master, so released binaries may lack it); (2) whether the docs should say the flags are mutually exclusive.
- Reviewer notes: same as PR 1; this PR is separate so either can merge alone. Not included: security guidance beyond one sentence.

## Order of merge and follow-ups
Either order works; PR 1 first because it is the smaller. Follow-ups: check the README and FAQ pages for other `-database` examples (not checked), and the PostgreSQL tutorial (database/postgres/TUTORIAL.md, not opened).

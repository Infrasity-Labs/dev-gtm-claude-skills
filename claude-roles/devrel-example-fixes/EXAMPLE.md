# Example run: Example Fixes

A recorded run of `/devrel-example-fixes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Are our code samples still correct? Check the docs, blog and examples repo and fix what is wrong.

## The result

# Example fixes (static review of a public stand-in: Atlas docs examples)

**Stand-in notice.** Lattice's docs, blog (14 posts) and examples repo are FICTIONAL and cannot be opened: inventoried as "not provided or not opened". To rehearse the method I reviewed the real examples on two Atlas docs pages (https://atlasgo.io/getting-started and https://atlasgo.io/integrations/github-actions). **Static review only: no snippet was run** (not run). Findings concern the Atlas pages on the day of the run, not Lattice.

## Inventory
| source | URL | language | examples | targets version | last-updated date shown |
|---|---|---|---|---|---|
| Lattice docs, blog, examples repo | none | n/a | n/a | n/a | not provided or not opened (fictional) |
| Atlas Getting Started | https://atlasgo.io/getting-started | shell, SQL, YAML | install, `atlas schema apply`, `atlas migrate lint`, `atlas migrate apply`, GitHub Actions setup snippet | page banner mentions Atlas v1.4; steps carry no version stamp | not shown in text |
| Atlas CI/CD on GitHub Actions | https://atlasgo.io/integrations/github-actions | YAML | many workflow files (push, lint, test, down, deploy) for MySQL, MariaDB, Postgres, SQL Server, ClickHouse, SQLite | not stated | not shown in text |
| CLI reference (evidence) | https://atlasgo.io/cli-reference | n/a | flags and commands | current | n/a |
| Action version evidence | https://api.github.com/repos/actions/checkout/releases/latest | n/a | latest tag v7.0.1 published 2026-07-20 | n/a | n/a |

## Findings
| id | page | evidence | class | severity |
|---|---|---|---|---|
| E1 | Getting Started: `atlas schema apply --url --to --dev-url`, `atlas schema inspect --format`, `atlas migrate lint --dev-url --latest`, `atlas schema clean --auto-approve`, `atlas tool docker --url --name` | every command and flag appears in the CLI reference (https://atlasgo.io/cli-reference) | fine, no finding | n/a |
| E2 | GitHub Actions page | the page text contains 34 occurrences of `actions/checkout@v3` and 9 of `@v4`, while the latest checkout release is v7.0.1 (API page above) | stale (works or not is not verified) | medium |
| E3 | GitHub Actions page | the page uses `ariga/setup-atlas@v0` 42 times and `ariga/setup-atlas@v1` once (the schema lint snippet), and the Getting Started page uses `@v0`; which is current is not verified (the GitHub API call for its releases returned nothing) | misleading or inconsistent, to confirm | medium |
| E4 | GitHub Actions page | several snippets embed `MSSQL_SA_PASSWORD : P@ssw0rd0995` in plain text in the workflow | unsafe pattern for copy-paste (it is a throwaway CI service password, but readers copy it) | low |

Style-only items were skipped. Nothing is classed broken because no snippet was run.

## Corrected snippets (not run)
**E2 before:** `- uses: actions/checkout@v3`  **after:** `- uses: actions/checkout@v7`  Flag: **not run** (static); confirm the runner supports the new major version before merging.
**E3 before:** `- uses: ariga/setup-atlas@v1` in the schema lint snippet and `@v0` elsewhere  **after:** use one major version everywhere; which one to choose is **not verified**, so the maintainers must confirm it.
**E4 before:** `MSSQL_SA_PASSWORD: P@ssw0rd0995` **after:** `MSSQL_SA_PASSWORD: ${{ secrets.MSSQL_SA_PASSWORD }}` plus a note to set a throwaway secret. Not run.

## Priority order
Both pages sit in or near the first journey (Getting Started is step one, the CI page is the next step the quickstart links to). Order: E3 (inconsistent action version on the page a new user copies), E2, E4. Traffic data is unknown (not provided), so order is by place in the journey and by risk of copy-paste failure.

## Prevention plan
1. Run every doc snippet in CI on each release against a throwaway database and fail the build on error (owner: DevRel with an engineer).
2. Add a version stamp and "last verified" date to each page that has code.
3. Pin and update action versions with a script and one owner list: quickstart snippets (DevRel lead), CI page (platform engineer), blog posts (content owner), examples repo (engineering owner).
4. Quarterly review of the inventory table.

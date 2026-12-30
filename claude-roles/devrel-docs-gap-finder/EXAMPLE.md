# Example run: Docs Gap Finder

A recorded run of `/devrel-docs-gap-finder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Audit our docs against what developers actually asked in November. What is missing or hard to find?

## The result

# Docs gap finder (sample run on a public stand-in: Atlas docs)

**Stand-in notice.** Lattice and its docs are FICTIONAL, so no Lattice page could be opened ("docs not opened" for every Lattice-specific row). To rehearse the method, I ran the skill's questions from the sample files against the real public docs of Atlas (a real migration tool, https://atlasgo.io), reading each question as "what would a developer ask the equivalent tool". Findings below are about the Atlas docs as seen on the day of the run, never claims about Lattice. I did not use the Atlas site search; I followed the left navigation and the CLI reference. A "hidden" label therefore means "not found in the pages I opened", not a measured two-search test.

## Sources and method
Questions come from feedback-items.md and community-export.md (FICTIONAL). Bug items (F05, F06, F09, F10, F14) were dropped. No docs analytics were available (not tracked). Askers are distinct people counted once.

## Question to docs trace
| question id | question (sample ids) | askers | docs page opened | what the page says |
|---|---|---|---|---|
| Q1 | Where is the config read from and why was it not found (F01, F15, D02, D03) | 3 | https://atlasgo.io/atlas-schema/projects | with --env Atlas reads atlas.hcl from the working directory or the file passed with -c / --config; the name is case-sensitive on Linux and the error text "config file "atlas.hcl" was not found" is quoted |
| Q2 | How to roll back a migration that already ran (F03, D06, D07) | 2 | https://atlasgo.io/versioned/down | Down migrations page: Atlas computes a plan and reverts applied migrations; pre-migration checks and `--dry-run`; approval flow is on the Pro plan |
| Q3 | Plan output as JSON for an approval bot (F02, F13, D11) | 3 | https://atlasgo.io/cli-reference | `--format` takes a Go template; one example, `atlas migrate lint ... --format '{{ json .Files }}'`; no how-to page for feeding a bot found in opened pages |
| Q4 | Sample GitHub Actions workflow (F08, D05) | 2 | https://atlasgo.io/integrations/github-actions | page has workflow YAML examples |
| Q5 | Is SQLite production ready (F11, D09) | 1 | https://atlasgo.io/databases | lists SQLite with a "Getting Started with SQLite" guide; the page has no maturity or production statement (searched the page text for "production": no match) |
| Q6 | Replace or work with Flyway or ORM tools (F12) | 1 | https://atlasgo.io/atlas-vs-others | page titled "Atlas vs Flyway vs Liquibase vs ORMs"; also in nav as a comparison; I did not read the full text, so content quality is not verified |
| Q7 | How do I install (D12) | 1 | https://atlasgo.io/getting-started | Step 1 gives curl, Homebrew, Docker, manual downloads and a GitHub Actions setup |
| Q8 | Shadow run needs 2x disk, size limit (F05, F07, D04, D14) | 2 | docs not opened | no stand-in equivalent chosen; Lattice docs do not exist; not verified |

## Gap table
| id | type | askers | blocks first success | effort |
|---|---|---|---|---|
| Q3 | hidden | 3 | no | under 30 minutes (add a how-to) |
| Q5 | missing | 1 | no | under a day (needs a maturity decision) |
| Q8 | not verified | 2 | possibly (hit a paying team) | cannot assess |
| Q1, Q2, Q4, Q6, Q7 | fine | 3, 2, 2, 1, 1 | n/a | n/a |

Ranking rule: blocks first success first, then asker count. Result: Q8 (possible block) cannot be placed without docs; then Q3 (3 askers, hidden), then Q5 (1 asker, missing). In this stand-in run the one place a new user fails first (Q1) is documented clearly, which is a real finding: the stand-in handles the config-path case well, with the default location and a case-sensitivity warning.

## Page inventory
| page | found | URL or note |
|---|---|---|
| Install | yes | https://atlasgo.io/getting-started (Step 1) |
| Quickstart | yes | same page, 5 steps |
| Config reference | yes | https://atlasgo.io/atlas-schema/projects |
| Rollback | yes | https://atlasgo.io/versioned/down |
| Error messages | not verified | not found in opened pages; no search run |
| Supported databases | yes | https://atlasgo.io/databases |
| Upgrade guide | not verified | not found in opened pages |
| Comparison with other tools | yes | https://atlasgo.io/atlas-vs-others |

## Fix proposals (3 gaps, fewer than 8)
1. Q3 (hidden), page: CLI reference or a new "Machine-readable output" how-to. Change: add one paragraph and a copy-paste command showing how to print results as JSON with `--format` and link it from the CI page. Evidence ids: F02, F13, D11.
2. Q5 (missing), page: databases page. Change: add a one-line support level per database (for example "beta" or "stable") with the criteria. Evidence ids: F11, D09.
3. Q8 (not verified), page: shadow run or dev-database page of the real product. Change: state disk and size requirements. Evidence ids: F05, F07, D04, D14. Applies to Lattice only after its docs exist.

## Unverified
All Lattice docs. Error messages and upgrade guide pages of the stand-in. Full text of the comparison page. Any page behind a login (not read). Recommended analytics checks: (1) top docs search terms with no click, (2) exit pages on the quickstart, (3) visits to the rollback and databases pages.

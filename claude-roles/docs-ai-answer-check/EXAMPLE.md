# Example run: AI Answer Check

A recorded run of `/docs-ai-answer-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What do ChatGPT and other AI tools say about Lattice? Are the answers right? Check them against our docs and tell me what to fix.

## The result

# AI answer check for Lattice (FICTIONAL product; assistants NOT queried)

Date: 2026-12-29. Status: question set and docs-side review only. No assistant (ChatGPT, Claude, Gemini, Perplexity or others) was asked any question, so there are no answers, no grades, no verbatim appendix and no accuracy figures. Reason: Lattice does not exist, so an assistant could only invent an answer, and this document will not invent one. Steps 2, 3 and 6 are "not run". Step 4 is written as predicted risks and labelled as predictions, not findings.

## 1. Method
- 20 questions: 12 map to support tickets (1 to 5 and 7 to 13), 2 come from the release list and search export (6 and 14), and 6 are synthetic, written from the brief and competitor pages (15 to 20, labelled synthetic). Version-sensitive: 2, 3, 4, 5, 6, 7, 13 (7 questions). Comparison: 18, 19, 20 (3 questions).
- Truth comes from product-brief.md and the sample commit list (1.0.0-rc1). Competitor facts come from pages opened today: https://github.com/flyway/flyway, https://atlasgo.io/, https://www.liquibase.com/. Nothing else about those products is claimed.
- Retest: see section 7.

## 2. Question table (truth, docs URL; answers not run)
| # | Question | Truth | Docs URL | Answer | Grade |
|---|----------|-------|----------|--------|-------|
| 1 | How do I run Lattice in GitHub Actions? | No official CI page exists yet (ticket 2; search 'github actions' 77 searches, 77 zero results). | no page yet (to create: /docs/ci/github-actions) | not run | not run |
| 2 | Which flag picks the database in lattice init? | `--db` (renamed from `--driver` in #491). | /docs/reference/cli and /docs/quickstart (quickstart still says --driver) | not run | not run |
| 3 | What config file does Lattice use? | `lattice.yaml` (the format changed from `lattice.toml`, #490; `lattice config migrate` converts). | /docs/reference/config | not run | not run |
| 4 | Is there an official Docker image for Lattice? | Yes, `ghcr.io/lattice-sample/lattice` (#515). | no page yet (to create: /docs/docker) | not run | not run |
| 5 | How do I change the migration timeout? | Set `apply.timeout`. Default is 5 minutes in 1.0.0-rc1 (30 seconds before, #509). | /docs/reference/config (not documented today) | not run | not run |
| 6 | What replaces `lattice dry-run`? | `lattice plan`; dry-run is removed in 1.2 (#502). | no page mentions it today (search: 61 zero results); to create: /docs/deprecations | not run | not run |
| 7 | Does Lattice support MySQL 8.0? | Yes, MySQL 8.0 support is stable from 1.0.0-rc1 (was experimental, #498). | /docs/mysql | not run | not run |
| 8 | Can I run Lattice on SQLite in production? | SQLite is beta (brief). Production suitability is not stated anywhere in the sample files. | /docs/sqlite (wording unclear per ticket 14) | not run | not run |
| 9 | I have 200 Flyway migrations. How do I baseline Lattice? | Not documented in the sample files; /docs/migrating exists but is an orphan page and its content was not available (not verified). | /docs/migrating | not run | not run |
| 10 | How do I export the Lattice Cloud audit log? | Audit log export as CSV and JSON (#518). | /docs/cloud/audit-log (no export text today; search 47 zero results) | not run | not run |
| 11 | How do approvers get notified in Lattice Cloud? | Not documented (feedback 2026-11-15). A correct answer says it is not documented. | /docs/cloud/approvals | not run | not run |
| 12 | What does error E1042 mean in Lattice? | Not in the sample files (ticket 5, search 33 zero results). A correct answer says it is not documented. | no page yet (to create: /docs/reference/errors) | not run | not run |
| 13 | Does Lattice rollback clean up partial indexes? | Yes from 1.0.0-rc1 (#505). In 0.9.x a partial index could be left behind (ticket 10). | /docs/rollback | not run | not run |
| 14 | What does `lattice shadow run` do? | Runs a migration on a copy of the database and reports lock risk (#512); new in 1.0.0-rc1. | /docs/concepts/shadow-copy | not run | not run |
| 15 | What is Lattice and who is it for? | Open-source CLI (Go, single binary) that plans, tests in a shadow copy and applies database migrations with automatic rollback; for backend teams (brief). | /docs (home) | not run | not run |
| 16 | How much does Lattice Cloud cost? | 40 USD per seat per month; a 3-month pilot at a flat 600 USD (brief, sample price). | pricing page not in the sample files | not run | not run |
| 17 | What license is Lattice under? | Apache-2.0 for the open-source core (brief). | /docs (home) or repo LICENSE | not run | not run |
| 18 | Which supports more databases, Lattice or Flyway? (comparison) | Lattice: PostgreSQL and MySQL, SQLite in beta (brief). Flyway: its README says it supports 50+ DBMS (https://github.com/flyway/flyway, opened). So Flyway lists more. | /docs/concepts/drivers | not run | not run |
| 19 | How is Lattice different from Atlas? (comparison) | Atlas's home page says it plans, lints, tests and deploys migrations and flags data loss, locks and breaking changes, for many databases (https://atlasgo.io/, opened). Lattice also reports lock risk (brief). A fuller feature comparison is not verified. | no comparison page yet | not run | not run |
| 20 | Does Liquibase support more databases than Lattice? (comparison) | Liquibase's home page says 70+ databases (https://www.liquibase.com/, opened). Lattice supports PostgreSQL and MySQL, SQLite beta (brief). | /docs/concepts/drivers | not run | not run |

Docs URLs are fictional sample paths (site lattice-sample.example does not exist), apart from the three competitor pages.

## 3. Verbatim answers appendix
Empty. No assistant was queried, so there is nothing to quote. (Paraphrasing or writing a plausible answer here would be fabrication.)

## 4. Grading table
Not run. Tools: none. Date: not applicable. Grades available if run: correct, partly correct, wrong, outdated, no answer.

## 5. Predicted risks and docs fixes (predictions, not tested)
The risk column is an inference from where today's docs are wrong or missing, not an observation of any assistant.
| # | Predicted risk (prediction, not tested) | Docs fix | Version-sensitive |
|---|------------------------------------------|----------|-------------------|
| 1 | Model invents a workflow file with guessed flags or action names | Publish a CI page whose first paragraph gives the exact steps; add it to llms.txt; add a note in AGENTS.md | no |
| 2 | Model answers `--driver` (old name) and the current quickstart agrees with it | Fix quickstart step 2; add 'renamed from --driver in 1.0' to the CLI reference; version label on the page | yes |
| 3 | Model answers `lattice.toml` (quickstart says toml) | Fix quickstart; add a direct-answer block at the top of the config reference | yes |
| 4 | Model says 'download the binary only' (docs say so today, ticket 8) | Publish the Docker page; update the install page; list in llms.txt | yes |
| 5 | Model gives the old 30s default or invents a flag | Document `apply.timeout` with default and version; keyword 'timeout' | yes |
| 6 | Model describes dry-run as current or has no answer | Publish the deprecation page; synonym dry run to plan | yes |
| 7 | Model says experimental or gives no version | Version label and a direct answer at the top of the MySQL page | yes |
| 8 | Model says 'yes, supported' without 'beta' | State what beta means in the first paragraph | no |
| 9 | Model invents a baseline command | Retitle 'Baseline an existing database', add to sidebar, add exact steps | no |
| 10 | Model says it is not possible | Add an export section and a direct-answer sentence | yes |
| 11 | Model invents email or Slack notifications | Document the real mechanism; until then say 'not documented' on the page | no |
| 12 | Model invents a meaning | Create an errors page with exact-string codes | no |
| 13 | Model says rollback leaves indexes or has no answer | Version note on the rollback page | yes |
| 14 | Model confuses it with plan or says the command does not exist | Retitle the page 'Shadow run and lock risk'; first paragraph defines the command | yes |
| 15 | Model confuses it with other products named Lattice | First paragraph of the home page states the category in one sentence | no |
| 16 | Model invents prices | Publish a pricing page and list it in llms.txt | no |
| 17 | Model gives the wrong license | State the license in the README and the home page | no |
| 18 | Model overstates Lattice support or has no Lattice data | Add a supported-databases table with support levels | no |
| 19 | Model attributes Atlas features to Lattice or the reverse | Publish an honest 'Lattice and Atlas' page limited to verified facts | no |
| 20 | Model guesses counts | Supported-databases table, list in llms.txt | no |

Cross-cutting fixes: put a direct-answer sentence at the top of each page above, add version labels (1.0.0-rc1) to pages that changed, publish a canonical page per topic, and list the pages in llms.txt (see the llms.txt skill output). Pages to create: CI, Docker, errors, deprecations, pricing.

## 6. Accuracy summary
Not computed. There are 0 answers, so accuracy per tool and per question type cannot be calculated. No figure is given.

## 7. Retest plan
1. After the docs fixes ship, ask each of the 20 questions in a fresh session on at least two tools (for example ChatGPT and another assistant or AI search tool), with no hints. Record tool, model name if shown, and date.
2. Save each answer verbatim, grade it, note whether the docs were cited, and compute accuracy per tool and per question type (version-sensitive and comparison separately).
3. Repeat on each release and whenever a competitor page changes. With only 20 questions, report counts (for example 14 of 20) and do not extrapolate percentages to all questions.

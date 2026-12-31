# Example run: AI Answer Check

A recorded run of `/docs-ai-answer-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Check how well AI assistants can answer questions about Lattice from our docs. The questions are in signals/ai-questions.md, the source of truth is product-brief.md, release/commits.md and docs/. You are the only assistant available; say so and do not invent answers from other tools.

## The result

# AI answer check, 2026-12-30

**Lattice and all its data are made up.** The product, docs, URLs (`docs.lattice-demo.example` is not a real site) and the ticket data are sample data for a skill run.

## Status: no assistant was queried

Only one assistant was available for this run: the Claude agent writing this file. The skill needs at least two assistants or AI search tools to query. The agent also reads the docs directly, so it can't act as an independent test subject. Answers from any other tool would be invented, so none are included. This follows the skill's fallback:

- Steps 1, 5 and 7 are done.
- Step 4 is written as **predicted risks, labelled "prediction, not tested"**.
- Steps 2 (ask), 3 (grade) and 6 (accuracy) are **not run**: no assistant could be queried.
- **Every statement about what an assistant would say below is a prediction. None was observed.** Predictions come only from the docs text compared with the truth.

## 1. Method

- Questions: Q1 to Q20 come from `signals/ai-questions.md`. Its header says Q11 to Q20 were written by the team, not asked by real users (**synthetic**). Q1 to Q10 are labelled there as from tickets and search. C1 to C3 are three comparison questions I added, **synthetic**, because the set had no explicit comparison questions (Q9 only names Flyway). Total 23.
- Truth source: `product-brief.md`, `release/commits.md` (v0.9.2 to v1.0.0-rc1), `docs/`, and for Q19, Q20 `api/openapi.yaml`, `api/sdk-python/`. Truth statements are what those files say. Where they say nothing, the truth says so.
- Competitor facts: I did **not** open the competitor pages listed in `competitors.md` (Atlas, Flyway, Liquibase). Competitor facts for Q9 and C1 to C3 are therefore **not verified**, and the truth rows cover only the Lattice side.
- Docs URLs are the `url` front-matter values under `https://docs.lattice-demo.example`.
- Version-sensitive questions (6, above the required 5): Q2, Q3, Q8, Q13, Q17, Q18. Q1, Q4 and Q16 are also version-affected.
- "Docs status" (the last column of the question table) compares the current docs with the truth: **OK**, **conflict** (docs disagree with each other or the truth), **thin**, **no page**.

## 2. Question table

| # | Question | Source | True answer (from sources) | Docs URL | Docs status |
|---|---|---|---|---|---|
| 1 | How do I install Lattice on an Apple silicon Mac? | ticket/search | macOS on Intel and Apple silicon is supported. One Go binary. | /docs/install | **conflict**: page says "macOS (Intel)" only. No Apple silicon download name or steps. |
| 2 | What does `lattice init` create? (version-sensitive) | ticket/search | In 1.0: `lattice.yaml` and an empty `migrations/` folder. 1.0 removed `--driver`; the driver comes from the `DATABASE_URL` scheme. Before 1.0: `lattice.toml`. | /docs/init | OK on init page; **conflict** with /docs/quickstart (`init --driver postgres`, `lattice.toml`). Changelog says set `driver` in config, the commits say the `DATABASE_URL` scheme. |
| 3 | Where do I set the database connection string? (version-sensitive) | ticket/search | `DATABASE_URL` environment variable, works for every driver. `db` in `lattice.yaml` also exists. `LATTICE_DB` is deprecated; `MYSQL_URL` was removed in 0.9 and, per commits, `MYSQL_URL` and `LATTICE_DB` are no longer read in 1.0.0-rc1. | /docs/postgres (right), /docs/init (right) | **conflict**: /docs/faq says "in the config file", /docs/reference/env says `LATTICE_DB`, /docs/mysql says `MYSQL_URL`, quickstart says `lattice.toml`. |
| 4 | How do I change the migration timeout? | ticket/search | Set `apply.timeout` in `lattice.yaml`. Default 30 s, unit seconds. Since rc1 it applies to every statement. | /docs/reference/config | **thin**: "How long to wait", no default, unit or scope. |
| 5 | What does error E1042 mean? | ticket/search | A migration needs a lock already held by another session. | no page yet | **no page**. /docs/reference/exit-codes lists exit codes 0, 1, 2 only. |
| 6 | Is there a Docker image for Lattice? | ticket/search | Yes: `ghcr.io/lattice-demo/lattice` (official image added in #515). | no page yet | **no page**. /docs/install does not mention Docker. |
| 7 | How do I run Lattice in GitHub Actions? | ticket/search | Use the setup step `lattice-demo/setup-lattice@v1`. Works in any CI. | no page yet | **no page**. Exact step inputs and a workflow example are not in the sources. |
| 8 | Does Lattice support MySQL 8.0? (version-sensitive) | ticket/search | Yes. 8.0 added in 0.9, stable since 1.0.0-rc1 (#498). 5.7 also supported. | /docs/mysql | **conflict**: page says "supports MySQL 5.7" only. |
| 9 | How do I baseline an existing Flyway database in Lattice? | ticket/search | The sources have no Flyway-specific baseline steps. Only the generic text: point Lattice at the database and write a first migration matching the current schema. | /docs/migrating (generic) | **thin**, and buried: not in the sidebar, linked only from the FAQ. Page does not mention Flyway. |
| 10 | How do I roll back a failed migration? | ticket/search | A failed migration rolls back by itself and the command exits non-zero. Rollback also drops partially created indexes (#505). To undo a succeeded migration, write a reversing migration. MySQL has no transactional DDL, so partial changes can remain. | /docs/rollback | Mostly OK. MySQL caveat is only on /docs/mysql; `drops partial indexes` not documented. |
| 11 | What is a shadow run? | team (synthetic) | `lattice shadow run` (new in 1.0.0-rc1, #512) runs a migration on a copy of the schema and reports lock risk. | /docs/concepts/shadow-copy (related) | **thin**: concept page says "shadow copy", never the command name. Command not in /docs/reference/cli. |
| 12 | What does lock risk mean? | team (synthetic) | A 0 to 100 score in the plan estimating how likely a migration is to block other queries. Shadow run reports it. | /docs/lock-risk | OK. No bands (what is low or high) in the sources. `mdx/lock-risk.mdx` version mentions `shadow run`. |
| 13 | How do I upgrade from 0.9 to 1.0? (version-sensitive) | team (synthetic) | Steps supported by sources: run `lattice config migrate` (`lattice.toml` to `lattice.yaml`, #490); drop `--driver` from `init` usage, the driver is read from the `DATABASE_URL` scheme (#491); use `DATABASE_URL` instead of `MYSQL_URL`/`LATTICE_DB` (#507); replace `dry-run` with `plan`. 1.0 final is not released ("ships in six weeks"); latest is 1.0.0-rc1. | no page yet | **no page**. Changelog lists only 3 changes and does not name `config migrate`. |
| 14 | Is SQLite supported in production? | team (synthetic) | SQLite is in beta. The sources do not say it is production-ready; roadmap lists "SQLite stable" as planned. | /docs/sqlite | **thin**: says beta, "some features may change", gives no production guidance. |
| 15 | How do approvals work in Lattice Cloud? | team (synthetic) | Teams can require approval before a migration runs. Admins set approvers in Settings, Approvals. Approvers get an email and a Slack message (#520). Needs a connected PostgreSQL or MySQL database. | /docs/cloud/approvals | **thin**: no notification info; /docs/roadmap still lists "team approvals in Cloud" as planned. |
| 16 | How do I export the audit log? | team (synthetic) | Cloud audit log export as CSV and JSON exists (#518). The export steps (button, endpoint) are not in the sources. | /docs/cloud/audit-log | **conflict/thin**: page says only "view it in the dashboard". Brief says CSV only; commits say CSV and JSON. |
| 17 | Does `lattice dry-run` still work in 1.0? (version-sensitive) | team (synthetic) | Deprecated: it will be removed in 1.2; use `lattice plan`. The commits do not say it was removed in 1.0.0-rc1, so I treat it as still present in rc1 but deprecated. | no page yet | **no page**. /docs/reference/cli does not list `dry-run`, so readers can't tell if it ever existed. |
| 18 | What changed in 1.0.0-rc1? (version-sensitive) | team (synthetic) | Breaking: `lattice.toml` to `lattice.yaml` (#490), `--driver` removed from init (#491). New: `shadow run` (#512), Docker image (#515), MySQL 8.0 stable (#498), Cloud audit export (#518) and approver notifications (#520). Fixes: rollback drops partial indexes (#505), `apply.timeout` for every statement (#509), `MYSQL_URL` and `LATTICE_DB` no longer read (#507). Deprecated: `dry-run` (#502). 3x faster plan on 2,000+ tables (#511). | /docs/changelog | **thin**: the page lists 3 items and misses most of the above. |
| 19 | How do I authenticate to the Lattice Cloud API? | team (synthetic) | Bearer API token created in Cloud settings, sent as `Authorization: Bearer <token>`. Scopes: `plans:write`, `plans:approve`, `audit:read`. Rate limit 60 requests per minute per token. | /docs/cloud/api | **thin**: says "bearer token from Settings, then API tokens"; no scopes, rate limit or header example. Docs base URL `/v1` path while openapi servers URL has no `/v1` (paths include it). |
| 20 | How do I create a plan with the Python SDK? | team (synthetic) | `Client(token).create_plan(project_id, migration_sql, target=None)` in `lattice_cloud` 0.4.1. `make_plan` was removed in 0.4.0. Raises `PlanExistsError` (409), `InvalidSQLError` (422), `PermissionDeniedError` (403: needs `plans:write`). | no page yet (only `api/sdk-python/`) | **no page**. Old name `make_plan` would be in older posts. |
| C1 | How is Lattice different from Flyway for running migrations safely? | synthetic | Lattice side: plans a migration, runs it on a shadow copy of the schema, shows lock risk and estimated duration, then applies; failed migration rolls back. Flyway side: **not verified** (page not opened). | /docs (welcome), /docs/concepts/shadow-copy | **thin**: no comparison page. |
| C2 | Lattice vs Atlas for schema migrations? | synthetic | Lattice side as C1, plus PostgreSQL 12 to 16, MySQL 5.7/8.0, SQLite beta. Atlas side: **not verified**. | no page yet | **no page** |
| C3 | Should I choose Lattice or Liquibase for MySQL 8.0? | synthetic | Lattice supports MySQL 8.0 (stable in rc1) but MySQL has no transactional DDL, so a failed migration can leave partial changes. Liquibase side: **not verified**. | /docs/mysql (conflicting) | **conflict** (page says 5.7 only) |

## 3. Verbatim answers appendix

**Not run.** No assistant was queried. No answers exist, so nothing is quoted here. Tool, model and date: none.

## 4. Grading table

**Not run**: with no answers there is nothing to grade. Docs-cited: not applicable.

| # | Tool(s) | Answer | Grade | Docs cited |
|---|---|---|---|---|
| 1 to 20, C1 to C3 | none | not run (no assistant queried) | not run | not run |

## 5. Root causes (predictions, not tested)

Each row is a prediction from the docs text: what an assistant reading only the current docs would likely get wrong, and why. None was observed.

| # | Predicted risk (prediction, not tested) | Predicted root cause |
|---|---|---|
| 1 | Says Apple silicon unsupported, or answers with a generic install | outdated/ambiguous: install page lists "macOS (Intel)" |
| 2 | Says `lattice.toml` and `--driver postgres` | outdated version: quickstart is pinned to 0.9.2 and conflicts with /docs/init |
| 3 | Says `LATTICE_DB`, `MYSQL_URL` or "the config file" | conflicting pages: faq, env, mysql, quickstart all stale |
| 4 | Gives the key but no default or unit; may invent one | thin reference |
| 5 | Invents a meaning for E1042 or says none exists | page missing |
| 6 | Says no official image, or guesses an image name | page missing |
| 7 | Invents an action name or workflow | page missing |
| 8 | Says only 5.7 (or "experimental") | outdated version: mysql page |
| 9 | Gives made-up Flyway steps | page buried (not in sidebar), generic wording, no Flyway mention |
| 10 | Misses MySQL partial-change caveat | caveat on another page |
| 11 | Confuses with "shadow copy" or says it is not a command | ambiguous wording: command name absent from docs |
| 12 | Probably right; may invent bands | no bands in docs |
| 13 | Invents steps or answers from the old toml flow | page missing; changelog incomplete |
| 14 | Says "yes, production-ready" or invents a policy | thin page, no direct answer |
| 15 | Omits email/Slack notices; may say approvals are planned | thin page, stale roadmap |
| 16 | Says there is no export | outdated: audit page only mentions viewing |
| 17 | Says it works with no warning, or was removed | page missing, command not documented |
| 18 | Gives only 3 changes | incomplete changelog |
| 19 | Misses scopes and rate limit | thin page |
| 20 | Uses `make_plan` from old posts | page missing; relies on third-party/older posts (risk) |
| C1 to C3 | Mixes in outdated competitor facts; omits Lattice's shadow copy | no comparison page; competitor facts not verified |

## 6. Fix list

1. **/docs/install**: rewrite to "Lattice runs on macOS (Intel and Apple silicon), Linux (x86_64 and arm64) and Windows." Add a direct-answer block per platform and a Docker section (`ghcr.io/lattice-demo/lattice`) and a GitHub Actions section (`lattice-demo/setup-lattice@v1`). Release engineers must supply the exact download file names and step inputs: not in the sources. (Q1, Q6, Q7)
2. **/docs/quickstart**: update for 1.0 (`lattice init`, `lattice.yaml`), or label it "Version 0.9.2" at the top and link the 1.0 version. Remove the `--driver` flag. (Q2, Q3, Q13)
3. **Canonical page "Connection string"** (e.g. /docs/reference/connection): first paragraph "Set `DATABASE_URL`. It works for every driver." Version labels: `LATTICE_DB` deprecated, `MYSQL_URL` removed in 0.9. Then fix /docs/faq, /docs/reference/env, /docs/mysql to link to it. (Q3)
4. **/docs/mysql**: title stays; first paragraph: "Lattice supports MySQL 5.7 and 8.0 (8.0 stable since 1.0.0-rc1)." Replace `MYSQL_URL` with `DATABASE_URL`. Move the partial-change note into /docs/rollback too. (Q8, Q10, C3)
5. **/docs/reference/config**: `apply.timeout`: "Time limit for each statement, in seconds. Default 30." Version label rc1. (Q4)
6. **New /docs/reference/errors**: row "E1042: a migration needs a lock held by another session". Link from exit-codes. (Q5)
7. **New /docs/upgrade-1.0** (title "Upgrade from 0.9 to 1.0"): steps from the Q13 truth, including `lattice config migrate`. Label "1.0.0-rc1; 1.0 final not released". Add to sidebar. (Q13, Q2, Q17)
8. **/docs/changelog**: full 1.0.0-rc1 entry from the Q18 truth, with PR numbers and a Breaking / Deprecated / Fixed split. (Q18, Q17, Q11)
9. **/docs/reference/cli**: add `shadow run` and `dry-run` (deprecated, removed in 1.2, use `plan`) with version labels. Retitle/first-paragraph on /docs/concepts/shadow-copy: "`lattice shadow run` runs a migration on a copy of your schema..." (Q11, Q17)
10. **/docs/migrating**: add to sidebar, add "Adopt a Flyway database" section; the Flyway steps need an owner to confirm (not in the sources). (Q9, C1)
11. **/docs/sqlite**: direct answer: "SQLite is in beta. Use it with care; production use is not recommended until it is stable" **only after the owner confirms the policy**. (Q14)
12. **/docs/cloud/approvals**: add email and Slack notification; remove "team approvals in Cloud" from /docs/roadmap if shipped. **/docs/cloud/audit-log**: add CSV and JSON export (steps need confirmation). (Q15, Q16)
13. **/docs/cloud/api**: add the header example, three scopes, 60 req/min, link to the openapi file. **New SDK page** with `create_plan` example and "`make_plan` was removed in 0.4.0". (Q19, Q20)
14. **Comparison page** "Lattice vs other tools", only after opening and citing the competitor pages in `competitors.md`. (C1 to C3)
15. **llms.txt entries** (`/llms.txt`): `Install`, `Quickstart (1.0)`, `Connection string`, `Upgrade from 0.9 to 1.0`, `Errors (E1042)`, `Changelog`, `Cloud API`, `Python SDK`, `Migrating from other tools`, `CLI reference`. Exclude `/docs/internal-notes` (internal, "do not share outside the company"; also remove it from the public sidebar).
16. Set `last_updated` on every edited page; stale dates (tips 2025-11-30, env 2026-01-15) are a freshness risk for assistants.

## 7. Accuracy summary

**Not computed**: no answers exist, so there is no per-tool or per-question-type accuracy. Figures from tiny samples would not be meaningful anyway. What can be counted from the question table is the docs status (not assistant accuracy), one status per question, 23 questions: conflict 6 (Q1, Q2, Q3, Q8, Q16, C3); thin 8 (Q4, Q9, Q11, Q14, Q15, Q18, Q19, C1); no page 7 (Q5, Q6, Q7, Q13, Q17, Q20, C2); OK or mostly OK 2 (Q10, Q12). 6+8+7+2 = 23. This shows where assistants are at risk; it does not predict their accuracy.

## 8. Retest plan

1. Get at least two assistants or AI search tools. Record the tool, model and date for each.
2. Apply the fixes in section 6, publish, then run the full set (20 + 3 comparison) in a fresh session per tool, no coaching, saving verbatim answers.
3. Grade, find real root causes, compute accuracy per tool and per question type, and replace sections 3, 4, 5 and 7 here.
4. Rerun on each release (next: 1.0.0 final, then 1.2 when `dry-run` is removed) and re-check the version-sensitive questions (Q2, Q3, Q8, Q13, Q17, Q18).
5. Verify competitor facts against the pages in `competitors.md` before grading C1 to C3.

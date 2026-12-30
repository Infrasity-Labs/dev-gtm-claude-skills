# Example run: README Rewrite

A recorded run of `/cmo-readme-rewrite` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our Lattice README does not convert. People land on the repo and bounce. Can you rewrite it so a developer gets it in 30 seconds and installs it in one command? Do not make claims we cannot back up.

## The result

# README rewrite for Lattice (2026-12-29)

Everything about Lattice below is based on sample data (FICTIONAL): `product-brief.md`, `lattice-readme-current.md`, `quickstart-current.md`. The repo does not exist, so no command was run. Anything about Atlas, Flyway, Liquibase and Alembic comes from their README files opened during this run.

## 1. New README (copy this block into the repo)

````markdown
# Lattice

Run database migrations safely: Lattice plans a migration, rehearses it on a shadow copy, reports lock risk and estimated duration, then applies it and rolls back automatically if its checks fail.

![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue)
<!-- maintainer: add the build badge from your Actions workflow and the version badge from your releases once the workflow and release exist. Not added here because they could not be checked. -->

For backend engineers on PostgreSQL or MySQL. Written in Go, ships as a single binary.

## Install

Lattice has no prebuilt download documented today, so you build it (needs Go 1.21 or later):

```sh
git clone https://github.com/lattice-sample/lattice && cd lattice && make build
```

Copy the resulting `lattice` binary to a directory on your PATH.

## Quick start

Prerequisites: a PostgreSQL or MySQL database to migrate, and a second, empty database to use as the shadow copy.

1. Create `lattice.yaml` with the five required keys (all other options are in the [configuration reference](https://lattice-sample.example/docs)):

   ```yaml
   driver: <database driver, see the configuration reference>
   dsn: <connection string of the database to migrate>
   migrations_dir: <directory where migration files live>
   shadow_dsn: <connection string of the empty shadow database>
   lock_timeout: <lock timeout, see the configuration reference>
   ```

2. Set up, write, check and apply a migration:

   ```sh
   lattice init
   lattice new create_users      # creates a migration file, write your SQL in it
   lattice plan                  # runs the migration on the shadow copy, prints the risk report
   lattice apply                 # applies it to your database
   ```

Expected output (not run, maintainer to paste real output): `lattice plan` prints a risk report covering lock risk and estimated duration. `lattice apply` applies the migration and rolls it back automatically if its checks fail. The exact text is not documented in the inputs.

## Why Lattice

A migration that locks a busy table or fails halfway is costly in production. Lattice shows you the lock risk and duration before you apply, and undoes a failed run for you.

How it differs, from each project's own README (links in the table):

| Tool | Licence stated in its README | Databases named in its README | Install shown in its README |
|---|---|---|---|
| Lattice | Apache-2.0 | PostgreSQL, MySQL, SQLite (beta) | build from source |
| [Atlas](https://github.com/ariga/atlas) | not stated in the README | 15 listed, including PostgreSQL, MySQL, SQLite | curl script, Homebrew, Docker, npx |
| [Flyway](https://github.com/flyway/flyway) | Apache License 2.0 (badge) | "50+ DBMS" | download via Redgate docs pages |
| [Liquibase](https://github.com/liquibase/liquibase) | Functional Source License (Community) | links to a separate supported-databases list | installer download, Docker image |
| [Alembic](https://github.com/sqlalchemy/alembic) | MIT | not listed in the README | not shown in the README |

Note: Atlas also advertises migration linting that detects table locks, so lock analysis is not unique to Lattice. Lattice's own angle is the plan, shadow rehearsal and automatic rollback in one flow.

## Features

- Plan a migration before it touches your database
- Rehearse it on a shadow copy
- Lock risk report and estimated duration
- Automatic rollback when checks fail
- PostgreSQL and MySQL
- SQLite: beta, not all checks are implemented

Not shipped yet: plugin system, Kubernetes operator, Slack notifications, Terraform provider. There is no web UI in the open source core. Hosted dashboards, approvals and audit log are the separate Lattice Cloud product.

## Documentation, examples, help

- Docs: https://lattice-sample.example/docs
- Examples: https://github.com/lattice-sample/lattice-examples
- Issues and questions: https://github.com/lattice-sample/lattice/issues
- Community chat: [maintainer: add the real link, or remove this line]

## Contributing

Pull requests are welcome. [maintainer: link CONTRIBUTING.md and name the command that runs the tests.]

## Security

[maintainer: add the security contact or a link to a SECURITY.md. None was provided.]

## Licence

Apache-2.0. See [LICENSE](LICENSE). [maintainer: confirm the file exists.]
````

## 2. Audit of the old README (sample: lattice-readme-current.md)

Lines before the first code: the old README has no fenced code block at all. The first inline command is on line 36 of the sample file (line 34 of the README itself), after a table of contents, philosophy and history sections.

| Element | Rating | Evidence |
|---|---|---|
| Title | good | "Lattice" |
| First sentence | weak | "next-generation, cloud-native, enterprise-ready platform for orchestrating the full lifecycle of database change management" says nothing about what it does |
| Badges | weak | 6 badges (build, coverage, version, licence, discord, "sponsors 0"). Coverage, chat and sponsors cannot be traced to inputs; "sponsors 0" advertises nothing |
| Install | weak | pushes to docs; only an inline `git clone` on line 36; no code block |
| Example | missing | no runnable example, no expected output |
| Features | weak | 12 bullets, 4 flagged planned, 1 "Web UI" bullet that says the core has none, then "...and more" |
| Docs link | weak | docs URL is plain text, not linked |
| Licence | good | "Apache-2.0" matches the brief |
| Contributing | weak | "PRs welcome." only |
| Security contact | missing | none |
| Community | missing | only a chat badge, unverified |
| Fluff sections | weak | Table of contents, Philosophy, History, Credits, Roadmap ("Many things.") add length with no help to a first-time reader |

## 3. Reference READMEs opened (not copied)

| Tool | URL opened | First screen and structure |
|---|---|---|
| Atlas | https://raw.githubusercontent.com/ariga/atlas/master/README.md | title, 2 social badges, banner, two-workflow summary, supported databases, then Installation (4 methods). Contributing section says public pull requests are not accepted |
| Flyway | https://raw.githubusercontent.com/flyway/flyway/main/README.md | title with 3 badges (build, Maven Central, licence), tagline, platforms and databases, documentation links. No inline example |
| Liquibase | https://raw.githubusercontent.com/liquibase/liquibase/master/README.md | title with 3 badges, benefits list, release cadence, then "Install and Run" with a 7 step H2 example. Licence section names the Functional Source License |
| Alembic | https://raw.githubusercontent.com/sqlalchemy/alembic/main/README.rst | what it does and goals list, docs link, code of conduct, MIT licence |

Pattern: all four state what the tool is and what it supports early. None leads with philosophy or history. Only Liquibase puts a run-through in the README.

## 4. Source trace

| Claim or command in the new README | Source |
|---|---|
| One line description, plan, shadow copy, lock risk, duration, rollback | `product-brief.md` "What it does" |
| PostgreSQL, MySQL, SQLite (beta, not all checks) | brief, and old README sample |
| Single Go binary, Go 1.21+, git clone and make build | brief; `quickstart-current.md` steps 1 and 2 |
| Five required config keys | `quickstart-current.md` step 4 |
| init, new, plan, apply | `quickstart-current.md` steps 6 to 9 |
| Not shipped: plugins, K8s operator, Slack, Terraform, no web UI | `lattice-readme-current.md` features list |
| Apache-2.0 | brief and old README |
| Competitor row for Atlas | the Atlas raw README above (install block, supported databases list, "50+ safety analyzers" including table locks; no licence statement found) |
| Competitor row for Flyway | the Flyway raw README above (Apache License 2.0 badge, "50+ DBMS", download via docs) |
| Competitor row for Liquibase | the Liquibase raw README above (FSL for Community, `docker pull liquibase/liquibase`, installer download) |
| Competitor row for Alembic | the Alembic raw README above (MIT; no install section found, not verified elsewhere) |
| Commands run? | No. All Lattice commands are taken from sample files and marked "not run" |

## 5. What changed and why

1. First sentence: replaced buzzwords with what it does, for whom and the safety mechanism. Reader can judge fit in one line.
2. Badges: 6 reduced to 1 verified static licence badge plus a note. Fake or unverifiable badges (coverage, chat, "sponsors 0") would break the "no invented badges" rule.
3. Install: moved to the second block with a real code block. It is honestly build-from-source because that is all the docs offer. The missing prebuilt binary is flagged for the maintainers below.
4. Quick start: added a runnable sequence with prerequisites. Config values are placeholders because the accepted values (for example the `driver` string) are not documented in the inputs. Expected output is described, not invented.
5. Why and comparison: added a 4 row table built only from the opened competitor READMEs, with an honest note that lock analysis is not unique.
6. Features: 12 to 6 shipped items; planned items moved to a labelled "not shipped" line; SQLite beta stated.
7. Removed table of contents, Philosophy, History, Credits and Roadmap. They pushed the first command to line 36 and told a visitor nothing about using the tool.
8. Contributing, Security, Community: kept honest placeholders for facts the inputs do not hold.

Gap found, outside the README text: users report 25 minutes to a first successful run (brief), because the quickstart needs a source build, a 5 key config and a manually created shadow database. The README cannot honestly promise 2 minutes. Recommended fixes for maintainers: publish a prebuilt binary, let `lattice init` write the config, and document a one-command shadow database.

## 6. Maintainer checklist (keep it accurate)

1. On every release, re-run the install and quick start commands in a clean environment and paste the real expected output into the README.
2. Keep the feature list equal to what ships; move anything unshipped to the "Not shipped yet" line or delete it.
3. Re-open the competitor READMEs each quarter and update the comparison table with the date checked.
4. Fill the placeholders (build and version badges, community link, security contact, CONTRIBUTING link) and delete the maintainer comments.
5. Check that every link and badge resolves, and that the first code block is within the first screen (about 40 lines).

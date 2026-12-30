# Example run: Question Prep

A recorded run of `/reddit-question-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are preparing for a Reddit AMA on r/devops and the Lattice 1.0 launch (FICTIONAL product, see `product-brief.md`). Priya Raman and Tomas Eklund will answer. Prepare the answer bank: what will skeptical developers ask, and what should we say, including "we do not do that"? Do not post or seed any questions.

## The result

# Question prep: Lattice AMA and 1.0 launch (2026-12-29)

Product facts come from `product-brief.md` and `lattice-team.md` (FICTIONAL, based on sample data). Competitor facts come from official pages opened on 2026-12-29. Reddit threads were read as Wayback Machine snapshots because direct fetches were blocked (HTTP 429, bot challenge). This is a notes bank for the answerers, not a script. Nothing was posted.

Owners: **Priya** = Priya Raman (co-founder, lead maintainer), **Tomas** = Tomas Eklund (co-founder, CTO). Confidence is high only where a page or the sample states the fact.

## 1. Source threads (18 opened, 16 contain a real question; snapshot date in the URL)
Questions are paraphrased, usernames omitted.

| ID | Subreddit and thread | What people asked or objected to |
|----|----------------------|----------------------------------|
| S1 | r/devops, Zero downtime or "proper" database migration in K8s https://web.archive.org/web/20230611053511/https://www.reddit.com/r/devops/comments/9gzpzm/zero_downtime_or_proper_database_migration_in_k8s/ | Old app version vs new schema during a rolling update: add, rename and drop a column each break one ordering. |
| S2 | r/devops, Decouple db migrations from application startup https://web.archive.org/web/20230621020956/https://www.reddit.com/r/devops/comments/jawmbt/decouple_db_migrations_from_application_startup/ | Should migrations live in a separate repo and run from CI, or run before deploy? Conflicts when several instances run them. |
| S3 | r/devops, How to deal with db migrations in rolling updates on managed instance groups https://web.archive.org/web/20230622045440/https://www.reddit.com/r/devops/comments/drl5yl/how_to_deal_with_db_migrations_in_rolling_updates/ | New code breaks without the migration, old code breaks with it. How is that handled? |
| S4 | r/devops, Database migration without downtime https://web.archive.org/web/20230621190050/https://www.reddit.com/r/devops/comments/grkj1v/database_migration_without_downtime/ | How do you change an API and deprecate or introduce tables when old and new app versions overlap? |
| S5 | r/devops, Best open-source database schema migration tool to automate migrations? https://web.archive.org/web/20220810194840/https://www.reddit.com/r/devops/comments/wl5z6r/best_opensource_database_schema_migration_tool_to/ | Poster finds Liquibase maybe too much and Java heavy, asks if golang/migrate is well supported, and CLI vs in-app migrations. |
| S6 | r/devops, Confused about database migration tools and proprietary software https://web.archive.org/web/20221208020737/https://www.reddit.com/r/devops/comments/zfc46s/confused_about_database_migration_tools_and/ | Do Flyway and Liquibase require a licence fee if used in a business? Is there a free tool for proprietary software? |
| S7 | r/devops, Looking for an RDBMS migration tool https://web.archive.org/web/20250117180611/https://www.reddit.com/r/devops/comments/1gqdu7t/looking_for_an_rdbms_migration_tool/ | Manual DBA scripts need idempotency boilerplate. Is there a tool that handles it? Replies split: use a metadata table tool, or Flyway and Liquibase. |
| S8 | r/devops, Best way to run postgres migrations (up and down) for a Node app on AWS? https://web.archive.org/web/20230605092853/https://www.reddit.com/r/devops/comments/4sq3i9/best_way_to_run_postgres_migrations_up_and_down/ | How to revert a migration in CI/CD, and how to migrate while two app versions run in a rolling deploy. |
| S9 | r/devops, How do you guys handle database migrations and devops stuff? https://web.archive.org/web/20241201222739/https://www.reddit.com/r/devops/comments/1dvnwew/how_do_you_guys_handle_database_migrations_and/ | How do teams manage schema changes and avoid failed deployments? Many answers are "Flyway in CI" or "plain SQL"; one reply is from a vendor promoting its own tool; a commenter says they do no DB testing. |
| S10 | r/devops, Database migration tooling https://web.archive.org/web/20230611073304/https://www.reddit.com/r/devops/comments/axql57/database_migration_tooling/ | Which tools for MySQL migrations, and for snapshotting prod databases into lower environments? |
| S11 | r/golang, Which database migration tool? (atlas, dbmate, goose, sql-migrate, etc.) https://web.archive.org/web/20231116081004/https://www.reddit.com/r/golang/comments/17whnvc/which_database_migration_tool_atlas_dbmate_goose/ | Pros and cons and experiences of the main Go-ecosystem migration tools. |
| S12 | r/golang, The Myth of Down Migrations; Introducing Atlas Migrate Down https://web.archive.org/web/20241208121912/https://www.reddit.com/r/golang/comments/1btda6q/the_myth_of_down_migrations_introducing_atlas/ | Pushback: a down file should be conditional ("if exists"), not all DDL supports that, does it work in MySQL for adding a column; a mod comment questions whether a tool post is on topic. |
| S13 | r/golang, What does your company use for migrations and db transactions? Frustrated w/ options https://web.archive.org/web/20241217020657/https://www.reddit.com/r/golang/comments/18g9w4a/what_does_your_company_use_for_migrations_and_db/ | A go-migrate plus GORM pairing does not play well; replies suggest golang-migrate with sqlc. |
| S14 | r/golang, Best practices for postgreSQL migrations: What are you using? https://web.archive.org/web/20251002153927/https://www.reddit.com/r/golang/comments/1n5xxsg/best_practices_for_postgresql_migrations_what_are/ | Title only was captured in the snapshot (body not read). Counted as a source question by its title. |
| S15 | r/PostgreSQL, Liquibase best practices https://web.archive.org/web/20250724212954/https://www.reddit.com/r/PostgreSQL/comments/1m83z0a/liquibase_best_practices/ | One change per changeset or grouped? Auto-commit of DDL, rollbacks for triggers. A commenter: tools that wrap all DDL in a transaction fail on CREATE INDEX CONCURRENTLY; another has stopped using Liquibase. |
| S16 | r/PostgreSQL, If you have used Flyway and Sqitch, can you share your experience and preference? https://web.archive.org/web/20200826162816/https://www.reddit.com/r/PostgreSQL/comments/igq1m8/if_you_have_used_flyway_and_sqitch_can_you_share/ | Some Flyway features are only in the commercial edition. Others say the time saved is worth a licence fee. Version collisions on teams. |
| S17 | r/devops, Flyway migrations kubernetes init containers and helm (a share, no question) https://web.archive.org/web/20230621193849/https://www.reddit.com/r/devops/comments/dn14h2/flyway_migrations_kubernetes_init_containers_and/ | Pain point: bloated release images and hacky start scripts to run migrations. |
| S18 | r/devops, Deploying DB migrations with confidence (a share, no question) https://web.archive.org/web/20230607201054/https://www.reddit.com/r/devops/comments/6p5964/deploying_db_migrations_with_confidence/ | Restoring multi-GB databases in CI in under a minute: interest in testing migrations on real-sized data. |

## 2. Competitor facts (official pages opened 2026-12-29)
- Atlas: `atlas migrate lint` checks destructive changes, backward incompatible changes, data dependent changes, table locks, table rewrites and full table scans, on PostgreSQL and MySQL. "Migration linting is part of Atlas Pro" with a free 30 day trial. https://atlasgo.io/versioned/lint
- Liquibase (Community 5.0.3 docs): auto rollback works for createTable, addColumn, renameColumn and others, but not for dropTable, dropColumn or insert; formatted SQL changelogs need custom rollbacks. https://docs.liquibase.com/community/user-guide-5-0-3/what-automatic-rollbacks-does-liquibase-support . The LICENSE.txt on the master branch is the Functional Source License 1.1 with an Apache 2.0 future license: https://raw.githubusercontent.com/liquibase/liquibase/master/LICENSE.txt
- Flyway: `undo` is labelled Flyway Teams and undoes the most recent versioned migration, needs a matching undo migration, and does not exist for repeatable migrations. https://documentation.red-gate.com/flyway/reference/commands/undo . Versioned migrations apply in order exactly once with a checksum, and the docs advise rolling forward rather than editing applied ones. https://documentation.red-gate.com/fd/versioned-migrations-273973333.html . The repository LICENSE.txt is Apache 2.0: https://raw.githubusercontent.com/flyway/flyway/main/LICENSE.txt
- Alembic: autogenerate compares the database to SQLAlchemy models and writes `upgrade()` and `downgrade()`, but "is not intended to be perfect", cannot detect column or table renames and needs manual review. https://alembic.sqlalchemy.org/en/latest/autogenerate.html . The tutorial says it is usually installed in the same Python environment as the project, though not strictly required: https://alembic.sqlalchemy.org/en/latest/tutorial.html

Where a rival is stronger (say so plainly): Atlas documents a wide set of lint analyzers and CI integrations; Liquibase documents an auto-rollback matrix; Flyway's repository is Apache-2.0 and its versioned migrations are simple to reason about; Alembic is the natural fit for SQLAlchemy shops.

## 3. Question bank
Format: question (blunt wording) | answer (two sentences) | source | owner | confidence.

### 3.1 Why not X (competitor) - owner Tomas
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "Flyway already runs our SQL in CI. Why add another tool?" | If Flyway runs your SQL reliably and you never get paged, keep it. Lattice adds a plan, a shadow run and a lock-risk estimate before apply, per our product brief. | S9, S16; Flyway docs; brief | Tomas | Medium |
| "Atlas lints lock risk too. What do you do that it does not?" | Atlas's own docs list table-lock, rewrite and scan checks for Postgres and MySQL, and that is a real strength. We run the change on a shadow copy and estimate duration, but a head to head comparison is needed before claiming more. | Atlas lint page; brief; S11, S12 | Tomas | Low, needs team input |
| "Liquibase has rollback. Why is yours better?" | We should not say it is better. Liquibase documents which change types roll back automatically and which do not; ours attempts rollback when checks fail on apply, and which DDL can really be undone per engine needs team input. | Liquibase doc; brief; S8 | Tomas | Low, needs team input |
| "We are a Python shop on SQLAlchemy. Alembic is fine." | Then Alembic is a good fit: it generates migrations from your models. Lattice does not replace model-driven autogenerate. | Alembic docs | Tomas | High |
| "golang-migrate, goose, dbmate are lighter. Why not those?" | They are widely used in the threads we read and we have not compared them from their docs, so we will not make claims. Say what we do and let people judge. | S5, S11, S13 | Tomas | Not verified, needs team input |

### 3.2 Pricing and open source licence - owner Priya
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "What is free and what do I pay for?" | The core is open source under Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD. | brief | Priya | High |
| "Can I use it inside proprietary software?" | The core is Apache-2.0 per the brief, which allows that. We are not giving legal advice, read the licence file. | brief; S6 | Priya | Medium |
| "Will you relicense later like other tools?" | We cannot promise on behalf of future investors, and we should not improvise one. Liquibase's repo LICENSE.txt is now FSL-1.1 with an Apache future licence, which is why this question comes up; any commitment we make needs team input first. | Liquibase LICENSE.txt; S6, S16 | Priya | Needs team input |
| "40 USD per seat is a lot for a small team. What do I lose if I never pay?" | You lose the hosted dashboards, approvals and audit log, not the migration engine. Whether any engine feature is paid only needs team confirmation. | brief; S16 | Priya | Medium |

### 3.3 Security and data handling - owner Tomas
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "A shadow copy of my prod database? Where does that data live?" | Needs team input: where the shadow copy runs, whether data leaves the network and how it is cleaned up. Do not guess. | brief (shadow copy mentioned only) | Tomas | Needs team input |
| "Does Lattice Cloud see my data or credentials?" | Needs team input. The brief only says Cloud has dashboards, approvals and an audit log. | brief | Tomas | Needs team input |
| "What database permissions does it need?" | Needs team input, list the exact grants from the docs. | none | Tomas | Needs team input |
| "Does the binary phone home?" | Needs team input. If telemetry exists it must be stated first and how to turn it off. | none | Tomas | Needs team input |
| "Are releases signed and do you publish an SBOM?" | Needs team input. | none | Tomas | Needs team input |

### 3.4 Reliability and what happens on failure - owner Tomas
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "A migration failed halfway and we lost an hour. What does yours do?" | Per the brief it applies with automatic rollback if checks fail. What that means for MySQL, where DDL is not transactional, needs team input. | brief; S12 | Tomas | Needs team input |
| "Can you roll back a DROP COLUMN?" | No tool can bring data back that a drop removed unless a backup exists; Liquibase lists dropColumn as not auto-rollbackable. We should say the same and point to backups. | Liquibase doc | Tomas | High on the fact, Lattice behaviour needs team input |
| "CREATE INDEX CONCURRENTLY errors inside a transaction. Do you handle that?" | A commenter raised this as a common tool mistake. Whether Lattice detects it needs team input. | S15 | Tomas | Needs team input |
| "Old app version and new schema overlap in a rolling deploy. Do you fix that?" | A migration tool alone cannot make two app versions compatible; the usual pattern is expand then contract across releases. We should not claim Lattice automates it, and whether it flags backward incompatible changes needs team input (Atlas documents such a check). | S1, S3, S4, S8; Atlas page | Tomas | Medium |
| "Three replicas start at once. Who runs the migration?" | Needs team input: locking behaviour and the recommended job-based setup. | S2, S17 | Tomas | Needs team input |

### 3.5 Performance claims - owner Tomas
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "How accurate is the duration estimate on a 200M row table?" | We have no published benchmark and must not invent one. Needs team input: what is measured, on what data, and the error margin. | brief; S18 | Tomas | Needs team input |
| "Does a shadow run need double the storage?" | Needs team input. | none | Tomas | Needs team input |
| "Can a shadow copy predict locks that depend on production traffic?" | Needs team input. The likely honest answer is that load dependent locking is not reproduced by a copy, but Tomas must confirm before anyone says it. | none | Tomas | Needs team input |
| "Is shadow run slow in CI?" | Needs team input. The only timing in our sample files is that users report 25 minutes to a first successful run, which is setup, not shadow run. | brief | Tomas | Low |

### 3.6 Roadmap - owner Tomas
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "When is SQLite out of beta?" | SQLite is in beta in the brief. We do not give dates. | brief | Tomas | High on status, no date |
| "SQL Server or Oracle support?" | Supported today: PostgreSQL and MySQL, SQLite in beta. Anything else is a "we do not do that yet", no dates. | brief | Tomas | High |
| "What is in 1.0?" | The shadow run feature is the headline in the brief; the full change list needs team input. | brief | Tomas | Medium |
| "Will you add declarative schema diffing like Atlas?" | Needs team input, and we will not promise. | Atlas lint page | Tomas | Needs team input |

### 3.7 Team and funding - owner Priya
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "Three people. Will this exist in two years?" | We are a seed-stage team of 3 with 11 design partners and about 1,900 GitHub stars (sample numbers). We cannot promise survival; the core is Apache-2.0 so the code stays usable. | brief | Priya | High on facts |
| "Who funds you and what do they want?" | Needs team input: amount and investors, only what Priya approves to share. | none | Priya | Needs team input |
| "Who uses it?" | Design partners exist; we do not name customers. | brief; lattice-team off-limits list | Priya | High |
| "What if the maintainers get hit by a bus?" | Needs team input on repo access and a succession plan. | none | Priya | Needs team input |

### 3.8 Why Reddit - owner Priya
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "Is this an ad?" | We are the maintainers and sell a hosted product, said at the top. The mods approved this thread. | r/devops rules snapshot 2026-07-16 | Priya | High if approved |
| "Why not the weekly self promotion thread?" | That is where rule 4 sends promotion; the mods allowed a Q and A instead. Only say this if approved. | same | Priya | High if approved |
| "Will you spam us after?" | No. Our accounts answer technical questions with disclosure and we do not ask for votes. | same | Priya | High |
| "Are these your real accounts?" | Yes, proof is on the dated post on our blog. | lattice-team.md | Priya | High |

### 3.9 Awkward (negative reviews, bugs, past incidents) - owner Priya unless noted
| Question | Answer | Source | Owner | Conf. |
|----------|--------|--------|-------|-------|
| "It took me 25 minutes to get a first run. Your quickstart is bad." | Users report about 25 minutes today (sample). That is true as stated; whether a fix is planned needs team input, and we do not give a date. | brief | Tomas | Medium |
| "Your examples repo has not been touched in ages." | It is unmaintained; we say so, and point to the docs instead. | brief | Tomas | High |
| "Only 6 paying teams out of 310 signups. Is anyone using this?" | Sample numbers: 310 signups, 42 activated, 6 paying teams last month. We are small and early. | brief | Priya | High |
| "Vendors keep pushing tools here. Why should we listen?" | Fair. In r/golang a mod questioned a tool post for the same reason (S12) and r/devops rule 4 limits promotion. We only answer questions and disclose. | S12; r/devops rules | Priya | High |
| "Your tool also failed on us during a migration." | Acknowledge, ask for the issue link, and route it to GitHub issues. | S9 | Tomas | Needs team input |
| "Down migrations are a myth, so why does your rollback matter?" | A fair point; one comment in S12 argues conditional scripts. We should say what our rollback does and does not cover. | S12 | Tomas | Needs team input |

## 4. We do not know or do not do (no improvising)
- Customer names, enterprise pricing, any feature date after 1.0.
- Benchmarks for shadow run speed or estimate accuracy: none exist in the sample files.
- Where shadow copies run, Cloud data handling, telemetry, SBOM, signing: needs team input before any public answer.
- SQL Server, Oracle and other engines: not supported, no dates.
- Legal advice on anyone's licence, and promises about future licensing.
- Comparisons with golang-migrate, goose, dbmate, sqitch, Bytebase: not verified from official docs, so no claims.
- Anything the sample files do not state about funding, investors or succession.

## 5. Three de-escalation replies (notes, not scripts)
1. Loaded "this is just an ad": "Fair to be suspicious. We are the maintainers and we sell a hosted product, that is at the top of the thread. Ask me the hardest question you have and I will say 'we do not know' if we do not."
2. Hostile "your tool failed us": "That is a bad experience and I am sorry. Can you share the issue link or the database and version so we can look? If it was our bug, we will say so publicly."
3. Competitor bait "Atlas does this better": "On lint coverage Atlas's docs list more checks than we do, and that is a strength. Where we differ is the shadow run, and I would rather you test both on your own schema."

## 6. Group owners and 30 minute dry run (one timer)
- Tomas: Why not X, Security, Reliability, Performance, Roadmap, awkward items about quickstart and failures. Priya: Pricing and licence, Team and funding, Why Reddit, awkward items about vendors and numbers.
- Dry run (use the timer, answer out loud from notes, no reading aloud): 0 to 5 min pick 4 hardest questions from the bank, 5 to 15 each answerer takes 2 questions per group and answers in 2 sentences, 15 to 20 Dana plays a skeptic with real questions from the source threads (not planted friendly questions), 20 to 25 practise the three de-escalation replies, 25 to 30 list every "needs team input" row and who resolves it before 2027-02-25.
- Open items before the AMA: all "needs team input" rows, the Cloud data handling answer and the licence promise.

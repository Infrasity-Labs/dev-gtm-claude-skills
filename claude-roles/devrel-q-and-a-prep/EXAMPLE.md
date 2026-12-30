# Example run: Q&A Prep

A recorded run of `/devrel-q-and-a-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I give the PGDay Boston talk and a demo next month. Prepare me for questions, including about Flyway, Liquibase, Atlas, Alembic, pricing and our weak spots.

## The result

# Q&A prep: Lattice talk and demo (based on sample data, competitor facts from opened docs)

Date: 2026-12-29. Lattice facts (pricing, licence, features, stage) come from the fictional product brief and sample feedback; competitor facts come only from the pages in the "Competitor facts" table. 24 questions: 14 real (from sample files, with ids) and 10 predicted.

## Question bank and answers, grouped by theme

### How it works

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q1 | How does the shadow run work, and what does it tell me? | real (INT-1 'I never know how long a migration will take', paraphrased as a question) | It runs your migration on a copy first and reports lock risk and estimated duration. So you see the risk before production. Try it on a practice database from the quickstart. |
| Q2 | Is the shadow run accurate for timing on a big table? | predicted | I cannot promise that; it is an estimate. Test it against a table of your own size and compare. The brief claims no accuracy figure, so I will not quote one. Tell me your size and we can try. |
| Q3 | What happens if the shadow run passes but production still fails? | predicted | Apply has automatic rollback if checks fail, per the product brief. A pass is a rehearsal, not a guarantee. Keep your own rollback plan; I can share a template. |
| Q4 | Why not just test on our staging database? | predicted (INT-1 says staging data was a fraction of production) | You can, if staging is the size of production. Often it is smaller, so timings mislead. A shadow copy of your real data size avoids that, at the cost of disk. |

### Setup and adoption cost

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q5 | Why does `lattice init` say config not found? | real (F01, DC kai_dev) | The default path is `./config/lattice.yaml`, not the repo root. Move the file or pass `--config`. The docs were unclear on this; that is a known gap. Which step did you hit it on? |
| Q6 | How long does it take to get a first result? | real (F15, 25 minutes) | Users report about 25 minutes today, and one prospect failed at the config step. That is too slow. Try the quickstart and tell me where you got stuck. |
| Q7 | How do I install it? | real (DC newuser99) | It is a single Go binary. Get it from the docs install page. I will point you to the exact link; I would not guess the command here. |
| Q8 | Can I run it in GitHub Actions? | real (F08, DC ruth_ops) | A GitHub Actions tutorial exists in the docs. People still ask for a sample, so I will link the workflow file. Open the tutorial after this talk; tell me if it is hard to find. |
| Q9 | Does it work on Windows? | real (F10, F14 CRLF panic) | Not fully yet: files with Windows line endings can crash it, a known bug. Convert to LF as a workaround. Please watch the GitHub issue for the fix. |

### Comparison

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q10 | Does this replace Flyway, or work with it? | real (F12 conference chat) | It is a different tool, not a plug-in for Flyway. I would not compare features from memory. Flyway's docs list undo as a Teams edition command (documentation.red-gate.com, opened); check their current editions. |
| Q11 | How is it different from Liquibase? | predicted | Liquibase's docs say formatted SQL changelogs need hand-written rollback, and XML, YAML or JSON changelogs get automatic rollback for many change types. Lattice rolls back automatically when checks fail, per our brief. Check their docs for current details. |
| Q12 | How is it different from Atlas? | predicted | Atlas documents `atlas migrate lint`, which checks migration files for destructive changes, breaking changes and table locks using a dev database. Lattice adds a shadow run with a duration estimate, per our brief. Check their docs for more. |
| Q13 | I use Alembic. Do I still need this? | real (INT-3 Dana, paraphrased) | Alembic's own docs say autogenerate is not perfect and every candidate migration must be reviewed. Whether Lattice works alongside Alembic is not something I can confirm today; I will follow up in the GitHub discussion. |

### Reliability and risk

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q14 | Lock risk says HIGH for adding a nullable column. Is that a bug? | real (F06, DC omar_r) | It is reported, and the Postgres docs suggest that change should be a brief lock. I do not know the cause yet. Please comment on the GitHub issue with your version so we can reproduce. |
| Q15 | Why does the shadow run never finish on my huge table? | real (F05, F07, DC sam_b) | It needs about twice the table's disk space, and very large tables can run out. That is not yet in the docs. Free space first. I do not know if a sampling option is planned. |
| Q16 | How do I roll back a migration that already passed checks? | real (F03, DC li_wen, DC sam_b) | The docs only describe automatic rollback today. For a passed migration you need your own rollback plan; I will confirm with the team whether a command exists and post the answer. |
| Q17 | Is SQLite production ready? | real (F11, DC kai_dev) | No. SQLite support is in beta, and we have not published criteria for leaving beta. PostgreSQL and MySQL are the supported databases. Use SQLite for tests, not production, for now. |
| Q18 | Can I get the plan as JSON, and a non-zero exit code on high risk? | real (F02, F13) | Requested in two GitHub issues, and I cannot promise a date. Please add your use case to the issue. I will not commit to a release on stage. |

### Pricing and licence

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q19 | Is it free? What is the licence? | predicted | The core is open source under Apache-2.0. Lattice Cloud, with hosted dashboards, approvals and an audit log, is paid. |
| Q20 | What does Cloud cost? | predicted | 40 USD per seat per month, with a 3 month pilot at a flat 600 USD (product brief). I will not discuss other prices or discounts here. |
| Q21 | Do you offer approvals and an audit trail? | real (F04, INT-2) | Yes, in Lattice Cloud: approvals and an audit log, with a pilot available. The open source core does not include the hosted dashboards. |

### Roadmap and limits

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q22 | What is in 1.0? | predicted | 1.0 is planned in about six weeks and includes the new shadow run feature. I will not promise anything else on stage; follow the repo for the release notes. |
| Q23 | Who is behind Lattice, and why should I trust a small team? | predicted (hostile or sceptical) | We are three people at seed stage with 11 design partners (sample numbers). The core is open source, so you can read the code. Judge us on a practice run. |

### Hostile

| Id | Question | Source (real or predicted) | Answer (spoken) |
|---|---|---|---|
| Q24 | Isn't this just a wrapper around psql, with a Cloud upsell? | predicted (hostile or sceptical) | Fair question. The core is open source, so check the code. What it adds is the plan, shadow copy and lock risk check before applying. The paid part is Cloud for teams; use the core free. |

Answers start with the direct sentence, give one proof or example, and bridge to something the audience can try. Each is 40 words or fewer.

## Competitor facts (read in official docs, opened 2026-12-29)

| Tool | Fact used | URL |
|---|---|---|
| Flyway | The `undo` command is labelled "Flyway Teams" and undoes the most recently applied versioned migration; there is no undo for repeatable migrations | https://documentation.red-gate.com/flyway/reference/commands/undo |
| Liquibase | Formatted SQL changelogs need manually defined rollback logic; modeled changelogs (XML, YAML, JSON) get automatic rollback SQL for many change types, such as addColumn | https://docs.liquibase.com/concepts/changelogs/rollback.html |
| Atlas | `atlas migrate lint` analyses migration files for destructive changes, breaking changes and table locks; every method needs a dev database passed with `--dev-url` | https://atlasgo.io/versioned/lint |
| Alembic | Autogenerate "is not intended to be perfect"; candidate migrations must be reviewed and corrected by hand | https://alembic.sqlalchemy.org/en/latest/autogenerate.html |

Not verified: whether Atlas or Flyway estimate duration or run a shadow copy (neither page opened mentions an estimate); how Lattice integrates with Alembic; Flyway's current edition list beyond the label on the undo page. Where a comparison is unverified, the answer says "check their docs".

## Not-sure protocol

1. Say: "I do not know, and I would rather not guess."
2. Promise a follow-up in a named place: "I will answer in the GitHub Discussions thread for this talk by Friday" (set the real date).
3. Write the question in the tracker below and add it to the feedback log.
4. Hostile or off-topic questions: answer once, calmly, offer to continue after the session, move on. Never argue about competitors; stick to documented differences.
5. Unreleased features and pricing: say "not announced" and only quote the brief's prices (40 USD per seat per month; 3 month pilot at a flat 600 USD). No roadmap commitments on stage.

## Top 8 cheat sheet (most likely first)

1. Q10 Replace Flyway or work with it: different tool, check their docs, undo is a Teams feature in Flyway's docs.
2. Q16 Roll back after checks passed: docs describe automatic rollback only; follow-up promised.
3. Q14 Lock risk HIGH on nullable column: reported, cause unknown, comment on the issue.
4. Q15 Shadow run on huge tables: needs about 2x disk, not in the docs yet.
5. Q12 vs Atlas: Atlas lint checks files for destructive changes and locks; Lattice adds a shadow run (brief).
6. Q17 SQLite: beta, not production ready, no exit criteria published.
7. Q19 and Q20 Licence and price: Apache-2.0 core; Cloud 40 USD per seat per month, 3 month pilot 600 USD flat.
8. Q8 GitHub Actions: tutorial exists; sample requested.

## Follow-up tracker

| Question | Owner | Due | Answered |
|---|---|---|---|
| Q16 Does a manual rollback command exist after checks pass? | Engineer (to be named) | 3 days after the talk | no |
| Q14 Is HIGH on a nullable ADD COLUMN a bug? | Engineer (to be named) | 3 days after the talk | no |
| Q13 Does Lattice work alongside Alembic? | Engineer and DevRel | 1 week after the talk | no |
| Q15 Is a sampling option or size limit planned? | Product owner (to be named) | 1 week after the talk | no |
| Any new question from the room | DevRel | 3 days after the talk | no |

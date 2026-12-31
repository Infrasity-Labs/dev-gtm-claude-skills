# Example run: Messaging Doc

A recorded run of `/cmo-messaging-doc` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We describe Lattice three different ways on the site, README and sales calls. Write our messaging doc so every writer can copy from one place. 1.0 ships in six weeks.

## The result

# Messaging doc: Lattice (FICTIONAL product, date 2026-12-29)

Claims below come from the FICTIONAL product brief. Competitor headlines come from pages opened on 2026-12-29.

## Positioning statement
For backend teams of 4 to 12 engineers on PostgreSQL or MySQL who cannot tell whether a schema change will lock a production table, Lattice is an open-source migration CLI that rehearses each migration on a shadow copy, shows lock risk and estimated duration, and rolls back automatically if checks fail. Unlike Flyway, Liquibase and Atlas, whose pages (below) lead with governance, schema-as-code and "safest way" claims, Lattice's demonstrable difference is the rehearsal run on a shadow copy followed by automatic rollback: in a 2-minute demo, plan the migration, run the shadow run on a migration that takes a lock, read the lock-risk line, then force a failing check and watch the rollback. Caveat: Atlas's homepage says it "flags data loss, locks, and breaking changes", so "we detect locks" is not unique and must not be our claim.

## Competitor headlines (opened 2026-12-29)
| Tool | Headline / sub-headline | URL |
|---|---|---|
| Atlas | "The safest way to change a database." Sub: "Atlas is Terraform for databases. Engineers and agents edit the schema as code. Atlas plans and tests every change and flags data loss, locks, and breaking changes. Nothing deploys until you approve." | https://atlasgo.io/ |
| Liquibase | "Govern Every Database Change. Human or AI." Sub: "The control plane that keeps database change synchronized with application code, infrastructure, and security." | https://www.liquibase.com/ |
| Flyway (Enterprise overview) | "Move fast. Govern at scale." Sub: "The control layer for every database change" | https://www.red-gate.com/products/flyway/ |
| Flyway Community | "Database migrations made easy" | https://www.red-gate.com/products/flyway/community/ |

Gap: nobody here leads with "rehearse it first". Atlas is closest ("plans and tests"), so our wording must name the shadow copy and the rollback.

## Pillars
| Headline (6 words) | Explanation | Proof | Technical detail a developer will check |
|---|---|---|---|
| Rehearse migrations before they ship | Lattice runs the migration in a shadow copy before anything touches production. | Demo step: shadow run on a lock-taking migration prints lock risk (brief). | Which statements are flagged, and how the shadow copy is created for large tables: not in the brief, must be documented. |
| Failed checks roll back automatically | If post-apply checks fail, Lattice reverses the change. | Demo step: force a failing check and show the rollback (brief). | Which DDL is reversible in PostgreSQL vs MySQL (whether MySQL DDL can be rolled back is not verified here; check before claiming). |
| One binary, two production databases | A single Go binary supports PostgreSQL and MySQL; SQLite is beta. | The brief states Go, single binary; proof to publish: the release artifact. | Supported versions, driver behaviour, no JVM. |

## Claims to earn
- "Lattice is easy to get started": the brief says users report a 25 minute first run, so this is unproven. Earn it by cutting the quickstart time and publishing the new number.
- "Trusted by teams": only 11 design partners and 3 people (sample); no logos or case studies yet.
- "Safe": needs a published test of rollback behaviour; none exists.

## Objections and answers
1. Trust: "You are a 3-person seed company." Answer: the core is Apache-2.0 so you can read and fork it; 11 design partners (sample). Honest: no certifications are claimed.
2. Switching cost: "We have years of Flyway history." Answer: not verified that Lattice imports Flyway history; ask the team before promising anything.
3. Lock-in: the core is open source; Cloud is optional (brief). Honest limit: approvals and audit log live in Cloud only.
4. Security: no certification such as SOC 2 is in the brief, so say "none yet" and offer a security review call.
5. Price: Cloud is 40 USD per seat per month, pilot 600 USD flat for 3 months (brief). Liquibase's pricing page lists "Get a Quote" and Atlas Pro lists $9 per developer per month (https://www.liquibase.com/pricing, https://atlasgo.io/pricing), so we are not the cheapest per seat.
6. "We can script this ourselves": true for small schemas. Where it stops being true: you want rehearsal, lock-risk output and rollback without building them.
7. When not to buy: if you run Oracle or SQL Server, need 60+ databases (Flyway page states 60+) or need a GUI-only workflow, choose another tool.

## Copy blocks
- Tagline (10 words): Rehearse every database migration on a shadow copy before production.
- 25 words (GitHub): Open-source Go CLI that rehearses PostgreSQL and MySQL migrations on a shadow copy, shows lock risk, and rolls back automatically when checks fail.
- 50 words (launch post): Lattice 1.0 adds shadow run: your PostgreSQL or MySQL migration executes on a shadow copy first, so you see lock risk and estimated duration before production. If checks fail during apply, Lattice rolls back automatically. It is a single Go binary under Apache-2.0, with optional hosted Cloud.
- Homepage hero: Headline: "Run the migration before you run the migration." Sub-headline: "Lattice rehearses PostgreSQL and MySQL changes on a shadow copy, reports lock risk, and rolls back if checks fail." Primary CTA: "Run your first shadow run".
- Cold intro (2 sentences): Saw your team runs PostgreSQL migrations through CI. Lattice rehearses each migration on a shadow copy and reports lock risk before apply; could I show you a two-minute run on one of your own migrations?

## Banned words
| Word | Replace with |
|---|---|
| seamless | "install one binary, run `lattice init`" |
| revolutionary | state the behaviour: "runs on a shadow copy first" |
| enterprise-grade | "audit log and approvals in Cloud"; no certification claim until one exists |
| blazing fast / fastest | "estimated duration shown before apply"; no benchmark exists |
| easy | publish the quickstart time once it drops below 25 minutes |

## Testability check
Each sentence above maps to a brief fact, a demo step, or a labelled gap. Untestable lines were moved to Claims to earn.

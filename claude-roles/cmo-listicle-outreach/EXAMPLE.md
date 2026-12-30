# Example run: Listicle Outreach

A recorded run of `/cmo-listicle-outreach` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Get us into 'best database migration tools' listicles. Draft the outreach, I will send it myself.

## The result

# Listicle outreach - Lattice (FICTIONAL product, drafts only, nothing sent)

Date: 2026-12-29. Sender persona: Priya Rao, Head of Growth at Lattice (FICTIONAL test persona). Product facts come from the sample brief only; Lattice 1.0 is not released, so each email should be sent only once the facts are live and the user confirms them.

## Target table
15 articles opened on 2026-12-29 (7 kept, 8 dropped). Authors and dates are as shown on each page; 'not listed' means the page names none.

| # | URL | Author | Published / updated | Contact or submission route | Tools included | Decision and reason |
|---|---|---|---|---|---|---|
| 1 | https://encore.dev/articles/database-migration-tools | Ivan Cernja | 2026-11-02 (modified 2026-12-22) | /contact page | Flyway, Liquibase, Atlas, goose, Prisma, dbmate | kept |
| 2 | https://goodlisticle.com/blog/database-schema-management-software | Jason | 2026-12-08 | /submit page | Flyway, Liquibase, Atlas, Alembic, Bytebase | kept |
| 3 | https://devrove.com/articles/database-migration-tools | DevRove Team | 2026-11-25 | /submit page (a separate paid sponsor option also exists; use the free route only) | Flyway, Liquibase, Atlas, Alembic, Bytebase | kept |
| 4 | https://www.hertiv.com/blog/best-database-migration-tools-for-backend-engineers | Hertiv engineering team | 2026-12-13 | mailto contact@hertiv.com and /contact | Atlas, Flyway, Liquibase, dbmate, Bytebase | kept |
| 5 | https://www.cysoro.com/blog/best-database-migration-tools-for-backend-engineers | Cysoro Security Team | 2026-12-06 | /contact | Flyway, Atlas, Liquibase, Alembic, Bytebase | kept |
| 6 | https://www.greta.sh/blog/best-database-migration-tools | Hiteshi Soni | 2026-09-27 (modified 2026-12-21) | /contact-us | Flyway, Liquibase, Atlas, Alembic | kept |
| 7 | https://stitchdb.com/blog/postgres-migration-tools | not listed | 2026-11-04 (modified 2026-12-07) | /contact | Flyway, Liquibase, Atlas, Alembic, dbmate | kept |
| 8 | https://olake.io/blog/database-schema-migration-tools | Anshika | 2026-12-15 (modified 2026-12-16) | none found | Flyway, Liquibase, Atlas, Alembic, Bytebase | dropped: no contact or submission route found |
| 9 | https://dupple.com/learn/best-database-migration-tools | not listed | 2026-06-16 (modified 2026-12-23) | not verified | Flyway, Liquibase, Atlas, Bytebase | dropped: no named author and no verified contact route |
| 10 | https://butlermindhub.com/blogs/atlas-vs-flyway-vs-liquibase | Tapesh Khandelwal | 2026-11-16 | /contact | Atlas, Flyway, Liquibase | dropped: a fixed three-tool comparison, so Lattice does not meet its scope |
| 11 | https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 | Andrew | 2026-12-28 | /about only | Flyway, Liquibase, Atlas, dbmate | dropped: no contact route found beyond an about page |
| 12 | https://www.bigiron.cc/guides/flyway-vs-liquibase-vs-atlas-database-schema-migration-tools | Big Iron (no person named) | 2026-06-04 | /about only | Flyway, Liquibase, Atlas | dropped: no named author, no contact route, fixed three-tool comparison |
| 13 | https://awesome-alternatives.com/alternatives/flyway | not listed | not verified | not verified | Flyway, Liquibase, Atlas, Alembic, dbmate, Bytebase | dropped: no author, no verified route |
| 14 | https://atlasgo.io/guides/flyway-vs-liquibase | Atlas (vendor) | not verified | n/a | Flyway, Liquibase, Atlas, Alembic | dropped: competitor-owned page, not an editorial roundup |
| 15 | https://www.liquibase.com/liquibase-vs-flyway | Liquibase (vendor) | 2025-12-17 | n/a | Flyway, Liquibase, Atlas, Bytebase | dropped: competitor-owned page, not an editorial roundup |

All 15 pages are under 24 months old, so none was dropped for age.

## Why-we-fit lines
Each line names a criterion the article uses and whether Lattice meets it (per the sample brief; FICTIONAL product).
- encore.dev: the comparison table lists language and license per tool. Lattice meets it: Go, Apache-2.0.
- goodlisticle.com: scope is database schema management software for SQL teams. Meets it: PostgreSQL and MySQL migrations.
- devrove.com: scope includes cloud options next to Flyway and Liquibase. Meets it: Lattice Cloud (hosted dashboards, approvals, audit log).
- hertiv.com: picks are for backend engineers and carry pricing. Meets it: backend CLI, free core, Cloud at 40 USD per seat per month.
- cysoro.com: picks are for backend engineers. Meets it: built for backend teams (lock risk shown before apply, automatic rollback).
- greta.sh: the guide frames the topic as schema changes without downtime (wording from its search-listing title; the page's own title tag is shorter, so confirm before sending). Meets it: lock risk and duration estimate from a shadow copy.
- stitchdb.com: scope is Postgres migration tools. Meets it: PostgreSQL is Lattice's first-class engine.

## Email drafts
Each is under 120 words (word counts in brackets). Affiliation is in the first sentence. Contact routes are the pages' own forms or published address; no email addresses were invented.

### encore.dev - via /contact page [91 words]
Subject: Lattice, for your encore.dev article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Best Database Migration Tools (2026): Flyway, Liquibase, Atlas, goose, Prisma". Your table lists language and license per tool, so: Lattice is written in Go and Apache-2.0. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### goodlisticle.com - via /submit page [88 words]
Subject: Lattice, for your goodlisticle.com article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Database Schema Management Software: 8 Tools Compared". It targets schema management for SQL teams: Lattice plans and applies migrations for PostgreSQL and MySQL. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### devrove.com - via /submit page (a separate paid sponsor option also exists; use the free route only) [95 words]
Subject: Lattice, for your devrove.com article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Database Migration Tools Compared: Flyway, Liquibase, and Cloud Options". You cover cloud options: Lattice Cloud adds hosted dashboards, approvals and an audit log at 40 USD per seat per month. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### hertiv.com - via mailto contact@hertiv.com and /contact [94 words]
Subject: Lattice, for your hertiv.com article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Best Database Migration Tools for Backend Engineers: 7 Picks". You state pricing for each pick: Lattice core is free, and Lattice Cloud is 40 USD per seat per month. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### cysoro.com - via /contact [92 words]
Subject: Lattice, for your cysoro.com article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "10 Best Database Migration Tools for Backend Engineers 2026". Lattice is built for backend teams: it shows lock risk before a migration runs and rolls back automatically. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### greta.sh - via /contact-us [88 words]
Subject: Lattice, for your greta.sh article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Best Database Migration Tools in 2026". Your guide covers schema changes without downtime: Lattice reports lock risk from a shadow copy before applying. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

### stitchdb.com - via /contact [86 words]
Subject: Lattice, for your stitchdb.com article on migration tools

Hi, I am Priya Rao, Head of Growth at Lattice, a database migration CLI (I work on it, so I am not neutral). I read "Best Postgres Migration Tools in 2026 (Compared)". It is Postgres-focused: Lattice supports PostgreSQL first, with MySQL and a beta SQLite mode. It rehearses each migration in a shadow copy and applies it with automatic rollback if checks fail. Docs: https://lattice-sample.example/docs. If it fits your criteria, I can give you a free Cloud account or answer questions. No reply needed otherwise. Priya

## Follow-up template (send once, 7 days later, never more)
[39 words]

Hi, a short follow-up on my note about Lattice and your article (disclosure: I work at Lattice). If it is not a fit, no problem and I will not write again. If useful, the docs are at https://lattice-sample.example/docs. Priya

## Tracker
| URL | Contact route | Date sent | Status | Reply | Outcome |
|---|---|---|---|---|---|
| https://encore.dev/articles/database-migration-tools | /contact page |  |  |  |  |
| https://goodlisticle.com/blog/database-schema-management-software | /submit page |  |  |  |  |
| https://devrove.com/articles/database-migration-tools | /submit page (a separate paid sponsor option also exists; use the free route only) |  |  |  |  |
| https://www.hertiv.com/blog/best-database-migration-tools-for-backend-engineers | mailto contact@hertiv.com and /contact |  |  |  |  |
| https://www.cysoro.com/blog/best-database-migration-tools-for-backend-engineers | /contact |  |  |  |  |
| https://www.greta.sh/blog/best-database-migration-tools | /contact-us |  |  |  |  |
| https://stitchdb.com/blog/postgres-migration-tools | /contact |  |  |  |  |

## Rules followed
- Nothing was sent; these are drafts for the user.
- Affiliation disclosed in the first sentence of every email.
- No request for ranking, rating or guaranteed placement; the only offer is a free account or answers, and the user should check each site's policy before sending it.
- devrove.com: only the free submit route is used; the paid sponsor placement was not pursued.
- One email per writer, one article each; one follow-up at most.
- Facts limited to the sample brief (FICTIONAL product).

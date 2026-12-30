# Example run: Category Pick

A recorded run of `/gtm-category-pick` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We keep getting asked 'is this just Flyway?' and one design partner called us a 'schema linter'. The board deck says 'platform'. Are we a migration tool, a database change management platform, or something new like 'migration rehearsal'? I need one label for the homepage, sales calls and docs, and I need to know who we get compared with. We are considering 'database DevOps platform' too.

## The result

# Category pick: Lattice (positioning/category-pick-2026-12-29.md)

Based on sample data for Lattice (fictional). All outside-world facts come from pages opened on 2026-12-29; anything not opened is marked "not verified". Autocomplete results were fetched from `https://suggestqueries.google.com/complete/search?client=firefox&q=<phrase>` on 2026-12-29 and vary by locale and day.

## 1. Candidate table

Scores 0 to 2 on: **Know** buyer already knows the term, **Demand** search or community demand visible, **Member** Lattice is honestly a member, **Win** Lattice can win the comparison list, **Budget** a team already buys in this category. Max 10.

| # | Candidate (type) | Know | Demand | Member | Win | Budget | Total | Evidence (opened) |
|---|---|---|---|---|---|---|---|---|
| 1 | **Database schema migration tool** (incumbent) | 2 | 2 | 2 | 1 | 1 | **8** | Autocomplete for "schema migration tool": "schema migration tools", "schema change tool", "database schema migration tools", "postgres schema migration tool". Lists of 4 to 9 members each, Lattice absent: https://encore.dev/articles/database-migration-tools (8 tools), https://andrew.ooo/answers/flyway-vs-liquibase-vs-atlas-vs-dbmate-database-migrations-2026 (4 tools, "Quick Answer" format), https://revisit.tech/blog/schema-migrations-in-2026-revisit-atlas-flyway-and-liquibase-before-you-ship-another-alter (frames the choice as versioned runner vs declarative vs changelog), https://varcore.dev/blog/database-schema-migrations-atlas-flyway-and-liquibase-compared . Revisit.tech says "On PostgreSQL, the hardest part is not the tool. It is locks, transactions and CREATE INDEX CONCURRENTLY." |
| 2 | **Database change management** (adjacent, governance) | 2 | 2 | 1 | 1 | 2 | **8** | Autocomplete for "database change management": "database change management tools", "...best practices", "...flyway". Lists: https://nooktool.com/lists/best-database-change-management-tools (8 tools), https://www.softforja.com/blog/best-database-change-management-tools (10 tools, Liquibase ranked first), https://www.hertiv.com/blog/best-database-change-management-tools (6 tools, defines the term as "versions schema and data changes, reviews them, applies them in order across environments and records what ran"). Published prices in these lists: Atlas Pro $9 per developer per month, Bytebase Pro $20 per user per month, Liquibase Secure and Flyway Enterprise quote-based. Liquibase home page calls itself "the Database Change Governance Platform": https://www.liquibase.com/ . Bytebase's own blog (a vendor) lists Bytebase Cloud at $50 per seat per month after 10 free seats, so the $20 figure is not verified at the vendor: https://www.bytebase.com/blog/database-deployment-tools/ |
| 3 | **Database DevOps platform** (founder-suggested, "platform") | 1 | 1 | 1 | 0 | 2 | **5** | Autocomplete for "database devops": "database devops tools", "database devops engineer", "database devops jobs" (largely a job title, not a purchase phrase). HN thread "Database DevOps" had 15 points and 2 comments: https://news.ycombinator.com/item?id=32388498 . Vendor taxonomy puts Octopus Deploy, Harness, DBmaestro and Bytebase in this layer: https://www.bytebase.com/blog/database-deployment-tools/ (Bytebase is a vendor and says so) |
| 4 | **Migration safety / migration linting** (narrower subcategory, what the design partner called us) | 1 | 1 | 1 | 1 | 1 | **5** | Autocomplete for "database migration linter": no suggestions. Squawk, Atlas lint and others are described at https://www.zero-downtime-schema.com/ci-cd-migration-automation/migration-linting . Atlas says "Migration linting is part of Atlas Pro": https://atlasgo.io/versioned/lint . Free alternatives named in https://dev.to/mickelsamuel/atlas-paywalled-their-migration-linter-here-are-your-free-alternatives-4god (author is a competing linter vendor, download counts there are not verified) |
| 5 | **Zero-downtime / online schema change** (adjacent) | 2 | 2 | 0 | 0 | 1 | **5** | Autocomplete for "zero downtime migrations postgres" returned the phrase itself. HN "Zero downtime Postgres migration, done right", 383 points: https://news.ycombinator.com/item?id=27473788 . pgroll and Reshape serve old and new schema versions at once, per https://xata.io/blog/zero-downtime-schema-migrations-postgresql . Lattice's brief shows lock risk and rollback, not online schema change, so Member is 0. |
| 6 | **"Migration rehearsal"** (new-category claim) | 0 | 0 | 2 | 2 | 0 | **4** | Autocomplete for "migration shadow database" gives only "prisma migrate shadow database"; "safe schema migrations", "test database migrations before production" and "database migration lock risk" return nothing. No page found using the label. Competitors already own "safe": Atlas H1 is "The safest way to change a database." https://atlasgo.io/ . Eugene is described as running a migration against a temporary Postgres to observe locks (from the dev.to page above; not verified at its own repo), so a rehearsal-like mechanism is not unique. |

Pages opened per candidate: 1 has 4 lists or articles plus the Flyway, Liquibase and Atlas home pages; 2 has 3 lists plus 2 vendor pages; 3 has 1 vendor blog plus 1 HN thread; 4 has 3; 5 has 2; 6 has 2 plus autocomplete. The two top scorers meet the 5-page rule; the others meet the 2-page rule.

## 2. Buyer wording (quoted briefly, with URL)

- "Migrations are painful in general and they become very painful at scale." (HN comment by clarkbw, 2025) https://news.ycombinator.com/item?id=43188028
- "migration linters like this one don't give enough peace of mind" (HN comment by fabianlindfors, 2026-09-26) https://news.ycombinator.com/item?id=49856504 . This is the "linter" objection in the wild: linters are seen as not enough.
- "Migrations are like surgeries, and we're letting new grads lead them." (HN comment by omot, 2021) https://news.ycombinator.com/item?id=27473788
- From a vendor, not a buyer: "Unless you have the same exact data in your staging or preview environments as you do production, realistic locking scenarios can be relatively hard to test for." https://xata.io/blog/zero-downtime-schema-migrations-postgresql
- Sample call (fictional, not a public source): Dev Rao said "the reviewer could not see the lock risk from the SQL" and the team "did not want another schema language", which is why Atlas's "schema as code" framing did not land with this buyer.

Words buyers use: "schema migration tool", "schema change", "lock", "migration". Words vendors use that buyers did not use in these pages: "governance", "control plane", "database DevOps".

## 3. Commitments of the recommended category (database schema migration tool)

| Commitment | Detail | Source |
|---|---|---|
| Compared with | Flyway, Liquibase, Atlas, Alembic, plus golang-migrate, goose, dbmate, Prisma Migrate, Drizzle Kit | https://encore.dev/articles/database-migration-tools |
| Table stakes | Versioned SQL migrations run from CI; a rollback or undo story (Flyway keeps undo out of Community per Bytebase's vendor page; Atlas computes down migrations per Encore); broad database coverage (Flyway Community advertises 60+ platforms, Liquibase 70+, Atlas lists 15 plus) | https://www.red-gate.com/products/flyway/community/ , https://www.liquibase.com/ , https://atlasgo.io/ , https://www.bytebase.com/blog/database-deployment-tools/ |
| Price assumption | Buyers assume a free open source core and a quote or per-seat paid tier. Flyway Community is free (Enterprise is quote-based). Atlas Pro is $9 per developer per month plus usage. Bytebase Cloud is $50 per seat per month after 10 free seats per its own blog, while the nooktool list shows Bytebase Pro at $20 per user per month (the two sources disagree, so treat Bytebase as not verified). Lattice Cloud at $40 per seat per month (sample) is above Atlas Pro's seat price and inside the Bytebase range, so it must be sold as an optional add-on for approvals and audit, not as the product. | https://atlasgo.io/pricing , https://www.bytebase.com/blog/database-deployment-tools/ , https://nooktool.com/lists/best-database-change-management-tools , https://www.red-gate.com/products/flyway/community/ |
| Gap | Lattice supports PostgreSQL and MySQL (SQLite beta). In the sample lead export, 2 of 15 leads use Oracle: one was lost for an unsupported database, one is open. | lead-export.md (fictional) |

## 4. Recommendation

**Category: database schema migration tool.** Differentiator phrase: **"rehearses every change in a shadow copy first"** (depends on the shadow copy step being shipped today; confirm with the founder, because the brief also lists a "shadow run" feature in 1.0).

Why: it ties on score with "database change management" (8 each) but wins on the tiebreakers. It is the phrase buyers type (autocomplete), it is the honest description of what the product does today, and the sample buyer asked for it in his own words (Flyway scripts, lock risk). "Change management" sells governance first, where Liquibase (home page: "Govern Every Database Change"), Bytebase and Atlas Enterprise are positioned and where Lattice has only a Cloud add-on.

**What this rules out:**
- Not "platform" or "database DevOps platform" (score 5, a job title more than a purchase term, uphill against Octopus, Harness, DBmaestro, Bytebase).
- Not "schema linter" or "migration safety tool" (score 5; the HN buyer wording says linters do not give peace of mind, and Lattice applies migrations).
- Not "zero-downtime schema change" (Lattice does not do online schema change; claiming it invites a comparison with gh-ost and pgroll that Lattice loses).
- Not a new category: no page shows buyers use the term "migration rehearsal", so it fails the skill's own rule.

## 5. Three usage sentences

- **Homepage line:** "Lattice is a database schema migration tool for PostgreSQL and MySQL that rehearses every change in a shadow copy before it touches production."
- **Sales opener:** "We build a schema migration tool, so think Flyway, but it shows lock risk and duration from a shadow copy before you apply anything."
- **Docs title:** "Lattice documentation: schema migration tool for PostgreSQL and MySQL"

## 6. Risks

- Lists are crowded: the Encore list has 8 tools and Lattice is on none of the opened lists. Winning a list means public content and comparison pages, which the sample marketing status (14 blog posts, unmaintained examples repo) does not yet have.
- The word "shadow" is not used by buyers in the pages opened. Buyers say "lock", "staging with production data", "test migrations". Test whether "shadow copy" lands (see gtm-one-liner-tester).
- Atlas, the closest competitor, already says it "flags data loss, locks, and breaking changes" (https://atlasgo.io/), so "shows lock risk" alone does not differentiate. The sample deck claim "we are the only one with shadow run" was not verified and should not be repeated.
- Price: see section 3.

## 7. Revisit trigger

Revisit when any one happens: (a) two or more paying teams ask for approvals, SSO or audit export as a condition to expand (sample: Harbor Digital wants audit log export, Lumen Robotics asked about SSO, so this is already starting) and Cloud revenue passes the CLI-led adoption, which points toward "database change management"; (b) after Lattice 1.0 ships, the phrase "shadow run" or "rehearsal" appears unprompted in 5 or more inbound conversations; (c) Oracle or SQL Server support becomes a regular lost-deal reason.

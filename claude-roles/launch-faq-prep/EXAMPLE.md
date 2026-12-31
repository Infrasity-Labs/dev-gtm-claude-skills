# Example run: FAQ Prep

A recorded run of `/launch-faq-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 launches in about six weeks. Prep us for the questions we will get on Hacker News, Reddit and in sales calls. Write the FAQ and the hard-question bank.

## The result

# Launch FAQ prep: Lattice 1.0

Date: 2026-12-29. Lattice is fictional; Lattice facts are "based on sample data" (`product-brief.md`) and are tagged "founder statement" because the founder is their only source. All questions come from research because no real user or design-partner questions were supplied. Commenter names and handles are deliberately left out.

## Sources opened (public, no login)
1. https://news.ycombinator.com/item?id=45602676 (HN, Oct 2025: "Liquibase continues to advertise itself as 'open source' despite license switch", 322 comments)
2. https://news.ycombinator.com/item?id=30020288 (HN, Jan 2022: "Atlas - Terraform but for Database Migrations", 90 comments)
3. https://news.ycombinator.com/item?id=24577239 (HN, Sep 2020: "Database Version Control with Liquibase", 79 comments)
4. https://news.ycombinator.com/item?id=45719578 (HN, Oct 2025: "Declarative database schema migrations - yay or nay?")
5. https://news.ycombinator.com/item?id=45788202 (HN, Nov 2025: "CLI to manage your SQL database schemas and migrations", 19 comments)
6. https://github.com/flyway/flyway/issues/4329 (GitHub issue on a competitor repo, Dec 2026: validate with JSON output exits 0 on failure; shows CI teams rely on exit codes)
Not opened in this run: Reddit threads and Product Hunt comments (a Product Hunt help page returned HTTP 403). So the "Reddit and Product Hunt" part of the research is NOT done; the questions below come from Hacker News and GitHub only.
Competitor pages opened: https://www.red-gate.com/products/flyway/community/ (flywaydb.org redirected here), https://www.liquibase.com/, https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl, https://atlasgo.io/, https://atlasgo.io/blog/2026/11/17/atlas-v1-4, https://alembic.sqlalchemy.org/en/latest/.

## Public FAQ (10 entries)
Evidence tags: "founder statement" = from the product brief, not independently shown.

1. **Q: How is Lattice different from Flyway or Atlas?**
A: It runs your migration in a shadow copy first and shows lock risk and estimated duration before it applies anything. Flyway and Atlas are broader tools; see the comparison below. Lattice is newer and narrower.
Evidence: founder statement; competitor pages linked in the comparison section.

2. **Q: Is Lattice really open source?**
A: Yes for the core: it is Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) is the paid part. Whether Cloud is closed source is not yet stated here.
Evidence: founder statement (needs owner input on the Cloud license). Why asked: https://news.ycombinator.com/item?id=45602676

3. **Q: What does it cost?**
A: The CLI is free. Lattice Cloud is 40 USD per seat per month. A 3-month pilot is a flat 600 USD.
Evidence: founder statement (pricing as given in the brief; confirm before publishing).

4. **Q: Which databases are supported?**
A: PostgreSQL and MySQL. SQLite is in beta. Nothing else yet, so no SQL Server or Oracle. Flyway's page lists 60+ platforms, so check the list before choosing.
Evidence: founder statement; https://www.red-gate.com/products/flyway/community/. Why asked: https://news.ycombinator.com/item?id=24577239

5. **Q: Does it know to use CONCURRENTLY for indexes and multi-step changes?**
A: It reports lock risk and estimated duration from the shadow run. We do not yet claim it rewrites your migration into a safe multi-step plan.
Evidence: founder statement (needs owner input on concurrent index builds). Why asked: https://news.ycombinator.com/item?id=30020288

6. **Q: Is the shadow copy the same size as production, so the estimate means something?**
A: The estimate comes from the shadow copy only, so it is only as realistic as that copy's data. What data the copy holds is not stated yet.
Evidence: founder statement (needs owner input). Why asked: https://news.ycombinator.com/item?id=24577239

7. **Q: What happens if a migration fails halfway, especially on MySQL?**
A: Lattice applies a migration with automatic rollback if its checks fail. How that works for statements a database cannot roll back is not yet documented here.
Evidence: founder statement (needs owner input). Why asked: https://news.ycombinator.com/item?id=30020288 (commenters note MySQL has no transactional DDL)

8. **Q: Is 1.0 production ready?**
A: It is a 1.0 from a 3-person team with 11 design partners. PostgreSQL and MySQL are the supported targets; SQLite is beta. Judge it on your own schema in staging first.
Evidence: founder statement (sample numbers).

9. **Q: How long does it take to get started?**
A: About 25 minutes to a first successful run, according to user reports. That is too long and we know it. We have no date for a faster quickstart.
Evidence: founder statement (user reports in the brief).

10. **Q: What data leaves my network if I use Lattice Cloud?**
A: Not yet documented here. The open-source CLI is a single binary you run yourself. What Cloud stores (dashboards, approvals, audit log) and whether credentials leave your network needs the owner's answer before launch.
Evidence: founder statement (needs owner input).

## Internal hard-question bank with routing
Routing roles are placeholders for the 3-person team: "technical founder", "go-to-market founder", "maintainer on call". Names needed from the owner.
| # | Hard question (as people phrase it) | Calm answer | Route and time | Evidence |
|---|---|---|---|---|
| H1 | "Another open-core bait and switch. When do you relicense?" | The core is Apache-2.0; if the plan to keep it is real, say so in writing in the repo (needs owner input). Anyone can fork Apache-2.0 code. Do not debate what "open source" means. | Technical founder, within 2 hours on launch day | https://news.ycombinator.com/item?id=45602676 |
| H2 | "I will never trust a tool that generates schema changes for my prod database." | Fair. Nothing should apply unreviewed. The plan and shadow run are shown first and apply is a separate step. Needs owner input on whether the open-source CLI has an approval gate. | Technical founder, 2 hours | https://news.ycombinator.com/item?id=30020288 |
| H3 | "This is trivially solved with numbered SQL files and a version table." | For one small database and one branch, that is fine. Lattice is for when lock risk and timing matter. | Go-to-market founder, same day | https://news.ycombinator.com/item?id=24577239 |
| H4 | "Atlas already flags locks and has a profiler." | True per Atlas's own pages; see comparison. Our difference is the shadow-copy run, which we should not oversell until the owner confirms details. | Technical founder, 2 hours | https://atlasgo.io/ and https://atlasgo.io/blog/2026/11/17/atlas-v1-4 |
| H5 | "Three people, seed stage. What if you disappear?" | Honest: it is a small team. The core is Apache-2.0 so it can be forked. Do not promise a funding runway; none is in the brief. | Go-to-market founder, same day | Brief (founder statement); https://news.ycombinator.com/item?id=45602676 (commenters on forking) |
| H6 | "Only two databases? We run SQL Server." | Not yet. Do not give a date; no roadmap date is in the brief (needs owner input). | Maintainer on call, same day | https://news.ycombinator.com/item?id=24577239 |
| H7 | "What if it fails 53 percent of the way through?" | See FAQ 7; needs the owner's exact rollback behavior before launch. | Technical founder, 2 hours | https://news.ycombinator.com/item?id=30020288 |

Rule for when not to reply: do not answer trolling, license-definition debates, or comments that only say "just write SQL". Reply once, politely, to a first-time contributor's bug, and never to a thread that has turned personal. Do not argue with competitor employees; thank them.
Routing within 2 hours on launch day for technical questions; same day for the rest; bug reports go to the maintainer on call and get a GitHub issue link.

## Fair comparison (competitor facts only from pages opened 2026-12-29)
- Flyway (https://www.red-gate.com/products/flyway/community/): the page says Flyway has been in development since 2010, supports 60+ database platforms, uses plain SQL migrations, and its Enterprise edition adds "policy-as-code, drift detection, and audit-ready change control".
- Liquibase (https://www.liquibase.com/): the page says 70+ databases and positions itself as governance for every database change. Its blog (https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl) says Community moves to the Functional Source License starting with version 5.0 and each version reverts to Apache 2.0 two years after release.
- Atlas (https://atlasgo.io/): the page says Atlas plans and tests every change and flags data loss, locks and breaking changes, and supports PostgreSQL, MySQL and many other databases. Its v1.4 post (https://atlasgo.io/blog/2026/11/17/atlas-v1-4) says security scanning is part of Atlas Pro and the profiler is "In preview".
- Alembic (https://alembic.sqlalchemy.org/en/latest/): "a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python", so it fits Python and SQLAlchemy projects.
Paragraph: If you need many databases, a long track record or a governance suite, the tools above are stronger today; Lattice supports PostgreSQL and MySQL (SQLite in beta) and is a 3-person team. Where Lattice aims to be different is the shadow run before apply (founder statement, not independently tested). Atlas's page also covers locks, so choose by trying both on your own schema.

## Items needing owner input
Cloud license and relicensing promise; what data the shadow copy holds; concurrent index and multi-step support; rollback on non-transactional DDL; whether the CLI has an approval gate; Cloud data handling and credentials; migration file format (plain SQL or not, which commenters in the Atlas thread raised); roadmap dates for other databases (none invented); the real names for routing roles.

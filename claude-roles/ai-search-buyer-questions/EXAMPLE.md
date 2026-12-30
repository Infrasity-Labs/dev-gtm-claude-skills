# Example run: Buyer Questions

A recorded run of `/ai-search-buyer-questions` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Before we go to market with Lattice, what do buyers ask before choosing a migration tool? I want a ranked list of buyer questions written as AI prompts, including the awkward ones. We have no call notes yet.

## The result

# Buyer questions: Lattice (FICTIONAL product; competitor facts from pages opened 2026-12-29)

Scope: product facts come from `product-brief.md` (fictional); competitor and market facts come from real pages listed under "Sources and confidence". No call notes, objection lists or surveys were supplied and the one question to the user ("what are the three objections you hear most?") could not be asked in this run, so evidence of buyer language is public sources plus the brief. Rows marked "(low confidence)" are brief-derived. Nothing here uses search volume; rank is decision weight first, then the biggest answer gap (no before partly), then list order.

## Buying committee (from the brief)

- Practitioner (backend engineer): must believe a failed migration will not take production down and the tool will not slow the team.
- Platform lead / head of platform (decision maker): must believe the tool fits the stack, is supportable, and gives approvals and audit.
- Security or compliance: must believe credentials, data access and audit trails are controlled.
- Finance: must believe the paid tier is predictable and cheaper than the alternatives over time.
- VP engineering (decision maker): must believe peers run it in production and incidents go down.

## Ranked prompts

Decision weight: 3 = changes the shortlist, 2 = changes the tier or price choice, 1 = a nice-to-know. "Answerable today" is judged from the brief and the sample answers log only, because the site lattice-sample.example does not exist and could not be opened; no Lattice page was verified.

| Rank | Buyer role | Prompt | Theme | Decision weight | Answerable today (yes/partly/no) | Evidence (quote or URL) |
|---|---|---|---|---|---|---|
| 1 | Platform lead | who do we call when a production migration fails at 2am if we only run the open source version? | Support and maturity | 3 | no | Support model is a selection criterion, https://www.postgresql.fastware.com/blog/database-migration-tools-an-enterprise-buyers-guide |
| 2 | Security or compliance | does the migration tool need write credentials to production, and where are they stored? | Security and compliance | 3 | no | Not found in any opened page; brief only (low confidence) |
| 3 | Platform lead | I run Flyway with 300 migration files. how hard is it to move to a new tool without rewriting our history? | Migration effort | 3 | no | Flyway history table and checksum behavior, https://stackoverflow.com/questions/51760052/flyway-schema-migration-failed |
| 4 | VP engineering | which companies our size run it in production, and can I talk to a reference customer? | Proof and references | 3 | no | Brief: 11 design partners, 6 paying teams (sample numbers); brief only (low confidence) |
| 5 | Security or compliance | what data does the hosted dashboard see: schema only, or also row data? | Security and compliance | 3 | no | Brief mentions hosted dashboards only; brief only (low confidence) |
| 6 | Security or compliance | does the vendor offer a security questionnaire, a SOC 2 report or a penetration test summary? | Security and compliance | 3 | no | Atlas Enterprise lists security questionnaires and compliance reports, https://atlasgo.io/pricing; Lattice status unknown |
| 7 | Platform lead | for a 60 engineer team on postgres and mysql, is the open source core of a migration tool enough, or do we need the paid tier for approvals and an audit log? | Pricing and licensing | 3 | partly (brief states the split; public page not verified) | Competitor pattern: Atlas puts audit trails in Pro and audit logs in Enterprise, https://atlasgo.io/pricing; Lattice split from brief |
| 8 | Practitioner | if a migration fails halfway on production postgres, does the tool roll back automatically or do I have to write down scripts myself? | Risk and rollback | 3 | partly (blog auto-rollback exists per sample log) | Flyway with postgres rolls back via DDL transactions, https://stackoverflow.com/questions/11614192/flyway-with-postgres-on-migration-failure; Liquibase Community rollback scripts are the user's job per https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ |
| 9 | Practitioner | how do I find out how long a schema change will lock a table in production before I run it? | Risk and rollback | 3 | partly (docs/shadow-run exists per sample log) | Lock queue discussion, https://news.ycombinator.com/item?id=40735092 |
| 10 | Platform lead | does it fully support postgres 15 and mysql 8, and what is the real status of sqlite support? | Fit and compatibility | 3 | partly (beta status must be stated plainly) | Brief: PostgreSQL and MySQL supported, SQLite in beta; brief only (low confidence) |
| 11 | Platform lead | can I roll back a migration that already completed in production, or only one that failed? | Risk and rollback | 3 | partly | Undo migrations assume the whole migration succeeded, https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway |
| 12 | Security or compliance | our change management requires a tested rollback and an approver for every production schema change. which tools support that? | Risk and rollback | 3 | partly (approvals are in the paid cloud tier per brief) | Change-management argument in https://news.ycombinator.com/item?id=37752366; rollback must be documented and tested, https://www.postgresql.fastware.com/blog/database-migration-tools-an-enterprise-buyers-guide |
| 13 | Practitioner | does mysql get the same automatic rollback as postgres, given mysql has no transactional DDL? | Fit and compatibility | 3 | partly | Postgres rolls back DDL in a transaction, MySQL does not, https://stackoverflow.com/questions/42257544/does-a-django-migration-failure-modify-the-databse |
| 14 | Practitioner | will the tool take an ACCESS EXCLUSIVE lock and queue all my traffic, and can it set a lock timeout for me? | Risk and rollback | 3 | partly | Lock queue behavior, https://news.ycombinator.com/item?id=40735092 |
| 15 | Finance | what is the three year total cost of an open source CLI versus a paid enterprise migration platform for 60 engineers? | Pricing and licensing | 2 | no | Do not compare on licence cost alone, https://www.postgresql.fastware.com/blog/database-migration-tools-an-enterprise-buyers-guide; Flyway page shows no public price, https://www.red-gate.com/products/flyway/ |
| 16 | Platform lead | does it handle views, functions and triggers, or only tables and columns? | Fit and compatibility | 2 | no | Users ask this in https://news.ycombinator.com/item?id=37752366 |
| 17 | Platform lead | what happens if the shadow copy of a large database does not fit in our staging environment? | Risk and rollback | 2 | no | Brief only (low confidence): shadow run is new for 1.0 |
| 18 | Platform lead | if we stop paying, do we keep our migration history, and can we export it to another tool? | Migration effort | 2 | no | Brief: Apache-2.0 open source core; brief only (low confidence) |
| 19 | Platform lead | is there an independent comparison of migration tools that looks at lock risk on postgres? | Proof and references | 2 | no | Existing roundup is vendor-authored by a competing product, https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/; no neutral source found |
| 20 | VP engineering | did incidents go down for the teams that adopted it? | Proof and references | 2 | no | Vendor case study figures exist for Flyway only, https://www.red-gate.com/products/flyway/; none for Lattice |
| 21 | Finance | what does a 3 month pilot cost for 15 engineers, and what do we pay after it ends? | Pricing and licensing | 2 | partly (brief states 600 USD flat pilot and 40 USD per seat; public page not verified) | Brief only (low confidence) |
| 22 | Finance | is Liquibase Secure pricing public, or do we have to talk to sales and buy a services package? | Pricing and licensing | 2 | partly (comparison page could answer) | Plans are quote based and each requires a Professional Services package, https://www.liquibase.com/pricing |
| 23 | Practitioner | can I adopt it on one service first and keep Alembic for the rest of our Python services? | Migration effort | 2 | partly | Alembic has no story outside Python, polyglot teams pair it with another tool, https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ |
| 24 | Platform lead | does it support both declarative and versioned workflows, or only versioned migrations? | Fit and compatibility | 2 | partly | Tool categories, https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ |
| 25 | Practitioner | does it work with GitHub Actions and plain SQL files, or do I need a new file format? | Fit and compatibility | 2 | partly | Flyway lists the CI systems it fits, https://www.red-gate.com/products/flyway/; Lattice CI support not in brief |
| 26 | Platform lead | is it maintained by a company or by one person, and how often does it ship releases? | Support and maturity | 2 | partly | Brief: 3 person seed stage team; brief only (low confidence) |
| 27 | Platform lead | do we need Lattice Cloud, or can we get approvals through our existing pull request review? | Pricing and licensing | 2 | partly | Brief: Cloud = dashboards, approvals, audit log; brief only (low confidence) |
| 28 | Finance | do per seat prices count read only viewers such as auditors, or only engineers who run migrations? | Pricing and licensing | 1 | no | Brief: 40 USD per seat per month; brief only (low confidence) |
| 29 | Practitioner | how long does it take a new engineer to reach a first successful migration? our current tool takes about 25 minutes. | Migration effort | 1 | partly (quickstart exists; 25 minute figure is unflattering) | Brief: users report 25 minutes (brief only, low confidence) |
| 30 | Practitioner | is there a community Slack or Discord, and how fast do maintainers answer issues? | Support and maturity | 1 | partly | Atlas lists GitHub and Discord as Starter support, https://atlasgo.io/pricing; Lattice unknown |
| 31 | Practitioner | does the tool stop and mark the schema dirty after a failed run, and how do I recover? | Risk and rollback | 1 | partly | golang-migrate marks schema dirty and needs force, https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ |

Count: 31 prompts. Themes covered: all seven (fit and compatibility, risk and rollback, security and compliance, pricing and licensing, migration effort, support and maturity, proof and references).

## Top 10: owner and page that should answer each

The pages below are PROPOSED. Only `/docs/shadow-run` and `/blog/auto-rollback` appear in the sample answers log; none could be opened, so treat every URL as a plan, not an existing page.

| Rank | Owner | Page that should answer it | Status |
|---|---|---|---|
| 1 | Founder (support owner) | lattice-sample.example/support (new): support channels, response times for the open source and the paid tier, plain statement that the team is 3 people | proposed (not verified) |
| 2 | Founder + security reviewer | lattice-sample.example/docs/security (new): what credentials the CLI needs, least privilege role example, where secrets live | proposed (not verified) |
| 3 | Developer advocate | lattice-sample.example/docs/migrate-from-flyway (new): step by step import of an existing history, what is kept and what is not | proposed (not verified) |
| 4 | Founder | lattice-sample.example/customers (new): the 11 design partners that agreed to be named, or an honest "design partner program" page | proposed (not verified) |
| 5 | Founder + security reviewer | lattice-sample.example/docs/cloud-data-handling (new): what Lattice Cloud stores | proposed (not verified) |
| 6 | Founder | lattice-sample.example/trust (new): security questionnaire answers, and honest status of any audit (none claimed in the brief) | proposed (not verified) |
| 7 | Founder | lattice-sample.example/pricing (existence not verified): open source core vs Lattice Cloud table with the 40 USD per seat and the 600 USD pilot | not verified |
| 8 | Docs owner | lattice-sample.example/blog/auto-rollback (exists per sample log): add a direct answer paragraph about failed and completed migrations | named in sample log, not opened |
| 9 | Docs owner | lattice-sample.example/docs/shadow-run (exists per sample log): add lock risk and duration estimate explanation | named in sample log, not opened |
| 10 | Docs owner | lattice-sample.example/docs/supported-databases (new): postgres, mysql and the sqlite beta label | proposed (not verified) |

## Unflattering questions

Kept on purpose; AI engines will surface the same weaknesses.

- Rank 1: who do we call when a production migration fails at 2am if we only run the open source version?
- Rank 4: which companies our size run it in production, and can I talk to a reference customer?
- Rank 6: does the vendor offer a security questionnaire, a SOC 2 report or a penetration test summary?
- Rank 10: does it fully support postgres 15 and mysql 8, and what is the real status of sqlite support?
- Rank 13: does mysql get the same automatic rollback as postgres, given mysql has no transactional DDL?
- Rank 17: what happens if the shadow copy of a large database does not fit in our staging environment?
- Rank 19: is there an independent comparison of migration tools that looks at lock risk on postgres?
- Rank 20: did incidents go down for the teams that adopted it?
- Rank 26: is it maintained by a company or by one person, and how often does it ship releases?
- Rank 29: how long does it take a new engineer to reach a first successful migration? our current tool takes about 25 minutes.

## Sources and confidence

Opened during this run:
- https://atlasgo.io/pricing : Atlas Starter free, Pro 9 USD per developer per month plus usage, Enterprise custom with SSO, audit logs, security questionnaires. Used for competitor comparison facts. High confidence (vendor page).
- https://www.liquibase.com/pricing : Liquibase Secure plans are "Get a Quote" and "each plan requires a Professional Services package". High confidence (vendor page).
- https://www.red-gate.com/products/flyway/ : Flyway Enterprise overview: policy as code, automatically generated rollback scripts, CI/CD list; no prices shown. High confidence for features, vendor claims for outcomes.
- https://www.postgresql.fastware.com/blog/database-migration-tools-an-enterprise-buyers-guide : evaluation criteria (rollback, support model, not choosing on licence cost alone). Medium: it is a data-move guide from a Postgres vendor, applied here by analogy to schema tools.
- https://www.bytebase.com/blog/top-database-schema-change-tool-evolution/ : tool categories, golang-migrate dirty state, Alembic limits. Medium: authored by Bytebase, a competing product. Conflict noted: it states Atlas Pro pricing as 59 USD per project, while Atlas's own page shows 9 USD per developer; the vendor page was used.
- https://news.ycombinator.com/item?id=40735092 and https://news.ycombinator.com/item?id=37752366 : engineers' questions on lock queues and rollback. Medium (anecdotes).
- https://stackoverflow.com/questions/4959299/how-to-roll-back-migrations-using-flyway , https://stackoverflow.com/questions/51760052/flyway-schema-migration-failed , https://stackoverflow.com/questions/42257544/does-a-django-migration-failure-modify-the-databse , https://stackoverflow.com/questions/11614192/flyway-with-postgres-on-migration-failure : tool behavior on rollback, checksums, MySQL vs Postgres. Medium (answers dated 2011-2018, may be outdated).

Not verified: any Lattice public page, any Lattice security posture, Lattice CI support, Alembic details (tutorial page opened for context only, https://alembic.sqlalchemy.org/en/latest/tutorial.html). Every row with "Brief only (low confidence)" rests on `product-brief.md` and no outside evidence.

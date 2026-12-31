# Example run: Alert Digest

A recorded run of `/ai-search-alert-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me a competitor alert digest for the last two weeks: what did Flyway, Liquibase, Atlas and Alembic ship or publish that could change what AI engines say about migration tools?

## The result

# Competitor alert digest - 2026-12-29

Window: 2026-12-15 to 2026-12-29 (14 days, no previous digest). All pages opened 2026-12-29 and read with the read tool. Lattice (FICTIONAL) tracking data is `tracking-history.csv` (fictional), last week_start 2026-12-14.

Executive line: Flyway shipped 13.15.0 on 16 Dec with a preview "check -risk" feature that scores pending migrations, which is the nearest move to Lattice's lock-risk pitch before the 1.0 launch; Liquibase and Atlas published content only; Alembic has nothing in the window.

## Items in the window
| Rival | Date | Type | What changed | URL | Impact |
|---|---|---|---|---|---|
| Flyway | 2026-12-16 | Product change | Flyway 13.15.0 released. Release notes list environment groups (Preview) and a new `check -risk` flag that uses an AI model to assess the risk of pending migrations, plus a `riskMetadata` command that collects table size metadata. | https://github.com/flyway/flyway/releases and https://documentation.red-gate.com/flyway/release-notes-and-older-versions/release-notes-for-flyway-engine | High: closes part of a brand advantage (pre-deploy risk assessment). Judgment, Preview feature |
| Flyway | 2026-12-16 | Content change | Docs page "Undo" shows "Page last updated 16 December 2026"; it still describes undo as a Flyway Teams feature. | https://documentation.red-gate.com/flyway/reference/commands/undo | Low: page edit date only, wording confirms undo is paid |
| Liquibase | 2026-12-22 | Content change | Blog post "When Liquibase Community Becomes Critical Infrastructure" argues Community users should consider moving to Liquibase Secure. | https://www.liquibase.com/blog/liquibase-community-critical-infrastructure | Medium: positioning page that may be cited for "Community vs paid" prompts. Judgment |
| Liquibase | 2026-12-15, 2026-12-23, 2026-12-24 | Content change | Blog index lists three more posts: 15 Dec "AI Can Propose the Change. Deterministic Governance Decides What Ships.", 23 Dec "Anthropic's AI-Native SDLC Playbook Raises an Important Question. What About the Database?", 24 Dec holiday-themed post. Only the index was opened, not the individual posts. | https://www.liquibase.com/blog | Low: titles and dates only |
| Atlas | 2026-12-23 | Content change | Blog post "Prisma 8 Migrations: What's New and How to Upgrade", on using Prisma 8 with Atlas on PostgreSQL 17. Index entry read. | https://atlasgo.io/blog | Medium: Postgres migration content that may surface for how-to prompts. Judgment |
| Atlas | 2026-12-17 | Content change | Blog post "Schemas Are Facts, Rules Are Logic Programs" (author's essay on logic programs for schema rules). Index entry read. | https://atlasgo.io/blog | Low |
| Encore (third party) | updated 2026-12-22 | Third-party coverage | "Best Database Migration Tools (2026): Flyway, Liquibase, Atlas, goose, Prisma" shows "Updated Dec 22, 2026" and names Flyway, Liquibase and Atlas. | https://encore.dev/articles/database-migration-tools | Medium: fresh comparison page naming three rivals and no Lattice. Judgment |

Undated items (labelled, not in the window by evidence):
| Rival | What | URL | Note |
|---|---|---|---|
| Flyway | Enterprise overview page ("Move fast. Govern at scale.", 60+ databases, rollback scripts) | https://www.red-gate.com/products/flyway/editions | undated page |
| Liquibase | Secure plans and pricing (Starter, Team, Business, Enterprise; get-a-quote, each plan requires a Professional Services package) | https://www.liquibase.com/pricing | undated page; no price numbers shown |
| Atlas | Pricing: Pro (Team) shows 9 USD per developer per month plus usage-based pricing | https://atlasgo.io/pricing | undated page; cannot tell whether it changed in the window |
| Alembic | Changelog entry 1.21.0 says "no release date" (unreleased) and lists a new `alembic.dialects` entry point group | https://alembic.sqlalchemy.org/en/latest/changelog.html | undated, unreleased |

## No change found (pages checked)
- Atlas releases: https://github.com/ariga/atlas/releases - latest v1.4.0 (2026-11-17), before the window; v1.4 blog post https://atlasgo.io/blog/2026/11/17/atlas-v1-4 also 2026-11-17.
- Liquibase releases: https://github.com/liquibase/liquibase/releases - latest stable v5.0.5 (2026-12-09), before the window. The nightly build dated 2026-12-28 was skipped (not a release).
- Alembic: https://github.com/sqlalchemy/alembic/releases - latest 1.20.1 (2026-10-21/22), before the window; https://alembic.sqlalchemy.org/en/latest/changelog.html shows no dated entry in the window. No Alembic blog or pricing page exists; nothing to check there.
- Flyway 13.14.0 (2026-12-10) and 13.13.0 (2026-11-19) are before the window.
- Community buzz: not searched (no forum or social pages opened); no claim made.
- Also outside the window: https://techtalks.community/blogs/postgresql-schema-management-tools-guide (2026-12-03).

## Pages not opened
- https://www.red-gate.com/hub/product-learning/flyway/ (Flyway blog hub) failed to load, so Flyway blog posts in the window are not verified.
- Liquibase individual posts of 15, 23 and 24 Dec (index only).
- Atlas 17 Dec post (index only).

## Answer movement (correlation only)
tracking-history.csv (fictional) ends at week_start 2026-12-14, so there is no data after the 16 Dec Flyway release: "no data after this item". Earlier, Atlas became top competitor on Perplexity from 2026-12-07; that predates every item in the window, so nothing in this digest relates to it.

## Responses (max 3; owners and dates left for the team)
1. Before the 1.0 launch, prepare a factual positioning note on Lattice's lock-risk and duration estimates versus Flyway's Preview `check -risk`, quoting the Flyway release notes URL. Owner: TBD. Due: TBD.
2. Add Encore's updated comparison page (and the other Rival-only pages from source overlap) to the outreach list, since it was refreshed on 2026-12-22. Owner: TBD. Due: TBD.
3. Rerun the P1 to P3 prompts after 2027-01-05 to see whether Flyway 13.15 or the Liquibase and Atlas posts change what engines say; log it as observation, not cause. Owner: TBD. Due: TBD.

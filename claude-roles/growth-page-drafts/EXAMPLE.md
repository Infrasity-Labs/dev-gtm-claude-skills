# Example run: Page Drafts

A recorded run of `/growth-page-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the landing page for people who search 'database migration tool' and 'flyway alternative'. One page, ready for design and engineering handoff.

## The result

# Landing page draft: Lattice for engineers comparing migration tools (FICTIONAL product), date 2026-12-29

Lattice is a fictional product. Facts about it come from `product-brief.md` and `signup-flow.md`. Facts about other tools come only from pages opened on 2026-12-29.

## Page job
- Audience: backend engineers and platform leads evaluating migration tools after searching "database migration tool" or "flyway alternative".
- Intent (one sentence): "I want a migration tool that tells me what a change will do to production before I run it."
- Single conversion: install the open source CLI and plan a first migration.
- Match line to the ad: ad H3 "See Lock Risk Before You Ship" leads to this page's H1 about the shadow copy.

## Competitor page notes (pages opened)
| Page | Structure and promise | CTAs | Gap |
|---|---|---|---|
| https://atlasgo.io/ | H1 "The safest way to change a database." Sections: a 7 step change loop with an agent, "Schema as Code", supported databases, "Security as Code". Says Atlas "plans and tests every change and flags data loss, locks, and breaking changes". | "Get started", "Book a demo" | Strong on safety and lint; positioned around schema as code and agents |
| https://www.red-gate.com/products/flyway/ | H1 "Move fast. Govern at scale." "The control layer for every database change". Sections: why now, advantage, business case, evidence. Claims 60+ databases. | "Get in touch", "Discover how it works" | Enterprise governance story; contact led |
| https://www.liquibase.com/ | H1 "Govern Every Database Change. Human or AI." Three pillars: automation, governance, intelligence; "70+ databases". | "Get a demo" | Governance led; demo led |
| https://alembic.sqlalchemy.org/en/latest/tutorial.html | Documentation tutorial: migration environment, `alembic init`, ini file. | none | Not a landing page; shows Python-first workflow |

Angle not taken (visible text only): a hands-on, install-first page whose central promise is the pre-apply dry run on a shadow copy. The three landing pages lead with governance, safety as a slogan or schema as code, and two of them with a demo or contact CTA. Not verified: whether any of them offers a shadow copy dry run deeper in their sites.

## Headline options
- H1 (chosen): "Run every migration on a shadow copy before it touches production" (11 words)
- Subhead: "Lattice plans each migration, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail."
- Alternates for testing: (1) "See the lock risk of a migration before you apply it" (2) "Open source migrations with a dry run built in" (3) "Plan, shadow run, apply: migrations without surprises"

## Full copy by section
**Hero.** Headline and subhead above. Primary CTA button: "Install the CLI". Under it, the install command block (see below) and a line: "Open source core, Apache-2.0. PostgreSQL and MySQL." Visible artefact: a terminal capture of a shadow run report showing lock risk and estimated duration (screenshot to be produced from the real tool; none exists in the sample).

**The problem.** "A migration that looks fine in review can still take a lock on a busy table, or fail halfway. You find out in production." (Reader's words, to be checked in interviews or community threads; not verified here.)

**How it works in 3 steps.**
1. Plan: Lattice reads your migration and plans it. Command: `lattice plan <migration>` (placeholder: confirm exact command names with engineering).
2. Shadow run: it runs the migration on a shadow copy and reports lock risk and estimated duration. Command: placeholder `lattice shadow-run` (confirm).
3. Apply: it applies the migration and rolls back automatically if checks fail. Command: placeholder `lattice apply` (confirm).
The brief gives the flow (plan, run in a shadow copy, show lock risk and duration, apply with automatic rollback) but no command names or flags; these three are placeholders, not facts.

**Install.** Three methods exist: brew, curl and go install (signup-flow.md). Show them as three tabs with copy buttons (the current docs page has none), commands to be filled from the real docs.

**Proof.** Blocks from `growth-proof-blocks`: (1) metric strip: 1,900 GitHub stars and 11 design partners, labelled "sample numbers, fictional, dated 2026-12-29"; (2) trust row: Apache-2.0 licence, PostgreSQL and MySQL supported, SQLite beta. No quotes, logos or customers are used; they are proof gaps (see below).

**Comparison with what you may be evaluating.** Only claims backed by opened pages:
| | Lattice (brief) | Atlas (atlasgo.io) | Flyway (red-gate.com) | Liquibase (liquibase.com) |
|---|---|---|---|---|
| Databases | PostgreSQL, MySQL; SQLite beta | PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse and others (page lists many) | "60+" per the page | "70+" per the page |
| Front-page promise | Dry run on a shadow copy before apply | "The safest way to change a database" | "Move fast. Govern at scale." | "Govern Every Database Change. Human or AI." |
| Main CTA | Install the CLI | Get started / Book a demo | Get in touch | Get a demo |

Honest note on the page: "If you need a database outside PostgreSQL and MySQL, the tools above list broader support today." Other feature comparisons are not made because they were not verified.

**Objections and FAQ.**
- Security: "Where does the shadow copy run and what data does it touch?" Answer to be confirmed with engineering (not in the brief); link to a security page. SSO is available on the custom plan only; audit log and approvals are in Lattice Cloud.
- Lock-in: "The core is open source under Apache-2.0 and a single Go binary." Whether migrations stay as plain SQL files is not stated in the brief: confirm before claiming.
- Data: same confirmation as security.
- Pricing: "The open source core is free. Lattice Cloud (hosted dashboards, approvals, audit log) is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD."
- Supported databases: PostgreSQL and MySQL; SQLite is in beta.

**Closing CTA.** "Install the CLI and plan your first migration." Repeats the single action. (Do not promise a time: users report about 25 minutes to a first successful run today.)

## Proof placeholders (gaps)
- A design partner quote with permission: gap. A before and after from a design partner with permission: gap. A reproducible benchmark of lock detection with method: gap. A security page or audit: gap. Logos: none, gap.

## Handoff spec
- Slug: /migration-tool. Title tag (50 characters): "Database migration tool with shadow runs | Lattice". Meta description (143 characters): "Plan a PostgreSQL or MySQL migration, see its lock risk and estimated duration, then apply it with automatic rollback. Open source, Apache-2.0." One h1 only (the headline).
- Form: none on the page (install conversion). Optional secondary link to the Cloud pilot is excluded to keep a single CTA.
- UTM capture: store utm_source, utm_medium, utm_campaign, utm_content, utm_term in a first-party cookie on landing; attach to signup_completed.
- Analytics events: page_viewed (with utm), cta_click (cta_id: hero_install, install_tab_copy, closing_install), install_command_copied, form_submit not applicable. Note the audit: docs page_view carries no utm today.

## Claim trace table
| Claim on page | Source |
|---|---|
| Plans migration, shadow copy run, lock risk, estimated duration, automatic rollback | product-brief.md |
| Apache-2.0 core, Go single binary | product brief |
| PostgreSQL and MySQL supported, SQLite beta | product brief |
| Cloud 40 USD per seat per month, 3 month pilot 600 USD | product brief |
| SSO on custom plan only | signup-flow.md |
| Install methods brew, curl, go install | signup-flow.md |
| 1,900 stars, 11 design partners | product brief (sample numbers) |
| Atlas "The safest way to change a database." and CTAs | https://atlasgo.io/ |
| Flyway "Move fast. Govern at scale." and "60+" | https://www.red-gate.com/products/flyway/ |
| Liquibase "Govern Every Database Change. Human or AI." and "70+" | https://www.liquibase.com/ |
| Lattice command names | placeholder, not verified |
| Where shadow copy data runs, plain SQL migrations | not verified, to confirm |

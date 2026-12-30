# Example run: Pitch Writer

A recorded run of `/ai-search-pitch-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft the pitch to the author of the Toolradar 'best database migration tools' guide. Lattice 1.0 is coming in six weeks.

## The result

# TEST DRAFT, NOT TO BE SENT. The product (Lattice) is FICTIONAL (product-brief.md). The list, author and policies below are real pages opened on 2026-12-29; the sender "Founder" is a placeholder, and the repo and site URLs in the brief do not exist.

# Pitch: Toolradar "11 Best Database Migration Tools (2026)"

## Fit verdict (first)
Conditional fit. Lattice is a schema-change CLI (PostgreSQL and MySQL), the same job as entries #5 to #11 (Flyway, Liquibase, Atlas, Prisma Migrate, Bytebase, golang-migrate, Alembic). Three honest cautions: (1) the guide is mostly framed around moving databases to the cloud (#1 to #4 are DMS-style services), so schema tools are the secondary half; (2) Lattice is seed stage with 1,900 GitHub stars (brief numbers, sample), far smaller than the listed tools, and 1.0 ships in six weeks, so waiting for 1.0 and a public changelog is reasonable; (3) Toolradar sells paid placements ("List positions can be bought; scores never are", https://toolradar.com/how-we-make-money) and its corrections page says it takes no ranking requests (https://toolradar.com/corrections). So this is an editorial suggestion only; a paid placement would be a separate, labelled decision for the team.

## Target facts (all opened)
- List: https://toolradar.com/blog/best-database-migration-tools - updated Nov 18, 2026; prices "read on each vendor's own page on 2026-11-18"; Toolradar Score section at the end.
- Format per entry: one paragraph with a linked pricing source, plus a "Limit:" line on several entries (for example Atlas "Free-tier limit", golang-migrate "No GUI, drift detection or team features").
- Author: Louis Corneloup, founder of Toolradar and Dupple, https://toolradar.com/authors/louis-corneloup ; he signs guides and blog posts; contact for "corrections and editorial questions" is the toolradar@dupple.com address on that page. Recent piece seen: "Best Code Review Tools" guide, reviewed Dec 27, 2026 (listed on the author page).
- Policies: https://toolradar.com/editorial-policy ; https://toolradar.com/how-we-make-money ; https://toolradar.com/corrections

## Subject lines (3 options)
1. Suggestion for your database migration tools guide: Lattice (open source, shadow-copy dry run)
2. Possible addition to "11 Best Database Migration Tools": Lattice, disclosure inside
3. Lattice for your schema migration entries (#5 to #11), free access offered

## Email (133 words including greeting and sign-off)
Hi Louis,

I read your "11 Best Database Migration Tools (2026)" guide, updated Nov 18. Entries such as Atlas and golang-migrate give licence, price and a plain "Limit:" line, which made them easy to compare. I did not see a shadow-copy dry run mentioned in any entry.

I work on Lattice, an open-source Go CLI for PostgreSQL and MySQL migrations. Facts you can check: Apache-2.0 core on GitHub; it plans a migration, runs it in a shadow copy, reports lock risk and estimated duration, and rolls back automatically on failed checks; hosted Lattice Cloud is 40 USD per seat per month.

If it fits your criteria I can give you a free Cloud account and answer questions. If not, no reply is needed. I am not asking for paid placement.

Thanks,
Founder, Lattice

## Entry draft (61 words, matches the paragraph plus "Limit:" format)
Lattice is an open-source Go command line tool for PostgreSQL and MySQL migrations. It plans a migration, runs it in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail. The core is Apache-2.0; Lattice Cloud (dashboards, approvals, audit log) costs 40 USD per seat per month. Limit: SQLite support is in beta.
Pricing source to cite in the entry: the Lattice pricing page (the brief lists the site as lattice-sample.example, fictional).

## Short variant for a contact form or social message (53 words)
Hi Louis, I work on Lattice, an open-source Go migration CLI that dry-runs changes in a shadow copy before applying them. I read your database migration tools guide and think it could suit entries #5 to #11. Happy to give free access. No paid placement requested; no reply needed if it doesn't fit.

## Pre-send checklist
- [ ] Replace "Founder" with the real sender name and role.
- [ ] Replace the fictional repo and docs URLs with real, live ones; confirm the 40 USD price is on a public page.
- [ ] Wait for the 1.0 release and its changelog, or send now only if the team accepts being early.
- [ ] Re-open the list the day you send; confirm it was not updated and Lattice is not already on it.
- [ ] No flattery, no link request, no attachments, no payment mentioned in return for inclusion: checked.
- [ ] Decide separately whether to ask about the paid placement route; if yes it must be labelled sponsored in all reports.

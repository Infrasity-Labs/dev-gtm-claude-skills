# Example run: Placement Tracker

A recorded run of `/ai-search-placement-tracker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build the placement tracker for our listicle outreach. Which lists are we on, which are due for action, and does anything contradict our brief?

## The result

# Placement tracker, 2026-12-29 (sample run)
Based on a FICTIONAL outreach log and FICTIONAL sample answers; the real list pages were opened live. Lattice is fictional.

## Tracker
Statuses used: Not pitched, Pitched, Nudged, Replied, Declined, Added, Added with errors, Removed.

| List | URL | Author | Route | Pitched | Status | Live check | Position | Accuracy | AI evidence |
|---|---|---|---|---|---|---|---|---|---|
| Toolradar 11 Best Database Migration Tools | https://toolradar.com/blog/best-database-migration-tools | Louis Corneloup | editorial email on author page | 2026-12-17 (log) | Nudged | 2026-12-29: page opened, Updated Nov 18, 2026, Lattice not on the page | none | n/a, not listed | not checked against engines; not seen in sample log |
| TechTalks.community PostgreSQL Schema Migration Tools | https://techtalks.community/blogs/postgresql-schema-management-tools-guide | Rahul Gupta | author LinkedIn | - | Not pitched | not required | - | - | not seen in sample log |
| OLake 7 Database Schema Migration Tools | https://olake.io/blog/database-schema-migration-tools/ | Anshika | https://olake.io/contact/ | - | Not pitched | not required | - | - | not seen in sample log |
| Farasat Ali Database Migration Tools Compared | https://www.farasat.me/blog/database-migration-tools | Farasat Ali | hello@farasat.me | - | Not pitched | not required | - | - | not seen in sample log |
| Dupple Best Database Migration Tools | https://dupple.com/learn/best-database-migration-tools | none stated | no route found | - | Not pitched | not required | - | - | not seen in sample log |
| Adziq Best Database Migration Tools | https://adziq.com/blog/best-database-migration-tools | Adziq editorial team | no route found | - | Not pitched | not required | - | - | not seen in sample log |
| DevToolLab Best Database Migration Tools | https://devtoollab.com/blog/best-database-migration-tools | DevToolLab Team | no route found | - | Not pitched | not required | - | - | not seen in sample log |
| Ship & Polish Database Migration Tools | https://shipandpolish.com/guides/database-migration-tools | Ship & Polish editors | no route found | - | Not pitched | not required | - | - | not seen in sample log |
| Lilach Bullock Best Database Migration Tools | https://www.lilachbullock.com/best-database-migration-tools/ | Lilach Bullock | paid partnership page only | - | Not pitched | not required | - | - | not seen in sample log |
| Specifiction Best Database Migration Tools | https://specifiction.org/best-database-migration-tools | Specifiction team | sponsored place only | - | Not pitched | not required | - | - | not seen in sample log |
| DevTools Weekly (SAMPLE) best-migration-tools | https://devtoolsweekly.example/best-migration-tools | unknown | email | 2026-12-05 (log) | Pitched (log says Added, NOT verified) | 2026-12-29: live check failed (domain does not resolve, ENOTFOUND, fictional domain) | unknown | see Discrepancies, from supplied capture | Sample answers-log (FICTIONAL, captured 2026-12-14): URL cited in P1 by ChatGPT and by Perplexity; Perplexity P1 named Lattice third. Mention log only; no proof the placement caused it |

## Funnel counts
- Lists targeted: 11
- Pitched: 2 (Toolradar, DevTools Weekly sample)
- Replied: 0
- Added (verified live): 0 (1 claimed in the log, not verifiable)
- Cited by AI (log evidence, sample): 1 (the sample list; the other 10 not seen in the sample log)
- Conversion: targeted to pitched 2/11 (18%, base 11, which meets the minimum of 10). Later stages have a base of 2, so no rates are computed; counts only.

## Actions due
1. Toolradar: first nudge due now (12 days since 2026-12-17; window 7 to 10 days). Draft is in the follow-up test output. Second nudge no earlier than 2027-01-12 and only with news.
2. DevTools Weekly (sample): log claims Added but the page cannot be opened. Ask the team for a screenshot or a working URL before changing the status to Added. If the real page is lost, record it Removed only after a live open shows the entry is gone.
3. Lilach Bullock and Specifiction: paid routes. Record a go or no-go decision; no silent purchase; any placement bought must be labelled sponsored.
4. Pitch the 6 not-pitched lists with an editorial route after Lattice 1.0 (real-world suggestion; not required by the skill).

## Discrepancies (from supplied capture, not live)
Team-pasted entry text (FICTIONAL): "Lattice - free, MySQL only, 50 USD per seat per month". Compare with the brief (product-brief.md):
| Field | Capture | Brief | Correction to request |
|---|---|---|---|
| Databases | MySQL only | PostgreSQL and MySQL (SQLite beta) | Add PostgreSQL; mention SQLite beta |
| Price | 50 USD per seat per month | 40 USD per seat per month (Lattice Cloud); pilot 600 USD flat for 3 months | Change to 40 USD |
| Licence | "free" | Apache-2.0 open source core, paid Cloud | Say open source (Apache-2.0) with a paid hosted tier |

A correction request needs the exact line on the live page; this one must wait until the page is reachable.

# Example run: Buyer Profile

A recorded run of `/gtm-buyer-profile` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm Maya, founder of Lattice. We have 1,900 stars, 310 signups a month, but only 6 paying teams. I keep taking calls with anyone who signs up. Who should I sell to first? Define our ICP and tell me who to ignore for the next 90 days.

## The result

# Buyer profile: Lattice (would be saved as `icp/buyer-profile-2026-12-29.md`)

Tags: [evidence] = from a named account or opened URL, [hunch] = seen in fewer than 2 accounts, [assumed] = no data. All Lattice numbers are "based on sample data" (FICTIONAL: product-brief.md, customer-list.md, lead-export.md, sales-call-transcript.md). Competitor and market facts come only from the public pages listed under Sources.

## Summary
1. Attack first: Postgres-first backend teams of roughly 75 to 150 engineers with a named head of platform and a schema-change incident in the last 90 days. [evidence: Northwind Freight, Lumen Robotics, Birchfield Health, all PostgreSQL, 75 to 140 engineers]
2. Ignore for 90 days: companies with 250+ engineers or Oracle, plus anything under 20 engineers. No sample account in either group has paid, and the brief lists Oracle as unsupported. [hunch for size, evidence for Oracle]
3. Biggest gap: no sample records time to first value per account, and the trigger, champion and signer are known for only 1 of the 6 paying teams (Northwind).

## Evidence table (sample data)
Best = highest usage and engagement. Worst = lowest usage, stalled or lost. "unknown" means the sample files do not say.

| Account | Group | Eng. headcount | Stack | Champion | Signer | Trigger event | Time to first value | Source |
|---|---|---|---|---|---|---|---|---|
| Northwind Freight | best (5,5,4,4 WAU, 62 runs, engaged) | 140 | PostgreSQL, Flyway today | Head of Platform | Head of Platform for pilot (600 USD is under their card limit); VP Engineering for anything over 10k a year | Index build held a lock for 11 minutes six weeks before the call; CTO said one more checkout incident means a platform freeze | unknown (signup 2026-11-02, activated) | lead-export, customer-list, call transcript |
| Lumen Robotics | best (7,8,8,8 WAU, 140 runs, engaged) | 75 | PostgreSQL | unknown | unknown (asked about SSO) | unknown | unknown (activated, 4 teammates invited) | lead-export, customer-list |
| Harbor Digital | best (9,9,10,9 WAU, 210 runs, engaged) | unknown | unknown | unknown | unknown (wants audit log export) | unknown | unknown | customer-list |
| Birchfield Health | worst among paying (3,3,2,1 WAU, 18 runs, quiet) | 85 | PostgreSQL | engineer who changed teams | no exec contact | unknown | unknown (activated, 2 invited) | lead-export, customer-list |
| Kite Mobility | worst (2,2,1,0 WAU, 4 runs, at risk) | 38 | PostgreSQL | unknown | unknown | usage fell after a reorganisation | unknown | lead-export, customer-list |
| Quill Analytics | stalled | 210 | PostgreSQL | unknown | unknown | unknown | unknown (activated, 5 invited, read pricing, still stalled; reason not recorded) | lead-export |
| Tallow Games / Ash Valley Co-op | lost, too small | 12 / 9 | MySQL | none | none | none | never activated | lead-export |
| Oakridge Logistics | lost, unsupported database | 45 | Oracle | none | none | none | never activated | lead-export |

Data conflict, not reconciled: lead-export lists Lumen Robotics (signup 2026-11-20), Kite Mobility (2026-11-15) and Pinecrest EdTech (2026-11-16) as "open", but customer-list shows them as paying with contract starts of 2026-08-01, 2026-09-10 and 2026-11-01. Either the export is a second signup or one source is wrong. Pinecrest (22 engineers, MySQL, 3 seats, neutral, pilot goal not measured) is kept out of the best and worst groups for that reason.

## ICP

### Firmographics
- Engineering headcount 75 to 150. [evidence: Northwind 140, Lumen 75, Birchfield 85; 3 of 3 PostgreSQL accounts that won or are engaged sit in this band] The brief states 20 to 300 [assumed from brief, not tested]. Weak accounts sit outside the band: Kite 38, Pinecrest 22.
- Primary database PostgreSQL. [evidence: 3 of the 3 best-known paying accounts with stack data are PostgreSQL: Northwind, Lumen, Birchfield] MySQL is [hunch]: Pinecrest only (neutral) and Fernhill (300 engineers, open, 1 teammate invited).
- Teammates invited at signup. Engaged accounts invited 3 and 4 (Northwind, Lumen); the weak paying accounts invited 2 (Birchfield, Kite). [evidence, 2 vs 2 accounts, small sample]
- Ran a real migration before sales contact. [evidence: both won leads, Northwind and Birchfield, were activated; 0 of the 7 non-activated signups in the export won]
- Industry: no pattern visible. Freight (Northwind), health (Birchfield), robotics (Lumen) and mobility (Kite) are all paying teams, so do not use industry as a filter yet. [hunch, industry inferred from company names in the sample files]

### Technographics
- Runs Flyway SQL scripts with human review and a fixed release window (Northwind). [hunch, 1 account] The public pages below show homegrown or script-based migration setups at EliseAI, Health in Tech, Wenrix (go-migrate plus custom CI) and Deriv, so script-plus-review is common in public numbers. [evidence, URLs in Sources]
- Already evaluated Atlas and rejected it because "the team did not want another schema language" (Northwind). [hunch, 1 account]
- CI on GitHub Actions or Kubernetes deploys appear in the public pages (EliseAI, Deriv, Wenrix). [evidence, URLs]

### Triggers (observable)
1. A production incident traced to a schema change in the last 90 days. [evidence: Northwind 11-minute lock; public: Health in Tech 20-minute outage, Yad2 locks causing production issues]
2. A schema-change bottleneck as engineers are added: changes routed through 1 to 4 people. [evidence public: EliseAI had 4 admins for about 50 databases; Deriv had one DBA or lead engineer as a bottleneck; Yad2 restricted DDL to one DBA]
3. A compliance or audit requirement that needs a change record. [evidence: Harbor Digital asked for audit log export (customer-list); public: Deriv names SOC 2, HIPAA and PCI audit trails, Health in Tech uses Atlas Cloud as its audit record]
4. An explicit executive consequence, such as a platform freeze threat. [hunch, Northwind only]

### Buying group
- Champion: Head of Platform or backend lead. [evidence: Northwind; Sam Lee, backend lead, joined the call at minute 12]
- Economic buyer: VP Engineering for spend over 10k a year; the Head of Platform can approve under that on a team card. [evidence: Northwind only, treat as hunch for other accounts]. Arithmetic on sample pricing [evidence: product-brief.md]: 40 USD x 12 = 480 USD per seat per year, so about 21 seats or more crosses a 10k limit; the 600 USD pilot does not.
- Blocker: Security reviewer for anything that touches the production database. [evidence: Northwind needs a one page security note before its Thursday agenda]
- Not buyers: lone developers with no team (Solo Dev Studio, 1 engineer, SQLite, "no budget"). [evidence]

## Disqualifiers (do not spend founder time)
1. Primary production database is Oracle, or anything outside PostgreSQL, MySQL and beta SQLite. [evidence: Oakridge lost for unsupported database; Copperline Bank (400 engineers, Oracle) has not activated; brief lists supported engines]
2. Fewer than 20 engineers and no named platform or infrastructure owner. [evidence: Tallow Games 12 and Ash Valley 9, both lost as too small]
3. Single developer or SQLite-only team with no budget line. [hunch: Solo Dev Studio, 1 account]
4. Signed up but has not run a real migration within 14 days and has not answered two founder emails. [hunch, based on 0 of 7 non-activated wins; the 14 day window is [assumed]]
5. Over 250 engineers where a security and procurement review must finish before any pilot. [hunch: Fernhill 300, Zenith 900, Copperline 400 and Harbor Insurance 250 are all open and none paid; the cause is not in the data]

## First segment and ignored segment
- Attack first: PostgreSQL backend teams of 75 to 150 engineers, a named head of platform, a lock or schema incident in the last 90 days, and at least 3 teammates invited. Why: it describes Northwind, Lumen and (partly) Birchfield, and it fits the 600 USD pilot that the platform head can approve alone. [evidence: 3 accounts; 2 of 3 are engaged]
- Ignore for 90 days: enterprises with 250+ engineers. Why: no sample win, 4 open accounts, and likely security plus procurement time. [hunch] Also ignore under 20 engineers (disqualifier 2).

## Open questions (answer within 2 weeks)
1. Why did Quill Analytics (210 engineers, activated, 5 invited, read pricing) stall? Answer: one 20 minute call with the champion; record the reason in the lead export.
2. Does inviting 3 or more teammates predict a paying team? Answer: pull invite counts for all 310 monthly signups against the 42 activated and the 6 paying and compare rates.
3. What was the trigger at Lumen Robotics and Harbor Digital, the two other engaged accounts? Answer: two customer calls asking "what happened before you signed up".
4. Is the 10k a year approval limit typical, or specific to Northwind? Answer: ask the approval question on the next 5 discovery calls and log the amount.
5. Which source is right for the Lumen, Kite and Pinecrest dates? Answer: compare billing records with signup records in one afternoon and fix the export.

## Sources
Samples (FICTIONAL): product-brief.md, customer-list.md, lead-export.md, sales-call-transcript.md.
Public pages opened (all vendor-published case studies, so marketing, and each covers a company that has already adopted a competing tool):
- https://atlasgo.io/blog/2026/06/25/case-study-eliseai : fifty or so vertically sharded databases, four people with admin-level schema access, 50 to 60 engineers now contribute schema changes, quote "We haven't had any database locking or migration issues since we've rolled out Atlas." Total company headcount: not verified.
- https://atlasgo.io/blog/2025/09/08/case-study-yad2 : developers with DDL rights "introduce locks on the database, causing production issues"; DDL then restricted to one DBA, which became a bottleneck.
- https://atlasgo.io/blog/2026/08/11/case-study-health-in-tech : manual migrations, a rollback caused "a full 20-minute outage"; VP of IT Operations led the search.
- https://atlasgo.io/blog/2026/06/16/case-study-wenrix : multiple PostgreSQL databases, Kubernetes, 2 to 3 deploys a day, previously go-migrate with custom CI scripts.
- https://atlasgo.io/blog/2026/09/30/case-study-deriv : PostgreSQL, SOC 2, HIPAA and PCI audit trails, a single DBA or lead engineer as bottleneck, linting caught a foreign key that could have locked a live table.
Not verified: engineering headcounts of the public companies other than EliseAI's 50 to 60 contributors, and whether their buying groups match Northwind's.

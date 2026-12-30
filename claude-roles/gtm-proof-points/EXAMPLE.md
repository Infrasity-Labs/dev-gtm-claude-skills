# Example run: Proof Points

A recorded run of `/gtm-proof-points` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Buyers keep asking why they should trust Lattice and I answer with claims. Northwind wants a security note. Our seed deck says things like 'only one with shadow run' and '40 percent month over month growth'. What proof can we actually use on the homepage and in sales calls today, with what exact wording, and what should we build in the next 30 days?

## The result

# Proof points: Lattice (positioning/proof-points-2026-12-29.md)

Based on sample data (Lattice and every customer are fictional). The repo URL in the brief, `github.com/lattice-sample/lattice`, does not exist, so no public asset could be opened and confirmed. Where the sample has no as-of date, the wording below uses `[date of export]`, which the founder must fill before use. Today's date is not assumed to be the date of any number.

Levels: A verifiable by a third party. B verifiable with data you can share. C a quote or claim by us or a customer. D a claim without support. Only A and B can headline.

## 1. Buyer objections (as questions)

| # | Question the buyer asks | Where it comes from | Claims the product makes in answer |
|---|---|---|---|
| O1 | Is it safe? Will it hurt production or leave me stuck mid-migration? | Default objection; Northwind call ("one more checkout incident and I own a platform freeze", sample) | Shadow copy run, lock risk and duration estimate, automatic rollback if checks fail |
| O2 | Does it work with my stack? | Default objection; lead export shows 2 of 15 leads on Oracle (1 lost "unsupported database", 1 open) | PostgreSQL and MySQL supported, SQLite beta, single Go binary |
| O3 | Will it be maintained? | Default objection; 3-person seed company | Open source Apache-2.0 core, 1,900 stars, 14 blog posts, a docs site |
| O4 | Will my security team approve something that touches the production database? | Northwind call: "Security has to review anything that touches the production database"; wants a one page security note by Friday | None written yet |

## 2. Asset inventory

Date column: the sample does not date most numbers. "Undated" means the figure must be re-pulled and dated before any public use.

| Asset | Level | Source | Date | Approved wording (number, date, caveat) |
|---|---|---|---|---|
| GitHub stars: 1,900 | C now, A once the repo page is opened | Product brief (sample). Repo URL is fictional, could not be opened | Undated | After opening the repo page: "1,900 GitHub stars as of [date of count]". Caveat: recount on the day it is published, never round up. Not for headline use until confirmed. |
| Apache-2.0 licence on the core | C now, A once the LICENSE file is opened | Product brief. Repo not openable | Undated | After confirmation: "Open source core under Apache-2.0 (link to LICENSE file, checked [date])". Caveat: Lattice Cloud (hosted dashboards, approvals, audit log) is paid and not covered by that licence. |
| Supports PostgreSQL and MySQL, SQLite in beta, one Go binary | B | Product brief; verifiable by installing and running. Docs not available to open | Undated | "Supports PostgreSQL and MySQL; SQLite is in beta (as of [date of release checked])." Caveat: no version matrix exists yet (see gaps). Do not write "supports SQLite" without "beta". |
| 6 paying teams | B (needs reconciling) | `customer-list.md` has exactly 6 rows | Undated; contracts started 2026-07-05 to 2026-11-20; all contract end dates fall after 2026-12-29, earliest 2027-01-15 | "6 teams pay for Lattice Cloud, 3 of them on 3-month paid pilots, as of [date of export]." Caveats: 3 of the 6 rows are pilots (Northwind, Birchfield, Pinecrest). 4 of the 6 have contract start dates earlier than their signup date in `lead-export.md` (Birchfield, Lumen, Kite, Pinecrest) and 3 of those (Lumen, Kite, Pinecrest) are marked "open" there, not won. Reconcile before publishing. Stale warning: the Birchfield pilot ends 2027-01-15 and its usage is falling (3,3,2,1), so "6" may become 5 within weeks. |
| 459 migration runs in the last 30 days across the 6 paying teams | B (definition needed) | Sum of the "runs last 30 days" column: 62 + 18 + 140 + 4 + 210 + 25 = 459 | "Last 30 days" relative to an unrecorded export date | "Paying teams ran 459 migrations in the 30 days to [date of export]." Caveat: confirm what counts as a run (real apply, or shadow runs too) and that it includes pilots. Internal use until defined. |
| Usage trend, weekly active users over 4 weeks | B, internal only | `customer-list.md`. Column order not stated; read oldest to newest because Kite is described as "usage dropping" with 2,2,1,0 | Undated | Not for headline. Mixed: Lumen 7,8,8,8 and Harbor 9,9,10,9 are steady; Kite 2,2,1,0 and Birchfield 3,3,2,1 are falling. Any retention claim would be false. |
| Funnel: 5,200 docs visits, 310 signups, 42 activated, 6 paying per month | B, internal only | Product brief, "sample monthly numbers (sample)" | One month, unlabelled | Not proof. Derived rates: 310 / 5,200 is 6.0 percent, 42 / 310 is 13.5 percent, 6 / 42 is 14.3 percent. Useful for planning, weak for credibility. |
| 11 design partners | C | Product brief. No list, agreements or permissions provided | Undated | Do not use as a headline. If the founder produces a signed list and permissions: "11 teams are design partners (as of [date])". |
| Quote: "the reviewer could not see the lock risk from the SQL" | C | Call transcript, Dev Rao, Northwind Freight (sample). It describes the problem, not Lattice's result | Call date not recorded | Cannot be used: no recorded permission, and he is a prospect, not a reference. If permission is obtained: use it as a problem quote, attributed only as agreed. |
| Northwind incident (lock held 11 minutes, checkout degraded) | C | Same call | Call date not recorded | Private customer detail. Never publish. Use only as an anonymous example in the founder's own notes. |
| Quickstart takes 25 minutes to first successful run | C (user reports) | Product brief | Undated | A weakness, not proof. Do not claim a fast start. See gaps. |
| Seed deck: 40 percent month over month growth | D | `deck-outline.md`. The brief gives one month of numbers, so no growth rate can be computed | Undated (deck file carries no date) | Do not claim. |
| Seed deck: 50 billion dollar market | D | `deck-outline.md`, no source | Undated | Do not claim. |
| Seed deck: "the only one with shadow run" | D | `deck-outline.md`. Not verified. Atlas docs say its linting needs a "dev database" (https://atlasgo.io/versioned/lint, opened). A third-party article describes Eugene running a migration on a temporary Postgres to observe locks (https://dev.to/mickelsamuel/atlas-paywalled-their-migration-linter-here-are-your-free-alternatives-4god, opened, not verified at the tool's own repo) | Undated | Do not claim "only". |
| Seed deck: "Flyway and Liquibase are old and slow" | D | `deck-outline.md`. No benchmark. Flyway is shipping releases (13.15.0 on 2026-12-16 per https://www.red-gate.com/products/flyway/community/, opened) | Undated | Do not claim. |
| Seed deck: "3 founders, ex big tech" | D | `deck-outline.md`. No employers or permission | Undated | Do not claim. |
| Homepage: "Trusted by leading engineering teams" | D | `current-homepage.md`: no logos, numbers or quotes behind it | Undated | Remove. |

How competitors present proof, from pages opened 2026-12-29: Liquibase headlines "120x Faster deployments, 95% Reduction in risk, 100% Audit-readiness" under "Proven Outcomes" with no source on the page (https://www.liquibase.com/). Atlas shows a logo row ("Trusted by leading companies") and named testimonials with a job title and company on its pricing page (https://atlasgo.io/pricing). Lattice should not copy unsourced percentages.

## 3. Proof by objection matrix

Cells show the asset and its level. "GAP" means no usable proof today.

| Objection | Strongest usable proof today | Weak or unusable | Gap |
|---|---|---|---|
| O1 Safe | 459 runs by paying teams (B, after the run definition is confirmed), 6 paying teams (B) | Quote about lock risk (C, no permission) | **GAP:** no failure or rollback counts, no reproducible demonstration that the lock-risk report matches real lock time, no independent check |
| O2 Stack | PostgreSQL, MySQL, SQLite beta (B) | none | **GAP:** no version matrix, no statement on Oracle or SQL Server, unknown whether existing Flyway files can be imported |
| O3 Maintained | Apache-2.0 and 1,900 stars (C until the repo is opened, then A) | 14 blog posts (activity, not proof); unmaintained examples repo is a negative signal on the public repo | **GAP:** no release cadence or last-commit evidence, no public roadmap |
| O4 Security review | none | none | **GAP:** no security note, no data-flow description of what Lattice reads and writes on the production database, no audit or certification |

All four objections have at least one gap. Only O1 and O2 have any B-level proof.

## 4. Gap plan (30 days)

Effort is an estimate for one engineer or the founder. Owners are roles, because the sample names only Maya Ortiz (founder).

| # | Gap | Cheapest proof to create | Owner | Effort | Level it creates |
|---|---|---|---|---|---|
| G1 | Public repo facts unconfirmed | Open the repo, record stars, licence file link, last release date and last commit date on the day; add them to the README and docs footer | Engineer | 1 hour | A |
| G2 | No security answer (O4) | One page security note: what Lattice connects to, what the shadow copy contains (schema only or data), what is stored by Lattice Cloud, how credentials are handled, how to run fully offline. Writing it forces the founder to decide the facts; do not state any fact that is not true today | Founder with engineer review | 1 day | B |
| G3 | No evidence the lock-risk report is right (O1) | A published benchmark script anyone can run: a Postgres Docker container, a table of a stated size, a plain `CREATE INDEX` versus `CREATE INDEX CONCURRENTLY`, Lattice's reported risk and duration next to the measured lock time. Publish the raw numbers whatever they are | Engineer | 3 to 5 days | A |
| G4 | No usable customer quote | Ask 3 engaged teams for a quote with written permission: Lumen Robotics, Harbor Digital, Northwind (after the pilot outcome). Do not ask Kite or Birchfield, whose usage is falling. Send a one paragraph request and a permission line | Founder | 2 hours plus a week of waiting | C to B once permission is recorded |
| G5 | No stack evidence (O2) | A compatibility page: supported PostgreSQL and MySQL versions tested in CI, SQLite beta limits, explicit "not supported: Oracle, SQL Server" if true | Engineer | 1 to 2 days | A |
| G6 | Quickstart anecdote of 25 minutes | Time 5 fresh installs on a clean machine, record the real times, fix the slowest step, publish the median | Engineer | 2 days | B |
| G7 | Maintenance signals (O3) | Refresh or archive the examples repo, publish dated release notes and a one page roadmap | Engineer | 1 to 2 days | A |
| G8 | Customer data conflicts | Reconcile `customer-list` and `lead-export`, define "paying team" and "run" in one sentence each | Founder | 2 hours | B |

## 5. Top 3 to build, ranked by deals affected

Counts come from the sample lead export and the call. Items marked [INFERENCE] rely on company names or unrecorded reasons.

1. **G2 security note.** 1 deal explicitly blocked (Northwind, due Friday per the call). [INFERENCE] 4 more leads look regulated or large and have not activated or are still open: Harbor Insurance, Zenith Telecom, Copperline Bank, Marlin Pay. Also unlocks O4 for every future platform-lead call.
2. **G6 first run time, plus fixing it.** 7 of 15 sample signups did not activate (Tallow Games, Marlin Pay, Oakridge Logistics, Harbor Insurance, Zenith Telecom, Copperline Bank, Ash Valley Co-op). The reason is not recorded, so a 25 minute first run is [INFERENCE] as a cause. The measurement tells the founder whether it is.
3. **G3 reproducible benchmark.** It answers O1 for every deal, not one. Count of deals affected cannot be computed from the sample, and no benchmark result exists yet, so the outcome is unknown until it is run.

Runner up: G5 compatibility page, which affects 2 of 15 leads on Oracle (1 lost, 1 open), but only to say "not supported" honestly.

## 6. Do not claim list

- "40 percent month over month growth" (no two months of data).
- "50 billion dollar market" and "every company has this problem" (no source).
- "The only one with shadow run" or any "only" or "first" claim (not verified).
- "Flyway and Liquibase are old and slow" (no benchmark; Flyway is releasing in December 2026 per the page above).
- "Trusted by leading engineering teams" and any customer logo or name, including Northwind Freight, Lumen Robotics, Harbor Digital, Birchfield Health, Kite Mobility, Pinecrest EdTech (no recorded permission).
- "Ex big tech" or any founder employer (no evidence or permission).
- "Prevents outages", "zero lock incidents" or any incident reduction (no incident data; the Northwind pilot has no result yet).
- "Quickstart in minutes" or "fast to adopt" (users report 25 minutes).
- "Enterprise ready", "SOC 2", "secure by design" (no security note, no audit).
- "Supports SQLite" without "beta"; "supports Oracle" or "SQL Server" (not in the brief).
- "11 customers" or "11 design partners" as customers (no list, no permission).
- "6 customers" without "3 are paid pilots".
- Rounded figures: not "nearly 2,000 stars", not "about 460 runs" without the exact count and date.
- Any retention or engagement claim (2 of 6 teams are declining).

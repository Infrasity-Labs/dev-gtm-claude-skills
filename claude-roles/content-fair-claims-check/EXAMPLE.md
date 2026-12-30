# Example run: Fair Claims Check

A recorded run of `/content-fair-claims-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Fact check this Lattice vs Flyway draft before we publish. Is every claim fair? Give me a claim-by-claim verdict with rewrites and tell me whether we can publish.

## The result

# Fair claims check: "Lattice vs Flyway: why teams are switching" (draft dated 2026-12-20)

Checked: 2026-12-29. Draft: `vs-page-draft.md` (FICTIONAL). This is an editorial check, not legal advice. No legal conclusions are drawn. Rule applied: statements must be truthful, substantiated and not misleading. Lattice is a fictional product; "own" claims could only be checked against `product-brief.md`, which is not evidence by itself, so those claims are marked evidence missing.

Verdict key: keep, fix, remove. Evidence status for competitor claims: confirmed, outdated, contradicted, not found.

## Claim table

| # | Claim (sentence from the draft) | Type | Source URL (opened 2026-12-29) and result | Verdict | Rewrite |
|---|---|---|---|---|---|
| 1 | "Flyway has been the default for years, but it is showing its age." | opinion with implied claim | https://www.red-gate.com/products/flyway/community/ says "In continual development since 2010"; https://github.com/flyway/flyway/releases/tag/flyway-13.15.0 shows a release on 16 Dec. No source for "showing its age". Not supported. | fix | "Flyway has been in continual development since 2010 (Redgate, checked 2026-12-29). Here is how Lattice compares." |
| 2 | "Flyway is a paid product, so you pay before you can try it." | verifiable fact | https://www.red-gate.com/products/flyway/community/: "Redgate Flyway Community is free". https://github.com/flyway/flyway: "License: Apache License 2.0". Status: contradicted. | fix | "Flyway has a free Community edition. Undo migrations and dry run scripts are listed for the paid Teams and Enterprise editions (Redgate feature summary, page updated 15 December 2026)." |
| 3 | "Flyway Teams costs 750 USD per user per year." | number | https://www.red-gate.com/products/flyway/features/ says "Get in touch" and offers a 28-day trial; no price. The pricing URL opened returned the Enterprise overview with no list price. Third-party page https://goodlisticle.com/blog/database-schema-management-software says Enterprise is quote-based and Teams is closed to new buyers. Status: not found. | remove | none. Do not state a Flyway price unless a Redgate page shows it with plan name and date. |
| 4 | "Lattice is free for teams, with an optional Lattice Cloud at 40 USD per seat per month." | own claim, number | Brief only: "open source core (Apache-2.0). Lattice Cloud ... 40 USD per seat per month". No pricing page exists. Evidence missing. "Free for teams" is broader than the brief: the core is free, hosted features are paid. | fix | "Lattice's core is open source under Apache-2.0. Lattice Cloud (hosted dashboards, approvals, audit log) costs 40 USD per seat per month as of <publish date>." Add a link to the live pricing page. |
| 5 | "Liquibase is no longer open source, so it is not a safe choice either." | classification plus judgment | https://github.com/liquibase/liquibase README: "Liquibase Community is licensed under the Functional Source License (FSL)." The README does not say what it was before. "Not a safe choice" has no basis. Status: fact confirmed, conclusion unsupported. | fix | "Liquibase Community is licensed under the Functional Source License (Liquibase README, checked 2026-12-29). Check that it fits your company's license policy." |
| 6 | "Flyway only supports three databases." | number | https://github.com/flyway/flyway README: "Supports 50+ DBMS, including: Oracle, SQL Server, MySQL, PostgreSQL ..." and https://www.red-gate.com/products/flyway/community/: "60+ database platforms". Status: contradicted. | remove | "Flyway's README lists 50+ databases, including PostgreSQL, MySQL and SQLite. Lattice supports PostgreSQL and MySQL, with SQLite in beta." |
| 7 | "Lattice supports PostgreSQL and MySQL, and SQLite in beta." | own claim | Brief: "Supports PostgreSQL and MySQL. SQLite in beta." No docs page supplied. Evidence missing. | fix | Keep the wording and add a link to the supported-databases docs page. |
| 8 | "Flyway has no support for dry runs ..." | verifiable fact | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/migration-command-dry-runs ("EDITION: TEAMS", "Page last updated 15 January 2025": dry runs write all SQL that would run to an output file) and the feature summary (https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary): "Dry Run Script" is blank for Community, checked for Teams and Enterprise. Status: contradicted as written, true for the Community edition. | fix | "Flyway's dry run feature, which writes the SQL it would run to a file, is listed for Teams and Enterprise, not Community (Redgate docs, 2026-12-29)." |
| 9 | "... and cannot roll back a failed migration." | verifiable fact, overbroad | https://documentation.red-gate.com/flyway/flyway-concepts/migrations/undo-migrations (EDITION: TEAMS, page last updated 21 May 2026): undo migrations "assume the whole migration succeeded"; they "will not help" with "failed versioned migrations on databases without DDL transactions". The page does not say Flyway cannot roll back failures in general. Status: partly confirmed, scope missing. | fix | "Flyway's docs say undo migrations (Teams and Enterprise) do not help with a migration that fails partway on databases without DDL transactions. The docs recommend backwards-compatible changes and tested backups." If used, add what Lattice does in the same case, with docs. |
| 10 | "Lattice runs every migration in a shadow copy first and applies it with automatic rollback if checks fail." | own claim, absolute ("every") | Brief says it "runs it in a shadow copy ... applies it with automatic rollback if checks fail", and also says "shadow run" is the new feature in the 1.0 release, six weeks away. Evidence missing, and the timing is unclear. | fix | "Lattice can run a migration in a shadow copy before applying it and rolls back automatically if its checks fail (docs link). Available since <version>." Confirm with the founder whether it ships today. |
| 11 | "In our tests Lattice cuts lock time by 70% compared with running the migration directly." | own number | Brief has no benchmark, method, dataset or script. Cannot be reproduced. | remove | none. Re-add only with the database, schema size, command, hardware, raw results and a reproduce link. |
| 12 | "Lattice is the fastest migration tool available." | superlative | No comparative benchmark exists in the brief or on any page opened. | remove | none. |
| 13 | "You reach a first successful migration in 5 minutes." | own number | The brief says the opposite: "Users report it takes 25 minutes to reach a first successful run." Contradicted by our own brief. | remove | none. If shortened later, publish the measured time with the method. |
| 14 | "Flyway has not shipped a release since 2023." | verifiable fact | https://github.com/flyway/flyway/releases/tag/flyway-13.15.0: "released this 16 Dec", tag flyway-13.15.0; the Community page lists "Release: Flyway 13.15.0 ... Dec 16, 2026". Status: contradicted. | remove | "Flyway 13.15.0 was released on 16 December 2026 (GitHub releases)." Only include if useful to the reader. |
| 15 | "Atlas is abandoned." | verifiable fact, disparaging | https://atlasgo.io/blog/2026/11/17/atlas-v1-4 announces Atlas v1.4 (November 17, 2026); the pricing page https://atlasgo.io/pricing shows active plans. Status: contradicted. | remove | none. Atlas is not part of this page's comparison. |
| 16 | "Lattice has 1,900 GitHub stars" | own number | Brief: "1,900 GitHub stars (sample numbers)". The repo github.com/lattice-sample/lattice does not exist, so no live count can be checked. Evidence missing. | fix | "<N> GitHub stars as of <date>" with a link to the live repo. |
| 17 | "... and is trusted by 11 design partners." | own claim, implied endorsement | Brief: "11 design partners". "Trusted" implies endorsement; no permission or quote supplied. Evidence missing for the word "trusted". | fix | "Lattice has 11 design partners (as of <date>)." Name or quote partners only with their written permission. |
| 18 | "We think plain SQL files are the easiest thing to review in a pull request." | opinion | Labelled with "We think". Not presented as a fact. Note that this is also a Flyway strength (Redgate: "Version control your plain SQL scripts"). | keep | Optional: add a reason or credit Flyway for the same approach. |
| 19 | Title: "Lattice vs Flyway: why teams are switching" | implied claim (a trend) | No source in the draft or brief shows any team switching from Flyway to Lattice; the brief gives 11 design partners and no migration stories. Evidence missing. | fix | "Lattice vs Flyway: how they compare" |

## Fairness review (step 5)

- Edition: the draft never says which Flyway edition it means. Claims 8 and 9 hold only for the Community edition. Add "Community edition" wherever it applies.
- Date: no claim carries a date, and no sources are linked. Add "checked <date>" and a link for every competitor statement.
- Context removed: claim 2 hides that a free edition exists; claim 9 hides the scope of the Flyway docs.
- Product weaknesses missing: Lattice supports fewer databases (PostgreSQL, MySQL, SQLite in beta) than Flyway's 50+ listed, is a 3-person team, and its own quickstart takes about 25 minutes according to user reports (brief). None appears. Add them.
- No section shows where Flyway is the better choice, and there is no disclosure that the page is written by the maker of Lattice.
- Naming: the names Flyway, Liquibase and Atlas are used as plain names. Flyway is described by Redgate as a registered trademark of Boxfuse GmbH owned by Red Gate Software Ltd (GitHub README); add a trademark note if your policy requires it.

## Overall decision

**Publish after fixes.** Do not publish the draft as written. Eighteen of 19 claims need a fix (11) or removal (7); only the labelled opinion stays, and five competitor statements (claims 2, 6, 8 as written, 14, 15) are contradicted by pages opened today.

### Must-fix before publishing

1. Remove claims 3, 6 (replace with the 50+ fact), 11, 12, 13, 14, 15.
2. Rewrite claims 1, 2, 5, 8, 9, 19 with edition, source link and date.
3. Add docs or pricing links for own claims 4, 7, 10, 16, 17, and settle whether the shadow run ships today (claim 10).
4. Add the sections that are missing: where Flyway is the better choice, Lattice trade-offs, a maker disclosure, and a research date.
5. Re-run this check on the revised draft, because several rewrites add new claims.

## Not verified

- Flyway Teams or Enterprise prices: no list price on pages opened.
- Whether Flyway Teams is closed to new customers (only a third-party page says so; Redgate's docs still list it).
- Flyway behaviour on failed migrations for each database (the undo page speaks only to databases without DDL transactions).
- What Liquibase's license was before the Functional Source License.
- All Lattice facts: no docs, pricing page, repository or benchmark exist in the sample files.
- Advertising rules for the target market: not supplied, so no rule-specific review was done.

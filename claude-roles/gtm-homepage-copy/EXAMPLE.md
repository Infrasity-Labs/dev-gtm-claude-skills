# Example run: Homepage Copy

A recorded run of `/gtm-homepage-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our homepage gets traffic but people leave without installing. Rewrite it. I want developers to understand in 10 seconds what Lattice is and install it. Use what we know about the product and what buyers say on calls, and tell me how to test each part.

## The result

# Homepage copy: Lattice (positioning/homepage-copy-2026-12-29.md)

Based on sample data (Lattice and its site are fictional). Competitor pages were opened on 2026-12-29: https://atlasgo.io/ , https://www.liquibase.com/ , https://www.red-gate.com/products/flyway/community/ (flywaydb.org redirected here). The current page URL `https://lattice-sample.example/` is fictional and could not be opened, so the sample text in `current-homepage.md` was used.

Tags used in the copy: **[NEEDS PROOF]** means the line cannot go live until the named proof exists. **[FILL]** means a date or value only the founder can supply.

## 0. Positioning used (derived first)

- Category: database schema migration tool (see gtm-category-pick).
- One-liner: "For backend teams on Postgres or MySQL: a migration tool that rehearses every change in a shadow copy first."
- Assumption to confirm: the shadow copy step ships today. The brief lists it under "What it does", but also lists a "shadow run" feature in Lattice 1.0 six weeks out. If it is a 1.0 feature, the hero, differentiator and FAQ answers below must change.
- Conversion goal: install (assumed).

## 1. Current page (read from sample)

Hero headline: "Lattice: the next-gen platform for seamless database migrations". Subhead: "A powerful, open-source solution that empowers teams to manage schema evolution at scale." Buttons: "Learn more" and "GitHub". The only real commands sit in a small "Quickstart" box near the footer. Social proof: "Trusted by leading engineering teams" with no logos, numbers or quotes. The Pricing link leads to a page that says "Contact us".

## 2. Competitor homepage notes (pages opened)

| Page | Hero structure | Proof placement | CTA wording |
|---|---|---|---|
| Atlas, https://atlasgo.io/ | H1 "The safest way to change a database." then 2 sentences on who edits the schema and what Atlas flags (data loss, locks, breaking changes) | Logo row right under the hero ("Trusted by leading companies"), plus named testimonials on the pricing page | "Get started", "Book a demo" |
| Liquibase, https://www.liquibase.com/ | H1 "Govern Every Database Change. Human or AI." plus three stat tiles (1 control plane, 70+ databases, 0 blind spots) | Logo row right under the hero, then "Proven Outcomes" percentages with no source on the page, then named quotes | "Get a demo" only |
| Flyway Community, https://www.red-gate.com/products/flyway/community/ | H1 is the product name, tagline "Database migrations made easy", then 5 bullets | Named quotes lower on the page; a "hundreds of thousands of delighted users" line | "Download Redgate Flyway Community"; a terminal snippet (`flyway migrate ...`) under "Get up and running in 5 minutes" |

Used only to avoid sameness: "safest", "govern" and "made easy" are taken, so the Lattice copy uses none of them. Unlike Liquibase's unsourced percentages, nothing below states a number without a source or a [NEEDS PROOF] tag.

## 3. The page (plain text, in section order)

### Hero

**Headline (9 words):** See a migration's lock risk before it reaches production

**Subhead (23 words):** For backend teams on PostgreSQL or MySQL: Lattice rehearses each migration in a shadow copy, shows lock risk and duration, then applies it.

**Primary CTA:** Install Lattice (links to the quickstart)
**Secondary CTA:** View on GitHub

Terminal snippet (commands from the current page's quickstart box):

```
brew install lattice-sample/tap/lattice
lattice init --db postgres://localhost/app
lattice run
```

[NEEDS PROOF] A real screenshot or pasted output of `lattice run` showing the lock risk and duration report belongs directly under the snippet. No sample output exists in the sample files, so none is written here.

### Problem

Most migrations are routine. Some are not, and a reviewer reading the SQL cannot always tell which. The lock risk shows up in production, in the middle of a deploy window.

(Written from buyer language heard on a discovery call in the sample files. Paraphrased, not attributed, and not quoted, because no permission to quote is recorded. The general point that reviewers catch unsafe migration patterns inconsistently is supported by https://www.zero-downtime-schema.com/ci-cd-migration-automation/migration-linting , opened 2026-12-29. The sample's specific counts, such as migrations per month, are one customer's numbers and are deliberately not used.)

### How it works

1. **Connect.** Point Lattice at your database: `lattice init --db postgres://localhost/app`
2. **Write the migration.** Put your SQL in the migrations folder, for example `migrations/002_add_orders_index.sql`.
3. **Run.** `lattice run` plans the migration, runs it in a shadow copy, reports lock risk and estimated duration, then applies it. If the checks fail, Lattice rolls the change back automatically.

[NEEDS PROOF] The brief describes the sequence in step 3 but not what `lattice run` prints or which flag turns each stage on. Confirm against the real command output before publishing.

### What is different

**A rehearsal before the real thing.** Lattice does not stop at reading your SQL. It runs the change on a shadow copy first, so the report is about this migration on your database, not a general warning.

[NEEDS PROOF] The phrase "not a general warning" assumes the shadow copy uses your real schema. Whether it also uses production-sized data is not stated in the brief. Do not add "production-sized" until it is confirmed.

### Proof

- 6 teams pay for Lattice Cloud, 3 of them on 3-month paid pilots, as of [FILL: date of export]. [NEEDS PROOF: reconcile the customer list and lead export first, see proof-points gap G8]
- Supports PostgreSQL and MySQL. SQLite is in beta. (Product facts from the brief; link to a compatibility page once it exists, gap G5.)
- [NEEDS PROOF] GitHub stars: add "N GitHub stars as of [FILL: date]" only after the repo page is opened and the count is recorded. The sample figure of 1,900 was not confirmed.
- [NEEDS PROOF] Customer quote: none has recorded permission. Leave this slot empty rather than invent one.
- Not used: "Trusted by leading engineering teams" (no support), the 11 design partners (no list or permission), the 459 runs figure (the word "run" is not defined yet).

### Pricing

**Free: the open source core (Apache-2.0).** Plan, rehearse, apply and roll back from the command line. [NEEDS PROOF: link the LICENSE file once the repo is confirmed.]

**Lattice Cloud: 40 USD per seat per month.** Hosted dashboards, approvals and an audit log.

**Pilot: 600 USD flat for 3 months** for a team that wants to try Lattice Cloud.

(This replaces the current "Contact us" page, which hides the split.)

### Security and trust

- Source code and licence: link to the GitHub repo and LICENSE file. [NEEDS PROOF: repo not confirmed]
- Docs: link to the quickstart and the supported databases list.
- Security note: [NEEDS PROOF] no security page exists. Do not add a "Security" link until the one page note is written (proof-points gap G2). Do not write "enterprise ready" or any certification claim.

### Final CTA

**Run your next migration in a shadow copy first.**
Install Lattice

```
brew install lattice-sample/tap/lattice
```

## 4. FAQ

**Is this another Flyway?**
Lattice is a migration tool in the same category as Flyway, Liquibase and Atlas: it plans and applies schema changes. What it adds is the rehearsal: each change runs in a shadow copy first and you get a lock risk and duration report before anything is applied.

**Which databases does it support?**
PostgreSQL and MySQL. SQLite is in beta. Oracle is not supported.

**What happens if a migration fails?**
If the checks fail, Lattice rolls the change back automatically.

**How long does it take to get started?**
The quickstart is four steps: install, init, write a migration, run. Users report about 25 minutes to a first successful run. We have not measured it ourselves yet, and we are working on shortening it.

**What does it cost?**
The open source core is free under Apache-2.0. Lattice Cloud is 40 USD per seat per month, and a 3-month pilot is 600 USD flat.

Candidate questions left out because the brief gives no direct answer: whether the shadow copy needs production data, SSO, and what security review needs. They appear in the proof gaps below.

## 5. Meta tags

- Title (50 characters): Lattice: see migration lock risk before production
- Description (147 characters): Open-source migration tool for PostgreSQL and MySQL. Lattice rehearses each change in a shadow copy, shows lock risk and duration, then applies it.

## 6. Rationale and test per block

Baseline from the sample brief: 5,200 docs visits, 310 signups (6.0 percent of visits), 42 activated (13.5 percent of signups). Homepage-only visits are not given, so docs visits are the proxy. No targets are invented: set the target before launch as a margin over these baselines.

| Block | Rationale (one line) | Measurable test |
|---|---|---|
| Hero | Names the outcome and the audience in under 10 seconds, with the real first command beside it | Click rate on "Install Lattice"; share of visitors who copy the snippet; bounce rate within 10 seconds |
| Problem | Mirrors what buyers say on calls so the reader recognises their own week | Scroll depth to the "How it works" block |
| How it works | Ties three steps to three real commands so the product feels small | Copy events on the init and run commands; time from page view to first run in telemetry (sample baseline: 25 minutes reported) |
| What is different | States one mechanism instead of a feature list | Click rate to the docs page about the shadow copy |
| Proof | Replaces vague trust with checkable facts, and shows gaps honestly | Clicks to the repo; whether visitors who view the repo install more than those who do not |
| Pricing | Shows the free versus paid split that "Contact us" hides | Pricing block visibility rate; Cloud trial or pilot request rate; share of signups who read pricing (sample lead export: 8 of 15 read pricing) |
| Security and trust | Removes the last blocker for platform leads once the note exists | Clicks to the security note; whether deals with a security review stall less |
| FAQ | Answers the objections heard on calls directly | Expand rate per question; repeat of those questions in sales calls |
| Final CTA | Catches readers who scroll to the end | Install click rate for scrolled-to-bottom visitors |

## 7. Proof gaps list

1. Repo not confirmed: stars, LICENSE link, last release date (proof-points G1).
2. No sample output of `lattice run`: the hero's most persuasive asset is missing.
3. No customer quote with recorded permission (G4).
4. No security note (G2); the Security and trust block has no security link.
5. No compatibility page (G5); the PostgreSQL, MySQL and SQLite statements have no public link.
6. No measured time to first run; the 25 minute figure is a user report (G6).
7. Paying team count needs reconciling and a date (G8).
8. Unknown whether the shadow copy ships today or in 1.0, and whether it needs production data.
9. Unknown what rollback covers (schema only or also data).

## 7a. Claim trace (every number or claim on the page)

| Claim on the page | Traces to | Status |
|---|---|---|
| Lattice rehearses each migration in a shadow copy, shows lock risk and duration, applies it, rolls back if checks fail | Product brief, "What it does" | Brief only; shadow copy shipping date unconfirmed (gap 8) |
| Supports PostgreSQL and MySQL, SQLite beta | Product brief; proof-points asset B | Approved product fact, link pending (gap 5) |
| Oracle is not supported | Sample lead export, loss reason "unsupported database" for an Oracle lead | Supported by sample |
| Apache-2.0 core | Product brief; proof-points asset rated C until the LICENSE file is opened | [NEEDS PROOF] link |
| 40 USD per seat per month, 600 USD flat for 3 months | Product brief pricing | Offer terms from the brief |
| 6 paying teams, 3 on pilots | Sample customer list; proof-points asset B | Date to fill, reconcile first |
| About 25 minutes to a first successful run | Product brief, user reports | C level, stated as a user report, not measured |
| Reviewers cannot always tell risky migrations from SQL | zero-downtime-schema.com page above | Opened source |
| GitHub stars, quote, security note | none | Left out, marked [NEEDS PROOF] |

## 8. Before and after: hero

| | Before (current page) | After |
|---|---|---|
| Headline | Lattice: the next-gen platform for seamless database migrations | See a migration's lock risk before it reaches production |
| Subhead | A powerful, open-source solution that empowers teams to manage schema evolution at scale. | For backend teams on PostgreSQL or MySQL: Lattice rehearses each migration in a shadow copy, shows lock risk and duration, then applies it. |
| Buttons | Learn more / GitHub | Install Lattice / View on GitHub |
| First command | In a small box near the footer | Directly in the hero |
| Buzzwords | next-gen, seamless, powerful, empowers | none |

## 9. Self review: 10 second rubric

Simulated cold read of the hero only (written by Claude, not a real reader):
- What it is: a tool for database migrations that shows lock risk before production. Pass.
- Who it is for: backend teams on PostgreSQL or MySQL, stated in the subhead. Pass.
- What to do next: the "Install Lattice" button and three commands are in view. Pass.
- Weakness: "shadow copy" may be read as a copy of production data. The FAQ does not yet answer this. Logged as proof gap 8.
This is a simulation and proves nothing about real readers. Run the hero test in section 6 to find out.

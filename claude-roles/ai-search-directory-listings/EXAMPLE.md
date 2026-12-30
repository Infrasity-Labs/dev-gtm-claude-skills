# Example run: Directory Listings

A recorded run of `/ai-search-directory-listings` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are Lattice. Models keep naming Flyway, Liquibase and Atlas and rarely us. Which directories, package indexes and awesome lists should we be listed on, what do our listings say today, and can you give me copy I can paste? Do not submit anything for us.

## The result

# Directory listings plan: Lattice (FICTIONAL product, based on sample data)

Date: 2026-12-29. Brand facts come from product-brief.md (fictional). Everything about outside sites comes from pages opened on this date, with the URL given. Lattice itself cannot be looked up for real, so every status for Lattice below is "not listed (fictional)": I searched the name where a site allows it, and no live brand listing exists to audit.

## 1. Canonical fact sheet (consistent with the brief)

- Name: Lattice
- Category: database schema migration tooling for backend teams
- Licence: Apache-2.0 (core). Lattice Cloud is the hosted paid layer.
- Language and form: Go, single binary
- Platforms: PostgreSQL, MySQL; SQLite in beta
- Repo: github.com/lattice-sample/lattice (fictional). Docs and site: lattice-sample.example (fictional)
- Pricing: core free; Lattice Cloud 40 USD per seat per month; 3-month pilot at a flat 600 USD
- Stage: seed, 3 people, 1,900 GitHub stars (sample number, confirm before using on any listing)
- Unknown, mark "confirm": current version number, date of first release, test coverage, whether a SemVer tag exists, logo and screenshots ("needed"), whether Homebrew or Docker images exist, exact meaning of the "shadow run" feature planned for 1.0 versus the shadow copy described today.

**1-line (88 chars):** Lattice: open-source CLI that shadow-runs database migrations and rolls back on failure.

**50 words:** Lattice is an open-source (Apache-2.0) command line tool, written in Go, that runs database migrations safely. It plans a migration, tests it in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite is in beta.

**150 words (151):** Lattice is an open-source (Apache-2.0) command line tool for backend teams that want schema migrations to be predictable. It is aimed at teams of 20 to 300 engineers. It is written in Go and ships as a single binary. Lattice plans a migration, runs it in a shadow copy of the database, shows the lock risk and the estimated duration, and only then applies it, with automatic rollback if its checks fail. It supports PostgreSQL and MySQL, and SQLite support is in beta. The core tool is free to use and modify under Apache-2.0. Lattice Cloud is an optional hosted layer that adds dashboards, approvals and an audit log; it costs 40 USD per seat per month, with a flat 600 USD three-month pilot. The project is at seed stage, run by a team of three, and is working towards a 1.0 release. Source code and documentation are linked from the repository.

**Category tags:** database-migration, schema-migration, postgresql, mysql, sqlite, golang, cli, devops

## 2. Site audit (15 pages opened, 5 blocked)

Cost column: "free" only where the opened page shows no fee; otherwise "not verified". "Sponsored" means the site visibly sells ads or promotion; this plan does not buy any.

| Site | URL (opened 2026-12-29) | Status | Error found | Process URL | Cost | Priority |
|---|---|---|---|---|---|---|
| GitHub Topics | https://github.com/topics/database-migration | not listed (fictional); repo https://github.com/lattice-sample/lattice returns 404 | none (nothing to audit) | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics | free | 1 |
| pkg.go.dev | https://pkg.go.dev/search?q=database+migration | not listed; search "lattice-sample" returned "Showing 0 modules" | none | https://pkg.go.dev/about (indexes from proxy.golang.org; request by fetching the module version from the proxy) | free | 2 |
| awesome-postgres | https://raw.githubusercontent.com/dhamaniasad/awesome-postgres/master/README.md | not listed (Atlas is: "atlas - Atlas is a tool for managing and migrating database schemas using modern DevOps principles.") | none | https://raw.githubusercontent.com/dhamaniasad/awesome-postgres/master/CONTRIBUTING.md (pull request) | free | 3 |
| awesome-go | https://raw.githubusercontent.com/avelino/awesome-go/main/README.md | not listed; section "Database Schema Migration" lists atlas, bytebase, dbmate, goose and others | none | https://raw.githubusercontent.com/avelino/awesome-go/main/CONTRIBUTING.md (pull request) | free | 4, but NOT YET ELIGIBLE (see section 3) |
| Homebrew formulae | https://formulae.brew.sh/formula/flyway (Flyway is present) | not listed; https://formulae.brew.sh/formula/lattice returns 404 | none | https://docs.brew.sh/Acceptable-Formulae | free | 5, after 1.0 |
| Docker Hub | https://hub.docker.com/r/flyway/flyway (Flyway image page) | not listed; https://hub.docker.com/r/lattice-sample/lattice returns 404 | none | https://docs.docker.com/docker-hub/repos/manage/trusted-content/dvp-program/ (Verified Publisher application) | image free; Verified Publisher cost not verified | 6 |
| OpenAlternative | https://openalternative.co/ | not listed (fictional); no live check possible | none | https://openalternative.co/submit (page opened; submission criteria and fees not visible in the text I could read: not verified; the site also sells "Advertise" slots, labelled sponsored) | submission cost not verified; ads exist (sponsored) | 7 |
| SaaSHub | https://www.saashub.com/flyway | not listed (fictional). Flyway page shows "Rating 0 reviews", "Verify", "Edit"; same-name trap: https://www.saashub.com/atlas-1 is a fashion store, not Atlas | none | "Is your product here? Submit it . Verify it" on https://www.saashub.com/ (cost not verified; "sponsored" ads and "Promote" shown) | submission not verified; promotion is sponsored | 8 |
| DevHunt | https://devhunt.org/ | not listed (fictional); https://devhunt.org/tool/flyway returns 404 (so no competitor benchmark) | none | https://devhunt.org/submit (page opened; criteria not extracted: not verified; "Advertise" exists, sponsored) | not verified | 9 (time with the 1.0 launch) |
| SourceForge | https://sourceforge.net/software/product/Flyway/ | not listed (fictional). Competitor page shows "This software hasn't been reviewed yet" and "Claim this page" | none | https://sourceforge.net/create/ (project import from GitHub); vendor upgrades at https://sourceforge.net/software/vendors/ are paid promotion (sponsored) | project free; upgrades paid | 10 |
| StackShare | https://stackshare.io/flyway | not listed (fictional). Flyway entry: "Stacks 307", "Followers 563" | none | not found on the page I read: not verified | not verified | 11 |
| GitHub Marketplace (Actions) | https://github.com/marketplace?type=actions&query=database+migration | not listed; search returns "37 results" incl. "Flyway Migration Action", "Dbmate action" | none | https://docs.github.com/en/actions/sharing-automations/creating-actions/publishing-actions-in-github-marketplace ("aren't reviewed by GitHub as long as they meet these requirements") | free | 12 (only if Lattice ships an Action) |
| Maven Central | https://central.sonatype.com/artifact/org.flywaydb/flyway-core | not applicable: Java registry, Lattice is a Go binary | none | n/a | n/a | skip |
| GitHub Topics (second query) | https://github.com/topics/schema-migration | not listed (fictional) | none | same as above | free | merge with row 1 |
| awesome-selfhosted | https://raw.githubusercontent.com/awesome-selfhosted/awesome-selfhosted/master/README.md | fetched; not a fit (self-hosted apps, not CLIs); not pursued | none | not reviewed | n/a | skip |

Blocked by bot protection or rate limit, so NOT counted as opened: AlternativeTo (https://alternativeto.net/software/flyway/ , 403), LibHunt (403), Slant (403 and 526), G2 (403), Product Hunt (403). A search summary says AlternativeTo lists goose as the top Flyway alternative (https://alternativeto.net/software/flyway), but I did not open that page, so its status for Lattice and its submission process are "not verified". Re-check these five by hand.

## 3. Eligibility against each site's criteria (quoted from opened pages)

- awesome-go CONTRIBUTING requires: "at least **5 months of history**, an **open source license**, a `go.mod`, and at least one **SemVer release** (`vX.Y.Z`)" and test coverage "(>=80% for non-data packages)", plus "Include links in the PR body to **pkg.go.dev** and a **coverage report**". The brief gives a licence but not age, releases or coverage: mark NOT YET ELIGIBLE until the team confirms them. Do not submit until all are true.
- awesome-postgres CONTRIBUTING: "Use the following format: `[item](link) - description.`", "Avoid superlatives or FUD", and the software "Must either be free and open source, or have a note which explicitly states that the software is commercial". Lattice core is open source, so eligible; mention Lattice Cloud only with a "(Commercial Software)" note if included.
- Homebrew (https://docs.brew.sh/Acceptable-Formulae): formulae need "Versioned and verifiable sources" (SHA-256 checksummed immutable release archive) and a stable release section. Lattice needs a tagged release first: confirm version, so schedule after 1.0.
- GitHub topics: "Use lowercase letters, numbers, and hyphens. Use 50 characters or less."
- Docker Verified Publisher: any "software vendor who distributes software on Docker Hub can join"; needs a Docker Hub namespace and an application.

## 4. Submission copy for the top 8 (nothing has been submitted; the user must confirm and submit as the Lattice maintainer)

All text discloses affiliation where the site asks for it: "I am a maintainer of Lattice." Logo and screenshots: needed (not supplied).

**1. GitHub Topics** (repo settings, About, Topics; each topic 50 characters or less, lowercase, hyphens):
`database-migration`, `schema-migration`, `postgresql`, `mysql`, `sqlite`, `golang`, `cli`, `devops`. About field (length limit not verified, kept short): "Open-source CLI that shadow-runs database migrations and rolls back on failure."

**2. pkg.go.dev** (no form; the module must be public with a tagged version). Action: once the repository is public and tagged, fetch `https://proxy.golang.org/github.com/lattice-sample/lattice/@v/<version>.info` or press "Request" on the pkg.go.dev module page (method from https://pkg.go.dev/about). Add a package doc comment: "Package lattice plans, shadow-tests and applies database migrations for PostgreSQL and MySQL. SQLite support is in beta." Module path is fictional; confirm the real one.

**3. awesome-postgres** (pull request, one line, no capitals at start of description, no superlatives; place under CLI next to atlas):
`* [Lattice](https://github.com/lattice-sample/lattice) - open-source CLI that runs PostgreSQL migrations in a shadow copy, reports lock risk and rolls back automatically on failure.`
PR body: "Adds Lattice, an Apache-2.0 migration CLI. Disclosure: I am a maintainer of Lattice. Link to the project: <repo URL>."

**4. awesome-go** (BLOCKED until eligibility in section 3 is confirmed). Draft for later, under "Database Schema Migration", link text exactly the project name:
`- [lattice](https://github.com/lattice-sample/lattice) - Database migration CLI for PostgreSQL and MySQL that plans, tests in a shadow copy, then applies with automatic rollback.`
PR body must include the pkg.go.dev link and a coverage report; disclose "I am a maintainer."

**5. Homebrew** (after a tagged release; formula in a pull request to homebrew/core): description line (field limit not verified, kept short): "Database migration CLI with shadow-copy testing and automatic rollback". Homepage: repo URL. Licence: "Apache-2.0". Do not open until the team confirms a stable versioned archive and CI passing.

**6. Docker Hub** (repository overview plus optional Verified Publisher): short description: "Lattice: open-source database migration CLI (PostgreSQL, MySQL; SQLite beta)." Overview: use the 50-word text, add "Supported tags: <confirm>". Image existence is unknown: confirm. Verified Publisher application is a separate step (cost not verified).

**7. OpenAlternative** (https://openalternative.co/submit; fields not verified, so supply the fact sheet): name Lattice; tagline = 1-line; description = 50-word; licence Apache-2.0; repo URL; website URL; alternatives it replaces: Flyway, Liquibase (confirm the user is comfortable with the comparison). Disclose "submitted by a maintainer".

**8. SaaSHub** (https://www.saashub.com/ "Submit it"): name Lattice; category: Database Versioning / migration (confirm the category that exists); description = 50-word; pricing: "Open source core; Cloud from 40 USD per seat per month." Do not buy "Promote" slots (sponsored) without a separate decision.

Backups: DevHunt (use at the 1.0 launch) and SourceForge (claim or create a project if the team wants a download mirror).

## 5. Maintenance note

- Owner: the Lattice maintainer who handles releases (name to fill). Backup: the founder.
- Recheck cadence: every release (topics, Homebrew, Docker, pkg.go.dev), quarterly for awesome lists and directories, and one week after any pricing or licence change. Log each recheck date in a sheet with the URL, status and wrong text.
- Keep one canonical fact sheet; copy from it, never from older listings, so descriptions stay consistent.
- No paid listing is recommended. Sponsored options seen (SaaSHub Promote, OpenAlternative Advertise, DevHunt Advertise, SourceForge vendor upgrades) are labelled above and not part of this plan.
- No duplicate listings: before each submission, search by name, repo URL and domain (the SaaSHub "atlas-1" fashion store shows how same-name entries mislead).

# Example run: Partner Pages

A recorded run of `/ai-search-partner-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Platforms and CI tools get cited by AI answers. Which partner, integration and marketplace pages could list Lattice, how do you get on them, and can you draft the requests? We have 11 design partners but I am not giving you their names.

## The result

# Partner pages plan: Lattice (FICTIONAL product, based on sample data)

Date: 2026-12-29. Partner page facts come from pages opened on this date. Lattice facts come from product-brief.md. The brief lists no integrations and no named partners, and Lattice docs are fictional and cannot be opened, so every Lattice integration below is "not documented" and each partner is only a candidate. No partner or customer name was supplied by the user and none is used.

## 1. Integration points of the product

| Integration point | Evidence in brief | Docs page opened? | Status |
|---|---|---|---|
| PostgreSQL, MySQL (database connection) | yes, "Supports PostgreSQL and MySQL" | no (lattice-sample.example is fictional) | not documented |
| SQLite (beta) | yes | no | not documented |
| CI systems (GitHub Actions, GitLab CI, CircleCI) | not in the brief | no | not documented, candidate only |
| Postgres hosting platforms (Supabase, Neon) | not in the brief | no | not documented, candidate only: any Postgres connection works in principle, but nothing is tested or published |
| ORMs and frameworks | not in the brief | no | not documented |

Before any request is sent, the team must publish a docs page and a minimal example repository per partner, tested on a real account. Until then the requests below are drafts, conditional on that proof.

## 2. Partner pages opened (15 pages) and method

| Partner | Integration real? | Listing page URL | Method | Listed now? | Priority |
|---|---|---|---|---|---|
| Supabase | not documented (candidate) | https://supabase.com/partners and https://supabase.com/partners/catalog | Apply as "Integration Partner" (form). "Is there a fee to be listed? No. The partner catalog is free." Review "takes a week. It's faster if the integration is already live." | not listed (fictional); no migration-tool entry found by the terms I searched in the catalog text | 1 |
| Neon docs (Integrations 3rd party, Schema Migration) | not documented | https://neon.com/docs/guides/flyway (existing Flyway guide) ; https://neon.com/partners redirects to the page "Integrating with Neon" | Docs page with an "Edit on GitHub" link; whether third parties may add tools is not stated: not verified. Neon's integration paths page lists AI agents, claimable databases, embedded Postgres and OAuth; none is a "migration tool" listing | not listed (fictional); Flyway has a guide | 2 |
| GitHub Marketplace (Actions) | not documented (no Lattice Action exists in the brief) | https://github.com/marketplace?type=actions&query=database+migration ; publishing rules https://docs.github.com/en/actions/sharing-automations/creating-actions/publishing-actions-in-github-marketplace | Self-serve: public repository with `action.yml` at root, unique name; "aren't reviewed by GitHub as long as they meet these requirements" | not listed (fictional). Search shows "37 results" including a "Flyway Migration Action" and a "Dbmate action" | 3 |
| GitLab CI/CD Catalog | not documented | https://docs.gitlab.com/ci/components/ ; catalog https://gitlab.com/explore/catalog (page is a JavaScript shell, content not read) | Self-serve: a component project "can be listed in the CI/CD Catalog" | not verified | 4 |
| CircleCI Orbs | not documented | https://circleci.com/developer/orbs ; https://circleci.com/docs/orbs/use/orb-intro/ | Self-serve registry orb ("published for use by anyone (public)"); the registry has a "Certified and Partner" filter, criteria for it not verified | not verified (the registry is dynamic; no Lattice orb exists in the brief) | 5 |
| Atlas integrations (competitor benchmark, not a target) | n/a | https://atlasgo.io/integrations ; https://atlasgo.io/integrations/github-actions | Own docs page listing Kubernetes Operator, Terraform Provider, GitHub Actions, GitLab CI Components, CircleCI Orbs, Bitbucket Pipes, Azure DevOps and a Go SDK | n/a | benchmark only |
| Railway templates | not documented | https://railway.com/templates | Template marketplace: "8677" templates; Lattice is a CLI, not a deployable service: poor fit | not listed (fictional) | skip |
| Prisma ecosystem | not documented | https://www.prisma.io/ecosystem (link "Submit your package": https://pris.ly/submit-your-package, not followed) | Package submission for Prisma tools; Lattice is not a Prisma generator or package: criteria not met | not listed | skip |
| Aiven partners | not documented | https://aiven.io/partners | Partner programme with channel tiers ("Technology Alliance", reseller, service and OEM); criteria not met by a seed-stage CLI | not listed | skip, do not apply |
| PlanetScale schema-change docs | n/a | https://planetscale.com/docs/vitess/schema-changes | A docs page about their own non-blocking schema changes, not a listing page; MySQL candidate, route not found | not listed | not verified |

Not opened or failed: Render (404 on a guessed Flyway page), Crunchy Data partners (404), Artifact Hub (JavaScript shell), Heroku Elements, Vercel Marketplace and Azure DevOps (not pursued), Supabase catalog entry for Atlas (404).

## 3. Why these top 5

1. Supabase: free catalog, explicit application route, Postgres audience, and "Anything that speaks Postgres works as-is" in its integration points page, so the real work is a documented, tested connection guide.
2. Neon docs: a "Schema Migration" docs section already exists for Flyway; a third-party guide could sit beside it if their docs accept it (not verified).
3. GitHub Marketplace: self-serve, no review, but needs a real Action first.
4. GitLab CI/CD Catalog: self-serve, needs a real component first.
5. CircleCI orb: self-serve, needs a real orb first.
Evidence that these pages are cited by AI engines is not verified (no data in this run). Ranking is by audience overlap and effort.

## 4. Asset text and requests for the top 5

Common proof assets needed before sending (all "to be created"): a docs page "Lattice with <partner>" on the Lattice docs, a minimal example repository, a tested run log. Listing length limits were not found on the pages read, so the short listing line is 100 characters or less and the long text is the 50-word fact sheet text from the brief.

Short line: "Open-source CLI that tests database migrations in a shadow copy and rolls back on failure." (88 characters).
Long text (50 words): Lattice is an open-source (Apache-2.0) command line tool, written in Go, that runs database migrations safely. It plans a migration, tests it in a shadow copy, reports lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite is in beta.

### 1. Supabase (114 words; application text, send only after the docs page and example exist)
Subject: Integration partner application: Lattice (open-source migration CLI)

Hello Supabase partner team,

I am [name], a maintainer of Lattice, an open-source (Apache-2.0) CLI that tests database migrations in a shadow copy and applies them with automatic rollback. Lattice connects to a Supabase project through the standard Postgres connection. Our setup guide is at [docs URL: to be written, not yet published] with a runnable example at [repo URL: to be created]. We would like to apply as an Integration Partner in the DevTools category. Please tell us what else you need to review the integration, and whether the connection pooler setup [confirm] needs special notes. Disclosure: I am affiliated with Lattice. Thank you, [name]

### 2. Neon docs (106 words; GitHub docs issue or pull request, only after a tested guide exists)
Title: Add Lattice to Schema Migration integrations

Hello Neon docs team,

I am [name], a maintainer of Lattice, an open-source (Apache-2.0) migration CLI for PostgreSQL. I would like to propose a "Get started with Lattice and Neon" page next to the existing Flyway guide (https://neon.com/docs/guides/flyway), written to your guide structure. I have not yet tested Lattice on Neon: the guide, with real commands and output, will be attached as [draft link] before you review anything, and I will state that I work on Lattice. If a docs contribution is not the right route for a third-party tool, please tell me the correct contact. Thank you, [name]

### 3. GitHub Marketplace (110 words; self-serve listing note)
Marketplace listing note (self-serve; nothing to send to GitHub): Action name: [unique name, checked against existing Marketplace names]. Description: "Run Lattice, an open-source database migration CLI, in a workflow: plan a migration, test it in a shadow copy and fail the job on lock-risk checks." Repository: [action repository, public, with action.yml at the root]. Disclosure: published by the Lattice maintainers, the Apache-2.0 project at [repo URL]. Documentation: [docs URL to be written]. Release: tag [version: confirm] and tick "Publish this Action to the GitHub Marketplace" after accepting the Marketplace Developer Agreement. Support route: [issues URL]. Only publish after the Action runs in a real workflow and the example repository passes.

### 4. GitLab CI/CD Catalog (99 words; self-serve note)
CI/CD Catalog note (self-serve; nothing to send to GitLab): Component project: [name, public project with the required directory structure]. Description shown in the catalog: "Run Lattice, an open-source database migration CLI, in a pipeline: plan, test in a shadow copy, apply with automatic rollback." Inputs: [stage, database URL variable: confirm]. Disclosure: maintained by the Lattice team, Apache-2.0, repo [URL]. Documentation: [docs URL to be written]. Example pipeline: [example repo to be created]. Release: tag [version: confirm]; components are versioned from tags. Publish only after the component passes in a real pipeline on GitLab.com, and add the docs page first.

### 5. CircleCI Orb (106 words; self-serve note)
Orb publishing note (self-serve; nothing to send to CircleCI): Orb name: [namespace/lattice, to confirm]. Description: "Run Lattice, an open-source database migration CLI, in CircleCI jobs: plan, test in a shadow copy, apply with automatic rollback." Commands and jobs: [list after building with the orb dev kit]. Disclosure: published by the Lattice maintainers, Apache-2.0, repo [URL]. Docs: [docs URL to be written]. Example config: [example repo to be created]. Request for "Partner" or "Certified" status: ask only after the orb has real usage; criteria not verified in this run. Publish a first public version only after it runs in a real project, and keep the changelog dated.

Docs outline needed first for each partner (since none is documented): prerequisites; connection string for that platform [confirm]; install Lattice; run a plan and a shadow run; apply; rollback demo; known limits; troubleshooting. Each section gets a tested command and a captured output.

## 5. Reciprocal "Works with" page outline (for the Lattice docs)

Title: "Works with" (factual, dated). Rules: only list a partner after its docs page and example repository exist and a test passed.
1. Intro: what "works with" means here (tested connection, not an endorsement), and the date of the last check.
2. Table: Partner | What works | Lattice version tested | Partner product version | Date verified | Docs link | Example repo link | Known limits.
3. One short section per partner: Supabase, Neon, GitHub Actions, GitLab CI, CircleCI (only after each is real).
4. "Not yet supported" list, with partners that are planned labelled as such.
5. How to report a problem and how to ask for another integration.
6. Disclosure line: "Partner listings were requested by the Lattice team."
7. Review cadence: recheck on each Lattice release and each partner's major release; update the date or remove the row.
Currently no rows qualify: the page would be empty, so do not publish it yet.

## 6. Criteria check against "Do not"

- No integration is claimed; all are "not documented".
- No customer or design partner is named.
- Skipped programmes whose criteria the product does not meet: Aiven (channel tiers), Prisma ecosystem (Prisma packages), Railway (deployable templates).

# Example run: Prompt Clusters

A recorded run of `/ai-search-prompt-clusters` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Group our 48 AI prompts into topics and tell me which pages we need. Don't make ten thin pages for ten ways of asking the same thing.

## The result

# Prompt clusters: Lattice (FICTIONAL product; 48 prompts from the prompt-finder test)

MAPPING UNVERIFIED. The site lattice-sample.example is fictional. Fetching `https://lattice-sample.example/sitemap.xml` failed with the read tool ("getaddrinfo ENOTFOUND lattice-sample.example") and with curl (could not resolve host, exit 6). No Lattice page could be opened, so every "existing page" verdict below is "from inventory, not opened". The inventory used is we-written FICTIONAL file an earlier sample run (10 invented page descriptions). The real-world check is therefore still to do: open each page and confirm the verdict before acting.

Inputs: 48 prompts identified by row number (an earlier sample run); intent tiers from an earlier sample run (Tier 3 weight 3, Tier 2 weight 2, Tier 1 weight 1). No volume data is used.

## Method notes

Prompts were normalised (product names and filler removed, core job kept) and grouped by the underlying question, not shared keywords. Example: rows 1, 5, 8, 9, 32 and 36 name different tools or no tool, yet all ask "does a failed migration roll back by itself?" and so form one cluster (K1). 12 clusters, largest has 6 prompts (limit 12).

## Cluster table (sorted by score)

| Cluster | Canonical question | Prompts (numbers) | Count | Score | Existing page URL | Verdict | Action |
|---|---|---|---|---|---|---|---|
| K1 Failed migration: automatic rollback | If a migration fails halfway on postgres or mysql, does the tool roll back automatically and what state is the database left in? | 1, 5, 8, 9, 32, 36 | 6 | 11 | https://lattice-sample.example/blog/auto-rollback | answers partly: explains automatic rollback when checks fail, but not the postgres versus mysql difference or multi-migration batches (from inventory, not opened) | rewrite for direct answer; page type: guide |
| K6 Zero downtime schema changes on postgres | How do I change a postgres schema without downtime while old and new app versions run, including backfills and rollback? | 16, 19, 21, 24, 25, 26 | 6 | 8 | none found | does not answer (no page in inventory) (from inventory, not opened) | new page; page type: guide |
| K2 Rollback strategy: undo versus roll forward | Should we use undo migrations or only roll forward, and how do we roll back a migration that already completed? | 2, 3, 4, 14, 15 | 5 | 8 | https://lattice-sample.example/blog/auto-rollback | answers partly: covers failed runs, not completed migrations or the change-management case (from inventory, not opened) | new page; page type: guide |
| K9 Alternatives to a named tool | What are good alternatives to Flyway, Liquibase, Atlas or Alembic? | 44, 45, 46, 47 | 4 | 8 | https://lattice-sample.example/blog/why-we-built-lattice | does not answer: one paragraph naming Flyway and Liquibase, no comparison (from inventory, not opened) | merge into the comparison page created for K8 (one page with a section per competitor); page type: comparison |
| K5 Previewing and testing a migration before it runs | How can I see lock risk, duration and anti patterns of a postgres migration before deploy, in CI and on a shadow copy? | 13, 28, 29, 34, 35 | 5 | 7 | https://lattice-sample.example/docs/shadow-run | answers partly: covers shadow copy, lock risk and duration; no CI check recipe or plain definition of a shadow migration test (from inventory, not opened) | rewrite for direct answer; page type: docs reference |
| K11 Adopting a new tool: trust, switching and cost | Is a new tool safe to adopt, how do I move from my current tool, and do I need the paid tier? | 23, 27, 43 | 3 | 7 | https://lattice-sample.example/pricing | answers partly: states the open source core and the paid tier, nothing on maturity; switching is covered by the K3 guide (from inventory, not opened) | rewrite for direct answer (add a short paid-tier and maturity answer); page type: FAQ |
| K8 Best tool shortlist for postgres and mysql | What is the best tool for safe postgres schema migrations, and can one open source tool cover postgres, mysql and sqlite? | 37, 40, 41 | 3 | 6 | https://lattice-sample.example/docs/databases | answers partly: lists supported databases, no shortlist or comparison (from inventory, not opened) | new page; page type: comparison |
| K10 Comparing approaches and tools head to head | How do Flyway, Liquibase, Atlas and declarative or zero downtime tools compare for a 60 engineer team? | 17, 18, 48 | 3 | 6 | none found | does not answer (no page in inventory) (from inventory, not opened) | merge into the comparison page created for K8; page type: comparison |
| K7 Running and recovering migrations in deploys | Should migrations run at app startup or as a separate step, and how does a tool recover from an interrupted run? | 20, 22, 30, 31, 33 | 5 | 5 | https://lattice-sample.example/docs/ci | answers partly: shows a GitHub Actions job, nothing on recovery (from inventory, not opened) | rewrite for direct answer; page type: docs reference |
| K3 Edited or applied migrations in another tool | How do I fix a checksum mismatch or re-run an edited migration in Flyway? | 6, 7 | 2 | 4 | none found | does not answer (no page in inventory) (from inventory, not opened) | new page: a migrate-from-other-tools guide that also answers the switching part of K11; page type: guide |
| K4 Postgres lock queue and lock timeouts | Why does an ALTER TABLE block all queries on postgres, and what lock timeout should I use? | 10, 11, 12 | 3 | 3 | https://lattice-sample.example/blog/postgres-lock-types | answers partly: explains lock modes, no timeout recipe (from inventory, not opened) | rewrite for direct answer; page type: guide |
| K12 Governance: approvals, audit and visibility | How do we get approvals, an audit log and platform-wide visibility of every migration? | 38, 42 | 2 | 3 | https://lattice-sample.example/docs/cloud | answers partly: names dashboards, approvals and audit log, no size guidance (from inventory, not opened) | rewrite for direct answer; page type: docs reference |

## Ranking arithmetic

Score = count x average tier weight (equals the sum of the tier weights of its prompts). Notation "n x w" means n prompts of weight w. Counts and tiers come only from the input files.

- K1: count 6 x average weight 1.83 (2x3 + 1x2 + 3x1, weights 3,2,1) = 11
- K6: count 6 x average weight 1.33 (1x3 + 5x1, weights 3,2,1) = 8
- K2: count 5 x average weight 1.60 (1x3 + 1x2 + 3x1, weights 3,2,1) = 8
- K9: count 4 x average weight 2.00 (4x2, weights 3,2,1) = 8
- K5: count 5 x average weight 1.40 (2x2 + 3x1, weights 3,2,1) = 7
- K11: count 3 x average weight 2.33 (2x3 + 1x1, weights 3,2,1) = 7
- K8: count 3 x average weight 2.00 (1x3 + 1x2 + 1x1, weights 3,2,1) = 6
- K10: count 3 x average weight 2.00 (3x2, weights 3,2,1) = 6
- K7: count 5 x average weight 1.00 (5x1, weights 3,2,1) = 5
- K3: count 2 x average weight 2.00 (2x2, weights 3,2,1) = 4
- K4: count 3 x average weight 1.00 (3x1, weights 3,2,1) = 3
- K12: count 2 x average weight 1.50 (1x2 + 1x1, weights 3,2,1) = 3

Total check: 11 + 8 + 8 + 8 + 7 + 7 + 6 + 6 + 5 + 4 + 3 + 3 = 76; clustered prompts 47 + 1 orphan = 48. Where scores tie, the cluster with more prompts is listed first.

## Orphan prompts

- Row 39: "our migration tool quickstart takes about 25 minutes before a first successful run. is that normal, and how do I shorten it?" Fits no cluster because it is an onboarding-time question. Do not ignore it: it maps to https://lattice-sample.example/docs/quickstart (from inventory, not opened; answers partly: lists the steps, offers no way to shorten them), action rewrite for direct answer. Tier 1, weight 1.

## What this implies

- Pages to rewrite (7, all existing in inventory, unverified): /blog/auto-rollback, /blog/postgres-lock-types, /docs/shadow-run, /docs/ci, /pricing, /docs/cloud, /docs/quickstart.
- New pages (4): undo versus roll forward guide (K2), zero downtime guide (K6), one comparison page covering shortlist, alternatives and head to head (K8, K9, K10), migrate-from-other-tools guide (K3, partly K11). The comparison page is deliberately one page for 10 prompts, not ten thin pages.
- Caution on K6: the brief does not say Lattice supports zero downtime changes. Write it as a neutral educational guide (Tier 1 aim) unless the product team confirms a feature.

## Opened URLs

- https://lattice-sample.example/sitemap.xml : attempted, FAILED (DNS not found). Nothing else on the Lattice site was opened.
- No other URLs were opened for this skill; the prompt sources are in the prompt-finder output.

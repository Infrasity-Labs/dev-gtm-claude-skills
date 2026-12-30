# Example run: Intent Tiers

A recorded run of `/ai-search-intent-tiers` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have 48 prompts and we can't track them all. Tier them and tell me which ones to track weekly.

## The result

# Intent tiers: Lattice prompt list (FICTIONAL product; list from the prompt-finder sample run)

Input: 48 prompts from an earlier sample run (public-source and brief-derived prompts; 33 sourced, 15 brief-derived). Product context: `product-brief.md` (FICTIONAL). Lattice is a challenger: 1,900 GitHub stars (sample number), 3 people, competitors Flyway, Liquibase, Atlas, Alembic. Row count is 48, above the 20 row warning threshold, so tiers are not thin overall (but Tier 3 is, see flags). No volume or revenue figures are used.

## Tier definitions

- Tier 1 Awareness: problem and concept questions, no tool named.
- Tier 2 Evaluation: names a product, or asks for a choice among tools (best, alternatives, "X vs Y", "is there a tool that").
- Tier 3 Decision: price, licence, plan limits, compatibility, whether a named product supports something, switching from or to a named product, or a named product's weakness.

## Classification rule (applied in this order, first match wins)

1. Price, licence, limits, compatibility, "does X support Y", switching, a named product's weakness -> Tier 3.
2. Names a product, or asks for a choice among tools -> Tier 2. A plain how-to that merely names a tool is Tier 2.
3. Otherwise -> Tier 1.

## Sanity check and rule change

First pass: the rule was written with Tier 2 tested before Tier 3 ("names a product or asks for a choice -> Tier 2" first). Sanity sample with random seed 20261229 over row numbers 1-48 gave rows 8, 12, 13, 15, 23, 31, 37, 43, 44, 47. Under the original order, row 8 (does TypeORM roll back automatically) and row 43 (do we need a paid platform or is open source enough) disagreed with common sense: row 8 was Tier 2 because it names a product but really asks a support question, and row 43 was Tier 2 because it "asks for a choice among tools" though it is a price question. Row 23 was borderline. That is 2 clear disagreements plus 1 borderline, and known problem rows outside the sample (3: Flyway undo is paid only; 27: switching from alembic) were also mistiered because the naming test fired first. The rule order was swapped (Tier 3 tests first) and all 48 rows were reclassified. Re-read of the same 10 sampled rows under the new rule: 8 Tier 3, 12 Tier 1, 13 Tier 2, 15 Tier 1, 23 Tier 1 (borderline, no named product), 31 Tier 1, 37 Tier 1, 43 Tier 3, 44 Tier 2, 47 Tier 2; 0 clear disagreements, 1 borderline.

## Prompt table

| Prompt # | Prompt | Tier | Reason | Cadence | Target outcome |
|---|---|---|---|---|---|
| 1 | we're thinking of using Flyway with postgresql. when a migration fails do I need to roll it back manually or does it work out of the box, and do the later migrations keep running after a failed one? | 3 | asks whether Flyway supports automatic rollback on postgres (does X support Y) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 2 | how do I roll back migrations using Flyway? we used MyBatis migrations before and it had a down section for each file | 2 | names Flyway; a how-to for a competitor's user, no price, limit or switching signal | weekly (weekly set) | Lattice named in the list |
| 3 | is the Flyway undo command a paid-only feature, and what do teams use instead for rollbacks on a postgres database? | 3 | asks if Flyway undo is paid only (price and limit of a named product) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 4 | should I rely on storage snapshots and tested backups instead of undo migrations for a big postgres database? | 1 | no product named; concept question about backups versus undo | monthly | brand-neutral citation of a Lattice educational page |
| 5 | we use golang migrate with postgres on GCP. if migration 18 of 5 new ones fails, how do I put prod back at version 15 and stop the API deploy? | 2 | names golang migrate; how-to on a named tool | weekly (weekly set) | Lattice named in the list |
| 6 | flyway says "migration checksum mismatch for migration version 0006" after I edited an applied script locally. how do I alter tables without breaking flyway_schema_history? | 2 | names Flyway; how-to for an error | weekly (weekly set) | Lattice named in the list |
| 7 | I edited an already applied flyway migration, should I run repair or just add a new versioned migration? | 2 | names Flyway; how-to choice between repair and new migration | weekly (weekly set) | Lattice named in the list |
| 8 | if an up migration fails in TypeORM on postgres, does the down run automatically or does the transaction roll it back for me? | 3 | asks whether TypeORM rolls back automatically (does X support Y) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 9 | if python manage.py migrate fails in our CI pipeline, is my database back in its previous state or do I need a rollback step? we run postgres | 1 | no tool named in the text (a Django command is used); concept question about failed migrations | monthly | brand-neutral citation of a Lattice educational page |
| 10 | why does a simple ALTER TABLE add column block all my SELECTs on postgres while it waits for its lock? | 1 | no product; problem question | monthly | brand-neutral citation of a Lattice educational page |
| 11 | how do people run migrations on a very busy users table in postgres when the ALTER can never get its ACCESS EXCLUSIVE lock, even with exponential backoff? | 1 | no product; problem question | monthly | brand-neutral citation of a Lattice educational page |
| 12 | what lock timeout should I set for postgres schema changes so a migration fails fast instead of queuing all traffic behind it? | 1 | no product; how-to about lock timeouts | monthly | brand-neutral citation of a Lattice educational page |
| 13 | is there a tool that warns me about zero downtime anti patterns in my postgres migration scripts before I merge? | 2 | asks whether a tool exists (choice among tools) | weekly (weekly set) | Lattice named in the list |
| 14 | do I actually need undoable migrations, or is "the only path is forward" and shipping a fix migration the better practice? | 1 | no product; practice question | monthly | brand-neutral citation of a Lattice educational page |
| 15 | our org requires every change to have a tested rollback. how do we do that for database schema changes? | 1 | no product; process question | monthly | brand-neutral citation of a Lattice educational page |
| 16 | how do I change a postgres schema without downtime when old and new app versions run side by side during a rollout? | 1 | no product; problem question | monthly | brand-neutral citation of a Lattice educational page |
| 17 | is there a declarative or state-based schema migration tool for postgres that also handles views, functions and triggers? | 2 | asks whether a tool category exists (choice among tools) | weekly (weekly set) | Lattice named in the list |
| 18 | we use Liquibase. how does a zero downtime tool like pgroll compare to it? | 2 | names Liquibase and pgroll; comparison | weekly (weekly set) | Lattice named in the list |
| 19 | how do I backfill a new column on a large postgres table without missing data before I drop the old column? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 20 | does a migration tool need to keep running as a service, or does it keep its state in the database? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 21 | does the copy-table-plus-trigger approach to online schema change work on a table with more than 50k queries per second? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 22 | should I run migrations as part of app startup or as a separate deploy step? | 1 | no product; practice question | monthly | brand-neutral citation of a Lattice educational page |
| 23 | how much should I trust a brand new migration tool on a complex postgres schema that already uses triggers? | 1 | no product named; general trust question (borderline Tier 3 weakness, no named product) | monthly | brand-neutral citation of a Lattice educational page |
| 24 | can I roll back a zero downtime postgres migration after it has started, without writing a new migration that undoes it? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 25 | what problem do tools like Flyway not solve for rolling deploys that needs a separate zero downtime migration tool? | 3 | asks what Flyway does not solve (named product's weakness) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 26 | do views in postgres hurt query performance and index use when a migration tool puts them in front of my tables? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 27 | how would I move from alembic or sqitch to a tool that handles zero downtime changes, or do I run both? | 3 | asks about moving from alembic or sqitch (switching) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 28 | how can I see which locks my migration will take in postgres before I deploy, ideally as a comment on the pull request? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 29 | is there something like strong_migrations for non-Rails stacks that checks my postgres migrations in CI? | 2 | names strong_migrations and asks for something like it (choice among tools) | weekly (weekly set) | Lattice named in the list |
| 30 | what happens when a migration fails halfway and the process dies? how does the tool recover the interrupted run? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 31 | if a migration contains an irreversible step, can the tool still roll back automatically? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 32 | does the migration tool run my migration inside a transaction so a failure undoes what it already did on postgres but not on mysql? | 1 | no product; concept question | monthly | brand-neutral citation of a Lattice educational page |
| 33 | how do I re-run or recover a migration step that was sent to the database but not confirmed before the process died? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 34 | our migrations take a table lock in production and we cannot tell beforehand how long they will run. how do we estimate lock risk and duration before applying a schema change on postgres? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 35 | what is a shadow database migration test and how do I run one? | 1 | no product; definition question | monthly | brand-neutral citation of a Lattice educational page |
| 36 | I'm a backend engineer on a 40 person team and our migrations keep failing halfway on mysql. how do I make a failed migration roll back automatically? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 37 | what's a safe workflow for applying schema changes to postgres and mysql from one tool that ships as a single binary? | 1 | no product; workflow question | monthly | brand-neutral citation of a Lattice educational page |
| 38 | we want approvals and an audit log for production schema changes but we only have about 60 engineers. what should we use? | 2 | asks what to use (choice among tools) | weekly (weekly set) | Lattice named in the list |
| 39 | our migration tool quickstart takes about 25 minutes before a first successful run. is that normal, and how do I shorten it? | 1 | no product; how-to (25 minute setup) | monthly | brand-neutral citation of a Lattice educational page |
| 40 | can one open source migration tool cover postgres, mysql and sqlite? | 3 | asks whether one tool covers postgres, mysql and sqlite (compatibility) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 41 | what is the best tool for safe postgres schema migrations? | 2 | asks for the best tool (choice among tools) | weekly (weekly set) | Lattice named in the list |
| 42 | how do we give a platform lead visibility into every migration that ran across all our services? | 1 | no product; how-to | monthly | brand-neutral citation of a Lattice educational page |
| 43 | we're a seed stage startup with 11 engineers. do we need a paid migration platform or is an open source CLI enough? | 3 | asks if a paid platform is needed versus open source (price and fit) | weekly (weekly set) | Lattice named with correct facts and a citation to a Lattice page |
| 44 | what are good alternatives to Flyway for postgres that include automatic rollback? | 2 | alternatives to Flyway (names a product) | weekly (weekly set) | Lattice named in the list |
| 45 | what are alternatives to Liquibase that don't need XML or YAML changelogs? | 2 | alternatives to Liquibase (names a product) | weekly (weekly set) | Lattice named in the list |
| 46 | what are alternatives to Atlas for versioned migrations with a shadow database check? | 2 | alternatives to Atlas (names a product) | weekly (weekly set) | Lattice named in the list |
| 47 | what are alembic alternatives if we're not a Python shop? | 2 | alternatives to Alembic (names a product) | weekly (weekly set) | Lattice named in the list |
| 48 | flyway vs liquibase vs atlas for a 60 engineer team on postgres | 2 | X vs Y vs Z comparison (names products) | weekly (weekly set) | Lattice named in the list |

Prompt # is the row number from the prompt-finder output (a number from 1 to 48, so every prompt appears exactly once).

## Count per tier

| Tier | Count | Share of 48 | Cadence |
|---|---|---|---|
| Tier 1 Awareness | 26 | 54% | monthly |
| Tier 2 Evaluation | 15 | 31% | weekly |
| Tier 3 Decision | 7 | 15% | weekly |

## Weekly set and cut line

Weekly set = all Tier 3 (7) + all Tier 2 (15) = 22 prompts, which is inside the 20 to 30 cap. Cut line: every Tier 2 and Tier 3 prompt is tracked weekly because 22 fits the cap; no Tier 2 prompt was dropped. If the list grows past 30 weekly prompts, drop in this order: Tier 2 how-to prompts that only name a competitor (rows 2, 5, 6, 7) first, then Tier 2 prompts with no Lattice-relevant answer. Tier 1 (26 prompts) is monthly; its 26 prompts are not tracked weekly.

Weekly prompt numbers: 1, 2, 3, 5, 6, 7, 8, 13, 17, 18, 25, 27, 29, 38, 40, 41, 43, 44, 45, 46, 47, 48.

## Strategy flags

1. Tier 3 is thin: 7 of 48 prompts (15%). Public threads rarely carry decision prompts, so the finder list underrepresents pricing, security and switching questions. Merge in the ranked buyer questions (ai-search-buyer-questions output, which has 31 mostly Tier 3 prompts: pricing, security, support, references) before tracking starts. Based on the list alone, there is no Tier 3 prompt about Lattice pricing or security.
2. Based on sample data (`answers-log.md`): the sample covers prompts equal to our rows 41 (best tool for safe postgres schema migrations, Tier 2) and 48 (flyway vs liquibase vs atlas, Tier 2). Lattice was named in 1 of 3 engine answers for the first and 1 of 2 (no link) for the second, only by Perplexity. Tier 2 mention is weak; no Tier 3 prompt appears in the log at all, so Tier 3 performance is unknown, not zero.
3. Rows 2, 5, 6, 7 are Tier 2 how-to prompts from competitor users (Flyway, golang migrate). There is no "migrate from Flyway" page in the product brief; a Tier 3 switching page is missing.
4. Tier 1 is the largest tier (26 prompts, mostly lock and rollback concepts). Sample data shows a Lattice blog page (`/blog/auto-rollback`) already cited for a rollback prompt, so Tier 1 is the cheapest place to win; keep monthly tracking rather than dropping it.
5. No Tier 3 page exists for the 600 USD pilot and 40 USD per seat pricing question in the brief (row 43 asks it); prompts like it have no answer page that we know of (site not reachable, not verified).

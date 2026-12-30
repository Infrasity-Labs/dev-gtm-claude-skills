# Example run: Pain Map

A recorded run of `/devrel-pain-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Here is everything we have heard from developers recently: three interviews, a week of Discord, and 15 feedback items from GitHub, support, sales and a conference. Tell me what hurts most, in order, and who should act.

## The result

# Pain map: Lattice developers (based on sample data, all fictional)

Date: 2026-12-29. Every person, quote and count below comes from the three sample files. Counts are small samples, not market statistics.

## Sources used

| Id prefix | File | Channel |
|---|---|---|
| INT-1, INT-2, INT-3 | interview-notes.md (Priya, Marcus, Dana) | interview |
| DC | community-export.md (one week, handle plus day and time) | Discord |
| F01 to F15 | feedback-items.md | GitHub issue, Discord, sales call, support email, conference chat (as labelled per item) |

Three raw sources, so the map is not provisional. Segments are inferred (labelled "inferred"): hands-on engineer, platform lead, ORM-bound app developer.

Counting rules applied: one handle or participant counts once across files. Where two anonymous reports look like the same person or company, they are counted once and flagged. Examples: DC li_wen and F03 (same handle); DC kai_dev and F11 (same handle); INT-3 Dana (25-person SaaS) and F15 (prospect, SaaS, 25 eng, quickstart failed at config step) counted once for the config pain; INT-2 Marcus (140-person logistics) and F04 (design partner, logistics, 140 eng) counted once; DC sam_b and F05 (paying team, 90 GB table, "no space left") counted once for the shadow-run pain. These identity links are inferred, not confirmed.

## Ranked pain table

Ranked by distinct people, then severity (blocked > slowed > annoyed), then earlier journey stage. Channels are distinct kinds of source.

| Rank | Pain (in developer words) | Stage | People | Channels | Source ids | Severity | Confidence |
|---|---|---|---|---|---|---|---|
| 1 | "`lattice init` cannot find my config, and the quickstart fails there" | install / first run | 3 (kai_dev, F01 user, Dana=F15) | 4 (Discord, GitHub, interview, sales call) | DC Mon 09:40, F01, INT-3, F15 | blocked | High |
| 2 | "I cannot roll back a migration that already passed checks" | production | 3 (li_wen, sam_b, Marcus) | 2 (Discord, interview) | DC Tue 11:03, DC Tue 11:20, F03, INT-2 | slowed | Medium |
| 3 | "I want the plan as JSON for my approval bot" | team rollout | 3 (li_wen, F02 user, F13 user) | 2 (Discord, GitHub) | DC Thu 13:10, F02, F13 | slowed | Medium |
| 4 | "Lattice crashes on Windows line endings" | first run | 2 (F10 user, F14 customer) | 2 (GitHub, support email) | F10, F14 | blocked | Medium |
| 5 | "I cannot tell whether Lattice replaces my current tool or works with it" | evaluate | 2 (F12 attendee, Dana) | 2 (conference chat, interview) | F12, INT-3 | slowed | Medium |
| 6 | "Lock risk says HIGH for adding a nullable column" | first run | 2 (omar_r, F06 user) | 2 (Discord, GitHub) | DC Thu 09:15, F06 | slowed | Medium |
| 7 | "Is there a GitHub Actions sample?" | team rollout | 2 (ruth_ops, F08 prospect) | 2 (Discord, sales call) | DC Tue 08:30, F08 | slowed | Medium |
| 8 | "Shadow run needs 2x disk or never finishes on huge tables, and the docs do not say" | first run | 1 (sam_b=F05, flagged, maybe 2) | 2 (Discord, support email) | DC Mon 14:22, DC Fri 15:48, F05, F07 | blocked | Medium |
| 9 | "I need approvals and an audit log before I can roll this out beyond one team" | team rollout | 1 (Marcus=F04, flagged) | 2 (interview, sales call) | INT-2, F04 | slowed | Medium |

Row 8 and 9 have Medium confidence by channel count but only one person each; read them as "reported twice by one account", not as widespread.

## Top 5 detail

### 1. Config path breaks the first run (High)
- What is happening: the default config path is `./config/lattice.yaml`, so a `lattice.yaml` in the repo root is ignored. Newcomers hit it at step 3 of the quickstart.
- Who feels it: hands-on engineers evaluating (inferred segment).
- Best quote: "`lattice init` fails with "config not found" even though lattice.yaml exists" (DC, kai_dev, Mon 09:40). Also F01: "`lattice init` ignores lattice.yaml in repo root, expects ./config/lattice.yaml. Bug or docs?"
- Function that can act: docs and product.
- First action: change the quickstart step to show the exact path (or `--config`, as ruth_ops answered in DC Mon 10:05), then ask product to make the error message print the path it looked in.

### 2. No answer for rolling back after checks pass (Medium)
- What is happening: docs only mention automatic rollback; people with an already-applied migration have no documented path.
- Who feels it: engineers and a platform lead (inferred).
- Best quote: "How do I roll back a migration that already passed checks?" (DC, li_wen, Tue 11:03); Marcus: rollback story is "write a down migration and hope" (INT-2).
- Function: docs first, product if the capability is missing.
- First action: engineer confirms whether a manual rollback exists; docs publish the answer; if not, log a product item.

### 3. Plan output as JSON (Medium)
- What is happening: users want to post the plan to an approval bot and want an exit code when lock risk is high.
- Who feels it: platform-minded engineers (inferred).
- Best quote: "Plan output as JSON please, we want to post it to our approval bot." (F02); F13 adds "Also want exit code 2 when lock risk is high."
- Function: product.
- First action: product triages F02 and F13 together as one request and replies on the issues with a yes, no or maybe.

### 4. Crash on Windows line endings (Medium)
- What is happening: a panic when a migration file has CRLF line endings; a paying team says Windows developers are blocked.
- Who feels it: Windows developers on at least one paying team.
- Best quote: "Panic on CRLF files, blocked our Windows developers." (F14); stack trace in F10.
- Function: product (bug), community (reply to the issue).
- First action: product fixes or documents a workaround; community replies to F10 with status. Largest customer impact per person in this set.

### 5. Replace or sit beside? (Medium)
- What is happening: site and docs do not say how Lattice relates to Flyway or an ORM migration tool.
- Who feels it: evaluators at conferences and ORM-bound app developers (inferred).
- Best quote: "Does this replace Flyway or work with it? Hard to tell from the site." (F12). Dana, INT-3: could not tell whether Lattice replaces the ORM migration tool or sits beside it (paraphrase).
- Function: content and docs.
- First action: write a one-page "Lattice alongside your current tool" doc, with competitor facts taken from each tool's own docs.

## Watchlist (Low: one channel)

| Pain | Source ids | People | Note |
|---|---|---|---|
| "Is SQLite production ready? No criteria in the docs" | DC Wed 17:01, F11 | 1 (kai_dev) | One person asked twice; same channel. |
| "Approvals email goes to spam" | F09 | 1 | Support email only; may be an SPF setting. |
| "How do I install" | DC Fri 10:02 | 1 (newuser99) | One-line question; could be a docs-findability signal. |
| "I never know how long a migration will take until it is running" | INT-1 | 1 (Priya) | Strong story (11 minute lock) but interview only. |
| "Staging copy is 5 percent of prod, timings useless" | INT-1 | 1 | Interview only. |
| "No one can tell which statements lock when reading SQL in a PR" | INT-1 | 1 | Interview only. |
| "Autogenerate misses things, I hand edit revisions" | INT-3 | 1 | About Alembic, not Lattice. |

## Evidence table

| Id | Source and line | Quote or close paraphrase | Segment (inferred) |
|---|---|---|---|
| E1 | INT-1 | ALTER TABLE exclusive lock for 11 minutes on a 400 GB table; payments API timed out | hands-on engineer |
| E2 | INT-1 | "I never know how long a migration will take until it is already running." | hands-on engineer |
| E3 | INT-1 | Reviews by reading SQL in PRs; no one can tell which statements lock | hands-on engineer |
| E4 | INT-1 | Staging data is 5 percent of production so timings useless | hands-on engineer |
| E5 | INT-2 | Wants approval step and audit trail; today a spreadsheet and Slack channel | platform lead |
| E6 | INT-2 | Rollback story is "write a down migration and hope" | platform lead |
| E7 | INT-2 | Dropped a tool because setup took more than a day; "If it takes me more than 30 minutes to see a result I move on." | platform lead |
| E8 | INT-3 | Autogenerate misses things (Alembic) | ORM-bound app developer |
| E9 | INT-3 | Could not tell whether Lattice replaces the ORM tool or sits beside it | ORM-bound app developer |
| E10 | INT-3 | Quickstart step 3 config file path error, lost 15 minutes | ORM-bound app developer |
| E11 | DC Mon 09:40 | kai_dev: "`lattice init` fails with "config not found" even though lattice.yaml exists" | hands-on engineer |
| E12 | DC Mon 10:05 | ruth_ops answers: use `--config`, default path is ./config/lattice.yaml | helper, platform |
| E13 | DC Mon 14:22 | sam_b: shadow run on a 90 GB table never finished, is there a size limit? | hands-on engineer |
| E14 | DC Tue 08:30 | ruth_ops: anyone using Lattice with GitHub Actions? would love a sample workflow | platform |
| E15 | DC Tue 11:03 | li_wen: how do I roll back a migration that already passed checks? | hands-on engineer |
| E16 | DC Tue 11:20 | sam_b: same question, docs only mention automatic rollback | hands-on engineer |
| E17 | DC Wed 17:01 | kai_dev: is SQLite support production ready? | hands-on engineer |
| E18 | DC Thu 09:15 | omar_r: lock risk says HIGH for adding a nullable column, bug? | hands-on engineer |
| E19 | DC Thu 13:10 | li_wen: any way to export the plan as JSON for our approval bot? | hands-on engineer |
| E20 | DC Fri 10:02 | newuser99: how do I install | unknown |
| E21 | DC Fri 15:48 | sam_b: shadow run needs 2x disk; fixed by freeing space; maybe add to docs? | hands-on engineer |
| E22 | F01 | init ignores lattice.yaml in repo root, expects ./config/lattice.yaml | ext user |
| E23 | F02 | Plan output as JSON, approval bot | ext user |
| E24 | F03 | li_wen roll back after checks (same person as E15) | hands-on engineer |
| E25 | F04 | design partner (logistics, 140 eng): need approvals and audit log beyond one team | platform lead (likely Marcus) |
| E26 | F05 | paying team: shadow run "no space left on device" on 90 GB table, needs 2x disk | customer (likely sam_b) |
| E27 | F06 | lock risk HIGH for ADD COLUMN NULL on Postgres 15, should be LOW | ext user |
| E28 | F07 | sam_b: shadow run never finishes on very large tables, size limit or sampling? | hands-on engineer |
| E29 | F08 | prospect (fintech, 60 eng): GitHub Actions sample workflow | prospect |
| E30 | F09 | paying team: dashboard approvals email goes to spam, SPF? | customer |
| E31 | F10 | panic with Windows line endings, stack trace attached | ext user |
| E32 | F11 | kai_dev: SQLite beta, no criteria (same person as E17) | hands-on engineer |
| E33 | F12 | conference attendee: "Does this replace Flyway or work with it? Hard to tell from the site." | evaluator |
| E34 | F13 | ext user: plan as JSON +1, exit code 2 when lock risk is high | ext user |
| E35 | F14 | paying team: "Panic on CRLF files, blocked our Windows developers." | customer |
| E36 | F15 | prospect (SaaS, 25 eng): "Quickstart took me 25 minutes and failed at config step." | prospect |

Not used as pain evidence: DC Wed 16:45 (dana_k blog post, a showcase), DC Fri 10:30 (font chat), DC Sat 12:00 (spam). Pain types: setup (1, 8), comprehension (5, watchlist), missing capability (2, 3, 9), reliability (4, 6), trust or risk (2, 6), team process (3, 7, 9).

## Unknowns

| Question the evidence cannot answer | Cheapest way to find out |
|---|---|
| How many of the 310 monthly signups (sample) hit the config error? | Docs analytics or a funnel check on the quickstart step 3 page; add a step-level event. |
| Are Dana and F15, Marcus and F04, sam_b and F05 the same people? | Ask the support and sales owners; check the CRM. |
| Does a manual rollback exist after checks pass? | Ask an engineer; one 15 minute check. |
| Is lock risk HIGH for a nullable column wrong or intended (omar_r, F06)? | Engineer reproduces on Postgres 15; reply on the issue. |
| Do Windows users form a large share of the audience? | One survey item (stack and OS) in the next survey. |
| How common are very large tables among users? | Survey item on largest table size band. |

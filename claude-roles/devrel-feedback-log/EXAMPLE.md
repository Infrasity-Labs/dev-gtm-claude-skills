# Example run: Feedback Log

A recorded run of `/devrel-feedback-log` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Log all developer feedback we got in November. Dedupe it and tell me what the top complaints are and who should own them.

## The result

# Feedback log (sample run, based on sample data)

## Period and sources
- Period: November 2026 for F items (dates in sample); the Discord export covers one week with the week not stated (Mon to Sat), so its dates are day and time only.
- Sources: feedback-items.md (F01 to F15, five source types) and community-export.md (15 messages, ids D01 to D15 in export order). All FICTIONAL. No external pages were needed or opened.
- Counting rules: a person is counted once per theme. Items whose author is only "ext user" have no identity, so each is counted as one distinct author (an assumption; see Gaps). Staff contact data is not stored.

## Tag taxonomy
- Class (one primary): bug, feature request, docs problem, question, praise, pricing and packaging, noise.
- Product area: install, config, plan, shadow run, rollback, integrations, cloud dashboard, databases supported.
- Journey stage: evaluate, install/first run, integrate, operate, roll out, advocate.

## Item table (30 items, each once, original text kept)
| id | source | date | author type | class | area / stage | theme | verbatim text |
|---|---|---|---|---|---|---|---|
| F01 | GitHub issue #212 | 2026-11-03 | external user | docs problem | config / install/first run | T1 | `lattice init` ignores lattice.yaml in repo root, expects ./config/lattice.yaml. Bug or docs? |
| F02 | GitHub issue #219 | 2026-11-06 | external user | feature request | plan / integrate | T4 | Plan output as JSON please, we want to post it to our approval bot. |
| F03 | Discord #help | 2026-11-09 | external user | docs problem | rollback / operate | T3 | How do I roll back a migration that already passed checks? Docs only mention automatic rollback. |
| F04 | Sales call | 2026-11-10 | design partner | feature request | cloud dashboard / roll out | T5 | We need approvals and an audit log before we can roll out beyond one team. Cloud pilot is fine. |
| F05 | Support email | 2026-11-12 | paying team | bug | shadow run / operate | T2 | Shadow run fails with "no space left on device" on a 90 GB table. Needs 2x disk, not documented. |
| F06 | GitHub issue #224 | 2026-11-14 | external user | bug | plan / evaluate | T7 | Lock risk shows HIGH for ADD COLUMN NULL on Postgres 15. Should be LOW. |
| F07 | Discord #help | 2026-11-15 | external user | question | shadow run / operate | T2 | Shadow run never finishes on very large tables. Is there a size limit or a sampling option? |
| F08 | Sales call | 2026-11-17 | prospect | feature request | integrations / evaluate | T10 | Do you integrate with GitHub Actions? We would like a sample workflow. |
| F09 | Support email | 2026-11-18 | paying team | bug | cloud dashboard / operate | T6 | Dashboard approvals email goes to spam. SPF issue? |
| F10 | GitHub issue #231 | 2026-11-20 | external user | bug | plan / first run | T8 | Crash (panic) when migration file has Windows line endings. Stack trace attached. |
| F11 | Discord #general | 2026-11-21 | external user | docs problem | databases supported / evaluate | T9 | Is SQLite support production ready? Docs say beta but no criteria. |
| F12 | Conference chat | 2026-11-22 | external user (conference attendee) | docs problem | integrations / evaluate | T11 | Does this replace Flyway or work with it? Hard to tell from the site. |
| F13 | GitHub issue #236 | 2026-11-24 | external user | feature request | plan / integrate | T4 | Plan as JSON, +1. Also want exit code 2 when lock risk is high. |
| F14 | Support email | 2026-11-25 | paying team | bug | plan / operate | T8 | Panic on CRLF files, blocked our Windows developers. |
| F15 | Sales call | 2026-11-26 | prospect | docs problem | config / install/first run | T1 | Quickstart took me 25 minutes and failed at config step. |
| D01 | Discord #introductions | Mon 09:12 (week not stated) | kai_dev (external user) | noise | n/a / evaluate | T14 | hi, new here, evaluating Lattice for a MySQL 8 shop |
| D02 | Discord #help | Mon 09:40 (week not stated) | kai_dev (external user) | question | config / install/first run | T1 | `lattice init` fails with "config not found" even though lattice.yaml exists |
| D03 | Discord #help | Mon 10:05 (week not stated) | ruth_ops (external user) | docs problem | config / install/first run | T1 | you probably need --config, the default path is ./config/lattice.yaml not ./lattice.yaml |
| D04 | Discord #help | Mon 14:22 (week not stated) | sam_b (external user) | question | shadow run / operate | T2 | shadow run on a 90 GB table never finished, is there a size limit? |
| D05 | Discord #general | Tue 08:30 (week not stated) | ruth_ops (external user) | feature request | integrations / evaluate | T10 | anyone using Lattice with GitHub Actions? would love a sample workflow |
| D06 | Discord #help | Tue 11:03 (week not stated) | li_wen (external user) | question | rollback / operate | T3 | how do I roll back a migration that already passed checks? |
| D07 | Discord #help | Tue 11:20 (week not stated) | sam_b (external user) | question | rollback / operate | T3 | same question, docs only mention automatic rollback |
| D08 | Discord #showcase | Wed 16:45 (week not stated) | dana_k (external user) | praise | integrations / advocate | T12 | wrote a blog post on moving from Alembic to Lattice, link in thread (disclosed: personal blog, no affiliation) |
| D09 | Discord #general | Wed 17:01 (week not stated) | kai_dev (external user) | question | databases supported / evaluate | T9 | is SQLite support production ready? |
| D10 | Discord #help | Thu 09:15 (week not stated) | omar_r (external user) | question | plan / evaluate | T7 | lock risk says HIGH for adding a nullable column, is that a bug? |
| D11 | Discord #help | Thu 13:10 (week not stated) | li_wen (external user) | feature request | plan / integrate | T4 | any way to export the plan as JSON for our approval bot? |
| D12 | Discord #general | Fri 10:02 (week not stated) | newuser99 (external user) | question | install / evaluate | T13 | how do I install |
| D13 | Discord #off-topic | Fri 10:30 (week not stated) | ruth_ops (external user) | noise | n/a / n/a | T14 | what is everyone's favorite terminal font |
| D14 | Discord #help | Fri 15:48 (week not stated) | sam_b (external user) | docs problem | shadow run / operate | T2 | closing the loop, shadow run needs 2x disk; fixed by freeing space. maybe add to docs? |
| D15 | Discord #general | Sat 12:00 (week not stated) | spam_acct (external user) | noise | n/a / n/a | T14 | CHEAP SEO SERVICES click here |

## Theme table
| theme | description | item ids | distinct authors | distinct sources | sources | impact signals (from item text) | owner | next step |
|---|---|---|---|---|---|---|---|---|
| T1 | Config default path is ./config/lattice.yaml, not ./lattice.yaml | F01, F15, D02, D03 | 4 | 3 | GitHub, sales call, Discord | blocks adoption (F15: quickstart failed at config step); workaround exists (D03: pass --config) | docs | Fix quickstart step 3 and config reference; decide in engineering whether to also read ./lattice.yaml (F01 asks bug or docs). |
| T2 | Shadow run fails or never finishes on very large tables; needs 2x disk, not documented | F05, F07, D04, D14 | 2 | 2 | support email, Discord | affects paying team (F05); workaround exists (D14: free disk space) | docs then engineering | Document 2x disk (F05, D14); engineering to answer size limit or sampling (F07, D04). |
| T3 | Rolling back a migration that already passed checks is undocumented | F03, D06, D07 | 2 | 1 | Discord | no workaround stated | docs / product | Docs recipe for manual rollback; product to confirm whether a command exists. |
| T4 | Machine-readable plan output (JSON, exit codes) to feed approval bots | F02, F13, D11 | 3 | 2 | GitHub, Discord | no workaround stated (F13 +1 on F02) | product | Spec JSON plan output and a lock-risk exit code; reply to #219 and #236. |
| T5 | Approvals and audit log needed to roll out beyond one team | F04 | 1 | 1 | sales call | blocks roll-out beyond one team; design partner; Cloud pilot acceptable | product / sales | Confirm Cloud approvals and audit log coverage with the design partner. |
| T6 | Cloud approvals email lands in spam (possible SPF issue) | F09 | 1 | 1 | support email | affects paying team | engineering | Check SPF and DKIM for the sending domain. |
| T7 | Lock risk shows HIGH for adding a nullable column (suspected false positive) | F06, D10 | 2 | 2 | GitHub, Discord | none stated | engineering | Reproduce on Postgres 15 and MySQL 8; confirm whether a bug or expected. |
| T8 | Panic on migration files with Windows line endings (CRLF) | F10, F14 | 2 | 2 | GitHub, support email | blocks Windows developers; affects paying team; stack trace attached to F10 | engineering | Fix and add regression test; send to bug digest as S2. |
| T9 | SQLite support: no production-ready criteria | F11, D09 | 1 | 1 | Discord | none stated | docs / product | Publish beta exit criteria. Possible the same message as F11 (dates differ in format); counted once. |
| T10 | Sample GitHub Actions workflow | F08, D05 | 2 | 2 | sales call, Discord | prospect interest only | docs / community | Docs recipe with a workflow file. |
| T11 | Unclear whether Lattice replaces or works with Flyway | F12 | 1 | 1 | conference chat | none stated | docs / marketing | Comparison page, sourced from competitor docs. |
| T12 | Community content: Alembic to Lattice blog post (positive) | D08 | 1 | 1 | Discord | none; disclosed non-affiliated post | community | Thank the author; candidate for the champion list. |
| T13 | How to install (newcomer question) | D12 | 1 | 1 | Discord | none stated | docs | Check install page findability. |
| T14 | Noise: introductions, off-topic, spam | D01, D13, D15 | 3 | 1 | Discord | none | community | Spam removal for D15; D01 greeted. |

## Top 5 summary (distinct authors, then impact signal, then source count)
1. T1 config default path: 4 distinct authors, 3 sources (GitHub, sales call, Discord). The only theme in 3 or more sources, so the strongest. One prospect already failed at this step (F15).
2. T4 plan as JSON and exit codes: 3 authors, 2 sources (GitHub, Discord).
3. T8 CRLF panic: 2 authors, 2 sources; blocks Windows developers and hits a paying team (F14).
4. T2 shadow run on large tables: 2 authors, 2 sources; hits a paying team (F05); a workaround exists (D14).
5. T7 false HIGH lock risk: 2 authors, 2 sources (tie-break by earliest item; T10 and T3 have the same signal count and came later).
Note: T5 (approvals and audit log) has one author but a design partner blocked on roll-out (F04); it is strategic despite the low count.

## Gaps
- Anonymous "ext user" authors may overlap; distinct-author counts could be lower.
- No product version, OS or database version in F05, F06, F10 (needed for bug digest).
- Discord export week and year not stated; F11 and D09 may be the same message.
- F04 and F08 and F15 are sales notes, not verbatim customer text.
- Original classification list had no value for introductions and spam, so a "noise" class was used.

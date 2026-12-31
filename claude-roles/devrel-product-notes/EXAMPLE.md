# Example run: Product Notes

A recorded run of `/devrel-product-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the monthly voice-of-developer memo for our founder and PM. They want decisions, not a data dump.

## The result

# Product notes: November 2026 (sample run, based on sample data)

Audience: founder, product lead, engineering manager. Data is FICTIONAL (feedback-items.md F01 to F15, community-export.md D01 to D15, product-brief.md). Lattice 1.0 with shadow run ships in six weeks. This is the first memo, so there is no follow-up from last month.

## Decisions needed
| decision | by when | owner | default if nobody decides |
|---|---|---|---|
| Should `lattice init` also read ./lattice.yaml, or do we only fix the docs? | before the 1.0 docs freeze, week 2 | product lead | docs-only fix, default path stays ./config/lattice.yaml |
| Add a disk preflight check to shadow run before 1.0? | week 2 | engineering manager | ship 1.0 with the 2x disk note in docs only |
| Spec JSON plan output plus a lock-risk exit code? | next planning meeting | product lead | no spec; keep a docs note that it is not supported |
| Fix the CRLF panic in the 1.0 milestone? | this week | engineering manager | fix lands after 1.0 |

## Themes
**1. The first run fails at the config step (adoption blocker, 25 minute quickstart).** Problem: the default config path is ./config/lattice.yaml, not ./lattice.yaml, and people fail at it. Evidence: 4 distinct authors, 3 sources (F01 GitHub, F15 sales call, D02 and D03 Discord). Quotes: F15 "Quickstart took me 25 minutes and failed at config step." F01 "`lattice init` ignores lattice.yaml in repo root, expects ./config/lattice.yaml. Bug or docs?" Affected: new evaluators, a prospect already lost time. If nothing changes: the 25 minute quickstart stays and prospects stop early. Recommend: fix the docs and quickstart now (DevRel); alternative: make init read both paths (engineering).
**2. Shadow run, the 1.0 headline, fails on very large tables (launch risk).** Evidence: 2 authors, 2 sources, 4 items (F05, F07, D04, D14); a paying team is affected. Quotes: F05 "Shadow run fails with "no space left on device" on a 90 GB table. Needs 2x disk, not documented." F07 "Shadow run never finishes on very large tables. Is there a size limit or a sampling option?" If nothing changes: first launch users hit an undocumented limit. Recommend: document 2x disk now, add a preflight check; alternative: sampling after 1.0.
**3. Approval workflows need machine-readable plans and an audit trail.** Evidence: F02, F13 and D11 (3 authors, 2 sources) want JSON plan output; F04 (design partner, 1 author) needs approvals and audit log. Quotes: F13 "Also want exit code 2 when lock risk is high." F04 "We need approvals and an audit log before we can roll out beyond one team. Cloud pilot is fine." If nothing changes: a design partner stays on one team. Recommend: spec the exit code and JSON output; alternative: a docs recipe for parsing text output. Confirm that Lattice Cloud already covers F04 (brief lists approvals and audit log).
**4. A crash blocks Windows developers.** Evidence: F10 (GitHub) and F14 (paying team): 2 authors, 2 sources. Quotes: F14 "Panic on CRLF files, blocked our Windows developers." F10 "Crash (panic) when migration file has Windows line endings. Stack trace attached." If nothing changes: a paying team stays blocked. Recommend: fix before 1.0; alternative: document a workaround after engineering confirms one.

## DevRel actions vs product actions
| action | type | suggested owner | date |
|---|---|---|---|
| Correct the config path in quickstart and config reference | DevRel | DevRel | week 1 |
| Write the 2x disk note on the shadow run page and a GitHub Actions recipe | DevRel | DevRel | week 2 |
| Answer the rollback-after-checks question (F03, D06, D07) with a docs page | DevRel (after engineering confirms the path) | DevRel | week 3 |
| Config path decision, disk preflight, JSON plan and exit code, CRLF fix | Product or engineering only | product lead / engineering manager | per decision table |

## Follow-up on last month
First memo: no earlier asks. Heard and not acted on yet (with reasons): lock risk false HIGH for a nullable ADD COLUMN (F06, D10; needs reproduction first), approval emails in spam (F09; one author, engineering to check SPF), SQLite production criteria (F11, D09; one author), unclear relation to Flyway (F12; one author, a comparison page is a DevRel task).

## Sentiment summary
Mostly friction, little hostility. Positive signal: a community member wrote an Alembic to Lattice post (D08) and a customer closed the loop politely on a disk problem (D14). Risk: evaluators leave early (F15), and the launch feature is the one showing most operational problems (theme 2). Evidence ids are in the appendix.

## Appendix and data quality
Item ids by theme: 1 = F01, F15, D02, D03; 2 = F05, F07, D04, D14; 3 = F02, F13, D11, F04; 4 = F10, F14; not acted on = F06, D10, F09, F11, D09, F12, F03, D06, D07, F08, D05. Data quality: 30 items from one month, small samples; anonymous "ext user" authors may overlap; no product versions in F05, F06, F10; Discord week not stated; F04 and F15 are sales-call notes, not verbatim customer text. Counts are not trends.

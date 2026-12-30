# Example run: Ticket Deflection

A recorded run of `/docs-ticket-deflection` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Did our docs changes deflect tickets? Tickets are data/support-tickets.csv and signals/support-tickets-previous-90-days.csv, changes shipped are signals/docs-changes-shipped.csv, cost per ticket is in signals/support-cost.md.

## The result

# Ticket deflection: did our docs changes help?

Date: 2026-12-30. Lattice and all data here (tickets, cost, docs changes) are made up sample data.

**Short answer: no deflection can be claimed yet.** Counts moved the right way for lock risk (2 to 1) and shadow copy (3 to 1), but the numbers are tiny, the "after" windows are short, the new approvals page was followed by *more* approvals tickets, and a release (1.0.0-rc1) landed in the same period. Falling volume alone is not deflection, and total volume actually rose.

## Inputs used
- `signals/support-tickets-previous-90-days.csv`: 18 tickets, 2026-08-06 to 2026-10-29 (ids 100-117).
- `data/support-tickets.csv`: 18 tickets, 2026-11-03 to 2026-11-20 (ids 1-18).
- `signals/docs-changes-shipped.csv`: 3 changes (2026-09-20, 2026-10-05, 2026-10-05).
- `signals/support-cost.md`: 14 USD per ticket (team's own estimate), about 0.25 support hours per ticket.
- Gap: no ticket data for 2026-10-30 to 2026-11-02 (4 days) and none after 2026-11-20. Total: 36 tickets over a 107-day span.
- Not available: help-page sessions, share of tickets where the agent replied with a docs link, user counts, the 1.0.0-rc1 release date (only that it is after 0.9.2 and the changelog was updated 2026-10-30).

## 1. Classification (as of when each ticket was asked)
Tags: **repair** = a page existed but was wrong/incomplete; **new** = no page covers it; **existing OK** = an adequate page existed; **not docs** = not a docs matter.

| Class | Previous 90 days | Current | Total |
| --- | --- | --- | --- |
| Repair (page exists, wrong/incomplete) | 16 | 15 | 31 |
| New page needed | 1 | 3 | 4 |
| Existing page adequate | 1 | 0 | 1 |
| Not a docs matter | 0 | 0 | 0 |
| **Total** | **18** | **18** | **36** |

Check: 31 + 4 + 1 + 0 = 36 (matches 18 + 18).

- New: 116, 2, 16 (GitHub Actions), 15 (no upgrade guide to 1.0 rc).
- Existing OK: 109 (MySQL has no transactional DDL; stated on `/docs/mysql`).
- Repair (previous): 100-108, 110-115, 117. Includes 101, 102, 107, 117 (shadow copy permissions / data copy), fixed by the 2026-10-05 rewrite, but 117 was asked afterwards. 110, 111: asked after the approvals page shipped, which does not explain who can approve.
- Repair (current): 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18.
- Judgement calls: no ticket was tagged "not docs". 8 (docker), 3 and 18 (MySQL 8) may also need a product answer first. Tagging is mine, from reading the pages, and is open to review.

## 2. Deflection indicators
1. Tickets per category per month before/after a fix (table in section 3, tracker in section 7).
2. Help-page sessions followed by no ticket. **Not measurable now**: no session data supplied.
3. Share of tickets where the agent replied with a docs link. **Not measurable now**: no reply data in the ticket files.
4. Also tracked here: repeat tickets on the exact question a fix targeted, after the ship date.

## 3. Before and after per shipped fix (equal windows)
Windows are 45 days either side of the ship date, chosen as the longest equal pair the data allows (before data starts 2026-08-06).

| Fix (ship date) | Before window | Tickets before | After window | Tickets after | Targeted-question tickets after |
| --- | --- | --- | --- | --- | --- |
| New `/docs/cloud/approvals` (2026-09-20) | 08-06 to 09-19 (45 d) | 0 | 09-20 to 11-03 (45 d) | 2 (110, 111) | 2: both in the first 6 days (09-22, 09-26), none later; 13 (11-15) asks notifications, not targeted |
| Shadow copy rewrite (2026-10-05) | 08-21 to 10-04 (45 d) | 3 (105, 107, 112) | 10-05 to 11-18 (45 d, 4-day data gap 10-30 to 11-02) | 1 (117) | 1: 117 still asks about createdb, which the page states; targeted tickets before: 1 (107), after: 1 |
| Lock risk rewrite, thresholds not added (2026-10-05) | 08-21 to 10-04 (45 d) | 2 (103, 106) | 10-05 to 11-18 (45 d, same gap) | 1 (113) | 1: 113 "high, what do I do?" is the missing thresholds |

Reading it:
- Approvals: 0 before is because the page and feature question did not have a page; the rise to 2 is not a failure signal either, but there is **no evidence of deflection**.
- Shadow copy: 3 to 1 is consistent with an effect but is a difference of 2 tickets.
- Lock risk: 2 to 1, and the remaining ticket is exactly the gap noted at ship time. The rewrite did not include thresholds, so a larger drop is not expected.
- Total tickets, same windows: 10 before and 21 after the 2026-10-05 fixes; 10 before and 9 after the 2026-09-20 page. Volume overall doubled after 10-05, so category falls happened against a rising total.

## 4. Confounders
- **Product release:** 1.0.0-rc1 (renamed `lattice.toml` to `lattice.yaml`, removed `--driver`) created new tickets in November (1, 7, 15, plus E1042 5 and 17, timeout 4). These inflate the after windows and are unrelated to the fixes.
- **User growth:** no user or traffic data. Tickets per day rose from 18 in about 85 days (about 0.2/day) to 18 in 18 days (1.0/day); the cause is unknown (release, growth, or the 4-day gap and sampling).
- **Seasonality:** only 3.5 months of data, no prior year; cannot be assessed.
- **Data gaps:** 4 days missing (10-30 to 11-02); tickets only through 11-20.
- **Small counts:** differences of 1 to 2 tickets are within noise.
- **Overlapping changes:** shadow copy and lock risk rewrote on the same day.
- **Claim limit:** I make no causal claim for any fix. Only "counts moved in the expected direction" for shadow copy and lock risk.

## 5. Potential deflection (estimate)
Docs-answerable tickets (repair + new) in the sample: 35 of 36. Assumption (mine, not measured): a good fix prevents **20% to 40%** of repeat tickets in its category. Pick the low end as the planning figure.

| | Low (20%) | High (40%) |
| --- | --- | --- |
| Tickets avoided in a sample of this size (36 tickets, 107 days) | 7 | 14 |
| Support hours at 0.25 h/ticket | 1.75 | 3.5 |
| Cost at 14 USD/ticket | 98 USD | 196 USD |

Estimate only. The 14 USD and 0.25 h come from `support-cost.md` (team's own estimate). The 20-40% assumption has no data behind it; replace it once the tracker has produced real before/after rates. The upper end is not the expected result.

## 6. Top 5 repeat questions to fix next
Counts across all 36 tickets (shadow copy, 6 tickets, excluded because it was already rewritten).

| # | Repeat question | Tickets | Page action |
| --- | --- | --- | --- |
| 1 | What does lock risk mean / what do I do at a given score | 4 (100, 103, 106, 113) | Repair `/docs/lock-risk`: add the score thresholds and what to do at each. Needs an engineer for the numbers; none are in the repo. |
| 2 | GitHub Actions example | 3 (116, 2, 16) | New page: Run Lattice in GitHub Actions (CI how-to). |
| 3 | Is there a docker image | 3 (104, 115, 8) | Repair `/docs/install`: state whether an image exists. Confirm with product first. |
| 4 | Where do I change the migration timeout | 3 (108, 114, 4) | Repair `/docs/reference/config`: `apply.timeout` needs default (30s per an engineer note, unconfirmed), units, example. |
| 5 | `lattice.toml`, `--driver` and the rc1 rename | 3 (1, 7, 15) | Repair `/docs/quickstart` (still 0.9.2) and add an upgrade guide from 0.9.2 to 1.0 rc. |

Runners-up: MySQL version support (3, 18, plus 109; mysql page says 5.7), approvals (110, 111, 13), E1042 (5, 17), where to set DATABASE_URL (12).

## 7. Ongoing tracker
- **Categories:** lock risk, shadow copy, approvals/cloud, install/docker, CI, config/timeout, errors/exit codes, MySQL/Postgres/SQLite, quickstart/init/upgrade, migrating, audit log, other.
- **Monthly counts:** tickets per category per month, split by class (repair/new/ok/not docs), with the 1st-of-month snapshot of total tickets so shifts in volume are visible. Source: support ticket export.
- **Per fix:** ship date, category, equal before/after windows (45 days minimum), counts and total ticket volume for the same windows. Source: `docs-changes-shipped.csv` plus ticket export.
- **Docs link usage:** share of tickets where the agent replied with a docs link, and help-page sessions followed by no ticket in 24h. Source: helpdesk macros/tags and site analytics (not supplied yet).
- **Confounder log:** release dates, marketing events, user counts per month.
- **Cadence:** monthly review of counts; per-fix review 45 days after shipping; quarterly review of the 20-40% assumption.

## 8. Caveats
- Sample data; classification is my judgement and counts are from the files.
- 3 fixes, 1 to 3 tickets each: results are anecdotal.
- The 45-day after windows for the 10-05 fixes include a release and a data gap.
- No session or agent reply data, so indicators 2 and 3 are undefined here.
- Money and hours are estimates from the team's own per-ticket figures plus an assumed 20-40% deflection rate.

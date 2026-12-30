# Example run: 30-60-90 Plan

A recorded run of `/gtm-30-60-90-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The founding solutions engineer accepted. Start date is 2027-02-15. Plan their first 90 days and onboarding.

## The result

# 30-60-90 day plan: Founding Solutions Engineer, Lattice (start 2027-02-15)

Lattice and all names are FICTIONAL test sample files. All baselines come from sample files unless marked ASSUMPTION.

## 1. Purpose, targets and assumptions

Purpose: in 90 days, get the new hire running technical evaluations alone, so the founder can step back from 19 hand-off hours per week.

| 90 day outcome | Baseline | Target by 2027-05-16 | Source or status |
|---|---|---|---|
| Quickstart time to first successful run | 25 minutes (brief) | 10 minutes or less, timed on a fresh machine | sample baseline |
| Open leads contacted | 8 of 15 sampled leads still open (lead export) | all 8 contacted in week 2; decision on each by day 45 | sample baseline |
| Technical evaluations run (shadow run reached) | founder runs about 4 per week (ASSUMPTION, not in sample files) | 10 evaluations led by the hire, 6 of them alone | assumption; measure in week 1 |
| Activation rate | 42 of 310 signups = 13.5% | 16% in month 3 (path to 20% at month 12) | sample baseline, target is a judgment |
| New pilots started | 3 pilots running, 2 pilots won in the last 6 weeks | 2 new pilots from hire-led evaluations | judgment, review at day 60 |
| At-risk accounts | Kite Mobility (at risk), Birchfield Health (quiet) | each has a dated next step by day 30 | customer-list.md |

No quota is set before day 30. Revenue targets are set at the day 30 check-in once the baseline above is measured.

## 2. Pre-start checklist (by 2027-02-12)

- Accounts and access: email, Slack (shared pilot channels read access), GitHub org, CRM sheet, docs repo, billing view read-only, demo environment, password manager.
- Hardware and a clean machine for the quickstart test.
- Buddy: one advisor or engineer for technical questions, 30 minutes twice a week.
- Welcome pack: company story (founder writes 1 page), product brief (exists), ICP (does not exist: create in days 1 to 30), pricing sheet (exists in brief: 40 USD per seat per month, pilot 600 USD flat for 3 months), competitor sheet on Flyway, Liquibase, Atlas and Alembic (does not exist; hire creates it with live sources in days 10 to 25), the last 10 call notes (only 1 transcript exists, the Northwind call; the rest must be recorded or written up from memory and labelled as such), customer list (exists, 6 teams), lead export (exists).
- Week 1 agenda: Mon intro and goals (30 min), Tue quickstart from scratch with a timer, Wed listen to the Northwind recording and the founder debrief, Thu shadow two live calls, Fri written friction list and first impressions.
- Founder commitments: 5 hours per week reserved (see section 6), and the founder stops answering pilot Slack threads from day 15 except escalations.

## 3. Days 1 to 30: Learn (2027-02-15 to 2027-03-16)

- Run the quickstart from scratch and write down every friction point with timings. Evidence: friction list in the docs repo by day 5.
- Listen to or read 10 calls (1 recording plus 9 notes from the founder or live shadows). Evidence: one-page notes per call.
- Interview 3 customers (suggested: Lumen Robotics, Harbor Digital, Kite Mobility). Evidence: 3 written interview summaries.
- Learn the ICP (backend teams in companies with 20 to 300 engineers; decision maker head of platform or VP engineering).
- Shadow founder calls; first co-run call by day 21.
- Deliverables: a written view of what is working and what is not (2 pages, day 28); first list of 50 target accounts; ICP draft; competitor sheet; dated next steps for Kite Mobility and Birchfield Health.

## 4. Days 31 to 60: Do with support (2027-03-17 to 2027-04-15)

- Run calls with the founder observing, then reverse (founder observing for the first 5).
- Own the follow-up sequence for the named segment: PostgreSQL teams with 50 to 300 engineers (the lead export shows most activated accounts are PostgreSQL).
- Create or improve 2 assets: the quickstart (target 15 minutes by day 60) and a security questionnaire answer bank (replace the pending Northwind note as the first answer).
- Set up the weekly pipeline review (Friday, 30 min) and a one-page dashboard.
- Deliverables with numbers: 6 evaluations run, 4 of them with the founder only observing; all 8 leads decided; quickstart at 15 minutes or less; 1 new pilot proposal sent.
- Evidence: call log, CRM entries, timed quickstart recording.

## 5. Days 61 to 90: Own (2027-04-16 to 2027-05-16)

- Own the full evaluation cycle for the PostgreSQL segment from first reply to pilot start.
- Hit the targets in section 1: 10 evaluations, quickstart 10 minutes or less, 2 new pilots.
- Present the next-quarter plan at day 85 with a proposal for resources needed (for example a demo environment budget or a technical writer).
- Evidence: dashboard, pilot agreements, the presented plan.

## 6. Weekly rhythm and dashboard

Rhythm: Monday 15 min goal setting; Wednesday call review (30 min, one recorded call); Friday written update (5 lines: done, blocked, next, numbers, ask); monthly one to one (60 min) with feedback both ways. Founder time: 5 hours per week = Monday goals 0.25, Wednesday call review 1, Friday update 0.5, shadow and co-run calls 2, monthly one to one 0.25 (60 min per month, averaged), ad hoc questions 1.

Dashboard (5 metrics):
| Type | Metric | Source |
|---|---|---|
| Activity | Evaluations run per week | CRM sheet |
| Activity | Hours to first reply on a new lead | CRM timestamps |
| Quality | Share of evaluations reaching a shadow run within 7 days | product telemetry |
| Quality | Minutes to first successful quickstart run | timed test, weekly |
| Outcome | Activation rate (ran a real migration / signups) | product telemetry |

## 7. Check-in agendas

Day 30 (2027-03-16): 1) score the Learn deliverables against evidence; 2) review the friction list and the ICP draft; 3) feedback both ways; 4) blockers and access; 5) set revenue targets from the measured baseline; 6) decision: continue, adjust or end, with evidence. Continue if the 4 deliverables exist; adjust if two are late with a reason; end only for a pattern discussed earlier.
Day 60 (2027-04-15): score against section 4 numbers; review recorded calls; founder step-back review (hours handed off vs 19); decision continue, adjust or end.
Day 90 (2027-05-16): score against section 1; present the next-quarter plan; feedback both ways; decision continue, adjust (new 30 day plan) or end, citing evidence. Reference the stop rule in the scorecard: fewer than half the markers met means an improvement plan or ending.

## 8. Six risks and mitigation

1. Unclear ICP: write the draft in days 1 to 30 and test it on 3 interviews.
2. Slow tool access: finish the checklist before the start date; founder owns it.
3. Founder not stepping back: calendar the 5 hours; hand off Slack pilot support by day 15; review hours at day 60.
4. Unrealistic targets: no revenue quota before day 30; baselines marked as assumptions are measured in week 1.
5. Wrong early customers: focus on PostgreSQL teams of 50 to 300 engineers; the lead export shows sub-20 engineer and Oracle leads were lost.
6. Isolation: buddy twice a week, shared pilot channels, a monthly founder one to one.

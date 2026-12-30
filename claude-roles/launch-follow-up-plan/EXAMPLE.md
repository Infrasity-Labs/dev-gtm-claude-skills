# Example run: Follow-up Plan

A recorded run of `/launch-follow-up-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The Lattice 1.0 launch spike is over. What next after the launch? Build the plan to follow up with the signups and keep the momentum going for the next 30 days.

## The result

# Lattice 30 day follow-up plan (based on sample data, FICTIONAL)

File: recap/follow-up-plan-2026-12-29.md. The plan starts Monday 2027-03-15 (the Monday after the sample launch week) and ends with a review on Wednesday 2027-04-14. Capacity is assumed at 10 hours per week in total (40 hours), because none was stated. Owners are roles, because no names were given. Counts come from `launch-week-signups.csv` (computed in Python) and the feedback log.

## Segment counts
Unit: signups, activated and not activated are people; paying is in teams, so "activated but not paying" is an estimate that assumes each paying team is one activated user.

| Segment | Count | How computed |
|---|---|---|
| Signed up in the week | 938 | sum of signups, 7 days |
| Activated | 119 | sum of activated |
| Signed up, not activated | 819 | 938 - 119 |
| Activated, not paying | about 115 | 119 - 4 paying teams (unit mismatch: users vs teams) |
| Paying teams | 4 | sum of paying_teams |

By source, not activated (signups minus activated): hackernews 330 - 39 = 291; producthunt 230 - 27 = 203; untagged organic 230 - 33 = 197; direct 87 - 13 = 74; twitter 49 - 6 = 43; linkedin 12 - 1 = 11. Total 291 + 203 + 197 + 74 + 43 + 11 = 819. Paying teams by source: 1 each from hackernews, producthunt, direct, untagged organic.

Consent status (sample feedback log): the signup form had no marketing opt-in; people were told "we will send product emails about your account". Consent for marketing email is unclear, so none of the 819 are emailed until task T3 confirms the basis. The CAN-SPAM guide (https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says it covers all commercial email with no business-to-business exception, requires accurate From and Reply-To, a clear ad disclosure, a valid postal address and a working opt-out honored within 10 business days, and treats "transactional or relationship" messages narrowly. A nudge to activate is probably commercial, so these emails follow every rule. Rules for EU or UK recipients: not verified (not opened); the signup country is not in the data, so check it in T3. This is not legal advice.

## Activation emails
Send only to the not-activated segment with confirmed consent, and only after the quickstart fix ships (T6, 2027-03-24); the "fixed quickstart" claim must be true when sent. Both carry the sender and unsubscribe block.

Email 1 (send 2027-03-25). Subject: Lattice first run, now shorter
"Hi, you signed up for Lattice last week but have not run a migration yet. Many of you told us the quickstart took too long (about 25 minutes). We rewrote it: [link to the new quickstart, live after T6]. Reply with where you got stuck, and we will read it. Lattice, [sender name], [postal address to be supplied by the founder]. To stop these emails, click [unsubscribe link] or reply STOP."

Email 2 (send 2027-04-01, only to people still not activated). Subject: One example: plan a migration safely
"One example that shows the point of Lattice: run lattice plan on a migration, check the lock risk report, then run it in the shadow copy before touching production: [link to the example]. If something does not work, reply and we will help. Lattice, [sender name], [postal address to be supplied by the founder]. To stop these emails, click [unsubscribe link] or reply STOP."

Word counts (counted by script, including the sender block): email 1 is 71 words and email 2 is 64 words.
Stop rule: send at most 2 emails per person. Stop immediately when the person activates, replies (the reply moves to a personal thread), clicks unsubscribe (honor within 10 business days at the latest, aim for the same day), or after email 2 with no activation; no email 3 and no re-list.

## High-value outreach list and script
- Calls: up to 6 in week 2 (3 hours). Priority: the design partners in `launch-supporters.md` who use Lattice (Dana Okoye, Marcus Lind), then 4 more of the 11 design partners and the heaviest users (names not in the data; take them from the product usage export, not provided). Priya Raman (contributor) gets a thank you and a note on the MySQL 5.7 decision rather than a call.
- Three question script: (1) What were you trying to do when you first ran Lattice, and where did you get stuck? (2) What would make you use shadow run on every migration? (3) Who else on your team would need to approve using it, and what would they ask?
- Paying teams (4): thank you and a feedback request on 2027-04-02 (T14): what made you pay, what is missing.
- Press and creators: thank you to the newsletter writer who mentioned Lattice on 2027-03-12 (the sample supporter list has one newsletter writer, Tomasz Wrobel, with no relationship yet; whether he is the 03-12 author is not known, so ask before attributing). T2 on 2027-03-17. Coverage log (URLs): none were provided; request the URL in the thank you and record it. Ayesha Khan (large LinkedIn following, unrelated company): no ask; LinkedIn gave 12 signups, so it is not a priority.

## Content plan
| Content | Source | Owner | Due |
|---|---|---|---|
| Post: "How does shadow run handle a migration that locks a table with active writes?" | best question in threads, asked by 5 people | Docs and community owner | 2027-03-28 |
| Technical write-up from the Show HN discussion | Show HN thread (7 comments open; thread URL not provided) | Engineer | 2027-04-02 |
| Demo clip as evergreen on the docs home page | launch demo clip (location not provided) | Docs and community owner | 2027-04-07 |
| Changelog entry for 1.0 fixes | fix list below | Engineer | 2027-03-24 |
| "What we learned" note (from the lessons doc) | `launch-lessons-doc` | Founder-CEO | 2027-04-08 |

## Fix list
Ranked by distinct people affected (sample feedback tally, hand counted).
| Rank | Issue | People | Owner | Commitment |
|---|---|---|---|---|
| 1 | Quickstart too long (about 25 min) | 31 | Engineer | committed: shipped 2027-03-24 (T6), closed publicly in the issue and changelog |
| 2 | Shadow run does not support MySQL 5.7 | 14 | Engineer | committed: public scoping decision and issue closed or re-scoped by 2027-04-01 (T12); support itself may not fit in 30 days |
| 3 | Lock risk report unclear for ALTER TABLE on large tables | 9 | Docs and community owner | committed: docs fix shipped 2027-03-28 (T9) |
| 4 | No Windows binary in install docs | 6 | Engineer | not committed in 30 days |
| 5 | Pricing page lacks pilot contents | 4 | Founder-CEO | in plan as experiment 3 (T18) |

## Experiments
1. Quickstart change. Hypothesis: a quickstart under 10 minutes lifts signup to activated. Metric: signup to activated rate for signups from 2027-03-25 to 2027-04-07 (14 days, about 595 signups at the baseline pace), against the 14.1 percent baseline (12 of 85) and the 11.8 percent launch-channel rate. Decision rule: 17.0 percent or higher keeps it and applies the format to all docs; between 14.1 and 17.0 keeps it and looks for the drop-off step; below 14.1 re-opens the issue. Thresholds are the team's call and unvalidated.
2. New channel, tagged. Hypothesis: posting the 03-28 question post in the Gophers Slack channel and the Discord with UTM tags brings at least 25 signups. Metric: signups with those UTM sources, 2027-03-28 to 2027-04-11 (14 days). Decision rule: 25 or more, repeat monthly; fewer, stop. Joining or posting in communities is the team's action, not run here.
3. Pricing page tweak. Hypothesis: stating what the 600 USD pilot includes removes the question. Metric: support questions about pilot contents, baseline 4 in launch week (log). Duration: 2027-04-06 to 2027-04-13. Decision rule: 1 or fewer keeps the change; 2 or more, rewrite it.

## Week by week calendar (hours versus capacity)
| Week | Task | Owner | Date | Hours |
|---|---|---|---|---|
| 1 (03-15 to 03-21) | T1 Answer 7 Show HN comments and 3 GitHub issues | Docs and community owner | 03-16 | 3.0 |
| | T2 Thank the newsletter writer, log URL | Founder-CEO | 03-17 | 0.5 |
| | T3 Confirm consent basis, signup country, export list | Founder-CEO | 03-17 | 0.5 |
| | T4 Quickstart rewrite, test with 3 users | Engineer | 03-21 | 5.0 |
| | T5 Schedule up to 6 calls | Founder-CEO | 03-19 | 1.0 |
| | Week 1 total | | | 10.0 of 10 |
| 2 (03-22 to 03-28) | T6 Ship quickstart and changelog | Engineer | 03-24 | 3.0 |
| | T7 Send activation email 1 | Docs and community owner | 03-25 | 1.0 |
| | T8 Hold up to 6 calls | Founder-CEO | 03-26 | 3.0 |
| | T9 Lock risk docs fix | Docs and community owner | 03-28 | 2.0 |
| | T10 Best question post and tagged community posts | Docs and community owner | 03-28 | 1.0 |
| | Week 2 total | | | 10.0 of 10 |
| 3 (03-29 to 04-04) | T11 Show HN technical write-up | Engineer | 04-02 | 4.0 |
| | T12 MySQL 5.7 scoping decision | Engineer | 04-01 | 3.0 |
| | T13 Send activation email 2 | Docs and community owner | 04-01 | 0.5 |
| | T14 Thank paying teams, ask feedback | Founder-CEO | 04-02 | 1.0 |
| | T15 Set up measurement for experiments 1 and 2 | Founder-CEO | 04-02 | 1.5 |
| | Week 3 total | | | 10.0 of 10 |
| 4 (04-05 to 04-11) | T16 Evergreen demo clip | Docs and community owner | 04-07 | 2.0 |
| | T17 "What we learned" note | Founder-CEO | 04-08 | 2.0 |
| | T18 Pricing page tweak | Founder-CEO | 04-06 | 1.0 |
| | T19 Experiment readouts | Founder-CEO | 04-11 | 2.0 |
| | T20 Public status of the top three fixes | Engineer | 04-11 | 2.0 |
| | T21 Thank you notes after calls | Docs and community owner | 04-09 | 1.0 |
| | Week 4 total | | | 10.0 of 10 |

Cut to fit: the Windows binary (6 people), an early email 3 and a second round of calls were cut, because week totals are already at capacity.

## Review date and metrics
Review: 2027-04-14 (Wednesday). Show: signups per week against the 42.5 per day baseline; signup to activated for the 03-25 to 04-07 cohort; activated count from the 819 not-activated segment (emails sent, unsubscribes, activations); calls held; the status of the top three fixes; experiment results; thank-yous sent and coverage URLs logged; hours used against 40.

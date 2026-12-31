# Example run: Success Plan

A recorded run of `/gtm-success-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have six paying teams and I am the only person who talks to customers. How do I keep them? I can give this about 3 hours a week. Build me the routine and tell me what to do for each customer this week.

## The result

# Customer success plan: Lattice, 6 paying teams (file: first-customers/success-plan-2026-12-29.md)

Based on sample data (FICTIONAL: Lattice and all six customers). No outside-world claims, no URLs. Today is Tuesday 2026-12-29. Time budget: 3 hours a week (stated by the founder). Assumption: the weekly-active-user series in the customer list is oldest first (it matches the notes: Kite "dropping", Birchfield "champion changed teams"). Not in the data and therefore marked unknown, never guessed: breadth of use, sentiment beyond the notes, and executive contacts for most accounts.

## 1. The three moments (observable events)
- Activation: the first successful migration run by a customer user against their own real schema (not the sample), shown as a run event with a success status in Lattice Cloud usage data. Target: day 1 after kickoff.
- Habit: at least 2 different users run Lattice in each of 3 consecutive weeks. Check: weekly active users is 2 or more for 3 weeks in a row.
- Value: a lock report is reviewed before a risky migration merges AND a quarter or contract period passes with no lock-related incident on a migration that went through Lattice, confirmed in writing by the champion. Check: a dated champion email or call note.

## 2. Onboarding milestones (owner: Maya unless noted)
| Milestone | Target day | Trigger message (short) | Owner |
|---|---|---|---|
| Kickoff call | Day 0 to 2 | "Thanks for starting. Who will run it first, and which migration scares you most?" | Maya |
| First run (activation) | Day 1 | If no run by end of day 2: "Stuck anywhere? Here is a 5 minute path, or I can screen share." | Maya |
| First team member added | Day 7 | "Who else reviews migrations? I can send them a 3 line start." | Champion |
| First production use | Day 14 | "Which migration is next in your window, can we check its lock risk together?" | Champion and Maya |
| First review | Day 30 | 15 minute call: what did you run, what is missing, who signs the renewal? | Maya |

## 3. Health score
Score each signal green 2, amber 1, red 0. Total 8 to 10 green, 5 to 7 amber, 0 to 4 red. Unknown data is amber with the note "unknown, fetch it". Silence is never green.
| Signal | Green | Amber | Red |
|---|---|---|---|
| Usage frequency (runs in last 30 days per seat) | 10 or more | 5 to 9 | under 5 |
| Active users (latest weekly active users / seats) | 70 percent or more | 40 to 69 percent | under 40 percent |
| Breadth (databases, environments or teams in use) | 2 or more | 1 | 0 or shrinking |
| Support sentiment (champion status and notes) | engaged, positive asks | neutral, quiet, or open complaint | at risk |
| Executive contact (a VP or CTO known to us, talked in last 90 days) | yes | champion only or unknown | no path after a champion change |

Scored customers (all numbers from the customer list sample):
| Customer | Usage | Active users | Breadth | Sentiment | Exec | Score | Reasons |
|---|---|---|---|---|---|---|---|
| Northwind Freight (pilot, 6 seats) | 62 runs / 6 = 10.3 G | 4 of 6 = 67% A | unknown A | engaged but a security note pending and the CTO threatened a platform freeze A | CTO known only second hand, no direct contact A | 6 (amber) | Healthy usage, but weekly active users slipped 5,5,4,4, the exec path is thin and the security note is open |
| Birchfield Health (pilot, 4 seats) | 18 / 4 = 4.5 R | 1 of 4 = 25% R | unknown A | quiet, champion changed teams A | no exec contact R | 2 (red) | Weekly active users 3,3,2,1, no champion, pilot ends in 17 days |
| Lumen Robotics (8 seats) | 140 / 8 = 17.5 G | 8 of 8 = 100% G | unknown A | engaged, asked about SSO G | unknown A | 8 (green) | Steady 7,8,8,8; SSO ask is an expansion signal |
| Kite Mobility (5 seats) | 4 / 5 = 0.8 R | 0 of 5 = 0% R | unknown A | at risk R | unknown A | 2 (red) | Weekly active users 2,2,1,0 since the reorganisation; 4 runs in 30 days |
| Harbor Digital (10 seats) | 210 / 10 = 21 G | 9 of 10 = 90% G | unknown A | engaged, wants audit log export G | unknown A | 8 (green) | Steady 9,9,10,9; audit log export is an expansion signal |
| Pinecrest EdTech (pilot, 3 seats) | 25 / 3 = 8.3 A | 2 of 3 = 67% A | unknown A | neutral A | unknown A | 5 (amber) | Pilot goal not yet measured; weekly active users 3,2,2,2; pilot ends in 34 days |

## 4. Segments and dated next actions
At risk: Birchfield Health, Kite Mobility. Needs attention (amber): Northwind Freight, Pinecrest EdTech. Healthy and expansion candidates: Lumen Robotics, Harbor Digital.

| Customer | Segment | Next action | Date |
|---|---|---|---|
| Birchfield Health | At risk, urgent | Ask the previous champion (30 min email) for an intro to the new owner and the engineering lead; then a 20 minute call. Decide extend or stop at the 2027-01-15 pilot end. | Email Thu 2026-12-31, call by Wed 2027-01-06, decision Fri 2027-01-08 |
| Kite Mobility | At risk | Email the last champion: what changed in the reorganisation and who owns migrations now. Offer a 20 minute re-onboarding. If no reply, try a second contact. | Email Wed 2026-12-30, call by Fri 2027-01-08 |
| Northwind Freight | Amber | Confirm who owes the security note and send the status, ask for a VP of Engineering intro (details in the pilot plan). | Thu 2026-12-31, VP intro by Fri 2027-01-22 |
| Pinecrest EdTech | Amber | Agree the pilot goal and baseline in writing, then book the conversion review. | Goal note Mon 2027-01-04, review by Fri 2027-01-14 |
| Lumen Robotics | Expansion candidate | Log the SSO ask, ask how many users need it and by when, make no promise. Ask about a case study (see gtm-case-studies). | Thu 2027-01-14 |
| Harbor Digital | Expansion candidate | Log the audit log export ask, ask what compliance need drives it and who owns it. | Thu 2027-01-14 |

## 5. Touchpoint calendar (fits 3 hours a week)
| Routine | Time per occurrence | Per week average |
|---|---|---|
| Monday health review: pull usage for all 6, update scores, one line per customer | 30 min | 30 min |
| At-risk and amber calls or emails (2 a week) | 30 min each | 60 min |
| Monthly 15 minute check-in with the top 3 accounts by seats and usage (Harbor, Lumen, Northwind) | 45 min a month | about 11 min |
| Quarterly business review for the top 2 (value delivered, usage, roadmap, risks): 45 min prep + 45 min call, 2 accounts | 3 hours a quarter | about 14 min |
| Renewal and expansion prep | 30 min | 30 min |
| Logging notes | 15 min | 15 min |
| Total | | about 2 hours 40 minutes |

Everyone else gets an automated monthly email: usage summary and one tip. QBR template headings: Value delivered (their numbers), Usage (WAU, runs), Roadmap (committed items only), Risks and asks, Next 90 days.

## 6. Expansion triggers and playbook
Triggers: a new team asks for access; usage over the seat count or limit; a new database or environment; a compliance need (SSO, audit log). Current examples: Lumen (SSO), Harbor (audit log export).
Playbook: (1) log the request within 1 day, (2) ask who needs it, by when and what happens if it is missing, (3) confirm whether it is on the committed roadmap and say so honestly, (4) tie the next step to price (40 USD per seat per month sample price, more seats for new teams), (5) agree the owner and date, (6) record the outcome.

## 7. Renewal playbook (start 90 days before the end date)
| Customer | End date | 90 days before | Status today |
|---|---|---|---|
| Birchfield | 2027-01-15 | 2026-10-17 | Window passed, 17 days left, start now |
| Pinecrest | 2027-02-01 | 2026-11-03 | Window passed, 34 days left, start now |
| Northwind | 2027-02-20 | 2026-11-22 | Window passed, 53 days left, start now |
| Harbor | 2027-07-05 | 2027-04-06 | Starts in the spring |
| Lumen | 2027-08-01 | 2027-05-03 | Starts in the spring |
| Kite | 2027-09-10 | 2027-06-12 | Starts in the summer, but handled earlier as at risk |

Steps: day 90 value summary (their numbers, not ours); day 75 stakeholder check (champion, budget owner and an executive); day 60 price and terms review (seats, 40 USD per seat per month, any ask such as SSO); day 30 send the renewal order; day 14 confirm the signature and a named backup if not yet. Risk path when the champion leaves (Birchfield's case): within 7 days find the new owner, offer a 20 minute re-onboarding, show the value summary to the executive, and decide at day 30 before end whether to extend or stop.

## 8. Churn interview template (6 questions, 20 minutes)
1. What were you trying to fix when you started? 2. What did Lattice do well? 3. What was missing or frustrating? 4. What changed on your side (people, priorities, budget)? 5. What are you using instead? 6. What would have made you stay?
Log each interview as: date, customer, plan, months active, primary reason (people change, budget, product gap, competing tool, no value seen), exact quote, product action, owner.

## Not run or unknown
No usage data beyond the sample, no breadth or executive contacts for most customers, and no real send of any email.

# Example run: Role Scorecard

A recorded run of `/gtm-role-scorecard` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm Maya, the founder of Lattice. I've been doing all GTM myself and I can afford one hire. Who should my first GTM hire be? Write the scorecard.

## The result

# Role scorecard: first GTM hire at Lattice (2026-12-29)

All Lattice numbers are FICTIONAL sample data (product-brief.md, founder-week.md, lead-export.md, customer-list.md). Market compensation numbers come from pages opened on 2026-12-29 and are cited.

## 1. Founder time audit (sample: 36 GTM hours of about 60)

| Activity | Hrs/wk | Result today | Owner after hire |
|---|---|---|---|
| Discovery and demo calls | 6 | 2 pilots won in 6 weeks | Founder-only until 10 paying teams (6 today); hire joins every call, then runs the technical half |
| Pricing and positioning decisions | 2 | pilot at 600 USD flat | Founder-only |
| Lattice 1.0 launch planning | 4 | launch in 6 weeks | Founder-only |
| Pilot onboarding and Slack support | 7 | 1 at risk (Kite Mobility), 1 quiet (Birchfield Health) | Hand off |
| Follow-up emails to open leads | 4 | 8 of 15 sampled signups still open | Hand off |
| Security questionnaires | 3 | Northwind note pending | Hand off |
| GitHub issue and community triage | 3 | examples repo unmaintained | Hand off |
| Spreadsheet CRM upkeep | 2 | no dashboard | Hand off |
| Blog and docs writing | 5 | no post in 5 weeks | Partly hand off (technical guides); founder keeps positioning posts |

Founder-only: 12 hrs/wk. Hand-off candidates: 19 hrs/wk. Shared: 5 hrs/wk. The founder dislikes security questionnaires and cold outbound, both of which sit in the hand-off column.

Baseline from the sample files: 42 of 310 signups activated (13.5%). 6 of 42 activated accounts pay (14.3%). Of 15 sampled leads, 8 activated but only 2 became pilots; 8 are open. The leak is between "activated" and "paid", plus slow follow-up, not top of funnel traffic.

## 2. Role comparison

| Role | Solves here | Fails when | Needs in place |
|---|---|---|---|
| Founding account executive | Takes follow-up and closes | There is no repeatable pitch; founder still closes the first 10 customers (6 so far); buyers (head of platform) want technical credibility | ICP, pricing, a pitch that closes without the founder |
| Developer advocate | Awareness, content, community | Funnel leak is after signup, not before; visits (5,200 per month) are not the constraint today; only 42 signups per month activate | Product that gets to first run fast (quickstart is 25 min) |
| Growth or content marketer | More signups | Activation is 13.5%; more signups add cost, not paying teams | Working activation path |
| Solutions or sales engineer | Runs technical evaluations, rescues stalled pilots, shadow-run demos for 1.0, security answers | Deal flow is too thin to keep them busy; weak at closing | Founder still sells and coaches; demo and pitch settled enough to teach |
| Customer success or technical writer | Saves at-risk pilots, fixes quickstart | Does not create pipeline | Customers to save (6 teams, 2 at risk or quiet) |

**Choice: founding solutions engineer (technical seller).** Reasons: (1) the 19 hand-off hours are mostly technical follow-up, pilot support, and security answers, which an SE removes; (2) the leak is evaluation and pilot conversion, which is technical work; (3) the 1.0 launch in six weeks brings a "shadow run" feature that needs live demos; (4) an AE cannot close without a pitch the founder has not yet written down. Risk, stated honestly: a recruiter page warns that hiring before the demo and pitch have settled makes the new SE rebuild both in the first quarter (https://www.tsetalent.com/hire/go-to-market/pre-sales/solutions-engineer). Mitigation: the founder keeps closing and writes the pitch during the first 30 days with the hire.

## 3. Mission and 12 month outcomes

Mission: make every Lattice evaluation reach a working shadow run in the first week, so more evaluations become paying teams.

| Outcome (month 12) | Baseline (sample) | Target | Measure |
|---|---|---|---|
| Activation rate | 42 of 310 signups (13.5%) | 20% at similar signup volume (about 62 of 310) | Accounts that ran a real migration / signups, monthly, from product telemetry |
| Pilot to paid conversion | unknown: 3 pilots running, none ended; ASSUMPTION to be measured in first 60 days | 50% of pilots ending in a Team plan | CRM stage "pilot ended" vs "paid" |
| Paying teams | 6 (3 on Team, 3 on pilot) | 25 teams, with at most 2 lost | Billing records, counted monthly |

## 4. Competencies (7)

| # | Competency | Good at this stage | Assessed by |
|---|---|---|---|
| 1 | Technical credibility with developers | Can read a migration, run Lattice end to end, explain lock risk to a platform lead | Live work sample on a real PostgreSQL migration |
| 2 | Discovery and evaluation design | Turns a buyer problem into success criteria for a pilot | Role play of a skeptical platform lead (based on the Northwind call) |
| 3 | Writing | Clear follow-ups, guides, security answers | Written work sample; reference on writing |
| 4 | Comfort with ambiguity | Builds a process with no playbook | Structured question on a past zero-to-one; reference |
| 5 | Pipeline and follow-up discipline | Replies to leads inside 1 day, keeps the CRM current | Structured question with numbers; reference |
| 6 | Customer empathy and support | Rescues a quiet champion | Structured question; role play |
| 7 | Coachability with a founder | Changes approach after feedback | Debrief in the founder deep dive; reference |

## 5. Must-haves, nice-to-haves, red flags

Must-haves (5): 3+ years pre-sales or technical customer-facing work with developers; can run PostgreSQL or MySQL migrations; written examples; has worked in a team under 20; US time zones.
Nice-to-haves: Go, past devtool or database vendor, contributed to open source.

Red flags (6): (1) only worked inside a large team with a ready playbook; (2) cannot describe a process they built from nothing; (3) avoids numbers about their own results; (4) cannot explain a technical product without slides; (5) wants a pure inbound role with no follow-up work; (6) blames the product or the previous founder for every lost deal.

## 6. Compensation research (pages opened 2026-12-29)

| Source | Role | Stated range |
|---|---|---|
| https://jobs.ashbyhq.com/sola/ba78cc55-723a-4d4b-93ad-565354ca121e | Founding Solutions Engineer at Sola (enterprise, over 20M raised) | Base 157,500 to 210,000 USD; OTE 225,000 to 300,000 USD; equity unspecified |
| https://www.tsetalent.com/hire/go-to-market/pre-sales/solutions-engineer | Recruiter benchmark, seed to series B SE | Base 135,000 to 175,000 USD; OTE 175,000 to 230,000 USD; equity 0.03% to 0.20% |
| https://jobs.ashbyhq.com/AgentMail/90041ff5-f9ac-4667-bac2-c25b8e3e1144 | First sales hire, founding AE, 6M raised | Base 120,000 to 140,000 USD; OTE 240,000 to 280,000 USD; equity 0.1% to 0.3% |
| https://getmaestro.ai/careers/founding-account-executive | Founding AE | Base 120,000 to 160,000 USD; OTE 220,000 to 280,000 USD; equity unspecified |

Not verified: a founding SE posting at a seed-stage open source company; the Scalar founding SE page (https://jobs.ashbyhq.com/scalar/274bf7b1-be2a-45e4-9910-eb9bbced8366) opened with no compensation text. The TSE figures are a recruiter benchmark, not a posted job.

Proposed range (to confirm with an advisor): base 130,000 to 150,000 USD, variable up to 25,000 USD tied to pilot-to-paid conversion, total cash up to 175,000 USD, inside the 200,000 USD sample budget; equity 0.2% to 0.5%, above the 0.03% to 0.20% benchmark because it is the first GTM hire at a 3-person company (judgment, not data).

## 7. First 90 days markers and stop rule

Markers by day 90: quickstart friction list written and the 25-minute quickstart cut to 10 minutes or fewer (measured by a timed run); 50 target accounts listed; all 8 open leads contacted; at least 10 technical evaluations run; 3 customer interviews done; Kite Mobility and Birchfield Health each have an agreed next step; security questionnaire answer bank written.

Stop rule: at day 60, if fewer than 5 evaluations were run and the founder has not been able to step back from at least 8 of the 19 hand-off hours, hold a written review; at day 90, if fewer than half the markers are met with evidence, agree a 30 day improvement plan or end the engagement.

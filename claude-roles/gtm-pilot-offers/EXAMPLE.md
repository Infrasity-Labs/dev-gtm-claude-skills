# Example run: Pilot Offers

A recorded run of `/gtm-pilot-offers` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Northwind liked the demo but cannot commit to a contract for an unproven tool. Design our pilot and give me the one page I can send Dev Rao today.

## The result

# Pilot offer: Northwind Freight (pilot-offer-2026-12-29)

All names and numbers are FICTIONAL, based on sample data (sales-call-transcript.md, product-brief.md, customer-list.md). No customer results are claimed anywhere.

# PART 1: ONE-PAGE OFFER (ready to send)

**To:** Dev Rao, Head of Platform, Northwind Freight. **From:** Maya Ortiz, Lattice.

**Goal.** For 90 days, every schema migration merged to the orders service (your Flyway-based path) is run through Lattice shadow run first and has a lock risk report attached before merge. (Your quarter-without-a-lock-incident outcome is tracked as criterion 3, not as the pilot goal, because other causes can create incidents.)

**Scope.** One team (backend, Sam Lee as lead), one service (orders), one environment pair (staging shadow copy plus production apply under your normal window), PostgreSQL only, up to 6 named Lattice Cloud seats. Support through a shared Slack channel, replies within 1 business day. Out of scope: other services, MySQL, custom features, SSO, any work not written in this page. Shadow runs use a schema-only copy you provide. We do not need production data.

**Timeline.** Start within 5 business days of your signed email, and not before the 15th as you asked.
- Week 1: install, first shadow run on one real migration. Decision: go on, or stop with no further cost.
- Week 6 (midpoint): review report coverage and active users. Decision: keep, adjust scope, or stop.
- Week 13 (end): results review against the criteria below. Decision: convert, extend once, or end.

**Price.** 600 USD flat for the 90 days, invoiced at start. The 600 USD is credited in full against your first annual Team plan. For reference, 6 seats at the 40 USD list price for 3 months would be 720 USD, so the pilot is a prepayment of most of that, not a discount. If you stop at any checkpoint, you pay nothing more; the 600 USD is not refunded because it covers setup and support time, and you keep using the open source CLI.

**Success criteria.**
| # | Criterion | Measured how | Owner |
|---|---|---|---|
| 1 | 100 percent of migrations merged on the orders service have a lock risk report attached (about 90 expected at 30 per month) | Count of merged migration PRs vs reports in the Cloud dashboard | Sam Lee |
| 2 | Of migrations the report rates high risk, at least 80 percent are judged "correctly risky or useful" by the human reviewer | Reviewer marks each high risk report yes or no in the PR template | Sam Lee |
| 3 | Zero schema-change lock incidents (a page caused by a lock from a migration on the orders service) | Your incident tracker, reviewed at week 13 | Dev Rao |
| 4 | At least 4 of 6 seats active each week | Weekly active users in the dashboard (sample usage for Northwind ran 4 to 5) | Maya Ortiz |

**What we need from you.** A named contact (Dev Rao), Sam Lee as day-to-day owner, a schema-only copy of the orders database, CI read access to the orders repo or a person who can add the report step, the security review done through the one-page note below, and 30 minutes at each checkpoint.

**What happens after.** If criteria 1, 2 and 4 are met, we convert to the Team plan: 6 seats x 40 USD x 12 = 2,880 USD per year, less the 600 credit, so 2,280 USD in year one (under your 10k threshold for VP approval). Seat count can go up or down once at conversion. No renegotiation. If criteria 1 or 2 fail, we end, no charge beyond the 600 USD, and we send a written note of why. Criterion 3 informs the decision but is not the sole test because other causes can create incidents.

**Security note.** The one-page note you asked for goes to you on Friday, before the Thursday agenda.

**Agreement.** Reply "Agreed" to this email from a Northwind address to start. Name, date, email is the signature.

---

# PART 2: INTERNAL SHEET

## Capacity maths
Assumption (skill default, not supplied): 8 founder hours per week in total for pilots, 4 hours per pilot per week.
- Concurrent cap = 8 / 4 = 2 pilots.
- One pilot costs about 13 weeks x 4 hours = 52 hours; at 600 USD that is about 11.5 USD per founder hour. The pilot is a filter and a path to 2,880 USD, not revenue.
- Flag: customer-list.md shows 3 pilots running now (Northwind, Birchfield, Pinecrest). That is 12 hours per week against 8 assumed. Either real capacity is at least 12 hours (then cap 3 and Northwind would be the 4th, over cap) or someone is under-served. Birchfield (usage 3,3,2,1, champion changed teams) shows what under-service looks like. Decision: queue Northwind to start after the first running pilot ends, or raise capacity to 16 hours by delegating setup work. Founder to confirm real hours.

## Risks
- Security note not delivered Friday means the Thursday agenda is missed and the start slips.
- Criterion 3 depends on events outside Lattice, mitigated by not making it the sole test.
- Scope creep: SSO or other asks appear; answer with "written scope or a paid add-on".
- Sample facts: Northwind CTO threatened a platform freeze, so the champion is under pressure; keep the midpoint review.

## Conversion decision tree
- Criteria 1, 2, 4 met: convert to Team annual, credit 600.
- Criteria 1 or 2 narrowly missed (above 80 percent of target) or delay caused by Northwind: one free extension of 30 days, once.
- Criteria 1 or 2 clearly missed and the cause is the product: end, written lessons, no conversion.
- Criterion 4 missed but 1 and 2 met: convert with fewer seats.
- Buyer stops at a checkpoint: no further charge, 600 kept.
Fail definition: criterion 1 under 80 percent or criterion 2 under 60 percent at week 13. Extension rule: one 30 day extension at no charge, only for buyer-side delay of more than 10 business days or a Lattice outage of more than 5 days.

## Objections and answers
1. "We cannot give you production data." Answer: not needed, schema-only copy; shadow runs on it.
2. "Security has to review anything touching the production database." Answer: send the one-page note; the CLI runs in their network; scope is staging shadow plus their own apply. Do not claim certifications not in the sample files.
3. "We tried a checklist, people skip it." Answer: the report is attached in the PR, success criterion 1 measures coverage.
4. "Why pay 600 for a pilot?" Answer: it is credited against the first annual plan and it keeps both teams honest.
5. "We have Flyway today and looked at Atlas; another tool?" Answer: Lattice adds a lock report before merge; it must be confirmed with the founder whether Lattice runs on existing Flyway SQL files before the claim is made. Not verified from sample files.

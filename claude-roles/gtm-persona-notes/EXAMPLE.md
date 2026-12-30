# Example run: Persona Notes

A recorded run of `/gtm-persona-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm Maya, founder of Lattice. Dev at Northwind Freight loved the call and said yes to a pilot, but I'm worried the deal stalls between him and whoever signs. Write working notes on the people in the buying group so I know how to talk to each and what each one needs from me.

## The result

# Persona notes: Lattice buying group (would be saved as `icp/persona-notes-2026-12-29.md`)

Tags: [evidence: call] = from the Northwind call transcript or customer list (FICTIONAL sample files, so "based on sample data"); [evidence: URL] = from a page opened during this run; [hypothesis] = not yet seen, with a test in the last section. Quotes are short verbatim phrases attributed by title and company. No quote is attributed to a named person. Lattice facts come from product-brief.md: plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback; open source core, Cloud at 40 USD per seat per month, 3 month pilot at a flat 600 USD. The sample files do not state any Lattice security certification, so none is claimed below.

## Buying group (titles from the evidence)
| Role | Title | Evidence |
|---|---|---|
| Champion | Head of Platform | [evidence: call] The Northwind Head of Platform ran the call, recommends tools and can approve under 10k a year on a team card. |
| Technical evaluator | Backend lead | [evidence: call] A backend lead joined at minute 12 and gave the migration volume (about 30 a month, 2 or 3 scary ones). Separate from the champion. |
| Economic buyer | VP of Engineering | [evidence: call] Signs anything over 10k a year. [evidence: call, customer-list] A CTO is also in the picture: "CTO threatened platform freeze". The CTO is pressure on the champion, not the signer. |
| Blocker 1 | Security reviewer | [evidence: call] "Security has to review anything that touches the production database." |
| Blocker 2 | Code reviewers and DBAs who gatekeep schema changes | [evidence: call] The reviewer "could not see the lock risk from the SQL". [evidence: URL] Public case studies show DBAs as gatekeepers (below). |

## 1. Champion: Head of Platform
- Goal in their words: [evidence: call] "Every risky migration gets a lock report before it merges. No lock incident for a quarter."
- Metric judged on: [evidence: call] lock-related incidents and the platform freeze threat; [hypothesis] on-call pages and time spent on manual rollbacks.
- Fear if this goes wrong: [evidence: call] one more checkout incident means "I own a platform freeze". [evidence: URL] An engineering leader at Darkhorse Emergency described the relief of not feeling "afraid to hit the approve button" (https://atlasgo.io/blog/2025/06/09/case-study-postgres-schema-as-code, vendor-published case study quoting the Director of Technology).
- First objection: [evidence: call] "we cannot give you production data" and "I cannot promise anything before the 15th". Observable behaviour: he asked for a one page security note before putting it on the Thursday agenda.
- Proof that answers it: a shadow run on a schema-only copy with a sample lock report; a one page security note (to be written by the founder, since sample files state no certifications); the flat 600 USD pilot, which he said he can approve himself.
- Reading habits: [evidence: URL] Engineering leaders in this niche publish on company engineering blogs (Aircall's tech team stories: https://aircall.io/blog/tech-team-stories/database-reliability/, which warns that "poorly tracked migrations" cause downtime) and post in the monthly Hacker News hiring threads (a Director of Technology at Crossref: https://news.ycombinator.com/item?id=49562582, who calls the system "tightly coupled"). [hypothesis] Reads postmortems and GitHub issues.
- Sample sentences: "Send me the migration that scared you last quarter and I will show you the lock report on a schema-only copy, no production data needed." / "The pilot is 600 USD flat for three months, under your card limit, so you can start before the budget conversation." / "I will send the one page security note Friday so it makes your Thursday agenda."
- Avoid: "game-changing platform"; "zero downtime guaranteed" (the brief says it shows lock risk and rolls back on failed checks, not that outages are impossible); "just sign up and try it" (the docs take 25 minutes to a first run per the brief).

## 2. Technical evaluator: Backend lead
- Goal in their words: [evidence: call] review the "two or three" scary migrations a month with something better than "gut feel".
- Metric: [evidence: call] about 30 migrations a month, of which 2 or 3 are risky. [hypothesis] judged on release delays caused by migration review.
- Fear: [evidence: URL] a vendor-published Atlas case study quotes a Data Engineer Tech Lead at Deriv saying that hand-written migrations made code review "slower" (https://atlasgo.io/blog/2026/09/30/case-study-deriv). [hypothesis] fear of yet another schema language: [evidence: call] the team "did not want another schema language" when it looked at Atlas.
- First objection: [evidence: call, partly] another tool to learn; [evidence: URL] a Wenrix CTO found other tools "too complicated for our specific use case" (https://atlasgo.io/blog/2026/06/16/case-study-wenrix, vendor-published).
- Proof: a shadow run of one of their own scary migrations (per the brief: shadow copy, lock risk, estimated duration) and a quickstart shorter than the current 25 minutes. [hypothesis] A short first run is the strongest proof for this role.
- Reading habits: [hypothesis] GitHub README, docs quickstart, issues and release notes before any sales page.
- Sample sentences: "Pick the two or three scary migrations from last month and I will run them through a shadow run so you see the lock risk and the estimated duration." / "Tell me which step of the quickstart would make your team give up, and I will fix that first." / "I will watch the first run with you and write down every step that takes longer than 5 minutes."
- Avoid: "easy"; "just"; "seamless" (the brief reports 25 minutes to a first run, so these words are checkable and wrong today).

## 3. Economic buyer: VP of Engineering
- Goal: [evidence: call] fewer checkout incidents. [evidence: URL] A VP of Engineering at Deriv framed a past problem as "only storing our schema as code" and not managing it (https://atlasgo.io/blog/2026/09/30/case-study-deriv).
- Metric: [hypothesis] incident count and cost, engineering throughput, audit findings.
- Fear: [evidence: call] being asked by the CTO why another lock incident happened after a tool was approved; [hypothesis] paying per seat for a tool few people use.
- First objection: [hypothesis] "Why not extend Flyway?" and the cost: arithmetic on sample pricing, 40 USD x 12 = 480 USD a seat per year, so 21 seats or more passes the 10k a year line that sends the decision to him.
- Proof: a one page ROI note (incident cost avoided versus seat cost, using the customer's own incident: Northwind's lock held for 11 minutes during a degraded checkout) and the pilot result against the goal "no lock incident for a quarter".
- Reading habits: [hypothesis] short summaries, incident reviews and peer references; [evidence: URL] a Health in Tech VP of IT Operations said an audit trail meant he "could easily go into Atlas Cloud and pull them out" (https://atlasgo.io/blog/2026/08/11/case-study-health-in-tech, vendor-published), so audit evidence reads as a reason to buy.
- Sample sentences: "Your pilot goal is a quarter with no lock incident; I will report the number of risky migrations caught each month so you have that number in hand." / "At 20 seats the annual cost is under your 10k line; I will send the seat count and cost on one page." / "Lattice Cloud keeps an approvals and audit log, which is the record auditors ask for."
- Avoid: "revolutionary"; any uptime promise; "developer joy" with no number.

## 4. Blocker 1: Security reviewer
- Goal: [evidence: call] review anything that touches the production database. [evidence: URL] A summary of a talk by a CISO and Head of SRE at LayerX is titled "Painless" governance and security in the cloud (https://www.bytebase.com/customers/layerx/, vendor-written summary), pointing to a preference for controls that sit inside the developer workflow.
- Metric: [hypothesis] audit findings and access reviews on time; [evidence: URL] PropertyGuru runs an ISO 27001 rule that database access is reviewed every 90 days (https://www.bytebase.com/customers/propertyguru/, vendor-written).
- Fear: [hypothesis] a new tool that holds database credentials or sends schema or data outside the company.
- First objection: [evidence: call] a written security note before the review meeting. Observable: it goes on the next agenda only if the document is in hand.
- Proof: a one page security answer sheet: where Lattice runs (the open source CLI runs inside the customer's infrastructure per the brief; Lattice Cloud is hosted), what data leaves, how credentials are handled. The sample files do not state these, so the founder must write them from the real product and mark anything unconfirmed.
- Reading habits: [hypothesis] vendor security pages, questionnaires, conference talks on governance.
- Sample sentences: "Here is a one page note on what runs where and what data leaves your network; tell me which of your questions it does not answer." / "The shadow run works on a schema-only copy; no production rows are needed." / "I will answer the questionnaire in writing within two working days."
- Avoid: "enterprise-grade security" with no detail; claiming a certification that is not held; "don't worry about security".

## 5. Blocker 2: Code reviewers and DBAs who gatekeep schema changes
- Goal: [evidence: URL] keep production safe by being the person who approves every schema change. A DBA at Yad2 wanted "a source of truth in code" (https://atlasgo.io/blog/2025/09/08/case-study-yad2, vendor-published); EliseAI's Director of Engineering said four admins owning every change "doesn't scale very well" (https://atlasgo.io/blog/2026/06/25/case-study-eliseai).
- Metric: [hypothesis] changes reviewed without incident.
- Fear: [hypothesis] being blamed for a lock incident they approved from SQL alone. [evidence: call] The Northwind reviewer "could not see the lock risk from the SQL", which is exactly that situation.
- First objection: [hypothesis] "A tool will approve things I would have caught."
- Proof: a lock report shown next to the SQL on a real past migration, so the reviewer sees what the SQL hid.
- Reading habits: [hypothesis] pull request threads and postmortems.
- Sample sentences: "The report goes in the pull request; you still approve, with the lock risk visible." / "Which migration last quarter would you have wanted this for?" / "You keep the veto."
- Avoid: "replaces your review"; "no more DBA bottleneck".

## Buying journey and handoff artefacts
| Stage | Who | What happens | Handoff artefact the champion needs |
|---|---|---|---|
| 1 Learn | Champion, backend lead | Finds Lattice via repo or docs after an incident | README and a first run shorter than the 25 minutes the brief reports today |
| 2 Test | Champion, backend lead | Shadow run on a schema-only copy (production data cannot be shared) | A sample lock report on one of their own past migrations |
| 3 Security | Security reviewer | Reviews anything touching the production database | One page security answer sheet, sent before the agenda is set |
| 4 Budget | Champion alone under 10k; VP of Engineering above | 600 USD pilot approved on a team card; paid seats may cross 10k at 21 seats | Pilot outline plus a one page ROI note with seat count and cost |
| 5 Veto | VP of Engineering, CTO, security | Can stop or freeze | A 90 day result summary against "no lock incident for a quarter" |

## Hypotheses to test
1. The backend lead objects to another schema language. Test: ask on the next call "what stopped you adopting Atlas?" and write the exact words.
2. The VP of Engineering asks "why not extend Flyway?". Test: ask the champion to describe the VP's last tool decision and what question he asked.
3. Security reviewers want credentials and data flow answered first. Test: ask for the questionnaire used on the last tool and compare with the note.
4. The 21 seat line (10k at 40 USD per seat per month) is the real budget trigger. Test: ask each prospect where approval changes hands.
5. Reviewers fear approving from SQL alone. Test: ask the reviewer to walk through the last migration they approved and what they could not see.
6. Reading habits for VP and security. Test: ask "where did you last read about a database tool?" on every call.

## Sources
Samples (FICTIONAL): product-brief.md, sales-call-transcript.md, customer-list.md; the gtm-buyer-profile output.
Public pages opened: https://atlasgo.io/blog/2026/09/30/case-study-deriv, https://atlasgo.io/blog/2026/06/16/case-study-wenrix, https://atlasgo.io/blog/2026/06/25/case-study-eliseai, https://atlasgo.io/blog/2025/09/08/case-study-yad2, https://atlasgo.io/blog/2025/06/09/case-study-postgres-schema-as-code, https://atlasgo.io/blog/2026/08/11/case-study-health-in-tech, https://aircall.io/blog/tech-team-stories/database-reliability/, https://news.ycombinator.com/item?id=49562582, https://www.bytebase.com/customers/layerx/, https://www.bytebase.com/customers/propertyguru/. Case studies are vendor-published (the vendor sells a competing tool), so they show language, not proof of buying behaviour.

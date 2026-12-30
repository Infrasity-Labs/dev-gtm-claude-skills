# Example run: Pricing Models

A recorded run of `/gtm-pricing-models` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We charge 40 USD per seat per month for Lattice Cloud and buyers keep hesitating. Is our price wrong? Should we charge per seat or per usage? Compare us against what the other tools charge and tell me what to do.

## The result

# Pricing models for Lattice Cloud (pricing-models-2026-12-29)

Lattice facts are FICTIONAL, based on sample data. Competitor facts come only from pages opened on 2026-12-29.

## 1. Value metric candidates
| Unit | Why it tracks value | Measure / explain |
|---|---|---|
| Seat (named Cloud user) | Approvals, dashboards and audit log are coordination features, value grows with the number of people coordinating | Easy to count, one sentence |
| Protected production database | Each database is an outage risk the product removes | Needs customer to register databases; mostly easy |
| Migration run | Each run produces a lock risk report | The free CLI runs locally, so runs outside Cloud cannot be metered |
| Environment | Shadow run and rollback per environment | Fuzzy, customers differ on what an environment is |
| Engineers in the company | Proxy for exposure | Not tied to use, invites audit disputes |

## 2. Competitor pricing (opened 2026-12-29)
| Tool | URL | Model and unit | Entry price | Gated |
|---|---|---|---|---|
| Atlas | https://atlasgo.io/pricing | Per developer plus usage (per project, per extra target); Enterprise custom | Starter free; Pro 9 USD per developer per month, plus 59 USD per month per project including 2 target databases, 39 USD per additional target | Pro: CI/CD integration, linting and safety checks, drift detection, audit trails. Enterprise: SSO, audit log forwarding, SLA, air-gapped |
| Liquibase (Secure) | https://www.liquibase.com/pricing | Packaged plans by database types and database targets; capacity based | not published (Get a Quote on all four plans) | Governance, Change Intelligence (Team and up), RBAC and 24/7 SLA (Business and up). Page says each plan requires a Professional Services package |
| Bytebase | https://www.bytebase.com/pricing/ | Per seat plus instance cap | Free self-hosted up to 20 seats and 10 instances; Cloud 50 USD per additional seat per month, first 10 seats free; Enterprise custom | Free lacks SSO, audit log, approval workflow; Cloud has approvals, 7 days audit history; Enterprise has SSO/SCIM, unlimited audit |
| Flyway (Redgate) | https://www.red-gate.com/products/flyway/ (the /pricing/ and /editions/ URLs redirected here) | Enterprise overview page | not published on the page opened | Page describes policy checks, drift detection, audit trail, MCP server as Enterprise features; no prices |

Alembic was not checked (a library with no pricing page was assumed; not verified).

## 3. Model options
| Option | Suits | Risks | Fit to Lattice |
|---|---|---|---|
| Per seat | Teams of 5 to 50 buying on a team card | Seat sharing, fear of paying for viewers | Matches today: 6 teams hold 3 to 10 seats (sample) |
| Usage (runs) | Variable pipelines | Bill shock, metering impossible on the free CLI, buyers cannot forecast | Poor. If ever used: monthly cap, alert at 80 percent, no overage without consent |
| Per resource (prod database) | Platform leads who count databases | Consolidating databases to dodge cost, pushes tiny teams away | Plausible second option; Atlas and Liquibase use targets |
| Flat platform fee | Procurement that wants predictability | Does not grow with value, awkward for 3 seat teams | Fits Enterprise only |
| Open core, paid control plane | Developer tools with a loved free CLI | Community backlash if gates hit the quickstart | Already the strategy (Apache-2.0 core, Cloud paid) |
| Hybrid (base fee including seats plus database packs) | 100+ engineer orgs | Hard to explain; slows a 600 USD style approval | Later, not now |

## 4. Scores (0 to 2)
Criteria: A aligns with value, B predictable, C simple to explain, D hard to game, E land and expand, F fits OSS expectations.
| Option | A | B | C | D | E | F | Total |
|---|---|---|---|---|---|---|---|
| Per seat | 1 | 2 | 2 | 1 | 2 | 1 | 9 |
| Usage (runs) | 1 | 0 | 1 | 1 | 1 | 0 | 4 |
| Per resource | 2 | 2 | 1 | 1 | 2 | 1 | 9 |
| Flat platform fee | 0 | 2 | 2 | 2 | 0 | 1 | 7 |
| Open core, paid control plane | 2 | 1 | 2 | 1 | 1 | 2 | 9 |
| Hybrid | 2 | 1 | 0 | 2 | 2 | 1 | 8 |

Open core is a layer (what is free), per seat and per resource are units (how it scales), so they combine. Per seat and per resource tie at 9; tie-break is the sales evidence: the Northwind head of platform can approve under 10k a year on a team card (transcript, sample), and seats are what the 6 current teams already bought.

## 5. Sanity arithmetic (assumptions labelled)
Assumptions: seats are 10 percent of engineers (Lumen Robotics 8 seats at 75 engineers is 10.7 percent, but Northwind is 6 of 140, 4.3 percent, so 10 percent is the high end; sample data). Per resource price of 100 USD per database per month is HYPOTHETICAL, no data supports it; production databases assumed at 1 per 10 engineers. Alternative cost: one lock incident like Northwind's (5 people, about 8 hours each, at an ASSUMED 100 USD per loaded hour) is 5 x 8 x 100 = 4,000 USD of labour, excluding lost checkout revenue (not estimated).

| Company | Seats | Per seat 40 USD (x12) | DBs | Per DB 100 USD (x12, hypothetical) |
|---|---|---|---|---|
| 20 engineers | 2 | 960 USD per year | 2 | 2,400 USD |
| 100 engineers | 10 | 4,800 USD | 10 | 12,000 USD |
| 300 engineers | 30 | 14,400 USD | 30 | 36,000 USD |

Reading: at 100 engineers the seat price (4,800) is about 1.2 incidents of labour per year, and sits under the 10k line that needs the VP. At 300 engineers it is 14,400, above that line, so expect a VP signature. For reference only: Atlas Pro lists 9 USD per developer per month (https://atlasgo.io/pricing), which for 100 developers is 10,800 USD per year before usage fees, if every engineer counts as a developer (assumption).

## 6. Recommendation
Open core with a paid control plane, priced per seat, where a seat is a named Cloud user who can approve or run migrations (viewers free; proposal). Buyer sentence: "The CLI is free forever; Lattice Cloud is 40 dollars a month for each person who approves or runs migrations, and you can see every risky change before it ships."
Is 40 USD wrong? Evidence says not clearly: it is below Bytebase Cloud (50 USD per extra seat) and above Atlas Pro (9 USD) on listed seat prices, but no buyer has been quoted another price, so price level is untested. Hesitation in the transcript was not about 600 USD, it was security review.

Switch to per database or hybrid if (3 signals): (1) 3 or more 100+ engineer buyers say they cannot predict seat counts; (2) seat sharing shows up (active users per seat above the paid count in usage logs); (3) the average team has under 3 seats but 5+ protected databases.

## 7. First 5 validation questions
1. Who would need a login to approve or run a risky migration, and how many people is that?
2. Who signs for a tool like this, and what is the amount that needs a second signature?
3. What do you spend today on an incident, in hours and people, when a migration goes wrong?
4. If this were priced by database rather than person, which would be easier for you to forecast?
5. At what monthly price per seat would you stop and ask for approval, and at what price would you say it is too cheap to trust?

Not verified: Flyway prices; Alembic pricing; any statistic on market seat ratios.

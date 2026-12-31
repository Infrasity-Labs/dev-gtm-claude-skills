# Example run: Intro Requests

A recorded run of `/chief-intro-requests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Ask my investors and board for intros to platform leads at fintech companies. Write the intro emails and tell me who to ask.

## The result

# Intro requests, 2027-02-01 (Lattice, based on sample data and public pages)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff) plus public web pages that were opened during the run. No inbox, CRM, LinkedIn or any account was opened. Connector names are FICTIONAL sample data.

## 1. Ideal target
One sentence: a head of platform or platform engineering lead at a fintech or payments company with 20 to 300 engineers that runs PostgreSQL or MySQL and changes production schemas often.
Qualifying signals: (1) a public job or engineering page that names a platform or SRE lead and PostgreSQL or MySQL; (2) public writing about migration or lock risk; (3) company size in the 20 to 300 engineer range (not verified for any target below).

## 2. Target list with sources (pages actually opened)
| Target | What the page said | URL | Fit |
|---|---|---|---|
| Money Forward (fintech, Tokyo) | Job page "SRE and Platform Engineering Lead, PRE Division, Platform Department 2" (listed 2026-12-28). The PRE Division runs infrastructure, SRE and platform for all company products; stack includes Amazon RDS and Aurora (MySQL / PostgreSQL), Terraform, Kubernetes. | https://www.tokyodev.com/companies/moneyforward/jobs/sre-and-platform-engineering-lead-pre-division-platform-department-2-tokyo | Good on database and platform signals. Engineer count not verified, likely above 300 (not verified). |
| BoundLayer (engineering services partner for SaaS and fintech) | Public guide, 2026-10-08: says every migration gets "an expected lock, runtime, I/O profile, compatibility window, observability plan, abort condition". Not a buyer: a possible channel partner. | https://boundlayer.io/blog/zero-downtime-postgresql-migrations | Partner lead rather than a customer. Size not verified. |

Opened but rejected: hirify.me Head of Platform Engineering (Fintech) job lists PostgreSQL but the company name is hidden, so it cannot be a target (https://hirify.me/jobs/1191277-head-platform-engineering-gcp). silver.dev job page is closed (https://silver.dev/jobs/serie-b-fintech-company-lead-engineer). Stripe's migrations blog post (https://stripe.com/blog/online-migrations) describes online migrations at a scale far above the target profile, so it is not a target.
Third request: ask Sam for portfolio platform leads (names not provided, from the provided connector list, not a web target).

## 3. Connector mapping
| Target | Connector | Reason | Source |
|---|---|---|---|
| Money Forward | Ines Duarte | former VP Engineering at a payments company, so she may know fintech platform people; whether she knows anyone at Money Forward is unknown, so the ask says so | connectors.md item 2 |
| BoundLayer | Maya Ortiz | peer founder in database tooling; may know services firms in this space (unknown) | connectors.md item 5 |
| Fintech portfolio platform leads (unnamed) | Sam Okafor | portfolio includes fintech and infra, made the Brightline intro | connectors.md item 1 |

## 4. Asks to connectors
**To Ines (85 words)**
Hi Ines, could you introduce me to someone on the platform engineering side at Money Forward, a fintech whose public job page lists MySQL and PostgreSQL on AWS? If you do not know anyone there, no problem at all. I build Lattice, an open-source tool for safe database migrations, and I would like a 20 minute conversation about how their platform team handles risky schema changes. I will send a short blurb you can forward, and I will keep it brief. No is completely fine.

**To Maya (80 words)**
Hi Maya, I found BoundLayer's public guide on zero-downtime PostgreSQL migrations and it describes the same problem Lattice works on. Do you know anyone on that team? I would value a short introduction, and if it is not a fit, no worries at all. I will send a forwardable note so it costs you one minute. I build Lattice, an open-source migration safety tool, and I am looking for engineering teams who handle schema changes for clients. No is fine.

**To Sam (68 words)**
Hi Sam, thank you for the Brightline intro. Could you introduce me to one or two more heads of platform at fintech or infrastructure companies in the Harbor portfolio, ideally teams with 20 to 300 engineers that change production schemas weekly? I will send a forwardable blurb that takes a minute to pass on, and I will keep any follow-up short. If nobody fits, no problem at all.

## 5. Forwardable blurbs (affiliation disclosed: the sender builds Lattice)
**For Money Forward (95 words)**
Hello, I am the founder of Lattice, an open-source (Apache-2.0) command line tool that plans a database migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL. We are a seed-stage team of three with 11 design partners (sample figures). I saw Money Forward's platform team is hiring for work on MySQL and PostgreSQL databases. Would you be open to a 20 minute call to compare notes on schema change risk? Happy to share a demo, no obligation.

**For BoundLayer (93 words)**
Hello, I am the founder of Lattice, an open-source (Apache-2.0) command line tool for safe database migrations: it plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL, and we work with 11 design partners (sample figures). I read BoundLayer's guide on zero-downtime PostgreSQL migrations, which asks teams to record the expected lock and runtime before running a change. Could we speak for 20 minutes about whether this fits your client work? No obligation.

For the Sam request, send the Money Forward style blurb with the company name left generic once he names targets. Each blurb is different and uses only the product brief facts. "11 design partners" is a sample figure: confirm it before sending.

## 6. Tracking table
| Connector | Target | Date asked | Status | Next touch |
|---|---|---|---|---|
| Ines Duarte | Money Forward | 2027-02-02 (planned) | draft | 2027-02-09 |
| Maya Ortiz | BoundLayer | 2027-02-03 (planned) | draft | 2027-02-10 |
| Sam Okafor | portfolio platform leads | 2027-02-04 (planned) | draft | 2027-02-11 |

Nothing has been sent.

## 7. Thank-you template
"Thank you, [name], for the introduction to [target]. I will keep it short and let you know how it goes. If there is something I can do for you in return, tell me."

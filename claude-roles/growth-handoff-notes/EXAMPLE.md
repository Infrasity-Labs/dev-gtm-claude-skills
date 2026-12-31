# Example run: Handoff Notes

A recorded run of `/growth-handoff-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Harbor Health just crossed our hot threshold. Write the handoff note so I can prep for a call with them.

## The result

# Handoff note: Harbor Health (FICTIONAL sample account), date 2026-12-29

All usage numbers come from the Harbor Health row in `accounts-usage.csv` (fictional). No web pages were opened (see Public facts).

## Account header
- Name: Harbor Health. Size range: 280 employees (inside the 20 to 300 ICP). Plan: free. Products used: shadow runs and applied migrations on PostgreSQL.
- Owner: founder. Date: 2026-12-29.
- Trigger: crossed the hot score (80) and the security interest alert (security page 9 views, SSO page 5 views).

## Usage story (30 days, from the data row only)
- 6 users in 1 team used Lattice in the last 30 days.
- 33 shadow runs and 12 migrations applied, all on PostgreSQL.
- 4 invites sent, so the tool is being spread inside the company.
- No approvals trial used; the approvals and audit log features are paid Cloud features.
- Intent: 5 pricing page views, 9 security page views, 5 SSO page views. SSO is only on the custom plan.
- What failed or changed recently: not in the data (no failure counts or week-over-week history in the export); ask.

## Public facts with URLs
Not verified. Harbor Health is a fictional sample account, so no public site, engineering blog or job posts exist to open, and searching for a similarly named real company would attach another organisation's facts to this account. For a real account: open the company site, engineering blog and careers pages only, record each URL and mark each fact "public and verified" or "not verified"; never log in or scrape.
| Fact | Source | Status |
|---|---|---|
| Database stack | none | not verified (usage shows PostgreSQL only) |
| Engineering size | none | not verified (280 employees total, from the usage export) |
| Compliance claims | none | not verified |

## Roles to find (titles, no names)
- User champion: the power user who runs the shadow runs and applied the 12 migrations. Find through the signup that created the workspace, in the customer's own account page.
- Economic buyer: head of platform or VP engineering (ICP buyer). Ask the champion who owns database change decisions.
- Blocker: security or compliance owner. The 9 security and 5 SSO page views suggest this person is already involved.
The team finds them from what the customer discloses in the conversation, not through scraping or guessing.

## Need hypothesis, evidence and risks
Hypothesis: Harbor Health runs production PostgreSQL migrations with several engineers and is checking security and SSO requirements before standardising on Lattice for the team.
Evidence: 6 users and 4 invites; 12 migrations applied; 9 security and 5 SSO views; 5 pricing views.
Risks: (1) SSO (SAML) is sold only on the custom plan, which may be a blocker for a 280 person company; (2) they may use Flyway, Liquibase, Atlas or Alembic already (unknown); (3) one team only, so the buyer may not be involved yet; (4) no approvals trial yet, so the paid feature gap is unproven.
Questions to ask: which tool does the team use today and why look at Lattice; what compliance requirement drives the SSO question; who approves production schema changes; how many engineers touch migrations; what blocked the approvals trial.

## First call plan
- Opener (discloses who you are): "Hi, I am [name], founder at Lattice. I saw your team has been running shadow runs and wanted to ask whether anything has been unclear or slow. I am not here to pitch."
- 5 discovery questions:
  1. How do you ship schema changes to production today and who reviews them?
  2. What happened the last time a migration caused a lock or an incident?
  3. What security or compliance checks must a tool like this pass?
  4. Which databases beyond PostgreSQL do you need? (Lattice supports PostgreSQL and MySQL; SQLite is beta.)
  5. Who would need to say yes, and what would a successful trial look like?
- Demo moment: the shadow run report showing lock risk and estimated duration before the migration is applied, on one of their real migrations.
- Next step to propose: the 3 month pilot at a flat 600 USD (product brief). Arithmetic for context: 6 seats at 40 USD per seat per month is 240 USD per month, 720 USD over 3 months, so the flat pilot costs less than the per-seat price for 3 months at the current 6 users.
- Objections and honest answers: "We need SSO": SSO is on the custom plan only, we can quote it, we will not promise a date for changing that. "We already use another migration tool": ask what it does not cover, show the shadow run, do not criticise the other tool without evidence. "Open source is enough": yes, the core is Apache-2.0; Cloud adds approvals, audit log and hosted dashboards.

## Follow-up email draft (send only after the call)
Subject: Notes and next step from our call
"Thanks for the time today. Summary: [their process], [their concern]. As discussed, the next step is a 3 month pilot with Lattice Cloud at a flat 600 USD, covering approvals and the audit log, and I will send the security summary and the SSO options. If it helps, I can run a shadow run on one real migration with you. - [name], Lattice (I am on the vendor team)."

## CRM fields to update
Account name; plan (free); PQL score (80) and date; trigger (security interest); owner; stage (first call booked); champion title (unknown); buyer title (unknown); SSO need (yes/no after call); current tool (ask); next step and date.

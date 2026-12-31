# Example run: SSO Check

A recorded run of `/growth-sso-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> A 280 person company on our free plan keeps reading our security and SSO pages. Should we add Google login and is SSO blocking enterprise deals? What do I tell sales when they ask 'do you support SSO?'

## The result

# SSO and sign-in options check: Lattice (output of growth-sso-check)

**NOTE: Lattice is FICTIONAL; its facts come from sample files. Competitor facts come from real pages opened on 2026-12-29 (URLs in the table). No request data (sales notes, tickets, lost deals) was provided, so this is a decision framework, not a measured demand study.**

## Current auth matrix (from signup-flow.md)
| Method | Offered today | Plan or path | Serves |
|--------|---------------|--------------|--------|
| Email and password (with 6 digit email code) | yes | all | individual developers and small teams |
| GitHub login | yes | all (first button) | backend engineers |
| Google login | no | none | developers and non-engineers at Google Workspace companies |
| Microsoft login | no | none | corporate IT |
| Magic link | no | none | individual developers |
| SAML SSO | yes, sold only on a custom plan | custom plan | corporate IT and security reviewers |
| SCIM | not mentioned by the user | none known | corporate IT |

## Competitor SSO table
| Tool | Plan that has SSO | What the page says | Price stated | URL |
|------|-------------------|--------------------|--------------|-----|
| Atlas (Ariga) | Atlas Enterprise | Enterprise card: "Everything in Pro, plus: ... SSO with Okta, Microsoft Entra ID, JumpCloud and others", plus audit logs | Pro: "$9 per developer, per month" plus usage-based pricing; Enterprise: "Custom per database"; SSO has no separate price | https://atlasgo.io/pricing |
| Redgate Flyway | Flyway Enterprise | Feature table lists "SSO and enterprise authentication: Single sign-on and enterprise auth support" under Flyway Enterprise features; Flyway Community is "free for individual developers, with no governance controls" | not stated (page says get in touch; the /products/flyway/pricing/ URL redirected to the overview page) | https://www.red-gate.com/products/flyway/features/ |
| Liquibase Secure | not stated on the pricing page. Pricing page lists Starter, Team, Business, Enterprise (all "Get a Quote") and shows Role-Based Access Control only on Business and Enterprise. A docs page says an Administrator can configure Microsoft Entra single sign-on per workspace with OpenID Connect or SAML 2.0 | SSO plan gate: not stated | not stated (quote only) | https://www.liquibase.com/pricing and https://docs.liquibase.com/secure/manage-6-0-1/administer-liquibase-server/manage-users-and-access/configure-single-sign-on-with-microsoft-entra |

Alembic was skipped: it is an open source library with no hosted plans (not opened; reason stated, not a claim about its features).
Reading: in the two pages that state a gate (Atlas, Flyway), SSO sits in the top (enterprise) tier. That is two tools, not a market norm.

## Readiness checklist
| Item | Status | Basis |
|------|--------|-------|
| SAML SSO | have (custom plan only) | signup-flow.md |
| SCIM | missing (unconfirmed) | not mentioned by the user |
| Audit log | have (Cloud) | signup-flow.md |
| Enforced SSO | missing (unconfirmed) | not mentioned |
| Session length control | missing (unconfirmed) | not mentioned |
| Role model | have in part (approvals in Cloud); admin roles unconfirmed | signup-flow.md |

Planned items: none reported (no roadmap given).

Demand signal from the sample (accounts-usage.csv, 8 accounts, not requests): Harbor Health (280 employees, free plan) has 9 security page views and 5 SSO page views; Northwind Freight (240 employees, free plan) has 4 and 3. Both are over 200 employees and neither pays. The other 6 accounts have 0 to 2 security views and 0 SSO views.

## Recommended gating and reasoning
- **Free for everyone:** GitHub, Google (to add), email login. Basic secure login must not be paywalled and the first method should match how backend engineers already sign in.
- **Team or Cloud plan:** domain-based auto join (to build), no price change.
- **Enterprise (custom plan):** SAML SSO, enforced SSO and SCIM when built, with audit log. Security features are a legitimate paid lever, matching Atlas and Flyway on the pages above. **No SSO price is proposed:** none is given in the inputs and the competitor pages do not state one.

## Sales answer text
"Yes. SAML single sign-on is available today on our custom plan, together with the audit log in Lattice Cloud. GitHub login is available on all plans. Google login and SCIM are not available today. [Before sending, confirm with the founder: SCIM, enforced SSO and session controls, which are unconfirmed here.]" No roadmap was given, so none is promised.

## Prioritised work items
Basis: users affected (signups through email today) and deals blocked (security-page interest among 200 plus person accounts, sample); no deal-loss data exists, so the ranking is judgement.
1. Add Google login (affects every email-path signup; the signup page converts 30.0 percent, 372 of 1,240).
2. Publish an SSO and security page section with plan and status (the two accounts above are reading these pages without an answer).
3. Confirm SCIM, enforced SSO and session controls with the founder, then update the sales answer.
4. Domain-based auto join for teams.
5. Self-serve SAML or SCIM only after 3 logged enterprise requests (rule proposed, not evidence).

## Metrics
Signups by method (`signup_completed` has a method property; the `SignUp` event fires twice for GitHub signups, so use `signup_completed`); signup page submit rate; enterprise-stage conversion for accounts of 200 plus employees; SSO and security page views to sales contact.

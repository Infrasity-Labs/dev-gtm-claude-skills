---
name: growth-sso-check
description: "Produces a signup and sign-in options review: social login, SSO and SAML readiness, enterprise gating and the effect on conversion and security reviews. Use when asked to \"check our SSO\", \"should we offer Google login\" or \"is SSO blocking enterprise deals\"."
---

# SSO Check

Role: The Claude Head of Growth. Folder: Signup Flow.

## When to use
Teams of 20 to 300 engineers expect GitHub or Google login and larger ones ask for SAML in security review. The founder wants to know what to offer, to whom, and at what price point.

## Inputs
- Current auth options and plan gating. Missing: ask which methods exist today.
- Evidence of requests: sales notes, support tickets, lost-deal reasons. Missing: say there is no request data and treat the output as a decision framework.
- Target buyer profile.

## Steps
1. List the auth methods available per plan and path: email and password, magic link, GitHub, Google, Microsoft, SAML SSO, SCIM. Note for each who it serves (individual developers vs corporate IT).
2. Open the SSO or enterprise pages of 3 comparable developer tools (use web search for competitors; for the example brief: Flyway, Liquibase, Atlas, Alembic or Atlas Cloud). Open the page itself; a search summary is not a source. Record each URL. Note which plan gates SSO and what it costs, only as stated on the page. If the page does not say, or a pricing URL redirects elsewhere, write "not stated". Skip a tool with no hosted plans (for example a library) and say why.
3. Map the signup friction: does the first login method match how the buyer already logs in? A developer tool for backend engineers should lead with GitHub and Google; check domain-based auto join for teams.
4. Assess enterprise readiness: SAML, SCIM, audit log, enforced SSO, session length, role model. Mark each as have, planned, missing, based only on what the user told you. If the user did not mention an item, mark it "missing (unconfirmed)" and list it as a question before the sales answer is sent.
5. Decide the gating: which methods are free, which sit on a team plan, which on enterprise, with the reasoning (security feature as a paid lever, but not blocking basic login).
6. Write the sales-ready answer to the question "do you support SSO?" with the truthful current status and roadmap if the user gave one.
7. List the work items ranked by deals blocked or users affected, and the metric to watch (signups by method, enterprise stage conversion).

## Output
Write `signup-flow/sso-check-<date>.md` with: Current auth matrix; Competitor SSO table (tool, plan, what page says, URL); Readiness checklist; Recommended gating and reasoning; Sales answer text; Prioritised work items; Metrics.

## Done when
- [ ] An auth matrix lists every method with who it serves.
- [ ] At least 3 comparables are cited with URLs, and unstated prices are marked not stated.
- [ ] Gating recommendation includes reasoning and the sales answer is truthful to the current state.
- [ ] Readiness items are marked have, planned or missing.
- [ ] Work items are ranked with a basis.

## Do not
- Do not claim a competitor has or lacks a feature without a page opened.
- Do not say SSO is supported when it is only planned.
- Do not invent price points.
- Do not paywall basic secure login.

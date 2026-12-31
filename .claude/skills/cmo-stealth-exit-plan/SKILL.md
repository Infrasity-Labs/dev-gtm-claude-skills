---
name: cmo-stealth-exit-plan
description: "Plans how to move a product from private or stealth to public: readiness gates, staged access, narrative, who is told first and a dated announcement sequence. Use when someone says 'we are coming out of stealth', 'plan our public beta' or 'how do we go public without a flop'."
---

# Stealth Exit Plan

Role: The Claude Devtool CMO. Folder: Launches.

## When to use
The product, or one part of it such as a hosted tier, has been built quietly with design partners or a private beta, and the team must decide when and how to announce. They need staged exposure with gates, so the public sees a product that works and the early users feel respected.

## Inputs
- Current stage: users, design partners, waitlist, known bugs, security review status. State which part is private and which is already public. If missing, ask for the number of active users and top 3 open problems. Anything still missing is 'unknown', never guessed.
- Target date or trigger. If missing, propose a gated date range.
- Design partner permissions to be named. If missing, assume none can be named and write them as 'Partner 1 to 11'.
- Today's date, to turn gates into calendar dates.

## Steps
1. Write the readiness gates, each checkable: install from a clean machine works, docs cover install and the main task, pricing and terms are live, support route exists, privacy and security page exist, and a status or incident plan exists. Mark each pass, fail or unknown with the input that supports the mark. Unknown counts as a blocker for the stage that needs it.
2. Define the stages: private, invite (design partners and waitlist), open beta with a limit, public launch. For each stage give entry criteria, who is allowed, what is said and the exit metric (for example 7 day activation, open bugs count). Set thresholds as proposals for the team to confirm.
3. Write the narrative: why we built it, what changed, what we learned from early users. Draft a written permission request for each design partner (name, quote, logo, each separate) and a tracker with status 'not asked'. You cannot record a partner's answer yourself; an answer exists only when the partner has replied in writing.
4. Plan the order of telling: design partners first (a personal message), then waitlist, then community and newsletters, then public channels. Draft the first message for each audience, about 80 words each, honest about the product stage. Do not state waitlist or user numbers that were not given.
5. Decide the licence, repo visibility and pricing disclosure date. Prepare the public repo checklist: README, LICENSE, CONTRIBUTING, CODE_OF_CONDUCT (the files GitHub's community profile checks, `https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/about-community-profiles-for-public-repositories`) plus a security policy file and a contact for reports.
6. Prepare for the downside: support load, negative feedback, discovered security issue. Assign an owner and a response time per situation.
7. Create the dated sequence, with a go or hold decision meeting before each stage, an owner and the evidence reviewed.

## Output
Write `launches/stealth-exit-plan-<date>.md` with sections: Readiness gates table, Stage plan (entry, audience, message, exit metric), Narrative, Telling order with drafted messages, Public repo checklist, Risk plan, Dated sequence.

## Done when
- [ ] Readiness gates are checkable and each is marked pass, fail or unknown.
- [ ] Each stage has entry criteria, an audience and an exit metric.
- [ ] Messages to design partners and waitlist are drafted and honest about stage.
- [ ] Permission to name partners is handled in writing.
- [ ] A dated sequence has go or hold meetings.

## Do not
- Do not name customers without their written permission.
- Do not fake traction or waitlist numbers.
- Do not skip security and support readiness.
- Do not announce publicly before partners are told.
- Do not mark a gate pass without evidence.

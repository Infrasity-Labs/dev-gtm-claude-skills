---
name: gtm-discord-setup
description: "Designs a Discord or Slack community for a developer product: purpose, channel structure, roles, rules, onboarding, a moderation plan and a 30-day activity plan. Use when a founder says \"should we start a Discord\", \"set up our community server\" or \"our community is empty\"."
---

# Discord Setup

Role: The Claude GTM Co-founder. Folder: Community.

## When to use
Users ask for a place to talk, or the founder wants a support and feedback channel that is not email. The setup must work with a tiny team: it needs a clear purpose, low moderation load and a visible path to useful answers.

## Inputs
- Product brief and user numbers. If missing, ask for the number of active users and where support happens today.
- Existing channels: GitHub Discussions, issues, Slack. If missing, assume GitHub issues only.
- Founder time per week for the community. If missing, assume 3 hours.

## Steps
1. Decide whether to start: write the case for and against using the numbers. Rule of thumb as guidance: fewer than a few dozen active users may be better served by GitHub Discussions; consider that an empty server harms credibility. Record the decision and the trigger to revisit.
2. Open the current Discord community guidelines and server setup documentation (or Slack equivalent) and record the URLs; note the platform rules on bots, age and data. If the pages opened do not cover one of these, write "not verified" rather than guessing.
3. Design the channels: welcome and rules, announcements (read-only), help, show and tell, feedback, releases, off-topic; for a small server keep under 8 channels in total, counting the private moderator channel that Discord's Community feature requires. Write the purpose line of each.
4. Design roles: maintainers, customers (verified by a legitimate process, not by exposing private data), contributors, members. Write what each can do.
5. Write the rules (6 to 8 lines): be respectful, no spam or unsolicited promotion, how to ask for help with the version and logs, security issues go to a private route, and a code of conduct link. Write the moderation procedure: warn, mute, ban, and an appeal route, plus the escalation for harassment.
6. Write the onboarding message and a welcome flow with 3 questions and a pointer to the quickstart; add a template for a good help question.
7. Write the 30 day plan: a seed of 10 real invitees (customers and design partners who agreed), weekly office hours, a weekly thread, who answers within what time, and the metrics (questions answered under 24 hours, weekly active members, support tickets moved from email).
8. List the risks: unanswered questions, a toxic member, a security leak, and the response.

## Output
Write `community/discord-setup-<date>.md` with the go or no-go, channel and role tables, rules, moderation procedure, onboarding copy, the 30 day plan, metrics and risks with platform doc URLs.

## Done when
- [ ] The go or no-go is justified with the numbers given and a revisit trigger.
- [ ] The channel list has a purpose for each and fewer than 8 channels for a small server.
- [ ] Rules and a moderation procedure with escalation are written.
- [ ] The 30 day plan names who answers within what time.
- [ ] Platform documentation was opened and cited.

## Do not
- Create fake activity or sock puppet members.
- Open many channels for a tiny community.
- Promise response times the founder cannot keep.
- Expose customer identities for role verification.

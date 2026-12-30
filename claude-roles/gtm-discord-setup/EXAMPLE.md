# Example run: Discord Setup

A recorded run of `/gtm-discord-setup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Should we start a Discord? Users keep asking for a place to talk and support is all over email. Design the server if it is a yes. I can give it about 3 hours a week.

## The result

# Discord setup for Lattice (community/discord-setup-2026-12-29.md)

Product: Lattice (FICTIONAL, product-brief.md and customer-list.md). All user numbers below are sample data. Nothing was created on Discord.

Platform docs opened for this plan:
- Discord Community Guidelines: https://discord.com/guidelines
- Enabling Your Community Server: https://support.discord.com/hc/en-us/articles/360047132851-Enabling-Your-Community-Server
- GitHub Discussions overview (the alternative): https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions
Slack was not researched; the plan is Discord only.

## 1. Go or no-go: **Conditional go, small and seeded**
Numbers (sample): 42 activated users in the last month, 6 paying teams with 36 seats (customer-list.md), 11 design partners, 1,900 GitHub stars, 3 staff, 3 founder hours per week, 1.0 launch in six weeks.

**For:** 42 activated users is slightly above the "few dozen" rule of thumb in the skill, and 17 named parties (11 design partners plus 6 paying teams; the two groups may overlap, overlap is not known) can seed the server on day one. Support currently sits in email and GitHub issues, so questions and answers are not searchable. The 1.0 launch will bring new users who need a place to ask.
**Against:** 42 activated users can still produce a quiet server. An empty server hurts credibility. Founder time is 3 hours a week and a late answer is worse than no channel. Customer health is uneven (1 at risk and 1 quiet of 6 teams, per the sample), so it will not be a lively room from day one.
**Decision:** go, but with the smallest server that can work and GitHub Discussions kept as the fallback (https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions says Discussions lets a project's community talk "without third-party tools" and answers can be marked).
**Revisit trigger (day 30):** if fewer than 10 members post in week 4, or fewer than 70 percent of help questions get a first reply within 24 hours on weekdays, close the help channel into GitHub Discussions and keep Discord as announcements only. Re-check again when activated users pass 150 (an assumption, not a benchmark).

## 2. Platform rules to build around (opened pages)
- Community Server requirements (https://support.discord.com/hc/en-us/articles/360047132851-Enabling-Your-Community-Server): verification level requiring a verified email, the explicit media content filter, a rules or guidelines channel, a community updates/moderators channel, and compliance with the Community Guidelines.
- Community Onboarding lets new members pick roles and channels by answering questions; the page says the Welcome Screen can no longer be edited if a Community server still has it enabled, and recommends Community Onboarding instead. Use Onboarding.
- Discord guidelines (https://discord.com/guidelines): no unsolicited bulk messages, no artificially inflating membership or engagement (rule 15), no self-bots (rule 14), do not misrepresent identity (rule 18), do not share personal information without consent (rule 3). These shape the rules below: the seed must be real people, no fake accounts.
- Discovery listing is limited to servers with more than 1,000 members or partnered servers per the same page, so do not plan on organic discovery.
- Age and data: the guidelines page says users under 18 must not be exposed to sexual content and that PII cannot be shared without consent. Not researched: Discord's minimum account age (not verified here).

## 3. Channels (7 total, under 8)
| Channel | Purpose |
|---|---|
| #welcome-and-rules | Read-only. Rules, how to get help, code of conduct link, who the maintainers are. Required rules channel. |
| #announcements | Read-only. Releases, breaking changes, office hour times. |
| #help | One thread per question. Ask with version, command, error, expected result. |
| #show-and-tell | Users share migrations, CI setups, write-ups. |
| #feedback | Feature requests and "what did not work". Link to the GitHub issue once triaged. |
| #releases | Read-only feed of GitHub releases for people who want only that. |
| #mod-updates | Private. Required Community channel for Discord's moderation updates; maintainers only. |

Off-topic is left out on purpose: a tiny server does not need it, and it is where unmoderated noise starts. Add it only if members ask.

## 4. Roles
| Role | Who | Can do |
|---|---|---|
| Maintainer | The 3 staff | Manage channels and members, post in read-only channels, run moderation |
| Customer | Members from paying teams | Visible badge and access to #help priority threads. Verified by the team's champion confirming by DM or by joining through a private invite link sent by the founder to a work email already known to the team. No customer list, contract or usage data is shown in the server. |
| Contributor | Anyone with a merged PR | Badge only; no extra permissions |
| Member | Everyone else | Read, post in #help, #show-and-tell, #feedback, create threads |

Customer identity is never posted in the server, and the badge does not say which company.

## 5. Rules (posted in #welcome-and-rules)
1. Be respectful and follow the Code of Conduct (link: add the CONTRIBUTING/CoC file from the repo).
2. No spam and no unsolicited promotion. Maintainers may post about Lattice; others need a moderator's OK first.
3. Asking for help: give version, OS, database and version, the command and the full error, as text, not a screenshot.
4. Never paste secrets, connection strings or customer data. Redact before posting.
5. Security issues go to the private security route in the repository's security policy, not to the server.
6. One question, one thread; do not cross-post to several channels.
7. No unauthorised bots or automation; Discord's guidelines ban self-bots (https://discord.com/guidelines).
8. Moderators decide; disagree in a DM to a maintainer, not in public.

**Moderation procedure:** (1) private reminder with the rule number; (2) second incident: 24 hour mute (Discord timeout); (3) third incident or any single serious breach: ban. Anyone can appeal once by DM to a maintainer, answered within 3 business days by a maintainer who did not issue the action (with 3 staff, rotate). **Harassment, threats or doxxing:** act first (remove the content and ban), then report to Discord using https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord, which the guidelines page links (that report page was linked, not opened).

## 6. Onboarding
**Welcome message (posted in #welcome-and-rules):** "Welcome to the Lattice community. Lattice plans, tests and applies database migrations safely. Start at the quickstart in the docs (link). Ask questions in #help using the template pinned there. Security issue? Do not post it here; use the repository security policy. Maintainers answer on weekdays, usually within one business day."
**Onboarding questions (Community Onboarding):** 1) Which database do you use: PostgreSQL / MySQL / SQLite / other (picks a role tag). 2) What are you doing: evaluating / in CI already / in production. 3) Where do you want help: getting started / a failing migration / feature ideas (shows #help, #feedback).
**Help template (pin in #help):** Version (`lattice --version`) | Database and version | Command run | What you expected | What happened (full text) | What you already tried.
Quickstart pointer: the sample says first success takes about 25 minutes; the welcome message links the quickstart and says so honestly.

## 7. 30-day plan (3 founder hours per week)
- **Before day 1 (week 0):** build and test the server; invite 10 real people who agreed: pick from the 11 design partners and the 6 customer champions. Ask each by email first; no one is added without consent. Seed two real threads (a pinned FAQ and the 1.0 roadmap question).
- **Week 1:** open to the 10 seeded people. Founder posts one weekly thread: "what slowed down your first run?".
- **Weeks 2-4:** one 30 minute office hour per week, same slot, announced in #announcements; weekly thread continues (Week 2: shadow run preview, Week 3: show your CI setup, Week 4: what to fix before 1.0).
- **Who answers within what time:** founder checks #help in two 20 minute blocks per weekday (about 3 hours a week with the office hour and weekly thread). Target: first reply within one business day (24 hours, weekdays only). One engineer on rotation covers the days the founder is out. The channel topic states "weekdays, usually within one business day". No weekend or sub-hour promise is made.
- **Metrics (day 30):** questions answered under 24 hours (target 70 percent), weekly active members (target 10 or more), support emails moved to Discord or GitHub (count emails answered with a link to #help). Targets are proposals, not benchmarks. Baselines are 0 because no server exists yet; this plan does not invent a starting figure for email volume (not provided in the sample files).
- Do not post fake activity, do not add accounts that are not real people.

## 8. Risks and responses
| Risk | Response |
|---|---|
| Unanswered questions | Daily blocks; if two business days pass, a maintainer posts an acknowledgement; if it recurs, shrink to GitHub Discussions (trigger above) |
| A toxic member | The moderation ladder above; log each action in #mod-updates |
| A security leak (secrets or customer data pasted) | Delete the message, tell the member privately to rotate the secret, note it in #mod-updates; security reports are redirected to the repository security policy |
| Empty server | Seed 10 consenting people, post weekly threads, do not inflate membership (Discord rule 15) |
| Customer identities exposed | Roles are verified through the champion or a private invite, never through public lists |

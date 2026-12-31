---
name: devrel-mod-guide
description: "Writes a moderator guide for a developer community: roles, rules in practice, response templates, escalation ladder and burnout limits. Use when asked for a \"mod guide\", \"moderation policy\" or \"how do volunteers handle spam\"."
---

# Mod Guide

Role: The Claude Head of DevRel. Folder: Community.

## When to use
The community is growing and moderation is ad hoc, or volunteers are about to join. The guide aims to keep it welcoming and consistent and to protect moderators.

## Inputs
- Rules and platform (contains spam, off-topic and support messages). If missing, ask for the platform and current rules.
- Staff and volunteer counts and hours. Default: 1 staff and 2 volunteers.
- Any code of conduct. If none, recommend adopting an established open source code of conduct and link its official page after opening it.

## Steps
1. Define the mission of moderation in 2 sentences: helpful, safe, on topic. List the moderator roles and powers (mute, delete, timeout, ban) and which require staff approval.
2. Turn each community rule into practice: a clear example of a violation, a borderline case and an allowed case. Use the sample messages (spam, off-topic font chat, vendor self-promotion with disclosure) where available.
3. Write the escalation ladder: gentle reminder, formal warning, timeout, ban, with when to skip steps (spam bots, harassment, leaked secrets).
4. Write 8 response templates: off-topic redirect, missing details in a help request, duplicate question pointer, spam removal log, warning, thanks for feedback, bug to GitHub handoff, and a de-escalation message. Keep each under 60 words, human tone.
5. Add a handling guide for sensitive cases: leaked credentials in a message (delete, tell the user to rotate), security reports (route privately to the security contact), harassment, and legal or press requests (escalate to staff).
6. Define the log: every action recorded with date, user handle, rule, action and moderator. State the appeal path and review quarterly.
7. Add moderator wellbeing: shift limits, no private arguments, a team channel for second opinions, and a rule to disclose affiliation when staff speak about the product. Add the onboarding checklist for new mods.

## Output
One file `community/mod-guide-<date>.md` with: Mission and roles, Rules in practice (examples), Escalation ladder, Response templates, Sensitive cases, Action log format, Moderator wellbeing and onboarding.

## Done when
- [ ] Each rule has a violation, borderline and allowed example.
- [ ] The escalation ladder states when steps can be skipped.
- [ ] At least 8 response templates are under 60 words.
- [ ] Sensitive cases (secrets, security, harassment) have a clear route.
- [ ] An action log and appeal path are defined.

## Do not
- Do not recommend shadow bans or deceptive moderation.
- Do not give moderators powers with no accountability.
- Do not suggest public shaming of rule breakers.
- Do not copy another community rules verbatim without crediting the source page.

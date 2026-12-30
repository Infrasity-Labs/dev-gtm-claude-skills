# Example run: Mod Guide

A recorded run of `/devrel-mod-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our Discord is growing and moderation is ad hoc. Two volunteers will join soon. Write a moderator guide that keeps it welcoming and protects the mods.

## The result

# Moderator guide: Lattice Discord (sample community, all fictional)

Date: 2026-12-29. The escalation ladder is adapted from the Contributor Covenant 2.1 Enforcement Guidelines (Correction, Warning, Temporary Ban, Permanent Ban), https://www.contributor-covenant.org/version/2/1/code_of_conduct/ (opened), which in turn credits Mozilla's enforcement ladder. No text is copied verbatim; the wording below is our own and the source is credited. Recommendation: adopt that code of conduct as the community's written code and link it from #start-here.

## Mission and roles

Mission: keep this community helpful, safe and on topic. We remove what harms people or buries help, and we explain why.

| Role | People (default) | Powers | Needs staff approval |
|---|---|---|---|
| Staff moderator | 1 | Delete, timeout, ban, change rules, handle sensitive cases | none |
| Volunteer moderator | 2 | Delete messages, move threads, timeout up to 24 hours | any timeout over 24 hours, any ban (except obvious bot spam, see ladder) |

Every action is logged (see Action log). Volunteers can ask a staff member to review any decision.

## Rules in practice

Examples use the sample export where a real sample exists; "borderline" cases are labelled hypothetical.

| Rule | Violation | Borderline | Allowed |
|---|---|---|---|
| 1 Be kind | Insulting someone for a basic question (hypothetical) | A blunt reply that is rude in tone but correct (hypothetical): send a friendly nudge | Answering a basic question patiently |
| 2 No spam or unsolicited promotion | spam_acct: "CHEAP SEO SERVICES click here" (DC Sat 12:00) | A member posts their own tool in #general with no context (hypothetical) | dana_k's showcase post, in #showcase, with a link |
| 3 Disclose affiliation | A staff member recommends Lattice in #help without saying they work there (hypothetical) | A post praising a tool where the poster's tie is unclear: ask them | dana_k: "disclosed: personal blog, no affiliation" (DC Wed 16:45) |
| 4 No DM sales | Unsolicited DM pitch to a new member (hypothetical) | A member offers help by DM; remind them to keep help public when possible | A member who asks "can I DM you?" and gets a yes |
| 5 Include details when asking for help | A bare "it does not work" with nothing else | newuser99: "how do I install" (DC Fri 10:02): use the missing-details template, do not warn | kai_dev: command, error text and what exists (DC Mon 09:40) |
| 6 Right channel | Repeatedly posting support questions in #announcements (hypothetical) | A font chat in #help | ruth_ops: terminal font question in #off-topic (DC Fri 10:30) |
| 7 No secrets | A pasted API key or password | A config snippet with a connection string that may contain a password: treat as a secret until checked | A config snippet with redacted values |

## Escalation ladder (adapted from the Contributor Covenant 2.1 ladder)

1. Reminder: a friendly public or private note pointing to the rule (templates 1 to 3).
2. Formal warning: a private message naming the rule and the next step (template 5).
3. Timeout: a temporary stop from posting, with a stated duration.
4. Ban: removal from the server, decided by staff.

Steps can be skipped to protect people or the server: bot-like spam goes straight to delete and ban; harassment or threats go straight to timeout or ban (staff decides); posted secrets are deleted at once (see sensitive cases) without any penalty on first mistake.

## Response templates (8, each under 60 words)

1. **Off-topic redirect** (29 words): Thanks for sharing! This one fits better in #general (or #off-topic if you keep it). I have moved it so people can find it. Happy to keep chatting there.
2. **Missing details in a help request** (31 words): Happy to help! To check this properly, could you share your Lattice version, OS, the exact command, and the full error text? Please remove any passwords. That lets us reproduce it.
3. **Duplicate question pointer** (33 words): Good question, and others have asked it. The answer is here: [link to the FAQ entry or earlier thread]. If it does not solve your case, reply in that thread with your details.
4. **Spam removal log (internal note)** (24 words): Removed message from [handle] in [channel]: unsolicited promotion (rule 2). Action: message deleted, account banned (bot-like spam). Logged by [moderator]. No public reply needed.
5. **Formal warning** (38 words): Hi [name], this is a formal warning: [short description] breaks rule [number]. Please follow the rules in #start-here. A repeat may lead to a timeout. If you disagree, reply to me or use the appeal route in #start-here.
6. **Thanks for feedback** (40 words): Thank you, this is useful. I have written it down for the team. Please add details or a use case in the GitHub issue so it does not get lost: [link]. I will update this thread when I hear back.
7. **Bug to GitHub handoff** (35 words): This looks like a bug. Could you open a GitHub issue with the version, OS, command and error text? Here is the link: [issue link]. I will watch for it and add what I can.
8. **De-escalation** (38 words): I can see this is frustrating. Let us keep the thread friendly and focused on the problem so we can help. If you would rather talk privately about it, message me. I am a staff member at Lattice.

## Sensitive cases

| Case | Route |
|---|---|
| Leaked credentials in a message | Delete the message at once, tell the person privately to rotate the credential, note it in the log. Do not shame them. |
| Security report (a vulnerability in the product) | Do not discuss in public. Ask the reporter to use the private security contact: [security contact to be set by staff, for example a dedicated email or GitHub security advisory]. Move the thread to staff. |
| Harassment | Remove the content, keep a copy for the log, apply the ladder (skipping steps if needed), check in privately with the target. |
| Legal or press requests | Do not answer. Escalate to staff immediately and reply only "thanks, a staff member will respond". |

## Action log and appeals

Log every action in a private staff channel or sheet with: date, user handle, rule, action, moderator, link or screenshot reference. No private messages or personal details beyond the public handle.
Appeal path: the person replies to the warning message or emails [appeals address to be set]; a different moderator reviews within 7 days and records the outcome. Review all log entries and the rules every quarter.

## Moderator wellbeing and onboarding

- Shifts: set limits that suit volunteers (for example no more than a couple of hours of active moderation per day, a recommendation to adjust) and a clear off-duty status.
- No private arguments: if someone argues, move to the team channel, get a second opinion, and answer once.
- Use a team channel for second opinions and for venting.
- Staff always say they work at Lattice when they talk about the product.
- Onboarding checklist: read the rules and the Contributor Covenant page; read these templates; shadow a staff moderator for a week; get roles and powers set; do a test action in a private channel; sign off the log format.

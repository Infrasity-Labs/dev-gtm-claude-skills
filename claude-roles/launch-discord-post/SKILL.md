---
name: launch-discord-post
description: "Drafts launch announcements for the product Discord or Slack and for partner communities, with channel etiquette, timing and a thread plan. Use when the user says \"announce in our Discord\", \"community launch post\" or \"write the Slack message for our users\"."
---

# Discord Post

Role: The Claude Launch Lead. Folder: Community.

## When to use
The product has its own community and the team will also visit other developer Discords and Slack groups. Owned communities want a warm, specific update and a role in the story. Other communities want you to follow their rules and to be useful before you announce anything.

## Inputs
- Product news and links. If link targets are missing, ask for the launch links.
- Channel structure of the owned server: announcements, general, support. If missing, assume #announcements and #general.
- Names of external communities where the team is a real member. If none, produce only the owned-community plan.

## Steps
1. Write the owned-community announcement in three versions: a short post for #announcements (under 120 words), a longer thread reply with details and a how-to-try section, and a direct invitation to the active members asking for honest feedback rather than praise.
2. Structure the short post as: what is new in a sentence, why you should care in a sentence, one command or link to try (never invent a command; link the quickstart if none is given), where to ask questions, and a thank you to the named contributors who agreed to be named. Use formatting that renders in Discord (bold, code blocks) and avoid mass pings; @everyone only if the server rules allow and the team has used it rarely.
3. Plan the thread: pre-seed three discussion prompts such as "what migration worries you most" in the channel, create a feedback thread, and assign who watches for questions in the first six hours.
4. For external communities, open the rules or the welcome page of each (public invite pages, pinned messages) where visible without joining under a false identity, and record the URL. Only plan a post where the team is already an active, honest member and the rules allow announcements; otherwise write "do not post". If the rules page cannot be opened (invite pages and Slack are often blocked), write "rules not verified" and "do not post"; never guess a rule. Use only members the user names as real members; do not assume membership.
5. Draft the external post: disclosure of affiliation first, useful framing for that community, a link, and an invitation to criticise. Keep it short and different for each community.
6. Create the schedule: owned community first at launch time, external posts later and staggered, with the answerer for each.
7. Add moderation prep: response to spam, to bugs, to a pile-on, and an invite tracking plan. Discord invites may not carry a source parameter, so use one redirect URL per source on your own site, or a separate invite per source, and say which one was not verified.

## Output
One file `community/discord-post-<date>.md` with: Owned announcement (short, long, invitation), Thread prompts, External community table (name, URL, rule evidence, decision), External drafts, Schedule with owners, Moderation prep.

## Done when
- [ ] The short announcement is under 120 words and includes a way to try it and where to ask questions.
- [ ] The owned plan has three discussion prompts and a named watcher for six hours.
- [ ] Each external community has a rule evidence URL and a post or do-not-post decision.
- [ ] External drafts disclose affiliation and, when there is more than one, differ from each other.
- [ ] A schedule with owners exists.

## Do not
- Do not join communities only to promote.
- Do not mass ping without permission.
- Do not post in places where announcements are banned.
- Do not use an account that hides the team link.

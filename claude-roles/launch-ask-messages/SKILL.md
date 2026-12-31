---
name: launch-ask-messages
description: "Writes personal ask messages for supporters: early access, feedback or sharing, by relationship tier and channel, with disclosure and a no-pressure close. Use when the user says \"draft the asks for launch day\", \"messages to our supporters\" or \"how do I ask friends to share\"."
---

# Ask Messages

Role: The Claude Launch Lead. Folder: Community.

## When to use
A supporter list exists and the user must now write 20 to 40 messages without them sounding like a template. The right ask is specific, easy to refuse and never a request to vote or review dishonestly. Messages go out in two waves: a heads-up a week before and a launch-day note.

## Inputs
- The supporter list (see Supporter List, or). If missing, ask for at least five names and the relationship.
- Launch date, links and what to say about it (launch brief and listing copy). If links are not live yet, write the heads-up wave only.
- Sender identity and channel per person: email, DM, Slack, Discord.

## Steps
1. Read the list and group people by tier and channel. For each group write the purpose of the message in one line: heads-up, early access, feedback request, launch-day share, or thank you.
2. Write the heads-up template (under 90 words): who you are to them, one sentence of what is launching and when, the specific thing you would value (try the release candidate, comment honestly, share if they like it), and a clear permission line "no worries if the timing does not work".
3. Write the launch-day template (under 70 words) with the direct link and the exact thing to do. Tell them to use their own words if they post, and that honest feedback including criticism is welcome. Do not supply a sample post line. Never ask for votes or ratings. Where a platform bans asking friends to upvote or comment (Show HN does), point to the repo or product, not the thread.
4. Personalise each message in the first line using a real fact from the list, such as a merged pull request or a feature they asked for. Produce one message per ranked person, up to 20 in full and the rest as a fill-in template with the personal line to write.
5. Add a disclosure note: when a supporter posts and has a relationship, such as being a customer, partner or compensated, they should say so; supply a plain phrase like "I use this at work and know the team".
6. Write the thank-you message and a non-response rule: one reminder at most, then stop. Include a tracking table and a send schedule.
7. Open the rules page of each channel used for asking (for example the Product Hunt help article on promoting a launch, and the Show HN guidelines at news.ycombinator.com/showhn.html) and record the URL and one quoted rule. If a page cannot be opened, write "not verified".

## Output
One file `community/ask-messages-<date>.md` with: Message purposes, Templates (heads-up, launch day, thank you), Personalised messages per ranked person, Disclosure phrase, Non-response rule, Send schedule and tracker, Rules URLs.

## Done when
- [ ] Heads-up and launch-day templates are under their word limits and contain a no-pressure line.
- [ ] Each fully written message has a first line using a real fact from the list.
- [ ] No message asks for votes, ratings or a scripted post.
- [ ] A disclosure phrase and a one-reminder rule are present.
- [ ] The send schedule has dates relative to launch and a tracker table.

## Do not
- Do not ask for upvotes or reviews.
- Do not write messages for people whose consent is unknown.
- Do not use fake urgency.
- Do not provide a script supporters must post verbatim.

---
name: launch-supporter-list
description: "Builds a ranked, consent-based list of people who might help on launch day, with how each could help and the evidence of the relationship. Use when the user says \"who can help us launch\", \"make a supporter list\" or \"who do we ask for launch day\"."
---

# Supporter List

Role: The Claude Launch Lead. Folder: Community.

## When to use
Launches that start with ten engaged people behave differently from those that start with none. The user has customers, contributors, design partners and friends in scattered places, and needs a list that is honest: people who actually use or like the product, who are asked for feedback or help sharing, never for votes or fake reviews.

## Inputs
- Sources of real relationships: CRM, design partner list, GitHub contributors and stargazers who engaged, Discord members, email replies. If none, ask the user to list ten people who have used the product.
- The launch date, channels and the ask types. If missing, use the launch brief or assume Product Hunt, Show HN and social.
- Privacy constraints: which contacts agreed to be contacted. If unknown, mark consent "unknown" and do not rank them as ready. Ask the user once who agreed to be contacted; if the notes do not say, every person is "unknown" and the ready group is empty.

## Steps
1. Collect candidates from the inputs only. For each person record name, role, how you know them, last interaction and date, where they are active, and consent status. Do not add people from a scrape or a purchased list.
2. Open the public profile page or repo contributor page of each candidate when the user gave a link, and record the URL and one verifiable fact such as a merged pull request. If no link was given, write "not verified" in that cell and do not search for the person. Do not log in anywhere and do not copy private data.
3. Classify each person by the help that matches them: use and give feedback, test the release early, write a candid review or post if they genuinely would, answer questions in the thread, introduce a creator or journalist, or no ask. Never plan to ask someone to vote, post a review they did not write, or pretend to be a stranger.
4. Score on three criteria from 0 to 2: relationship strength, relevance of their audience to the target persona, and availability around launch. Rank by the total and mark the ready-to-ask group.
5. Set a cap: ask about 20 to 40 people for a small team and no more than the team can personally message. Quality of relationship beats list size.
6. Define what each tier receives: early access, a chance to give feedback before launch, public thanks if they agree, never payment for opinions. Note disclosure rules for anyone who is compensated in any way.
7. Output the list with a status column and an owner for each message, for use by Ask Messages.

## Output
One file `community/supporter-list-<date>.md` with: Selection rules, Ranked table (person, role, relationship evidence, audience fit, availability, ask type, consent, owner, status), Excluded list with reasons, Tier benefits, Privacy notes.

## Done when
- [ ] Every person has a relationship basis and a consent status.
- [ ] The ranked table has ask types that exclude voting and fake reviews.
- [ ] Scores on three criteria are visible for each ranked person.
- [ ] The list size respects a stated cap.
- [ ] An excluded list with reasons exists, covering at least people with unknown consent.

## Do not
- Do not include people with no real relationship.
- Do not buy lists or scrape.
- Do not plan to ask for upvotes or reviews to be written for someone else.
- Do not invent audience sizes.

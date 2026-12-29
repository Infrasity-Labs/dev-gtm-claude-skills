---
name: reddit-ama-plan
description: "Produces a full plan for a Reddit AMA with a subreddit's mod approval, including format, schedule, roles, proof and follow-up. Use when someone says \"plan an AMA\", \"run an Ask Me Anything for our team\" or \"AMA checklist\"."
---

# AMA Plan

Role: The Claude Reddit Marketer. Folder: AMAs + Launches.

## When to use
The team has something worth being asked about (open-source maintainers, an incident, a rare expertise) and a subreddit that hosts AMAs. An AMA done without mod approval or with a thin topic is a classic way to get banned and ignored.

## Inputs
- Who will answer (real names and roles) and the topic they have credibility on, with each person's own Reddit account. If missing, ask for the people, their accounts and the one thing they know best.
- The candidate subreddit and its AMA rules (for example from the Rules Digest). If missing, open the sidebar, wiki and any AMA info page.
- Date constraints and product context.

## Steps
1. Check whether the subreddit hosts AMAs, how they are scheduled and approved, and open 5 past AMA threads posted there. Reddit often blocks scripts: try the page, then old.reddit.com, then the Wayback Machine (`web.archive.org/web/<timestamp>/<reddit url>`, and its CDX index to find AMA titles). Record each URL, the snapshot date, and where the questions were actually answered: many AMA posts are only an announcement pointing to another subreddit or a video call, so label those as such. Note what drew questions or fell flat only where comments are visible in the snapshot. If no route opens the pages, write "not verified" and stop: the plan cannot claim research it did not do.
2. Define the hook: why the community would want to ask these people anything, in one sentence that does not mention the product first. Weak hooks mean the AMA should not happen.
3. Draft the plan: date and time (using the Posting Windows output if available), duration (3 to 4 hours of active answering), who answers what areas, a producer who watches the thread and flags questions, and a rule that every answer is by the named person on their own account.
4. Define proof: a verification method that the mods accept (a dated post on the company's own site or a verified social account), with the URL to be provided to the mods. Say that the team must publish it before the modmail is sent.
5. Write the title and opening post drafts with an up-front disclosure, a short bio of each answerer, and what is off limits (roadmap dates, customer names).
6. Write the schedule: mod outreach three weeks ahead (use the Mod Outreach skill), question prep one week ahead (use Question Prep), a day-of timeline, and a 48 hour follow-up window to answer late questions.
7. Define success measures that are honest: questions answered, quality of the discussion, mod feedback, and docs or product gaps surfaced. Not karma or signups alone.
8. Add a contingency plan: hostile questions, off-topic floods, the mods removing the thread, and technical outages.

## Output
`amas-launches/ama-plan-<date>.md`: the hook, the research on past AMAs with URLs, roles and schedule, proof method, opening post draft, off-limits list, success measures and contingency plan.

## Done when
- [ ] The plan cites at least 5 past AMAs from the target subreddit, opened and linked.
- [ ] The hook is stated without leading with the product.
- [ ] Mod approval is a required step before any announcement.
- [ ] Every answerer is a named real person answering from their own account.
- [ ] The plan includes a contingency section.

## Do not
- Announce or post before the mods approve.
- Use pre-seeded questions from friendly accounts; questions must be real.
- Run the AMA in a subreddit that bans promotion and hope for the best.
- Promise numbers like attendance or upvotes.
- Present an archived snapshot as the current state of a thread or its rules.

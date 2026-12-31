---
name: reddit-support-handoff
description: "Produces a handoff packet and public holding reply for a support question, bug report or complaint found on Reddit, so the right team fixes it and the user gets a visible answer. Use when someone says \"someone reported a bug on Reddit\", \"route this Reddit complaint to support\" or \"hand off Reddit support issues\"."
---

# Support Handoff

Role: The Claude Reddit Marketer. Folder: Mentions.

## When to use
A public Reddit thread or comment contains a product bug, a setup failure, a billing or licence question or a complaint. The marketer should not diagnose alone; the aim is a fast, honest public reply and a clean internal ticket.

## Inputs
- Thread or comment URL, or pasted text. If missing, ask for the URL. Pasted text cannot show other replies; say so.
- The support route: issue tracker, support email, community forum, security contact, and who triages. If missing, ask once; if unknown, use the repository issue tracker, and for security a private maintainer contact, and label both as assumptions.
- Product facts and docs. If the product has no real docs or changelog, write "docs not checked, none available" and do not invent an answer.

## Steps
1. Open the thread, or read the whole pasted text, and the details the author gave (versions, database, command, error). Record the URL id and the time. Check whether another person or a mod has already answered.
2. Classify: Bug (reproducible failure), Setup or docs gap, Feature request, Billing or licence, Security (possible vulnerability), Misuse, Not our product. Write a one-line "Security screen: yes or no, why". If yes, handle privately: write no public details and no reproduction steps, make the public reply only say that the report was received and where to send details privately, and notify the owner at once.
3. Check the docs and changelog for a known answer; open the pages and cite them. If it is a known fix, write the public answer with the link. If the answer depends on something unconfirmed (for example a version that is not stated), say what must be checked instead of guessing.
4. Write the public holding reply: thank the poster, say who you are (disclose the affiliation), restate the problem in one line, ask for the missing details (version, OS, database, the exact command, a minimal reproduction, redacted logs), give the support route, and avoid promising a fix date. Offer to move the details to the tracker, and ask them not to post secrets or credentials. Mark it "draft, not posted".
5. Write the internal handoff ticket: title, source URL, classification, severity guess with reason, reproduction details as given, docs gaps noticed, what was said publicly, owner and a service-level guidance (acknowledge within one working day).
6. Define the loop: when the ticket moves, the owner or the marketer posts a short public update with the outcome so the thread ends accurately.
7. Record the item in the tracker with the date and status, and note recurring themes for docs.

## Output
`mentions/support-handoff-<date>.md`: per item, the classification and security screen, the public holding reply, the internal ticket text, the docs sources, the follow-up plan and the log row.

## Done when
- [ ] The source thread was opened (or pasted text read in full and labelled) and the poster's details are summarised accurately.
- [ ] The public reply discloses affiliation, asks for specific missing details and promises no date.
- [ ] The ticket includes a source URL or id, classification, severity reasoning and owner.
- [ ] Security-class items are routed privately.
- [ ] A closing-the-loop step is defined.

## Do not
- Debug in public with guesses or blame the user.
- Ask for secrets, credentials or production data in the thread.
- Promise fixes, dates or refunds that nobody approved.
- Delete critical threads or ask mods to remove valid complaints.

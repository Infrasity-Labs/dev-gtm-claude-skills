---
name: launch-embargo-notes
description: "Produces embargo terms, a briefing schedule, an approvals log and a lift plan so press and creators publish together on launch day. Use when the user says \"set an embargo\", \"brief reporters before launch\" or \"coordinate the publish time\"."
---

# Embargo Notes

Role: The Claude Launch Lead. Folder: Press & Creators.

## When to use
Some outlets and creators will get early access. An embargo only works when it is explicit, accepted in writing and practical to keep. The skill writes the terms, tracks who agreed, and plans what to do if someone breaks it, without bullying anyone.

## Inputs
- Launch date and time with time zone (see Date Picker). If not set, ask for it; the embargo cannot be written without it. If you cannot ask in this run, write the terms with a proposed time and zone marked "proposed, needs user confirmation" and mark the whole file "not ready to send".
- The list of recipients, from the press list or creators list. If missing, write the template only. Outlets whose public rules refuse embargoes get a row marked "not embargoed", with the rules URL.
- Assets to share early: preview build, blog draft, screenshots, fact sheet.

## Steps
1. Decide whether an embargo is needed at all. Say in two sentences that an embargo applies only if the news is time-sensitive and outlets will gain from early access, and that open-source releases with public repos may not be embargo-able. State whether the repo is already public and where the embargoed feature's code lives; if it is already public, the embargo can only cover the announcement and not the code. Link the guidance you used, opened in the run, and record the URL.
2. Write the embargo terms in plain language: the exact date and time with time zone and UTC, what is covered (the product news, features, pricing), what is not (a previously public fact), and what recipients can do before (prepare, test, interview). Keep to under 150 words.
3. State the acceptance rule: embargoed material is shared only after the recipient replies in writing that they agree. Never assume silence is consent and never put the embargo in a mail after sending the material.
4. Write the early-access package list and the briefing schedule: who gets what on which date, 7 to 10 days and 2 to 3 days before, with a time slot for each briefing call and the spokesperson.
5. Build the approvals log: recipient, date offered, terms accepted (yes or no, date), assets sent, planned publish time, quote approval if any, status.
6. Plan the lift: the checklist for the minute of publish (site live, repo public, links tested, blog live, tweets scheduled), who sends the "lifted" notice to recipients and the listing of URLs to watch.
7. Write the breach plan: how to check, who contacts the recipient, what to ask (an explanation), and when to just move the launch forward. Make clear that no retaliation or blacklisting is recommended; document and adjust future access.

## Output
One file `press-and-creators/embargo-notes-<date>.md` with: Need decision with source URL, Terms text, Acceptance rule, Briefing schedule, Approvals log table, Lift checklist, Lifted notice text, Breach plan.

## Done when
- [ ] Terms state date, time, time zone and UTC and are under 150 words.
- [ ] The acceptance rule requires written agreement before material is sent.
- [ ] The approvals log has all required columns and one row per recipient.
- [ ] The lift checklist and a lifted notice exist.
- [ ] The breach plan is factual and proportionate.

## Do not
- Do not send embargoed material before acceptance.
- Do not embargo public facts.
- Do not promise coverage.
- Do not threaten or blacklist recipients.

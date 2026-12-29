---
name: creators-sponsor-history
description: "Builds a creator's sponsor history from public videos and newsletter issues, showing who sponsored them, how often and how well it went. Use when asked 'who has sponsored this creator', 'are they over-sponsored', or 'did competitors work with them'."
---

# Sponsor History

Role: The Claude Creator Manager. Folder: Vetting.

## When to use
Before outreach or pricing, the manager needs to know the sponsor load and whether competitors, or tools that look like ours, are already in the creator's feed. Public evidence only.

## Inputs
- Creator channel, newsletter archive or podcast feed URL. Required.
- Competitor list from the brief (for example Flyway, Liquibase, Atlas, Alembic). If missing, find three by web search.
- Window: default last 12 months.

## Steps
1. List uploads or issues in the window. For each, open it and check for a disclosure: 'sponsored by', 'paid promotion' label, description links with tracking, or a pinned comment. Record the URL, date and sponsor name.
2. For a video with no clear sponsor, read the description and the first and last minute of the transcript (the read tool returns YouTube auto-captions; if they are missing, write 'transcript not read'). Mark 'no sponsor found' only after that. If the platform label 'Includes paid promotion' cannot be seen with your tools, write 'label not checked'.
3. Compute sponsor frequency: sponsored items divided by total items. As guidance, more than 1 in 3 can mean fatigue, and fewer than 1 in 15 means they may be hard to book. Say which applies.
4. Group sponsors by category and flag direct competitors, adjacent tools and unrelated sponsors. Record the date of each competitor mention.
5. Open two sponsored items closest to our category. Note format, length, position in the video, call to action and visible audience reaction in comments, quoting at most two short comments.
6. Check for repeat sponsors, since repeats suggest the creator's audience converts.
7. Summarise the implication: exclusivity needed, cooling-off period, or clear to proceed.

## Output
File `vetting/sponsor-history-<creator>-<date>.md`: sponsor table (date, sponsor, category, format, URL), frequency, competitor flags, two deep-dives, implication, URLs opened.

## Done when
- [ ] Every sponsor entry has a URL and a date from an opened page.
- [ ] Sponsor frequency is computed and interpreted.
- [ ] Competitor and adjacent sponsors are flagged, or the file states none found after checking.
- [ ] Two sponsored items are analysed for format and audience reaction.
- [ ] The implication line states a clear next step.

## Do not
- Do not claim a deal value from memory or rumours.
- Do not assume undisclosed content is sponsored; say it is unconfirmed.
- Do not skip the transcript check before writing 'none'.

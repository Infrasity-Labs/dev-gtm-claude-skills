---
name: reddit-removal-log
description: "Produces a removal log and root-cause review for removed or filtered Reddit posts and comments, with lessons and rule updates. Use when someone says \"our post got removed\", \"log removals and find the pattern\" or \"why do our comments keep disappearing\"."
---

# Removal Log

Role: The Claude Reddit Marketer. Folder: Safety.

## When to use
Any time a team post or comment was removed, filtered, locked or flagged, and when a periodic review of removals is due. The goal is to learn from each one and prevent repeats without arguing with moderators.

## Inputs
- Permalinks of affected items, or a pasted activity log (where a row mentions a removal). If missing, ask for the URLs.
- Any removal reasons, modmail or automoderator messages the person received (pasted text).
- The rules digest or rules for the subreddit.
- How to read Reddit: public subreddit pages show the rules in the sidebar when opened in a browser tool; plain fetches and the rules.json form are often blocked. If a permalink is a supplied placeholder or cannot be opened, record "not opened" and say why; do not infer how the item looks.

## Steps
1. For each item open the permalink logged out and logged in if the owner can, and record how it looks: visible, "[removed]", or missing. Record the time. Work out whether it was removed by a moderator, by AutoModerator, or by Reddit's spam filter, using visible removal notices and the removal reason in the modmail or inbox. If you cannot tell, write "unknown".
2. Record the facts in a log row: date, subreddit, type, URL, author account, content summary, had a link, disclosure present, removal message, cited rule number, who removed it.
3. Open the rules and compare the item with the cited rule or the likeliest rule. Be honest about whether the removal was fair. Identify the root cause: promotion without permission, missing flair, off-topic, low-effort, duplicate, filter triggered by a new link or domain, account gate, a misreading of the rules.
4. Decide the response: accept (usual), edit and resubmit only if the removal message explicitly invites it, ask mods politely via modmail if the reason is unclear, or appeal through the subreddit's channel. Never repost the same item or evade a removal.
5. Draft the modmail if a question is warranted: short, courteous, asks what would make the post acceptable.
6. Review the log for patterns across the last 90 days: removals per subreddit, shares by cause, repeat offenders among your own drafts, links or domains that trigger filters.
7. Write 3 rule updates for the team's checklist (for example "always check the sub's AI content rule") and feed them into the Rules Check skill and the Cadence Guard.

## Output
`safety/removal-log-<date>.md`: the log table, root cause per item, responses taken, the pattern review and three checklist updates. When the file already exists, append new rows.

## Done when
- [ ] Each item has a row with URL, date and removal source (moderator, AutoModerator, spam filter or unknown).
- [ ] Each root cause is tied to a specific rule or an explicit "unknown" with the evidence checked.
- [ ] No response plan involves reposting or evasion.
- [ ] The pattern review covers causes and subreddits.
- [ ] Three checklist updates are written.

## Do not
- Blame moderators or treat removals as censorship in public.
- Reword and repost a removed item.
- Delete removed items from the log.
- Guess the removal source when the evidence is missing.

---
name: reddit-rules-digest
description: "Produces a one-page digest of each target subreddit's rules, self-promotion policy, flair requirements and mod habits. Use when someone says \"what are the rules for r/x\", \"can we mention our tool there\" or \"summarize subreddit rules before we post\"."
---

# Rules Digest

Role: The Claude Reddit Marketer. Folder: Subreddit Map.

## When to use
Before anyone posts or replies in a new community, and whenever a rule change is suspected. The user has a list of target subreddits (for example from the Subreddit Finder) and needs plain-language rules they can follow.

## Inputs
- A list of 1 to 10 subreddits. If missing, ask for at least one.
- Whether the poster will be an employee or founder (affects the disclosure rules). If missing, assume yes and say so.

## Steps
1. For each subreddit read the rules in three places: the rules block on the main page `https://www.reddit.com/r/<sub>/` (in a browser tab the collapsed rule bodies are still in the page text), the wiki (`/r/<sub>/wiki/index`, plus any linked posting-requirements page), and any pinned thread. The JSON view `/about/rules.json` and `/about/rules` are often blocked or login-only; try them once and say so if they fail. Some subs show rule titles with no body text, or no rules at all logged out: record that and mark the fields "not verified". Record every URL and the date opened.
2. Copy each rule's short title and summarise it in one sentence in plain language. Keep a short quote only for the self-promotion rule itself.
3. Extract the answers to these fixed questions: Is self-promotion allowed, and under what ratio or day (for example 9 to 1, a monthly thread)? Is a link to your own project allowed in posts, replies, or only in a megathread? Is disclosure required and how? Is a flair required? Are there minimum account age or karma gates? Are there rules on titles, AI-written content, or surveys?
4. Look at 10 recent posts by obvious vendors or open-source authors in that sub (use the flair, such as "Projects", "Tools" or "Commercial", or titles like "I built"). Note kept, upvoted or flagged, with URLs, separate from the written rules. Removed posts are invisible logged out, so say that removal rate is not verified.
5. Find the mod contact route. Cite Reddit's help article on contacting moderators (open it) and any modmail link actually visible on the sub; if none is visible logged out, say so and give the route per sub. Note the rule for asking permission before a launch or AMA.
6. Give each sub a verdict: Green (reply with disclosure is fine), Amber (only in the designated thread, or ask mods first), Red (no promotion at all, participate as a helper only).
7. If any page cannot be opened, write "not verified" for that field. Never fill in from memory.

## Output
`subreddit-map/rules-digest-<date>.md` containing one block per subreddit: verdict, the fixed-question answers, the rule list in plain words, observed vendor behaviour, modmail URL, and "last checked" date. End with a combined cheat sheet of the strictest rule that applies across all subs and a sources list.

## Done when
- [ ] Every subreddit has a verdict and all fixed questions are answered or marked "not verified".
- [ ] Each fact links to the URL it was read from and shows the date checked.
- [ ] Written rules are kept separate from observed mod behaviour.
- [ ] The self-promotion rule is quoted briefly and summarised correctly.
- [ ] The modmail route is listed for each Amber or Red sub.

## Do not
- Assume rules are the same as another subreddit's.
- Suggest workarounds for a rule, such as posting from another account or hiding affiliation.
- Treat a rule as stable; always show the check date.
- Paraphrase a rule into something looser than it is. When unsure, take the stricter reading.

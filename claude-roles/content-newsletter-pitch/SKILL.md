---
name: content-newsletter-pitch
description: "Writes personalised pitches to developer newsletter editors that explain why a specific post fits their readers, with research on each newsletter. Use when asked \"pitch this to newsletters\", \"get our post into a dev newsletter\" or \"write to the editor\"."
---

# Newsletter Pitch

Role: The Claude Content Engineer. Folder: Distribution.

## When to use
A strong post is live and could suit curated developer newsletters. Editors receive many pitches, so each must show you read their issues, state the value in one line, and be easy to say yes to. This skill drafts pitches for a human to send. It never sends anything.

## Inputs
- The post URL and summary. If missing, ask for it.
- Target newsletters. If none, find 8 to 12 in the topic area through web search.
- The sender name and role for disclosure. If missing, use "a maker of the product".
- Today's date, so "latest issue" is checked against real dates.

## Steps
1. Read the post once and list claims that look stale, unsupported or superlative (for example "newest version" or "fastest"). Recommend fixing them before any pitch goes out and record this as a pre-send check.
2. Find candidate newsletters through search and "submit a link" pages. For each open the site and record URL, audience, cadence, how submissions are accepted, and any stated rules or fees. If no rule is stated, write "no submission route found". Flag newsletters that are no longer published or built only from paid placements.
3. Open the three latest issues of each live newsletter. Note the kinds of links featured (tutorials, tools, opinions), the format, and what is never included. If an editor says they do not read agent-written submissions, mark the pitch "human must send".
4. Select up to 8 best fits, and fewer if fewer qualify. Never pad the list. Drop any that forbid or charge for promotion unless sponsorship is intended, and mark them "sponsored only".
5. Write a pitch per newsletter. The body is 90 to 130 words, excluding the subject line and sign-off. It has a subject line, one sentence on why it fits their recent issues (name an actual item and its issue date), one sentence on what the reader will do or learn, the link, a disclosure ("I work on X"), and an offer such as a custom summary.
6. Use their submission form or listed address only. Never guess private emails or send in bulk. Prepare one follow-up for a week later that adds new value, then stop.
7. Build a tracking sheet: newsletter, date sent, link with UTM, outcome. Use `utm_source=<newsletter>&utm_medium=newsletter&utm_campaign=<post-slug>`.

## Output
Write `distribution/newsletter-pitch-<date>.md` with the pre-send check, a research table (name, URL, audience, rules, fit evidence, verdict), the pitches, the follow-up text, and the tracking sheet.

## Done when
- [ ] At least 6 newsletters are researched with opened URLs and a stated submission rule or an explicit "no submission route found".
- [ ] Each pitch cites a specific recent item from that newsletter.
- [ ] Every pitch has a disclosure of affiliation.
- [ ] Pitches are 90 to 130 words and have a subject line.
- [ ] A tracking table with UTM-tagged links is included.

## Do not
- Do not pitch newsletters that ban self-promotion without noting the rule.
- Do not copy one pitch with the name swapped.
- Do not scrape or guess email addresses.
- Do not send a second follow-up.
- Do not claim a newsletter accepts submissions when you only saw a sponsorship page.

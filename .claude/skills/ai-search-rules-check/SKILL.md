---
name: ai-search-rules-check
description: "Reads a community's rules and produces a go or no-go sheet for a planned post or reply, covering self-promotion, links, disclosure and account requirements. Use when asked \"can we post this in r/...\", \"check the rules\" or \"is this reply allowed\"."
---

# Rules Check

Role: The Claude AI Search Lead. Folder: Reddit & Forums.

## When to use
Before any vendor post or reply goes to a community, a human must confirm it is allowed. Someone has a draft (from Reply Drafts or their own) and a target community. The skill returns a reasoned go or no-go and edits the draft to comply.

## Inputs
- Target community and the planned content (draft text, links, type: question, reply, launch post). If the content is missing, ask for it.
- Poster details: whether the account is the person's own, its age and history. If unknown, mark the account requirements as "unchecked".
- Disclosure status of the author's affiliation.

## Steps
1. Try to open the community's own rules page, sidebar, wiki, pinned posts and any "self promotion" or "vendor" policy. Record every URL tried, the date, and whether it opened. Reddit often blocks automated readers with a bot challenge or login wall: do not log in or bypass it.
2. If the primary rules page did not open, you may read a third-party page that quotes the rules, labelled "secondary, unconfirmed". Rules read only from a secondary page can never support Go or Go with edits (see step 6).
3. Extract the rules into a table: rule text (quote under 20 words), applies to this draft (yes, no, maybe), and how. Cover self-promotion ratio, banned link types, required flair, launch or weekly thread days, account age or karma minimum, disclosure, tools or project posts, and AI-generated content.
4. Open the platform-level policy too. For Reddit that is the Reddit Rules page at redditinc.com/policies/reddit-rules (spam, authenticity, content manipulation). Record the URL and quote the relevant rule. If a linked help article is blocked, say so.
5. Compare the draft with each rule. Mark violations and edit the draft: remove links, add a disclosure line, change the post type, move it to the weekly thread, or rewrite where AI-written text is banned. Show original versus edited.
6. Decide: Go, Go with edits, Ask moderators first (write a short, transparent modmail), or No-go. If any rule is ambiguous or only a secondary source was read, the answer is Ask moderators first. State the single biggest risk.
7. Give a pre-post checklist: the person's own account, posted manually, disclosure present, no cross-posting spam, no vote requests, a plan to answer comments, and "read the live rules in a normal browser first" when the primary page was not read.

## Output
Write `reddit-and-forums/rules-check-<community>-<date>.md` with the decision at the top, the rules table with source URLs and an opened/secondary column, the platform policy quote, a redlined draft (original versus edited), the modmail text if relevant, and the checklist.

## Done when
- [ ] The decision is one of Go, Go with edits, Ask moderators, No-go.
- [ ] Rules are quoted briefly with URLs that were opened (primary, or clearly labelled secondary).
- [ ] The platform-level policy was checked and cited.
- [ ] The draft has been edited to comply or rejected with a reason.
- [ ] Disclosure of affiliation is present in any content that goes ahead.

## Do not
- Guess rules from memory or from another community.
- Advise evasion, new accounts, or ways to avoid moderation.
- Mark Go when a rule is ambiguous or unread; ask moderators instead.
- Present a secondary page as the community's own rules.

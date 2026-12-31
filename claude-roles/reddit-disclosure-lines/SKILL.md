---
name: reddit-disclosure-lines
description: "Produces a bank of short, honest disclosure lines for Reddit replies, posts, AMAs and profile bios, matched to each subreddit's rules. Use when someone says \"how do we disclose we work here\", \"write disclosure lines\" or \"what do we say when we mention our own tool\"."
---

# Disclosure Lines

Role: The Claude Reddit Marketer. Folder: Replies.

## When to use
Anyone on the team is about to mention the company or its product on Reddit, or the team is writing its Reddit policy. Disclosure keeps trust, follows Reddit's rules on self-promotion and keeps accounts safe.

## Inputs
- Company and product names, and the roles of the people who will post. If missing, ask for the product name and the poster's role.
- Rules digest for the target subreddits (for example `subreddit-map/rules-digest-<date>.md`), especially any disclosure wording they require. If missing, open each rules page now.
- Whether anyone is paid by or affiliated with a third party being mentioned.

## Steps
1. Open Reddit's own guidance: the Reddit Rules page (https://redditinc.com/policies/reddit-rules), the Spam help page (https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam) and Reddiquette (https://support.reddithelp.com/hc/en-us/articles/205926439-Reddiquette). Some Reddit help pages return 403 to plain fetches (a guessed self-promotion article did); use a browser tab and cite only pages you opened. Record the URLs and the date. Quote only short snippets and summarise the rest.
2. Open each target subreddit's rules and note any required disclosure format, flair, or text, and note which subs ban promotion even with disclosure.
3. Write line types: (a) reply disclosure, one sentence, at the start or end, (b) post disclosure for original content, (c) AMA header, (d) profile bio line, (e) edit-in line for adding disclosure to an older comment, (f) a line for when someone asks "are you affiliated?".
4. Write 3 variants of each in different registers (plain, casual, formal) that never use euphemisms ("full transparency", "friendly note") that hide the fact.
5. Specify placement rules: first line for posts; for replies the last line by default, or the first line where the sub requires it (for example "at the top"); the reply still opens with the answer unless the sub says otherwise; always visible, and never added in an edit after downvotes only, unless the edit is correcting a missed disclosure (and it says "Edit:").
6. Add a table mapping each subreddit to the line that complies and the situations it covers (one mention, a series of replies, an AMA).
7. Add the rule for compensated or incentivised mentions: any gift, payment or free access given to a poster must be disclosed by them, and the team never asks anyone to post without it.

## Output
`replies/disclosure-lines-<date>.md`: sources opened, line bank by type with three variants, placement rules, a subreddit-to-line table, the incentive rule, and 5 examples of wrong disclosure with the fix.

## Done when
- [ ] Reddit's own self-promotion guidance and each target subreddit's rules were opened and cited.
- [ ] All six line types have three variants each.
- [ ] Each target subreddit maps to a compliant line or marked "no promotion allowed".
- [ ] Placement rules and the incentive rule are stated.
- [ ] No line hides, softens or omits the affiliation.

## Do not
- Write lines that disclose in a way users will miss (buried in a long reply, or tiny).
- Suggest that other employees or friends reply as independent users.
- Quote long portions of Reddit's policies; short quotes only.
- Assume a disclosure makes a post allowed; the subreddit's rules still decide.

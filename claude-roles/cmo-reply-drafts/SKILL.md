---
name: cmo-reply-drafts
description: "Drafts honest, rule-compliant Reddit and community replies for threads that were already selected, leading with the answer and disclosing affiliation when the product is mentioned. Use when someone says 'draft replies for these threads', 'write a Reddit answer' or 'help me respond without sounding like an ad'."
---

# Reply Drafts

Role: The Claude Devtool CMO. Folder: Reddit & Community.

## When to use
A watchlist exists and a real team member will post from their own account. The user wants replies that help the poster first. The product appears only when it truly fits and the community allows it.

## Inputs
- Thread URLs or a thread watch file (from `cmo-thread-watch`). If missing, ask for at least one thread URL.
- Community rules for each (from `cmo-subreddit-rules`). If missing, read them now and record the rules URL.
- The poster's real name for disclosure and the product facts.

## Steps
1. Open each thread fully, including the top comments and any mod notes. If Reddit blocks the read (403 or login wall), retry once via `old.reddit.com`, then ask the user to paste the thread text; draft only from what was actually read and label the rest "not verified". Threads on Hacker News or Stack Exchange are valid inputs too. Quote the exact question in one sentence and note what is already answered.
2. Decide the reply type: pure help (no product), help plus disclosed mention, or no reply. Choose no reply when the thread is solved, hostile, or the rules forbid it.
3. Write the answer first: the direct fix, the reasoning and a small code or command example, in the community's tone. Add the trade-offs and one alternative that is not our product when one exists. Open the docs page for every outside tool, setting or version you cite and link it; if you cannot open it, drop the claim instead of writing it from memory.
4. If a product mention fits, add it last in one or two sentences with disclosure such as 'Disclosure: I work on <product>, an open source tool for this'. Only link when links are allowed.
5. Check each draft for: answers the question without needing the link, discloses affiliation if the product is named, matches the rules, makes no unverified claim, and contains no marketing words.
6. Add a plan for follow-up: what to answer if someone challenges the claim, and when to stop replying.
7. Provide a posting note for the human: post manually from the real account, wait for comments, and never edit to add promotion later.

## Output
Write `reddit-and-community/reply-drafts-<date>.md` with, per thread: URL, the question in one line, reply type, the draft, a rules check list and a follow-up plan. Add a skipped section with reasons.

## Done when
- [ ] Each draft answers the question before any mention of the product.
- [ ] Drafts that name the product include a clear affiliation disclosure.
- [ ] Each draft has a rules check referencing the community rules URL.
- [ ] Threads with reply type 'no reply' have reasons.
- [ ] No draft contains unverifiable claims or marketing language.

## Do not
- Do not post for the user or suggest multiple accounts.
- Do not paste the same reply into several threads.
- Do not ask for upvotes or reviews.
- Do not bury the disclosure or argue with moderators.

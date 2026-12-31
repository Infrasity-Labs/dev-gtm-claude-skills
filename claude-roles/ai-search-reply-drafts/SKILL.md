---
name: ai-search-reply-drafts
description: "Drafts transparent, genuinely helpful replies to specific community threads, with employee disclosure and a rule check, for a human to post. Use when asked to \"draft Reddit replies\", \"write a helpful answer for this thread\" or \"reply to the thread AI cites\"."
---

# Reply Drafts

Role: The Claude AI Search Lead. Folder: Reddit & Forums.

## When to use
There are threads that merit a reply (from Cited Threads) and a real person at the company will post under their own account. The drafts must solve the asker's problem first and disclose the affiliation. Claude never posts.

## Inputs
- Thread URLs (3 to 8) and the community names. If missing, ask for the URLs or run Cited Threads.
- Product brief for facts. If a fact is not in the brief, say so and avoid it.
- The poster's name and account age or karma situation. If unknown, state the assumption "account unchecked" and advise the human to confirm it is real, has history, and meets the community's minimum requirements.

## Steps
1. Open each thread fully, including replies, through its public page. Record the URL, post date and last activity. If a page cannot be opened in full (for example a Reddit bot challenge), mark it no-go "not verified". Skip locked threads, threads over 12 months old with no recent activity, threads already well answered, and threads inside a competitor's own support forum.
2. Open the community rules or guidelines page, read the self-promotion and vendor disclosure rules, and record the URL. If the rules page cannot be opened, or the rules forbid vendor replies, mark the thread no-go. Note any AI-content rule: if the community bans AI-written text, label the draft "notes for the human to rewrite".
3. Write the answer to the asker's actual problem first: concrete steps, commands or trade-offs, 80 to 180 words, useful with no mention of the product. Every outside fact (a database function, a tool behaviour) needs a source page you opened, cited by URL.
4. Mention the product only if relevant and allowed, in one sentence with a disclosure: "Disclosure: I work on <product>, which does X; Flyway or Atlas may fit better if Y." If the thread does not need the product, leave it out and say so.
5. Name at least one alternative where it is the better fit, and say why, from a page you opened.
6. Add a post checklist: the human's own account, never multiple accounts, no links unless allowed, no votes requested, read the thread again just before posting, and monitor for follow-ups.
7. Close with a table of no-go threads and one-line reasons.

## Output
Write `reddit-and-forums/reply-drafts-<date>.md`. For each thread: URL, date, rules summary with URL, go or no-go, the draft reply, the disclosure line, sources for outside facts, and the checklist. End with the no-go table.

## Done when
- [ ] Each draft solves the asker's problem without needing the product.
- [ ] Every draft that mentions the brand includes an explicit disclosure.
- [ ] The community rules page URL (opened) is cited for each go decision.
- [ ] At least one alternative is named fairly where relevant.
- [ ] No-go threads are listed with a reason.

## Do not
- Suggest multiple accounts, vote manipulation, or hiding affiliation.
- Post anything on behalf of the user.
- Insert links or product pitches where the rules forbid them.
- Make up a source or a product capability that is not in the brief.

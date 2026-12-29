---
name: gtm-reply-drafts
description: "Drafts helpful, disclosed replies to specific developer community threads, with an answer first, an honest note on alternatives and the product mentioned only where it fits the rules. Use when a founder says \"draft a reply to this thread\", \"answer this Reddit question\" or \"help me respond on Hacker News\"."
---

# Reply Drafts

Role: The Claude GTM Co-founder. Folder: Community.

## When to use
A thread worth answering has been chosen (see thread watch). The founder needs a reply that solves the poster's problem, will survive scrutiny from skeptical developers and obeys the community rules.

## Inputs
- One or more thread URLs. If missing, ask for them, or use thread-watch output.
- The product brief and the founder's account name and tenure on the platform. If the account is new, advise participating first.
- Community rules for the platform. If not known, open them as step 1.

## Steps
1. Open each thread fully, including the comments, and record the URL. If the site blocks page reads (Reddit does), use its public API or ask the user to paste the thread; never draft for a thread you could not read. Summarise the question, what has been answered, what has been missed, and the poster's constraints (versions, scale, tools).
2. Open the community rules and the self-promotion policy. Decide the allowed level: answer only, answer with disclosed mention, or do not reply. Record the URL of the rules page.
3. Check whether the thread is still active and whether another good answer exists. If so, plan a short addition or skip it.
4. Write the reply: answer the question in the first 3 sentences with a specific, correct and actionable solution (commands or code, verified if possible, flagged untested if not), then the reasoning and the gotchas, in the tone of the thread.
5. Only if allowed and relevant, add a disclosed mention: "Disclosure: I work on X" and one honest sentence on when it helps and when it does not, naming a better alternative if one exists. Open the alternative's docs first to check any claim. If the account is new, mark the mention optional and for later.
6. Provide a short version for fast platforms and a longer version for long-form ones, and a follow-up reply for the likely pushback.
7. Run a reviewer check: would the reply be useful if the product mention were deleted, does it contain unsupported claims, does it follow the rules.
8. Add the logging: URL, date, platform, reply summary, outcome after 7 days.

## Output
Write `community/reply-drafts-<date>.md` with, per thread, the summary, the allowed level and the rules URL, the draft reply, the short version, the follow-up and the review checklist result.

## Done when
- [ ] Every thread was opened and the URL recorded.
- [ ] The allowed level of promotion is stated with the rules URL.
- [ ] The reply answers the question before any mention of the product.
- [ ] Any product mention carries a disclosure and an honest limitation.
- [ ] Commands and claims are verified or flagged untested.

## Do not
- Hide affiliation or use a second account.
- Paste the same reply in several threads.
- Answer with a pitch when the rules forbid links.
- Claim competitor weaknesses without opening their docs.

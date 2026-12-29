---
name: reddit-reply-drafts
description: "Produces ready-to-edit Reddit reply drafts that answer the poster's question first, with an optional disclosed product mention last. Use when someone says \"draft a reply to this thread\", \"write Reddit answers for these questions\" or \"help me answer this on Reddit\"."
---

# Reply Drafts

Role: The Claude Reddit Marketer. Folder: Replies.

## When to use
A thread has been picked from the queue and a real team member will post under their own account. They want a draft that is genuinely useful on its own and passes a moderator's eye.

## Inputs
- Thread URL or pasted text. If missing, ask for one.
- Rules verdict for the subreddit. If missing, say "unchecked" and default to no product mention.
- Product brief and the replier's real experience, in one line.

## Steps
1. Read the thread in full if it is reachable, including top comments, and list what is already answered. Record the URL. If only a pasted summary exists, say that the comments were not read and the "already answered" check is not verified.
2. State the poster's actual problem in one sentence, including constraints (versions, scale, tooling).
3. Draft the answer in this order: direct answer or approach in the first two sentences, the reasoning with specifics (commands, config, trade-offs, a failure mode), what to verify, and an alternative if one exists. Facts about databases or tools must be ones you can support; if unsure, check the official docs, open them and cite the URL, or phrase as a question.
4. Decide on the mention: allowed only if the rules verdict permits it and the product directly solves the stated need. If yes, put it in the last paragraph as one honest option among others, with a disclosure line from the Disclosure Lines skill as the reply's last line (the reply still opens with the answer). Label the mention optional. If not allowed or not relevant, produce no mention and say why.
5. Write two lengths: a short version (under 120 words) and a full version (150 to 300 words). Plain text, light Markdown, no marketing adjectives, no calls to action like "check us out".
6. Write one follow-up line to use if the poster asks a question back.
7. Run the self-check list: answered first, no unsupported claims, disclosure present when the product is named, nothing a mod could read as an ad, not repeated word for word from another reply.

## Output
`replies/reply-drafts-<date>.md`: per thread, the poster need, the facts used with URLs, short draft, full draft, mention decision with reason, follow-up line, and the self-check result.

## Done when
- [ ] Each draft opens with the answer, not an introduction or product.
- [ ] Any product mention carries a disclosure and is marked as optional.
- [ ] Claims about other tools or technical facts cite pages that were opened.
- [ ] Both short and full versions exist.
- [ ] The self-check list is completed per draft.

## Do not
- Mention the product when it does not address the problem, or when the rules say no.
- Disparage competitors or invent competitor limitations.
- Write replies in the voice of a random "satisfied user" or hide the affiliation.
- Post for the user; produce drafts they review, edit and send themselves.

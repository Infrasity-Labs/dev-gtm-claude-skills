---
name: launch-maker-comment
description: "Drafts the Product Hunt maker first comment and a set of reply templates in the founder voice: story, ask, and honest limits. Use when the user says \"write the maker comment\", \"first comment for Product Hunt\" or \"how do we reply to comments on launch day\"."
---

# Maker Comment

Role: The Claude Launch Lead. Folder: Product Hunt.

## When to use
The listing is ready and a maker will post the first comment at launch. This comment is read more than the description, sets the tone for the thread, and invites useful feedback. Replies must be fast, human and non-templated in tone.

## Inputs
- Listing copy, launch brief and the founder story. Ask one question if the origin story is missing: "What was the moment you decided to build this?" If you cannot ask, build the "why" only from facts in the brief (for example a design partner request or a known pain), label it "draft from brief, founder to confirm", and never write an invented moment.
- Founder voice samples: past posts or emails. If none, write in plain first person with short sentences and label the voice note "assumed, no samples".
- Any offer or beta limitation to disclose.

## Steps
1. Read the founder voice samples and write a four-line voice note (sentence length, humor, words they use, words they avoid) before drafting.
2. Write the first comment in this order: one line saying who you are and that you built it, why you built it in 2 to 3 sentences using a true moment, what it does and what is new in 2 sentences, who it is for, what is honest-limited (beta, platforms not supported), and a specific question that invites feedback, for example "what is the migration you are most afraid to run?". Count the characters. Read the first-comment limit on the Product Hunt help page and keep under it; keep it under 1,200 characters anyway, because short is read.
3. Write two shorter variants: one with a technical emphasis and one story-led, so the founder picks.
4. Write reply templates for eight situations: praise, a feature request, a bug report, a comparison question, a pricing question, a skeptical comment, a question you cannot answer yet, and a mention of a competitor. Each is a skeleton with slots, not a fixed text; instruct the user to personalize the first sentence every time.
5. Define reply rules: reply within 30 minutes during the launch window, thank by name, answer the question before the pitch, link to docs instead of repeating them, never argue about votes or ranking, and say "I work on this" in any reply that mentions the product from a team account.
6. Write a bug triage rule: confirm, link to an issue, and say when to expect a fix, by an owner.
7. Open the Product Hunt Community Guidelines and the promotion rules article (help.producthunt.com), cite both URLs, and list what comments must avoid (asking for upvotes, mass or copy-paste messages, self-promoting replies, posting from a company account). Reply skeletons must pass that list: answer first, link only to relevant docs.

## Output
One file `product-hunt/maker-comment-<date>.md` with: Voice note, Main first comment, Two variants, Reply skeletons for eight situations, Reply rules, Bug triage rule, Rules page URL.

## Done when
- [ ] A voice note precedes the drafts and the comment fits it.
- [ ] The first comment contains who you are, why, what is new, an honest limit and a specific question.
- [ ] Reply skeletons cover eight named situations.
- [ ] Reply rules include a response-time target, disclosure of affiliation and a no-vote-asking rule.
- [ ] The comment length fits the stated limit.

## Do not
- Do not invent a founder story or user quote.
- Do not use identical text across replies.
- Do not hide that the commenter is on the team.
- Do not ask for upvotes in the comment.

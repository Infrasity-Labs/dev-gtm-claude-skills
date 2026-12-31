---
name: gtm-show-hn-draft
description: "Drafts a Show HN submission with title options, the first comment, a Q and A prep sheet and a response plan, checked against current Hacker News rules. Use when a founder says \"write our Show HN\", \"prepare for Hacker News\" or \"post our tool on HN\"."
---

# Show HN Draft

Role: The Claude GTM Co-founder. Folder: Launch.

## When to use
The product is something people can try without a signup wall and the founder wants a Hacker News launch. Show HN rewards honesty and substance, and penalises marketing language, so the draft must read as a maker explaining their work.

## Inputs
- Product brief and a link to the repo or demo. If missing, ask for the link.
- The origin story and technical decisions. If missing, ask 3 questions: why you built it, what was hard, what you would do differently.
- Founder availability for the 6 hours after posting. If missing, assume the founder can respond for 6 hours.

## Steps
1. Open the Show HN guidelines and the main HN guidelines pages (news.ycombinator.com/showhn.html and /newsguidelines.html). Record URLs and list the rules that apply (people must be able to try it, no signup requirement for the core, no vote solicitation, no marketing speak).
2. Find previous Show HN posts about similar tools (web search, or the hn.algolia.com search page or its API with the tag show_hn). Open 3 to 5 threads on news.ycombinator.com/item?id=<id> and note what questions and criticism they got. Record URLs. If a thread has no comments, say so and open another.
3. Write 5 title options in the form "Show HN: Name - what it does in plain words", under 80 characters, no adjectives like fast or best, without ALL CAPS.
4. Write the first comment (a maker comment) of 150 to 300 words: what it is, the problem that made you build it, how it works technically in 3 or 4 sentences, what is rough or missing, what kind of feedback you want, and the stated relationship (I am the founder). The guidelines say not to post generated text, so label this draft a scaffold the founder must rewrite in their own words before posting.
5. Write the Q and A prep sheet with 12 likely hard questions (why not use competitor X, license and the business model, security, performance, why Go, data safety) with honest answers; research competitors fresh by opening their pages and cite them, otherwise mark claims not verified.
6. Prepare the try-it path: a single command, no signup, and test it from a clean environment checklist.
7. Write the post-day plan: when to post (the guidelines do not say; reason from the audience), the response rules (reply to everyone useful, never argue, thank critics, admit gaps), what to do if the post sinks (never delete and repost, as the guidelines say; questions go to hn@ycombinator.com; any re-up mechanism is not verified unless you opened a page that describes it), and when to update the docs from the feedback. Also check the fit rule: the Show HN page says routine version upgrades are not substantive, a major overhaul is probably ok, so state whether this release qualifies.

## Output
Write `launch/show-hn-draft-<date>.md` with the rules summary and URLs, prior thread learnings, 5 titles, the first comment, the Q and A sheet, the try-it checklist and the post-day plan.

## Done when
- [ ] Rules are summarised from the opened HN guideline pages with URLs.
- [ ] There are 5 titles each under 80 characters and without hype words.
- [ ] The first comment is 150 to 300 words and states the founder relationship and limitations.
- [ ] The Q and A sheet has 12 questions with honest answers and sources where facts about others are used.
- [ ] The plan states no vote solicitation and a response routine.

## Do not
- Ask friends to upvote or comment, or use multiple accounts.
- Use marketing language or claim "revolutionary".
- Gate the core behind a signup.
- Describe competitors from memory.
